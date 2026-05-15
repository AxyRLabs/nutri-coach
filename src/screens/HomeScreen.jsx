import { Camera, ChefHat, ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'

const CATEGORY_EMOJI = {
  proteina:    '🥩',
  carboidrato: '🌾',
  verdura:     '🥦',
  frutta:      '🍎',
  latticino:   '🧀',
  grasso:      '🫒',
  altro:       '📦',
}

function getGreeting(name) {
  const h = new Date().getHours()
  const greet = name ? `Ciao ${name}` : 'Ciao'
  if (h >= 5 && h < 12)  return { title: `${greet}! 👋`, sub: 'Pronta a iniziare bene la giornata?' }
  if (h >= 12 && h < 17) return { title: `${greet}! 👋`, sub: 'Come stai andando oggi?' }
  if (h >= 17 && h < 22) return { title: `${greet}! 👋`, sub: 'Cosa cuciniamo stasera?' }
  return { title: `${greet}! 👋`, sub: 'Ancora sveglia?' }
}

function AnimatedCount({ value }) {
  return (
    <span
      key={value}
      className="text-3xl font-bold text-sage-700 inline-block"
      style={{ animation: 'stepIn 0.4s ease-out both' }}
    >
      {value}
    </span>
  )
}

function PantryCard({ pantry, onNavigate }) {
  const total = pantry.length
  const byCategory = pantry.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {})

  return (
    <Card onClick={() => onNavigate('dispensa')} padded={false}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-stone-warm-400 uppercase tracking-wide">La tua dispensa</p>
          <ArrowRight size={16} className="text-stone-warm-300" />
        </div>

        {total === 0 ? (
          <p className="text-sm text-stone-warm-400 italic">Dispensa vuota — aggiungi uno scontrino</p>
        ) : (
          <>
            <div className="flex items-baseline gap-2 mb-3">
              <AnimatedCount value={total} />
              <span className="text-sm text-stone-warm-500">ingredienti</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(byCategory).map(([cat, count]) => (
                <span key={cat} className="flex items-center gap-1 text-xs bg-cream-200 text-sage-700 px-2.5 py-1 rounded-lg">
                  {CATEGORY_EMOJI[cat] || '📦'} {count}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </Card>
  )
}

function RecipesCard({ recipeHistory, onNavigate }) {
  return (
    <Card onClick={() => onNavigate('ricette')} padded={false}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-stone-warm-400 uppercase tracking-wide">Ultime ricette</p>
          <ArrowRight size={16} className="text-stone-warm-300" />
        </div>

        {recipeHistory.length === 0 ? (
          <p className="text-sm text-stone-warm-400 italic">Nessuna ricetta ancora cucinata</p>
        ) : (
          <div className="space-y-2">
            {recipeHistory.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sage-400 flex-shrink-0" />
                <p className="text-sm text-sage-800 truncate">{r.titolo}</p>
                {r.tempo_min && (
                  <span className="text-xs text-stone-warm-400 flex-shrink-0">{r.tempo_min}min</span>
                )}
              </div>
            ))}
            {recipeHistory.length > 3 && (
              <p className="text-xs text-stone-warm-400">+{recipeHistory.length - 3} altre…</p>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}

export default function HomeScreen({ appState, navigate }) {
  const { profile, pantry, recipeHistory } = appState
  const { title, sub } = getGreeting(profile?.name)

  return (
    <div className="flex-1 px-4 py-5 flex flex-col gap-4">
      {/* Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-sage-900">{title}</h2>
        <p className="text-stone-warm-500 text-sm mt-0.5">{sub}</p>
      </div>

      {/* Cards */}
      <PantryCard   pantry={pantry}             onNavigate={navigate} />
      <RecipesCard  recipeHistory={recipeHistory} onNavigate={navigate} />

      {/* CTAs */}
      <div className="flex gap-3 mt-auto pt-2">
        <Button variant="secondary" fullWidth onClick={() => navigate('dispensa')}>
          <Camera size={18} />
          Scontrino
        </Button>
        <Button variant="terra" fullWidth onClick={() => navigate('ricette')}>
          <ChefHat size={18} />
          Ricette
        </Button>
      </div>
    </div>
  )
}
