const GOALS = [
  { value: 'dimagrire',      label: 'Perdere grasso',       emoji: '🔥' },
  { value: 'muscolo',        label: 'Guadagnare muscolo',   emoji: '💪' },
  { value: 'ricomposizione', label: 'Ricomposizione',       emoji: '⚖️' },
  { value: 'performance',    label: 'Performance sportiva', emoji: '🏃' },
  { value: 'salute',         label: 'Salute generale',      emoji: '🌿' },
]

export default function Step4Obiettivi({ data, onChange }) {
  function toggleGoal(v) {
    const current = data.goals || []
    onChange('goals', current.includes(v) ? current.filter((g) => g !== v) : [...current, v])
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-2xl font-bold text-sage-900">I tuoi obiettivi</h2>
        <p className="text-stone-warm-500 text-sm mt-1">
          Seleziona tutto quello che ti riguarda — puoi sceglierne più di uno.
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {GOALS.map(({ value, label, emoji }) => {
          const active = (data.goals || []).includes(value)
          return (
            <button
              key={value}
              type="button"
              onClick={() => toggleGoal(value)}
              className={[
                'flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all',
                active
                  ? 'border-sage-500 bg-sage-50'
                  : 'border-cream-300 bg-white',
              ].join(' ')}
            >
              <span className="text-xl w-8 text-center">{emoji}</span>
              <span className={['text-sm font-semibold', active ? 'text-sage-800' : 'text-sage-700'].join(' ')}>
                {label}
              </span>
              <span className={[
                'ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                active ? 'border-sage-500 bg-sage-500' : 'border-cream-400',
              ].join(' ')}>
                {active && (
                  <svg viewBox="0 0 10 8" className="w-3 h-2.5" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            </button>
          )
        })}
      </div>

      <div>
        <label className="block text-sm font-semibold text-sage-800 mb-2">
          Qualcos'altro? <span className="text-stone-warm-400 font-normal">(opzionale)</span>
        </label>
        <textarea
          value={data.goalsNote || ''}
          onChange={(e) => onChange('goalsNote', e.target.value)}
          placeholder="Es. vorrei avere più energia, prepararmi a una gara…"
          rows={3}
          className="w-full bg-white border-2 border-cream-300 rounded-2xl px-4 py-3 text-sage-900 placeholder-stone-warm-400 focus:outline-none focus:border-sage-400 transition-colors text-sm resize-none"
        />
      </div>
    </div>
  )
}
