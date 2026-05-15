import { motion } from 'framer-motion'
import { Eye, Clock, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { ObservationAccount } from '../../types'

interface Props {
  accounts: ObservationAccount[]
  loading?: boolean
}

export default function ObservationTracker({ accounts, loading }: Props) {
  if (loading) return <div className="h-[280px] skeleton rounded-xl" />

  const breachRisk = accounts.filter(a => a.daysRemaining <= 14)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-sky-50 rounded-lg flex items-center justify-center">
            <Eye size={13} className="text-sky-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Observation Tracker</h3>
            <p className="text-2xs text-slate-400">RMA observation period monitoring</p>
          </div>
        </div>
        {breachRisk.length > 0 && (
          <span className="text-2xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-medium flex items-center gap-1">
            <AlertTriangle size={9} />
            {breachRisk.length} ending soon
          </span>
        )}
      </div>

      <div className="divide-y divide-slate-50">
        {accounts.map((acc, i) => {
          const urgency = acc.daysRemaining <= 7 ? 'critical' : acc.daysRemaining <= 14 ? 'high' : acc.riskLevel
          return (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              className="px-5 py-3 hover:bg-slate-50/60 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <span className={cn(
                    'text-2xs font-bold px-1.5 py-0.5 rounded-full flex-shrink-0',
                    acc.period === '3month' ? 'bg-blue-100 text-blue-700' : 'bg-violet-100 text-violet-700'
                  )}>
                    {acc.period === '3month' ? '3M Obs.' : '6M Obs.'}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 truncate">{acc.customer}</span>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Clock size={9} className={urgency === 'critical' ? 'text-red-500' : 'text-slate-400'} />
                  <span className={cn(
                    'text-xs font-bold tabular-nums',
                    acc.daysRemaining <= 7 ? 'text-red-600' : acc.daysRemaining <= 14 ? 'text-orange-600' : 'text-slate-600'
                  )}>
                    {acc.daysRemaining}d
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-2xs text-slate-400">
                <span>{acc.branch}</span>
                <span className={cn(
                  'font-medium',
                  acc.reDefaultRisk >= 80 ? 'text-red-600' : acc.reDefaultRisk >= 60 ? 'text-orange-600' : 'text-slate-500'
                )}>
                  Re-default: {acc.reDefaultRisk}%
                </span>
                <span className="ml-auto font-semibold text-slate-600">{formatNu(acc.exposure, true)}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
