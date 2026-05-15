import { motion } from 'framer-motion'
import { Sparkles, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface IntelInsight {
  id: string
  title: string
  body: string
  type: 'risk' | 'opportunity' | 'trend' | 'alert' | 'prediction'
  severity?: 'critical' | 'high' | 'medium' | 'low'
  actionLabel?: string
  onAction?: () => void
  confidence?: number
}

const TYPE_STYLES: Record<IntelInsight['type'], string> = {
  risk: 'border-l-red-500 bg-red-950/30',
  opportunity: 'border-l-emerald-500 bg-emerald-950/30',
  trend: 'border-l-blue-500 bg-blue-950/30',
  alert: 'border-l-orange-500 bg-orange-950/30',
  prediction: 'border-l-violet-500 bg-violet-950/30',
}

interface Props {
  insights: IntelInsight[]
  title?: string
  maxItems?: number
  compact?: boolean
  className?: string
  dark?: boolean
}

export default function IntelligenceWidget({
  insights, title = 'AI Risk Intelligence', maxItems = 3, compact, className, dark,
}: Props) {
  const visible = insights.slice(0, maxItems)

  return (
    <div className={cn(
      'rounded-xl p-4 space-y-3',
      dark
        ? 'bg-gradient-to-br from-slate-900 to-blue-950 border border-blue-900/40 text-white'
        : 'bg-white border border-slate-200',
      className
    )}>
      <div className="flex items-center gap-2">
        <Sparkles size={14} className={dark ? 'text-blue-400' : 'text-indigo-500'} />
        <h3 className={cn('text-sm font-semibold', dark ? 'text-slate-100' : 'text-slate-700')}>
          {title}
        </h3>
      </div>

      <div className="space-y-2">
        {visible.map((insight, i) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              'border-l-2 pl-3 py-2 pr-2 rounded-r-lg',
              dark ? TYPE_STYLES[insight.type] : 'border-l-indigo-300 bg-indigo-50/50'
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className={cn(
                  'text-xs font-semibold leading-tight',
                  dark ? 'text-slate-100' : 'text-slate-700'
                )}>
                  {insight.title}
                </p>
                {!compact && (
                  <p className={cn(
                    'text-xs mt-0.5 leading-relaxed',
                    dark ? 'text-slate-400' : 'text-slate-500'
                  )}>
                    {insight.body}
                  </p>
                )}
              </div>
              {insight.confidence !== undefined && (
                <span className={cn(
                  'text-2xs font-mono flex-shrink-0',
                  dark ? 'text-slate-500' : 'text-slate-400'
                )}>
                  {insight.confidence}%
                </span>
              )}
            </div>
            {insight.actionLabel && (
              <button
                onClick={insight.onAction}
                className={cn(
                  'mt-1.5 flex items-center gap-0.5 text-2xs font-medium',
                  dark ? 'text-blue-400 hover:text-blue-300' : 'text-indigo-600 hover:text-indigo-700'
                )}
              >
                {insight.actionLabel}
                <ChevronRight size={10} />
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
