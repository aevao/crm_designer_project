import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, FileText, MessageSquareText, UserPlus } from 'lucide-react'

import { SectionIntro } from '@/pages/landing/ui/SectionIntro'
import { cn } from '@/shared/lib/cn'

const steps = [
  {
    title: 'Заявка',
    text: 'Клиент выбирает тип услуги, описывает задачу и указывает бюджет.',
    Icon: FileText,
  },
  {
    title: 'Отклик',
    text: 'Исполнитель откликается или сразу берёт заказ в работу.',
    Icon: UserPlus,
  },
  {
    title: 'Работа',
    text: 'Чат по заказу и статусы обновляются по ходу.',
    Icon: MessageSquareText,
  },
  {
    title: 'Сдача',
    text: 'Заказ в «выполнено» — история остаётся у обеих сторон.',
    Icon: CheckCircle2,
  },
] as const

const STAGGER_BASE = 0.14
const STAGGER_STEP = 0.22

export function HowSection() {
  const rootRef = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true)
    }
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={rootRef} id="how" className="scroll-mt-20 py-20 sm:scroll-mt-24 sm:py-28">
      <div className="page-container">
        <SectionIntro
          align="center"
          eyebrow="04 — Процесс"
          title="Как выглядит поток"
          description="Четыре шага без лишних ответвлений — анимация запускается, когда блок попадает в экран."
          className="mb-14 max-w-xl lg:mb-20"
        />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[21px] top-2 hidden h-[calc(100%-2rem)] w-px overflow-hidden md:block">
            <div
              className={cn(
                'h-full w-full origin-top bg-[var(--border)]',
                revealed && 'motion-safe:animate-step-line-draw',
              )}
              style={
                revealed
                  ? { animationDelay: '0.08s', animationFillMode: 'forwards' as const }
                  : { transform: 'scaleY(0)', transformOrigin: 'top' }
              }
              aria-hidden
            />
          </div>
          <ul className="space-8 md:space-10">
            {steps.map((s, i) => {
              const StepIcon = s.Icon
              const t = STAGGER_BASE + i * STAGGER_STEP
              return (
                <li
                  key={s.title}
                  className={cn(
                    'flex gap-6 md:gap-10',
                    revealed ? 'motion-safe:animate-step-row' : 'opacity-0',
                  )}
                  style={
                    revealed
                      ? { animationDelay: `${t}s`, animationFillMode: 'forwards' as const }
                      : undefined
                  }
                >
                  <div
                    className={cn(
                      'relative flex size-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]',
                      revealed ? 'motion-safe:animate-step-node' : 'opacity-0',
                    )}
                    style={
                      revealed
                        ? { animationDelay: `${t + 0.06}s`, animationFillMode: 'forwards' as const }
                        : undefined
                    }
                  >
                    <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-[var(--text)] text-[10px] font-bold text-[var(--bg)]">
                      {i + 1}
                    </span>
                    <StepIcon className="size-4" strokeWidth={1.5} aria-hidden />
                  </div>
                  <div
                    className={cn(
                      'min-w-0 flex-1 border-b border-[var(--border)] pb-8 md:pb-10',
                      revealed ? 'motion-safe:animate-step-content' : 'opacity-0',
                    )}
                    style={
                      revealed
                        ? { animationDelay: `${t + 0.1}s`, animationFillMode: 'forwards' as const }
                        : undefined
                    }
                  >
                    <h3 className="font-display text-xl font-semibold text-[var(--text)]">{s.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">{s.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
