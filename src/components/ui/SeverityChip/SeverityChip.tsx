import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/types'
import { AlertTriangle, AlertCircle, Info, CheckCircle, Eye } from 'lucide-react'

interface Props {
  level: RiskLevel
  label?: string
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
  pulse?: boolean
}

const CONFIG: Record<RiskLevel, { label: string; classes: string; icon: typeof AlertTriangle }> = {
  critical: { label: 'Critical', classes: 'bg-red-50 text-red-700 border-red-200', icon: AlertTriangle },
  high:     { label: 'High',     classes: 'bg-orange-50 text-orange-700 border-orange-200', icon: AlertCircle },
  medium:   { label: 'Medium',   classes: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: Info },
  low:      { label: 'Low',      classes: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: CheckCircle },
  watch:    { label: 'Watch',    classes: 'bg-violet-50 text-violet-700 border-violet-200', icon: Eye },
}

const SIZE_CLASSES = {
  sm: 'text-2xs px-1.5 py-0.5 gap-0.5',
  md: 'text-xs px-2 py-0.5 gap-1',
  lg: 'text-sm px-2.5 py-1 gap-1.5',
}

const ICON_SIZE = { sm: 10, md: 11, lg: 13 }

export default function SeverityChip({ level, label, size = 'md', showIcon = true, pulse }: Props) {
  const cfg = CONFIG[level]
  const Icon = cfg.icon
  const displayLabel = label ?? cfg.label

  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold rounded-full border',
        cfg.classes,
        SIZE_CLASSES[size],
      )}
    >
      {showIcon && (
        <span className="relative flex-shrink-0">
          {pulse && level === 'critical' && (
            <span className="absolute inset-0 rounded-full bg-red-500 opacity-40 animate-ping" />
          )}
          <Icon size={ICON_SIZE[size]} />
        </span>
      )}
      {displayLabel}
    </span>
  )
}
