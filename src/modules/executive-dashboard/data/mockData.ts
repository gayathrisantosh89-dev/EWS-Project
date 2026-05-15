import type {
  DashboardKPIs, NPLTrendPoint, RiskMigrationStage, SectorRisk, BranchRisk,
  MacroIndicator, RateShockScenario, SalarySignal, SectorStressSignal,
  SentimentItem, CriticalAlert, EscalatedCase, PendingApproval,
  ViableAccountSummary, WillfulDefaulterSignal, CAPEntry, ObservationAccount,
  RecoveryStage, ActivityEvent,
} from '../types'

// ─── Dashboard KPIs ───────────────────────────────────────────────────────────

export const dashboardKPIs: DashboardKPIs = {
  totalExposure: 14_820_000_000,
  totalExposureChange: 4.2,
  riskyExposure: 2_347_000_000,
  riskyExposurePct: 15.8,
  riskyExposureChange: 1.4,
  predictedNPA: 1_847_000_000,
  predictedNPAChange: 8.2,
  npaProbability: 72,
  activeAlerts: 127,
  criticalAlerts: 14,
  highAlerts: 38,
  alertChange: 12,
  activeCases: 89,
  escalatedCases: 12,
  pendingReviewCases: 31,
  caseChange: -5,
  observationAccounts3M: 18,
  observationAccounts6M: 16,
  observationBreaches: 3,
  restructuredCount: 67,
  restructuredExposure: 4_218_000_000,
  restructuringSuccess: 58,
  recoveryPipeline: 892_000_000,
  recoveryStages: 7,
  recoveryEfficiency: 34,
  nplRatio: 4.82,
  nplChange: 0.23,
  lastSync: new Date().toISOString(),
}

// ─── NPL Trend (12 months) ────────────────────────────────────────────────────

export const nplTrend: NPLTrendPoint[] = [
  { month: 'Jun 25', performing: 13_100, watch: 820, subStandard: 320, doubtful: 180, loss: 95, total: 14_515 },
  { month: 'Jul 25', performing: 13_050, watch: 870, subStandard: 340, doubtful: 190, loss: 98, total: 14_548 },
  { month: 'Aug 25', performing: 13_020, watch: 910, subStandard: 355, doubtful: 198, loss: 102, total: 14_585 },
  { month: 'Sep 25', performing: 12_980, watch: 950, subStandard: 370, doubtful: 205, loss: 108, total: 14_613 },
  { month: 'Oct 25', performing: 12_940, watch: 990, subStandard: 385, doubtful: 215, loss: 112, total: 14_642 },
  { month: 'Nov 25', performing: 12_890, watch: 1_030, subStandard: 402, doubtful: 224, loss: 118, total: 14_664 },
  { month: 'Dec 25', performing: 12_850, watch: 1_060, subStandard: 418, doubtful: 232, loss: 122, total: 14_682 },
  { month: 'Jan 26', performing: 12_820, watch: 1_090, subStandard: 430, doubtful: 240, loss: 128, total: 14_708 },
  { month: 'Feb 26', performing: 12_790, watch: 1_110, subStandard: 445, doubtful: 248, loss: 132, total: 14_725 },
  { month: 'Mar 26', performing: 12_760, watch: 1_130, subStandard: 460, doubtful: 255, loss: 138, total: 14_743 },
  { month: 'Apr 26', performing: 12_730, watch: 1_150, subStandard: 472, doubtful: 262, loss: 144, total: 14_758 },
  { month: 'May 26', performing: 12_700, watch: 1_174, subStandard: 485, doubtful: 270, loss: 191, total: 14_820 },
]

// ─── Risk Migration Funnel ────────────────────────────────────────────────────

