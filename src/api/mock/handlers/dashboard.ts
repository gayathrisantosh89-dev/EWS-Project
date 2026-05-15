import { rest } from 'msw'
import { mockDelay } from '../utils'

// Placeholder — populated when executive-dashboard module is built
export const dashboardHandlers = [
  rest.get('/api/dashboard/kpis', async (_req, res, ctx) => {
    await mockDelay()
    return res(ctx.json({
      nplRatio: 4.82,
      nplRatioChange: 0.23,
      totalExposure: 48_750_000_000,
      atRiskExposure: 2_350_000_000,
      openAlerts: 127,
      criticalAlerts: 14,
      activeCases: 89,
      portfolioHealth: 71,
    }))
  }),

  rest.get('/api/dashboard/trend', async (_req, res, ctx) => {
    await mockDelay()
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return res(ctx.json(
      months.map((m, i) => ({
        period: m,
        nplRatio: 3.8 + Math.random() * 1.5,
        alerts: 80 + Math.floor(Math.random() * 60),
        cases: 60 + Math.floor(Math.random() * 40),
      }))
    ))
  }),
]
