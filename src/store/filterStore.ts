import { create } from 'zustand'
import type { RiskLevel, LoanCategory, LoanClassification } from '@/types'

interface DateRange {
  from: string
  to: string
}

interface GlobalFilters {
  dateRange: DateRange
  branches: string[]
  riskLevels: RiskLevel[]
  loanCategories: LoanCategory[]
  classifications: LoanClassification[]
  searchQuery: string
}

interface FilterState {
  filters: GlobalFilters
  setDateRange: (range: DateRange) => void
  setBranches: (branches: string[]) => void
  setRiskLevels: (levels: RiskLevel[]) => void
  setLoanCategories: (cats: LoanCategory[]) => void
  setClassifications: (cls: LoanClassification[]) => void
  setSearchQuery: (q: string) => void
  resetFilters: () => void
}

const DEFAULT_FILTERS: GlobalFilters = {
  dateRange: {
    from: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    to: new Date().toISOString().slice(0, 10),
  },
  branches: [],
  riskLevels: [],
  loanCategories: [],
  classifications: [],
  searchQuery: '',
}

export const useFilterStore = create<FilterState>((set) => ({
  filters: DEFAULT_FILTERS,
  setDateRange: (range) => set(s => ({ filters: { ...s.filters, dateRange: range } })),
  setBranches: (branches) => set(s => ({ filters: { ...s.filters, branches } })),
  setRiskLevels: (riskLevels) => set(s => ({ filters: { ...s.filters, riskLevels } })),
  setLoanCategories: (loanCategories) => set(s => ({ filters: { ...s.filters, loanCategories } })),
  setClassifications: (classifications) => set(s => ({ filters: { ...s.filters, classifications } })),
  setSearchQuery: (searchQuery) => set(s => ({ filters: { ...s.filters, searchQuery } })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}))
