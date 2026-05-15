import { motion } from 'framer-motion'
import { ClipboardCheck, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatDate } from '@/lib/format'
import type { CAPEntry } from '../../types'

interface Props {
  entries: CAPEntry[]
  loading?: boolean
}

const STATUS_CONFIG = {
  on_track: { label: 'On Track', bg: 'bg-emerald-50', text: 'text-emerald-700', bar: 'bg-emerald-500' },
  at_risk: { label: 'At Risk', bg: 'bg-yellow-50', text: 'text-yellow-700', bar: 'bg-yellow-500' },
  breached: { label: 'Breached', bg: 'bg-red-50', text: 'text-red-700', bar: 'bg-red-500' },
}

export default function CAPMonitoring({ entries, loading }: Props) {
  if (loading) return <div className="h-[280px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
            <ClipboardCheck size={13} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">CAP Monitoring</h3>
            <p className="text-2xs text-slate-400">Corrective action plan compliance</p>
          </div>
        </div>
        <span className="text-2xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-medium">
          {entries.filter(e => e.status === 'breached').length} Breached
        </span>
      </div>

      <div className="divide-y divide-slate-50">
        {entries.map((entry, i) => {
          const cfg = STATUS_CONFIG[entry.status]
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              className="px-5 py-3 hover:bg-slate-50/60 cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <p className="text-xs font-semibold text-slate-700 truncate flex-1">{entry.customer}</p>
                <span className={cn('text-2xs font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0', cfg.bg, cfg.text)}>
                  {cfg.label}
                </span>
              </div>

              {/* Progress */}
              <div className="flex items-center gap-2 mb-1.5">
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${entry.adherenceRate}%` }}
                    transition={{ delay: 0.2 + i * 0.05, duration: 0.5 }}
                    className={cn('h-full rounded-full', cfg.bar)}
                  />
                </div>
                <span className="text-2xs font-bold text-slate-600 tabular-nums w-8 flex-shrink-0">
                  {entry.adherenceRate}%
                </span>
              </div>

              <div className="flex items-center gap-3 text-2xs text-slate-400">
                <span>{entry.completed}/{entry.totalMilestones} milestones</span>
                {entry.overdue > 0 && (
                  <span className="text-red-500 font-medium">{entry.overdue} overdue</span>
                )}
                <div className="flex items-center gap-1 ml-auto">
                  <Clock size={9} />
                  Due {formatDate(entry.nextDeadline, 'short')}
                </div>
                <span className="font-semibold text-slate-600">{formatNu(entry.exposure, true)}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