export const riskMigration: RiskMigrationStage[] = [
  { stage: 'Performing', count: 4_812, exposure: 12_700, pct: 85.7, change: -0.8, color: '#22C55E' },
  { stage: 'Early Stress', count: 486, exposure: 1_174, pct: 7.9, change: 0.6, color: '#84CC16' },
  { stage: 'Watchlist', count: 218, exposure: 461, pct: 3.1, change: 0.3, color: '#EAB308' },
  { stage: 'Sub-Standard', count: 97, exposure: 485, pct: 1.8, change: 0.2, color: '#F97316' },
  { stage: 'Doubtful', count: 54, exposure: 270, pct: 1.0, change: 0.1, color: '#EF4444' },
  { stage: 'Loss', count: 38, exposure: 191, pct: 0.5, change: 0.0, color: '#991B1B' },
]

// ─── Sector Risk ──────────────────────────────────────────────────────────────

export const sectorRisk: SectorRisk[] = [
  { id: 'CON', sector: 'Construction', exposure: 3_240, nplRatio: 8.4, alertCount: 28, riskScore: 81, riskLevel: 'critical', trend: 'up', change: 1.8 },
  { id: 'TRS', sector: 'Tourism', exposure: 2_180, nplRatio: 6.1, alertCount: 18, riskScore: 67, riskLevel: 'high', trend: 'up', change: 2.3 },
  { id: 'AGR', sector: 'Agriculture', exposure: 1_650, nplRatio: 4.8, alertCount: 12, riskScore: 52, riskLevel: 'medium', trend: 'up', change: 0.8 },
  { id: 'RTL', sector: 'Retail Trade', exposure: 1_420, nplRatio: 3.2, alertCount: 9, riskScore: 44, riskLevel: 'medium', trend: 'stable', change: 0.1 },
  { id: 'HSG', sector: 'Housing', exposure: 2_890, nplRatio: 2.1, alertCount: 7, riskScore: 31, riskLevel: 'low', trend: 'down', change: -0.3 },
  { id: 'MFG', sector: 'Manufacturing', exposure: 980, nplRatio: 5.7, alertCount: 14, riskScore: 61, riskLevel: 'high', trend: 'up', change: 1.2 },
  { id: 'HOS', sector: 'Hospitality', exposure: 870, nplRatio: 7.8, alertCount: 16, riskScore: 74, riskLevel: 'high', trend: 'up', change: 3.1 },
  { id: 'TRD', sector: 'Trading', exposure: 760, nplRatio: 3.8, alertCount: 8, riskScore: 42, riskLevel: 'medium', trend: 'stable', change: 0.2 },
  { id: 'EDU', sector: 'Education', exposure: 430, nplRatio: 1.5, alertCount: 3, riskScore: 22, riskLevel: 'low', trend: 'down', change: -0.4 },
]

// ─── Branch Risk ──────────────────────────────────────────────────────────────

export const branchRisk: BranchRisk[] = [
  { id: 'THM', branch: 'Thimphu Main', district: 'Thimphu', riskScore: 74, riskLevel: 'high', activeAlerts: 34, riskyExposure: 624, totalExposure: 3_840, nplRatio: 5.8, nplMovement: 0.6 },
  { id: 'PHL', branch: 'Phuentsholing', district: 'Chukha', riskScore: 68, riskLevel: 'high', activeAlerts: 22, riskyExposure: 410, totalExposure: 2_260, nplRatio: 6.2, nplMovement: 0.9 },
  { id: 'PSG', branch: 'Paro Showgaon', district: 'Paro', riskScore: 55, riskLevel: 'medium', activeAlerts: 15, riskyExposure: 218, totalExposure: 1_480, nplRatio: 3.9, nplMovement: 0.3 },
  { id: 'THC', branch: 'Thimphu Chang Lam', district: 'Thimphu', riskScore: 52, riskLevel: 'medium', activeAlerts: 12, riskyExposure: 192, totalExposure: 1_320, nplRatio: 4.1, nplMovement: 0.4 },
  { id: 'SMD', branch: 'Samdrup Jongkhar', district: 'Samdrup Jongkhar', riskScore: 81, riskLevel: 'critical', activeAlerts: 18, riskyExposure: 284, totalExposure: 980, nplRatio: 9.1, nplMovement: 1.8 },
  { id: 'GYP', branch: 'Gelephu', district: 'Sarpang', riskScore: 44, riskLevel: 'medium', activeAlerts: 8, riskyExposure: 124, totalExposure: 820, nplRatio: 3.2, nplMovement: 0.1 },
  { id: 'MNG', branch: 'Monggar', district: 'Monggar', riskScore: 38, riskLevel: 'medium', activeAlerts: 6, riskyExposure: 98, totalExposure: 640, nplRatio: 2.8, nplMovement: 0.2 },
  { id: 'PNK', branch: 'Punakha', district: 'Punakha', riskScore: 29, riskLevel: 'low', activeAlerts: 4, riskyExposure: 64, totalExposure: 520, nplRatio: 1.9, nplMovement: -0.1 },
  { id: 'WPL', branch: 'Wangduephodrang', district: 'Wangduephodrang', riskScore: 33, riskLevel: 'low', activeAlerts: 3, riskyExposure: 58, totalExposure: 480, nplRatio: 2.4, nplMovement: 0.0 },
  { id: 'BMS', branch: 'Bumthang', district: 'Bumthang', riskScore: 24, riskLevel: 'low', activeAlerts: 2, riskyExposure: 42, totalExposure: 380, nplRatio: 1.6, nplMovement: -0.2 },
]

