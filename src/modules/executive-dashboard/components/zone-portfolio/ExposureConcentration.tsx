import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { PieChartIcon } from 'lucide-react'
import { formatNu } from '@/lib/format'

const BORROWER_CONC = [
  { name: 'Top 10 Borrowers', value: 42, exposure: 6_224, color: '#3B82F6' },
  { name: 'Top 11–50', value: 28, exposure: 4_150, color: '#60A5FA' },
  { name: 'Top 51–200', value: 18, exposure: 2_668, color: '#93C5FD' },
  { name: 'Others', value: 12, exposure: 1_778, color: '#DBEAFE' },
]

const SECTOR_CONC = [
  { name: 'Construction', value: 22, exposure: 3_260, color: '#EF4444' },
  { name: 'Tourism', value: 15, exposure: 2_223, color: '#F97316' },
  { name: 'Housing', value: 20, exposure: 2_964, color: '#22C55E' },
  { name: 'Agriculture', value: 11, exposure: 1_630, color: '#84CC16' },
  { name: 'Others', value: 32, exposure: 4_743, color: '#94A3B8' },
]

interface DonutSegmentProps {
  data: typeof BORROWER_CONC
  title: string
  subtitle: string
}

function ConcentrationDonut({ data, title, subtitle }: DonutSegmentProps) {
  return (
    <div>
      <p className="text-xs font-semibold text-slate-700 mb-3">{title}</p>
      <div className="flex items-center gap-4">
        <div className="w-[100px] h-[100px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={30} outerRadius={46}
                dataKey="value" strokeWidth={0} paddingAngle={2}>
                {data.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1E293B', border: 'none', borderRadius: '8px', padding: '6px 10px', fontSize: 11 }}
                itemStyle={{ color: '#F1F5F9' }}
                formatter={(v: number) => [`${v}%`, '']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-1.5">
          {data.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-2xs text-slate-500 truncate">{item.name}</span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="text-2xs text-slate-400">{formatNu(item.exposure * 1_000_000, true)}</span>
                <span className="text-2xs font-bold text-slate-600">{item.value}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <p className="text-2xs text-slate-400 mt-2">{subtitle}</p>
    </div>
  )
}

interface Props {
  loading?: boolean
}

export default function ExposureConcentration({ loading }: Props) {
  if (loading) return <div className="h-[340px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
            <PieChartIcon size={13} className="text-indigo-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Exposure Concentration</h3>
            <p className="text-2xs text-slate-400">Borrower & sector distribution</p>
          </div>
        </div>
      </div>

      <div className="px-5 py-4 space-y-5 divide-y divide-slate-100">
        <ConcentrationDonut
          data={BORROWER_CONC}
          title="Borrower Concentration"
          subtitle="Top 10 borrowers hold 42% of portfolio"
        />
        <div className="pt-4">
          <ConcentrationDonut
            data={SECTOR_CONC}
            title="Sector Concentration"
            subtitle="Construction + Tourism = 37% combined exposure"
          />
        </div>
      </div>
    </motion.div>
  )
}
