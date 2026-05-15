import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, TrendingUp, AlertTriangle, GitMerge, Eye,
  Plus, Edit3, Layers, ChevronRight, ArrowUp, Users,
  BarChart3, X, CheckCircle,
} from 'lucide-react'
import { useAIRecommendations } from '../../hooks/useRulesData'
import type { AIRecommendation } from '../../types'

const TYPE_META: Record<AIRecommendation['type'], {
  icon: React.ElementType; color: string; bg: string; border: string; label: string
}> = {
  new_rule:              { icon:Plus,        color:'text-emerald-600', bg:'bg-emerald-50',  border:'border-emerald-200', label:'New Rule Suggested' },
  threshold_adjustment:  { icon:Edit3,       color:'text-amber-600',  bg:'bg-amber-50',    border:'border-amber-200',   label:'Threshold Adjustment' },
  overlap_detection:     { icon:Layers,      color:'text-blue-600',   bg:'bg-blue-50',     border:'border-blue-200',    label:'Rule Overlap Detected' },
  false_positive_warning:{ icon:AlertTriangle,color:'text-red-500',   bg:'bg-red-50',      border:'border-red-200',     label:'High False Positive Warning' },
  coverage_gap:          { icon:Eye,         color:'text-violet-600', bg:'bg-violet-50',   border:'border-violet-200',  label:'Coverage Gap Identified' },
  severity_adjustment:   { icon:ArrowUp,     color:'text-orange-600', bg:'bg-orange-50',   border:'border-orange-200',  label:'Severity Adjustment' },
}

const SEV_COLOR: Record<string, string> = {
  critical:'bg-red-100 text-red-700 border-red-200',
  high:'bg-orange-100 text-orange-700 border-orange-200',
  medium:'bg-amber-100 text-amber-700 border-amber-200',
  low:'bg-slate-100 text-slate-600 border-slate-200',
}

const PRIORITY_COLOR: Record<string, string> = {
  high:   'bg-red-50 text-red-700 border-red-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low:    'bg-slate-50 text-slate-600 border-slate-200',
}

function ConfidenceBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width:`${value}%`, backgroundColor:color }} />
      </div>
      <span className="text-[11px] font-semibold text-slate-700 w-8 text-right">{value}%</span>
    </div>
  )
}

function RecommendationCard({ rec, onSelect, selected }: {
  rec: AIRecommendation; onSelect: () => void; selected: boolean
}) {
  const meta = TYPE_META[rec.type]
  return (
    <motion.div
      whileHover={{ y:-1 }}
      onClick={onSelect}
      className={[
        'bg-white rounded-xl border-2 shadow-sm p-4 cursor-pointer transition-all',
        selected ? 'border-indigo-400 shadow-md' : `border-slate-200 hover:${meta.border}`,
      ].join(' ')}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-8 h-8 rounded-lg ${meta.bg} border ${meta.border} flex items-center justify-center flex-shrink-0`}>
          <meta.icon className={`w-3.5 h-3.5 ${meta.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wide ${meta.bg} ${meta.color} ${meta.border}`}>
              {meta.label}
            </span>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${PRIORITY_COLOR[rec.priority]}`}>
              {rec.priority} priority
            </span>
          </div>
          <div className="text-[12px] font-semibold text-slate-900 leading-tight">{rec.title}</div>
        </div>
      </div>

      <p className="text-[11px] text-slate-600 mb-3 leading-relaxed line-clamp-2">{rec.description}</p>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] text-slate-500">Confidence</span>
        <div className="flex-1">
          <ConfidenceBar value={rec.confidence} color={
            rec.confidence >= 85 ? '#10B981' : rec.confidence >= 70 ? '#F59E0B' : '#94A3B8'
          } />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-[10px] text-slate-500">
          <span className="capitalize">{rec.category}</span>
          <span className={`px-1.5 py-0.5 rounded border text-[9px] font-semibold ${SEV_COLOR[rec.severity]}`}>{rec.severity}</span>
        </div>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
      </div>
    </motion.div>
  )
}

