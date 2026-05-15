function PantryIllustration() {
  return (
    <svg viewBox="0 0 120 100" className="w-28 h-24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shelf */}
      <rect x="10" y="62" width="100" height="5" rx="2" fill="#ede5d5" />
      <rect x="10" y="30" width="100" height="5" rx="2" fill="#ede5d5" />
      {/* Jar 1 */}
      <rect x="22" y="40" width="18" height="22" rx="4" fill="#ccdacc" />
      <rect x="25" y="37" width="12" height="5" rx="2" fill="#a5bfa5" />
      <ellipse cx="31" cy="49" rx="5" ry="3" fill="#a5bfa5" opacity="0.5" />
      {/* Jar 2 tall */}
      <rect x="48" y="35" width="14" height="27" rx="4" fill="#f5cfb6" />
      <rect x="50" y="32" width="10" height="5" rx="2" fill="#e58858" />
      <ellipse cx="55" cy="44" rx="4" ry="2.5" fill="#e58858" opacity="0.4" />
      {/* Jar 3 small */}
      <rect x="70" y="45" width="14" height="17" rx="3" fill="#ccdacc" />
      <rect x="72" y="42" width="10" height="4" rx="2" fill="#779d77" />
      {/* Leaf accent */}
      <path d="M88 20 C85 23 82 28 83 32 C84 36 86 38 88 39 C90 38 92 36 93 32 C94 28 91 23 88 20Z" fill="#a5bfa5" />
      <rect x="87" y="36" width="2" height="6" rx="1" fill="#779d77" />
    </svg>
  )
}

function RecipeIllustration() {
  return (
    <svg viewBox="0 0 120 100" className="w-28 h-24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Pan */}
      <ellipse cx="60" cy="65" rx="35" ry="12" fill="#ede5d5" />
      <rect x="25" y="53" width="70" height="16" rx="8" fill="#ddd3be" />
      <rect x="88" y="58" width="22" height="6" rx="3" fill="#c8b99e" />
      {/* Steam */}
      <path d="M42 46 Q44 40 42 34" stroke="#a5bfa5" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M60 44 Q62 38 60 32" stroke="#a5bfa5" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M78 46 Q80 40 78 34" stroke="#a5bfa5" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Food */}
      <ellipse cx="45" cy="57" rx="9" ry="7" fill="#f5cfb6" />
      <ellipse cx="60" cy="55" rx="10" ry="7" fill="#e58858" opacity="0.7" />
      <ellipse cx="75" cy="57" rx="8" ry="6" fill="#ccdacc" />
    </svg>
  )
}

function GenericIllustration() {
  return (
    <svg viewBox="0 0 120 100" className="w-28 h-24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="50" r="30" fill="#e6ede6" />
      <path d="M60 30 C54 34 48 42 50 52 C52 62 56 66 60 68 C64 66 68 62 70 52 C72 42 66 34 60 30Z" fill="#4a7c59" opacity="0.8" />
      <rect x="59" y="62" width="2" height="10" rx="1" fill="#4a7c59" opacity="0.7" />
    </svg>
  )
}

const illustrations = {
  pantry: PantryIllustration,
  recipe: RecipeIllustration,
  generic: GenericIllustration,
}

export default function EmptyState({ illustration = 'generic', title, description, action }) {
  const Illustration = illustrations[illustration] || GenericIllustration
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className="mb-4 opacity-90">
        <Illustration />
      </div>
      {title && (
        <h3 className="text-lg font-semibold text-sage-800 mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-stone-warm-500 max-w-xs leading-relaxed mb-6">
          {description}
        </p>
      )}
      {action && <div>{action}</div>}
    </div>
  )
}
