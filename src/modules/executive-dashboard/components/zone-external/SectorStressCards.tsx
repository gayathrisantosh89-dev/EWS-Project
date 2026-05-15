import { motion } from 'framer-motion'
import { AlertTriangle, Users, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatDate } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { SectorStressSignal } from '../../types'

interface Props {
  signals: SectorStressSignal[]
  loading?: boolean
}

const SEVERITY_BORDER: Record<string, string> = {
  critical: 'border-l-red-500',
  high: 'border-l-orange-500',
  medium: 'border-l-yellow-500',
  low: 'border-l-emerald-500',
}

export default function SectorStressCards({ signals, loading }: Props) {
  if (loading) return <div className="h-[240px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center">
            <AlertTriangle size={13} className="text-red-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Sector Stress Signals</h3>
            <p className="text-2xs text-slate-400">Active macroeconomic sector pressures</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-2">
        {signals.map((signal, i) => (
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            className={cn(
              'border-l-2 bg-slate-50 rounded-r-lg px-3 py-2.5 hover:bg-slate-100/70 cursor-pointer transition-colors',
              SEVERITY_BORDER[signal.severity]
            )}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-1.5">
                <span className="text-2xs font-bold text-slate-600 uppercase tracking-wide">{signal.sector}</span>
                <SeverityChip level={signal.severity} size="sm" showIcon={false} />
              </div>
              <span className="text-2xs text-slate-400 flex-shrink-0">{formatDate(signal.date, 'short')}</span>
            </div>
            <p className="text-xs text-slate-700 font-medium leading-snug">{signal.signal}</p>
            <div className="flex items-center gap-3 mt-1.5">
              <div className="flex items-center gap-1 text-2xs text-slate-500">
                <Users size={9} />
                {signal.affectedBorrowers} borrowers
              </div>
              <div className="flex items-center gap-1 text-2xs text-slate-500">
                <TrendingUp size={9} />
                {formatNu(signal.affectedExposure * 1_000_000, true)}
              </div>
              <span className="text-2xs text-slate-400 flex-1 text-right truncate">{signal.impact}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
