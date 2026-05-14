import { SERVICE_LABELS, SERVICE_ORDER } from '@/entities/order/model/constants'
import { SectionIntro } from '@/pages/landing/ui/SectionIntro'
import { Card } from '@/shared/ui/Card'
import { ServiceIcon } from '@/shared/ui/service-icon'

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:scroll-mt-24 sm:py-28">
      <div className="page-container">
        <SectionIntro
          align="center"
          eyebrow="02 — Направления"
          title="Чем живёт студия"
          description="От съёмки до motion — один список, один визуальный ритм."
          className="mb-14 lg:mb-16"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ORDER.map((key, i) => (
            <Card
              key={key}
              className="flex flex-col gap-3 animate-fade-up opacity-0"
              style={{ animationDelay: `${0.05 * i}s`, animationFillMode: 'forwards' }}
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-[var(--bg)] text-[var(--text)] ring-1 ring-[var(--border)] motion-safe:transition-transform motion-safe:duration-300 group-hover/card:-rotate-3">
                <ServiceIcon type={key} className="size-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[var(--text)]">{SERVICE_LABELS[key]}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Описание и бюджет до старта — исполнитель видит задачу целиком.
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
