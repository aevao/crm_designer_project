/**
 * Векторная иллюстрация с CSS-анимацией (без GIF — меньше вес и чёткость на Retina).
 */
export function HeroIllustration() {
  return (
    <div
      className="motion-safe:animate-float-slow relative mx-auto w-full max-w-[min(100%,420px)] lg:mx-0 lg:max-w-none"
      aria-hidden
    >
      <svg
        viewBox="0 0 440 360"
        className="h-auto w-full overflow-visible drop-shadow-[0_20px_40px_-12px_color-mix(in_oklab,var(--accent)_25%,transparent)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hero-grad-screen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--surface)" />
            <stop offset="100%" stopColor="var(--surface-muted)" />
          </linearGradient>
          <linearGradient id="hero-grad-bar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <rect
          x="48"
          y="40"
          width="344"
          height="260"
          rx="20"
          className="stroke-[var(--border)]"
          strokeWidth="1.5"
          fill="url(#hero-grad-screen)"
        />

        <rect x="72" y="64" width="296" height="28" rx="8" fill="var(--surface-muted)" />
        <circle cx="88" cy="78" r="5" fill="#f87171" opacity="0.9" />
        <circle cx="106" cy="78" r="5" fill="#fbbf24" opacity="0.9" />
        <circle cx="124" cy="78" r="5" fill="#34d399" opacity="0.9" />

        <rect x="88" y="112" width="264" height="52" rx="12" fill="var(--surface)" className="stroke-[var(--border)]" strokeWidth="1" />
        <rect x="104" y="128" width="72" height="8" rx="4" fill="url(#hero-grad-bar)" className="motion-safe:animate-shimmer" />
        <rect x="104" y="142" width="140" height="6" rx="3" fill="var(--text-muted)" opacity="0.25" />
        <circle cx="318" cy="138" r="14" fill="color-mix(in oklab, var(--accent) 18%, transparent)" />
        <path
          d="M312 138 L316 142 L326 132"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect x="100" y="184" width="240" height="48" rx="12" fill="var(--surface)" className="stroke-[var(--border)]" strokeWidth="1" />
        <rect x="116" y="200" width="56" height="8" rx="4" fill="var(--accent)" opacity="0.45" />
        <rect x="116" y="214" width="120" height="6" rx="3" fill="var(--text-muted)" opacity="0.2" />
        <rect x="292" y="198" width="36" height="20" rx="6" fill="color-mix(in oklab, var(--accent) 22%, transparent)" />

        <rect x="112" y="252" width="216" height="40" rx="10" fill="var(--surface-muted)" className="stroke-[var(--border)]" strokeWidth="1" />
        <circle cx="132" cy="272" r="10" fill="color-mix(in oklab, var(--accent) 30%, transparent)" />
        <rect x="152" y="264" width="100" height="8" rx="4" fill="var(--text-muted)" opacity="0.3" />
        <rect x="152" y="278" width="64" height="5" rx="2" fill="var(--text-muted)" opacity="0.15" />

        <circle cx="380" cy="72" r="6" fill="var(--accent)" opacity="0.35" className="motion-safe:animate-pulse-soft" />
        <circle cx="56" cy="280" r="4" fill="var(--accent)" opacity="0.45" className="motion-safe:animate-shimmer" />
      </svg>
    </div>
  )
}
