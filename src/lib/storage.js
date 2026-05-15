import { get, set, del } from 'idb-keyval'

const KEYS = {
  PROFILE:             'nc_profile',
  PANTRY:              'nc_pantry',
  RECIPE_HISTORY:      'nc_recipe_history',
  TICKET_HISTORY:      'nc_ticket_history',
  ONBOARDING_DONE:     'nc_onboarding_done',
}

// ─── Profile ────────────────────────────────────────────────────
export async function getProfile() {
  try { return (await get(KEYS.PROFILE)) ?? null } catch { return null }
}
export async function setProfile(profile) {
  try { await set(KEYS.PROFILE, profile) } catch (e) { console.error('setProfile', e) }
}

// ─── Onboarding ─────────────────────────────────────────────────
export async function getOnboardingCompleted() {
  try { return (await get(KEYS.ONBOARDING_DONE)) ?? false } catch { return false }
}
export async function setOnboardingCompleted(value) {
  try { await set(KEYS.ONBOARDING_DONE, value) } catch (e) { console.error('setOnboardingCompleted', e) }
}

// ─── Pantry ─────────────────────────────────────────────────────
export async function getPantry() {
  try { return (await get(KEYS.PANTRY)) ?? [] } catch { return [] }
}
export async function setPantry(items) {
  try { await set(KEYS.PANTRY, items) } catch (e) { console.error('setPantry', e) }
}

/**
 * Merge new items into existing pantry.
 * - Same name + same unit → sum quantities
 * - Same name + different unit → separate entry
 */
export async function addToPantry(newItems) {
  try {
    const existing = await getPantry()
    const merged = [...existing]

    for (const item of newItems) {
      const idx = merged.findIndex(
        (e) => e.name.toLowerCase() === item.name.toLowerCase() && e.unit === item.unit
      )
      if (idx >= 0) {
        merged[idx] = { ...merged[idx], quantity: merged[idx].quantity + item.quantity }
      } else {
        merged.push({ ...item, id: item.id ?? crypto.randomUUID(), addedAt: new Date().toISOString() })
      }
    }

    await setPantry(merged)
    return merged
  } catch (e) {
    console.error('addToPantry', e)
    return []
  }
}

export async function removeFromPantry(itemId) {
  try {
    const existing = await getPantry()
    const updated = existing.filter((e) => e.id !== itemId)
    await setPantry(updated)
    return updated
  } catch (e) {
    console.error('removeFromPantry', e)
    return []
  }
}

// ─── Recipe history ─────────────────────────────────────────────
export async function getRecipeHistory() {
  try { return (await get(KEYS.RECIPE_HISTORY)) ?? [] } catch { return [] }
}
export async function addRecipeToHistory(recipe) {
  try {
    const history = await getRecipeHistory()
    const entry = { ...recipe, id: crypto.randomUUID(), cookedAt: new Date().toISOString() }
    const updated = [entry, ...history].slice(0, 50) // keep last 50
    await set(KEYS.RECIPE_HISTORY, updated)
    return updated
  } catch (e) {
    console.error('addRecipeToHistory', e)
    return []
  }
}

// ─── Ticket history ─────────────────────────────────────────────
export async function getTicketHistory() {
  try { return (await get(KEYS.TICKET_HISTORY)) ?? [] } catch { return [] }
}
export async function addTicketToHistory(ticket) {
  try {
    const history = await getTicketHistory()
    const entry = { ...ticket, id: crypto.randomUUID(), uploadedAt: new Date().toISOString() }
    const updated = [entry, ...history].slice(0, 30)
    await set(KEYS.TICKET_HISTORY, updated)
    return updated
  } catch (e) {
    console.error('addTicketToHistory', e)
    return []
  }
}

// ─── Reset ──────────────────────────────────────────────────────
export async function clearAll() {
  try {
    await Promise.all(Object.values(KEYS).map((k) => del(k)))
  } catch (e) {
    console.error('clearAll', e)
  }
}
