function Bone({ className = '' }) {
  return (
    <div
      className={[
        'bg-cream-300 rounded-xl animate-pulse',
        className,
      ].join(' ')}
    />
  )
}

function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-cream-200 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <Bone className="h-4 w-2/3 mb-3" />
      <Bone className="h-3 w-full mb-2" />
      <Bone className="h-3 w-4/5" />
    </div>
  )
}

function ListSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 bg-white rounded-2xl border border-cream-200 p-4">
          <Bone className="w-10 h-10 rounded-xl flex-shrink-0" />
          <div className="flex-1">
            <Bone className="h-3.5 w-1/2 mb-2" />
            <Bone className="h-3 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  )
}

function InlineSkeleton({ lines = 2 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Bone
          key={i}
          className={['h-3', i === lines - 1 ? 'w-2/3' : 'w-full'].join(' ')}
        />
      ))}
    </div>
  )
}

export default function LoadingPulse({ variant = 'card', count = 1, message }) {
  return (
    <div>
      {message && (
        <p className="text-sm text-stone-warm-500 text-center mb-4 animate-pulse">
          {message}
        </p>
      )}
      {variant === 'card' && (
        <div className="space-y-3">
          {Array.from({ length: count }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      )}
      {variant === 'list' && <ListSkeleton rows={count} />}
      {variant === 'inline' && <InlineSkeleton lines={count} />}
    </div>
  )
}
