import { useQuery } from '@tanstack/react-query'
import {
  RULES, EXECUTION_LOGS, APPROVAL_ENTRIES,
  VERSION_HISTORY, AI_RECOMMENDATIONS, PERFORMANCE_METRICS, CATEGORY_STATS,
} from '../data/rulesSeed'
import type { RuleCategory, RuleSeverity, RuleStatus } from '../types'

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export function useRules(filters?: { category?: RuleCategory; severity?: RuleSeverity; status?: RuleStatus; search?: string }) {
  return useQuery({
    queryKey: ['rules', filters],
    queryFn: async () => {
      await delay(300)
      let result = [...RULES]
      if (filters?.category) result = result.filter(r => r.category === filters.category)
      if (filters?.severity) result = result.filter(r => r.severity === filters.severity)
      if (filters?.status)   result = result.filter(r => r.status === filters.status)
      if (filters?.search) {
        const s = filters.search.toLowerCase()
        result = result.filter(r =>
          r.name.toLowerCase().includes(s) ||
          r.id.toLowerCase().includes(s) ||
          r.description.toLowerCase().includes(s) ||
          r.tags.some(t => t.includes(s))
        )
      }
      return result
    },
    staleTime: 60_000,
  })
}

export function useRuleById(id: string | null) {
  return useQuery({
    queryKey: ['rule', id],
    queryFn: async () => {
      await delay(150)
      return RULES.find(r => r.id === id) ?? null
    },
    enabled: !!id,
  })
}

export function useExecutionLogs() {
  return useQuery({
    queryKey: ['rules', 'execution-logs'],
    queryFn: async () => { await delay(250); return EXECUTION_LOGS },
    staleTime: 30_000,
  })
}

export function useApprovalEntries() {
  return useQuery({
    queryKey: ['rules', 'approvals'],
    queryFn: async () => { await delay(200); return APPROVAL_ENTRIES },
    staleTime: 30_000,
  })
}

export function useVersionHistory(ruleId?: string) {
  return useQuery({
    queryKey: ['rules', 'versions', ruleId],
    queryFn: async () => {
      await delay(200)
      return ruleId ? VERSION_HISTORY.filter(v => v.ruleId === ruleId) : VERSION_HISTORY
    },
    staleTime: 60_000,
  })
}

export function useAIRecommendations() {
  return useQuery({
    queryKey: ['rules', 'ai-recommendations'],
    queryFn: async () => { await delay(350); return AI_RECOMMENDATIONS },
    staleTime: 120_000,
  })
}

export function usePerformanceMetrics() {
  return useQuery({
    queryKey: ['rules', 'performance'],
    queryFn: async () => { await delay(300); return PERFORMANCE_METRICS },
    staleTime: 60_000,
  })
}

export function useCategoryStats() {
  return useQuery({
    queryKey: ['rules', 'category-stats'],
    queryFn: async () => { await delay(200); return CATEGORY_STATS },
    staleTime: 60_000,
  })
}

export function useRulesDashboardSummary() {
  return useQuery({
    queryKey: ['rules', 'dashboard-summary'],
    queryFn: async () => {
      await delay(250)
      const active    = RULES.filter(r => r.status === 'active').length
      const inactive  = RULES.filter(r => r.status === 'inactive').length
      const pending   = RULES.filter(r => r.status === 'pending_approval').length
      const testing   = RULES.filter(r => r.status === 'testing').length
      const draft     = RULES.filter(r => r.status === 'draft').length
      const aiRules   = RULES.filter(r => r.isAIGenerated).length
      const totalTriggers = RULES.reduce((s, r) => s + r.triggerCount, 0)
      const avgFP     = RULES.reduce((s, r) => s + r.falsePositiveRate, 0) / RULES.length
      const criticalActive = RULES.filter(r => r.severity === 'critical' && r.status === 'active').length
      return { total: RULES.length, active, inactive, pending, testing, draft, aiRules, totalTriggers, avgFP: Math.round(avgFP * 10) / 10, criticalActive }
    },
    staleTime: 60_000,
  })
}
