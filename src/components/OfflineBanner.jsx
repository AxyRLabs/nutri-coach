import { WifiOff } from 'lucide-react'

export default function OfflineBanner({ isOnline }) {
  if (isOnline) return null
  return (
    <div className="fixed top-14 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none">
      <div className="bg-amber-600 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
        <WifiOff size={13} />
        Sei offline — le funzioni AI non sono disponibili
      </div>
    </div>
  )
}
