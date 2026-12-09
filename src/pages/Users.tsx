import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { PageHeader } from '../components/ui'
import { DataTable, type Column } from '../components/DataTable'
import { FormDrawer, type Field, type FormValues } from '../components/FormDrawer'
import { fetchProfiles, deleteRows, updateRow, insertRow, type Profile } from '../lib/db'

const FIELDS: Field[] = [
  { name: 'display_name', label: 'Name', required: true, colSpan: 2, placeholder: 'Customer name' },
]

export default function Users() {
  const qc = useQueryClient()
  const { data, isLoading } = useQuery({ queryKey: ['profiles'], queryFn: fetchProfiles })
  const [filter, setFilter] = useState<'all' | 'signed' | 'guest'>('all')
  const [mode, setMode] = useState<'add' | 'edit' | null>(null)
  const [editing, setEditing] = useState<Profile | null>(null)
  const close = () => { setMode(null); setEditing(null) }

  const rows = (data ?? []).filter((p) => {
    if (filter === 'signed') return p.auth_method && p.auth_method !== 'anonymous'
    if (filter === 'guest') return !p.auth_method || p.auth_method === 'anonymous'
    return true
  })

  const del = useMutation({
    mutationFn: (ids: string[]) => deleteRows('profiles', ids),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profiles'] }),
  })
  const save = useMutation({
    mutationFn: (v: FormValues) =>
      mode === 'add'
        ? insertRow('profiles', { display_name: v.display_name, auth_method: 'manual' })
        : updateRow('profiles', editing!.id, { display_name: v.display_name }),
    onSuccess: () => { close(); qc.invalidateQueries({ queryKey: ['profiles'] }) },
  })

  const columns: Column<Profile>[] = [
    { header: 'Name', render: (p) => <span className="font-medium">{p.display_name || 'N/A'}</span> },
    { header: 'Email', render: (p) => <span className="text-[var(--color-muted)]">{p.email ?? 'N/A'}</span> },
    { header: 'Sign-up', render: (p) => <span className="text-[var(--color-muted)]">{p.auth_method ?? 'N/A'}</span> },
    { header: 'Joined', render: (p) => <span className="text-[var(--color-muted)]">{new Date(p.created_at).toLocaleDateString('en-GB')}</span> },
  ]

  const filters = (['all', 'signed', 'guest'] as const).map((f) => (
    <button
      key={f}
      onClick={() => setFilter(f)}
      className={
        'rounded-lg px-3.5 py-1.5 text-sm font-medium ' +
        (filter === f
          ? 'bg-[var(--color-ink)] text-white'
          : 'bg-[var(--color-panel)] text-[var(--color-muted)] border border-[var(--color-border)]')
      }
    >
      {f === 'all' ? 'All' : f === 'signed' ? 'Signed-up' : 'Guests'}
    </button>
  ))

  return (
    <div>
      <PageHeader title="Customers" subtitle="People who use the app, and how they signed up." />
      <DataTable
        rows={rows}
        getId={(p) => p.id}
        columns={columns}
        loading={isLoading}
        filters={filters}
        addLabel="New customer"
        onAdd={() => setMode('add')}
        onEdit={(p) => { setEditing(p); setMode('edit') }}
        onDelete={(ids) => del.mutate(ids)}
        emptyText="No customers yet."
      />
      <FormDrawer
        open={mode !== null}
        onClose={close}
        title={mode === 'add' ? 'New customer' : 'Edit customer'}
        fields={FIELDS}
        initial={mode === 'edit' && editing ? { display_name: editing.display_name ?? '' } : undefined}
        submitLabel={mode === 'add' ? 'Create' : 'Save'}
        busy={save.isPending}
        onSubmit={(v) => save.mutate(v)}
      />
    </div>
  )
}
