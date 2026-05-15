import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/format'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'
import type { RiskLevel } from '@/types'

export interface TimelineEvent {
  id: string
  title: string
  description?: string
  date: string
  severity?: RiskLevel
  badge?: string
  isCurrentState?: boolean
}

interface Props {
  events: TimelineEvent[]
  className?: string
}

export default function Timeline({ events, className }: Props) {
  return (
    <div className={cn('relative', className)}>
      {/* Vertical line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200" />

      <div className="space-y-4">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex gap-4 relative"
          >
            {/* Node */}
            <div className="flex-shrink-0 pt-0.5">
              <span className={cn(
                'block w-3.5 h-3.5 rounded-full border-2 z-10 relative',
                event.isCurrentState
                  ? 'border-blue-500 bg-blue-500'
                  : event.severity === 'critical'
                  ? 'border-red-500 bg-red-100'
                  : 'border-slate-300 bg-white'
              )} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pb-4">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <p className="text-sm font-medium text-slate-700">{event.title}</p>
                  {event.description && (
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{event.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {event.severity && <SeverityChip level={event.severity} size="sm" />}
                  <span className="text-xs text-slate-400">{formatDate(event.date, 'short')}</span>
                </div>
              </div>
              {event.badge && (
                <span className="inline-block mt-1 text-2xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                  {event.badge}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
