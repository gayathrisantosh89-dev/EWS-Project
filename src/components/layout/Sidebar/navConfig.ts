import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  Bell,
  Zap,
  BarChart3,
  Search,
  RefreshCw,
  TrendingUp,
  Activity,
  FileText,
  Settings,
  HelpCircle,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  badge?: number
  group?: string
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Intelligence',
    items: [
      { label: 'Executive Dashboard', path: '/', icon: LayoutDashboard },
      { label: 'Alert Management', path: '/alerts', icon: Bell, badge: 0 },
    ],
  },
  {
    label: 'Monitoring',
    items: [
      { label: 'Portfolio Surveillance', path: '/portfolio', icon: BarChart3 },
      { label: 'Rules Engine', path: '/rules', icon: Zap },
      { label: 'Stress Testing', path: '/stress-testing', icon: Activity },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Case Investigation', path: '/cases', icon: Search },
      { label: 'Restructuring', path: '/restructuring', icon: RefreshCw },
      { label: 'Recovery', path: '/recovery', icon: TrendingUp },
    ],
  },
  {
    label: 'Compliance',
    items: [
      { label: 'Regulatory Reporting', path: '/reporting', icon: FileText },
    ],
  },
]

export const NAV_BOTTOM: NavItem[] = [
  { label: 'Settings', path: '/settings', icon: Settings },
  { label: 'Help', path: '/help', icon: HelpCircle },
]
