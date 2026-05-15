import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Wand2, Plus, X, ChevronDown, Sparkles, AlertTriangle,
  TrendingUp, Users, Zap, GripVertical, ArrowRight,
  Database, Filter, Bell, CheckCircle,
} from 'lucide-react'

interface Condition {
  id: string
  dataSource: string
  field: string
  operator: string
  value: string
  unit: string
  gate: 'AND' | 'OR'
}

interface ActionBlock {
  id: string
  type: string
  severity: string
  message: string
}

const DATA_SOURCES = ['transactions', 'loan_account', 'cib_feed', 'macro_feed', 'salary_feed', 'sentiment_feed']
const FIELDS_BY_SOURCE: Record<string, string[]> = {
  transactions: ['debit_amount','credit_amount','balance','transaction_count','transfer_out'],
  loan_account: ['dpd_days','emi_amount','outstanding','overdue_amount','utilization_pct'],
  cib_feed:     ['credit_score','classification','overdue_count','inquiry_count','total_exposure'],
  macro_feed:   ['sector_index','gdp_growth','inflation_rate','policy_rate','employment_rate'],
  salary_feed:  ['salary_amount','credit_date','employer_code','absence_months','reduction_pct'],
  sentiment_feed:['sentiment_score','news_count','legal_flag','adverse_media_count','risk_label'],
}
const OPERATORS = ['>','<','>=','<=','==','!=','increased_by','decreased_by','absent_for','contains']
const ACTION_TYPES = ['generate_alert','escalate_case','add_watchlist','assign_risk_score','notify_team','trigger_review']
const SEVERITIES   = ['critical','high','medium','low']

const SEV_COLOR: Record<string, string> = {
  critical: 'bg-red-100 text-red-700 border-red-300',
  high:     'bg-orange-100 text-orange-700 border-orange-200',
  medium:   'bg-amber-100 text-amber-700 border-amber-200',
  low:      'bg-slate-100 text-slate-600 border-slate-200',
}

const TEMPLATES = [
  { label:'Salary Absence',    cat:'Retail',    desc:'No salary credit for N months', sev:'critical' },
  { label:'EMI Bounce',        cat:'Retail',    desc:'EMI bounce N+ consecutive',      sev:'critical' },
  { label:'DPD Threshold',     cat:'Any',       desc:'Days past due exceeds threshold', sev:'high' },
  { label:'Turnover Decline',  cat:'SME',       desc:'Monthly turnover falls by X%',   sev:'critical' },
  { label:'CIB Score Drop',    cat:'CIB',       desc:'Credit score drops by N points', sev:'critical' },
  { label:'Covenant Breach',   cat:'Corporate', desc:'Financial covenant violated',    sev:'critical' },
  { label:'Macro Sector Alert',cat:'Macro',     desc:'Sector stress index threshold',  sev:'high' },
  { label:'Fraud Transfer',    cat:'Fraud',     desc:'Unusual transfer spike pattern', sev:'critical' },
]

let cid = 10
let aid = 10

function mkCond(): Condition {
  return { id:`c${cid++}`, dataSource:'transactions', field:'balance', operator:'<', value:'', unit:'BTN', gate:'AND' }
}
function mkAction(): ActionBlock {
  return { id:`a${aid++}`, type:'generate_alert', severity:'high', message:'' }
}

