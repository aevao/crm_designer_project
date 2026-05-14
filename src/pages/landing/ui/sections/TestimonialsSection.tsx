import { Quote } from 'lucide-react'

import { SectionIntro } from '@/pages/landing/ui/SectionIntro'
import { Card } from '@/shared/ui/Card'

const reviews = [
  {
    name: 'Марина С.',
    role: 'Продюсер',
    text: 'Заявки больше не разъезжаются по чатам. Статусы реально экономят время.',
  },
  {
    name: 'Лев К.',
    role: 'Видеограф',
    text: 'Беру проекты из списка, общаюсь с клиентом внутри сервиса — всё в одном месте.',
  },
  {
    name: 'Алина Р.',
    role: 'Заказчик',
    text: 'Видно бюджет и описание до старта, удобно сравнивать отклики.',
  },
]

export function TestimonialsSection() {
  return (
    <section id="reviews" className="scroll-mt-20 py-20 sm:scroll-mt-24 sm:py-28">
      <div className="page-container">
        <div className="mx-auto mb-4 flex justify-center lg:mb-6">
          <span className="flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]">
            <Quote className="size-6" strokeWidth={1.25} aria-hidden />
          </span>
        </div>
        <SectionIntro
          align="center"
          eyebrow="05 — Отзывы"
          title="Слово команде и клиентам"
          description="Примеры формулировок для лендинга."
          className="mb-14 max-w-lg lg:mb-16"
        />
        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Card
              key={r.name}
              className="flex flex-col animate-fade-up opacity-0"
              style={{ animationDelay: `${0.06 * i}s`, animationFillMode: 'forwards' }}
            >
              <p className="flex-1 border-l-2 border-[var(--text)] pl-4 text-sm leading-[1.65] text-[var(--text)] sm:text-base">
                {r.text}
              </p>
              <div className="mt-8 border-t border-[var(--border)] pt-5">
                <div className="font-display font-semibold text-[var(--text)]">{r.name}</div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">{r.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
