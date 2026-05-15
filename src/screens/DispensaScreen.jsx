import { useRef, useState } from 'react'
import { Camera, Trash2, RefreshCw } from 'lucide-react'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import LoadingPulse from '../components/LoadingPulse'
import IngredientPreview from '../components/IngredientPreview'
import { callClaudeJson, fileToBase64, imageBlock } from '../lib/claude'

const CATEGORY_ORDER = ['proteina', 'carboidrato', 'verdura', 'frutta', 'latticino', 'grasso', 'altro']
const CATEGORY_LABELS = {
  proteina:    '🥩 Proteine',
  carboidrato: '🌾 Carboidrati',
  verdura:     '🥦 Verdure',
  frutta:      '🍎 Frutta',
  latticino:   '🧀 Latticini',
  grasso:      '🫒 Grassi',
  altro:       '📦 Altro',
}

const SCAN_SYSTEM = `Sei un assistente che estrae ingredienti alimentari dagli scontrini della spesa. Rispondi SOLO con JSON valido, senza markdown, senza testo aggiuntivo.`

const SCAN_PROMPT = `Analizza questo scontrino e restituisci SOLO questo JSON:
{"items":[{"name":"...","quantity":1,"unit":"kg","category":"proteina"}]}

Categorie disponibili: proteina, carboidrato, verdura, frutta, latticino, grasso, altro
- Includi solo prodotti alimentari. Escludi detersivi, prodotti per la casa, igiene personale.
- Usa unità standard: kg, g, l, ml, pz, conf.
- Se la quantità non è leggibile, usa 1.
- Se non riesci a leggere un prodotto con certezza, omettilo.`

// ─── Pantry grouped list ─────────────────────────────────────────
function PantryList({ pantry, onRemove }) {
  const grouped = CATEGORY_ORDER.reduce((acc, cat) => {
    const items = pantry.filter((i) => i.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <div className="space-y-5">
      {Object.entries(grouped).map(([cat, items]) => (
        <div key={cat}>
          <p className="text-xs font-bold text-stone-warm-400 uppercase tracking-wider mb-2 px-1">
            {CATEGORY_LABELS[cat]}
          </p>
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-cream-200 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-sage-900 truncate">{item.name}</p>
                  <p className="text-xs text-stone-warm-400 mt-0.5">
                    {item.quantity} {item.unit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="p-1.5 text-stone-warm-300 hover:text-red-400 transition-colors flex-shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Main screen ─────────────────────────────────────────────────
export default function DispensaScreen({ appState }) {
  const { pantry, addToPantry, removeFromPantry, addTicketToHistory, profile } = appState
  const fileRef = useRef(null)
  const [phase, setPhase] = useState('idle') // idle | scanning | preview | success | error
  const [previewItems, setPreviewItems] = useState([])
  const [errorMsg, setErrorMsg] = useState('')

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    e.target.value = ''

    setPhase('scanning')
    setErrorMsg('')

    try {
      const { base64, mediaType } = await fileToBase64(file)

      const result = await callClaudeJson(
        [{ role: 'user', content: [imageBlock(base64, mediaType), { type: 'text', text: SCAN_PROMPT }] }],
        { system: SCAN_SYSTEM, max_tokens: 1024, temperature: 0 }
      )

      if (!result.ok) { setErrorMsg(result.error); setPhase('error'); return }

      const items = result.data?.items
      if (!Array.isArray(items) || items.length === 0) {
        setErrorMsg('Non ho trovato ingredienti nello scontrino. Prova con una foto più nitida.')
        setPhase('error')
        return
      }

      setPreviewItems(items)
      setPhase('preview')
    } catch (err) {
      setErrorMsg('Errore durante la scansione. Riprova.')
      setPhase('error')
    }
  }

  async function handleConfirm(items) {
    await addToPantry(items)
    await addTicketToHistory({ itemCount: items.length })
    setPhase('success')
    setTimeout(() => setPhase('idle'), 2000)
  }

  function reset() { setPhase('idle'); setErrorMsg(''); setPreviewItems([]) }

  const name = profile?.name

  // ── Scanning ──
  if (phase === 'scanning') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <LoadingPulse variant="card" count={3} message={`Leggo lo scontrino${name ? `, ${name}` : ''}…`} />
      </div>
    )
  }

  // ── Preview ──
  if (phase === 'preview') {
    return (
      <div className="flex-1 px-4 py-5">
        <IngredientPreview items={previewItems} onConfirm={handleConfirm} onCancel={reset} />
      </div>
    )
  }

  // ── Success ──
  if (phase === 'success') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-3">
        <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center">
          <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
            <path d="M7 16L13 22L25 10" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-lg font-semibold text-sage-800">Dispensa aggiornata!</p>
      </div>
    )
  }

  // ── Error ──
  if (phase === 'error') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-4 text-center">
        <p className="text-base font-semibold text-sage-800">Ops!</p>
        <p className="text-sm text-stone-warm-500 max-w-xs">{errorMsg}</p>
        <Button variant="secondary" onClick={reset}>
          <RefreshCw size={16} /> Riprova
        </Button>
      </div>
    )
  }

  // ── Idle: empty or populated ──
  return (
    <div className="flex-1 flex flex-col">
      {/* Hidden file input */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />

      {pantry.length === 0 ? (
        <EmptyState
          illustration="pantry"
          title="La dispensa è vuota"
          description="Scatta una foto allo scontrino della spesa e aggiungo automaticamente gli ingredienti."
          action={
            <Button variant="primary" size="lg" onClick={() => fileRef.current?.click()}>
              <Camera size={20} /> Carica scontrino
            </Button>
          }
        />
      ) : (
        <>
          {/* Header + CTA */}
          <div className="px-4 pt-4 pb-3 flex items-center justify-between">
            <p className="text-sm text-stone-warm-500">
              <span className="font-bold text-sage-800">{pantry.length}</span> ingredienti
            </p>
            <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()}>
              <Camera size={16} /> Aggiungi
            </Button>
          </div>

          {/* List */}
          <div className="px-4 pb-6">
            <PantryList pantry={pantry} onRemove={removeFromPantry} />
          </div>
        </>
      )}
    </div>
  )
}
