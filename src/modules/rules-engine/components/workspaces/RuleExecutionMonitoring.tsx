import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import {
  Activity, CheckCircle, XCircle, AlertTriangle, Clock,
  RefreshCw, Filter, Cpu, Timer, Zap,
} from 'lucide-react'
import { useExecutionLogs } from '../../hooks/useRulesData'
import type { ExecutionStatus } from '../../types'

const LATENCY_TREND = [
  { time:'08:00', latency:124, throughput:18 },
  { time:'08:30', latency:138, throughput:22 },
  { time:'09:00', latency:142, throughput:31 },
  { time:'09:30', latency:156, throughput:28 },
  { time:'10:00', latency:134, throughput:35 },
  { time:'10:30', latency:148, throughput:29 },
  { time:'11:00', latency:162, throughput:42 },
  { time:'11:30', latency:139, throughput:38 },
  { time:'12:00', latency:145, throughput:34 },
  { time:'12:30', latency:158, throughput:41 },
  { time:'13:00', latency:167, throughput:36 },
  { time:'13:30', latency:142, throughput:44 },
]

const STATUS_META: Record<ExecutionStatus, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  success: { icon: CheckCircle, color:'text-emerald-600', bg:'bg-emerald-50', label:'Success' },
  failed:  { icon: XCircle,     color:'text-red-500',     bg:'bg-red-50',     label:'Failed' },
  partial: { icon: AlertTriangle,color:'text-amber-500',  bg:'bg-amber-50',   label:'Partial' },
  skipped: { icon: Clock,       color:'text-slate-400',   bg:'bg-slate-50',   label:'Skipped' },
}

const EXEC_TYPE_COLOR: Record<string, string> = {
  scheduled:      'bg-blue-100 text-blue-700',
  'real-time':    'bg-emerald-100 text-emerald-700',
  'event-triggered':'bg-violet-100 text-violet-700',
}

const CAT_COLORS: Record<string, string> = {
  retail:'#6366F1', sme:'#F59E0B', corporate:'#0EA5E9',
  cib:'#8B5CF6', macro:'#10B981', sentiment:'#EC4899', fraud:'#EF4444', recovery:'#F97316',
}

