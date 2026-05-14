import { ArrowRight, ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'

import { HeroIllustration } from '@/pages/landing/ui/HeroIllustration'
import { ROUTES } from '@/shared/config/routes'
import { linkButtonClass } from '@/shared/ui/link-styles'
import { cn } from '@/shared/lib/cn'

export function HeroSection() {
  return (
    <section className="relative border-b border-[var(--border)]">
      <div className="page-container flex min-h-[min(92vh,52rem)] flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-12">
          <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
            <p className="section-eyebrow mb-6 animate-fade-up" style={{ animationDelay: '0.05s' }}>
              DesignStudio · продукт
            </p>
            <h1
              className="animate-fade-up font-display text-[clamp(2.25rem,5.5vw+0.5rem,4.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--text)]"
              style={{ animationDelay: '0.1s' }}
            >
              Один экран для идеи, команды и клиента —{' '}
              <span className="text-[var(--text-muted)]">без перегруженных панелей и таблиц</span>
            </h1>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5 lg:row-start-1 lg:self-end">
            <p
              className="animate-fade-up max-w-md text-pretty text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl lg:ml-auto lg:max-w-sm lg:text-right"
              style={{ animationDelay: '0.18s' }}
            >
              Брифы, бюджет, отклики и переписка по задаче — в одной визуально спокойной сетке, без таблиц и
              лишнего шума.
            </p>
          </div>

          <div
            className="flex animate-fade-up flex-col gap-4 sm:flex-row sm:items-center lg:col-span-7 lg:row-start-2 lg:self-end"
            style={{ animationDelay: '0.24s' }}
          >
            <Link
              to={ROUTES.register}
              className={cn(
                linkButtonClass('primary'),
                'group min-h-[52px] justify-center px-8 sm:min-w-[200px]',
              )}
            >
              <span className="inline-flex items-center gap-2">
                Начать
                <ArrowRight
                  className="size-4 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </Link>
            <button
              type="button"
              className="group inline-flex min-h-[52px] items-center gap-2 px-2 text-left text-sm font-medium text-[var(--text)] underline decoration-[var(--text-muted)] decoration-1 underline-offset-[0.35em] transition-colors hover:decoration-[var(--text)] sm:px-4 sm:text-base"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Смотреть структуру
              <ArrowDown
                className="size-4 shrink-0 text-[var(--text-muted)] motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </button>
          </div>

          <div className="lg:col-span-5 lg:row-start-2 lg:flex lg:justify-end lg:self-end">
            <div className="w-full max-w-md lg:max-w-none">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