// ─── Macro Indicators ─────────────────────────────────────────────────────────

export const macroIndicators: MacroIndicator[] = [
  { id: 'INF', name: 'Inflation Rate', value: 6.8, unit: '%', trend: 'up', riskImpact: 'high', change: 0.4, changeLabel: '+0.4pp MoM', description: 'Consumer price inflation exceeds RMA target of 5%. Elevated import costs driving stress.' },
  { id: 'PLR', name: 'Policy Rate', value: 7.5, unit: '%', trend: 'up', riskImpact: 'high', change: 0.25, changeLabel: '+25bps last quarter', description: 'RMA raised policy rate. Borrower EMI stress increasing across retail and SME portfolios.' },
  { id: 'GDP', name: 'GDP Growth', value: 4.2, unit: '%', trend: 'down', riskImpact: 'medium', change: -1.1, changeLabel: '-1.1pp YoY', description: 'Growth deceleration from 5.3% prior year. Construction and tourism sector drag.' },
  { id: 'BTN', name: 'BTN/INR Parity', value: '1:1', unit: '', trend: 'stable', riskImpact: 'low', change: 0, changeLabel: 'Pegged, stable', description: 'Ngultrum maintains INR parity. No FX risk for domestic BTN borrowers.' },
  { id: 'UNP', name: 'Unemployment', value: 5.4, unit: '%', trend: 'up', riskImpact: 'medium', change: 0.7, changeLabel: '+0.7pp QoQ', description: 'Youth unemployment at 12.8%. Retail borrower income risk increasing.' },
  { id: 'SSI', name: 'Sector Slowdown Index', value: 62, unit: '/100', trend: 'up', riskImpact: 'critical', change: 8, changeLabel: '+8pts QoQ', description: 'Composite index signals broad sector stress. Construction at 78, Tourism at 71.' },
]

// ─── Rate Shock Scenarios ─────────────────────────────────────────────────────

export const rateShockScenarios: RateShockScenario[] = [
  { shock: '+1%', shockPct: 1, impactedBorrowers: 1_240, stressedEMIs: 3_820, vulnerableSectors: ['Construction', 'SME', 'Housing'], projectedNPAIncrease: 280, additionalProvision: 140 },
  { shock: '+2%', shockPct: 2, impactedBorrowers: 2_860, stressedEMIs: 8_450, vulnerableSectors: ['Construction', 'SME', 'Housing', 'Tourism', 'Manufacturing'], projectedNPAIncrease: 720, additionalProvision: 360 },
  { shock: '+3%', shockPct: 3, impactedBorrowers: 4_120, stressedEMIs: 12_800, vulnerableSectors: ['All Sectors'], projectedNPAIncrease: 1_480, additionalProvision: 740 },
]

// ─── Salary Signals ───────────────────────────────────────────────────────────

