import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GitBranch, CheckCircle, XCircle, Clock, AlertTriangle,
  ChevronRight, MessageSquare, User, Calendar, TrendingUp,
  RotateCcw, Send,
} from 'lucide-react'
import { useApprovalEntries } from '../../hooks/useRulesData'
import type { ApprovalEntry } from '../../types'

const PIPELINE_STAGES = [
  { id:'draft',              label:'Draft',              color:'text-slate-500', bg:'bg-slate-100',  border:'border-slate-300' },
  { id:'review',             label:'Under Review',       color:'text-blue-600',  bg:'bg-blue-100',   border:'border-blue-300' },
  { id:'risk_approval',      label:'Risk Approval',      color:'text-amber-700', bg:'bg-amber-100',  border:'border-amber-300' },
  { id:'compliance_approval',label:'Compliance Approval',color:'text-violet-600',bg:'bg-violet-100', border:'border-violet-300' },
  { id:'activated',          label:'Activated',          color:'text-emerald-700',bg:'bg-emerald-100',border:'border-emerald-300' },
  { id:'rejected',           label:'Rejected',           color:'text-red-600',   bg:'bg-red-100',    border:'border-red-300' },
]

const STAGE_IDX: Record<string, number> = {
  draft:0, review:1, risk_approval:2, compliance_approval:3, activated:4, rejected:5,
}

const STATUS_STYLE: Record<string, string> = {
  pending:        'bg-amber-100 text-amber-700 border-amber-200',
  approved:       'bg-emerald-100 text-emerald-700 border-emerald-200',
  rejected:       'bg-red-100 text-red-700 border-red-200',
  needs_revision: 'bg-orange-100 text-orange-700 border-orange-200',
}

const SEV_COLOR: Record<string, string> = {
  critical:'bg-red-100 text-red-700 border-red-200',
  high:'bg-orange-100 text-orange-700 border-orange-200',
  medium:'bg-amber-100 text-amber-700',
  low:'bg-slate-100 text-slate-600',
}

