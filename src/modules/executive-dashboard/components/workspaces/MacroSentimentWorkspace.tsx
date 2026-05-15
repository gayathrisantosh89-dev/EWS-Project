import { Globe, TrendingDown, AlertTriangle, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import IntelligenceWorkspace from '../IntelligenceWorkspace'
import MacroMonitor from '../zone-external/MacroMonitor'
import RateShockSimulator from '../zone-external/RateShockSimulator'
import SectorStressCards from '../zone-external/SectorStressCards'
import SalaryMonitor from '../zone-external/SalaryMonitor'
import SentimentFeed from '../zone-external/SentimentFeed'
import type {
  MacroIndicator, RateShockScenario, SectorStressSignal,
  SalarySignal, SentimentItem,
} from '../../types'

interface Props {
  macroIndicators: MacroIndicator[]
  macroLoading: boolean
  rateShockScenarios: RateShockScenario[]
  rateShockLoading: boolean
  sectorStress: SectorStressSignal[]
  sectorStressLoading: boolean
  salarySignals: SalarySignal[]
  salaryLoading: boolean
  sentimentFeed: SentimentItem[]
  sentimentLoading: boolean
  delay?: number
}

// ─── CIB Intelligence Stub ──────────────────────────────────────────────────

interface CIBEntry {
  customer: string
  sector: string
  prevGrade: string
  currGrade: string
  date: string
  impact: 'critical' | 'high' | 'medium'
  exposure: number
  reason: string
}

const CIB_CHANGES: CIBEntry[] = [
  { customer: 'Dorji Construction Pvt Ltd', sector: 'Construction', prevGrade: 'B', currGrade: 'C', date: '10 May 2026', impact: 'critical', exposure: 245, reason: 'Payment default on 3 trade facilities — 90+ DPD' },
  { customer: 'Mountain View Hotels Ltd.', sector: 'Hospitality', prevGrade: 'A', currGrade: 'B+', date: '09 May 2026', impact: 'high', exposure: 380, reason: 'Revenue decline 28% YoY — loan covenant breach' },
  { customer: 'Thimphu Traders Ltd', sector: 'Trading', prevGrade: 'B+', currGrade: 'B', date: '07 May 2026', impact: 'high', exposure: 112, reason: 'Turnover inconsistency — 2 consecutive quarters' },
  { customer: 'Phuentsholing SME Collective', sector: 'Retail', prevGrade: 'B', currGrade: 'C+', date: '05 May 2026', impact: 'high', exposure: 89, reason: 'Multiple EMI delays — salary disruption signals' },
  { customer: 'Karma Agro Processing', sector: 'Agriculture', prevGrade: 'A+', currGrade: 'A', date: '03 May 2026', impact: 'medium', exposure: 67, reason: 'Seasonal cash flow stress — harvest season delayed' },
  { customer: 'Wangchuk Engineering Works', sector: 'Manufacturing', prevGrade: 'B+', currGrade: 'B', date: '01 May 2026', impact: 'medium', exposure: 145, reason: 'Order book reduction — supply chain disruption' },
]

const IMPACT_STYLES: Record<CIBEntry['impact'], { chip: string; dot: string }> = {
  critical: { chip: 'bg-red-50 text-red-700 border border-red-100', dot: 'bg-red-500' },
  high:     { chip: 'bg-orange-50 text-orange-700 border border-orange-100', dot: 'bg-orange-400' },
  medium:   { chip: 'bg-yellow-50 text-yellow-700 border border-yellow-100', dot: 'bg-yellow-400' },
}

const GRADE_COLOR: Record<string, string> = {
  'A+': 'text-emerald-600', A: 'text-emerald-600',
  'B+': 'text-blue-600',    B: 'text-blue-600',
  'C+': 'text-orange-600',  C: 'text-red-600',
}

function CIBIntelligenceTab() {
  const critical = CIB_CHANGES.filter(c => c.impact === 'critical').length
  const high = CIB_CHANGES.filter(c => c.impact === 'high').length

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-50 rounded-lg flex items-center justify-center">
            <AlertTriangle size={13} className="text-violet-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">CIB Intelligence</h3>
            <p className="text-2xs text-slate-400">Credit Information Bureau grade changes · adverse flags</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {critical > 0 && (
            <span className="text-2xs bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded-full font-semibold">
              {critical} Critical
            </span>
          )}
          <span className="text-2xs bg-orange-50 text-orange-700 border border-orange-100 px-2 py-0.5 rounded-full font-semibold">
            {high} High Risk
          </span>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50/40">
        {[
          { label: 'New Adverse Flags', value: '8', color: 'text-red-600' },
          { label: 'Grade Downgrades', value: '6', color: 'text-orange-600' },
          { label: 'High Risk Flagged', value: '12', color: 'text-amber-600' },
          { label: 'Avg Grade Delta', value: '−1.2', color: 'text-slate-700' },
        ].map(s => (
          <div key={s.label} className="px-4 py-2.5 text-center">
            <p className={cn('text-base font-black tabular-nums', s.color)}>{s.value}</p>
            <p className="text-2xs text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Changes table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/30">
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Customer</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Grade Change</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Impact</th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold text-slate-500 uppercase tracking-wide">Exposure (M)</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Reason</th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold text-slate-500 uppercase tracking-wide">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {CIB_CHANGES.map((entry, i) => (
              <motion.tr
                key={entry.customer}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-slate-50/60 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3">
                  <p className="text-xs font-semibold text-slate-800">{entry.customer}</p>
                  <p className="text-2xs text-slate-400">{entry.sector}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className={cn('text-sm font-black tabular-nums', GRADE_COLOR[entry.prevGrade] ?? 'text-slate-600')}>
                      {entry.prevGrade}
                    </span>
                    <ArrowDown size={12} className="text-red-400" />
                    <span className={cn('text-sm font-black tabular-nums', GRADE_COLOR[entry.currGrade] ?? 'text-slate-600')}>
                      {entry.currGrade}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={cn('text-2xs font-semibold px-2 py-0.5 rounded-full capitalize', IMPACT_STYLES[entry.impact].chip)}>
                    {entry.impact}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-xs font-semibold text-slate-700 tabular-nums">BTN {entry.exposure}M</span>
                </td>
                <td className="px-4 py-3">
                  <p className="text-2xs text-slate-500 leading-relaxed max-w-[240px]">{entry.reason}</p>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-2xs text-slate-400 tabular-nums">{entry.date}</span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Workspace Component ─────────────────────────────────────────────────────

export default function MacroSentimentWorkspace({
  macroIndicators, macroLoading,
  rateShockScenarios, rateShockLoading,
  sectorStress, sectorStressLoading,
  salarySignals, salaryLoading,
  sentimentFeed, sentimentLoading,
  delay = 0,
}: Props) {
  const criticalStress = sectorStress.filter(s => s.severity === 'critical').length
  const negativeSentiment = sentimentFeed.filter(s => s.sentiment === 'negative').length

  const TABS = [
    { id: 'macro', label: 'Macro Indicators' },
    {
      id: 'sector-stress',
      label: 'Sector Stress',
      badge: criticalStress > 0 ? criticalStress : undefined,
      badgeColor: 'bg-red-100 text-red-700',
    },
    { id: 'salary', label: 'Salary Monitoring' },
    {
      id: 'sentiment',
      label: 'News Sentiment',
      badge: negativeSentiment > 0 ? negativeSentiment : undefined,
      badgeColor: 'bg-orange-100 text-orange-700',
    },
    { id: 'cib', label: 'CIB Intelligence' },
  ]

  return (
    <IntelligenceWorkspace
      title="Macro & Sentiment Intelligence"
      description="Macroeconomic indicators · rate stress simulation · sector signals · news sentiment · CIB intelligence"
      icon={Globe}
      iconBg="bg-sky-50"
      iconColor="text-sky-600"
      accentColor="#0EA5E9"
      tabs={TABS}
      defaultTab="macro"
      delay={delay}
    >
      {(activeTab) => {
        if (activeTab === 'macro')
          return (
            <div className="grid grid-cols-2 gap-4">
              <MacroMonitor indicators={macroIndicators} loading={macroLoading} />
              <RateShockSimulator scenarios={rateShockScenarios} loading={rateShockLoading} />
            </div>
          )
        if (activeTab === 'sector-stress')
          return <SectorStressCards signals={sectorStress} loading={sectorStressLoading} />
        if (activeTab === 'salary')
          return <SalaryMonitor signals={salarySignals} loading={salaryLoading} />
        if (activeTab === 'sentiment')
          return <SentimentFeed items={sentimentFeed} loading={sentimentLoading} />
        if (activeTab === 'cib')
          return <CIBIntelligenceTab />
        return null
      }}
    </IntelligenceWorkspace>
  )
}