export const salarySignals: SalarySignal[] = [
  { id: 'SS1', type: 'stoppage', count: 34, exposure: 124, trend: 'up', severity: 'critical', detail: 'No salary credit for 3+ consecutive months' },
  { id: 'SS2', type: 'delay', count: 128, exposure: 342, trend: 'up', severity: 'high', detail: 'Salary delayed by 15+ days' },
  { id: 'SS3', type: 'reduction', count: 87, exposure: 218, trend: 'stable', severity: 'medium', detail: 'Salary reduced >30% from baseline' },
  { id: 'SS4', type: 'inconsistency', count: 210, exposure: 580, trend: 'up', severity: 'medium', detail: 'Irregular salary pattern detected' },
]

// ─── Sector Stress Signals ────────────────────────────────────────────────────

export const sectorStressSignals: SectorStressSignal[] = [
  { id: 'STS1', sector: 'Construction', signal: 'Contractor payment delays — 14 large projects halted', severity: 'critical', impact: 'BTN 2.4B exposure at risk', affectedBorrowers: 142, affectedExposure: 2_400, date: '2026-05-10' },
  { id: 'STS2', sector: 'Tourism', signal: 'Tourist arrivals down 22% YTD — hotel occupancy at 34%', severity: 'high', impact: 'Revenue stress in 28 hospitality borrowers', affectedBorrowers: 28, affectedExposure: 870, date: '2026-05-08' },
  { id: 'STS3', sector: 'Agriculture', signal: 'Climate stress — delayed monsoon affecting crop yield', severity: 'medium', impact: 'Seasonal loan repayment risk for 180+ borrowers', affectedBorrowers: 186, affectedExposure: 420, date: '2026-05-05' },
  { id: 'STS4', sector: 'Manufacturing', signal: 'Import cost inflation +18% — raw material squeeze', severity: 'high', impact: 'Working capital stress in 34 SME manufacturers', affectedBorrowers: 34, affectedExposure: 560, date: '2026-05-03' },
]

// ─── Sentiment Feed ───────────────────────────────────────────────────────────

export const sentimentFeed: SentimentItem[] = [
  { id: 'SNT1', headline: 'Dorji Construction faces subcontractor payment dispute over Phase 3 project', entity: 'Dorji Construction Pvt. Ltd.', entityType: 'borrower', sentiment: 'negative', score: -72, severity: 'critical', source: 'Kuensel', date: '2026-05-12', tags: ['Payment Default', 'Construction', 'Litigation'] },
  { id: 'SNT2', headline: 'Tourism sector sees continued decline as high-value tourist arrivals drop sharply', entity: 'Tourism', entityType: 'sector', sentiment: 'negative', score: -58, severity: 'high', source: 'BBS', date: '2026-05-11', tags: ['Tourism', 'Revenue Stress'] },
  { id: 'SNT3', headline: 'RMA issues new NPL management guidelines strengthening recovery provisions', entity: 'Macro', entityType: 'policy', sentiment: 'neutral', score: 10, severity: 'medium', source: 'RMA Circular', date: '2026-05-10', tags: ['RMA', 'NPL', 'Regulation'] },
  { id: 'SNT4', headline: 'Bhutan Steel wins BTN 800M hydropower infrastructure contract', entity: 'Bhutan Steel & Infrastructure Ltd.', entityType: 'borrower', sentiment: 'positive', score: 68, severity: 'low', source: 'Business Bhutan', date: '2026-05-09', tags: ['Corporate', 'Positive'] },
  { id: 'SNT5', headline: 'GDP growth forecast revised downward to 4.2% amid global headwinds', entity: 'Macro', entityType: 'macro', sentiment: 'negative', score: -44, severity: 'high', source: 'Finance Ministry', date: '2026-05-08', tags: ['GDP', 'Macro Risk'] },
  { id: 'SNT6', headline: 'Hospitality sector NPL exceeds 7% threshold — RMA monitoring intensified', entity: 'Hospitality', entityType: 'sector', sentiment: 'negative', score: -61, severity: 'high', source: 'RMA Monitoring Report', date: '2026-05-07', tags: ['Hospitality', 'NPL', 'RMA'] },
  { id: 'SNT7', headline: 'Policy rate hike signals tightening credit conditions for SME borrowers', entity: 'Macro', entityType: 'policy', sentiment: 'negative', score: -38, severity: 'medium', source: 'RMA Press Release', date: '2026-05-06', tags: ['Policy Rate', 'SME', 'Credit'] },
]

