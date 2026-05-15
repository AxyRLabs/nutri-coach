function ChipGroup({ options, value, onChange, multi = false }) {
  function toggle(v) {
    if (multi) {
      onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v])
    } else {
      onChange(v === value ? '' : v)
    }
  }
  function isActive(v) {
    return multi ? value.includes(v) : value === v
  }
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(({ value: v, label }) => (
        <button
          key={v}
          type="button"
          onClick={() => toggle(v)}
          className={[
            'px-3.5 py-2 rounded-xl text-sm font-medium border-2 transition-all',
            isActive(v)
              ? 'border-sage-500 bg-sage-500 text-white'
              : 'border-cream-300 bg-white text-sage-800',
          ].join(' ')}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

const WORKOUT_TYPES = [
  { value: 'forza',   label: 'Forza / pesi' },
  { value: 'cardio',  label: 'Cardio' },
  { value: 'ibrido',  label: 'Misto' },
  { value: 'sport',   label: 'Sport specifico' },
  { value: 'nessuno', label: 'Nessuno' },
]
const FREQUENCY = [
  { value: '1', label: '1×/sett' },
  { value: '2', label: '2×/sett' },
  { value: '3', label: '3×/sett' },
  { value: '4', label: '4×/sett' },
  { value: '5+', label: '5+/sett' },
]
const DURATION = [
  { value: '30', label: '~30 min' },
  { value: '45', label: '~45 min' },
  { value: '60', label: '~60 min' },
  { value: '90', label: '90+ min' },
]
const TIME_OF_DAY = [
  { value: 'mattina',    label: 'Mattina' },
  { value: 'pomeriggio', label: 'Pomeriggio' },
  { value: 'sera',       label: 'Sera' },
]

export default function Step3Allenamento({ data, onChange }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-2xl font-bold text-sage-900">Allenamento</h2>
        <p className="text-stone-warm-500 text-sm mt-1">
          Anche "nessuno" è una risposta valida — nessun giudizio.
        </p>
      </div>

      <div>
        <p className="text-sm font-semibold text-sage-800 mb-2">Tipo di allenamento</p>
        <ChipGroup options={WORKOUT_TYPES} value={data.workoutType} onChange={(v) => onChange('workoutType', v)} />
      </div>

      {data.workoutType && data.workoutType !== 'nessuno' && (
        <>
          <div>
            <p className="text-sm font-semibold text-sage-800 mb-2">Frequenza settimanale</p>
            <ChipGroup options={FREQUENCY} value={data.workoutFrequency} onChange={(v) => onChange('workoutFrequency', v)} />
          </div>

          <div>
            <p className="text-sm font-semibold text-sage-800 mb-2">Durata media</p>
            <ChipGroup options={DURATION} value={data.workoutDuration} onChange={(v) => onChange('workoutDuration', v)} />
          </div>

          <div>
            <p className="text-sm font-semibold text-sage-800 mb-2">Momento preferito</p>
            <ChipGroup options={TIME_OF_DAY} value={data.workoutTime} onChange={(v) => onChange('workoutTime', v)} />
          </div>
        </>
      )}
    </div>
  )
}
