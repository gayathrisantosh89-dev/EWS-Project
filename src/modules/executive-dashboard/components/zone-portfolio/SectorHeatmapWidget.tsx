import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, Grid3x3 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatPercent } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { SectorRisk } from '../../types'

interface Props {
  sectors: SectorRisk[]
  loading?: boolean
}

const RISK_BG: Record<string, string> = {
  critical: 'bg-red-50 border-red-200 hover:bg-red-100',
  high: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
  medium: 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100',
  low: 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100',
  watch: 'bg-violet-50 border-violet-200 hover:bg-violet-100',
}

const RISK_SCORE_COLOR: Record<string, string> = {
  critical: 'text-red-700',
  high: 'text-orange-700',
  medium: 'text-yellow-700',
  low: 'text-emerald-700',
  watch: 'text-violet-700',
}

export default function SectorHeatmapWidget({ sectors, loading }: Props) {
  if (loading) return <div className="h-[320px] skeleton rounded-xl" />

  const sorted = [...sectors].sort((a, b) => b.riskScore - a.riskScore)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center">
            <Grid3x3 size={13} className="text-amber-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Sector Risk Heatmap</h3>
            <p className="text-2xs text-slate-400">Exposure-weighted stress intensity</p>
          </div>
        </div>
        <div className="flex gap-1.5 text-2xs">
          {['critical', 'high', 'medium', 'low'].map(level => (
            <span key={level} className={cn('px-1.5 py-0.5 rounded-full capitalize font-medium',
              level === 'critical' ? 'bg-red-100 text-red-700' :
              level === 'high' ? 'bg-orange-100 text-orange-700' :
              level === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-emerald-100 text-emerald-700'
            )}>{level}</span>
          ))}
        </div>
      </div>

      <div className="p-4 grid grid-cols-3 gap-2">
        {sorted.map((sector, i) => {
          const TrendIcon = sector.trend === 'up' ? TrendingUp : sector.trend === 'down' ? TrendingDown : Minus
          return (
            <motion.div
              key={sector.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.04 }}
              className={cn(
                'rounded-lg border p-3 cursor-pointer transition-all duration-150',
                RISK_BG[sector.riskLevel]
              )}
            >
              <div className="flex items-start justify-between gap-1 mb-1.5">
                <p className="text-xs font-semibold text-slate-700 leading-tight">{sector.sector}</p>
                <TrendIcon
                  size={10}
                  className={cn(
                    sector.trend === 'up' ? 'text-red-500' :
                    sector.trend === 'down' ? 'text-emerald-500' : 'text-slate-400'
                  )}
                />
              </div>
              <div className={cn('text-lg font-bold tabular-nums', RISK_SCORE_COLOR[sector.riskLevel])}>
                {sector.nplRatio.toFixed(1)}%
              </div>
              <p className="text-2xs text-slate-400 mt-0.5">
                {formatNu(sector.exposure * 1_000_000, true)} exposure
              </p>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-2xs text-slate-500">{sector.alertCount} alerts</span>
                <span className={cn('text-2xs font-semibold', RISK_SCORE_COLOR[sector.riskLevel])}>
                  {sector.riskScore}/100
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