// ─── Critical Alerts ──────────────────────────────────────────────────────────

export const criticalAlerts: CriticalAlert[] = [
  { id: 'ALT001', customer: 'Dorji Construction Pvt. Ltd.', customerType: 'Corporate', ruleTriggered: 'Corporate Payment Default >90 DPD', severity: 'critical', aiSummary: 'Revenue contraction 40% in Q4 2025. 5 missed EMIs. Overdue BTN 8.2M. Collateral LTV at 145% — elevated recovery risk.', triggeredAt: '2026-05-12T09:23:00Z', loanAmount: 28_500_000, dpd: 142, branchName: 'Thimphu Main', status: 'escalated' },
  { id: 'ALT002', customer: 'Pema Lhamo', customerType: 'Individual', ruleTriggered: 'Retail NPL Loss Classification', severity: 'critical', aiSummary: 'No payment in 13 months. CIB score 420. Multi-product defaulter. Legal enforcement recommended.', triggeredAt: '2026-05-11T14:15:00Z', loanAmount: 3_200_000, dpd: 385, branchName: 'Paro Showgaon', status: 'open' },
  { id: 'ALT003', customer: 'Mountain View Hotels Ltd.', customerType: 'Corporate', ruleTriggered: 'Hospitality Sector Stress + Payment Delay', severity: 'critical', aiSummary: 'Hotel occupancy at 31%. Cash flow negative 3 consecutive months. BTN 12.4M overdue. Sector-level stress compounding.', triggeredAt: '2026-05-10T08:00:00Z', loanAmount: 18_200_000, dpd: 91, branchName: 'Thimphu Main', status: 'open' },
  { id: 'ALT004', customer: 'Tashi Wangchuk Enterprises', customerType: 'SME', ruleTriggered: 'SME Behavioral Anomaly — Transaction Velocity', severity: 'high', aiSummary: 'Cash withdrawal velocity 3.8x baseline. Possible capital diversion. Revenue deposits down 62% while withdrawals increased.', triggeredAt: '2026-05-10T14:35:00Z', loanAmount: 8_500_000, dpd: 67, branchName: 'Thimphu Chang Lam', status: 'acknowledged' },
  { id: 'ALT005', customer: 'Namgay Dorji', customerType: 'Individual', ruleTriggered: 'CIB Adverse — Multi-Institution Defaulter', severity: 'high', aiSummary: 'Defaulter at 3 financial institutions. CIB score 350. Total system exposure BTN 6.8M. Willful default pattern confirmed.', triggeredAt: '2026-05-09T10:15:00Z', loanAmount: 1_950_000, dpd: 210, branchName: 'Samdrup Jongkhar', status: 'acknowledged' },
]

// ─── Escalated Cases ──────────────────────────────────────────────────────────

export const escalatedCases: EscalatedCase[] = [
  { id: 'CSE001', caseNumber: 'CSE-2026-0142', customer: 'Dorji Construction Pvt. Ltd.', severity: 'critical', escalationLevel: 3, assignedTo: 'Kinley Dema (CRO)', slaDaysOverdue: 8, exposure: 45_000_000, openedDate: '2026-02-10', lastActivity: '2026-05-12' },
  { id: 'CSE002', caseNumber: 'CSE-2026-0198', customer: 'Mountain View Hotels Ltd.', severity: 'critical', escalationLevel: 2, assignedTo: 'Ugyen Wangchuk', slaDaysOverdue: 5, exposure: 18_200_000, openedDate: '2026-03-22', lastActivity: '2026-05-11' },
  { id: 'CSE003', caseNumber: 'CSE-2026-0087', customer: 'Wangchuk Trading Co.', severity: 'high', escalationLevel: 2, assignedTo: 'Dechen Wangmo', slaDaysOverdue: 3, exposure: 7_400_000, openedDate: '2026-01-15', lastActivity: '2026-05-10' },
  { id: 'CSE004', caseNumber: 'CSE-2026-0234', customer: 'Pema Lhamo', severity: 'high', escalationLevel: 1, assignedTo: 'Tshering Dorji', slaDaysOverdue: 0, exposure: 3_200_000, openedDate: '2026-04-01', lastActivity: '2026-05-09' },
  { id: 'CSE005', caseNumber: 'CSE-2026-0311', customer: 'Bhutan Agro Products Ltd.', severity: 'high', escalationLevel: 1, assignedTo: 'Sonam Choden', slaDaysOverdue: 2, exposure: 5_800_000, openedDate: '2026-04-18', lastActivity: '2026-05-08' },
]

