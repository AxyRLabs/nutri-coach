export default function Stepper({ current, total, label }) {
  const pct = Math.round((current / total) * 100)

  return (
    <div className="px-4 pt-3 pb-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-stone-warm-500">
          {label || `Passo ${current} di ${total}`}
        </span>
        <span className="text-xs font-semibold text-sage-600">{pct}%</span>
      </div>
      <div className="h-1.5 bg-cream-300 rounded-full overflow-hidden">
        <div
          className="h-full bg-sage-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
