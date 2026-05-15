import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, ReferenceLine, ReferenceArea,
} from 'recharts'
import { TrendingUp, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { NPLTrendPoint } from '../../types'

interface Props {
  data: NPLTrendPoint[]
  loading?: boolean
}

const SERIES = [
  { key: 'performing',  label: 'Performing',   color: '#22C55E' },
  { key: 'watch',       label: 'Watch',         color: '#EAB308' },
  { key: 'subStandard', label: 'Sub-Standard',  color: '#F97316' },
  { key: 'doubtful',    label: 'Doubtful',      color: '#EF4444' },
  { key: 'loss',        label: 'Loss',          color: '#7F1D1D' },
]

// Economic event annotations
const EVENTS = [
  { month: 'Sep 25', label: 'Rate Hike +25bps', color: '#F97316', labelPos: 'top' as const },
  { month: 'Jan 26', label: 'Tourism Stress',   color: '#EF4444', labelPos: 'top' as const },
  { month: 'Apr 26', label: 'Construction Alert', color: '#DC2626', labelPos: 'top' as const },
]

const FOCUS_OPTIONS = ['all', 'npl_only'] as const

function formatBTN(v: number) {
  if (v >= 10000) return `Nu.${(v / 10000).toFixed(1)}B`
  if (v >= 1000)  return `Nu.${(v / 1000).toFixed(1)}B`
  return `Nu.${v}M`
}

// ─── Custom Tooltip ────────────────────────────────────────────────────────

interface TooltipPayloadItem {
  name: string
  value: number
  color: string
  dataKey: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null

  const performing = payload.find(p => p.dataKey === 'performing')?.value ?? 0
  const totalNPL = payload
    .filter(p => p.dataKey !== 'performing')
    .reduce((s, p) => s + (p.value ?? 0), 0)
  const total = performing + totalNPL
  const nplRatio = total > 0 ? ((totalNPL / total) * 100).toFixed(2) : '0.00'

  const event = EVENTS.find(e => e.month === label)

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: '#1E293B',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        minWidth: '200px',
      }}
    >
      <div className="px-3 py-2 border-b border-white/[0.06]">
        <p className="text-2xs font-bold text-slate-300">{label}</p>
        {event && (
          <div className="flex items-center gap-1 mt-0.5">
            <AlertTriangle size={8} style={{ color: event.color }} />
            <p className="text-2xs font-medium" style={{ color: event.color }}>{event.label}</p>
          </div>
        )}
      </div>
      <div className="px-3 py-2 space-y-1">
        {payload.map(p => (
          <div key={p.dataKey} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
              <span className="text-2xs text-slate-400">{p.name}</span>
            </div>
            <span className="text-2xs font-bold text-slate-200 tabular-nums">{formatBTN(p.value)}</span>
          </div>
        ))}
      </div>
      <div className="px-3 py-1.5 border-t border-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-2xs text-slate-500">NPL Ratio (est.)</span>
          <span className={cn(
            'text-2xs font-bold tabular-nums',
            parseFloat(nplRatio) > 5 ? 'text-red-400' : 'text-emerald-400'
          )}>
            {nplRatio}%
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Custom Event Label ───────────────────────────────────────────────────

