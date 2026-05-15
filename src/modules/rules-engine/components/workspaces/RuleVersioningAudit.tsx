import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Clock, GitCommit, ArrowLeft, ArrowRight, User,
  Tag, Plus, Minus, Edit3, CheckCircle, Archive,
  Copy, ChevronDown, Filter,
} from 'lucide-react'
import { useVersionHistory, useRules } from '../../hooks/useRulesData'
import type { RuleVersion } from '../../types'

const CHANGE_META: Record<RuleVersion['changeType'], { icon: React.ElementType; color: string; bg: string; label: string }> = {
  created:          { icon: Plus,        color:'text-emerald-600', bg:'bg-emerald-50',  label:'Created' },
  threshold_change: { icon: Edit3,       color:'text-amber-600',  bg:'bg-amber-50',    label:'Threshold Change' },
  condition_added:  { icon: Plus,        color:'text-blue-600',   bg:'bg-blue-50',     label:'Condition Added' },
  condition_removed:{ icon: Minus,       color:'text-red-500',    bg:'bg-red-50',      label:'Condition Removed' },
  status_change:    { icon: Tag,         color:'text-violet-600', bg:'bg-violet-50',   label:'Status Change' },
  approved:         { icon: CheckCircle, color:'text-emerald-600',bg:'bg-emerald-50',  label:'Approved' },
  deactivated:      { icon: Archive,     color:'text-slate-500',  bg:'bg-slate-100',   label:'Deactivated' },
  cloned:           { icon: Copy,        color:'text-indigo-600', bg:'bg-indigo-50',   label:'Cloned' },
}

const FULL_AUDIT = [
  { id:'AU-001', ruleId:'R-RTL-001', ruleName:'Salary Absence 3+ Months', version:3, changedBy:'Karma Wangchuk', changedAt:'2026-02-14T09:22:00', changeType:'threshold_change' as const, changeSummary:'Lookback period extended from 60 to 90 days to reduce false positives', previousValue:'60 days', newValue:'90 days' },
  { id:'AU-002', ruleId:'R-RTL-001', ruleName:'Salary Absence 3+ Months', version:2, changedBy:'Pema Dorji',     changedAt:'2025-10-08T14:11:00', changeType:'condition_added'  as const, changeSummary:'Added secondary condition: account inflow reduction > 40%', previousValue:'N/A', newValue:'Inflow reduction > 40%' },
  { id:'AU-003', ruleId:'R-RTL-001', ruleName:'Salary Absence 3+ Months', version:1, changedBy:'Sonam Tenzin',  changedAt:'2025-03-10T10:00:00', changeType:'created'          as const, changeSummary:'Initial rule creation — based on historical NPL correlation analysis' },
  { id:'AU-004', ruleId:'R-SME-001', ruleName:'Turnover Decline >40%',    version:4, changedBy:'Dechen Wangmo', changedAt:'2026-02-08T11:30:00', changeType:'threshold_change' as const, changeSummary:'Threshold reduced from 50% to 40% — improved NPA prediction', previousValue:'50%', newValue:'40%' },
  { id:'AU-005', ruleId:'R-SME-001', ruleName:'Turnover Decline >40%',    version:3, changedBy:'Rinzin Dorji',  changedAt:'2025-11-14T09:45:00', changeType:'approved'         as const, changeSummary:'Approved by Risk Committee after Q3 2025 review' },
  { id:'AU-006', ruleId:'R-COR-001', ruleName:'Covenant Breach Detection',version:3, changedBy:'Ugyen Namgay',  changedAt:'2026-03-14T16:20:00', changeType:'condition_added'  as const, changeSummary:'Added DSCR < 1.2 and ICR < 1.5 financial ratio covenants' },
  { id:'AU-007', ruleId:'R-FRD-002', ruleName:'Rapid Balance Depletion',  version:2, changedBy:'Karma Wangchuk',changedAt:'2026-04-06T13:15:00', changeType:'threshold_change' as const, changeSummary:'Alert window reduced from 72h to 48h for faster detection', previousValue:'72 hours', newValue:'48 hours' },
  { id:'AU-008', ruleId:'R-MAC-004', ruleName:'Policy Rate Impact',        version:2, changedBy:'Tshering Pelden',changedAt:'2026-04-02T10:30:00',changeType:'condition_added'  as const, changeSummary:'Added sector-specific impact multiplier for construction and tourism' },
  { id:'AU-009', ruleId:'R-CIB-002', ruleName:'Bureau Classification Worsening', version:3, changedBy:'Pema Dorji', changedAt:'2026-03-08T09:00:00', changeType:'threshold_change' as const, changeSummary:'Alert threshold changed from Watchlist to Sub-Standard classification', previousValue:'Watchlist trigger', newValue:'Sub-Standard trigger' },
  { id:'AU-010', ruleId:'R-RTL-025', ruleName:'Unsecured to Secured Cross-Default', version:4, changedBy:'Karma Wangchuk', changedAt:'2026-04-28T11:00:00', changeType:'condition_added' as const, changeSummary:'Added 90-day correlation window for cross-default pattern detection' },
  { id:'AU-011', ruleId:'R-SME-022', ruleName:'Construction Project Delay', version:3, changedBy:'Rinzin Dorji', changedAt:'2026-04-01T14:30:00', changeType:'approved' as const, changeSummary:'Approved by Risk & Compliance committee — activated for live monitoring' },
  { id:'AU-012', ruleId:'R-FRD-003', ruleName:'Fund Diversion Pattern',    version:2, changedBy:'Ugyen Namgay',  changedAt:'2026-02-28T08:45:00', changeType:'threshold_change' as const, changeSummary:'Post-disbursement monitoring window extended from 14 to 30 days', previousValue:'14 days', newValue:'30 days' },
]

