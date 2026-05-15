import { useState } from 'react'
import { X, Share, PlusSquare } from 'lucide-react'
import Button from './Button'

function SafareShareIcon() {
  return (
    <svg viewBox="0 0 28 36" className="w-7 h-9" fill="none">
      <rect x="1" y="8" width="26" height="26" rx="5" fill="#e6ede6" stroke="#4a7c59" strokeWidth="1.5" />
      <path d="M14 2 L14 22" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 7 L14 2 L19 7" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8" y="18" width="12" height="3" rx="1.5" fill="#4a7c59" opacity="0.4" />
      <rect x="8" y="24" width="12" height="3" rx="1.5" fill="#4a7c59" opacity="0.4" />
    </svg>
  )
}

function IosStep({ number, icon, text }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-6 h-6 rounded-full bg-sage-100 text-sage-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
        {number}
      </div>
      <div className="flex items-center gap-2">
        {icon && <span className="text-sage-600">{icon}</span>}
        <p className="text-sm text-sage-800 leading-snug">{text}</p>
      </div>
    </div>
  )
}

function IosModal({ onSnooze }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onSnooze} />
      <div className="relative w-full max-w-[900px] mx-auto bg-white rounded-t-3xl px-5 pt-5 pb-10 shadow-2xl">
        {/* Handle */}
        <div className="w-10 h-1 bg-cream-300 rounded-full mx-auto mb-4" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-sage-500 rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 20 20" className="w-5 h-5">
                <path d="M10 3 C8 5 6 8 7 11 C8 14 9 15 10 16 C11 15 12 14 13 11 C14 8 12 5 10 3Z" fill="#faf8f5" />
                <rect x="9.3" y="14" width="1.4" height="3" rx="0.7" fill="#faf8f5" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-sage-900 text-sm">Installa NutriCoach</p>
              <p className="text-xs text-stone-warm-400">Per non perdere i tuoi dati</p>
            </div>
          </div>
          <button onClick={onSnooze} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream-200 text-stone-warm-500">
            <X size={16} />
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 mb-5">
          <p className="text-xs text-amber-700 leading-relaxed">
            Safari cancella i dati delle app web non installate dopo ~7 giorni. Installa l'app per non perdere la tua dispensa.
          </p>
        </div>

        <p className="text-xs font-semibold text-stone-warm-400 uppercase tracking-wide mb-3">Come si fa su iPhone</p>
        <div className="space-y-3.5 mb-6">
          <IosStep number="1" icon={<SafareShareIcon />} text='Tocca il pulsante Condividi ⬆️ in fondo a Safari' />
          <IosStep number="2" icon={<PlusSquare size={20} />} text='Scorri in basso e tocca "Aggiungi alla schermata Home"' />
          <IosStep number="3" text='Tocca "Aggiungi" in alto a destra — fatto!' />
        </div>

        <Button variant="ghost" size="sm" fullWidth onClick={onSnooze}>
          Ricordamelo dopo
        </Button>
      </div>
    </div>
  )
}

function AndroidBanner({ onInstall, onSnooze }) {
  return (
    <div className="fixed bottom-[64px] left-0 right-0 z-40 flex justify-center px-3">
      <div className="w-full max-w-[900px] bg-white border border-cream-200 rounded-2xl shadow-lg p-3 flex items-center gap-3">
        <div className="w-9 h-9 bg-sage-500 rounded-xl flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 20 20" className="w-5 h-5">
            <path d="M10 3 C8 5 6 8 7 11 C8 14 9 15 10 16 C11 15 12 14 13 11 C14 8 12 5 10 3Z" fill="#faf8f5" />
            <rect x="9.3" y="14" width="1.4" height="3" rx="0.7" fill="#faf8f5" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-sage-900 leading-tight">Installa NutriCoach</p>
          <p className="text-xs text-stone-warm-400">Usa l'app anche offline</p>
        </div>
        <button onClick={onSnooze} className="text-stone-warm-400 p-1">
          <X size={16} />
        </button>
        <Button variant="primary" size="sm" onClick={onInstall}>
          Installa
        </Button>
      </div>
    </div>
  )
}

export default function InstallBanner({ shouldShowIos, shouldShowAndroid, onInstall, onSnooze }) {
  const [iosOpen, setIosOpen] = useState(true)

  if (shouldShowIos && iosOpen) {
    return <IosModal onSnooze={() => { setIosOpen(false); onSnooze() }} />
  }

  if (shouldShowAndroid) {
    return <AndroidBanner onInstall={onInstall} onSnooze={onSnooze} />
  }

  return null
}
