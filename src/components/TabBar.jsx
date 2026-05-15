import { Home, Package, ChefHat, User } from 'lucide-react'

const tabs = [
  { id: 'home',     label: 'Home',     Icon: Home },
  { id: 'dispensa', label: 'Dispensa', Icon: Package },
  { id: 'ricette',  label: 'Ricette',  Icon: ChefHat },
  { id: 'profilo',  label: 'Profilo',  Icon: User },
]

export default function TabBar({ active, onChange }) {
  return (
    <nav className="sticky bottom-0 z-40 bg-cream-100/95 backdrop-blur-sm border-t border-cream-300 safe-area-bottom">
      <div className="flex">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={[
                'flex-1 flex flex-col items-center gap-1 py-2.5 px-1 transition-colors duration-150',
                isActive ? 'text-sage-600' : 'text-stone-warm-400',
              ].join(' ')}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.2 : 1.7}
                className={isActive ? 'text-sage-600' : 'text-stone-warm-400'}
              />
              <span
                className={[
                  'text-[10px] font-medium leading-none',
                  isActive ? 'text-sage-600' : 'text-stone-warm-400',
                ].join(' ')}
              >
                {label}
              </span>
              {isActive && (
                <span className="absolute bottom-0 w-6 h-0.5 bg-sage-500 rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
