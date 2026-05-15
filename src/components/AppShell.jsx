export default function AppShell({ children }) {
  return (
    <div className="min-h-svh bg-cream-100 flex justify-center">
      <div className="w-full max-w-[900px] min-h-svh flex flex-col relative">
        {children}
      </div>
    </div>
  )
}
