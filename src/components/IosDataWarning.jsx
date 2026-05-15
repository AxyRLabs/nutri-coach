import { useState } from 'react'
import { X } from 'lucide-react'

export default function IosDataWarning({ onDismiss }) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  function dismiss() {
    setVisible(false)
    onDismiss?.()
  }

  return (
    <div className="mx-4 mb-3">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2.5">
        <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠️</span>
        <p className="text-xs text-amber-700 leading-relaxed flex-1">
          Per non perdere la tua dispensa, installa NutriCoach sulla schermata Home (Safari cancella i dati delle app web dopo qualche giorno).
        </p>
        <button onClick={dismiss} className="text-amber-400 flex-shrink-0">
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
