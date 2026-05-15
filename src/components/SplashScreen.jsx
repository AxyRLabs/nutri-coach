export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-cream-100 flex flex-col items-center justify-center z-50">
      <div className="w-20 h-20 bg-sage-500 rounded-3xl flex items-center justify-center shadow-lg shadow-sage-500/25 mb-6 animate-pulse">
        <svg viewBox="0 0 40 40" className="w-12 h-12" fill="none">
          <path
            d="M20 6 C15 10 10 17 12 25 C14 33 17 36 20 37 C23 36 26 33 28 25 C30 17 25 10 20 6Z"
            fill="#faf8f5"
          />
          <rect x="18.5" y="33" width="3" height="5" rx="1.5" fill="#faf8f5" />
        </svg>
      </div>
      <p className="text-sage-700 font-semibold text-lg tracking-tight">NutriCoach</p>
      <p className="text-stone-warm-400 text-sm mt-1">Caricamento in corso…</p>
    </div>
  )
}
