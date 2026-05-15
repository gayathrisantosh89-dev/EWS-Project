import { motion } from 'framer-motion'
import { Bell, ChevronRight, Clock, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatRelativeTime } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import { useUIStore } from '@/store/uiStore'
import type { CriticalAlert } from '../../types'

interface Props {
  alerts: CriticalAlert[]
  loading?: boolean
}

const STATUS_CONFIG: Record<string, { bg: string; text: string; label: string }> = {
  open: { bg: 'bg-red-100', text: 'text-red-700', label: 'Open' },
  acknowledged: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Acknowledged' },
  escalated: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Escalated' },
  resolved: { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Resolved' },
}

export default function CriticalAlertsList({ alerts, loading }: Props) {
  const { openDrawer } = useUIStore()

  if (loading) return <div className="h-[380px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center relative">
            <Bell size={13} className="text-red-600" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Recent Critical Alerts</h3>
            <p className="text-2xs text-slate-400">AI-analysed risk triggers</p>
          </div>
        </div>
        <button className="text-2xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-0.5">
          View All <ChevronRight size={11} />
        </button>
      </div>

      <div className="divide-y divide-slate-50">
        {alerts.map((alert, i) => {
          const statusCfg = STATUS_CONFIG[alert.status] ?? STATUS_CONFIG.open
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.06 }}
              className="px-5 py-3.5 hover:bg-slate-50/60 cursor-pointer transition-colors group"
              onClick={() => openDrawer('alert-detail', alert)}
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <SeverityChip level={alert.severity} size="sm" pulse={alert.severity === 'critical'} />
                  <span className="text-xs font-semibold text-slate-800 truncate">{alert.customer}</span>
                  <span className="text-2xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded flex-shrink-0">
                    {alert.customerType}
                  </span>
                </div>
                <span className={cn('text-2xs font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0', statusCfg.bg, statusCfg.text)}>
                  {statusCfg.label}
                </span>
              </div>

              {/* Rule triggered */}
              <p className="text-xs text-slate-600 font-medium mb-1.5">⚡ {alert.ruleTriggered}</p>

              {/* AI Summary */}
              <div className="bg-slate-50 rounded-lg px-3 py-2 mb-2 border border-slate-100">
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="text-2xs font-semibold text-indigo-600">✦ AI Analysis</span>
                </div>
                <p className="text-2xs text-slate-600 leading-relaxed">{alert.aiSummary}</p>
              </div>

              {/* Footer stats */}
              <div className="flex items-center gap-4 text-2xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock size={9} />
                  {formatRelativeTime(alert.triggeredAt)}
                </div>
                <div className="flex items-center gap-1">
                  <Building2 size={9} />
                  {alert.branchName}
                </div>
                <span className="ml-auto text-xs font-semibold text-slate-700">
                  {formatNu(alert.loanAmount, true)}
                </span>
                <span className={cn(
                  'px-1.5 py-0.5 rounded text-2xs font-bold',
                  alert.dpd >= 180 ? 'bg-red-100 text-red-700' : alert.dpd >= 90 ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                )}>
                  DPD {alert.dpd}
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
