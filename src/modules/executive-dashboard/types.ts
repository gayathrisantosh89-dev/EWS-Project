export interface DashboardKPIs {
  totalExposure: number
  totalExposureChange: number
  riskyExposure: number
  riskyExposurePct: number
  riskyExposureChange: number
  predictedNPA: number
  predictedNPAChange: number
  npaProbability: number
  activeAlerts: number
  criticalAlerts: number
  highAlerts: number
  alertChange: number
  activeCases: number
  escalatedCases: number
  pendingReviewCases: number
  caseChange: number
  observationAccounts3M: number
  observationAccounts6M: number
  observationBreaches: number
  restructuredCount: number
  restructuredExposure: number
  restructuringSuccess: number
  recoveryPipeline: number
  recoveryStages: number
  recoveryEfficiency: number
  nplRatio: number
  nplChange: number
  lastSync: string
}

export interface NPLTrendPoint {
  month: string
  performing: number
  watch: number
  subStandard: number
  doubtful: number
  loss: number
  total: number
}

export interface RiskMigrationStage {
  stage: string
  count: number
  exposure: number
  pct: number
  change: number
  color: string
}

export interface SectorRisk {
  id: string
  sector: string
  exposure: number
  nplRatio: number
  alertCount: number
  riskScore: number
  riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'watch'
  trend: 'up' | 'down' | 'stable'
  change: number
}

export interface BranchRisk {
  id: string
  branch: string
  district: string
  riskScore: number
  riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'watch'
  activeAlerts: number
  riskyExposure: number
  nplMovement: number
  totalExposure: number
  nplRatio: number
}

export interface MacroIndicator {
  id: string
  name: string
  value: number | string
  unit: string
  trend: 'up' | 'down' | 'stable'
  riskImpact: 'critical' | 'high' | 'medium' | 'low'
  change: number
  changeLabel: string
  description: string
}

export interface RateShockScenario {
  shock: string
  shockPct: number
  impactedBorrowers: number
  stressedEMIs: number
  vulnerableSectors: string[]
  projectedNPAIncrease: number
  additionalProvision: number
}

export interface SalarySignal {
  id: string
  type: 'stoppage' | 'delay' | 'reduction' | 'inconsistency'
  count: number
  exposure: number
  trend: 'up' | 'down' | 'stable'
  severity: 'critical' | 'high' | 'medium' | 'low'
  detail: string
}

export interface SectorStressSignal {
  id: string
  sector: string
  signal: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  impact: string
  affectedBorrowers: number
  affectedExposure: number
  date: string
}

export interface SentimentItem {
  id: string
  headline: string
  entity: string
  entityType: 'borrower' | 'sector' | 'macro' | 'policy'
  sentiment: 'positive' | 'negative' | 'neutral'
  score: number
  severity: 'critical' | 'high' | 'medium' | 'low'
  source: string
  date: string
  tags: string[]
}

export interface CriticalAlert {
  id: string
  customer: string
  customerType: string
  ruleTriggered: string
  severity: 'critical' | 'high' | 'medium'
  aiSummary: string
  triggeredAt: string
  loanAmount: number
  dpd: number
  branchName: string
  status: string
}

export interface EscalatedCase {
  id: string
  caseNumber: string
  customer: string
  severity: 'critical' | 'high' | 'medium'
  escalationLevel: number
  assignedTo: string
  slaDaysOverdue: number
  exposure: number
  openedDate: string
  lastActivity: string
}

export interface PendingApproval {
  id: string
  type: 'restructuring' | 'cap' | 'rule' | 'watchlist' | 'writeoff'
  title: string
  requestedBy: string
  requestedAt: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  amount?: number
  daysWaiting: number
}

export interface ViableAccountSummary {
  viable: number
  nonViable: number
  willfulDefaulter: number
  nonWillfulDefaulter: number
  viableExposure: number
  nonViableExposure: number
}

export interface WillfulDefaulterSignal {
  indicator: string
  count: number
  change: number
  severity: 'critical' | 'high' | 'medium' | 'low'
  icon: string
}

export interface CAPEntry {
  id: string
  customer: string
  totalMilestones: number
  completed: number
  overdue: number
  adherenceRate: number
  nextDeadline: string
  status: 'on_track' | 'at_risk' | 'breached'
  exposure: number
}

export interface ObservationAccount {
  id: string
  customer: string
  period: '3month' | '6month'
  daysRemaining: number
  riskLevel: 'critical' | 'high' | 'medium' | 'low'
  reDefaultRisk: number
  exposure: number
  lastPayment: string
  branch: string
}

export interface RecoveryStage {
  stage: string
  count: number
  exposure: number
  color: string
  pct: number
}

export interface ActivityEvent {
  id: string
  type: 'alert_triggered' | 'case_escalated' | 'risk_upgrade' | 'sentiment_detected' | 'cap_breach' | 'payment_received' | 'rule_fired' | 'cib_flag' | 'observation_breach' | 'recovery_update'
  title: string
  entity: string
  detail: string
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info'
  timestamp: string
  user?: string
}
