import { motion } from 'framer-motion'
import { ArrowRight, GitBranch } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { RecoveryStage } from '../../types'

interface Props {
  stages: RecoveryStage[]
  loading?: boolean
}

export default function RecoveryPipeline({ stages, loading }: Props) {
  if (loading) return <div className="h-[180px] skeleton rounded-xl" />

  const totalExposure = stages.reduce((a, s) => a + s.exposure, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-emerald-50 rounded-lg flex items-center justify-center">
            <GitBranch size={13} className="text-emerald-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Recovery Lifecycle Pipeline</h3>
            <p className="text-2xs text-slate-400">Stage-wise exposure distribution</p>
          </div>
        </div>
        <span className="text-2xs text-slate-500">
          Total: <span className="font-bold text-slate-700">{formatNu(totalExposure * 1_000_000, true)}</span>
        </span>
      </div>

      <div className="px-5 py-4">
        {/* Pipeline flow */}
        <div className="flex items-start gap-1 mb-4 overflow-x-auto pb-1">
          {stages.map((stage, i) => (
            <div key={stage.stage} className="flex items-center gap-1 flex-shrink-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="text-center"
              >
                <div
                  className="rounded-lg px-2.5 py-2 cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: stage.color + '18', border: `1.5px solid ${stage.color}40` }}
                >
                  <p className="text-lg font-bold tabular-nums" style={{ color: stage.color }}>{stage.count}</p>
                  <p className="text-2xs font-medium text-slate-600 whitespace-nowrap mt-0.5">{stage.stage}</p>
                  <p className="text-2xs text-slate-400">{formatNu(stage.exposure * 1_000_000, true)}</p>
                </div>
              </motion.div>
              {i < stages.length - 1 && (
                <ArrowRight size={12} className="text-slate-300 flex-shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>

        {/* Bar visualization */}
        <div className="h-2 rounded-full overflow-hidden flex gap-0.5">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.stage}
              initial={{ width: 0 }}
              animate={{ width: `${(stage.exposure / totalExposure) * 100}%` }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.5, ease: 'easeOut' }}
              className="h-full rounded-sm"
              style={{ backgroundColor: stage.color }}
              title={`${stage.stage}: ${formatNu(stage.exposure * 1_000_000, true)}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
