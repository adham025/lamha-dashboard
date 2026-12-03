import { CheckCircle2, Smartphone, Sparkles, Truck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ICON_STROKE } from '../../lib/icons'
import IconTile from './IconTile'
import SectionHeading from './SectionHeading'

const steps = [
  { key: 'upload', icon: Smartphone },
  { key: 'edit', icon: Sparkles },
  { key: 'approve', icon: CheckCircle2 },
  { key: 'track', icon: Truck },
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
          {steps.map((step, index) => (
            <article key={step.key} className="journey-step">
              <div className="flex items-start justify-between gap-2">
                <IconTile icon={step.icon} />
                <span className="text-xs font-bold tabular-nums text-[var(--color-muted)]">{index + 1}</span>
              </div>
              <h3 className="mt-3 text-base font-bold text-[var(--color-ink)]">
                {t(`journey.steps.${step.key}.title`)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                {t(`journey.steps.${step.key}.body`)}
              </p>
            </article>
          ))}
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