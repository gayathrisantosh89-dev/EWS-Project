import { rest } from 'msw'
import { mockDelay, paginate } from '../utils'

// Placeholder — full data populated when alert-management module is built
export const alertHandlers = [
  rest.get('/api/alerts', async (req, res, ctx) => {
    await mockDelay()
    const page = Number(req.url.searchParams.get('page') ?? 1)
    const pageSize = Number(req.url.searchParams.get('pageSize') ?? 25)
    // Alerts come from seed data — placeholder response
    return res(ctx.json(paginate([], page, pageSize)))
  }),

  rest.get('/api/alerts/:id', async (req, res, ctx) => {
    await mockDelay()
    return res(ctx.json(null))
  }),

  rest.patch('/api/alerts/:id/acknowledge', async (_req, res, ctx) => {
    await mockDelay(80, 200)
    return res(ctx.json({ success: true }))
  }),
]
