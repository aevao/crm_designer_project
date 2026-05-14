import { Building2, Handshake, UserRound } from 'lucide-react'

import { SectionIntro } from '@/pages/landing/ui/SectionIntro'
import { Card } from '@/shared/ui/Card'

const items = [
  {
    title: 'Команда и продакшн',
    text: 'Один поток проектов, нагрузка по людям и статусы — без хаоса в таблицах и чатах.',
    Icon: Building2,
  },
  {
    title: 'Авторы и исполнители',
    text: 'Отклик, назначение и диалог с заказчиком рядом с карточкой задачи — всё в контексте.',
    Icon: Handshake,
  },
  {
    title: 'Заказчики',
    text: 'Бриф, бюджет и история сообщений в одном месте — меньше созвонов «уточнить детали».',
    Icon: UserRound,
  },
] as const

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:scroll-mt-24 sm:py-28">
      <div className="page-container">
        <SectionIntro
          eyebrow="01 — О студии"
          title="Пространство для работы, не учётная книга"
          description="От первого запроса до сдачи — смысл задачи и люди важнее строк в таблице."
        />
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const ItemIcon = item.Icon
            return (
              <Card
                key={item.title}
                className="animate-fade-up opacity-0"
                style={{ animationDelay: `${0.06 * i}s`, animationFillMode: 'forwards' }}
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--text)] motion-safe:transition-transform motion-safe:duration-300 group-hover/card:scale-105">
                  <ItemIcon className="size-5" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">{item.text}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
