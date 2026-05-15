import { motion } from 'framer-motion'
import { TrendingUp, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { SalarySignal } from '../../types'

interface Props {
  signals: SalarySignal[]
  loading?: boolean
}

const TYPE_CONFIG = {
  stoppage: { label: 'Salary Stoppage', color: '#EF4444', bg: 'bg-red-50', icon: '⛔' },
  delay: { label: 'Salary Delay', color: '#F97316', bg: 'bg-orange-50', icon: '⏱️' },
  reduction: { label: 'Salary Reduction', color: '#EAB308', bg: 'bg-yellow-50', icon: '📉' },
  inconsistency: { label: 'Inconsistency', color: '#8B5CF6', bg: 'bg-violet-50', icon: '🔄' },
}

export default function SalaryMonitor({ signals, loading }: Props) {
  if (loading) return <div className="h-[240px] skeleton rounded-xl" />

  const totalAffected = signals.reduce((a, s) => a + s.count, 0)
  const totalExposure = signals.reduce((a, s) => a + s.exposure, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
            <Wallet size={13} className="text-indigo-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Salary Absence Monitor</h3>
            <p className="text-2xs text-slate-400">Retail borrower income stress detection</p>
          </div>
        </div>
        <span className="text-2xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-medium">
          {totalAffected} borrowers affected
        </span>
      </div>

      <div className="p-4 space-y-2.5">
        {signals.map((signal, i) => {
          const cfg = TYPE_CONFIG[signal.type]
          return (
            <motion.div
              key={signal.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100/60 transition-colors cursor-pointer"
            >
              <span className="text-base">{cfg.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">{cfg.label}</span>
                  <div className="flex items-center gap-1">
                    <TrendingUp size={9} className={signal.trend === 'up' ? 'text-red-500' : 'text-emerald-500 rotate-180'} />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-2xs text-slate-500">{signal.detail}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold tabular-nums" style={{ color: cfg.color }}>{signal.count}</span>
                    <span className="text-2xs text-slate-400">{formatNu(signal.exposure * 1_000_000, true)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="border-t border-slate-100 px-5 py-2.5 flex items-center justify-between">
        <span className="text-2xs text-slate-500">Total at-risk exposure</span>
        <span className="text-xs font-bold text-red-600">{formatNu(totalExposure * 1_000_000, true)}</span>
      </div>
    </motion.div>
  )
}
