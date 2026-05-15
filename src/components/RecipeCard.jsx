import { useState } from 'react'
import { Clock, ChevronDown, ChevronUp, CheckCircle, ShoppingBag } from 'lucide-react'
import Button from './Button'

const DIFFICULTY_STYLES = {
  facile: 'bg-sage-100 text-sage-700',
  media:  'bg-amber-100 text-amber-700',
  alta:   'bg-red-100 text-red-700',
}

function MacroPill({ label, value, color }) {
  return (
    <div className={`flex flex-col items-center px-2.5 py-1.5 rounded-xl ${color}`}>
      <span className="text-xs font-bold leading-none">{value}</span>
      <span className="text-[10px] opacity-70 mt-0.5">{label}</span>
    </div>
  )
}

export default function RecipeCard({ recipe, onCook, cooked = false }) {
  const [expanded, setExpanded] = useState(false)
  const { titolo, tempo_min, difficolta, macros, ingredienti_usati = [],
          ingredienti_mancanti = [], passi = [], perche_funziona } = recipe

  return (
    <div className={[
      'bg-white rounded-3xl border shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden transition-all',
      cooked ? 'border-sage-300 opacity-70' : 'border-cream-200',
    ].join(' ')}>

      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-base font-bold text-sage-900 leading-snug flex-1">{titolo}</h3>
          {cooked && (
            <span className="flex items-center gap-1 text-xs text-sage-600 font-medium flex-shrink-0">
              <CheckCircle size={14} /> Cucinata
            </span>
          )}
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="flex items-center gap-1 text-xs text-stone-warm-500">
            <Clock size={13} /> {tempo_min} min
          </span>
          {difficolta && (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${DIFFICULTY_STYLES[difficolta] || DIFFICULTY_STYLES.facile}`}>
              {difficolta}
            </span>
          )}
        </div>

        {/* Macros */}
        {macros && (
          <div className="flex gap-2">
            <MacroPill label="kcal"      value={macros.kcal}       color="bg-terra-50 text-terra-700" />
            <MacroPill label="proteine"  value={`${macros.proteina_g}g`}  color="bg-sage-50 text-sage-700" />
            <MacroPill label="carboidr." value={`${macros.carbo_g}g`}     color="bg-amber-50 text-amber-700" />
            <MacroPill label="grassi"    value={`${macros.grassi_g}g`}    color="bg-cream-200 text-stone-warm-600" />
          </div>
        )}
      </div>

      {/* Ingredients */}
      <div className="px-4 pb-3 space-y-2">
        {ingredienti_usati.length > 0 && (
          <div>
            <p className="text-[11px] font-bold text-stone-warm-400 uppercase tracking-wide mb-1.5">
              Dalla tua dispensa
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ingredienti_usati.map((ing, i) => (
                <span key={i} className="text-xs bg-sage-50 text-sage-700 border border-sage-200 px-2 py-1 rounded-lg">
                  {ing.name} {ing.quantity}{ing.unit}
                </span>
              ))}
            </div>
          </div>
        )}

        {ingredienti_mancanti.length > 0 && (
          <div>
            <p className="text-[11px] font-bold text-stone-warm-400 uppercase tracking-wide mb-1.5 flex items-center gap-1">
              <ShoppingBag size={11} /> Da comprare
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ingredienti_mancanti.map((ing, i) => (
                <span key={i} className="text-xs bg-cream-200 text-stone-warm-600 border border-cream-300 px-2 py-1 rounded-lg">
                  {ing.name} {ing.quantity}{ing.unit}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Perché funziona */}
      {perche_funziona && (
        <div className="mx-4 mb-3 bg-sage-50 border border-sage-100 rounded-2xl px-3 py-2">
          <p className="text-xs text-sage-700 leading-relaxed">💡 {perche_funziona}</p>
        </div>
      )}

      {/* Steps (expandable) */}
      {passi.length > 0 && (
        <div className="border-t border-cream-200">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-sage-700"
          >
            Passaggi ({passi.length})
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {expanded && (
            <ol className="px-4 pb-4 space-y-3">
              {passi.map((passo, i) => (
                <li key={i} className="flex gap-3 text-sm text-sage-800 leading-relaxed">
                  <span className="w-6 h-6 bg-sage-100 text-sage-700 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {passo}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {/* CTA */}
      {!cooked && onCook && (
        <div className="px-4 pb-4">
          <Button variant="primary" size="md" fullWidth onClick={() => onCook(recipe)}>
            L'ho cucinata! ✓
          </Button>
        </div>
      )}
    </div>
  )
}