function PipelineIndicator({ currentStage }: { currentStage: string }) {
  const activeIdx = STAGE_IDX[currentStage] ?? 0
  const visibleStages = PIPELINE_STAGES.filter(s => s.id !== 'rejected')
  return (
    <div className="flex items-center gap-0">
      {visibleStages.map((stage, i) => {
        const done    = i < activeIdx && activeIdx < 5
        const current = stage.id === currentStage
        const isRejected = currentStage === 'rejected'
        return (
          <div key={stage.id} className="flex items-center">
            <div className={[
              'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-all',
              current && !isRejected ? `${stage.bg} ${stage.color} ${stage.border}` :
              done && !isRejected    ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
              'bg-slate-50 text-slate-400 border-slate-200',
            ].join(' ')}>
              {done && !isRejected ? <CheckCircle className="w-2.5 h-2.5" /> : <span className="w-1.5 h-1.5 rounded-full bg-current inline-block" />}
              {stage.label}
            </div>
            {i < visibleStages.length - 1 && (
              <div className={`w-4 h-px ${done && !isRejected ? 'bg-emerald-300' : 'bg-slate-200'} mx-0.5`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function EntryCard({ entry, onSelect, selected }: { entry: ApprovalEntry; onSelect: () => void; selected: boolean }) {
  return (
    <motion.div
      whileHover={{ y:-1 }}
      onClick={onSelect}
      className={[
        'bg-white rounded-xl border shadow-sm p-4 cursor-pointer transition-all',
        selected ? 'border-indigo-300 shadow-md' : 'border-slate-200 hover:border-slate-300',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono text-slate-400">{entry.ruleId}</span>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${SEV_COLOR[entry.severity]}`}>
              {entry.severity}
            </span>
          </div>
          <div className="text-[13px] font-semibold text-slate-800">{entry.ruleName}</div>
        </div>
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_STYLE[entry.status]}`}>
            {entry.status.replace('_',' ')}
          </span>
          {entry.priority === 'urgent' && (
            <span className="text-[9px] font-bold text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-full uppercase tracking-wide">
              Urgent
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto pb-1 mb-3">
        <PipelineIndicator currentStage={entry.currentStage} />
      </div>

      <div className="flex items-center gap-4 text-[10px] text-slate-500">
        <span className="flex items-center gap-1"><User className="w-3 h-3" />{entry.requestedBy}</span>
        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(entry.submittedAt).toLocaleDateString()}</span>
        <span className="flex items-center gap-1 capitalize"><GitBranch className="w-3 h-3" />{entry.category}</span>
      </div>
    </motion.div>
  )
}

export default function RuleApprovalWorkflow() {
  const { data: entries, isLoading } = useApprovalEntries()
  const [selected, setSelected] = useState<ApprovalEntry | null>(null)
  const [comment, setComment]   = useState('')

  const pending  = entries?.filter(e => e.status === 'pending') ?? []
  const approved = entries?.filter(e => e.status === 'approved') ?? []
  const others   = entries?.filter(e => e.status !== 'pending' && e.status !== 'approved') ?? []

  return (
    <div className="h-full flex flex-col overflow-hidden bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-5 py-3.5 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[14px] font-bold text-slate-900">Rule Approval Workflow</h2>
            <p className="text-[11px] text-slate-400">Maker-checker governance for rule activation</p>
          </div>
          <div className="flex gap-2">
            {[
              { label:`${pending.length} Pending`, color:'bg-amber-100 text-amber-700 border-amber-200' },
              { label:`${approved.length} Approved`, color:'bg-emerald-100 text-emerald-700 border-emerald-200' },
              { label:`${others.length} Other`, color:'bg-slate-100 text-slate-600 border-slate-200' },
            ].map(item => (
              <span key={item.label} className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${item.color}`}>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Left: Entry List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {isLoading ? (
            Array.from({length:4}).map((_,i) => <div key={i} className="h-40 skeleton rounded-xl"/>)
          ) : (
            <>
              {pending.length > 0 && (
                <div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2 px-1">Awaiting Action</div>
                  <div className="space-y-3">
                    {pending.map(e => (
                      <EntryCard key={e.id} entry={e} selected={selected?.id === e.id} onSelect={() => setSelected(e)} />
                    ))}
                  </div>
                </div>
              )}
              {approved.length > 0 && (
                <div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2 px-1 mt-4">Approved</div>
                  <div className="space-y-3">
                    {approved.map(e => (
                      <EntryCard key={e.id} entry={e} selected={selected?.id === e.id} onSelect={() => setSelected(e)} />
                    ))}
                  </div>
                </div>
              )}
              {others.length > 0 && (
                <div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2 px-1 mt-4">Other</div>
                  <div className="space-y-3">
                    {others.map(e => (
                      <EntryCard key={e.id} entry={e} selected={selected?.id === e.id} onSelect={() => setSelected(e)} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right: Detail Panel */}
        <AnimatePresence>
          {selected && (
            <motion.aside
              initial={{ x:20, opacity:0 }}
              animate={{ x:0, opacity:1 }}
              exit={{ x:20, opacity:0 }}
              transition={{ duration:0.18 }}
              className="w-[340px] flex-shrink-0 bg-white border-l border-slate-200 flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <div className="text-[12px] font-semibold text-slate-800">Approval Detail</div>
                <button onClick={() => setSelected(null)} className="p-1 rounded hover:bg-slate-100 text-slate-400">
                  <XCircle className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{selected.ruleId}</div>
                  <div className="text-[14px] font-bold text-slate-900">{selected.ruleName}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SEV_COLOR[selected.severity]}`}>
                      {selected.severity}
                    </span>
                    <span className="text-[10px] text-slate-500 capitalize">{selected.category}</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="overflow-x-auto">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Workflow Stage</div>
                  <PipelineIndicator currentStage={selected.currentStage} />
                </div>

                {/* Details */}
                <div className="space-y-2">
                  {[
                    { label:'Requested By',    value: selected.requestedBy },
                    { label:'Submitted',       value: new Date(selected.submittedAt).toLocaleDateString() },
                    { label:'Updated',         value: selected.updatedAt ? new Date(selected.updatedAt).toLocaleDateString() : '—' },
                    { label:'Reviewer',        value: selected.reviewerName ?? 'Not Assigned' },
                    { label:'Priority',        value: selected.priority },
                    { label:'Estimated Impact',value: selected.estimatedImpact },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between text-[11px] py-1 border-b border-slate-50">
                      <span className="text-slate-500">{item.label}</span>
                      <span className="font-medium text-slate-800 text-right max-w-[160px]">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Comments */}
                <div>
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" />Comments
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg text-[11px] text-slate-600 leading-relaxed border border-slate-100">
                    {selected.comments}
                  </div>
                </div>

                {/* Add Comment */}
                {selected.status === 'pending' && (
                  <div>
                    <textarea
                      value={comment} onChange={e => setComment(e.target.value)}
                      placeholder="Add review comment..."
                      className="w-full px-3 py-2 text-[11px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 resize-none h-20 bg-white"
                    />
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              {selected.status === 'pending' && (
                <div className="px-4 py-3 border-t border-slate-100 space-y-2">
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700">
                      <CheckCircle className="w-3.5 h-3.5" />Approve
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600">
                      <XCircle className="w-3.5 h-3.5" />Reject
                    </button>
                  </div>
                  <button className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200">
                    <RotateCcw className="w-3 h-3" />Request Revision
                  </button>
                </div>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
