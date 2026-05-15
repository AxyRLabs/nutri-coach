export default function Card({ children, className = '', onClick, padded = true }) {
  const base = [
    'bg-white rounded-2xl',
    'shadow-[0_1px_3px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.04)]',
    'border border-cream-200',
    padded ? 'p-4' : '',
    onClick ? 'cursor-pointer active:scale-[0.99] transition-transform duration-100' : '',
    className,
  ].join(' ')

  return onClick
    ? <button onClick={onClick} className={base}>{children}</button>
    : <div className={base}>{children}</div>
}
