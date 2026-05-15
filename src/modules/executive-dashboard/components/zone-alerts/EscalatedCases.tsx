import { motion } from 'framer-motion'
import { Briefcase, ChevronRight, Clock, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatDate } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { EscalatedCase } from '../../types'

interface Props {
  cases: EscalatedCase[]
  loading?: boolean
}

function EscalationBadge({ level }: { level: number }) {
  const colors = ['', 'bg-yellow-100 text-yellow-700', 'bg-orange-100 text-orange-700', 'bg-red-100 text-red-700']
  return (
    <span className={cn('text-2xs font-bold px-1.5 py-0.5 rounded', colors[level] ?? colors[1])}>
      L{level} Escalation
    </span>
  )
}

export default function EscalatedCases({ cases, loading }: Props) {
  if (loading) return <div className="h-[320px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.14 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-50 rounded-lg flex items-center justify-center">
            <Briefcase size={13} className="text-orange-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Escalated Cases</h3>
            <p className="text-2xs text-slate-400">Active investigations requiring action</p>
          </div>
        </div>
        <button className="text-2xs text-blue-600 font-medium flex items-center gap-0.5">
          View All <ChevronRight size={11} />
        </button>
      </div>

      <div className="divide-y divide-slate-50">
        {cases.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 + i * 0.06 }}
            className="px-5 py-3 hover:bg-slate-50/60 cursor-pointer transition-colors"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                <SeverityChip level={c.severity} size="sm" showIcon={false} />
                <span className="text-xs font-semibold text-slate-800 truncate">{c.customer}</span>
              </div>
              <EscalationBadge level={c.escalationLevel} />
            </div>
            <p className="text-2xs text-slate-500 mb-2">{c.caseNumber}</p>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-2xs text-slate-400">
                <div className="flex items-center gap-1">
                  <User size={9} />
                  {c.assignedTo}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={9} />
                  Opened {formatDate(c.openedDate, 'short')}
                </div>
                {c.slaDaysOverdue > 0 && (
                  <span className="bg-red-100 text-red-700 px-1.5 py-0.5 rounded text-2xs font-bold">
                    SLA +{c.slaDaysOverdue}d overdue
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-slate-700 flex-shrink-0">{formatNu(c.exposure, true)}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
