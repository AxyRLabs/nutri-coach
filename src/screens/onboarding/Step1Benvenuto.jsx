import { useEffect, useRef } from 'react'

export default function Step1Benvenuto({ data, onChange }) {
  const inputRef = useRef(null)
  useEffect(() => { inputRef.current?.focus() }, [])

  return (
    <div className="flex flex-col gap-6">
      {/* Illustration */}
      <div className="flex justify-center pt-2">
        <div className="w-20 h-20 bg-sage-500 rounded-3xl flex items-center justify-center shadow-lg shadow-sage-500/20">
          <svg viewBox="0 0 40 40" className="w-12 h-12" fill="none">
            <path d="M20 5 C14 9 9 17 11 25 C13 33 17 37 20 38 C23 37 27 33 29 25 C31 17 26 9 20 5Z" fill="#faf8f5" />
            <rect x="18.5" y="33" width="3" height="5" rx="1.5" fill="#faf8f5" />
          </svg>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-sage-900 leading-snug">
          Benvenuta in NutriCoach!
        </h2>
        <p className="text-stone-warm-500 mt-2 leading-relaxed text-sm">
          Il tuo assistente personale per mangiare bene, cucinare con quello che hai e raggiungere i tuoi obiettivi — senza stress.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-sage-800 mb-2">
          Come ti chiami?
        </label>
        <input
          ref={inputRef}
          type="text"
          placeholder="Il tuo nome…"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
          className="w-full text-xl font-medium bg-white border-2 border-cream-300 rounded-2xl px-4 py-3.5 text-sage-900 placeholder-stone-warm-400 focus:outline-none focus:border-sage-400 transition-colors"
          autoComplete="given-name"
        />
      </div>
    </div>
  )
}
