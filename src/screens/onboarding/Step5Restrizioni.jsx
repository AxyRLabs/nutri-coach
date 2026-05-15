const DIET_PREFS = [
  { value: 'vegetariano',  label: 'Vegetariana' },
  { value: 'vegano',       label: 'Vegana' },
  { value: 'senza_glutine', label: 'Senza glutine' },
  { value: 'senza_lattosio', label: 'Senza lattosio' },
  { value: 'kosher',       label: 'Kosher' },
  { value: 'halal',        label: 'Halal' },
]

function ChipToggle({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'px-3.5 py-2 rounded-xl text-sm font-medium border-2 transition-all',
        active
          ? 'border-terra-400 bg-terra-50 text-terra-700'
          : 'border-cream-300 bg-white text-sage-800',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

function TagInput({ label, placeholder, value, onChange }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const v = e.target.value.trim().replace(/,$/, '')
      if (v && !value.includes(v)) {
        onChange([...value, v])
        e.target.value = ''
      }
    }
  }
  function removeTag(tag) {
    onChange(value.filter((t) => t !== tag))
  }
  return (
    <div>
      <label className="block text-sm font-semibold text-sage-800 mb-2">
        {label} <span className="text-stone-warm-400 font-normal">(opzionale)</span>
      </label>
      <div className="bg-white border-2 border-cream-300 rounded-2xl px-3 py-2 flex flex-wrap gap-2 min-h-[52px]">
        {value.map((tag) => (
          <span key={tag} className="flex items-center gap-1 bg-cream-200 text-sage-800 text-xs font-medium px-2.5 py-1 rounded-lg">
            {tag}
            <button type="button" onClick={() => removeTag(tag)} className="text-stone-warm-400 hover:text-sage-700">×</button>
          </span>
        ))}
        <input
          type="text"
          onKeyDown={handleKeyDown}
          placeholder={value.length === 0 ? placeholder : 'Aggiungi…'}
          className="flex-1 min-w-[120px] text-sm text-sage-900 placeholder-stone-warm-400 outline-none bg-transparent"
        />
      </div>
      <p className="text-xs text-stone-warm-400 mt-1">Premi Invio o virgola per aggiungere</p>
    </div>
  )
}

export default function Step5Restrizioni({ data, onChange }) {
  function togglePref(v) {
    const current = data.dietPreferences || []
    onChange('dietPreferences', current.includes(v) ? current.filter((p) => p !== v) : [...current, v])
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-2xl font-bold text-sage-900">Restrizioni alimentari</h2>
        <p className="text-stone-warm-500 text-sm mt-1">
          Tutto opzionale — salta pure se non hai restrizioni.
        </p>
      </div>

      <div>
        <p className="text-sm font-semibold text-sage-800 mb-2">Preferenze dietetiche</p>
        <div className="flex flex-wrap gap-2">
          {DIET_PREFS.map(({ value, label }) => (
            <ChipToggle
              key={value}
              label={label}
              active={(data.dietPreferences || []).includes(value)}
              onClick={() => togglePref(value)}
            />
          ))}
        </div>
      </div>

      <TagInput
        label="Allergie"
        placeholder="Es. arachidi, sesamo…"
        value={data.allergies || []}
        onChange={(v) => onChange('allergies', v)}
      />

      <TagInput
        label="Intolleranze"
        placeholder="Es. fruttosio, nichel…"
        value={data.intolerances || []}
        onChange={(v) => onChange('intolerances', v)}
      />

      <div>
        <label className="block text-sm font-semibold text-sage-800 mb-2">
          Altro <span className="text-stone-warm-400 font-normal">(opzionale)</span>
        </label>
        <textarea
          value={data.otherRestrictions || ''}
          onChange={(e) => onChange('otherRestrictions', e.target.value)}
          placeholder="Qualsiasi altra cosa che devo sapere…"
          rows={2}
          className="w-full bg-white border-2 border-cream-300 rounded-2xl px-4 py-3 text-sage-900 placeholder-stone-warm-400 focus:outline-none focus:border-sage-400 transition-colors text-sm resize-none"
        />
      </div>
    </div>
  )
}
