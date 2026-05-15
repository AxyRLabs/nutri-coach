const variants = {
  primary: [
    'bg-sage-500 text-white',
    'hover:bg-sage-600 active:bg-sage-700',
    'shadow-sm shadow-sage-500/20',
  ].join(' '),
  secondary: [
    'bg-cream-200 text-sage-800',
    'hover:bg-cream-300 active:bg-cream-400',
    'border border-cream-300',
  ].join(' '),
  ghost: [
    'bg-transparent text-sage-600',
    'hover:bg-sage-50 active:bg-sage-100',
  ].join(' '),
  danger: [
    'bg-red-50 text-red-600',
    'hover:bg-red-100 active:bg-red-200',
    'border border-red-200',
  ].join(' '),
  terra: [
    'bg-terra-500 text-white',
    'hover:bg-terra-600 active:bg-terra-700',
    'shadow-sm shadow-terra-500/20',
  ].join(' '),
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-xl',
  md: 'px-5 py-3 text-base rounded-2xl',
  lg: 'px-6 py-4 text-base font-semibold rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
    >
      {children}
    </button>
  )
}
