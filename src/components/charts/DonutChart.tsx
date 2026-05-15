import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { cn } from '@/lib/utils'

interface Segment {
  name: string
  value: number
  color: string
}

interface Props {
  segments: Segment[]
  size?: number
  innerRadius?: number
  outerRadius?: number
  className?: string
  showLegend?: boolean
  centerLabel?: string
  centerValue?: string | number
  formatTooltip?: (v: number) => string
}

export default function DonutChart({
  segments, size = 200, innerRadius = 55, outerRadius = 80,
  className, showLegend, centerLabel, centerValue, formatTooltip,
}: Props) {
  return (
    <div className={cn('relative', className)}>
      <ResponsiveContainer width="100%" height={size}>
        <PieChart>
          <Pie
            data={segments}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            dataKey="value"
            paddingAngle={2}
            strokeWidth={0}
          >
            {segments.map((s, i) => (
              <Cell key={i} fill={s.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#1E293B', border: 'none', borderRadius: '8px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)', padding: '8px 12px',
            }}
            itemStyle={{ color: '#F1F5F9', fontSize: 12 }}
            formatter={formatTooltip ? ((v: number) => [formatTooltip(v)]) as never : undefined}
          />
          {showLegend && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
          )}
        </PieChart>
      </ResponsiveContainer>

      {/* Center label */}
      {(centerLabel || centerValue) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {centerValue && (
            <span className="text-xl font-bold text-slate-800">{centerValue}</span>
          )}
          {centerLabel && (
            <span className="text-xs text-slate-500">{centerLabel}</span>
          )}
        </div>
      )}
    </div>
  )
}
