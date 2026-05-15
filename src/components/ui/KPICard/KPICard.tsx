import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { KPIMetric } from '@/types'
import { formatNu, formatPercent, formatNumber } from '@/lib/format'

interface Props extends KPIMetric {
  loading?: boolean
  onClick?: () => void
  index?: number
}

function formatValue(value: number | string, format?: string): string {
  if (typeof value === 'string') return value
  if (format === 'currency') return formatNu(value, true)
  if (format === 'percent') return formatPercent(value)
  if (format === 'number') return formatNumber(value)
  return String(value)
}

export default function KPICard({
  label, value, previousValue, change, changeType, unit, format,
  riskLevel, subtitle, loading, onClick, index = 0,
}: Props) {
  if (loading) {
    return <div className="kpi-card h-28 skeleton" />
  }

  const trendIcon = changeType === 'increase'
    ? TrendingUp : changeType === 'decrease'
    ? TrendingDown : Minus

  const trendColor = changeType === 'increase'
    ? (riskLevel ? 'text-red-500' : 'text-emerald-500')
    : changeType === 'decrease'
    ? (riskLevel ? 'text-emerald-500' : 'text-red-500')
    : 'text-slate-400'

  const TrendIcon = trendIcon

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={cn(
        'kpi-card cursor-default',
        onClick && 'cursor-pointer hover:border-blue-300',
        riskLevel === 'critical' && 'border-red-200 bg-red-50/30',
        riskLevel === 'high' && 'border-orange-200',
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
          <p className={cn(
            'mt-1.5 text-2xl font-bold tracking-tight',
            riskLevel === 'critical' ? 'text-red-600' : 'text-slate-800'
          )}>
            {formatValue(value, format)}
            {unit && <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-400 truncate">{subtitle}</p>
          )}
        </div>
        {change !== undefined && (
          <div className={cn('flex items-center gap-0.5 text-xs font-medium flex-shrink-0', trendColor)}>
            <TrendIcon size={13} />
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
