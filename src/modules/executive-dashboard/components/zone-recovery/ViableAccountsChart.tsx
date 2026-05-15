import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { ViableAccountSummary } from '../../types'

interface Props {
  data: ViableAccountSummary
  loading?: boolean
}

export default function ViableAccountsChart({ data, loading }: Props) {
  if (loading) return <div className="h-[260px] skeleton rounded-xl" />

  const viabilityData = [
    { name: 'Viable', value: data.viable, color: '#22C55E', exposure: data.viableExposure },
    { name: 'Non-Viable', value: data.nonViable, color: '#EF4444', exposure: data.nonViableExposure },
  ]

  const willfulData = [
    { name: 'Non-Willful', value: data.nonWillfulDefaulter, color: '#F97316' },
    { name: 'Willful', value: data.willfulDefaulter, color: '#991B1B' },
  ]

  const total = data.viable + data.nonViable

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-100">
        <div className="w-7 h-7 bg-emerald-50 rounded-lg flex items-center justify-center">
          <Shield size={13} className="text-emerald-600" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Viable vs Non-Viable</h3>
          <p className="text-2xs text-slate-400">RMA classification — {total} NPL accounts</p>
        </div>
      </div>

      <div className="p-4 flex items-center gap-4">
        {/* Viability donut */}
        <div className="relative w-[120px] h-[120px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={viabilityData} cx="50%" cy="50%" innerRadius={36} outerRadius={54}
                dataKey="value" strokeWidth={0} paddingAngle={2}>
                {viabilityData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1E293B', border: 'none', borderRadius: '8px', padding: '6px 10px', fontSize: 11 }}
                itemStyle={{ color: '#F1F5F9' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-base font-bold text-slate-800">{Math.round((data.viable / total) * 100)}%</span>
            <span className="text-2xs text-slate-400">Viable</span>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          {/* Viability breakdown */}
          <div className="space-y-1.5">
            {viabilityData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-600 flex-1">{item.name}</span>
                <span className="text-xs font-bold tabular-nums" style={{ color: item.color }}>{item.value}</span>
                <span className="text-2xs text-slate-400 w-20 text-right">{formatNu(item.exposure, true)}</span>
              </div>
            ))}
          </div>

          {/* Willful separator */}
          <div className="border-t border-slate-100 pt-2">
            <p className="text-2xs text-slate-500 mb-1.5">Defaulter Classification</p>
            {willfulData.map(item => (
              <div key={item.name} className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-600 flex-1">{item.name} Defaulter</span>
                <span className="text-xs font-bold tabular-nums" style={{ color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
