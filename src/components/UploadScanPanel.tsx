import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ShieldCheck } from 'lucide-react'
import { Panel } from './ui'
import { ICON_STROKE } from '../lib/icons'
import { fetchUploadScanStats, runUploadSecurityScan } from '../lib/uploadSecurity'

export default function UploadScanPanel() {
  const qc = useQueryClient()
  const stats = useQuery({ queryKey: ['upload-scan-stats'], queryFn: fetchUploadScanStats, refetchInterval: 60_000 })

  const run = useMutation({
    mutationFn: runUploadSecurityScan,
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['upload-scan-stats'] })
      void qc.invalidateQueries({ queryKey: ['modmedia'] })
    },
  })

  const s = stats.data
  const last = run.data

  return (
    <Panel className="mb-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex gap-3">
          <ShieldCheck size={28} strokeWidth={ICON_STROKE} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
          <div>
            <div className="text-sm font-semibold text-[var(--color-ink)]">Automatic photo scan</div>
            <p className="mt-1 max-w-xl text-sm text-[var(--color-muted)]">
              Checks pending uploads for real JPEG/PNG/WebP bytes. Legitimate photos pass; only obvious fake files are
              blocked. Customers can still order while scans are pending.
            </p>
            {s && (
              <p className="mt-2 text-xs text-[var(--color-muted)]">
                Queue: {s.pending} pending · {s.clean} clean · {s.rejected} blocked · {s.error} retry
              </p>
            )}
            {last && (
              <p className="mt-1 text-xs font-medium text-[var(--color-success)]">
                Last run: {last.scanned} checked, {last.clean} OK, {last.rejected} blocked
                {last.retried > 0 ? `, ${last.retried} will retry` : ''}.
              </p>
            )}
            {run.isError && (
              <p className="mt-2 text-xs text-[var(--color-danger)]">
                {run.error instanceof Error ? run.error.message : 'Scan failed — deploy scan-uploads and sign in as staff.'}
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          disabled={run.isPending}
          onClick={() => run.mutate()}
          className="shrink-0 rounded-xl bg-[var(--color-accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {run.isPending ? 'Scanning…' : 'Run scan now'}
        </button>
      </div>
      <details className="mt-4 text-xs text-[var(--color-muted)]">
        <summary className="cursor-pointer font-semibold text-[var(--color-ink)]">Schedule every 2 minutes (cron)</summary>
        <ol className="mt-2 list-decimal space-y-1 ps-5">
          <li>
            Supabase → Project Settings → Edge Functions → Secrets: set <code className="text-[var(--color-ink)]">CRON_SECRET</code>.
          </li>
          <li>
            Edge Functions → <code className="text-[var(--color-ink)]">scan-uploads</code> → Schedules → New → Cron{' '}
            <code className="text-[var(--color-ink)]">*/2 * * * *</code> → header{' '}
            <code className="text-[var(--color-ink)]">x-cron-secret</code> = same secret.
          </li>
          <li>
            Or use this page’s <strong>Run scan now</strong> until cron is set (manual is fine for low volume).
          </li>
        </ol>
      </details>
    </Panel>
  )
}