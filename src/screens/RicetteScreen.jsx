import { useState } from 'react'
import { Sparkles, RefreshCw } from 'lucide-react'
import Button from '../components/Button'
import RecipeCard from '../components/RecipeCard'
import LoadingPulse from '../components/LoadingPulse'
import EmptyState from '../components/EmptyState'
import { callClaudeJson } from '../lib/claude'

const GOAL_LABELS = {
  dimagrire:      'perdere grasso',
  muscolo:        'guadagnare muscolo',
  ricomposizione: 'ricomposizione corporea',
  performance:    'migliorare la performance',
  salute:         'salute generale',
}

function buildSystemPrompt(profile) {
  const goals = (profile.goals || []).map((g) => GOAL_LABELS[g] || g).join(', ')
  const restrictions = [
    ...(profile.dietPreferences || []).map((p) => p.replace('_', ' ')),
    ...(profile.allergies || []).map((a) => `allergia a ${a}`),
    ...(profile.intolerances || []).map((i) => `intolleranza a ${i}`),
  ].join(', ')

  return `Sei un coach nutrizionale esperto. Proponi ricette personalizzate, pratiche e gustose.
Profilo utente:
- Nome: ${profile.name || 'utente'}
- Età: ${profile.age || 'n.d.'} anni | Peso: ${profile.weight || 'n.d.'} kg | Altezza: ${profile.height || 'n.d.'} cm
- Attività: ${profile.activity || 'n.d.'} | Allenamento: ${profile.workoutType || 'n.d.'}
- Obiettivi: ${goals || 'salute generale'}
- Restrizioni: ${restrictions || 'nessuna'}
Tono: italiano, caldo, familiare (dai del "tu"). Rispondi SOLO con JSON valido, niente markdown.`
}

function buildUserPrompt(pantry) {
  const pantryText = pantry.length
    ? pantry.map((i) => `${i.name} (${i.quantity} ${i.unit})`).join(', ')
    : 'dispensa vuota'

  return `Dispensa disponibile: ${pantryText}

Proponi 3 ricette usando principalmente gli ingredienti disponibili. Per ogni ricetta calcola i macros realistici.
Rispondi SOLO con questo JSON:
{"ricette":[{"titolo":"...","tempo_min":20,"difficolta":"facile","macros":{"kcal":400,"proteina_g":30,"carbo_g":35,"grassi_g":12},"ingredienti_usati":[{"name":"...","quantity":1,"unit":"kg"}],"ingredienti_mancanti":[{"name":"...","quantity":1,"unit":"pz"}],"passi":["...","..."],"perche_funziona":"Frase breve sul perché è adatta ai tuoi obiettivi."}]}`
}

// Subtract used ingredients from pantry state
function computeUpdatedPantry(pantry, usedIngredients) {
  let updated = [...pantry]
  for (const used of usedIngredients) {
    const idx = updated.findIndex(
      (p) => p.name.toLowerCase().includes(used.name.toLowerCase()) && p.unit === used.unit
    )
    if (idx >= 0) {
      const newQty = updated[idx].quantity - used.quantity
      if (newQty <= 0) {
        updated.splice(idx, 1)
      } else {
        updated[idx] = { ...updated[idx], quantity: Math.round(newQty * 100) / 100 }
      }
    }
  }
  return updated
}

export default function RicetteScreen({ appState }) {
  const { profile, pantry, recipeHistory, addRecipeToHistory } = appState
  const [phase, setPhase] = useState('idle') // idle | loading | results | error
  const [recipes, setRecipes] = useState([])
  const [cookedIds, setCookedIds] = useState(new Set())
  const [errorMsg, setErrorMsg] = useState('')

  const name = profile?.name

  async function fetchRecipes() {
    setPhase('loading')
    setErrorMsg('')
    setCookedIds(new Set())

    const result = await callClaudeJson(
      [{ role: 'user', content: buildUserPrompt(pantry) }],
      { system: buildSystemPrompt(profile || {}), max_tokens: 2048, temperature: 0.8 }
    )

    if (!result.ok || !Array.isArray(result.data?.ricette)) {
      setErrorMsg(result.error || 'Risposta non valida. Riprova.')
      setPhase('error')
      return
    }

    setRecipes(result.data.ricette.map((r, i) => ({ ...r, _id: `recipe-${Date.now()}-${i}` })))
    setPhase('results')
  }

  async function handleCook(recipe) {
    setCookedIds((prev) => new Set([...prev, recipe._id]))
    await addRecipeToHistory(recipe)

    // Scale pantry (best-effort by name match)
    if (recipe.ingredienti_usati?.length) {
      const updated = computeUpdatedPantry(pantry, recipe.ingredienti_usati)
      // Persist via replacePantry exposed from appState
      if (appState.replacePantry) await appState.replacePantry(updated)
    }
  }

  // ── Loading ──
  if (phase === 'loading') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <LoadingPulse
          variant="card"
          count={3}
          message={`Cerco ricette per te${name ? `, ${name}` : ''}…`}
        />
      </div>
    )
  }

  // ── Error ──
  if (phase === 'error') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-4 text-center">
        <p className="text-base font-semibold text-sage-800">Ops!</p>
        <p className="text-sm text-stone-warm-500 max-w-xs">{errorMsg}</p>
        <Button variant="secondary" onClick={() => setPhase('idle')}>
          <RefreshCw size={16} /> Torna indietro
        </Button>
      </div>
    )
  }

  // ── Results ──
  if (phase === 'results') {
    return (
      <div className="flex-1 flex flex-col">
        <div className="px-4 pt-4 pb-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-sage-700">3 ricette per te</p>
          <Button variant="ghost" size="sm" onClick={fetchRecipes}>
            <RefreshCw size={14} /> Altre idee
          </Button>
        </div>
        <div className="px-4 pb-6 space-y-4">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
              cooked={cookedIds.has(recipe._id)}
              onCook={handleCook}
            />
          ))}
        </div>
      </div>
    )
  }

  // ── Idle ──
  return (
    <div className="flex-1 flex flex-col">
      {/* CTA principale */}
      <div className="px-4 pt-4 pb-3">
        <Button variant="terra" size="lg" fullWidth onClick={fetchRecipes}>
          <Sparkles size={20} />
          {pantry.length === 0
            ? 'Cosa cucino oggi?'
            : `Cosa cucino con ${pantry.length} ingredienti?`}
        </Button>
        {pantry.length === 0 && (
          <p className="text-xs text-stone-warm-400 text-center mt-2">
            Aggiungi ingredienti alla dispensa per ricette più precise
          </p>
        )}
      </div>

      {/* History */}
      {recipeHistory.length > 0 ? (
        <div className="px-4 pb-6">
          <p className="text-xs font-bold text-stone-warm-400 uppercase tracking-wide mb-3">
            Ultime ricette cucinate
          </p>
          <div className="space-y-4">
            {recipeHistory.slice(0, 5).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} cooked />
            ))}
          </div>
        </div>
      ) : (
        <EmptyState
          illustration="recipe"
          title="Nessuna ricetta ancora"
          description="Premi il bottone qui sopra e ti suggerisco 3 ricette personalizzate per i tuoi obiettivi."
        />
      )}
    </div>
  )
}
