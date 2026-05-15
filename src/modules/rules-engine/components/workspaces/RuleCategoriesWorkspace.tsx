import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import {
  Users, Briefcase, Building2, FileText, Globe, MessageSquare,
  ShieldAlert, RotateCcw, TrendingUp, TrendingDown, AlertTriangle,
  ChevronRight, Zap,
} from 'lucide-react'
import { useCategoryStats, useRules } from '../../hooks/useRulesData'
import type { RuleCategory } from '../../types'

const CAT_META: Record<RuleCategory, {
  label: string; icon: React.ElementType; color: string; bg: string; border: string
  description: string; examples: string[]
}> = {
  retail:    { label:'Retail',    icon:Users,       color:'text-indigo-600', bg:'bg-indigo-50',  border:'border-indigo-200', description:'Individual borrower monitoring — salary, EMI, account behavior', examples:['Salary Absence','EMI Bounce','DPD > 30 Days','Salary Reduction > 30%'] },
  sme:       { label:'SME',       icon:Briefcase,   color:'text-amber-600',  bg:'bg-amber-50',   border:'border-amber-200',  description:'Small & medium enterprise cashflow and trade stress detection', examples:['Turnover Decline','Cheque Bounce','Working Capital','OD Drawdown'] },
  corporate: { label:'Corporate', icon:Building2,   color:'text-blue-600',   bg:'bg-blue-50',    border:'border-blue-200',   description:'Large corporate covenant, ratio and exposure monitoring', examples:['Covenant Breach','DSCR < 1.0','ICR < 1.5','FCF Negative'] },
  cib:       { label:'CIB',       icon:FileText,    color:'text-violet-600', bg:'bg-violet-50',  border:'border-violet-200', description:'Credit information bureau signals across all lending institutions', examples:['Bureau Worsening','Score Drop','External NPA','Wilful Defaulter'] },
  macro:     { label:'Macro',     icon:Globe,       color:'text-emerald-600',bg:'bg-emerald-50', border:'border-emerald-200',description:'Sector and macroeconomic stress signals from external feeds', examples:['Tourism Slowdown','Construction Stress','Inflation Threshold','Policy Rate'] },
  sentiment: { label:'Sentiment', icon:MessageSquare,color:'text-pink-600',  bg:'bg-pink-50',    border:'border-pink-200',   description:'News, legal and media monitoring for borrower reputation risk', examples:['Adverse Media','Legal Dispute','Regulatory Action','Management Controversy'] },
  fraud:     { label:'Fraud',     icon:ShieldAlert, color:'text-red-600',    bg:'bg-red-50',     border:'border-red-200',    description:'Transaction pattern analysis for fraud and fund diversion detection', examples:['Suspicious Withdrawal','Fund Diversion','Circular Flow','Structuring Pattern'] },
  recovery:  { label:'Recovery',  icon:RotateCcw,   color:'text-orange-600', bg:'bg-orange-50',  border:'border-orange-200', description:'CAP, restructuring and NPA recovery supervision and compliance', examples:['CAP Breach','OTS Non-Payment','Post-Restructuring Default','Observation Period'] },
}

const CATEGORIES: RuleCategory[] = ['retail','sme','corporate','cib','macro','sentiment','fraud','recovery']

