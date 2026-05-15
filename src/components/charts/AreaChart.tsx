import {
  AreaChart as ReAreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { cn } from '@/lib/utils'

interface Series {
  key: string
  label: string
  color: string
  fillOpacity?: number
}

interface Props {
  data: Record<string, string | number>[]
  series: Series[]
  xKey?: string
  height?: number
  className?: string
  showGrid?: boolean
  showLegend?: boolean
  formatY?: (v: number) => string
  formatTooltip?: (v: number, name: string) => string
}

export default function AreaChart({
  data, series, xKey = 'period', height = 280, className,
  showGrid = true, showLegend, formatY, formatTooltip,
}: Props) {
  return (
    <div className={cn('w-full', className)}>
      <ResponsiveContainer width="100%" height={height}>
        <ReAreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            {series.map(s => (
              <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity={s.fillOpacity ?? 0.25} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
          )}
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatY}
            width={48}
          />
          <Tooltip
            contentStyle={{
              background: '#1E293B', border: 'none', borderRadius: '8px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)', padding: '8px 12px',
            }}
            labelStyle={{ color: '#94A3B8', fontSize: 11 }}
            itemStyle={{ color: '#F1F5F9', fontSize: 12 }}
            formatter={formatTooltip as never}
          />
          {showLegend && (
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, color: '#94A3B8' }}
            />
          )}
          {series.map(s => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={s.color}
              strokeWidth={2}
              fill={`url(#grad-${s.key})`}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: s.color }}
            />
          ))}
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  )
}
