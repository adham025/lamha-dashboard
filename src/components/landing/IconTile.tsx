import type { LucideIcon } from 'lucide-react'
import { ICON_STROKE } from '../../lib/icons'

type Props = {
  icon: LucideIcon
  className?: string
}

/** Shared forest icon chip for landing sections. */
export default function IconTile({ icon: Icon, className = '' }: Props) {
  return (
    <div className={`icon-tile ${className}`}>
      <Icon strokeWidth={ICON_STROKE} aria-hidden />
    </div>
  )
}