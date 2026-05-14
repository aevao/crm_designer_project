import { ChevronDown } from 'lucide-react'

import { SectionIntro } from '@/pages/landing/ui/SectionIntro'
import { cn } from '@/shared/lib/cn'

const faqs = [
  {
    q: 'Как заказать дизайн или продакшн?',
    a: 'Оформите заявку: выберите направление (например, графдизайн, видео или motion), опишите задачу и укажите ориентир по бюджету. Так исполнителю проще сразу понять масштаб и сроки.',
  },
  {
    q: 'Что лучше указать в брифе?',
    a: 'Цель проекта, желаемые сроки, для кого материал (аудитория), примеры того, что нравится, и ограничения — формат, фирменный стиль, обязательные элементы. Чем конкретнее текст, тем точнее будет отклик.',
  },
  {
    q: 'Как быстро приходит ответ на заявку?',
    a: 'Обычно в течение одного рабочего дня: исполнители видят описание и бюджет и могут откликнуться или уточнить детали в переписке по задаче.',
  },
  {
    q: 'Можно ли обсудить проект до старта работ?',
    a: 'Да. Всё общение ведётся в чате привязанном к вашей заявке — удобно хранить договорённости и правки в одном месте, а не в разных мессенджерах.',
  },
  {
    q: 'Какие услуги можно заказать?',
    a: 'Студия ведёт направления вроде видеомонтажа, мобилографии, графдизайна, брендинга и motion — полный список и формулировки есть в блоке «Направления» на этой странице.',
  },
  {
    q: 'Как понять, на каком этапе мой заказ?',
    a: 'В кабинете отображаются понятные статусы: заявка открыта, взята в работу или завершена. Так вы всегда видите, что происходит с проектом, без лишних звонков.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-[var(--border)] py-20 sm:scroll-mt-24 sm:py-28">
      <div className="page-container">
        <SectionIntro
          align="center"
          eyebrow="06 — Вопросы"
          title="Часто задаваемые вопросы"
          description="Ответы для тех, кто хочет заказать дизайн или продакшн и работать со студией прозрачно."
          className="mb-12 lg:mb-16"
        />
        <div className="mx-auto max-w-2xl divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {faqs.map((item) => (
            <details key={item.q} className="group/faq px-1 py-0 open:bg-[var(--surface-muted)]/40 motion-safe:transition-colors">
              <summary
                className={cn(
                  'flex cursor-pointer list-none items-start justify-between gap-4 py-5 pr-1 text-left font-display text-base font-semibold text-[var(--text)] sm:text-lg',
                  '[&::-webkit-details-marker]:hidden',
                )}
              >
                <span className="min-w-0">{item.q}</span>
                <ChevronDown
                  className="mt-0.5 size-5 shrink-0 text-[var(--text-muted)] motion-safe:transition-transform motion-safe:duration-300 group-open/faq:rotate-180"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </summary>
              <p className="pb-5 pl-0 pr-8 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
