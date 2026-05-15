import { useQuery } from '@tanstack/react-query'
import {
  dashboardKPIs, nplTrend, riskMigration, sectorRisk, branchRisk,
  macroIndicators, rateShockScenarios, salarySignals, sectorStressSignals,
  sentimentFeed, criticalAlerts, escalatedCases, pendingApprovals,
  viableAccounts, willfulDefaulterSignals, capEntries, observationAccounts,
  recoveryPipeline, generateActivityFeed, kpiSparklines,
} from '../data/mockData'

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

function mkQuery<T>(key: string[], fn: () => Promise<T>, ms = 300) {
  return useQuery({ queryKey: key, queryFn: fn, staleTime: 1000 * 60 * 5 })
}

export function useDashboardKPIs() {
  return useQuery({
    queryKey: ['dashboard', 'kpis'],
    queryFn: async () => { await delay(280); return dashboardKPIs },
    staleTime: 1000 * 30,
  })
}

export function useNPLTrend() {
  return useQuery({
    queryKey: ['dashboard', 'npl-trend'],
    queryFn: async () => { await delay(350); return nplTrend },
  })
}

export function useRiskMigration() {
  return useQuery({
    queryKey: ['dashboard', 'risk-migration'],
    queryFn: async () => { await delay(300); return riskMigration },
  })
}

export function useSectorRisk() {
  return useQuery({
    queryKey: ['dashboard', 'sector-risk'],
    queryFn: async () => { await delay(320); return sectorRisk },
  })
}

export function useBranchRisk() {
  return useQuery({
    queryKey: ['dashboard', 'branch-risk'],
    queryFn: async () => { await delay(280); return branchRisk },
  })
}

export function useMacroIndicators() {
  return useQuery({
    queryKey: ['dashboard', 'macro'],
    queryFn: async () => { await delay(250); return macroIndicators },
  })
}

export function useRateShock() {
  return useQuery({
    queryKey: ['dashboard', 'rate-shock'],
    queryFn: async () => { await delay(200); return rateShockScenarios },
  })
}

export function useSalarySignals() {
  return useQuery({
    queryKey: ['dashboard', 'salary'],
    queryFn: async () => { await delay(220); return salarySignals },
  })
}

export function useSectorStress() {
  return useQuery({
    queryKey: ['dashboard', 'sector-stress'],
    queryFn: async () => { await delay(240); return sectorStressSignals },
  })
}

export function useSentimentFeed() {
  return useQuery({
    queryKey: ['dashboard', 'sentiment'],
    queryFn: async () => { await delay(260); return sentimentFeed },
    refetchInterval: 1000 * 60 * 2,
  })
}

export function useCriticalAlerts() {
  return useQuery({
    queryKey: ['dashboard', 'critical-alerts'],
    queryFn: async () => { await delay(300); return criticalAlerts },
    refetchInterval: 1000 * 60,
  })
}

export function useEscalatedCases() {
  return useQuery({
    queryKey: ['dashboard', 'escalated-cases'],
    queryFn: async () => { await delay(280); return escalatedCases },
  })
}

export function usePendingApprovals() {
  return useQuery({
    queryKey: ['dashboard', 'approvals'],
    queryFn: async () => { await delay(220); return pendingApprovals },
  })
}

export function useViableAccounts() {
  return useQuery({
    queryKey: ['dashboard', 'viable'],
    queryFn: async () => { await delay(250); return viableAccounts },
  })
}

export function useWillfulDefaulters() {
  return useQuery({
    queryKey: ['dashboard', 'willful'],
    queryFn: async () => { await delay(230); return willfulDefaulterSignals },
  })
}

export function useCAPMonitoring() {
  return useQuery({
    queryKey: ['dashboard', 'cap'],
    queryFn: async () => { await delay(260); return capEntries },
  })
}

export function useObservationAccounts() {
  return useQuery({
    queryKey: ['dashboard', 'observation'],
    queryFn: async () => { await delay(240); return observationAccounts },
  })
}

export function useRecoveryPipeline() {
  return useQuery({
    queryKey: ['dashboard', 'recovery'],
    queryFn: async () => { await delay(270); return recoveryPipeline },
  })
}

export function useActivityFeed() {
  return useQuery({
    queryKey: ['dashboard', 'activity'],
    queryFn: async () => { await delay(180); return generateActivityFeed() },
    refetchInterval: 1000 * 30,
  })
}

export function useKPISparklines() {
  return useQuery({
    queryKey: ['dashboard', 'sparklines'],
    queryFn: async () => { await delay(150); return kpiSparklines },
  })
}
