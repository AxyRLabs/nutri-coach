function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-sage-800 mb-1.5">{label}</label>
      {children}
    </div>
  )
}

function Input({ type = 'text', value, onChange, placeholder, suffix }) {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={type === 'number' ? 'decimal' : 'text'}
        className="w-full bg-white border-2 border-cream-300 rounded-2xl px-4 py-3 text-sage-900 placeholder-stone-warm-400 focus:outline-none focus:border-sage-400 transition-colors"
      />
      {suffix && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-stone-warm-400 font-medium">
          {suffix}
        </span>
      )}
    </div>
  )
}

const ACTIVITY_OPTIONS = [
  { value: 'sedentario', label: 'Sedentario', desc: 'Lavoro da scrivania, poco movimento' },
  { value: 'leggero',   label: 'Leggero',    desc: 'Qualche passeggiata o attività lieve' },
  { value: 'moderato',  label: 'Moderato',   desc: '3–4 allenamenti a settimana' },
  { value: 'intenso',   label: 'Intenso',    desc: 'Allenamento quotidiano o lavoro fisico' },
]

export default function Step2StileVita({ data, onChange, name }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-2xl font-bold text-sage-900">Il tuo stile di vita</h2>
        <p className="text-stone-warm-500 text-sm mt-1">
          Questi dati mi aiutano a calcolare i tuoi fabbisogni.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Field label="Età">
          <Input type="number" value={data.age} onChange={(v) => onChange('age', v)} placeholder="30" suffix="anni" />
        </Field>
        <Field label="Peso">
          <Input type="number" value={data.weight} onChange={(v) => onChange('weight', v)} placeholder="65" suffix="kg" />
        </Field>
        <Field label="Altezza">
          <Input type="number" value={data.height} onChange={(v) => onChange('height', v)} placeholder="168" suffix="cm" />
        </Field>
      </div>

      <Field label="Livello di attività fisica">
        <div className="grid grid-cols-2 gap-2">
          {ACTIVITY_OPTIONS.map(({ value, label, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => onChange('activity', value)}
              className={[
                'text-left p-3 rounded-2xl border-2 transition-all',
                data.activity === value
                  ? 'border-sage-500 bg-sage-50'
                  : 'border-cream-300 bg-white',
              ].join(' ')}
            >
              <p className="text-sm font-semibold text-sage-900">{label}</p>
              <p className="text-xs text-stone-warm-400 mt-0.5 leading-snug">{desc}</p>
            </button>
          ))}
        </div>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Ore di sonno">
          <Input type="number" value={data.sleep} onChange={(v) => onChange('sleep', v)} placeholder="7" suffix="ore" />
        </Field>
        <Field label="Professione">
          <input
            type="text"
            value={data.profession}
            onChange={(e) => onChange('profession', e.target.value)}
            placeholder="Es. insegnante"
            className="w-full bg-white border-2 border-cream-300 rounded-2xl px-3 py-3 text-sage-900 placeholder-stone-warm-400 focus:outline-none focus:border-sage-400 transition-colors text-sm"
          />
        </Field>
      </div>
    </div>
  )
}
