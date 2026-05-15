import { Shield, TrendingUp, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import IntelligenceWorkspace from '../IntelligenceWorkspace'
import RecoveryPipeline from '../zone-recovery/RecoveryPipeline'
import ObservationTracker from '../zone-recovery/ObservationTracker'
import CAPMonitoring from '../zone-recovery/CAPMonitoring'
import ViableAccountsChart from '../zone-recovery/ViableAccountsChart'
import WillfulDefaulterTracker from '../zone-recovery/WillfulDefaulterTracker'
import type {
  RecoveryStage, ObservationAccount, CAPEntry,
  ViableAccountSummary, WillfulDefaulterSignal,
} from '../../types'

interface Props {
  recoveryStages: RecoveryStage[]
  recoveryLoading: boolean
  observationAccounts: ObservationAccount[]
  obsLoading: boolean
  capEntries: CAPEntry[]
  capLoading: boolean
  viableAccounts: ViableAccountSummary
  viableLoading: boolean
  willfulDefaulters: WillfulDefaulterSignal[]
  willfulLoading: boolean
  delay?: number
}

// ─── Recovery Trends Stub ─────────────────────────────────────────────────────

interface MonthlyRecovery {
  month: string
  collected: number
  target: number
  pipeline: number
  newEntries: number
}

const MONTHLY_RECOVERY: MonthlyRecovery[] = [
  { month: 'Jun 25', collected: 87,  target: 95,  pipeline: 1840, newEntries: 12 },
  { month: 'Jul 25', collected: 102, target: 100, pipeline: 1790, newEntries: 9  },
  { month: 'Aug 25', collected: 91,  target: 105, pipeline: 1920, newEntries: 15 },
  { month: 'Sep 25', collected: 78,  target: 110, pipeline: 2050, newEntries: 18 },
  { month: 'Oct 25', collected: 115, target: 110, pipeline: 2010, newEntries: 11 },
  { month: 'Nov 25', collected: 124, target: 115, pipeline: 1960, newEntries: 8  },
  { month: 'Dec 25', collected: 138, target: 120, pipeline: 1880, newEntries: 7  },
  { month: 'Jan 26', collected: 109, target: 125, pipeline: 1940, newEntries: 14 },
  { month: 'Feb 26', collected: 142, target: 130, pipeline: 1890, newEntries: 10 },
  { month: 'Mar 26', collected: 156, target: 135, pipeline: 1830, newEntries: 9  },
  { month: 'Apr 26', collected: 131, target: 140, pipeline: 1920, newEntries: 13 },
  { month: 'May 26', collected: 148, target: 145, pipeline: 1870, newEntries: 6  },
]

function RecoveryTrendsTab() {
  const latest = MONTHLY_RECOVERY[MONTHLY_RECOVERY.length - 1]
  const prev = MONTHLY_RECOVERY[MONTHLY_RECOVERY.length - 2]
  const collectionDelta = latest.collected - prev.collected
  const ytdCollected = MONTHLY_RECOVERY.slice(-6).reduce((s, m) => s + m.collected, 0)
  const hitTarget = MONTHLY_RECOVERY.filter(m => m.collected >= m.target).length
  const maxBar = Math.max(...MONTHLY_RECOVERY.map(m => Math.max(m.collected, m.target)))

  return (
    <div className="space-y-4">
      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'May Recovery', value: `BTN ${latest.collected}M`, sub: `Target: BTN ${latest.target}M`, positive: latest.collected >= latest.target },
          { label: 'MoM Change', value: `${collectionDelta >= 0 ? '+' : ''}${collectionDelta}M`, sub: 'vs April 2026', positive: collectionDelta >= 0 },
          { label: '6M Collected', value: formatNu(ytdCollected * 1_000_000, true), sub: 'Cumulative H1 FY2026', positive: true },
          { label: 'Months on Target', value: `${hitTarget}/12`, sub: 'FY2026 target hit rate', positive: hitTarget >= 8 },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
            <p className="text-2xs text-slate-400 mb-1">{s.label}</p>
            <p className={cn('text-xl font-black tabular-nums', s.positive ? 'text-emerald-600' : 'text-red-600')}>
              {s.value}
            </p>
            <p className="text-2xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Collection bar chart */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Monthly Recovery Collection vs Target</h3>
            <p className="text-2xs text-slate-400">12-month trend · BTN Millions</p>
          </div>
          <div className="flex items-center gap-3 text-2xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-2 rounded-sm bg-emerald-500 inline-block" />
              <span className="text-slate-500">Collected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-px bg-slate-300 border-t-2 border-dashed border-slate-300 inline-block" />
              <span className="text-slate-500">Target</span>
            </div>
          </div>
        </div>
        <div className="flex items-end gap-2 h-40">
          {MONTHLY_RECOVERY.map((m, i) => {
            const collH = (m.collected / maxBar) * 100
            const targetH = (m.target / maxBar) * 100
            const hit = m.collected >= m.target
            return (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-0.5 group">
                <div className="relative w-full flex items-end" style={{ height: '120px' }}>
                  {/* Target line marker */}
                  <div
                    className="absolute left-0 right-0 border-t border-dashed border-slate-300"
                    style={{ bottom: `${targetH}%` }}
                  />
                  {/* Bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${collH}%` }}
                    transition={{ delay: 0.1 + i * 0.04, duration: 0.5, ease: 'easeOut' }}
                    className={cn(
                      'w-full rounded-t-sm transition-opacity',
                      hit ? 'bg-emerald-500 group-hover:bg-emerald-400' : 'bg-red-400 group-hover:bg-red-300'
                    )}
                  />
                </div>
                <span className="text-2xs text-slate-400 tabular-nums" style={{ fontSize: '9px' }}>
                  {m.month.split(' ')[0]}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Willful defaulter tracker */}
      <WillfulDefaulterTracker signals={[
        { indicator: 'Fund Diversion', count: 4, change: 1, severity: 'critical', icon: '💸' },
        { indicator: 'Business Inactivity', count: 7, change: 2, severity: 'high', icon: '🏢' },
        { indicator: 'Address Mismatch', count: 3, change: 0, severity: 'medium', icon: '📍' },
        { indicator: 'Contact Avoidance', count: 9, change: 3, severity: 'high', icon: '📵' },
        { indicator: 'Suspicious Withdrawals', count: 5, change: 1, severity: 'high', icon: '🏧' },
      ]} loading={false} />
    </div>
  )
}

// ─── Viable vs Non-Viable Tab ─────────────────────────────────────────────────

interface ViableTabProps {
  viableAccounts: ViableAccountSummary
  viableLoading: boolean
  willfulDefaulters: WillfulDefaulterSignal[]
  willfulLoading: boolean
}

function ViableNonViableTab({ viableAccounts, viableLoading, willfulDefaulters, willfulLoading }: ViableTabProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ViableAccountsChart data={viableAccounts} loading={viableLoading} />
      <WillfulDefaulterTracker signals={willfulDefaulters} loading={willfulLoading} />
    </div>
  )
}

// ─── Workspace Component ─────────────────────────────────────────────────────

export default function RecoveryWorkspace({
  recoveryStages, recoveryLoading,
  observationAccounts, obsLoading,
  capEntries, capLoading,
  viableAccounts, viableLoading,
  willfulDefaulters, willfulLoading,
  delay = 0,
}: Props) {
  const breachedObs = observationAccounts.filter(a => a.riskLevel === 'critical').length
  const overdueCAP = capEntries.filter(c => c.status === 'breached').length

  const TABS = [
    { id: 'pipeline', label: 'Recovery Pipeline' },
    {
      id: 'observation',
      label: 'Observation Monitoring',
      badge: breachedObs > 0 ? breachedObs : undefined,
      badgeColor: 'bg-red-100 text-red-700',
    },
    {
      id: 'cap',
      label: 'CAP Monitoring',
      badge: overdueCAP > 0 ? overdueCAP : undefined,
      badgeColor: 'bg-orange-100 text-orange-700',
    },
    { id: 'viable', label: 'Viable vs Non-Viable' },
    { id: 'trends', label: 'Recovery Trends' },
  ]

  return (
    <IntelligenceWorkspace
      title="Recovery & Rehabilitation Intelligence"
      description="Pipeline stages · observation monitoring · CAP compliance · account classification · recovery trends"
      icon={Shield}
      iconBg="bg-emerald-50"
      iconColor="text-emerald-600"
      accentColor="#10B981"
      tabs={TABS}
      defaultTab="pipeline"
      delay={delay}
    >
      {(activeTab) => {
        if (activeTab === 'pipeline')
          return <RecoveryPipeline stages={recoveryStages} loading={recoveryLoading} />
        if (activeTab === 'observation')
          return <ObservationTracker accounts={observationAccounts} loading={obsLoading} />
        if (activeTab === 'cap')
          return <CAPMonitoring entries={capEntries} loading={capLoading} />
        if (activeTab === 'viable')
          return (
            <ViableNonViableTab
              viableAccounts={viableAccounts}
              viableLoading={viableLoading}
              willfulDefaulters={willfulDefaulters}
              willfulLoading={willfulLoading}
            />
          )
        if (activeTab === 'trends')
          return <RecoveryTrendsTab />
        return null
      }}
    </IntelligenceWorkspace>
  )
}