// ─── Pending Approvals ────────────────────────────────────────────────────────

export const pendingApprovals: PendingApproval[] = [
  { id: 'APR001', type: 'restructuring', title: 'Restructuring Proposal — Dorji Construction', requestedBy: 'Ugyen Wangchuk', requestedAt: '2026-05-08', priority: 'critical', amount: 45_000_000, daysWaiting: 5 },
  { id: 'APR002', type: 'cap', title: 'CAP Revision — Mountain View Hotels', requestedBy: 'Kinley Dema', requestedAt: '2026-05-07', priority: 'high', amount: 18_200_000, daysWaiting: 6 },
  { id: 'APR003', type: 'watchlist', title: 'Watchlist Addition — 8 Construction Borrowers', requestedBy: 'Dechen Wangmo', requestedAt: '2026-05-10', priority: 'high', daysWaiting: 3 },
  { id: 'APR004', type: 'rule', title: 'New Rule: Hospitality Sector DPD >45 Trigger', requestedBy: 'Dechen Wangmo', requestedAt: '2026-05-11', priority: 'medium', daysWaiting: 2 },
  { id: 'APR005', type: 'writeoff', title: 'Write-off Proposal — 3 Loss Accounts (BTN 4.8M)', requestedBy: 'Tshering Dorji', requestedAt: '2026-05-06', priority: 'high', amount: 4_800_000, daysWaiting: 7 },
]

// ─── Viable Accounts ──────────────────────────────────────────────────────────

export const viableAccounts: ViableAccountSummary = {
  viable: 142,
  nonViable: 48,
  willfulDefaulter: 22,
  nonWillfulDefaulter: 167,
  viableExposure: 3_840_000_000,
  nonViableExposure: 1_240_000_000,
}

// ─── Willful Defaulter Signals ────────────────────────────────────────────────

export const willfulDefaulterSignals: WillfulDefaulterSignal[] = [
  { indicator: 'Fund Diversion', count: 8, change: 2, severity: 'critical', icon: 'ArrowRightLeft' },
  { indicator: 'Business Inactivity', count: 14, change: 3, severity: 'high', icon: 'Building2' },
  { indicator: 'Address Mismatch', count: 11, change: 1, severity: 'high', icon: 'MapPin' },
  { indicator: 'Contact Avoidance', count: 18, change: 4, severity: 'high', icon: 'PhoneOff' },
  { indicator: 'Suspicious Withdrawals', count: 6, change: 2, severity: 'critical', icon: 'AlertTriangle' },
]

// ─── CAP Monitoring ───────────────────────────────────────────────────────────

