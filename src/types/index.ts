// ─── Risk & Severity ─────────────────────────────────────────────────────────

export type RiskLevel = 'critical' | 'high' | 'medium' | 'low' | 'watch'
export type AlertStatus = 'open' | 'acknowledged' | 'escalated' | 'resolved' | 'closed'
export type CaseStatus = 'active' | 'under_review' | 'escalated' | 'resolved' | 'closed'
export type LoanClassification = 'standard' | 'watch' | 'sub_standard' | 'doubtful' | 'loss'
export type LoanCategory = 'retail' | 'sme' | 'corporate' | 'agriculture' | 'housing'
export type AlertType =
  | 'payment_default'
  | 'balance_deterioration'
  | 'behavioral_anomaly'
  | 'macro_trigger'
  | 'sentiment_alert'
  | 'cib_flag'
  | 'fraud_indicator'
  | 'sector_risk'
  | 'geographic_risk'
  | 'restructuring_breach'
  | 'observation_breach'
  | 'recovery_stall'

// ─── Core Entities ────────────────────────────────────────────────────────────

export interface Branch {
  id: string
  code: string
  name: string
  district: string
  dzongkhag: string
  type: 'main' | 'branch' | 'extension'
}

export interface Customer {
  id: string
  cif: string
  name: string
  type: 'individual' | 'sme' | 'corporate'
  segment: LoanCategory
  branch: string
  branchId: string
  riskScore: number
  riskLevel: RiskLevel
  classification: LoanClassification
  totalExposure: number
  nplAmount: number
  isWatchlisted: boolean
  isWillfulDefaulter: boolean
  lastActivity: string
  relationshipManager: string
  mobile?: string
  cibScore?: number
}

export interface Loan {
  id: string
  accountNumber: string
  customerId: string
  customerName: string
  product: string
  category: LoanCategory
  sanctionedAmount: number
  outstandingAmount: number
  overdueAmount: number
  dpd: number
  classification: LoanClassification
  interestRate: number
  tenureMonths: number
  disbursedDate: string
  maturityDate: string
  branchId: string
  branchName: string
  rmId: string
  rmName: string
  lastPaymentDate?: string
  nextPaymentDate?: string
  isRestructured: boolean
  isNPL: boolean
  provisionRequired: number
}

export interface Alert {
  id: string
  alertCode: string
  type: AlertType
  severity: RiskLevel
  status: AlertStatus
  customerId: string
  customerName: string
  loanId?: string
  loanAccount?: string
  branchId: string
  branchName: string
  title: string
  description: string
  triggerValue: number | string
  threshold: number | string
  unit?: string
  triggeredAt: string
  acknowledgedAt?: string
  resolvedAt?: string
  assignedTo?: string
  recommendedAction: string
  aiSummary?: string
  trendDirection: 'deteriorating' | 'stable' | 'improving'
  historicalComparison?: string
  ruleId: string
  ruleName: string
}

export interface Case {
  id: string
  caseNumber: string
  title: string
  status: CaseStatus
  severity: RiskLevel
  customerId: string
  customerName: string
  loans: string[]
  totalExposure: number
  openedDate: string
  targetResolutionDate?: string
  resolvedDate?: string
  assignedTo: string
  team: string
  branchId: string
  branchName: string
  lastActivity: string
  notes: string
  escalationLevel: 0 | 1 | 2 | 3
  isRegulatory: boolean
  restructuringApplicable: boolean
}

export interface Rule {
  id: string
  code: string
  name: string
  description: string
  category: 'retail' | 'sme' | 'corporate' | 'transactional' | 'behavioral' | 'macro' | 'micro' | 'sentiment' | 'fraud' | 'cib' | 'sector' | 'geographic' | 'recovery'
  severity: RiskLevel
  isActive: boolean
  conditions: RuleCondition[]
  actions: string[]
  triggeredCount: number
  lastTriggered?: string
  createdBy: string
  createdAt: string
  version: number
}

export interface RuleCondition {
  field: string
  operator: 'gt' | 'lt' | 'gte' | 'lte' | 'eq' | 'neq' | 'contains' | 'trend_up' | 'trend_down'
  value: number | string
  unit?: string
}

// ─── Dashboard KPI ────────────────────────────────────────────────────────────

export interface KPIMetric {
  label: string
  value: number | string
  previousValue?: number | string
  change?: number
  changeType?: 'increase' | 'decrease' | 'neutral'
  unit?: string
  format?: 'currency' | 'percent' | 'number' | 'text'
  riskLevel?: RiskLevel
  subtitle?: string
}

export interface TrendDataPoint {
  period: string
  value: number
  benchmark?: number
  label?: string
}

// ─── API Response wrappers ────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, string>
}

// ─── User / Auth ──────────────────────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'risk_officer' | 'relationship_manager' | 'branch_manager' | 'executive'
  branch?: string
  permissions: string[]
  avatar?: string
  lastLogin: string
}

// ─── Macro / Sentiment ────────────────────────────────────────────────────────

export interface MacroIndicator {
  id: string
  name: string
  category: 'gdp' | 'inflation' | 'interest_rate' | 'exchange_rate' | 'sector' | 'employment'
  currentValue: number
  previousValue: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  riskImpact: RiskLevel
  updatedAt: string
  source: string
}

export interface SentimentIndicator {
  id: string
  sector: string
  score: number           // -100 to +100
  trend: 'positive' | 'negative' | 'neutral'
  signalCount: number
  sources: string[]
  updatedAt: string
  summary: string
}
