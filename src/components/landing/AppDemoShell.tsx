import { Camera, CheckCircle2, Package, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import IconTile from './IconTile'

/** Phone-style preview of the Lamha app (marketing). */
export default function AppDemoShell() {
  const { t } = useTranslation()
  const steps = [
    { icon: Camera, label: t('journey.upload') },
    { icon: Sparkles, label: t('journey.edit') },
    { icon: CheckCircle2, label: t('journey.approve') },
    { icon: Package, label: t('journey.deliver') },
  ]

  return (
    <div className="demo-shell">
      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
          <p className="text-xs font-semibold text-[var(--color-muted)]">{t('journey.screenStudio')}</p>
          <p className="mt-1 text-sm font-bold text-[var(--color-ink)]">{t('journey.screenStudioHint')}</p>
        </div>
        {steps.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-2.5"
          >
            <IconTile icon={s.icon} />
            <span className="flex-1 text-sm font-semibold text-[var(--color-ink)]">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}