export default function RuleCategoriesWorkspace() {
  const { data: catStats, isLoading } = useCategoryStats()
  const [selected, setSelected] = useState<RuleCategory | null>(null)
  const { data: rules } = useRules({ category: selected ?? undefined })

  const selectedStat = catStats?.find(c => c.category === selected)
  const meta = selected ? CAT_META[selected] : null

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="p-5 max-w-[1300px] space-y-5">

        <div>
          <h2 className="text-[14px] font-bold text-slate-900">Rule Categories</h2>
          <p className="text-[11px] text-slate-400 mt-0.5">Portfolio monitoring coverage across 8 rule domains</p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-4 gap-3">
          {isLoading
            ? Array.from({length:8}).map((_,i)=><div key={i} className="h-36 skeleton rounded-xl"/>)
            : CATEGORIES.map(cat => {
                const stat = catStats?.find(c=>c.category===cat)
                const m = CAT_META[cat]
                const active = selected === cat
                return (
                  <motion.button
                    key={cat}
                    whileHover={{ y:-1 }}
                    onClick={() => setSelected(s => s===cat ? null : cat)}
                    className={[
                      'text-left p-4 rounded-xl border-2 transition-all shadow-sm',
                      active
                        ? `bg-white ${m.border} shadow-md`
                        : 'bg-white border-slate-200 hover:border-slate-300',
                    ].join(' ')}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-9 h-9 rounded-lg ${m.bg} flex items-center justify-center`}>
                        <m.icon className={`w-4.5 h-4.5 ${m.color}`} />
                      </div>
                      {active && <div className={`w-2 h-2 rounded-full ${m.bg.replace('bg-','bg-').replace('50','500')}`} />}
                    </div>
                    <div className="text-[13px] font-bold text-slate-900 mb-0.5">{m.label}</div>
                    <div className="text-[10px] text-slate-500 mb-3 line-clamp-2 leading-snug">{m.description}</div>
                    {stat && (
                      <div className="grid grid-cols-3 gap-1">
                        <div className="text-center">
                          <div className="text-[14px] font-bold text-slate-800">{stat.active}</div>
                          <div className="text-[9px] text-slate-400">Active</div>
                        </div>
                        <div className="text-center">
                          <div className={`text-[14px] font-bold ${stat.pending > 0 ? 'text-amber-600' : 'text-slate-400'}`}>{stat.pending}</div>
                          <div className="text-[9px] text-slate-400">Pending</div>
                        </div>
                        <div className="text-center">
                          <div className="text-[14px] font-bold text-slate-700">{stat.total}</div>
                          <div className="text-[9px] text-slate-400">Total</div>
                        </div>
                      </div>
                    )}
                  </motion.button>
                )
              })
          }
        </div>

        {/* Category Detail */}
        <AnimatePresence>
          {selected && selectedStat && meta && (
            <motion.div
              initial={{ opacity:0, y:8 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-4 }}
              className="grid grid-cols-12 gap-4"
            >
              {/* Stats Card */}
              <div className="col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl ${meta.bg} flex items-center justify-center`}>
                    <meta.icon className={`w-5 h-5 ${meta.color}`} />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-slate-900">{meta.label} Rules</div>
                    <div className="text-[11px] text-slate-400">{selectedStat.total} rules configured</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label:'Active',        value:selectedStat.active,                        color:'text-emerald-700' },
                    { label:'Inactive',      value:selectedStat.inactive,                      color:'text-slate-500' },
                    { label:'Pending',       value:selectedStat.pending,                       color:'text-amber-700' },
                    { label:'Total Triggers',value:selectedStat.triggerCount.toLocaleString(), color:'text-blue-700' },
                    { label:'False Pos. Rate',value:`${selectedStat.falsePositiveRate}%`,      color:'text-red-600' },
                    { label:'Coverage',      value:`${selectedStat.coveragePct}%`,             color:'text-indigo-700' },
                  ].map(item => (
                    <div key={item.label} className="bg-slate-50 rounded-lg p-2.5">
                      <div className="text-[9.5px] text-slate-400 uppercase tracking-wide">{item.label}</div>
                      <div className={`text-[15px] font-bold mt-0.5 ${item.color}`}>{item.value}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-2">Coverage</div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${meta.bg.replace('50','400')}`}
                      style={{ width:`${selectedStat.coveragePct}%` }} />
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">{selectedStat.coveragePct}% portfolio coverage</div>
                </div>

                <div className="mt-4">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-2">Top Rule</div>
                  <div className="text-[12px] font-semibold text-slate-800">{selectedStat.topRule}</div>
                </div>
              </div>

              {/* Examples + Rules */}
              <div className="col-span-8 space-y-4">
                {/* Example monitoring patterns */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                  <div className="text-[12px] font-semibold text-slate-800 mb-3">Monitoring Patterns</div>
                  <div className="grid grid-cols-2 gap-2">
                    {meta.examples.map(ex => (
                      <div key={ex} className={`flex items-center gap-2 p-2.5 rounded-lg ${meta.bg} border ${meta.border}`}>
                        <Zap className={`w-3 h-3 ${meta.color} flex-shrink-0`} />
                        <span className="text-[11px] font-medium text-slate-700">{ex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rules Table Preview */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                  <div className="text-[12px] font-semibold text-slate-800 mb-3">
                    {meta.label} Rules ({rules?.length ?? '—'})
                  </div>
                  <div className="space-y-1">
                    {rules?.slice(0,8).map(rule => (
                      <div key={rule.id} className="flex items-center gap-3 px-3 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                        <span className="text-[10px] font-mono text-slate-400 w-20 flex-shrink-0">{rule.id}</span>
                        <span className="text-[12px] font-medium text-slate-700 flex-1 truncate">{rule.name}</span>
                        <span className={`text-[10px] font-semibold ${
                          rule.severity==='critical' ? 'text-red-600' :
                          rule.severity==='high' ? 'text-orange-600' : 'text-amber-600'
                        }`}>{rule.severity}</span>
                        <span className="text-[11px] text-slate-500">{rule.triggerCount} triggers</span>
                      </div>
                    ))}
                    {(rules?.length ?? 0) > 8 && (
                      <div className="text-center py-2 text-[11px] text-slate-400">
                        + {(rules?.length ?? 0) - 8} more rules
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overview Bar */}
        {!selected && catStats && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="text-[12px] font-semibold text-slate-800 mb-4">Trigger Count by Category</div>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={catStats.map(s=>({...s, label:CAT_META[s.category].label}))} margin={{top:4,right:4,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                <Bar dataKey="triggerCount" name="Triggers" fill="#6366F1" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  )
}
