import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Users, AlertTriangle, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { RateShockScenario } from '../../types'

interface Props {
  scenarios: RateShockScenario[]
  loading?: boolean
}

export default function RateShockSimulator({ scenarios, loading }: Props) {
  const [selected, setSelected] = useState(0)

  if (loading) return <div className="h-[260px] skeleton rounded-xl" />

  const active = scenarios[selected]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-50 rounded-lg flex items-center justify-center">
            <Zap size={13} className="text-violet-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Interest Rate Shock</h3>
            <p className="text-2xs text-slate-400">Stress simulation — impact analysis</p>
          </div>
        </div>
      </div>

      {/* Scenario selector */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex gap-2">
          {scenarios.map((s, i) => (
            <button
              key={s.shock}
              onClick={() => setSelected(i)}
              className={cn(
                'flex-1 py-2 text-sm font-semibold rounded-lg border-2 transition-all',
                selected === i
                  ? i === 0 ? 'border-yellow-400 bg-yellow-50 text-yellow-700'
                    : i === 1 ? 'border-orange-400 bg-orange-50 text-orange-700'
                    : 'border-red-400 bg-red-50 text-red-700'
                  : 'border-slate-200 text-slate-400 hover:border-slate-300'
              )}
            >
              {s.shock}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="px-5 pb-4 pt-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
              <div className="flex items-center gap-1.5 mb-1">
                <Users size={11} className="text-slate-500" />
                <span className="text-2xs text-slate-500">Impacted Borrowers</span>
              </div>
              <p className="text-lg font-bold text-slate-800">{active.impactedBorrowers.toLocaleString()}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
              <div className="flex items-center gap-1.5 mb-1">
                <AlertTriangle size={11} className="text-orange-500" />
                <span className="text-2xs text-slate-500">Stressed EMIs</span>
              </div>
              <p className="text-lg font-bold text-orange-600">{active.stressedEMIs.toLocaleString()}</p>
            </div>
            <div className="bg-red-50 rounded-lg p-3 border border-red-100">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp size={11} className="text-red-500" />
                <span className="text-2xs text-slate-500">Projected NPA +</span>
              </div>
              <p className="text-lg font-bold text-red-600">{formatNu(active.projectedNPAIncrease * 1_000_000, true)}</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-3 border border-orange-100">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-2xs text-slate-500">Add. Provision</span>
              </div>
              <p className="text-lg font-bold text-orange-600">{formatNu(active.additionalProvision * 1_000_000, true)}</p>
            </div>
          </div>
          <div className="mt-2.5">
            <p className="text-2xs text-slate-500 mb-1">Vulnerable Sectors</p>
            <div className="flex flex-wrap gap-1">
              {active.vulnerableSectors.map(s => (
                <span key={s} className="text-2xs bg-red-50 text-red-600 border border-red-200 px-1.5 py-0.5 rounded-full font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
