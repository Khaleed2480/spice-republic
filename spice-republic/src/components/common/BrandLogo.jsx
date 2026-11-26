export default function BrandLogo({ variant = 'dark', className = '' }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-charcoal'

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className="w-8 h-8 rounded-md bg-republic-red flex items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 text-warm-cream fill-current"
        >
          <path d="M12.7 2.4c.2 2.4-1 4.2-2.3 5.7-1.1 1.3-2.2 2.5-2.2 4.4 0 2.1 1.7 3.8 3.8 3.8 2.2 0 3.8-1.7 3.8-4 0-1.6-.7-3.1-1.7-4.5.9.3 2.1 1.1 2.9 2.4.7 1.1 1 2.4 1 3.7 0 3.7-2.8 6.6-6.2 6.6S5.5 17.6 5.5 13.8c0-3.2 2-5.4 3.8-7.4 1.2-1.3 2.4-2.6 3.4-4z" />
        </svg>
      </span>
      <span
        className={`font-display font-bold text-lg tracking-tight ${textColor}`}
      >
        Spice Republic
      </span>
    </div>
  )
}