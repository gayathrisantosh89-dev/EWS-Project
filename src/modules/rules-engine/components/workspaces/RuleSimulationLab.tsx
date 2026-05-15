import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell,
} from 'recharts'
import {
  FlaskConical, Play, RotateCcw, TrendingUp, Users, AlertTriangle,
  CheckCircle, Info, Zap, Activity,
} from 'lucide-react'
import { useRules } from '../../hooks/useRulesData'

interface SimResult {
  totalEvaluated: number
  triggersGenerated: number
  falsePositiveEst: number
  impactedCustomers: number
  exposureImpact: number
  branchBreakdown: { branch: string; triggers: number; customers: number }[]
  severityBreakdown: { severity: string; count: number }[]
  timelineData: { period: string; triggers: number }[]
}

const BRANCHES = ['Thimphu Main','Phuentsholing','Paro','Bumthang','Gelephu','Samdrup Jongkhar','Wangdue','Trongsa']

function generateSimResult(ruleId: string, scope: string, period: string): SimResult {
  const seed = ruleId.charCodeAt(ruleId.length - 1) + ruleId.charCodeAt(ruleId.length - 2)
  const base = seed * 3 + 28

  return {
    totalEvaluated: base * 48,
    triggersGenerated: base + 12,
    falsePositiveEst: Math.round((base + 12) * 0.08),
    impactedCustomers: base + 8,
    exposureImpact: Math.round((base + 12) * 4.2),
    branchBreakdown: BRANCHES.map((branch, i) => ({
      branch,
      triggers: Math.max(1, Math.round((base + 12) * [0.28,0.18,0.12,0.09,0.11,0.08,0.07,0.07][i])),
      customers: Math.max(1, Math.round((base + 8) * [0.26,0.17,0.13,0.10,0.12,0.08,0.08,0.06][i])),
    })),
    severityBreakdown: [
      { severity: 'Critical', count: Math.round((base + 12) * 0.25) },
      { severity: 'High',     count: Math.round((base + 12) * 0.45) },
      { severity: 'Medium',   count: Math.round((base + 12) * 0.22) },
      { severity: 'Low',      count: Math.round((base + 12) * 0.08) },
    ],
    timelineData: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m, i) => ({
      period: m,
      triggers: Math.max(0, Math.round(base * (0.7 + (i % 3) * 0.15) + (i * 2))),
    })),
  }
}

const SEV_COLORS = ['#EF4444','#F97316','#F59E0B','#94A3B8']

