import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, X, ChevronRight, Copy, Download, Sparkles,
  Clock, TrendingUp, Users, AlertTriangle,
} from 'lucide-react'
import { useRules } from '../../hooks/useRulesData'
import type { Rule, RuleCategory, RuleSeverity, RuleStatus } from '../../types'

// ─── Constants ────────────────────────────────────────────────────────────────

const SEV_COLOR: Record<RuleSeverity, string> = {
  critical: 'bg-red-50 text-red-700 border-red-200',
  high:     'bg-orange-50 text-orange-700 border-orange-200',
  medium:   'bg-amber-50 text-amber-700 border-amber-200',
  low:      'bg-slate-100 text-slate-500 border-slate-200',
}

const STATUS_DOT: Record<RuleStatus, string> = {
  active:           'bg-emerald-500',
  inactive:         'bg-slate-400',
  pending_approval: 'bg-amber-400',
  draft:            'bg-blue-400',
  testing:          'bg-violet-400',
  archived:         'bg-slate-300',
}

const STATUS_COLOR: Record<RuleStatus, string> = {
  active:           'bg-emerald-50 text-emerald-700 border-emerald-200',
  inactive:         'bg-slate-100 text-slate-500 border-slate-200',
  pending_approval: 'bg-amber-50 text-amber-700 border-amber-200',
  draft:            'bg-blue-50 text-blue-600 border-blue-200',
  testing:          'bg-violet-50 text-violet-700 border-violet-200',
  archived:         'bg-slate-100 text-slate-400 border-slate-200',
}

const STATUS_LABEL: Record<RuleStatus, string> = {
  active: 'Active', inactive: 'Inactive', pending_approval: 'Pending',
  draft: 'Draft', testing: 'Testing', archived: 'Archived',
}

const CAT_LABELS: Record<RuleCategory, string> = {
  retail: 'Retail', sme: 'SME', corporate: 'Corporate', cib: 'CIB',
  macro: 'Macro', sentiment: 'Sentiment', fraud: 'Fraud', recovery: 'Recovery',
}

const CATEGORIES: RuleCategory[] = ['retail', 'sme', 'corporate', 'cib', 'macro', 'sentiment', 'fraud', 'recovery']
const SEVERITIES: RuleSeverity[] = ['critical', 'high', 'medium', 'low']
const STATUSES: RuleStatus[]     = ['active', 'inactive', 'pending_approval', 'draft', 'testing']

// Shared column template — header and rows must remain synchronized
// Columns: Rule Name | Severity | Status | Category | Triggers | Exposure | Wt | Arrow
const TABLE_COLS = '1fr 80px 92px 68px 84px 100px 42px 24px'

// ─── Rule Detail Drawer ───────────────────────────────────────────────────────

