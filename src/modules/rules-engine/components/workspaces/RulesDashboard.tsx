import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts'
import {
  Shield, AlertTriangle, Activity, CheckCircle, XCircle,
  Clock, TrendingDown,
} from 'lucide-react'
import {
  useRulesDashboardSummary, useExecutionLogs,
  useAIRecommendations, useCategoryStats,
} from '../../hooks/useRulesData'
import type { AIRecommendation, CategoryStats } from '../../types'

// ─── Static data ─────────────────────────────────────────────────────────────

const TRIGGER_TREND = [
  { month: 'Jun', triggers: 312, falsePositives: 38 },
  { month: 'Jul', triggers: 289, falsePositives: 34 },
  { month: 'Aug', triggers: 334, falsePositives: 41 },
  { month: 'Sep', triggers: 378, falsePositives: 35 },
  { month: 'Oct', triggers: 412, falsePositives: 39 },
  { month: 'Nov', triggers: 389, falsePositives: 31 },
  { month: 'Dec', triggers: 445, falsePositives: 44 },
  { month: 'Jan', triggers: 478, falsePositives: 42 },
  { month: 'Feb', triggers: 512, falsePositives: 48 },
  { month: 'Mar', triggers: 534, falsePositives: 45 },
  { month: 'Apr', triggers: 498, falsePositives: 39 },
  { month: 'May', triggers: 521, falsePositives: 43 },
]

const CAT_LABELS: Record<string, string> = {
  retail: 'Retail', sme: 'SME', corporate: 'Corporate', cib: 'CIB',
  macro: 'Macro', sentiment: 'Sentiment', fraud: 'Fraud', recovery: 'Recovery',
}

const CAT_FULL_LABELS: Record<string, string> = {
  retail:    'Retail Banking',
  sme:       'SME Portfolio',
  corporate: 'Corporate',
  cib:       'Credit Bureau',
  macro:     'Macro & Sector',
  sentiment: 'Sentiment',
  fraud:     'Fraud Detection',
  recovery:  'Recovery',
}

const OBS_TYPE_LABEL: Record<string, string> = {
  new_rule:               'Monitoring Gap',
  threshold_adjustment:   'Threshold Review',
  overlap_detection:      'Rule Overlap',
  false_positive_warning: 'Precision Alert',
  coverage_gap:           'Coverage Gap',
  severity_adjustment:    'Classification Review',
}

const EXEC_STATUS_ICON: Record<string, React.ElementType> = {
  success: CheckCircle,
  failed:  XCircle,
  partial: AlertTriangle,
  skipped: Clock,
}
const EXEC_STATUS_COLOR: Record<string, string> = {
  success: 'text-slate-400',
  failed:  'text-red-600',
  partial: 'text-amber-600',
  skipped: 'text-slate-300',
}

const PRIORITY_BORDER_COLOR: Record<string, string> = {
  high:   '#B91C1C',
  medium: '#B45309',
  low:    '#E2E8F0',
}
const PRIORITY_TEXT_COLOR: Record<string, string> = {
  high:   'text-red-700',
  medium: 'text-amber-700',
  low:    'text-slate-400',
}

// Execution feed column grid — full-width layout
const EXEC_COLS = '14px 1fr 80px 90px 68px 64px'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getCatStatus(stat: CategoryStats): {
  label: string; dotColor: string; textColor: string
} {
  if (stat.falsePositiveRate > 10 || stat.pending >= 2)
    return { label: 'Elevated Monitoring', dotColor: 'bg-amber-400', textColor: 'text-amber-700' }
  if (stat.coveragePct < 65)
    return { label: 'Coverage Gap',        dotColor: 'bg-red-400',   textColor: 'text-red-700' }
  return   { label: 'Active Surveillance', dotColor: 'bg-emerald-400', textColor: 'text-emerald-700' }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function KPICard({ label, value, sub, icon: Icon, iconClass, bgClass }: {
  label: string; value: string | number; sub?: string
  icon: React.ElementType; iconClass: string; bgClass: string
}) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-start gap-3 hover:border-slate-300 transition-colors duration-150">
      <div className={`w-8 h-8 rounded-md ${bgClass} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-3.5 h-3.5 ${iconClass}`} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[10.5px] text-slate-500 font-medium leading-tight">{label}</div>
        <div className="text-[20px] font-bold text-slate-900 leading-snug tracking-tight">{value}</div>
        {sub && <div className="text-[10.5px] text-slate-400 mt-0.5 leading-tight">{sub}</div>}
      </div>
    </div>
  )
}

