import type { LucideIcon } from 'lucide-react'
import { ICON_STROKE } from '../../lib/icons'

type Props = {
  icon: LucideIcon
  className?: string
}

/** Shared icon chip for landing sections. */
export default function IconTile({ icon: Icon, className = '' }: Props) {
  return (
    <div className={`icon-tile ${className}`} aria-hidden>
      <Icon strokeWidth={ICON_STROKE} size={20} className="block shrink-0" />
    </div>
  )
}