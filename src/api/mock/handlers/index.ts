import { dashboardHandlers } from './dashboard'
import { alertHandlers } from './alerts'

export const handlers = [
  ...dashboardHandlers,
  ...alertHandlers,
]
