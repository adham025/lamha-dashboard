import { Camera, Package, Receipt, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ICON_STROKE } from '../../lib/icons'

/** Phone-style preview of the Lamha app (marketing). */
export default function AppDemoShell() {
  const { t } = useTranslation()
  const steps = [
    { icon: Camera, label: t('journey.upload') },
    { icon: Sparkles, label: t('journey.edit') },
    { icon: Receipt, label: t('journey.pay') },
    { icon: Package, label: t('journey.deliver') },
  ]

  return (
    <div className="demo-shell">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-warm)]/40 px-4 py-3">
        <span className="text-xs font-bold uppercase tracking-wide text-[var(--color-brand)]">
          {t('journey.demoLabel')}
        </span>
        <span className="rounded-full bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--color-accent)]">
          LIVE FLOW
        </span>
      </div>
      <div className="space-y-3 p-4">
        <div className="rounded-xl bg-[var(--color-brand-soft)] p-3">
          <p className="text-xs font-semibold text-[var(--color-muted)]">{t('journey.screenStudio')}</p>
          <p className="mt-1 text-sm font-bold text-[var(--color-ink)]">{t('journey.screenStudioHint')}</p>
        </div>
        {steps.map((s, i) => {
          const Icon = s.icon
          return (
            <div
              key={s.label}
              className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-2.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                <Icon size={18} strokeWidth={ICON_STROKE} />
              </div>
              <span className="flex-1 text-sm font-semibold text-[var(--color-ink)]">{s.label}</span>
              <span className="text-xs font-bold text-[var(--color-muted)]">{i + 1}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}