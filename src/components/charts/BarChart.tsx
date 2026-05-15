import {
  BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, Legend,
} from 'recharts'
import { cn } from '@/lib/utils'

interface Props {
  data: Record<string, string | number>[]
  xKey?: string
  bars: { key: string; label: string; color: string }[]
  height?: number
  className?: string
  showGrid?: boolean
  formatY?: (v: number) => string
  layout?: 'vertical' | 'horizontal'
  radius?: number
}

export default function BarChart({
  data, xKey = 'label', bars, height = 260, className,
  showGrid = true, formatY, layout = 'horizontal', radius = 4,
}: Props) {
  return (
    <div className={cn('w-full', className)}>
      <ResponsiveContainer width="100%" height={height}>
        <ReBarChart
          data={data}
          layout={layout}
          margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
          barCategoryGap="30%"
        >
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"
              horizontal={layout === 'horizontal'} vertical={layout === 'vertical'} />
          )}
          {layout === 'horizontal' ? (
            <>
              <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={formatY} width={48} />
            </>
          ) : (
            <>
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={formatY} />
              <YAxis dataKey={xKey} type="category" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={120} />
            </>
          )}
          <Tooltip
            contentStyle={{
              background: '#1E293B', border: 'none', borderRadius: '8px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)', padding: '8px 12px',
            }}
            labelStyle={{ color: '#94A3B8', fontSize: 11 }}
            itemStyle={{ color: '#F1F5F9', fontSize: 12 }}
          />
          {bars.map(b => (
            <Bar key={b.key} dataKey={b.key} name={b.label} fill={b.color}
              radius={[radius, radius, 0, 0]} />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  )
}