export const capEntries: CAPEntry[] = [
  { id: 'CAP001', customer: 'Dorji Construction Pvt. Ltd.', totalMilestones: 8, completed: 3, overdue: 2, adherenceRate: 42, nextDeadline: '2026-05-20', status: 'breached', exposure: 45_000_000 },
  { id: 'CAP002', customer: 'Tashi Wangchuk Enterprises', totalMilestones: 6, completed: 4, overdue: 1, adherenceRate: 71, nextDeadline: '2026-05-28', status: 'at_risk', exposure: 8_500_000 },
  { id: 'CAP003', customer: 'Bhutan Agro Products Ltd.', totalMilestones: 5, completed: 4, overdue: 0, adherenceRate: 86, nextDeadline: '2026-06-10', status: 'on_track', exposure: 5_800_000 },
  { id: 'CAP004', customer: 'Mountain View Hotels Ltd.', totalMilestones: 7, completed: 2, overdue: 3, adherenceRate: 31, nextDeadline: '2026-05-18', status: 'breached', exposure: 18_200_000 },
  { id: 'CAP005', customer: 'Yonten Enterprises', totalMilestones: 4, completed: 3, overdue: 0, adherenceRate: 88, nextDeadline: '2026-06-15', status: 'on_track', exposure: 3_400_000 },
]

// ─── Observation Accounts ─────────────────────────────────────────────────────

export const observationAccounts: ObservationAccount[] = [
  { id: 'OBS001', customer: 'Karma Textile Mill', period: '3month', daysRemaining: 24, riskLevel: 'high', reDefaultRisk: 78, exposure: 4_200_000, lastPayment: '2026-04-15', branch: 'Thimphu Main' },
  { id: 'OBS002', customer: 'Passang Dorji', period: '3month', daysRemaining: 38, riskLevel: 'medium', reDefaultRisk: 52, exposure: 1_800_000, lastPayment: '2026-04-22', branch: 'Phuentsholing' },
  { id: 'OBS003', customer: 'Bhutan Brick Works', period: '6month', daysRemaining: 12, riskLevel: 'critical', reDefaultRisk: 88, exposure: 6_400_000, lastPayment: '2026-03-30', branch: 'Thimphu Main' },
  { id: 'OBS004', customer: 'Tshering Motors Pvt.', period: '6month', daysRemaining: 45, riskLevel: 'medium', reDefaultRisk: 44, exposure: 3_100_000, lastPayment: '2026-04-28', branch: 'Paro Showgaon' },
  { id: 'OBS005', customer: 'Sonam Gyeltshen', period: '3month', daysRemaining: 6, riskLevel: 'critical', reDefaultRisk: 92, exposure: 2_400_000, lastPayment: '2026-04-01', branch: 'Samdrup Jongkhar' },
]

// ─── Recovery Pipeline ────────────────────────────────────────────────────────

export const recoveryPipeline: RecoveryStage[] = [
  { stage: 'Early Stress', count: 218, exposure: 1_174, color: '#84CC16', pct: 22 },
  { stage: 'Restructuring', count: 67, exposure: 820, color: '#EAB308', pct: 15 },
  { stage: 'Observation', count: 34, exposure: 480, color: '#F97316', pct: 9 },
  { stage: 'Recovery Active', count: 28, exposure: 340, color: '#3B82F6', pct: 6 },
  { stage: 'Litigation', count: 18, exposure: 248, color: '#EF4444', pct: 5 },
  { stage: 'Charge-off', count: 12, exposure: 124, color: '#991B1B', pct: 2 },
  { stage: 'Recovery Pursuit', count: 9, exposure: 88, color: '#6366F1', pct: 2 },
]

// ─── Live Activity Feed ───────────────────────────────────────────────────────