function RuleDetailPanel({ rule, onClose }: { rule: Rule; onClose: () => void }) {
  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="w-[340px] flex-shrink-0 bg-white border-l border-slate-200 flex flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div className="text-[13px] font-semibold text-slate-800">Rule Detail</div>
        <button onClick={onClose} className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        <div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{rule.id}</div>
          <div className="text-[14px] font-bold text-slate-900 leading-snug">{rule.name}</div>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${SEV_COLOR[rule.severity]}`}>
              {rule.severity.toUpperCase()}
            </span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded border flex items-center gap-1.5 ${STATUS_COLOR[rule.status]}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[rule.status]}`} />
              {STATUS_LABEL[rule.status]}
            </span>
            {rule.isAIGenerated && (
              <span className="flex items-center gap-1 text-[10px] text-violet-600 bg-violet-50 border border-violet-200 px-2 py-0.5 rounded">
                <Sparkles className="w-2.5 h-2.5" />Intelligence-Assisted
              </span>
            )}
          </div>
        </div>

        <div className="text-[11px] text-slate-600 leading-relaxed">{rule.description}</div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Trigger Count',     value: rule.triggerCount.toLocaleString(),        icon: TrendingUp },
            { label: 'Trigger Freq/mo',   value: rule.triggerFrequency,                     icon: Clock },
            { label: 'False Positive',    value: `${rule.falsePositiveRate}%`,              icon: AlertTriangle },
            { label: 'Risk Weightage',    value: `${rule.riskScoreWeightage}/10`,           icon: TrendingUp },
            { label: 'Impacted Customers',value: rule.impactedCustomers.toLocaleString(),   icon: Users },
            { label: 'Exposure Impact',   value: `Nu. ${rule.exposureImpact}M`,             icon: TrendingUp },
            { label: 'Lookback Period',   value: `${rule.lookbackPeriod}d`,                 icon: Clock },
            { label: 'Portfolio Coverage',value: `${rule.portfolioCoverage}%`,              icon: TrendingUp },
          ].map(item => (
            <div key={item.label} className="bg-slate-50 rounded-lg p-2.5">
              <div className="text-[9.5px] text-slate-400 uppercase tracking-wide">{item.label}</div>
              <div className="text-[13px] font-bold text-slate-800 mt-0.5">{item.value}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Execution</div>
          <div className="space-y-1.5">
            {[
              { label: 'Frequency',    value: rule.frequency },
              { label: 'Latency',      value: `${rule.executionLatency}ms` },
              { label: 'Version',      value: `v${rule.version}` },
              { label: 'Last Modified',value: new Date(rule.lastModified).toLocaleDateString() },
              { label: 'Modified By',  value: rule.lastModifiedBy },
              ...(rule.approvedBy ? [{ label: 'Approved By', value: rule.approvedBy }] : []),
            ].map(row => (
              <div key={row.label} className="flex justify-between text-[11px]">
                <span className="text-slate-500">{row.label}</span>
                <span className={`font-medium capitalize ${row.label === 'Approved By' ? 'text-emerald-700' : 'text-slate-700'}`}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Tags</div>
          <div className="flex flex-wrap gap-1.5">
            {rule.tags.map(t => (
              <span key={t} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-slate-100 flex gap-2">
        <button className="flex-1 px-3 py-2 text-[11px] font-medium text-indigo-700 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
          Edit Rule
        </button>
        <button className="px-3 py-2 text-[11px] font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1.5">
          <Copy className="w-3 h-3" />Clone
        </button>
      </div>
    </motion.div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function RulesLibrary() {
  const [search, setSearch]     = useState('')
  const [catFilter, setCat]     = useState<RuleCategory | ''>('')
  const [sevFilter, setSev]     = useState<RuleSeverity | ''>('')
  const [stFilter, setSt]       = useState<RuleStatus | ''>('')
  const [selected, setSelected] = useState<Rule | null>(null)
  const [page, setPage]         = useState(0)
  const PAGE_SIZE = 20

  const { data: rules, isLoading } = useRules({
    category: catFilter || undefined,
    severity: sevFilter || undefined,
    status:   stFilter  || undefined,
    search:   search    || undefined,
  })

  const paged      = rules?.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE) ?? []
  const totalPages = Math.ceil((rules?.length ?? 0) / PAGE_SIZE)
  const hasFilters = !!(catFilter || sevFilter || stFilter || search)

  return (
    <div className="h-full flex flex-col overflow-hidden bg-slate-50">

      {/* ── Workspace Header ─────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200 px-5 py-3.5 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-[14px] font-semibold text-slate-900">Rule Library</h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {rules?.length ?? 0} monitoring rules configured
              {catFilter ? ` · ${CAT_LABELS[catFilter]}` : ''}
            </p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
            <Download className="w-3 h-3" />Export
          </button>
        </div>

        {/* Filter row */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(0) }}
              placeholder="Search rules, keywords..."
              className="w-56 pl-8 pr-3 py-1.5 text-[12px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-colors"
            />
          </div>
          <select
            value={catFilter}
            onChange={e => { setCat(e.target.value as RuleCategory | ''); setPage(0) }}
            className="px-3 py-1.5 text-[12px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 text-slate-700 transition-colors"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{CAT_LABELS[c]}</option>)}
          </select>
          <select
            value={sevFilter}
            onChange={e => { setSev(e.target.value as RuleSeverity | ''); setPage(0) }}
            className="px-3 py-1.5 text-[12px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 text-slate-700 transition-colors"
          >
            <option value="">All Severities</option>
            {SEVERITIES.map(s => <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
          <select
            value={stFilter}
            onChange={e => { setSt(e.target.value as RuleStatus | ''); setPage(0) }}
            className="px-3 py-1.5 text-[12px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 text-slate-700 transition-colors"
          >
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
          {hasFilters && (
            <button
              onClick={() => { setCat(''); setSev(''); setSt(''); setSearch(''); setPage(0) }}
              className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
            >
              <X className="w-3 h-3" />Clear
            </button>
          )}
        </div>
      </div>

      {/* ── Table + Detail Drawer ──────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">
        <div className="flex-1 overflow-y-auto">

          {isLoading ? (
            <div className="p-5 space-y-2">
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className="h-14 skeleton rounded-lg" />
              ))}
            </div>
          ) : (
            <>
              {/* Sticky column header */}
              <div
                className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-2.5 grid gap-x-3 items-center"
                style={{ gridTemplateColumns: TABLE_COLS }}
              >
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Rule</span>
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Severity</span>
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Category</span>
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest text-right">Triggers</span>
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest text-right">Exposure</span>
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest text-right">Wt</span>
                <span />
              </div>

              {/* Rule rows */}
              <div className="divide-y divide-slate-100">
                {paged.map(rule => {
                  const isSelected = selected?.id === rule.id
                  return (
                    <div
                      key={rule.id}
                      onClick={() => setSelected(s => s?.id === rule.id ? null : rule)}
                      className={[
                        'grid gap-x-3 items-center px-5 py-3.5 cursor-pointer transition-colors duration-100',
                        isSelected ? 'bg-indigo-50/50' : 'hover:bg-white',
                      ].join(' ')}
                      style={{
                        gridTemplateColumns: TABLE_COLS,
                        borderLeft: isSelected ? '2px solid #4F46E5' : '2px solid transparent',
                      }}
                    >
                      {/* ① Rule Name — dominant column */}
                      <div className="min-w-0 pr-2">
                        <div className="text-[12px] font-semibold text-slate-800 leading-snug line-clamp-2">
                          {rule.name}
                        </div>
                        <div className="text-[9.5px] font-mono text-slate-400 mt-0.5 truncate leading-tight">
                          {rule.id}
                        </div>
                      </div>

                      {/* ② Severity */}
                      <div>
                        <span className={`inline-flex text-[9.5px] font-semibold px-2 py-0.5 rounded border capitalize leading-tight ${SEV_COLOR[rule.severity]}`}>
                          {rule.severity}
                        </span>
                      </div>

                      {/* ③ Status */}
                      <div>
                        <span className={`inline-flex items-center gap-1 text-[9.5px] font-medium px-2 py-0.5 rounded border leading-tight ${STATUS_COLOR[rule.status]}`}>
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${STATUS_DOT[rule.status]}`} />
                          {STATUS_LABEL[rule.status]}
                        </span>
                      </div>

                      {/* ④ Category */}
                      <span className="text-[11px] text-slate-500">{CAT_LABELS[rule.category]}</span>

                      {/* ⑤ Trigger Volume */}
                      <div className="text-right">
                        <div className="text-[12px] font-semibold text-slate-700 tabular-nums leading-tight">
                          {rule.triggerCount.toLocaleString()}
                        </div>
                        <div className="text-[9.5px] text-slate-400 tabular-nums mt-0.5 leading-tight">
                          {rule.triggerFrequency}/mo
                        </div>
                      </div>

                      {/* ⑥ Exposure Impact — replaces Portfolio % */}
                      <div className="text-right">
                        <div className="text-[11.5px] font-semibold text-slate-700 tabular-nums leading-tight">
                          Nu. {rule.exposureImpact}M
                        </div>
                        <div className="text-[9.5px] text-slate-400 mt-0.5 leading-tight">
                          {CAT_LABELS[rule.category]}
                        </div>
                      </div>

                      {/* ⑦ Risk Weightage */}
                      <div className="text-right">
                        <span className="text-[11px] text-slate-600 tabular-nums font-medium">
                          {rule.riskScoreWeightage}
                          <span className="text-[9.5px] text-slate-400 font-normal">/10</span>
                        </span>
                      </div>

                      {/* ⑧ Drill indicator */}
                      <div className="flex justify-center">
                        <ChevronRight className={`w-3.5 h-3.5 transition-colors ${isSelected ? 'text-indigo-400' : 'text-slate-300'}`} />
                      </div>
                    </div>
                  )
                })}

                {paged.length === 0 && (
                  <div className="py-16 text-center text-[12px] text-slate-400">
                    No rules match the current filter criteria.
                  </div>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-5 py-3 bg-white border-t border-slate-200">
                  <span className="text-[11px] text-slate-500">
                    Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, rules?.length ?? 0)} of {rules?.length ?? 0} rules
                  </span>
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i)}
                        className={`min-w-[26px] h-6 px-1.5 text-[11px] rounded transition-colors ${
                          i === page ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Rule Detail Drawer */}
        <AnimatePresence>
          {selected && <RuleDetailPanel rule={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>

    </div>
  )
}
