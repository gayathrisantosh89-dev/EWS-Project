export type RuleCategory = 'retail' | 'sme' | 'corporate' | 'cib' | 'macro' | 'sentiment' | 'fraud' | 'recovery'
export type RuleSeverity = 'critical' | 'high' | 'medium' | 'low'
export type RuleStatus = 'active' | 'inactive' | 'pending_approval' | 'draft' | 'testing' | 'archived'
export type ApprovalStatus = 'approved' | 'pending' | 'rejected' | 'draft'
export type ExecutionStatus = 'success' | 'failed' | 'partial' | 'skipped'

export interface RuleCondition {
  id: string
  dataSource: 'transactions' | 'loan_account' | 'cib_feed' | 'macro_feed' | 'salary_feed' | 'sentiment_feed' | 'internal'
  field: string
  operator: '>' | '<' | '>=' | '<=' | '==' | '!=' | 'increased_by' | 'decreased_by' | 'absent_for' | 'contains'
  value: string | number
  unit?: string
  logicGate?: 'AND' | 'OR'
}

export interface RuleAction {
  type: 'generate_alert' | 'escalate_case' | 'add_watchlist' | 'assign_risk_score' | 'notify_team' | 'trigger_review'
  severity?: RuleSeverity
  assignTo?: string
  message?: string
  scoreBoost?: number
}

export interface Rule {
  id: string
  name: string
  description: string
  category: RuleCategory
  severity: RuleSeverity
  status: RuleStatus
  approvalStatus: ApprovalStatus
  isAIGenerated: boolean
  triggerCount: number
  triggerFrequency: number    // avg triggers per month
  falsePositiveRate: number   // 0–100
  riskScoreWeightage: number  // 1–10
  executionLatency: number    // ms
  impactedCustomers: number
  exposureImpact: number      // BTN millions
  conditions: RuleCondition[]
  actions: RuleAction[]
  version: number
  tags: string[]
  createdAt: string
  lastModified: string
  lastModifiedBy: string
  approvedBy?: string
  lookbackPeriod: number      // days
  frequency: 'real-time' | 'daily' | 'weekly' | 'monthly' | 'event-driven'
  portfolioCoverage: number   // percentage
}

export interface ExecutionLog {
  id: string
  ruleId: string
  ruleName: string
  category: RuleCategory
  executedAt: string
  status: ExecutionStatus
  triggersGenerated: number
  falsePositives: number
  latency: number
  customersEvaluated: number
  executionType: 'scheduled' | 'manual' | 'event-triggered'
  errorMessage?: string
}

export interface ApprovalEntry {
  id: string
  ruleId: string
  ruleName: string
  category: RuleCategory
  severity: RuleSeverity
  currentStage: 'draft' | 'review' | 'risk_approval' | 'compliance_approval' | 'activated' | 'rejected'
  requestedBy: string
  reviewerName?: string
  submittedAt: string
  updatedAt?: string
  comments: string
  status: 'pending' | 'approved' | 'rejected' | 'needs_revision'
  priority: 'urgent' | 'standard'
  estimatedImpact: string
}

export interface RuleVersion {
  id: string
  ruleId: string
  ruleName: string
  version: number
  changedBy: string
  changedAt: string
  changeType: 'created' | 'threshold_change' | 'condition_added' | 'condition_removed' | 'status_change' | 'approved' | 'deactivated' | 'cloned'
  changeSummary: string
  previousValue?: string
  newValue?: string
}

export interface AIRecommendation {
  id: string
  type: 'new_rule' | 'threshold_adjustment' | 'overlap_detection' | 'false_positive_warning' | 'coverage_gap' | 'severity_adjustment'
  title: string
  description: string
  category: RuleCategory
  severity: RuleSeverity
  confidence: number        // 0–100
  portfolioImpact: string
  affectedRules?: string[]
  reasoning: string
  suggestedAction: string
  priority: 'high' | 'medium' | 'low'
  estimatedAlerts: number
  estimatedExposure: number // BTN millions
}

export interface RulePerformanceMetric {
  ruleId: string
  ruleName: string
  category: RuleCategory
  severity: RuleSeverity
  triggerCount: number
  truePositives: number
  falsePositives: number
  alertsGenerated: number
  casesOpened: number
  investigationSuccessRate: number
  averageLatency: number
  portfolioCoverage: number
  riskPredictionScore: number
  monthlyTrend: number[]
}

export interface CategoryStats {
  category: RuleCategory
  total: number
  active: number
  inactive: number
  pending: number
  triggerCount: number
  falsePositiveRate: number
  coveragePct: number
  topRule: string
}

export interface TriggerHeatmapCell {
  category: RuleCategory
  hour: number
  count: number
}
