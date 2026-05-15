const API_URL = 'https://api.anthropic.com/v1/messages'
const DEFAULT_MODEL = 'claude-sonnet-4-5'
const TIMEOUT_MS = 30_000
const MAX_RETRIES = 1

function getApiKey() {
  const key = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!key) throw new Error('VITE_ANTHROPIC_API_KEY non configurata. Aggiungi la chiave in .env.local')
  return key
}

function buildHeaders() {
  return {
    'x-api-key': getApiKey(),
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true',
    'content-type': 'application/json',
  }
}

function friendlyError(err) {
  if (err?.message?.includes('VITE_ANTHROPIC_API_KEY')) return err.message
  if (err?.status === 401) return 'API key non valida. Controlla il file .env.local.'
  if (err?.status === 429) return 'Troppe richieste. Aspetta qualche secondo e riprova.'
  if (err?.status >= 500) return 'Servizio momentaneamente non disponibile. Riprova tra poco.'
  if (err?.name === 'AbortError') return 'La richiesta ha impiegato troppo. Riprova.'
  if (!navigator.onLine) return 'Sembra che tu sia offline. Controlla la connessione.'
  return 'Non riesco a connettermi. Controlla la connessione e riprova.'
}

/**
 * Core fetch with timeout + retry.
 * @param {object[]} messages  - Anthropic messages array
 * @param {object}   options   - { model, max_tokens, system, temperature }
 * @returns {Promise<string>}  - concatenated text content
 */
export async function callClaude(messages, options = {}) {
  const {
    model       = DEFAULT_MODEL,
    max_tokens  = 1024,
    system,
    temperature = 0.7,
  } = options

  const body = JSON.stringify({
    model,
    max_tokens,
    temperature,
    ...(system ? { system } : {}),
    messages,
  })

  let lastError = null

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: buildHeaders(),
        body,
        signal: controller.signal,
      })

      clearTimeout(timer)

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        const err = new Error(errData?.error?.message || `HTTP ${res.status}`)
        err.status = res.status
        // Don't retry on 4xx (except 429)
        if (res.status < 500 && res.status !== 429) throw err
        lastError = err
        if (attempt < MAX_RETRIES) {
          await new Promise((r) => setTimeout(r, 800))
          continue
        }
        throw err
      }

      const data = await res.json()
      const text = (data.content || [])
        .filter((b) => b.type === 'text')
        .map((b) => b.text)
        .join('')
      return text

    } catch (err) {
      clearTimeout(timer)
      lastError = err
      // Retry on network/abort errors
      if (attempt < MAX_RETRIES && (err.name === 'TypeError' || err.name === 'AbortError')) {
        await new Promise((r) => setTimeout(r, 800))
        continue
      }
      throw err
    }
  }

  throw lastError
}

/**
 * Parse text that may contain a ```json ... ``` fence.
 * @returns {{ ok: true, data: any } | { ok: false, error: string }}
 */
export function parseClaudeJson(text) {
  try {
    // Strip markdown fences if present
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim()
    const data = JSON.parse(cleaned)
    return { ok: true, data }
  } catch {
    return { ok: false, error: 'Risposta non valida. Riprova.' }
  }
}

/**
 * callClaude + parseClaudeJson in one step.
 * @returns {Promise<{ ok: true, data: any } | { ok: false, error: string }>}
 */
export async function callClaudeJson(messages, options = {}) {
  try {
    const text = await callClaude(messages, options)
    return parseClaudeJson(text)
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

/**
 * Build an image message block for receipt scanning.
 * @param {string} base64  - base64-encoded image (no prefix)
 * @param {string} mediaType - e.g. 'image/jpeg'
 */
export function imageBlock(base64, mediaType = 'image/jpeg') {
  return {
    type: 'image',
    source: { type: 'base64', media_type: mediaType, data: base64 },
  }
}

/**
 * Convert a File to base64 string and detect media type.
 * @returns {Promise<{ base64: string, mediaType: string }>}
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      const [prefix, base64] = dataUrl.split(',')
      const mediaType = prefix.match(/:(.*?);/)?.[1] || 'image/jpeg'
      resolve({ base64, mediaType })
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