// Compact operational category intelligence card
function CategoryIntelCard({ stat }: { stat: CategoryStats }) {
  const status = getCatStatus(stat)
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3.5 hover:border-slate-300 transition-colors duration-150">
      {/* Header: name + status dot */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[12px] font-semibold text-slate-800 leading-tight">
          {CAT_FULL_LABELS[stat.category]}
        </span>
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${status.dotColor}`} />
      </div>

      {/* Rule counts: Active | Pending | Total */}
      <div className="flex items-stretch mb-2.5">
        <div className="flex-1 text-center">
          <div className="text-[17px] font-bold text-slate-800 tabular-nums leading-tight">{stat.active}</div>
          <div className="text-[8.5px] text-slate-400 uppercase tracking-wide mt-0.5">Active</div>
        </div>
        <div className="w-px bg-slate-100 mx-1 flex-shrink-0" />
        <div className="flex-1 text-center">
          <div className={`text-[17px] font-bold tabular-nums leading-tight ${stat.pending > 0 ? 'text-amber-600' : 'text-slate-300'}`}>
            {stat.pending}
          </div>
          <div className="text-[8.5px] text-slate-400 uppercase tracking-wide mt-0.5">Pending</div>
        </div>
        <div className="w-px bg-slate-100 mx-1 flex-shrink-0" />
        <div className="flex-1 text-center">
          <div className="text-[17px] font-bold text-slate-500 tabular-nums leading-tight">{stat.total}</div>
          <div className="text-[8.5px] text-slate-400 uppercase tracking-wide mt-0.5">Total</div>
        </div>
      </div>

      {/* Coverage + Triggers footer */}
      <div className="flex items-center justify-between border-t border-slate-50 pt-2 mb-1.5">
        <span className="text-[10px] text-slate-500 tabular-nums">{stat.coveragePct}% Coverage</span>
        <span className="text-slate-300 text-[10px]">·</span>
        <span className="text-[10px] text-slate-500 tabular-nums">{stat.triggerCount.toLocaleString()} Triggers</span>
      </div>

      {/* Status label */}
      <div className={`text-[9.5px] font-semibold leading-tight ${status.textColor}`}>
        {status.label}
      </div>
    </div>
  )
}

// Surveillance Coverage Matrix row
function CoverageRow({ stat, idx }: { stat: CategoryStats; idx: number }) {
  const fpAlert = stat.falsePositiveRate > 10
  return (
    <tr className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
      <td className="pl-3 pr-2 py-[7px]">
        <span className="text-[11px] font-medium text-slate-700">{CAT_LABELS[stat.category]}</span>
      </td>
      <td className="px-2 py-[7px] w-[88px]">
        <div className="flex items-center gap-1.5">
          <div className="w-12 h-[3px] bg-slate-100 overflow-hidden flex-shrink-0">
            <div className="h-full bg-slate-500" style={{ width: `${stat.coveragePct}%` }} />
          </div>
          <span className="text-[10px] text-slate-400 tabular-nums">{stat.coveragePct}%</span>
        </div>
      </td>
      <td className="px-2 py-[7px] text-center">
        <span className="text-[11px] text-slate-700 tabular-nums font-medium">{stat.active}</span>
        <span className="text-[10px] text-slate-300">/{stat.total}</span>
      </td>
      <td className="px-2 py-[7px] text-right">
        <span className="text-[11px] text-slate-600 tabular-nums">{stat.triggerCount.toLocaleString()}</span>
      </td>
      <td className="pl-2 pr-3 py-[7px] text-right">
        <span className={`text-[10.5px] tabular-nums font-medium ${fpAlert ? 'text-red-700' : 'text-slate-400'}`}>
          {stat.falsePositiveRate}%
        </span>
      </td>
    </tr>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function RulesDashboard() {
  const { data: summary,  isLoading: sumLoading  } = useRulesDashboardSummary()
  const { data: logs,     isLoading: logsLoading  } = useExecutionLogs()
  const { data: recs,     isLoading: recsLoading  } = useAIRecommendations()
  const { data: catStats, isLoading: catLoading   } = useCategoryStats()

  // Top observations sorted by priority for compact panel
  const topRecs = recs
    ? [...recs].sort((a, b) => {
        const ord: Record<string, number> = { high: 0, medium: 1, low: 2 }
        return (ord[a.priority] ?? 1) - (ord[b.priority] ?? 1)
      }).slice(0, 5)
    : []

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="p-6 max-w-[1380px] space-y-5">

        {/* ① Workspace Header ──────────────────────────────────────────────── */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[15px] font-semibold text-slate-900 tracking-tight">
              Rule Intelligence Dashboard
            </h1>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Portfolio surveillance coverage · Trigger monitoring · Execution health
            </p>
            <p className="text-[10.5px] text-slate-300 mt-1 tracking-tight">
              15 May 2026 &nbsp;·&nbsp; T Bank Bhutan &nbsp;·&nbsp; All Portfolios &nbsp;·&nbsp; All Branches
            </p>
          </div>
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-medium text-slate-500 flex-shrink-0 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
            Engine Online
          </span>
        </div>

        {/* ② Executive Rule Metrics ────────────────────────────────────────── */}
        {sumLoading ? (
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-[76px] skeleton rounded-lg" />
            ))}
          </div>
        ) : summary && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="grid grid-cols-5 gap-3"
          >
            <KPICard
              label="Active Rules"
              value={summary.active}
              sub={`of ${summary.total} configured`}
              icon={Shield}
              bgClass="bg-slate-100"
              iconClass="text-slate-600"
            />
            <KPICard
              label="Pending Approval"
              value={summary.pending}
              sub="Awaiting sign-off"
              icon={Clock}
              bgClass={summary.pending > 0 ? 'bg-amber-50' : 'bg-slate-100'}
              iconClass={summary.pending > 0 ? 'text-amber-700' : 'text-slate-500'}
            />
            <KPICard
              label="Total Triggers"
              value={summary.totalTriggers.toLocaleString()}
              sub="All-time cumulative"
              icon={Activity}
              bgClass="bg-slate-100"
              iconClass="text-slate-500"
            />
            <KPICard
              label="Avg False Positive"
              value={`${summary.avgFP}%`}
              sub="Across active rules"
              icon={TrendingDown}
              bgClass={summary.avgFP > 10 ? 'bg-red-50' : 'bg-slate-100'}
              iconClass={summary.avgFP > 10 ? 'text-red-700' : 'text-slate-500'}
            />
            <KPICard
              label="Critical Active"
              value={summary.criticalActive}
              sub="Critical severity rules"
              icon={AlertTriangle}
              bgClass={summary.criticalActive > 15 ? 'bg-red-50' : 'bg-slate-100'}
              iconClass={summary.criticalActive > 15 ? 'text-red-700' : 'text-slate-500'}
            />
          </motion.div>
        )}

        {/* ③ Rule Category Intelligence Cards ──────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">
              Category Intelligence
            </div>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          {catLoading ? (
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-[116px] skeleton rounded-lg" />
              ))}
            </div>
          ) : catStats ? (
            <div className="grid grid-cols-4 gap-3">
              {catStats.map(stat => (
                <CategoryIntelCard key={stat.category} stat={stat} />
              ))}
            </div>
          ) : null}
        </div>

        {/* ④ Trigger Distribution + Monitoring Gaps ────────────────────────── */}
        <div className="grid grid-cols-12 gap-5">

          {/* Trigger Activity Trend — 12 months */}
          <div className="col-span-8 bg-white rounded-lg border border-slate-200 p-5">
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="text-[12.5px] font-semibold text-slate-800 leading-tight">
                  Trigger Activity — Last 12 Months
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Monthly trigger volume and false positive frequency
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10.5px] text-slate-400 flex-shrink-0">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-[2px] bg-slate-600 inline-block" />
                  Trigger Volume
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-5 inline-block" style={{ borderTop: '1.5px dashed #94A3B8' }} />
                  False Positives
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={TRIGGER_TREND} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="trigGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#334155" stopOpacity={0.09} />
                    <stop offset="100%" stopColor="#334155" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#94A3B8" stopOpacity={0.06} />
                    <stop offset="100%" stopColor="#94A3B8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 6, fontSize: 11, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
                  labelStyle={{ color: '#475569', fontWeight: 600, marginBottom: 4 }}
                  cursor={{ stroke: '#F1F5F9', strokeWidth: 1 }}
                />
                <Area type="monotone" dataKey="triggers" name="Trigger Volume"
                  stroke="#334155" strokeWidth={2} fill="url(#trigGrad)"
                  dot={false} activeDot={{ r: 3, fill: '#334155', strokeWidth: 0 }} />
                <Area type="monotone" dataKey="falsePositives" name="False Positives"
                  stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="5 3" fill="url(#fpGrad)"
                  dot={false} activeDot={{ r: 3, fill: '#94A3B8', strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Surveillance Coverage Matrix — Monitoring Gaps */}
          <div className="col-span-4 bg-white rounded-lg border border-slate-200 overflow-hidden">
            <div className="px-4 py-4 border-b border-slate-100">
              <div className="text-[12.5px] font-semibold text-slate-800 leading-tight">
                Surveillance Coverage Matrix
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Active monitoring across all rule domains
              </div>
            </div>
            {catLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-7 skeleton rounded" />
                ))}
              </div>
            ) : catStats ? (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60">
                    <th className="pl-3 pr-2 py-2 text-left text-[9px] font-semibold text-slate-400 uppercase tracking-widest">Domain</th>
                    <th className="px-2 py-2 text-left text-[9px] font-semibold text-slate-400 uppercase tracking-widest w-[88px]">Coverage</th>
                    <th className="px-2 py-2 text-center text-[9px] font-semibold text-slate-400 uppercase tracking-widest w-[50px]">Active</th>
                    <th className="px-2 py-2 text-right text-[9px] font-semibold text-slate-400 uppercase tracking-widest w-[62px]">Triggers</th>
                    <th className="pl-2 pr-3 py-2 text-right text-[9px] font-semibold text-slate-400 uppercase tracking-widest w-[46px]">FP%</th>
                  </tr>
                </thead>
                <tbody>
                  {catStats.map((s, i) => (
                    <CoverageRow key={s.category} stat={s} idx={i} />
                  ))}
                </tbody>
              </table>
            ) : null}
          </div>

        </div>

        {/* ⑤ Operational Activity — Execution Feed ─────────────────────────── */}
        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2.5">
            <Activity className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <div>
              <div className="text-[12.5px] font-semibold text-slate-800 leading-tight">
                Execution Activity
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Latest rule execution runs across all monitoring domains
              </div>
            </div>
          </div>

          {logsLoading ? (
            <div className="p-4 space-y-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-9 skeleton rounded" />
              ))}
            </div>
          ) : logs ? (
            <div>
              {/* Column header */}
              <div
                className="grid px-5 py-2 bg-slate-50/60 border-b border-slate-100 text-[9px] font-semibold text-slate-400 uppercase tracking-widest"
                style={{ gridTemplateColumns: EXEC_COLS }}
              >
                <span />
                <span>Rule</span>
                <span>Category</span>
                <span className="text-right">Evaluated</span>
                <span className="text-right">Triggers</span>
                <span className="text-right">Latency</span>
              </div>

              <div className="divide-y divide-slate-50">
                {logs.slice(0, 10).map(log => {
                  const SIcon = EXEC_STATUS_ICON[log.status] ?? CheckCircle
                  return (
                    <div
                      key={log.id}
                      className="grid items-center px-5 py-[8px] hover:bg-slate-50/50 transition-colors duration-100"
                      style={{ gridTemplateColumns: EXEC_COLS }}
                    >
                      <SIcon className={`w-3 h-3 flex-shrink-0 ${EXEC_STATUS_COLOR[log.status]}`} />
                      <div className="min-w-0 pr-2">
                        <div className="text-[11px] font-medium text-slate-800 truncate leading-tight">
                          {log.ruleName}
                        </div>
                        {log.errorMessage && (
                          <div className="text-[9.5px] text-red-600 truncate leading-tight mt-0.5">
                            {log.errorMessage}
                          </div>
                        )}
                      </div>
                      <span className="text-[10.5px] text-slate-500 capitalize">{log.category}</span>
                      <span className="text-[11px] text-slate-500 tabular-nums text-right">
                        {log.customersEvaluated.toLocaleString()}
                      </span>
                      <span className="text-[11px] font-medium text-slate-700 tabular-nums text-right">
                        {log.triggersGenerated}
                      </span>
                      <span className={`text-[11px] tabular-nums text-right ${log.latency > 500 ? 'text-amber-700' : 'text-slate-400'}`}>
                        {log.latency > 0 ? `${log.latency}ms` : '—'}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : null}
        </div>

        {/* ⑥ Trigger Distribution + Intelligence Observations ──────────────── */}
        <div className="grid grid-cols-12 gap-5">

          {/* Trigger Volume by Rule Category */}
          <div className="col-span-8 bg-white rounded-lg border border-slate-200 p-5">
            <div className="mb-4">
              <div className="text-[12.5px] font-semibold text-slate-800 leading-tight">
                Trigger Volume by Rule Category
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                All-time cumulative trigger count across portfolio monitoring domains
              </div>
            </div>
            {catLoading ? (
              <div className="h-[140px] skeleton rounded" />
            ) : catStats ? (
              <ResponsiveContainer width="100%" height={140}>
                <BarChart
                  data={catStats.map(s => ({ label: CAT_LABELS[s.category], triggers: s.triggerCount }))}
                  margin={{ top: 2, right: 4, left: -22, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F8FAFC" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 6, fontSize: 11, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
                    labelStyle={{ color: '#475569', fontWeight: 600 }}
                    cursor={{ fill: '#F8FAFC' }}
                  />
                  <Bar dataKey="triggers" name="Trigger Volume" fill="#334155" radius={[3, 3, 0, 0]} maxBarSize={52} />
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>

          {/* Intelligence Observations — compact */}
          <div className="col-span-4 bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-4 py-3.5 border-b border-slate-100 flex-shrink-0">
              <div className="text-[12.5px] font-semibold text-slate-800 leading-tight">
                Portfolio Observations
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Active monitoring signals
              </div>
            </div>

            {recsLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-12 skeleton rounded" />
                ))}
              </div>
            ) : (
              <div className="flex-1 divide-y divide-slate-50/80 overflow-hidden">
                {topRecs.map((rec: AIRecommendation) => (
                  <div
                    key={rec.id}
                    className="px-4 py-2.5 hover:bg-slate-50/50 transition-colors duration-100"
                    style={{ borderLeft: `3px solid ${PRIORITY_BORDER_COLOR[rec.priority] ?? '#E2E8F0'}` }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-400 leading-tight truncate">
                        {OBS_TYPE_LABEL[rec.type] ?? rec.type}
                        <span className="text-slate-300 mx-1">·</span>
                        <span className="font-medium normal-case tracking-normal capitalize">{rec.category}</span>
                      </span>
                      <span className={`text-[9px] font-semibold uppercase tracking-wide flex-shrink-0 ${PRIORITY_TEXT_COLOR[rec.priority]}`}>
                        {rec.priority}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-800 leading-snug line-clamp-1">{rec.title}</div>
                    <div className="text-[9.5px] text-slate-400 leading-snug mt-0.5 line-clamp-1">
                      → {rec.suggestedAction}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  )
}
