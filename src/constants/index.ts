export const APP_NAME = 'EWS'
export const APP_FULL_NAME = 'Early Warning System'
export const CLIENT_NAME = 'T Bank Bhutan'
export const CURRENCY = 'Nu.'
export const CURRENCY_CODE = 'BTN'

export const RISK_LABELS: Record<string, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
  watch: 'Watch',
}

export const RISK_COLORS: Record<string, string> = {
  critical: '#EF4444',
  high: '#F97316',
  medium: '#EAB308',
  low: '#22C55E',
  watch: '#8B5CF6',
}

export const RISK_BG_COLORS: Record<string, string> = {
  critical: '#FEF2F2',
  high: '#FFF7ED',
  medium: '#FEFCE8',
  low: '#F0FDF4',
  watch: '#F5F3FF',
}

export const LOAN_CLASSIFICATION_ORDER = [
  'standard',
  'watch',
  'sub_standard',
  'doubtful',
  'loss',
]

export const LOAN_CLASSIFICATION_LABELS: Record<string, string> = {
  standard: 'Standard',
  watch: 'Watch',
  sub_standard: 'Sub-Standard',
  doubtful: 'Doubtful',
  loss: 'Loss',
}

export const ALERT_STATUS_LABELS: Record<string, string> = {
  open: 'Open',
  acknowledged: 'Acknowledged',
  escalated: 'Escalated',
  resolved: 'Resolved',
  closed: 'Closed',
}

export const BHUTAN_BRANCHES = [
  { id: 'THM', name: 'Thimphu Main', district: 'Thimphu' },
  { id: 'PHL', name: 'Phuentsholing', district: 'Chukha' },
  { id: 'PSG', name: 'Paro Showgaon', district: 'Paro' },
  { id: 'PNK', name: 'Punakha', district: 'Punakha' },
  { id: 'WPL', name: 'Wangduephodrang', district: 'Wangduephodrang' },
  { id: 'SMD', name: 'Samdrup Jongkhar', district: 'Samdrup Jongkhar' },
  { id: 'MNG', name: 'Monggar', district: 'Monggar' },
  { id: 'TPN', name: 'Trongsa', district: 'Trongsa' },
  { id: 'BMS', name: 'Bumthang', district: 'Bumthang' },
  { id: 'GYP', name: 'Gelephu', district: 'Sarpang' },
]

export const LOAN_PRODUCTS = [
  'Home Loan',
  'Vehicle Loan',
  'Agriculture Loan',
  'Business Term Loan',
  'Working Capital Loan',
  'Education Loan',
  'Personal Loan',
  'SME Loan',
  'Construction Loan',
  'Trade Finance',
]

export const NAV_MODULE_ROUTES = [
  { label: 'Executive Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Alert Management', path: '/alerts', icon: 'Bell' },
  { label: 'Rules Engine', path: '/rules', icon: 'Zap' },
  { label: 'Portfolio Surveillance', path: '/portfolio', icon: 'BarChart3' },
  { label: 'Case Investigation', path: '/cases', icon: 'Search' },
  { label: 'Restructuring', path: '/restructuring', icon: 'RefreshCw' },
  { label: 'Recovery', path: '/recovery', icon: 'TrendingUp' },
  { label: 'Stress Testing', path: '/stress-testing', icon: 'Activity' },
  { label: 'Regulatory Reporting', path: '/reporting', icon: 'FileText' },
]

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]
export const DEFAULT_PAGE_SIZE = 25
