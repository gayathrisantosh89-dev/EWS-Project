import { motion } from 'framer-motion'
import { AlertOctagon, TrendingUp } from 'lucide-react'
import {
  ArrowRightLeft, Building2, MapPin, PhoneOff,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { WillfulDefaulterSignal } from '../../types'

interface Props {
  signals: WillfulDefaulterSignal[]
  loading?: boolean
}

const ICON_MAP: Record<string, typeof AlertOctagon> = {
  ArrowRightLeft,
  Building2,
  MapPin,
  PhoneOff,
  AlertTriangle: AlertOctagon,
}

export default function WillfulDefaulterTracker({ signals, loading }: Props) {
  if (loading) return <div className="h-[220px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.14 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center">
            <AlertOctagon size={13} className="text-red-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Willful Defaulter Signals</h3>
            <p className="text-2xs text-slate-400">Evasion & fraud indicators</p>
          </div>
        </div>
        <span className="text-2xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-semibold">
          22 Classified
        </span>
      </div>

      <div className="p-4 grid grid-cols-1 gap-2">
        {signals.map((sig, i) => {
          const Icon = ICON_MAP[sig.icon] ?? AlertOctagon
          const isRed = sig.severity === 'critical'
          return (
            <motion.div
              key={sig.indicator}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className={cn(
                'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0',
                isRed ? 'bg-red-50' : 'bg-orange-50'
              )}>
                <Icon size={12} className={isRed ? 'text-red-600' : 'text-orange-600'} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-700">{sig.indicator}</p>
              </div>
              <div className="flex items-center gap-2">
                {sig.change > 0 && (
                  <div className="flex items-center gap-0.5 text-2xs text-red-500 font-medium">
                    <TrendingUp size={9} />
                    +{sig.change}
                  </div>
                )}
                <span className={cn(
                  'text-sm font-bold tabular-nums w-6 text-right',
                  isRed ? 'text-red-600' : 'text-orange-600'
                )}>
                  {sig.count}
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
