import { motion } from 'framer-motion'
import { ArrowDown, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { RiskMigrationStage } from '../../types'

interface Props {
  stages: RiskMigrationStage[]
  loading?: boolean
}

export default function RiskMigrationFunnel({ stages, loading }: Props) {
  if (loading) return <div className="h-[340px] skeleton rounded-xl" />

  const maxCount = Math.max(...stages.map(s => s.count))

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Risk Migration Funnel</h3>
          <p className="text-2xs text-slate-400">Portfolio classification flow</p>
        </div>
        <span className="text-2xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full font-medium">
          {stages.reduce((a, s) => a + s.count, 0).toLocaleString()} borrowers
        </span>
      </div>

      <div className="px-5 py-4 space-y-1.5">
        {stages.map((stage, i) => {
          const width = (stage.count / maxCount) * 100
          return (
            <div key={stage.stage}>
              <div className="flex items-center gap-3">
                {/* Label */}
                <div className="w-24 flex-shrink-0">
                  <p className="text-xs font-medium text-slate-600 text-right">{stage.stage}</p>
                </div>

                {/* Bar */}
                <div className="flex-1 relative">
                  <div className="h-8 bg-slate-50 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${width}%` }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-lg flex items-center pl-2.5 gap-2"
                      style={{ backgroundColor: stage.color + '22', borderLeft: `3px solid ${stage.color}` }}
                    >
                      <span className="text-xs font-bold" style={{ color: stage.color }}>
                        {stage.count.toLocaleString()}
                      </span>
                    </motion.div>
                  </div>
                </div>

                {/* Stats */}
                <div className="w-28 flex-shrink-0 flex items-center justify-end gap-2">
                  <span className="text-2xs text-slate-400">{formatNu(stage.exposure * 1_000_000, true)}</span>
                  <div className={cn(
                    'flex items-center gap-0.5 text-2xs font-medium',
                    stage.change > 0 ? 'text-red-500' : 'text-emerald-500'
                  )}>
                    <TrendingUp size={9} className={stage.change < 0 ? 'rotate-180' : ''} />
                    {Math.abs(stage.change)}%
                  </div>
                </div>
              </div>

              {i < stages.length - 1 && (
                <div className="flex justify-start pl-[6.5rem] py-0.5">
                  <ArrowDown size={10} className="text-slate-300" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Conversion summary */}
      <div className="border-t border-slate-100 px-5 py-3">
        <div className="flex items-center justify-between">
          <span className="text-2xs text-slate-500">NPL Stage Accounts</span>
          <span className="text-xs font-bold text-red-600">
            {stages.filter(s => ['Sub-Standard', 'Doubtful', 'Loss'].includes(s.stage))
              .reduce((a, s) => a + s.count, 0).toLocaleString()}
            <span className="text-slate-400 font-normal ml-1">borrowers</span>
          </span>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <span className="text-2xs text-slate-500">NPL Exposure</span>
          <span className="text-xs font-bold text-red-600">
            {formatNu(stages.filter(s => ['Sub-Standard', 'Doubtful', 'Loss'].includes(s.stage))
              .reduce((a, s) => a + s.exposure, 0) * 1_000_000, true)}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
