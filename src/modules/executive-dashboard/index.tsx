import { useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'

// Layer 1 — Executive Summary
import KPIRibbon from './components/zone-kpi/KPIRibbon'

// Layer 2 — Hero Intelligence
import PortfolioIntelligenceCenter from './components/zone-hero/PortfolioIntelligenceCenter'
import AIInsightRibbon from './components/AIInsightRibbon'

// Featured Analysis
import NPLTrendChart from './components/zone-portfolio/NPLTrendChart'

// Layer 3 — Analytical Workspaces
import PortfolioAnalyticsWorkspace from './components/workspaces/PortfolioAnalyticsWorkspace'
import MacroSentimentWorkspace from './components/workspaces/MacroSentimentWorkspace'
import OperationalWorkspace from './components/workspaces/OperationalWorkspace'
import RecoveryWorkspace from './components/workspaces/RecoveryWorkspace'

// Activity Feed + Header
import ActivityFeedPanel from './components/zone-activity/ActivityFeedPanel'
import DashboardHeader from './components/DashboardHeader'

// Data hooks
import {
  useDashboardKPIs, useNPLTrend, useRiskMigration, useSectorRisk, useBranchRisk,
  useMacroIndicators, useRateShock, useSalarySignals, useSectorStress, useSentimentFeed,
  useCriticalAlerts, useEscalatedCases, usePendingApprovals,
  useViableAccounts, useWillfulDefaulters, useCAPMonitoring, useObservationAccounts,
  useRecoveryPipeline, useKPISparklines,
} from './hooks/useDashboardData'

import type { ViableAccountSummary } from './types'

const EMPTY_VIABLE: ViableAccountSummary = {
  viable: 0, nonViable: 0, willfulDefaulter: 0, nonWillfulDefaulter: 0,
  viableExposure: 0, nonViableExposure: 0,
}

export default function ExecutiveDashboard() {
  const queryClient = useQueryClient()

  // Layer 1 data
  const { data: kpis, isLoading: kpisLoading, isFetching: kpisFetching } = useDashboardKPIs()
  const { data: sparklines, isLoading: sparklinesLoading } = useKPISparklines()

  // Featured chart
  const { data: nplTrend, isLoading: nplLoading } = useNPLTrend()

  // Portfolio workspace
  const { data: riskMigration, isLoading: migrationLoading } = useRiskMigration()
  const { data: sectorRisk,    isLoading: sectorRiskLoading } = useSectorRisk()
  const { data: branchRisk,    isLoading: branchRiskLoading } = useBranchRisk()

  // Macro & Sentiment workspace
  const { data: macroIndicators,    isLoading: macroLoading }        = useMacroIndicators()
  const { data: rateShockScenarios, isLoading: rateShockLoading }    = useRateShock()
  const { data: salarySignals,      isLoading: salaryLoading }       = useSalarySignals()
  const { data: sectorStress,       isLoading: sectorStressLoading } = useSectorStress()
  const { data: sentimentFeed,      isLoading: sentimentLoading }    = useSentimentFeed()

  // Operational workspace
  const { data: criticalAlerts,   isLoading: alertsLoading }    = useCriticalAlerts()
  const { data: escalatedCases,   isLoading: casesLoading }     = useEscalatedCases()
  const { data: pendingApprovals, isLoading: approvalsLoading } = usePendingApprovals()

  // Recovery workspace
  const { data: viableAccounts,      isLoading: viableLoading }  = useViableAccounts()
  const { data: willfulDefaulters,   isLoading: willfulLoading } = useWillfulDefaulters()
  const { data: capEntries,          isLoading: capLoading }     = useCAPMonitoring()
  const { data: observationAccounts, isLoading: obsLoading }     = useObservationAccounts()
  const { data: recoveryStages,      isLoading: recoveryLoading } = useRecoveryPipeline()

  function handleRefresh() {
    queryClient.invalidateQueries({ queryKey: ['dashboard'] })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* AI Insight Ribbon */}
      <AIInsightRibbon />

      {/* Filter + refresh header */}
      <DashboardHeader
        kpis={kpis}
        loading={kpisLoading}
        onRefresh={handleRefresh}
        isRefreshing={kpisFetching}
      />

      <div className="flex flex-1 min-h-0">
        {/* ── Main scrollable content ────────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto dashboard-bg">
          <div className="p-5 max-w-[1600px]">

            {/* ── Layer 1: Executive KPI Ribbon ────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-6"
            >
              {kpisLoading || sparklinesLoading ? (
                <div className="flex gap-3 overflow-x-hidden pb-1">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="flex-shrink-0 w-[232px] h-[164px] skeleton rounded-xl" />
                  ))}
                </div>
              ) : kpis && sparklines ? (
                <KPIRibbon kpis={kpis} sparklines={sparklines} loading={false} />
              ) : null}
            </motion.div>

            {/* ── Layer 2: Hero Intelligence Center ────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.4 }}
              className="mb-8"
            >
              <PortfolioIntelligenceCenter
                kpis={kpis ?? {
                  totalExposure: 0, criticalAlerts: 0, nplRatio: 0,
                  nplChange: 0, escalatedCases: 0,
                } as any}
                branches={branchRisk ?? []}
                loading={kpisLoading}
              />
            </motion.div>

            {/* ── Featured Analysis: NPL Trend ─────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.38 }}
              className="mb-8"
            >
              <NPLTrendChart data={nplTrend ?? []} loading={nplLoading} />
            </motion.div>

            {/* ── Layer 3: Analytical Workspaces ───────────────────────── */}

            <PortfolioAnalyticsWorkspace
              sectorRisk={sectorRisk ?? []}
              sectorRiskLoading={sectorRiskLoading}
              branchRisk={branchRisk ?? []}
              branchRiskLoading={branchRiskLoading}
              riskMigration={riskMigration ?? []}
              migrationLoading={migrationLoading}
              delay={0.1}
            />

            <MacroSentimentWorkspace
              macroIndicators={macroIndicators ?? []}
              macroLoading={macroLoading}
              rateShockScenarios={rateShockScenarios ?? []}
              rateShockLoading={rateShockLoading}
              sectorStress={sectorStress ?? []}
              sectorStressLoading={sectorStressLoading}
              salarySignals={salarySignals ?? []}
              salaryLoading={salaryLoading}
              sentimentFeed={sentimentFeed ?? []}
              sentimentLoading={sentimentLoading}
              delay={0.12}
            />

            <OperationalWorkspace
              criticalAlerts={criticalAlerts ?? []}
              alertsLoading={alertsLoading}
              escalatedCases={escalatedCases ?? []}
              casesLoading={casesLoading}
              pendingApprovals={pendingApprovals ?? []}
              approvalsLoading={approvalsLoading}
              delay={0.14}
            />

            <RecoveryWorkspace
              recoveryStages={recoveryStages ?? []}
              recoveryLoading={recoveryLoading}
              observationAccounts={observationAccounts ?? []}
              obsLoading={obsLoading}
              capEntries={capEntries ?? []}
              capLoading={capLoading}
              viableAccounts={viableAccounts ?? EMPTY_VIABLE}
              viableLoading={viableLoading}
              willfulDefaulters={willfulDefaulters ?? []}
              willfulLoading={willfulLoading}
              delay={0.16}
            />

            <div className="h-8" />
          </div>
        </main>

        {/* ── Live Activity Feed (contextual support panel) ─────────── */}
        <aside className="w-[300px] flex-shrink-0 overflow-hidden border-l border-slate-200">
          <ActivityFeedPanel />
        </aside>
      </div>
    </div>
  )
}
