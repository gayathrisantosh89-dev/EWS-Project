import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { MacroIndicator } from '../../types'

interface Props {
  indicators: MacroIndicator[]
  loading?: boolean
}

const IMPACT_BAR: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-yellow-500',
  low: 'bg-emerald-500',
}

const IMPACT_WIDTH: Record<string, number> = {
  critical: 90, high: 70, medium: 50, low: 25,
}

export default function MacroMonitor({ indicators, loading }: Props) {
  if (loading) return <div className="h-[280px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
            <Globe size={13} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Macro Economic Monitor</h3>
            <p className="text-2xs text-slate-400">Bhutan macroeconomic stress signals</p>
          </div>
        </div>
        <span className="text-2xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-medium">
          3 High-Impact Signals
        </span>
      </div>

      <div className="divide-y divide-slate-50">
        {indicators.map((ind, i) => {
          const TrendIcon = ind.trend === 'up' ? TrendingUp : ind.trend === 'down' ? TrendingDown : Minus
          const trendBad = ind.id === 'INF' || ind.id === 'PLR' || ind.id === 'UNP' || ind.id === 'SSI'
          const trendColor = ind.trend === 'stable' ? 'text-slate-400' :
            (trendBad && ind.trend === 'up') || (!trendBad && ind.trend === 'down')
            ? 'text-red-500' : 'text-emerald-500'

          return (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="px-5 py-3 hover:bg-slate-50/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-slate-700">{ind.name}</span>
                    <SeverityChip level={ind.riskImpact} size="sm" showIcon={false} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-slate-800 tabular-nums">
                      {ind.value}{ind.unit}
                    </span>
                    <span className={cn('flex items-center gap-0.5 text-xs font-medium', trendColor)}>
                      <TrendIcon size={11} />
                      {ind.changeLabel}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 bg-slate-100 rounded-full overflow-hidden w-full">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${IMPACT_WIDTH[ind.riskImpact]}%` }}
                      transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                      className={cn('h-full rounded-full', IMPACT_BAR[ind.riskImpact])}
                    />
                  </div>
                </div>
              </div>
              <p className="text-2xs text-slate-400 mt-1.5 leading-relaxed hidden group-hover:block">
                {ind.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