export default function RuleSimulationLab() {
  const { data: rules } = useRules()
  const [selectedRuleId, setSelectedRuleId] = useState('')
  const [scope, setScope]     = useState('all')
  const [period, setPeriod]   = useState('12months')
  const [running, setRunning] = useState(false)
  const [result, setResult]   = useState<SimResult | null>(null)

  const selectedRule = rules?.find(r => r.id === selectedRuleId)

  function runSimulation() {
    if (!selectedRuleId) return
    setRunning(true)
    setResult(null)
    setTimeout(() => {
      setResult(generateSimResult(selectedRuleId, scope, period))
      setRunning(false)
    }, 1400)
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="p-5 max-w-[1200px] space-y-5">

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <FlaskConical className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-[14px] font-bold text-slate-900">Rule Simulation Lab</h2>
            <p className="text-[11px] text-slate-400">Test rules against historical portfolio data before activation</p>
          </div>
        </div>

        {/* Config Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="text-[12px] font-semibold text-slate-700 mb-4">Simulation Configuration</div>
          <div className="grid grid-cols-4 gap-4 items-end">
            <div className="col-span-2">
              <label className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wide">Select Rule to Simulate</label>
              <select value={selectedRuleId} onChange={e => { setSelectedRuleId(e.target.value); setResult(null) }}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-800">
                <option value="">— Choose a rule —</option>
                {rules?.map(r => (
                  <option key={r.id} value={r.id}>{r.id} · {r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wide">Portfolio Scope</label>
              <select value={scope} onChange={e => setScope(e.target.value)}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
                <option value="all">All Branches</option>
                {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wide">Historical Period</label>
              <select value={period} onChange={e => setPeriod(e.target.value)}
                className="w-full px-3 py-2 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="12months">Last 12 Months</option>
                <option value="24months">Last 24 Months</option>
              </select>
            </div>
          </div>

          {selectedRule && (
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-start gap-3">
                <Info className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-semibold text-slate-800">{selectedRule.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{selectedRule.description}</div>
                  <div className="flex gap-3 mt-1.5 text-[10px] text-slate-500">
                    <span>Historical triggers: <b className="text-slate-700">{selectedRule.triggerCount}</b></span>
                    <span>Avg FP rate: <b className="text-slate-700">{selectedRule.falsePositiveRate}%</b></span>
                    <span>Coverage: <b className="text-slate-700">{selectedRule.portfolioCoverage}%</b></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 flex gap-3">
            <button
              onClick={runSimulation}
              disabled={!selectedRuleId || running}
              className="flex items-center gap-2 px-5 py-2 text-[12px] font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {running ? (
                <><Activity className="w-3.5 h-3.5 animate-pulse" />Running Simulation...</>
              ) : (
                <><Play className="w-3.5 h-3.5" />Run Simulation</>
              )}
            </button>
            {result && (
              <button onClick={() => setResult(null)}
                className="flex items-center gap-2 px-4 py-2 text-[12px] font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200">
                <RotateCcw className="w-3.5 h-3.5" />Reset
              </button>
            )}
          </div>
        </div>

        {/* Running indicator */}
        {running && (
          <div className="bg-white rounded-xl border border-indigo-200 p-8 text-center">
            <div className="flex items-center justify-center gap-3">
              <Activity className="w-5 h-5 text-indigo-500 animate-pulse" />
              <div>
                <div className="text-[13px] font-semibold text-slate-800">Running Historical Replay</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Evaluating rule against portfolio data...</div>
              </div>
            </div>
            <div className="mt-4 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-indigo-500 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'linear' }}
              />
            </div>
          </div>
        )}

        {/* Results */}
        <AnimatePresence>
          {result && !running && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Summary KPIs */}
              <div className="grid grid-cols-5 gap-3">
                {[
                  { label:'Accounts Evaluated', value: result.totalEvaluated.toLocaleString(),    icon: Users,          color:'text-indigo-600',  bg:'bg-indigo-50' },
                  { label:'Triggers Generated',  value: result.triggersGenerated,                  icon: Zap,            color:'text-amber-600',   bg:'bg-amber-50' },
                  { label:'Est. False Positives',value: result.falsePositiveEst,                   icon: AlertTriangle,  color:'text-red-500',     bg:'bg-red-50' },
                  { label:'Impacted Customers',  value: result.impactedCustomers,                  icon: Users,          color:'text-blue-600',    bg:'bg-blue-50' },
                  { label:'Exposure Impact (M)', value: `BTN ${result.exposureImpact}M`,           icon: TrendingUp,     color:'text-emerald-600', bg:'bg-emerald-50' },
                ].map(item => (
                  <div key={item.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500">{item.label}</div>
                      <div className="text-[16px] font-bold text-slate-900">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-12 gap-4">
                {/* Timeline Chart */}
                <div className="col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                  <div className="text-[12px] font-semibold text-slate-800 mb-4">Monthly Trigger Projection</div>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={result.timelineData} margin={{top:4,right:4,left:-20,bottom:0}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                      <XAxis dataKey="period" tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                      <Bar dataKey="triggers" name="Triggers" fill="#6366F1" radius={[3,3,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Severity Distribution */}
                <div className="col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                  <div className="text-[12px] font-semibold text-slate-800 mb-4">Severity Distribution</div>
                  <ResponsiveContainer width="100%" height={120}>
                    <PieChart>
                      <Pie data={result.severityBreakdown} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={50} innerRadius={28}>
                        {result.severityBreakdown.map((_, i) => <Cell key={i} fill={SEV_COLORS[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1 mt-2">
                    {result.severityBreakdown.map((s, i) => (
                      <div key={s.severity} className="flex items-center gap-2 text-[11px]">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: SEV_COLORS[i] }} />
                        <span className="flex-1 text-slate-600">{s.severity}</span>
                        <span className="font-semibold text-slate-800">{s.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Branch Breakdown */}
                <div className="col-span-12 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                  <div className="text-[12px] font-semibold text-slate-800 mb-3">Branch Impact Breakdown</div>
                  <div className="divide-y divide-slate-100">
                    <div className="grid grid-cols-4 gap-4 pb-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                      <span>Branch</span>
                      <span className="text-right">Triggers</span>
                      <span className="text-right">Customers</span>
                      <span>Distribution</span>
                    </div>
                    {result.branchBreakdown.map(b => {
                      const maxTrig = Math.max(...result.branchBreakdown.map(x=>x.triggers))
                      return (
                        <div key={b.branch} className="grid grid-cols-4 gap-4 py-2 items-center">
                          <span className="text-[12px] text-slate-700">{b.branch}</span>
                          <span className="text-[12px] font-semibold text-slate-800 text-right">{b.triggers}</span>
                          <span className="text-[12px] text-slate-600 text-right">{b.customers}</span>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width:`${(b.triggers/maxTrig)*100}%` }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* FP Warning */}
              {result.falsePositiveEst / result.triggersGenerated > 0.1 && (
                <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[12px] font-semibold text-amber-800">High False Positive Warning</div>
                    <div className="text-[11px] text-amber-700 mt-0.5">
                      Estimated false positive rate is {Math.round(result.falsePositiveEst/result.triggersGenerated*100)}%.
                      Consider tightening threshold conditions or adding lookback filters to improve precision before activation.
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
