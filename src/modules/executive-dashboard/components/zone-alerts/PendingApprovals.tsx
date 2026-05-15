import { motion } from 'framer-motion'
import { CheckCircle, Clock, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatDate } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { PendingApproval } from '../../types'

interface Props {
  approvals: PendingApproval[]
  loading?: boolean
}

const TYPE_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  restructuring: { label: 'Restructuring', color: 'text-violet-700', bg: 'bg-violet-50' },
  cap: { label: 'CAP Revision', color: 'text-blue-700', bg: 'bg-blue-50' },
  rule: { label: 'Rule Change', color: 'text-teal-700', bg: 'bg-teal-50' },
  watchlist: { label: 'Watchlist', color: 'text-orange-700', bg: 'bg-orange-50' },
  writeoff: { label: 'Write-off', color: 'text-red-700', bg: 'bg-red-50' },
}

export default function PendingApprovals({ approvals, loading }: Props) {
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
          <div className="w-7 h-7 bg-violet-50 rounded-lg flex items-center justify-center">
            <CheckCircle size={13} className="text-violet-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Pending Approvals</h3>
            <p className="text-2xs text-slate-400">{approvals.length} awaiting sign-off</p>
          </div>
        </div>
        <button className="text-2xs text-blue-600 font-medium flex items-center gap-0.5">
          Review All <ChevronRight size={11} />
        </button>
      </div>

      <div className="divide-y divide-slate-50">
        {approvals.map((appr, i) => {
          const typeCfg = TYPE_CONFIG[appr.type]
          return (
            <motion.div
              key={appr.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              className="px-5 py-3 hover:bg-slate-50/60 cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                    <span className={cn('text-2xs font-semibold px-1.5 py-0.5 rounded-full', typeCfg?.bg, typeCfg?.color)}>
                      {typeCfg?.label}
                    </span>
                    <SeverityChip level={appr.priority} size="sm" showIcon={false} />
                  </div>
                  <p className="text-xs font-medium text-slate-700 truncate">{appr.title}</p>
                  <div className="flex items-center gap-2 mt-1 text-2xs text-slate-400">
                    <span>{appr.requestedBy}</span>
                    <span>·</span>
                    <span className="flex items-center gap-0.5">
                      <Clock size={9} />
                      {appr.daysWaiting}d waiting
                    </span>
                    {appr.amount && (
                      <>
                        <span>·</span>
                        <span className="font-semibold text-slate-600">{formatNu(appr.amount, true)}</span>
                      </>
                    )}
                  </div>
                </div>
                <button className="flex-shrink-0 text-2xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-2.5 py-1.5 rounded-lg font-medium transition-colors">
                  Review
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
