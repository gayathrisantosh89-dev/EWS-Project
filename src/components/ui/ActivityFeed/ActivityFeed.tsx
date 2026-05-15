import { motion } from 'framer-motion'
import { formatRelativeTime } from '@/lib/format'
import { cn } from '@/lib/utils'

export interface ActivityEvent {
  id: string
  title: string
  description?: string
  user?: string
  userInitials?: string
  timestamp: string
  type: 'alert' | 'case' | 'payment' | 'escalation' | 'resolution' | 'system'
  severity?: 'critical' | 'high' | 'medium' | 'low'
}

const TYPE_COLORS: Record<ActivityEvent['type'], string> = {
  alert: 'bg-red-500',
  case: 'bg-blue-500',
  payment: 'bg-emerald-500',
  escalation: 'bg-orange-500',
  resolution: 'bg-violet-500',
  system: 'bg-slate-400',
}

interface Props {
  events: ActivityEvent[]
  maxItems?: number
  compact?: boolean
  className?: string
}

export default function ActivityFeed({ events, maxItems = 10, compact, className }: Props) {
  const visible = events.slice(0, maxItems)

  return (
    <div className={cn('space-y-0', className)}>
      {visible.map((event, i) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.04, duration: 0.25 }}
          className="flex gap-3 py-2.5 border-b border-slate-100 last:border-0 group hover:bg-slate-50/50 px-1 rounded-lg transition-colors"
        >
          {/* Timeline dot */}
          <div className="flex flex-col items-center flex-shrink-0 pt-1">
            <span className={cn('w-2 h-2 rounded-full flex-shrink-0', TYPE_COLORS[event.type])} />
            {i < visible.length - 1 && (
              <span className="w-px flex-1 mt-1 bg-slate-200 min-h-[12px]" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 pb-1">
            <div className="flex items-start justify-between gap-2">
              <p className={cn(
                'text-sm font-medium text-slate-700 leading-snug',
                compact && 'text-xs'
              )}>
                {event.title}
              </p>
              <span className="text-2xs text-slate-400 flex-shrink-0">{formatRelativeTime(event.timestamp)}</span>
            </div>
            {!compact && event.description && (
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{event.description}</p>
            )}
            {event.user && (
              <div className="flex items-center gap-1 mt-1">
                <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-2xs font-semibold text-slate-600">
                  {event.userInitials ?? event.user[0]}
                </span>
                <span className="text-2xs text-slate-400">{event.user}</span>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
