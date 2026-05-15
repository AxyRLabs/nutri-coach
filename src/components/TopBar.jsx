export default function TopBar({ title, action }) {
  return (
    <header className="sticky top-0 z-40 bg-cream-100/90 backdrop-blur-sm border-b border-cream-300">
      <div className="flex items-center justify-between px-4 h-14">
        <h1 className="text-lg font-semibold text-sage-900 tracking-tight">{title}</h1>
        {action && <div>{action}</div>}
      </div>
    </header>
  )
}
