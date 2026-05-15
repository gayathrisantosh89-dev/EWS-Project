import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/types'
import { RISK_COLORS } from '@/constants'

interface Props {
  level: RiskLevel
  score?: number       // 0-100
  showScore?: boolean
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'bar' | 'dot' | 'ring'
}

const DOT_SIZE = { sm: 'w-2 h-2', md: 'w-3 h-3', lg: 'w-4 h-4' }
const LEVEL_LABELS: Record<RiskLevel, string> = {
  critical: 'Critical Risk',
  high: 'High Risk',
  medium: 'Medium Risk',
  low: 'Low Risk',
  watch: 'Watch',
}

export default function RiskIndicator({
  level, score, showScore, showLabel, size = 'md', variant = 'dot',
}: Props) {
  const color = RISK_COLORS[level]

  if (variant === 'bar' && score !== undefined) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${score}%`, backgroundColor: color }}
          />
        </div>
        {showScore && <span className="text-xs font-mono text-slate-600 w-8 text-right">{score}</span>}
        {showLabel && <span className="text-xs text-slate-500">{LEVEL_LABELS[level]}</span>}
      </div>
    )
  }

  if (variant === 'ring' && score !== undefined) {
    const r = 14
    const circ = 2 * Math.PI * r
    const offset = circ - (score / 100) * circ

    return (
      <div className="flex items-center gap-2">
        <svg width="36" height="36" viewBox="0 0 36 36" className="-rotate-90">
          <circle cx="18" cy="18" r={r} fill="none" stroke="#E2E8F0" strokeWidth="3" />
          <circle
            cx="18" cy="18" r={r} fill="none"
            stroke={color} strokeWidth="3"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
          />
        </svg>
        {showScore && (
          <span className="text-sm font-bold" style={{ color }}>{score}</span>
        )}
        {showLabel && <span className="text-xs text-slate-500">{LEVEL_LABELS[level]}</span>}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1.5">
      <span
        className={cn('rounded-full flex-shrink-0', DOT_SIZE[size],
          level === 'critical' && 'animate-pulse'
        )}
        style={{ backgroundColor: color }}
      />
      {showLabel && (
        <span className="text-xs font-medium" style={{ color }}>
          {LEVEL_LABELS[level]}
        </span>
      )}
      {showScore && score !== undefined && (
        <span className="text-xs font-mono text-slate-500">{score}</span>
      )}
    </div>
  )
}