export function generateActivityFeed(): ActivityEvent[] {
  const now = Date.now()
  const m = (mins: number) => new Date(now - mins * 60 * 1000).toISOString()

  return [
    { id: 'ACT001', type: 'alert_triggered', title: 'Critical Alert Triggered', entity: 'Mountain View Hotels Ltd.', detail: 'DPD crossed 90 days — BTN 18.2M exposure', severity: 'critical', timestamp: m(2), user: 'System' },
    { id: 'ACT002', type: 'case_escalated', title: 'Case Escalated — Level 3', entity: 'CSE-2026-0142', detail: 'Dorji Construction escalated to CRO', severity: 'critical', timestamp: m(8), user: 'Ugyen Wangchuk' },
    { id: 'ACT003', type: 'risk_upgrade', title: 'Risk Classification Upgraded', entity: 'Karma Textile Mill', detail: 'Watch → Sub-Standard. CIB score dropped to 588.', severity: 'high', timestamp: m(14), user: 'System' },
    { id: 'ACT004', type: 'sentiment_detected', title: 'Negative Sentiment Detected', entity: 'Tourism Sector', detail: 'Kuensel: Tourist arrivals -22% impacting sector cash flows', severity: 'high', timestamp: m(22), user: 'System' },
    { id: 'ACT005', type: 'cap_breach', title: 'CAP Milestone Breached', entity: 'Dorji Construction', detail: '2 CAP milestones overdue. Restructuring at risk.', severity: 'critical', timestamp: m(35), user: 'System' },
    { id: 'ACT006', type: 'payment_received', title: 'Partial Payment Received', entity: 'Tashi Wangchuk Enterprises', detail: 'BTN 420,000 received — 20% of overdue amount', severity: 'info', timestamp: m(48), user: 'Sonam Choden' },
    { id: 'ACT007', type: 'rule_fired', title: 'Rule Triggered', entity: 'Bhutan Agro Products Ltd.', detail: 'Rule: Agriculture Climate Stress Monitor — DPD 32 days', severity: 'medium', timestamp: m(62), user: 'System' },
    { id: 'ACT008', type: 'cib_flag', title: 'CIB Adverse Flag', entity: 'Namgay Dorji', detail: 'Multi-bank default confirmed. CIB score: 350.', severity: 'high', timestamp: m(78), user: 'System' },
    { id: 'ACT009', type: 'observation_breach', title: 'Observation Period Breach Risk', entity: 'Sonam Gyeltshen', detail: '6 days to period end — re-default risk at 92%', severity: 'critical', timestamp: m(95), user: 'System' },
    { id: 'ACT010', type: 'case_escalated', title: 'New Case Opened', entity: 'Wangchuk Hospitality Group', detail: 'Sector stress investigation initiated — BTN 8.4M', severity: 'high', timestamp: m(112), user: 'Dechen Wangmo' },
    { id: 'ACT011', type: 'alert_triggered', title: 'Salary Stoppage Alert', entity: '34 Borrowers', detail: 'No salary credit detected for 3+ months across 34 accounts', severity: 'high', timestamp: m(128), user: 'System' },
    { id: 'ACT012', type: 'recovery_update', title: 'Recovery Stage Advanced', entity: 'Pema Lhamo', detail: 'Account moved to Litigation stage. Legal team notified.', severity: 'medium', timestamp: m(145), user: 'Tshering Dorji' },
    { id: 'ACT013', type: 'risk_upgrade', title: 'Sector Risk Elevated', entity: 'Construction', detail: 'Sector NPL ratio reached 8.4% — exceeds threshold of 7%', severity: 'critical', timestamp: m(160), user: 'System' },
    { id: 'ACT014', type: 'payment_received', title: 'Recovery Payment', entity: 'Bhutan Brick Works', detail: 'BTN 1.2M recovery payment received against restructured account', severity: 'info', timestamp: m(180), user: 'Ugyen Wangchuk' },
    { id: 'ACT015', type: 'sentiment_detected', title: 'Policy Alert', entity: 'RMA', detail: 'New NPL management guidelines issued — enhanced provisioning', severity: 'medium', timestamp: m(200), user: 'System' },
  ]
}

// ─── KPI Sparklines ───────────────────────────────────────────────────────────

export const kpiSparklines: Record<string, number[]> = {
  exposure: [13.2, 13.5, 13.8, 14.0, 14.2, 14.4, 14.5, 14.6, 14.7, 14.8, 14.8, 14.82],
  risky: [1.8, 1.9, 2.0, 2.1, 2.1, 2.2, 2.25, 2.28, 2.30, 2.34, 2.35, 2.347],
  npl: [4.1, 4.2, 4.3, 4.4, 4.5, 4.52, 4.58, 4.62, 4.68, 4.72, 4.78, 4.82],
  alerts: [92, 98, 104, 108, 112, 118, 118, 121, 123, 125, 126, 127],
  cases: [95, 94, 93, 91, 90, 91, 90, 92, 91, 90, 89, 89],
}
