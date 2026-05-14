import { cn } from '@/shared/lib/cn'

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-12 lg:mb-16',
        align === 'left' && 'max-w-2xl',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        className,
      )}
    >
      <p className="section-eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">{description}</p>
      ) : null}
    </div>
  )
}
