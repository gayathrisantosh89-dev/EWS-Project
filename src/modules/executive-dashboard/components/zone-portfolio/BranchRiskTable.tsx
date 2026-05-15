import { motion } from 'framer-motion'
import { MapPin, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatPercent } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { BranchRisk } from '../../types'

interface Props {
  branches: BranchRisk[]
  loading?: boolean
}

export default function BranchRiskTable({ branches, loading }: Props) {
  if (loading) return <div className="h-[340px] skeleton rounded-xl" />

  const sorted = [...branches].sort((a, b) => b.riskScore - a.riskScore)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center">
            <MapPin size={13} className="text-slate-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Branch Risk Ranking</h3>
            <p className="text-2xs text-slate-400">Risk-scored by exposure and NPL movement</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Branch</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Risk Score</th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold text-slate-500 uppercase tracking-wide">NPL%</th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold text-slate-500 uppercase tracking-wide">Risky Exp.</th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold text-slate-500 uppercase tracking-wide">Alerts</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((branch, i) => (
              <motion.tr
                key={branch.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.04 }}
                className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors cursor-pointer group"
              >
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-slate-100 text-slate-500 text-2xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{branch.branch}</p>
                      <p className="text-2xs text-slate-400">{branch.district}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden w-16">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${branch.riskScore}%` }}
                        transition={{ delay: 0.2 + i * 0.04, duration: 0.5 }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: branch.riskLevel === 'critical' ? '#EF4444' :
                            branch.riskLevel === 'high' ? '#F97316' :
                            branch.riskLevel === 'medium' ? '#EAB308' : '#22C55E'
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold tabular-nums text-slate-600 w-6">{branch.riskScore}</span>
                    <SeverityChip level={branch.riskLevel} size="sm" showIcon={false} />
                  </div>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-xs font-semibold text-slate-700">{formatPercent(branch.nplRatio, 1)}</span>
                    {branch.nplMovement > 0 ? (
                      <TrendingUp size={10} className="text-red-500" />
                    ) : branch.nplMovement < 0 ? (
                      <TrendingDown size={10} className="text-emerald-500" />
                    ) : null}
                  </div>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <span className="text-xs text-slate-600">{formatNu(branch.riskyExposure * 1_000_000, true)}</span>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <span className={cn(
                    'inline-block text-xs font-bold w-7 h-5 rounded flex items-center justify-center',
                    branch.activeAlerts >= 20 ? 'bg-red-100 text-red-700' :
                    branch.activeAlerts >= 10 ? 'bg-orange-100 text-orange-700' :
                    'bg-slate-100 text-slate-600'
                  )}>
                    {branch.activeAlerts}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