export default function RuleExecutionMonitoring() {
  const { data: logs, isLoading } = useExecutionLogs()
  const [statusFilter, setStatusFilter] = useState<ExecutionStatus | ''>('')
  const [refresh, setRefresh] = useState(false)

  const filtered = logs?.filter(l => !statusFilter || l.status === statusFilter) ?? []

  const totalSuccess = logs?.filter(l => l.status === 'success').length ?? 0
  const totalFailed  = logs?.filter(l => l.status === 'failed').length ?? 0
  const totalTriggers= logs?.reduce((s,l) => s + l.triggersGenerated, 0) ?? 0
  const avgLatency   = logs ? Math.round(logs.filter(l=>l.latency>0).reduce((s,l)=>s+l.latency,0) / logs.filter(l=>l.latency>0).length) : 0

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="p-5 max-w-[1300px] space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[14px] font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-indigo-500" />
              Execution Monitor
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">Live rule execution status, latency, and processing metrics</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[11px] text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Engine Online
            </span>
            <button onClick={() => setRefresh(r => !r)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
              <RefreshCw className={`w-3 h-3 ${refresh ? 'animate-spin' : ''}`} />Refresh
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label:'Successful Runs',  value:totalSuccess, icon:CheckCircle, color:'text-emerald-600', bg:'bg-emerald-50' },
            { label:'Failed Runs',      value:totalFailed,  icon:XCircle,     color:'text-red-500',     bg:'bg-red-50' },
            { label:'Total Triggers',   value:totalTriggers,icon:Zap,         color:'text-blue-600',    bg:'bg-blue-50' },
            { label:'Avg Latency',      value:`${avgLatency}ms`, icon:Timer,  color:'text-violet-600',  bg:'bg-violet-50' },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                <item.icon className={`w-4.5 h-4.5 ${item.color}`} />
              </div>
              <div>
                <div className="text-[10px] text-slate-500">{item.label}</div>
                <div className="text-[18px] font-bold text-slate-900">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="text-[12px] font-semibold text-slate-800 mb-1">Execution Latency (Today)</div>
            <div className="text-[10px] text-slate-400 mb-3">Average execution time in ms — last 6 hours</div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={LATENCY_TREND} margin={{top:4,right:4,left:-20,bottom:0}}>
                <defs>
                  <linearGradient id="latGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="time" tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                <Area type="monotone" dataKey="latency" stroke="#8B5CF6" strokeWidth={2} fill="url(#latGrad)" name="Latency (ms)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="text-[12px] font-semibold text-slate-800 mb-1">Trigger Throughput (Today)</div>
            <div className="text-[10px] text-slate-400 mb-3">Number of triggers generated per 30-min window</div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={LATENCY_TREND} margin={{top:4,right:4,left:-20,bottom:0}}>
                <defs>
                  <linearGradient id="tpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="time" tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:8, fontSize:11 }} />
                <Area type="monotone" dataKey="throughput" stroke="#6366F1" strokeWidth={2} fill="url(#tpGrad)" name="Triggers/window" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Execution Log Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="text-[12px] font-semibold text-slate-800">Recent Execution Log</div>
            <div className="flex gap-2">
              {(['', 'success', 'failed', 'partial'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={[
                    'px-2.5 py-1 text-[10px] font-medium rounded-lg transition-colors capitalize',
                    statusFilter === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
                  ].join(' ')}
                >
                  {s || 'All'}
                </button>
              ))}
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-[44px_1fr_90px_80px_90px_90px_80px_80px] gap-3 px-4 py-2 bg-slate-50 border-b border-slate-100 text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
            <span>Status</span>
            <span>Rule Name</span>
            <span>Category</span>
            <span>Type</span>
            <span className="text-right">Evaluated</span>
            <span className="text-right">Triggers</span>
            <span className="text-right">FP</span>
            <span className="text-right">Latency</span>
          </div>

          {isLoading ? (
            <div className="p-4 space-y-2">
              {Array.from({length:8}).map((_,i)=><div key={i} className="h-10 skeleton rounded"/>)}
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {filtered.map(log => {
                const meta = STATUS_META[log.status]
                const SIcon = meta.icon
                return (
                  <div key={log.id} className={`grid grid-cols-[44px_1fr_90px_80px_90px_90px_80px_80px] gap-3 px-4 py-2.5 items-center ${meta.bg} hover:brightness-95 transition-colors`}>
                    <div className="flex items-center justify-center">
                      <SIcon className={`w-4 h-4 ${meta.color}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-slate-800 truncate">{log.ruleName}</div>
                      {log.errorMessage && <div className="text-[10px] text-red-500 truncate">{log.errorMessage}</div>}
                      <div className="text-[10px] text-slate-400">{new Date(log.executedAt).toLocaleString()}</div>
                    </div>
                    <span className="text-[11px] text-slate-600 capitalize">{log.category}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full w-fit ${EXEC_TYPE_COLOR[log.executionType]}`}>
                      {log.executionType.replace('-',' ')}
                    </span>
                    <span className="text-[12px] font-medium text-slate-700 text-right">{log.customersEvaluated.toLocaleString()}</span>
                    <span className="text-[12px] font-semibold text-slate-800 text-right">{log.triggersGenerated}</span>
                    <span className={`text-[12px] font-medium text-right ${log.falsePositives > 0 ? 'text-red-500' : 'text-slate-400'}`}>
                      {log.falsePositives}
                    </span>
                    <span className={`text-[12px] font-medium text-right ${log.latency > 500 ? 'text-amber-600' : 'text-slate-600'}`}>
                      {log.latency > 0 ? `${log.latency}ms` : '—'}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
