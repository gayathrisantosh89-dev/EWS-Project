import { BellRing, Clock, Users, AlertOctagon } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import IntelligenceWorkspace from '../IntelligenceWorkspace'
import CriticalAlertsList from '../zone-alerts/CriticalAlertsList'
import EscalatedCases from '../zone-alerts/EscalatedCases'
import PendingApprovals from '../zone-alerts/PendingApprovals'
import type { CriticalAlert, EscalatedCase, PendingApproval } from '../../types'

interface Props {
  criticalAlerts: CriticalAlert[]
  alertsLoading: boolean
  escalatedCases: EscalatedCase[]
  casesLoading: boolean
  pendingApprovals: PendingApproval[]
  approvalsLoading: boolean
  delay?: number
}

// ─── SLA Monitoring Stub ─────────────────────────────────────────────────────

interface SLACase {
  caseRef: string
  customer: string
  assignedTo: string
  type: string
  dueDate: string
  daysOverdue: number
  priority: 'critical' | 'high' | 'medium'
}

const SLA_CASES: SLACase[] = [
  { caseRef: 'C-2024-0087', customer: 'Dorji Construction Pvt Ltd', assignedTo: 'Karma Wangchuk', type: 'NPL Investigation', dueDate: '18 Apr 2026', daysOverdue: 25, priority: 'critical' },
  { caseRef: 'C-2024-0092', customer: 'Mountain View Hotels Ltd.', assignedTo: 'Pema Dorji', type: 'Restructuring Review', dueDate: '22 Apr 2026', daysOverdue: 21, priority: 'critical' },
  { caseRef: 'C-2024-0101', customer: 'Thimphu Traders Ltd', assignedTo: 'Sonam Tenzin', type: 'CAP Compliance', dueDate: '28 Apr 2026', daysOverdue: 15, priority: 'critical' },
  { caseRef: 'C-2024-0115', customer: 'Phuentsholing SME Collective', assignedTo: 'Dechen Wangmo', type: 'Early Warning Review', dueDate: '02 May 2026', daysOverdue: 11, priority: 'high' },
  { caseRef: 'C-2024-0118', customer: 'Wangchuk Engineering', assignedTo: 'Karma Wangchuk', type: 'Observation Period', dueDate: '05 May 2026', daysOverdue: 8, priority: 'high' },
  { caseRef: 'C-2024-0124', customer: 'Deki Agriculture Co.', assignedTo: 'Rinzin Dorji', type: 'Stress Assessment', dueDate: '08 May 2026', daysOverdue: 5, priority: 'medium' },
  { caseRef: 'C-2024-0129', customer: 'Bjishong Tourism Corp', assignedTo: 'Pema Dorji', type: 'Credit Review', dueDate: '10 May 2026', daysOverdue: 3, priority: 'medium' },
]

const SLA_PRIORITY_STYLES: Record<SLACase['priority'], { row: string; badge: string }> = {
  critical: { row: 'bg-red-50/30 hover:bg-red-50/60', badge: 'bg-red-100 text-red-700' },
  high:     { row: 'bg-orange-50/20 hover:bg-orange-50/50', badge: 'bg-orange-100 text-orange-700' },
  medium:   { row: 'hover:bg-slate-50/60', badge: 'bg-yellow-100 text-yellow-700' },
}

