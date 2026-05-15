import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  LayoutDashboard, BookOpen, Wand2, FlaskConical,
  GitBranch, Activity, Clock, Sparkles, BarChart3,
  ChevronRight, Shield,
} from 'lucide-react'
import { useRulesDashboardSummary } from './hooks/useRulesData'

import RulesDashboard           from './components/workspaces/RulesDashboard'
import RulesLibrary             from './components/workspaces/RulesLibrary'
import RuleBuilderStudio        from './components/workspaces/RuleBuilderStudio'
import RuleSimulationLab        from './components/workspaces/RuleSimulationLab'
import RuleApprovalWorkflow     from './components/workspaces/RuleApprovalWorkflow'
import RuleExecutionMonitoring  from './components/workspaces/RuleExecutionMonitoring'
import RuleVersioningAudit      from './components/workspaces/RuleVersioningAudit'
import AIRuleRecommendations    from './components/workspaces/AIRuleRecommendations'
import RulePerformanceAnalytics from './components/workspaces/RulePerformanceAnalytics'

type WorkspaceId =
  | 'dashboard' | 'library' | 'builder' | 'simulation'
  | 'approval' | 'execution' | 'versioning'
  | 'ai-recommendations' | 'performance'

interface NavItem {
  id: WorkspaceId
  label: string
  icon: React.ElementType
  badge?: string | number
  badgeColor?: string
  group: 'intelligence' | 'configuration' | 'governance' | 'analytics'
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',         label: 'Rule Intelligence',    icon: LayoutDashboard, group: 'intelligence' },
  { id: 'library',           label: 'Rule Library',         icon: BookOpen,        group: 'intelligence' },
  { id: 'builder',           label: 'Rule Builder Studio',  icon: Wand2,           group: 'configuration' },
  { id: 'simulation',        label: 'Simulation Lab',       icon: FlaskConical,    group: 'configuration' },
  { id: 'approval',          label: 'Approval Workflow',    icon: GitBranch,       badge: 4, badgeColor: 'bg-amber-500', group: 'governance' },
  { id: 'execution',         label: 'Execution Monitor',    icon: Activity,        group: 'governance' },
  { id: 'versioning',        label: 'Versioning & Audit',   icon: Clock,           group: 'governance' },
  { id: 'ai-recommendations',label: 'Rule Recommendations', icon: Sparkles,        badge: 8, badgeColor: 'bg-blue-500', group: 'analytics' },
  { id: 'performance',       label: 'Performance Analytics',icon: BarChart3,       group: 'analytics' },
]

const GROUPS = [
  { key: 'intelligence',  label: 'Intelligence' },
  { key: 'configuration', label: 'Configuration' },
  { key: 'governance',    label: 'Governance' },
  { key: 'analytics',     label: 'Analytics' },
] as const

export default function RulesEngine() {
  const [activeWs, setActiveWs] = useState<WorkspaceId>('dashboard')
  const { data: summary } = useRulesDashboardSummary()

  return (
    <div className="flex h-full overflow-hidden bg-slate-50">
      {/* ── Left Navigation Panel ──────────────────────────────────────────── */}
      <aside className="w-[220px] flex-shrink-0 flex flex-col bg-white border-r border-slate-200 overflow-y-auto">
        {/* Module Header */}
        <div className="px-4 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-800 leading-tight">Rules Engine</div>
              <div className="text-[10px] text-slate-400 leading-tight">Intelligence Core</div>
            </div>
          </div>
          {summary && (
            <div className="grid grid-cols-2 gap-1">
              <div className="bg-slate-50 rounded-md px-2 py-1.5 text-center">
                <div className="text-[13px] font-bold text-slate-800">{summary.active}</div>
                <div className="text-[9px] text-slate-400 uppercase tracking-wide">Active</div>
              </div>
              <div className="bg-amber-50 rounded-md px-2 py-1.5 text-center">
                <div className="text-[13px] font-bold text-amber-700">{summary.pending}</div>
                <div className="text-[9px] text-amber-500 uppercase tracking-wide">Pending</div>
              </div>
            </div>
          )}
        </div>

        {/* Nav Groups */}
        <nav className="flex-1 px-2 py-3 space-y-4">
          {GROUPS.map(group => {
            const items = NAV_ITEMS.filter(n => n.group === group.key)
            return (
              <div key={group.key}>
                <div className="px-2 mb-1 text-[9.5px] font-semibold text-slate-400 uppercase tracking-widest">
                  {group.label}
                </div>
                <div className="space-y-0.5">
                  {items.map(item => {
                    const active = activeWs === item.id
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveWs(item.id)}
                        className={[
                          'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all duration-150',
                          active
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800',
                        ].join(' ')}
                      >
                        <item.icon className={['w-3.5 h-3.5 flex-shrink-0', active ? 'text-indigo-600' : 'text-slate-400'].join(' ')} />
                        <span className="text-[12px] font-medium flex-1 truncate">{item.label}</span>
                        {item.badge !== undefined && (
                          <span className={`text-[10px] font-bold text-white px-1.5 py-0.5 rounded-full ${item.badgeColor ?? 'bg-slate-400'}`}>
                            {item.badge}
                          </span>
                        )}
                        {active && <ChevronRight className="w-3 h-3 text-indigo-400 flex-shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-100">
          <div className="text-[10px] text-slate-400">
            {summary?.total ?? 155} rules · {summary?.aiRules ?? 7} intelligence-assisted
          </div>
        </div>
      </aside>

      {/* ── Workspace Content ──────────────────────────────────────────────── */}
      <main className="flex-1 min-w-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWs}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="h-full"
          >
            {activeWs === 'dashboard'          && <RulesDashboard />}
            {activeWs === 'library'            && <RulesLibrary />}
            {activeWs === 'builder'            && <RuleBuilderStudio />}
            {activeWs === 'simulation'         && <RuleSimulationLab />}
            {activeWs === 'approval'           && <RuleApprovalWorkflow />}
            {activeWs === 'execution'          && <RuleExecutionMonitoring />}
            {activeWs === 'versioning'         && <RuleVersioningAudit />}
            {activeWs === 'ai-recommendations' && <AIRuleRecommendations />}
            {activeWs === 'performance'        && <RulePerformanceAnalytics />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
