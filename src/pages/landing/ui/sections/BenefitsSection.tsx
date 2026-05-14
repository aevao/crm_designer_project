import { LayoutTemplate, ListChecks, MessageCircleMore, Users } from 'lucide-react'

import { SectionIntro } from '@/pages/landing/ui/SectionIntro'
import { Card } from '@/shared/ui/Card'

const benefits = [
  {
    title: 'Воздух в интерфейсе',
    desc: 'Меньше панелей учёта — больше контекста задачи и статуса.',
    Icon: LayoutTemplate,
  },
  {
    title: 'Живые статусы',
    desc: 'От идеи до сдачи — без лишних стадий.',
    Icon: ListChecks,
  },
  {
    title: 'Диалог у проекта',
    desc: 'Переписка привязана к задаче, не теряется в личных чатах.',
    Icon: MessageCircleMore,
  },
  {
    title: 'Роли без шума',
    desc: 'Клиент и автор видят только нужный срез студии.',
    Icon: Users,
  },
] as const

export function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-20 py-20 sm:scroll-mt-24 sm:py-28">
      <div className="page-container">
        <SectionIntro
          align="center"
          eyebrow="03 — Подход"
          title="Почему это ощущается иначе"
          description="Меньше «системности», больше ясности — как на хорошо сверстанной странице."
          className="mb-14 lg:mb-16"
        />
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {benefits.map((b, i) => {
            const BenefitIcon = b.Icon
            return (
              <Card
                key={b.title}
                className="animate-fade-up opacity-0"
                style={{ animationDelay: `${0.07 * i}s`, animationFillMode: 'forwards' }}
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--text)] motion-safe:transition-transform motion-safe:duration-300 group-hover/card:scale-105">
                    <BenefitIcon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[var(--text)]">{b.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">{b.desc}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
