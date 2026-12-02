import { supabase } from './supabase'

export type UploadScanStats = {
  pending: number
  clean: number
  rejected: number
  error: number
}

export async function fetchUploadScanStats(): Promise<UploadScanStats> {
  const { data, error } = await supabase.from('uploads').select('scan_status')
  if (error) throw error
  const stats: UploadScanStats = { pending: 0, clean: 0, rejected: 0, error: 0 }
  for (const row of data ?? []) {
    const k = row.scan_status as keyof UploadScanStats
    if (k in stats) stats[k]++
  }
  return stats
}

export type ScanRunResult = {
  scanned: number
  clean: number
  rejected: number
  retried: number
}

/** Run the scan-uploads edge function (staff JWT). Cron uses the same function with x-cron-secret. */
export async function runUploadSecurityScan(): Promise<ScanRunResult> {
  const { data, error } = await supabase.functions.invoke<ScanRunResult>('scan-uploads', { body: {} })
  if (error) throw new Error(error.message)
  if (!data) throw new Error('No response from scan-uploads')
  return data
}