export default function AIRuleRecommendations() {
  const { data: recs, isLoading } = useAIRecommendations()
  const [selected, setSelected] = useState<AIRecommendation | null>(null)
  const [typeFilter, setTypeFilter] = useState<AIRecommendation['type'] | ''>('')
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  const visible = recs?.filter(r =>
    !dismissed.has(r.id) &&
    (!typeFilter || r.type === typeFilter)
  ) ?? []

  const high    = visible.filter(r => r.priority === 'high')
  const medium  = visible.filter(r => r.priority === 'medium')

  return (
    <div className="h-full flex flex-col overflow-hidden bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-5 py-3.5 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-violet-600" />
            </div>
            <div>
              <h2 className="text-[14px] font-bold text-slate-900">AI Rule Recommendations</h2>
              <p className="text-[11px] text-slate-400">{visible.length} actionable intelligence items</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value as any)}
              className="px-3 py-1.5 text-[12px] border border-slate-200 rounded-lg focus:outline-none bg-white text-slate-700">
              <option value="">All Types</option>
              {Object.entries(TYPE_META).map(([k,v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Rec List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {isLoading ? (
            Array.from({length:4}).map((_,i) => <div key={i} className="h-44 skeleton rounded-xl" />)
          ) : (
            <>
              {high.length > 0 && (
                <div>
                  <div className="text-[10px] font-semibold text-red-500 uppercase tracking-wide mb-2 px-1">
                    High Priority ({high.length})
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {high.map(rec => (
                      <RecommendationCard
                        key={rec.id} rec={rec}
                        selected={selected?.id === rec.id}
                        onSelect={() => setSelected(s => s?.id === rec.id ? null : rec)}
                      />
                    ))}
                  </div>
                </div>
              )}
              {medium.length > 0 && (
                <div>
                  <div className="text-[10px] font-semibold text-amber-600 uppercase tracking-wide mb-2 px-1 mt-2">
                    Medium Priority ({medium.length})
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {medium.map(rec => (
                      <RecommendationCard
                        key={rec.id} rec={rec}
                        selected={selected?.id === rec.id}
                        onSelect={() => setSelected(s => s?.id === rec.id ? null : rec)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Detail Panel */}
        <AnimatePresence>
          {selected && (
            <motion.aside
              initial={{ x:20, opacity:0 }}
              animate={{ x:0, opacity:1 }}
              exit={{ x:20, opacity:0 }}
              transition={{ duration:0.18 }}
              className="w-[360px] flex-shrink-0 bg-white border-l border-slate-200 flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <div className="text-[12px] font-semibold text-slate-800">Recommendation Detail</div>
                <button onClick={() => setSelected(null)} className="p-1 rounded hover:bg-slate-100 text-slate-400">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {(() => {
                  const meta = TYPE_META[selected.type]
                  return (
                    <>
                      <div>
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${meta.bg} ${meta.color} ${meta.border} border text-[10px] font-semibold mb-2`}>
                          <meta.icon className="w-3 h-3" />{meta.label}
                        </div>
                        <div className="text-[14px] font-bold text-slate-900 leading-tight">{selected.title}</div>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed">{selected.description}</p>

                      {/* Confidence */}
                      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-2">AI Confidence</div>
                        <ConfidenceBar value={selected.confidence} color="#6366F1" />
                        <div className="text-[10px] text-slate-500 mt-2">
                          {selected.confidence >= 85 ? 'High confidence — recommended to act' :
                           selected.confidence >= 70 ? 'Moderate confidence — validate with data' :
                           'Low confidence — further analysis needed'}
                        </div>
                      </div>

                      {/* Impact */}
                      <div>
                        <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Portfolio Impact</div>
                        <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                          <div className="text-[12px] font-semibold text-indigo-800">{selected.portfolioImpact}</div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <div className="bg-slate-50 rounded-lg p-2.5">
                            <div className="text-[9.5px] text-slate-400">Est. Alerts/Mo</div>
                            <div className="text-[14px] font-bold text-slate-800">{selected.estimatedAlerts > 0 ? `+${selected.estimatedAlerts}` : selected.estimatedAlerts}</div>
                          </div>
                          <div className="bg-slate-50 rounded-lg p-2.5">
                            <div className="text-[9.5px] text-slate-400">Exposure (BTN M)</div>
                            <div className="text-[14px] font-bold text-slate-800">{selected.estimatedExposure > 0 ? selected.estimatedExposure : '—'}</div>
                          </div>
                        </div>
                      </div>

                      {/* Reasoning */}
                      <div>
                        <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">AI Reasoning</div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{selected.reasoning}</p>
                      </div>

                      {/* Suggested Action */}
                      <div>
                        <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Suggested Action</div>
                        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                          <p className="text-[11px] text-emerald-800 leading-relaxed">{selected.suggestedAction}</p>
                        </div>
                      </div>

                      {selected.affectedRules && selected.affectedRules.length > 0 && (
                        <div>
                          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Affected Rules</div>
                          <div className="flex flex-wrap gap-1.5">
                            {selected.affectedRules.map(r => (
                              <span key={r} className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">{r}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )
                })()}
              </div>

              <div className="px-4 py-3 border-t border-slate-100 space-y-2">
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 text-[11px] font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                  <CheckCircle className="w-3.5 h-3.5" />Apply Recommendation
                </button>
                <button
                  onClick={() => { setDismissed(d => new Set([...d, selected.id])); setSelected(null) }}
                  className="w-full px-3 py-2 text-[11px] font-medium text-slate-500 bg-slate-50 rounded-lg hover:bg-slate-100">
                  Dismiss
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
