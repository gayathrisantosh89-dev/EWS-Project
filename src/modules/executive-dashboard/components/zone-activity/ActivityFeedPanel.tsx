import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  BellRing, TrendingUp, AlertTriangle, MessageSquare,
  FileX2, Banknote, Zap, Flag, Clock, RotateCcw,
  Activity, UserCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatRelativeTime } from '@/lib/format'
import { useActivityFeed } from '../../hooks/useDashboardData'
import type { ActivityEvent } from '../../types'

const TYPE_META: Record<ActivityEvent['type'], { icon: LucideIcon; bg: string; iconColor: string }> = {
  alert_triggered:    { icon: BellRing,      bg: 'bg-red-50',     iconColor: 'text-red-500' },
  case_escalated:     { icon: TrendingUp,    bg: 'bg-orange-50',  iconColor: 'text-orange-500' },
  risk_upgrade:       { icon: AlertTriangle, bg: 'bg-yellow-50',  iconColor: 'text-yellow-600' },
  sentiment_detected: { icon: MessageSquare, bg: 'bg-sky-50',     iconColor: 'text-sky-500' },
  cap_breach:         { icon: FileX2,        bg: 'bg-red-50',     iconColor: 'text-red-500' },
  payment_received:   { icon: Banknote,      bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  rule_fired:         { icon: Zap,           bg: 'bg-violet-50',  iconColor: 'text-violet-500' },
  cib_flag:           { icon: Flag,          bg: 'bg-red-50',     iconColor: 'text-red-500' },
  observation_breach: { icon: Clock,         bg: 'bg-orange-50',  iconColor: 'text-orange-500' },
  recovery_update:    { icon: RotateCcw,     bg: 'bg-blue-50',    iconColor: 'text-blue-500' },
}

const SEVERITY_STRIP: Record<string, string> = {
  critical: 'border-l-red-500',
  high:     'border-l-orange-400',
  medium:   'border-l-yellow-400',
  low:      'border-l-emerald-400',
  info:     'border-l-sky-400',
}

type SeverityFilter = 'all' | 'critical' | 'high' | 'medium'

const FILTER_TABS: Array<{ key: SeverityFilter; activeClass: string }> = [
  { key: 'all',      activeClass: 'bg-slate-800 text-white' },
  { key: 'critical', activeClass: 'bg-red-500 text-white' },
  { key: 'high',     activeClass: 'bg-orange-400 text-white' },
  { key: 'medium',   activeClass: 'bg-yellow-400 text-slate-800' },
]

export default function ActivityFeedPanel() {
  const { data: events = [], isFetching, dataUpdatedAt, refetch } = useActivityFeed()
  const [filter, setFilter] = useState<SeverityFilter>('all')
  const [secondsAgo, setSecondsAgo] = useState(0)

  useEffect(() => {
    const tick = setInterval(() => {
      setSecondsAgo(Math.floor((Date.now() - dataUpdatedAt) / 1000))
    }, 1000)
    return () => clearInterval(tick)
  }, [dataUpdatedAt])

  const filtered = filter === 'all' ? events : events.filter(e => e.severity === filter)
  const critCount = events.filter(e => e.severity === 'critical').length
  const highCount = events.filter(e => e.severity === 'high').length

  function filterLabel(key: SeverityFilter) {
    if (key === 'all') return `All ${events.length}`
    if (key === 'critical') return `Crit ${critCount}`
    if (key === 'high') return `High ${highCount}`
    return 'Med'
  }

  return (
    <div className="flex flex-col h-full border-l border-slate-200 bg-white">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-3 pb-2.5 border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-shrink-0">
              <Activity size={13} className="text-slate-600" />
              <span className={cn(
                'absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full',
                isFetching ? 'bg-blue-400 animate-pulse' : 'bg-emerald-400'
              )} />
            </div>
            <span className="text-xs font-bold text-slate-800">Live Activity</span>
            <span className="text-2xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full font-medium tabular-nums">
              {events.length}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-2xs text-slate-400 tabular-nums">{secondsAgo}s ago</span>
            <button
              onClick={() => refetch()}
              title="Refresh"
              className="w-5 h-5 flex items-center justify-center rounded-md hover:bg-slate-200 transition-colors"
            >
              <RotateCcw size={10} className={cn('text-slate-500', isFetching && 'animate-spin')} />
            </button>
          </div>
        </div>

        {/* Severity filter */}
        <div className="flex items-center gap-1">
          {FILTER_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={cn(
                'text-2xs px-2 py-0.5 rounded-full font-medium transition-colors capitalize',
                filter === tab.key ? tab.activeClass : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              )}
            >
              {filterLabel(tab.key)}
            </button>
          ))}
        </div>
      </div>

      {/* Event list */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <AnimatePresence initial={false} mode="popLayout">
          {filtered.map((event, i) => {
            const meta = TYPE_META[event.type]
            const Icon = meta.icon
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ delay: i * 0.025, duration: 0.18 }}
                className={cn(
                  'border-l-2 px-3 py-2.5 cursor-pointer transition-colors',
                  'border-b border-b-slate-50 hover:bg-slate-50/80',
                  SEVERITY_STRIP[event.severity]
                )}
              >
                <div className="flex items-start gap-2">
                  <div className={cn(
                    'w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5',
                    meta.bg
                  )}>
                    <Icon size={11} className={meta.iconColor} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1 mb-0.5">
                      <p className="text-2xs font-semibold text-slate-700 leading-tight">{event.title}</p>
                      <span className="text-2xs text-slate-400 flex-shrink-0 tabular-nums whitespace-nowrap ml-1">
                        {formatRelativeTime(event.timestamp)}
                      </span>
                    </div>
                    <p className="text-2xs font-medium text-slate-600 truncate mb-0.5">{event.entity}</p>
                    <p className="text-2xs text-slate-400 line-clamp-2 leading-relaxed">{event.detail}</p>
                    {event.user && event.user !== 'System' && (
                      <div className="flex items-center gap-1 mt-1">
                        <UserCircle size={9} className="text-slate-400 flex-shrink-0" />
                        <span className="text-2xs text-slate-400">{event.user}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center h-32 text-slate-400">
            <Activity size={18} className="mb-2 opacity-30" />
            <p className="text-xs">No {filter !== 'all' ? filter : ''} events</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 px-4 py-2 border-t border-slate-100 bg-slate-50">
        <p className="text-2xs text-slate-400 text-center">Auto-refreshes every 30s</p>
      </div>
    </div>
  )
}
