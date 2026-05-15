import { motion } from 'framer-motion'
import { RefreshCw, Filter, X, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatRelativeTime } from '@/lib/format'
import { useFilterStore } from '@/store/filterStore'
import type { DashboardKPIs } from '../types'

interface Props {
  kpis?: DashboardKPIs
  loading?: boolean
  onRefresh: () => void
  isRefreshing?: boolean
}

const DATE_PRESETS = [
  { label: '7D', days: 7 },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
  { label: '180D', days: 180 },
]

const RISK_BADGE = {
  critical: { bg: 'bg-red-100',    text: 'text-red-700',    dot: 'bg-red-500',    border: 'border-red-200',    label: 'Critical Risk' },
  high:     { bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500', border: 'border-orange-200', label: 'High Risk' },
  medium:   { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-400', border: 'border-yellow-200', label: 'Medium Risk' },
  low:      { bg: 'bg-emerald-100',text: 'text-emerald-700',dot: 'bg-emerald-500',border: 'border-emerald-200',label: 'Low Risk' },
}

function getPortfolioRisk(kpis: DashboardKPIs): keyof typeof RISK_BADGE {
  if (kpis.criticalAlerts > 10 || kpis.nplRatio > 6) return 'critical'
  if (kpis.criticalAlerts > 5  || kpis.nplRatio > 4) return 'high'
  if (kpis.criticalAlerts > 2  || kpis.nplRatio > 2) return 'medium'
  return 'low'
}

const BRANCH_CHIPS = [
  { label: 'All', value: null },
  { label: 'Thimphu', value: 'Thimphu Main' },
  { label: 'Phuentsholing', value: 'Phuentsholing' },
  { label: 'Samdrup Jongkhar', value: 'Samdrup Jongkhar' },
  { label: 'Paro', value: 'Paro Showgaon' },
]

const RISK_CHIPS = [
  { label: 'Critical', value: 'critical' as const, active: 'bg-red-500 text-white' },
  { label: 'High',     value: 'high'     as const, active: 'bg-orange-400 text-white' },
  { label: 'Medium',   value: 'medium'   as const, active: 'bg-yellow-400 text-slate-800' },
  { label: 'Low',      value: 'low'      as const, active: 'bg-emerald-500 text-white' },
]

export default function DashboardHeader({ kpis, loading, onRefresh, isRefreshing }: Props) {
  const { filters, setDateRange, setBranches, setRiskLevels, resetFilters } = useFilterStore()

  const activePreset = DATE_PRESETS.find(p => {
    const from = new Date(Date.now() - p.days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
    return filters.dateRange.from === from
  })?.label ?? 'Custom'

  const portfolioRisk = kpis ? getPortfolioRisk(kpis) : null
  const riskBadge = portfolioRisk ? RISK_BADGE[portfolioRisk] : null
  const activeFilterCount = filters.branches.length + filters.riskLevels.length

  function toggleBranch(value: string | null) {
    if (!value) return setBranches([])
    setBranches(
      filters.branches.includes(value)
        ? filters.branches.filter(b => b !== value)
        : [...filters.branches, value]
    )
  }

  function toggleRisk(value: typeof RISK_CHIPS[number]['value']) {
    setRiskLevels(
      filters.riskLevels.includes(value)
        ? filters.riskLevels.filter(r => r !== value)
        : [...filters.riskLevels, value]
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0"
    >
      {/* Top row: title + controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 mb-0.5">
              <h1 className="text-base font-bold text-slate-800 leading-none">Executive Dashboard</h1>
              {!loading && riskBadge && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className={cn(
                    'flex items-center gap-1.5 text-2xs font-semibold px-2 py-0.5 rounded-full border flex-shrink-0',
                    riskBadge.bg, riskBadge.text, riskBadge.border
                  )}
                >
                  <span className={cn('w-1.5 h-1.5 rounded-full', riskBadge.dot)} />
                  Portfolio: {riskBadge.label}
                </motion.span>
              )}
              {!loading && kpis && (
                <span className="text-2xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-medium flex-shrink-0">
                  {kpis.criticalAlerts} Critical Alerts
                </span>
              )}
            </div>
            <p className="text-2xs text-slate-400">
              T Bank Bhutan · Early Warning System
              {kpis && (
                <>
                  <span className="mx-1.5 text-slate-200">·</span>
                  <span className="flex items-center gap-1 inline-flex">
                    Last sync: {formatRelativeTime(kpis.lastSync)}
                  </span>
                </>
              )}
              {loading && <span className="text-slate-300">Loading...</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Date preset selector */}
          <div className="flex items-center gap-0.5 bg-slate-100 rounded-lg p-0.5">
            <Calendar size={10} className="text-slate-400 ml-1.5" />
            {DATE_PRESETS.map(p => (
              <button
                key={p.label}
                onClick={() => setDateRange({
                  from: new Date(Date.now() - p.days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
                  to: new Date().toISOString().slice(0, 10),
                })}
                className={cn(
                  'text-2xs font-medium px-2.5 py-1 rounded-md transition-colors',
                  activePreset === p.label
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Refresh */}
          <button
            onClick={onRefresh}
            className={cn(
              'flex items-center gap-1.5 text-2xs font-medium px-2.5 py-1.5 rounded-lg transition-colors',
              'bg-brand-600 text-white hover:bg-brand-700'
            )}
          >
            <RefreshCw size={10} className={isRefreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* Filter row */}
      <div className="flex items-center gap-3 mt-3 flex-wrap">
        <div className="flex items-center gap-1 flex-shrink-0">
          <Filter size={10} className="text-slate-400" />
          <span className="text-2xs text-slate-400 font-medium">Filter</span>
        </div>

        {/* Branch chips */}
        <div className="flex items-center gap-1 flex-wrap">
          {BRANCH_CHIPS.map(chip => {
            const isActive = chip.value === null
              ? filters.branches.length === 0
              : filters.branches.includes(chip.value)
            return (
              <button
                key={chip.label}
                onClick={() => toggleBranch(chip.value)}
                className={cn(
                  'text-2xs px-2 py-0.5 rounded-full font-medium transition-colors',
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                )}
              >
                {chip.label}
              </button>
            )
          })}
        </div>

        <div className="w-px h-3 bg-slate-200 flex-shrink-0" />

        {/* Risk level chips */}
        <div className="flex items-center gap-1 flex-wrap">
          {RISK_CHIPS.map(chip => {
            const isActive = filters.riskLevels.includes(chip.value)
            return (
              <button
                key={chip.value}
                onClick={() => toggleRisk(chip.value)}
                className={cn(
                  'text-2xs px-2 py-0.5 rounded-full font-medium transition-colors',
                  isActive ? chip.active : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                )}
              >
                {chip.label}
              </button>
            )
          })}
        </div>

        {/* Clear filters */}
        {activeFilterCount > 0 && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-2xs text-slate-500 hover:text-red-500 transition-colors ml-1"
          >
            <X size={10} />
            Clear ({activeFilterCount})
          </button>
        )}
      </div>
    </motion.div>
  )
}