function EventLabel({ viewBox, value, color }: {
  viewBox?: { x?: number; y?: number; width?: number; height?: number }
  value?: string
  color?: string
}) {
  const x = (viewBox?.x ?? 0)
  const y = (viewBox?.y ?? 0)
  return (
    <g>
      <text
        x={x + 4}
        y={y - 6}
        fill={color ?? '#F97316'}
        fontSize={9}
        fontWeight={600}
        fontFamily="Inter, sans-serif"
      >
        {value}
      </text>
    </g>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────

export default function NPLTrendChart({ data, loading }: Props) {
  const [focus, setFocus] = useState<typeof FOCUS_OPTIONS[number]>('all')

  const visibleSeries = focus === 'npl_only'
    ? SERIES.filter(s => s.key !== 'performing')
    : SERIES

  const latestNPL = data.at(-1)
  const prevNPL   = data.at(-2)
  const nplChange = latestNPL && prevNPL
    ? (((latestNPL.watch + latestNPL.subStandard + latestNPL.doubtful + latestNPL.loss) /
        (prevNPL.watch + prevNPL.subStandard + prevNPL.doubtful + prevNPL.loss)) - 1) * 100
    : 0

  if (loading) return <div className="h-[340px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
            <TrendingUp size={13} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">NPL Trend Analysis</h3>
            <p className="text-2xs text-slate-400">12-month classification migration · event annotations</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* RMA threshold badge */}
          <div className="flex items-center gap-1 bg-red-50 border border-red-100 rounded-lg px-2 py-1">
            <AlertTriangle size={9} className="text-red-500" />
            <span className="text-2xs font-semibold text-red-600">RMA Threshold: 5%</span>
          </div>
          <div className="flex bg-slate-100 rounded-lg p-0.5">
            {FOCUS_OPTIONS.map(f => (
              <button
                key={f}
                onClick={() => setFocus(f)}
                className={cn(
                  'px-2.5 py-1 text-2xs font-medium rounded-md transition-all',
                  focus === f ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                )}
              >
                {f === 'all' ? 'All Classes' : 'NPL Only'}
              </button>
            ))}
          </div>
          {latestNPL && (
            <div className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-2 py-1 rounded-lg">
              <TrendingUp size={10} />
              +{nplChange.toFixed(1)}% MoM
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="px-2 pt-4 pb-1">
        <ResponsiveContainer width="100%" height={248}>
          <AreaChart data={data} margin={{ top: 16, right: 8, bottom: 0, left: 4 }}>
            <defs>
              {visibleSeries.map(s => (
                <linearGradient key={s.key} id={`npl-grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={s.color} stopOpacity={focus === 'all' ? 0.25 : 0.35} />
                  <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>

            {/* Elevated stress period shading */}
            <ReferenceArea
              x1="Sep 25" x2="May 26"
              fill="#FEF3C7" fillOpacity={0.18}
              stroke="none"
            />

            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: '#94A3B8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#94A3B8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatBTN}
              width={54}
            />

            {/* Event marker lines */}
            {EVENTS.map(ev => (
              <ReferenceLine
                key={ev.month}
                x={ev.month}
                stroke={ev.color}
                strokeWidth={1.5}
                strokeDasharray="4 3"
                label={<EventLabel value={ev.label} color={ev.color} />}
              />
            ))}

            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={7}
              wrapperStyle={{ fontSize: 10, color: '#94A3B8', paddingTop: 8 }}
            />
            {visibleSeries.map((s, i) => (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={s.color}
                strokeWidth={i === 0 ? 1.5 : 2}
                fill={`url(#npl-grad-${s.key})`}
                dot={false}
                activeDot={{ r: 3.5, strokeWidth: 2, fill: '#fff', stroke: s.color }}
                stackId={focus === 'all' ? undefined : 'npl'}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer stats + annotation key */}
      <div className="border-t border-slate-100">
        <div className="grid grid-cols-5 gap-0 divide-x divide-slate-100">
          {SERIES.map(s => {
            const latest = data.at(-1)
            const val = latest ? (latest[s.key as keyof NPLTrendPoint] as number) : 0
            const prev  = data.at(-2)
            const prevVal = prev ? (prev[s.key as keyof NPLTrendPoint] as number) : 0
            const delta = val - prevVal
            return (
              <div key={s.key} className="px-3 py-2.5 text-center">
                <div className="flex items-center justify-center gap-1 mb-0.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-2xs text-slate-400">{s.label}</span>
                </div>
                <p className="text-xs font-bold" style={{ color: s.color }}>{formatBTN(val)}</p>
                {delta !== 0 && (
                  <p className={cn('text-2xs tabular-nums', delta > 0 ? 'text-red-400' : 'text-emerald-500')}>
                    {delta > 0 ? '+' : ''}{formatBTN(Math.abs(delta))}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        {/* Annotation legend */}
        <div className="px-4 py-2 bg-amber-50/60 border-t border-amber-100/60 flex items-center gap-4">
          <span className="text-2xs text-amber-700 font-semibold">Shaded zone: Elevated stress period (Sep 25 – present)</span>
          {EVENTS.map(ev => (
            <div key={ev.month} className="flex items-center gap-1">
              <div className="w-5 h-px border-t-2 border-dashed" style={{ borderColor: ev.color }} />
              <span className="text-2xs font-medium" style={{ color: ev.color }}>{ev.label} ({ev.month})</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
