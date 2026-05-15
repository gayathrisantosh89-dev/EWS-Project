import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import PageSkeleton from '@/components/ui/SkeletonLoader/PageSkeleton'

// Lazy-loaded module pages
const ExecutiveDashboard = lazy(() => import('@/modules/executive-dashboard'))
const AlertManagement = lazy(() => import('@/modules/alert-management'))
const RulesEngine = lazy(() => import('@/modules/rules-engine'))
const PortfolioSurveillance = lazy(() => import('@/modules/portfolio-surveillance'))
const CaseInvestigation = lazy(() => import('@/modules/case-investigation'))
const Restructuring = lazy(() => import('@/modules/restructuring'))
const Recovery = lazy(() => import('@/modules/recovery'))
const StressTesting = lazy(() => import('@/modules/stress-testing'))
const RegulatoryReporting = lazy(() => import('@/modules/regulatory-reporting'))

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Lazy><ExecutiveDashboard /></Lazy> },
      { path: 'alerts', element: <Lazy><AlertManagement /></Lazy> },
      { path: 'alerts/:alertId', element: <Lazy><AlertManagement /></Lazy> },
      { path: 'rules', element: <Lazy><RulesEngine /></Lazy> },
      { path: 'rules/:ruleId', element: <Lazy><RulesEngine /></Lazy> },
      { path: 'portfolio', element: <Lazy><PortfolioSurveillance /></Lazy> },
      { path: 'portfolio/:customerId', element: <Lazy><PortfolioSurveillance /></Lazy> },
      { path: 'cases', element: <Lazy><CaseInvestigation /></Lazy> },
      { path: 'cases/:caseId', element: <Lazy><CaseInvestigation /></Lazy> },
      { path: 'restructuring', element: <Lazy><Restructuring /></Lazy> },
      { path: 'recovery', element: <Lazy><Recovery /></Lazy> },
      { path: 'stress-testing', element: <Lazy><StressTesting /></Lazy> },
      { path: 'reporting', element: <Lazy><RegulatoryReporting /></Lazy> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