export default function RuleVersioningAudit() {
  const { data: allRules } = useRules()
  const [selectedRuleId, setSelectedRuleId] = useState<string>('')
  const [filterType, setFilterType] = useState<RuleVersion['changeType'] | ''>('')

  const versions = FULL_AUDIT.filter(v =>
    (!selectedRuleId || v.ruleId === selectedRuleId) &&
    (!filterType || v.changeType === filterType)
  )

  const changeTypes = Array.from(new Set(FULL_AUDIT.map(v => v.changeType)))

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="p-5 max-w-[1100px] space-y-5">

        <div>
          <h2 className="text-[14px] font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-500" />Versioning & Audit
          </h2>
          <p className="text-[11px] text-slate-400 mt-0.5">Complete change history, version comparison, and user activity audit</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
          <Filter className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <select value={selectedRuleId} onChange={e => setSelectedRuleId(e.target.value)}
            className="flex-1 max-w-xs px-3 py-1.5 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
            <option value="">All Rules</option>
            {allRules?.map(r => <option key={r.id} value={r.id}>{r.id} — {r.name}</option>)}
          </select>
          <select value={filterType} onChange={e => setFilterType(e.target.value as any)}
            className="px-3 py-1.5 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
            <option value="">All Change Types</option>
            {changeTypes.map(t => <option key={t} value={t}>{CHANGE_META[t].label}</option>)}
          </select>
          <span className="ml-auto text-[11px] text-slate-400">{versions.length} records</span>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {versions.map((v, i) => {
            const meta = CHANGE_META[v.changeType]
            const Icon = meta.icon
            return (
              <motion.div
                key={v.id}
                initial={{ opacity:0, x:-8 }}
                animate={{ opacity:1, x:0 }}
                transition={{ delay: i * 0.04 }}
                className="flex gap-4"
              >
                {/* Timeline line */}
                <div className="flex flex-col items-center w-8 flex-shrink-0 pt-3">
                  <div className={`w-7 h-7 rounded-full ${meta.bg} border-2 border-white shadow flex items-center justify-center flex-shrink-0 z-10`}>
                    <Icon className={`w-3 h-3 ${meta.color}`} />
                  </div>
                  {i < versions.length - 1 && <div className="w-px flex-1 bg-slate-200 mt-1 mb-0 min-h-[20px]" />}
                </div>

                {/* Card */}
                <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-4 mb-3 hover:border-slate-300 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-slate-400">{v.ruleId}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${meta.bg} ${meta.color}`}>
                          {meta.label}
                        </span>
                        <span className="text-[10px] text-slate-400">v{v.version}</span>
                      </div>
                      <div className="text-[12px] font-semibold text-slate-800">{v.ruleName}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-[11px] font-medium text-slate-600 flex items-center gap-1 justify-end">
                        <User className="w-3 h-3 text-slate-400" />{v.changedBy}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {new Date(v.changedAt).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 leading-relaxed">{v.changeSummary}</p>

                  {(v.previousValue || v.newValue) && (
                    <div className="mt-2 flex items-center gap-2">
                      {v.previousValue && (
                        <span className="flex items-center gap-1.5 px-2 py-1 bg-red-50 border border-red-200 rounded text-[10px] text-red-600">
                          <Minus className="w-2.5 h-2.5" />{v.previousValue}
                        </span>
                      )}
                      {v.previousValue && v.newValue && <ArrowRight className="w-3 h-3 text-slate-400 flex-shrink-0" />}
                      {v.newValue && (
                        <span className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 border border-emerald-200 rounded text-[10px] text-emerald-700">
                          <Plus className="w-2.5 h-2.5" />{v.newValue}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}

          {versions.length === 0 && (
            <div className="text-center py-16 text-[12px] text-slate-400">
              No version records found for the selected filter.
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
