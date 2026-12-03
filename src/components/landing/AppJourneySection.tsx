import { CheckCircle2, Smartphone, Sparkles, Truck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ICON_STROKE } from '../../lib/icons'
import SectionHeading from './SectionHeading'

const steps = [
  { key: 'upload', icon: Smartphone, tile: 'brand' as const },
  { key: 'edit', icon: Sparkles, tile: 'brand' as const },
  { key: 'approve', icon: CheckCircle2, tile: 'accent' as const },
  { key: 'track', icon: Truck, tile: 'brand' as const },
] as const

export default function AppJourneySection() {
  const { t } = useTranslation()

  return (
    <section id="how-it-works" className="section-soft py-16">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow={t('journey.kicker')}
          title={t('journey.title')}
          description={t('journey.subtitle')}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon
            const tile = step.tile === 'accent' ? 'icon-tile-accent' : 'icon-tile-brand'
            return (
              <article key={step.key} className="journey-step">
                <div className={`${tile} h-11 w-11`}>
                  <Icon size={22} strokeWidth={ICON_STROKE} />
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--color-ink)]">
                  {t(`journey.steps.${step.key}.title`)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  {t(`journey.steps.${step.key}.body`)}
                </p>
              </article>
            )
          })}
        </div>
        <div className="proof-row mt-8">
          <span>
            <CheckCircle2 size={16} strokeWidth={ICON_STROKE} className="text-[var(--color-brand)]" />
            {t('journey.proof1')}
          </span>
          <span>
            <CheckCircle2 size={16} strokeWidth={ICON_STROKE} className="text-[var(--color-brand)]" />
            {t('journey.proof2')}
          </span>
          <span>
            <CheckCircle2 size={16} strokeWidth={ICON_STROKE} className="text-[var(--color-brand)]" />
            {t('journey.proof3')}
          </span>
        </div>
      </div>
    </section>
  )
}