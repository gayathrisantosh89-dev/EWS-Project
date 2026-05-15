import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, Newspaper, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/format'
import type { SentimentItem } from '../../types'

interface Props {
  items: SentimentItem[]
  loading?: boolean
}

const SENTIMENT_CONFIG = {
  positive: { icon: TrendingUp, bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', badge: 'Positive' },
  negative: { icon: TrendingDown, bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', badge: 'Negative' },
  neutral: { icon: Minus, bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200', badge: 'Neutral' },
}

const ENTITY_TYPE_COLORS: Record<string, string> = {
  borrower: 'bg-blue-50 text-blue-700',
  sector: 'bg-orange-50 text-orange-700',
  macro: 'bg-violet-50 text-violet-700',
  policy: 'bg-teal-50 text-teal-700',
}

export default function SentimentFeed({ items, loading }: Props) {
  if (loading) return <div className="h-[360px] skeleton rounded-xl" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22 }}
      className="bg-white rounded-xl border border-slate-200 shadow-card"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center">
            <Newspaper size={13} className="text-slate-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">News Sentiment Intelligence</h3>
            <p className="text-2xs text-slate-400">Real-time borrower & sector signal feed</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-2xs text-slate-400">Live</span>
        </div>
      </div>

      <div className="divide-y divide-slate-50 max-h-[320px] overflow-y-auto scrollable">
        {items.map((item, i) => {
          const cfg = SENTIMENT_CONFIG[item.sentiment]
          const SentIcon = cfg.icon
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              className="px-5 py-3 hover:bg-slate-50/60 cursor-pointer transition-colors group"
            >
              <div className="flex items-start gap-3">
                {/* Sentiment indicator */}
                <div className={cn('w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', cfg.bg, `border ${cfg.border}`)}>
                  <SentIcon size={10} className={cfg.text} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-700 leading-snug mb-1">
                    {item.headline}
                  </p>
                  <div className="flex items-center flex-wrap gap-1.5">
                    <span className={cn('text-2xs font-semibold px-1.5 py-0.5 rounded-full', ENTITY_TYPE_COLORS[item.entityType])}>
                      {item.entity}
                    </span>
                    {item.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-2xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-2xs text-slate-400">{item.source}</span>
                      <span className="text-2xs text-slate-300">·</span>
                      <span className="text-2xs text-slate-400">{formatDate(item.date, 'short')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={cn(
                        'text-2xs font-bold',
                        item.score > 0 ? 'text-emerald-600' : item.score < 0 ? 'text-red-600' : 'text-slate-500'
                      )}>
                        {item.score > 0 ? '+' : ''}{item.score}
                      </span>
                      <span className="text-2xs text-slate-400">sentiment</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