function SLAMonitoringTab() {
  const totalBreached = SLA_CASES.length
  const critical = SLA_CASES.filter(c => c.priority === 'critical').length
  const avgDays = (SLA_CASES.reduce((s, c) => s + c.daysOverdue, 0) / totalBreached).toFixed(1)

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center">
            <Clock size={13} className="text-amber-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">SLA Breach Tracker</h3>
            <p className="text-2xs text-slate-400">Overdue investigations · aging analysis · priority queue</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xs bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded-full font-semibold">
            {critical} Critical SLA
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50/40">
        {[
          { label: 'Total SLA Breached', value: String(totalBreached), color: 'text-red-600' },
          { label: 'Avg Days Overdue', value: avgDays, color: 'text-orange-600' },
          { label: 'Critical Priority', value: String(critical), color: 'text-red-600' },
        ].map(s => (
          <div key={s.label} className="px-4 py-2.5 text-center">
            <p className={cn('text-xl font-black tabular-nums', s.color)}>{s.value}</p>
            <p className="text-2xs text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/30">
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Case</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Customer</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Assigned To</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Type</th>
              <th className="px-4 py-2.5 text-center text-2xs font-semibold text-slate-500 uppercase tracking-wide">Days Overdue</th>
              <th className="px-4 py-2.5 text-center text-2xs font-semibold text-slate-500 uppercase tracking-wide">Priority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {SLA_CASES.map((c, i) => (
              <motion.tr
                key={c.caseRef}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn('transition-colors cursor-pointer', SLA_PRIORITY_STYLES[c.priority].row)}
              >
                <td className="px-4 py-3">
                  <span className="text-2xs font-mono font-semibold text-slate-500">{c.caseRef}</span>
                </td>
                <td className="px-4 py-3">
                  <p className="text-xs font-semibold text-slate-800">{c.customer}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-xs text-slate-600">{c.assignedTo}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-2xs text-slate-500">{c.type}</p>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={cn(
                    'inline-flex items-center justify-center text-xs font-black tabular-nums w-9 h-6 rounded-lg',
                    c.daysOverdue >= 20 ? 'bg-red-100 text-red-700' :
                    c.daysOverdue >= 10 ? 'bg-orange-100 text-orange-700' :
                    'bg-yellow-100 text-yellow-700'
                  )}>
                    +{c.daysOverdue}d
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={cn('text-2xs font-semibold px-2 py-0.5 rounded-full capitalize', SLA_PRIORITY_STYLES[c.priority].badge)}>
                    {c.priority}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Investigator Queue Stub ──────────────────────────────────────────────────

interface Investigator {
  name: string
  role: string
  activeCases: number
  pendingReview: number
  closedThisWeek: number
  overdueSLA: number
  workloadPct: number
}

const INVESTIGATORS: Investigator[] = [
  { name: 'Karma Wangchuk',  role: 'Senior Risk Officer',    activeCases: 12, pendingReview: 5, closedThisWeek: 3, overdueSLA: 2, workloadPct: 92 },
  { name: 'Pema Dorji',      role: 'Risk Analyst',           activeCases: 9,  pendingReview: 3, closedThisWeek: 4, overdueSLA: 2, workloadPct: 75 },
  { name: 'Sonam Tenzin',    role: 'Risk Analyst',           activeCases: 8,  pendingReview: 4, closedThisWeek: 2, overdueSLA: 1, workloadPct: 68 },
  { name: 'Dechen Wangmo',   role: 'Credit Risk Officer',    activeCases: 11, pendingReview: 2, closedThisWeek: 5, overdueSLA: 1, workloadPct: 85 },
  { name: 'Rinzin Dorji',    role: 'Risk Analyst',           activeCases: 6,  pendingReview: 3, closedThisWeek: 3, overdueSLA: 0, workloadPct: 50 },
  { name: 'Ugyen Namgay',    role: 'Senior Risk Officer',    activeCases: 10, pendingReview: 4, closedThisWeek: 2, overdueSLA: 0, workloadPct: 80 },
  { name: 'Tshering Pelden', role: 'Regional Risk Manager',  activeCases: 7,  pendingReview: 2, closedThisWeek: 4, overdueSLA: 0, workloadPct: 58 },
  { name: 'Deki Lhamo',      role: 'Risk Analyst',           activeCases: 5,  pendingReview: 1, closedThisWeek: 6, overdueSLA: 0, workloadPct: 42 },
]

function InvestigatorQueueTab() {
  const overloaded = INVESTIGATORS.filter(i => i.workloadPct >= 80).length
  const totalActive = INVESTIGATORS.reduce((s, i) => s + i.activeCases, 0)
  const avgCases = (totalActive / INVESTIGATORS.length).toFixed(1)

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-50 rounded-lg flex items-center justify-center">
            <Users size={13} className="text-violet-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Investigator Queue</h3>
            <p className="text-2xs text-slate-400">Active caseload · workload distribution · SLA compliance</p>
          </div>
        </div>
        <span className="text-2xs bg-orange-50 text-orange-700 border border-orange-100 px-2 py-0.5 rounded-full font-semibold">
          {overloaded} Overloaded
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50/40">
        {[
          { label: 'Active Investigators', value: String(INVESTIGATORS.length), color: 'text-slate-700' },
          { label: 'Total Active Cases', value: String(totalActive), color: 'text-blue-600' },
          { label: 'Avg Cases / Officer', value: avgCases, color: 'text-slate-700' },
          { label: 'Capacity Overloaded', value: String(overloaded), color: 'text-orange-600' },
        ].map(s => (
          <div key={s.label} className="px-4 py-2.5 text-center">
            <p className={cn('text-xl font-black tabular-nums', s.color)}>{s.value}</p>
            <p className="text-2xs text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/30">
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Investigator</th>
              <th className="px-4 py-2.5 text-center text-2xs font-semibold text-slate-500 uppercase tracking-wide">Active</th>
              <th className="px-4 py-2.5 text-center text-2xs font-semibold text-slate-500 uppercase tracking-wide">Pending Review</th>
              <th className="px-4 py-2.5 text-center text-2xs font-semibold text-slate-500 uppercase tracking-wide">Closed This Week</th>
              <th className="px-4 py-2.5 text-center text-2xs font-semibold text-slate-500 uppercase tracking-wide">Overdue SLA</th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold text-slate-500 uppercase tracking-wide">Workload</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {INVESTIGATORS.map((inv, i) => (
              <motion.tr
                key={inv.name}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="hover:bg-slate-50/60 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3">
                  <p className="text-xs font-semibold text-slate-800">{inv.name}</p>
                  <p className="text-2xs text-slate-400">{inv.role}</p>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={cn(
                    'text-xs font-bold tabular-nums',
                    inv.activeCases >= 10 ? 'text-orange-600' : 'text-slate-700'
                  )}>
                    {inv.activeCases}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs text-slate-600 tabular-nums">{inv.pendingReview}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs text-emerald-600 font-semibold tabular-nums">{inv.closedThisWeek}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  {inv.overdueSLA > 0 ? (
                    <span className="text-xs font-bold text-red-600 tabular-nums">{inv.overdueSLA}</span>
                  ) : (
                    <span className="text-xs text-slate-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${inv.workloadPct}%` }}
                        transition={{ delay: 0.2 + i * 0.04, duration: 0.5 }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: inv.workloadPct >= 80 ? '#F97316' :
                            inv.workloadPct >= 60 ? '#EAB308' : '#22C55E',
                        }}
                      />
                    </div>
                    <span className="text-2xs font-semibold text-slate-500 tabular-nums w-7">{inv.workloadPct}%</span>
                  </div>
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

export default function OperationalWorkspace({
  criticalAlerts, alertsLoading,
  escalatedCases, casesLoading,
  pendingApprovals, approvalsLoading,
  delay = 0,
}: Props) {
  const criticalCount = criticalAlerts.filter(a => a.severity === 'critical').length
  const overdueEscalations = escalatedCases.filter(c => c.slaDaysOverdue > 0).length

  const TABS = [
    {
      id: 'alerts',
      label: 'Critical Alerts',
      badge: criticalCount > 0 ? criticalCount : undefined,
      badgeColor: 'bg-red-100 text-red-700',
    },
    {
      id: 'escalated',
      label: 'Escalated Cases',
      badge: overdueEscalations > 0 ? overdueEscalations : undefined,
      badgeColor: 'bg-orange-100 text-orange-700',
    },
    {
      id: 'sla',
      label: 'SLA Monitoring',
      badge: '7',
      badgeColor: 'bg-red-100 text-red-700',
    },
    { id: 'queue', label: 'Investigator Queue' },
    { id: 'approvals', label: 'Pending Approvals', badge: pendingApprovals.length, badgeColor: 'bg-amber-100 text-amber-700' },
  ]

  return (
    <IntelligenceWorkspace
      title="Operational Intelligence"
      description="Critical triggers · escalation queue · SLA compliance · investigator workload · pending approvals"
      icon={BellRing}
      iconBg="bg-red-50"
      iconColor="text-red-600"
      accentColor="#EF4444"
      tabs={TABS}
      defaultTab="alerts"
      delay={delay}
    >
      {(activeTab) => {
        if (activeTab === 'alerts')
          return <CriticalAlertsList alerts={criticalAlerts} loading={alertsLoading} />
        if (activeTab === 'escalated')
          return <EscalatedCases cases={escalatedCases} loading={casesLoading} />
        if (activeTab === 'sla')
          return <SLAMonitoringTab />
        if (activeTab === 'queue')
          return <InvestigatorQueueTab />
        if (activeTab === 'approvals')
          return <PendingApprovals approvals={pendingApprovals} loading={approvalsLoading} />
        return null
      }}
    </IntelligenceWorkspace>
  )
}
