import { create } from 'zustand'

interface UIState {
  sidebarCollapsed: boolean
  activeDrawer: string | null
  drawerPayload: unknown
  globalLoading: boolean
  notifications: Notification[]

  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  openDrawer: (id: string, payload?: unknown) => void
  closeDrawer: () => void
  setGlobalLoading: (loading: boolean) => void
  addNotification: (notification: Notification) => void
  dismissNotification: (id: string) => void
}

interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  message: string
  timestamp: number
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  activeDrawer: null,
  drawerPayload: null,
  globalLoading: false,
  notifications: [],

  toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  openDrawer: (id, payload = null) => set({ activeDrawer: id, drawerPayload: payload }),
  closeDrawer: () => set({ activeDrawer: null, drawerPayload: null }),

  setGlobalLoading: (loading) => set({ globalLoading: loading }),

  addNotification: (notification) =>
    set(s => ({ notifications: [notification, ...s.notifications].slice(0, 10) })),

  dismissNotification: (id) =>
    set(s => ({ notifications: s.notifications.filter(n => n.id !== id) })),
}))
