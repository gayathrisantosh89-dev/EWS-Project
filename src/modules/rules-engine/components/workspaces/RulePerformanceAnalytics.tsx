import { useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'
import {
  BarChart3, TrendingUp, CheckCircle, AlertTriangle,
  Target, Zap, Users, Activity,
} from 'lucide-react'
import { usePerformanceMetrics } from '../../hooks/useRulesData'
import type { RulePerformanceMetric } from '../../types'

const MONTHS = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May']

const SEV_COLOR: Record<string, string> = {
  critical:'text-red-600', high:'text-orange-600', medium:'text-amber-600', low:'text-slate-500',
}
const SEV_BG: Record<string, string> = {
  critical:'bg-red-50', high:'bg-orange-50', medium:'bg-amber-50', low:'bg-slate-50',
}

const METRIC_COLORS = ['#6366F1','#F59E0B','#0EA5E9','#8B5CF6','#10B981','#EC4899','#EF4444']

export default function RulePerformanceAnalytics() {
  const { data: metrics, isLoading } = usePerformanceMetrics()
  const [selectedId, setSelectedId] = useState<string>('')

  const selected = metrics?.find(m => m.ruleId === selectedId) ?? metrics?.[0] ?? null

  const trendData = selected
    ? MONTHS.map((m, i) => ({ month: m, triggers: selected.monthlyTrend[i] ?? 0 }))
    : []

  const radarData = selected
    ? [
        { metric:'Precision',    value: 100 - (selected.falsePositives / selected.triggerCount * 100) },
        { metric:'Coverage',     value: selected.portfolioCoverage },
        { metric:'Success Rate', value: selected.investigationSuccessRate },
        { metric:'Prediction',   value: selected.riskPredictionScore },
        { metric:'Efficiency',   value: Math.max(0, 100 - selected.averageLatency / 10) },
        { metric:'Impact',       value: Math.min(100, selected.casesOpened / selected.alertsGenerated * 100) },
      ]
    : []

  const comparisonData = metrics?.map(m => ({
    name: m.ruleName.length > 18 ? m.ruleName.substring(0,18)+'…' : m.ruleName,
    truePositives: m.truePositives,
    falsePositives: m.falsePositives,
    successRate: m.investigationSuccessRate,
  })) ?? []

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="p-5 max-w-[1300px] space-y-5">

        <div>
          <h2 className="text-[14px] font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-500" />Rule Performance Analytics
          </h2>
          <p className="text-[11px] text-slate-400 mt-0.5">Trigger effectiveness, false positive analysis, portfolio coverage</p>
        </div>

        {/* Rule Selector */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3 flex items-center gap-3">
          <span className="text-[11px] text-slate-500 font-medium">Analyze Rule:</span>
          <select value={selectedId} onChange={e => setSelectedId(e.target.value)}
            className="flex-1 max-w-xs px-3 py-1.5 text-[12px] border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400 bg-white text-slate-700">
            {metrics?.map(m => <option key={m.ruleId} value={m.ruleId}>{m.ruleId} — {m.ruleName}</option>)}
          </select>
        </div>

        {/* Selected Rule KPIs */}
        {selected && (
          <div className="grid grid-cols-6 gap-3">
            {[
              { label:'Total Triggers',    value:selected.triggerCount.toLocaleString(), icon:Zap,         color:'text-blue-600',    bg:'bg-blue-50' },
              { label:'True Positives',    value:selected.truePositives.toLocaleString(),icon:CheckCircle, color:'text-emerald-600', bg:'bg-emerald-50' },
              { label:'False Positives',   value:selected.falsePositives,               icon:AlertTriangle,color:'text-red-500',    bg:'bg-red-50' },
              { label:'Cases Opened',      value:selected.casesOpened,                  icon:Activity,    color:'text-indigo-600',  bg:'bg-indigo-50' },
              { label:'Investigation Success',value:`${selected.investigationSuccessRate}%`,icon:Target,   color:'text-violet-600',  bg:'bg-violet-50' },
              { label:'Risk Prediction Score',value:`${selected.riskPredictionScore}/100`,icon:TrendingUp, color:'text-amber-600',  bg:'bg-amber-50' },
            ].map(item => (
              <div key={item.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-3 flex items-start gap-2.5">
                <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                  <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                </div>
                <div>
                  <div className="text-[9.5px] text-slate-500 leading-tight">{item.label}</div>
                  <div className="text-[15px] font-bold text-slate-900">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-12 gap-4">
          {/* Monthly Trend */}
          <div className="col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="text-[12px] font-semibold text-slate-800 mb-4">Monthly Trigger Trend (12 months)</div>
            {trendData.length > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={trendData} margin={{top:4,right:4,left:-20,bottom:0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="month" tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                  <Line type="monotone" dataKey="triggers" stroke="#6366F1" strokeWidth={2.5} dot={{ fill:'#6366F1', r:3 }} name="Triggers" />
                </LineChart>
              </ResponsiveContainer>
            ) : <div className="h-40 skeleton rounded" />}
          </div>

          {/* Radar Chart */}
          <div className="col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="text-[12px] font-semibold text-slate-800 mb-2">Performance Profile</div>
            {radarData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData} margin={{top:10,right:30,left:30,bottom:10}}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize:9, fill:'#94A3B8' }} />
                  <PolarRadiusAxis domain={[0,100]} tick={false} axisLine={false} />
                  <Radar dataKey="value" stroke="#6366F1" fill="#6366F1" fillOpacity={0.15} strokeWidth={2} />
                  <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                </RadarChart>
              </ResponsiveContainer>
            ) : <div className="h-44 skeleton rounded" />}
          </div>

          {/* TP vs FP Comparison */}
          <div className="col-span-12 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="text-[12px] font-semibold text-slate-800 mb-4">True Positive vs False Positive — All Tracked Rules</div>
            {isLoading ? (
              <div className="h-44 skeleton rounded" />
            ) : (
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={comparisonData} margin={{top:4,right:4,left:-20,bottom:30}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize:9, fill:'#94A3B8' }} axisLine={false} tickLine={false} angle={-30} textAnchor="end" />
                  <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                  <Legend wrapperStyle={{ fontSize:11, paddingTop:8 }} />
                  <Bar dataKey="truePositives"  name="True Positives"  fill="#10B981" radius={[3,3,0,0]} />
                  <Bar dataKey="falsePositives" name="False Positives" fill="#EF4444" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Metrics Table */}
          <div className="col-span-12 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100">
              <div className="text-[12px] font-semibold text-slate-800">Rule Performance Summary</div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    {['Rule','Category','Sev','Triggers','TP','FP','Cases','Inv. Success','Avg Latency','Coverage','Risk Score'].map(h => (
                      <th key={h} className="px-3 py-2 text-left text-[10px] font-semibold text-slate-400 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {isLoading
                    ? Array.from({length:5}).map((_,i) => (
                        <tr key={i}><td colSpan={11} className="px-3 py-2"><div className="h-6 skeleton rounded" /></td></tr>
                      ))
                    : metrics?.map(m => (
                        <tr
                          key={m.ruleId}
                          onClick={() => setSelectedId(m.ruleId)}
                          className={[
                            'cursor-pointer hover:bg-slate-50 transition-colors',
                            selected?.ruleId === m.ruleId ? 'bg-indigo-50' : '',
                          ].join(' ')}
                        >
                          <td className="px-3 py-2">
                            <div className="text-[11px] font-medium text-slate-800 max-w-[160px] truncate">{m.ruleName}</div>
                            <div className="text-[10px] font-mono text-slate-400">{m.ruleId}</div>
                          </td>
                          <td className="px-3 py-2 text-[11px] text-slate-600 capitalize">{m.category}</td>
                          <td className="px-3 py-2">
                            <span className={`text-[10px] font-semibold ${SEV_COLOR[m.severity]}`}>{m.severity}</span>
                          </td>
                          <td className="px-3 py-2 text-[12px] font-semibold text-slate-800">{m.triggerCount.toLocaleString()}</td>
                          <td className="px-3 py-2 text-[12px] text-emerald-700 font-medium">{m.truePositives.toLocaleString()}</td>
                          <td className="px-3 py-2 text-[12px] text-red-500 font-medium">{m.falsePositives}</td>
                          <td className="px-3 py-2 text-[12px] text-slate-700">{m.casesOpened}</td>
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width:`${m.investigationSuccessRate}%` }} />
                              </div>
                              <span className="text-[11px] text-slate-700">{m.investigationSuccessRate}%</span>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-[11px] text-slate-600">{m.averageLatency}ms</td>
                          <td className="px-3 py-2 text-[11px] text-slate-600">{m.portfolioCoverage}%</td>
                          <td className="px-3 py-2">
                            <span className={`text-[12px] font-bold ${m.riskPredictionScore >= 90 ? 'text-emerald-600' : m.riskPredictionScore >= 80 ? 'text-blue-600' : 'text-amber-600'}`}>
                              {m.riskPredictionScore}
                            </span>
                          </td>
                        </tr>
                      ))
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
