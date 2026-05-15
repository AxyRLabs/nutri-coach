const ACTIVITY_LABELS = {
  sedentario: 'Sedentaria',
  leggero:    'Leggera',
  moderato:   'Moderata',
  intenso:    'Intensa',
}
const WORKOUT_LABELS = {
  forza:   'Forza / pesi',
  cardio:  'Cardio',
  ibrido:  'Misto',
  sport:   'Sport specifico',
  nessuno: 'Nessuno',
}
const GOAL_LABELS = {
  dimagrire:      'Perdere grasso',
  muscolo:        'Guadagnare muscolo',
  ricomposizione: 'Ricomposizione',
  performance:    'Performance sportiva',
  salute:         'Salute generale',
}

function Row({ label, value }) {
  if (!value) return null
  return (
    <div className="flex justify-between items-baseline gap-4 py-2 border-b border-cream-200 last:border-0">
      <span className="text-xs text-stone-warm-400 font-medium">{label}</span>
      <span className="text-sm text-sage-800 font-medium text-right">{value}</span>
    </div>
  )
}

export default function Step6Conferma({ data }) {
  const goals = (data.goals || []).map((g) => GOAL_LABELS[g]).filter(Boolean).join(', ')
  const restrictions = [
    ...(data.dietPreferences || []).map((p) => p.replace('_', ' ')),
    ...(data.allergies || []),
    ...(data.intolerances || []),
  ].join(', ')

  const workoutSummary = data.workoutType === 'nessuno' || !data.workoutType
    ? 'Nessun allenamento'
    : [WORKOUT_LABELS[data.workoutType], data.workoutFrequency && `${data.workoutFrequency}/sett`].filter(Boolean).join(' · ')

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-2xl font-bold text-sage-900 leading-snug">
          Perfetto {data.name}, ecco cosa ho capito di te:
        </h2>
        <p className="text-stone-warm-500 text-sm mt-1">
          Puoi modificare tutto questo in qualsiasi momento dal profilo.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-cream-200 px-4 py-1 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <Row label="Età" value={data.age ? `${data.age} anni` : null} />
        <Row
          label="Fisico"
          value={data.weight && data.height ? `${data.weight} kg · ${data.height} cm` : null}
        />
        <Row label="Attività" value={ACTIVITY_LABELS[data.activity] || null} />
        <Row label="Sonno" value={data.sleep ? `${data.sleep} ore/notte` : null} />
        <Row label="Professione" value={data.profession || null} />
      </div>

      <div className="bg-white rounded-2xl border border-cream-200 px-4 py-1 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <Row label="Allenamento" value={workoutSummary || null} />
        <Row label="Obiettivi" value={goals || null} />
        <Row label="Restrizioni" value={restrictions || 'Nessuna'} />
      </div>

      <div className="bg-sage-50 border border-sage-200 rounded-2xl p-4">
        <p className="text-sm text-sage-700 leading-relaxed">
          Userò questi dati per suggerirti ricette personalizzate e calcolare i macros giusti per te. Iniziamo!
        </p>
      </div>
    </div>
  )
}