function ConditionBlock({ cond, onChange, onRemove, showGate }: {
  cond: Condition
  onChange: (c: Condition) => void
  onRemove: () => void
  showGate: boolean
}) {
  const fields = FIELDS_BY_SOURCE[cond.dataSource] ?? []
  return (
    <div className="relative">
      {showGate && (
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 h-px bg-slate-200" />
          <button
            onClick={() => onChange({ ...cond, gate: cond.gate === 'AND' ? 'OR' : 'AND' })}
            className={`text-[10px] font-bold px-3 py-0.5 rounded-full border transition-colors ${
              cond.gate === 'AND' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            {cond.gate}
          </button>
          <div className="flex-1 h-px bg-slate-200" />
        </div>
      )}
      <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:border-indigo-300 transition-colors group">
        <div className="flex items-center gap-1.5 mb-2.5">
          <GripVertical className="w-3 h-3 text-slate-300 cursor-grab" />
          <Database className="w-3 h-3 text-indigo-400" />
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Condition</span>
          <button onClick={onRemove} className="ml-auto opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-red-50 text-red-400">
            <X className="w-3 h-3" />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          <select value={cond.dataSource} onChange={e => onChange({ ...cond, dataSource: e.target.value, field: '' })}
            className="col-span-1 px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-indigo-400 text-slate-700">
            {DATA_SOURCES.map(s => <option key={s} value={s}>{s.replace('_',' ')}</option>)}
          </select>
          <select value={cond.field} onChange={e => onChange({ ...cond, field: e.target.value })}
            className="col-span-1 px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-indigo-400 text-slate-700">
            <option value="">Select field</option>
            {fields.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
          <select value={cond.operator} onChange={e => onChange({ ...cond, operator: e.target.value })}
            className="col-span-1 px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-indigo-400 text-slate-700">
            {OPERATORS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <div className="flex gap-1">
            <input value={cond.value} onChange={e => onChange({ ...cond, value: e.target.value })}
              placeholder="Value"
              className="flex-1 min-w-0 px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400" />
            <input value={cond.unit} onChange={e => onChange({ ...cond, unit: e.target.value })}
              placeholder="Unit"
              className="w-14 px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 text-slate-500" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ActionBlock_({ action, onChange, onRemove }: {
  action: ActionBlock; onChange: (a: ActionBlock) => void; onRemove: () => void
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:border-emerald-300 transition-colors group">
      <div className="flex items-center gap-1.5 mb-2.5">
        <Zap className="w-3 h-3 text-emerald-500" />
        <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Action</span>
        <button onClick={onRemove} className="ml-auto opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-red-50 text-red-400">
          <X className="w-3 h-3" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <select value={action.type} onChange={e => onChange({ ...action, type: e.target.value })}
          className="px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-emerald-400 text-slate-700">
          {ACTION_TYPES.map(t => <option key={t} value={t}>{t.replace(/_/g,' ')}</option>)}
        </select>
        <select value={action.severity} onChange={e => onChange({ ...action, severity: e.target.value })}
          className="px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-emerald-400 text-slate-700">
          {SEVERITIES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input value={action.message} onChange={e => onChange({ ...action, message: e.target.value })}
          placeholder="Custom message (optional)"
          className="px-2 py-1.5 text-[11px] border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-400" />
      </div>
    </div>
  )
}

export default function RuleBuilderStudio() {
  const [name, setName]         = useState('')
  const [category, setCategory] = useState('retail')
  const [severity, setSeverity] = useState('high')
  const [frequency, setFrequency] = useState('real-time')
  const [lookback, setLookback] = useState('90')
  const [coverage, setCoverage] = useState('50')
  const [conditions, setConditions] = useState<Condition[]>([mkCond()])
  const [actions, setActions]       = useState<ActionBlock[]>([mkAction()])
  const [activeTemplate, setTemplate] = useState<string | null>(null)

  const addCondition = () => setConditions(c => [...c, mkCond()])
  const removeCondition = (id: string) => setConditions(c => c.filter(x => x.id !== id))
  const updateCondition = (id: string, upd: Condition) => setConditions(c => c.map(x => x.id === id ? upd : x))

  const addAction = () => setActions(a => [...a, mkAction()])
  const removeAction = (id: string) => setActions(a => a.filter(x => x.id !== id))
  const updateAction = (id: string, upd: ActionBlock) => setActions(a => a.map(x => x.id === id ? upd : x))

  const validConditions = conditions.filter(c => c.field && c.value)
  const canSave = name.length > 3 && validConditions.length > 0

  return (
    <div className="h-full flex overflow-hidden bg-slate-50">
      {/* ── Left Panel: Templates ─────────────────────────────────────────── */}
      <aside className="w-[200px] flex-shrink-0 bg-white border-r border-slate-200 flex flex-col overflow-y-auto">
        <div className="px-3 py-3 border-b border-slate-100">
          <div className="text-[11px] font-semibold text-slate-700">Templates</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Quick-start patterns</div>
        </div>
        <div className="p-2 space-y-1 flex-1">
          {TEMPLATES.map(tpl => (
            <button
              key={tpl.label}
              onClick={() => { setTemplate(tpl.label); setName(tpl.label); setSeverity(tpl.sev) }}
              className={[
                'w-full text-left px-2.5 py-2 rounded-lg transition-colors',
                activeTemplate === tpl.label ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-slate-50 border border-transparent',
              ].join(' ')}
            >
              <div className="text-[11px] font-medium text-slate-700">{tpl.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{tpl.cat}</div>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1 inline-block border ${SEV_COLOR[tpl.sev]}`}>{tpl.sev}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* ── Center Canvas ─────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-bold text-slate-900 flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-indigo-500" />Rule Builder Studio
          </h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-[11px] font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
              Save Draft
            </button>
            <button disabled={!canSave}
              className="px-3 py-1.5 text-[11px] font-medium text-white rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Submit for Approval
            </button>
          </div>
        </div>

        {/* Rule Identity */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Rule Identity</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-[10px] text-slate-500 block mb-1">Rule Name *</label>
              <input value={name} onChange={e => setName(e.target.value)}
                placeholder="e.g., Salary Absence 3+ Months"
                className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white" />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
                {['retail','sme','corporate','cib','macro','sentiment','fraud','recovery'].map(c=>(
                  <option key={c} value={c} className="capitalize">{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Severity</label>
              <select value={severity} onChange={e => setSeverity(e.target.value)}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
                {SEVERITIES.map(s=><option key={s} value={s} className="capitalize">{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Execution Frequency</label>
              <select value={frequency} onChange={e => setFrequency(e.target.value)}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
                {['real-time','daily','weekly','monthly','event-driven'].map(f=>(
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Lookback Period (days)</label>
              <input value={lookback} onChange={e => setLookback(e.target.value)}
                type="number" min={1} max={365}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white" />
            </div>
          </div>
        </div>

        {/* Conditions Canvas */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide">Conditions</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">{conditions.length}</span>
            </div>
            <button onClick={addCondition}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-indigo-700 bg-indigo-50 rounded-lg hover:bg-indigo-100">
              <Plus className="w-3 h-3" />Add Condition
            </button>
          </div>
          <div className="space-y-2">
            {conditions.map((c, i) => (
              <ConditionBlock
                key={c.id}
                cond={c}
                showGate={i > 0}
                onChange={upd => updateCondition(c.id, upd)}
                onRemove={() => removeCondition(c.id)}
              />
            ))}
          </div>
          {conditions.length === 0 && (
            <div className="text-center py-8 text-[12px] text-slate-400">
              No conditions yet. Add conditions to define the rule logic.
            </div>
          )}
        </div>

        {/* Actions Canvas */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide">Trigger Actions</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">{actions.length}</span>
            </div>
            <button onClick={addAction}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100">
              <Plus className="w-3 h-3" />Add Action
            </button>
          </div>
          <div className="space-y-2">
            {actions.map(a => (
              <ActionBlock_
                key={a.id} action={a}
                onChange={upd => updateAction(a.id, upd)}
                onRemove={() => removeAction(a.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Intelligence Panel ───────────────────────────────────────── */}
      <aside className="w-[240px] flex-shrink-0 bg-white border-l border-slate-200 flex flex-col overflow-y-auto">
        <div className="px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            <span className="text-[11px] font-semibold text-slate-700">AI Intelligence</span>
          </div>
        </div>

        <div className="p-3 space-y-3 flex-1">
          {/* Impact Estimate */}
          <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-100">
            <div className="text-[10px] font-semibold text-indigo-700 uppercase tracking-wide mb-2">Estimated Impact</div>
            <div className="space-y-1.5">
              {[
                { label:'Alert Volume', value: validConditions.length > 0 ? '~42–78/month' : '—' },
                { label:'Customers', value: validConditions.length > 0 ? '~134 accounts' : '—' },
                { label:'Exposure', value: validConditions.length > 0 ? 'BTN 198M' : '—' },
                { label:'False Positive Est.', value: validConditions.length > 0 ? '~11%' : '—' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-[11px]">
                  <span className="text-indigo-500">{item.label}</span>
                  <span className="font-semibold text-indigo-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions */}
          <div>
            <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-2">AI Suggestions</div>
            <div className="space-y-2">
              {[
                { icon: AlertTriangle, color:'text-amber-500', msg:'Similar rules generated 1,420 alerts last quarter in retail portfolio.' },
                { icon: TrendingUp,    color:'text-indigo-500', msg:'Consider adding lookback period — improves precision by ~23%.' },
                { icon: CheckCircle,   color:'text-emerald-500', msg:'Recommended severity: High based on historical NPL correlation.' },
              ].map((s, i) => (
                <div key={i} className="flex gap-2 p-2 bg-slate-50 rounded-lg">
                  <s.icon className={`w-3 h-3 flex-shrink-0 mt-0.5 ${s.color}`} />
                  <p className="text-[10px] text-slate-600 leading-snug">{s.msg}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Rule Preview */}
          {name && validConditions.length > 0 && (
            <div className="bg-slate-900 rounded-lg p-3">
              <div className="text-[9px] text-slate-400 uppercase tracking-wide mb-2 font-semibold">Rule Logic Preview</div>
              <div className="text-[10px] font-mono text-emerald-400 leading-relaxed">
                <div className="text-blue-400">IF</div>
                {validConditions.map((c, i) => (
                  <div key={c.id} className="pl-2">
                    {i > 0 && <span className="text-amber-400">{c.gate} </span>}
                    <span className="text-white">{c.field}</span>
                    <span className="text-slate-400"> {c.operator} </span>
                    <span className="text-emerald-400">{c.value}</span>
                    {c.unit && <span className="text-slate-500"> {c.unit}</span>}
                  </div>
                ))}
                <div className="text-blue-400 mt-1">THEN</div>
                {actions.map(a => (
                  <div key={a.id} className="pl-2 text-orange-400">{a.type.replace(/_/g,' ')}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}
