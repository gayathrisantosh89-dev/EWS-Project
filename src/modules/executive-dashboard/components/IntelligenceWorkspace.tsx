import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface WorkspaceTab {
  id: string
  label: string
  badge?: string | number
  badgeColor?: string
}

interface Props {
  title: string
  description: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
  accentColor: string
  tabs: WorkspaceTab[]
  defaultTab?: string
  delay?: number
  headerRight?: React.ReactNode
  children: (activeTab: string) => React.ReactNode
}

export default function IntelligenceWorkspace({
  title,
  description,
  icon: Icon,
  iconBg,
  iconColor,
  accentColor,
  tabs,
  defaultTab,
  delay = 0,
  headerRight,
  children,
}: Props) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id ?? '')
  const wsId = title.replace(/\s+/g, '-').toLowerCase()

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="mb-8"
    >
      {/* Header + tab bar card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden mb-3">
        {/* Top accent line */}
        <div
          className="h-[2px]"
          style={{
            background: `linear-gradient(90deg, ${accentColor} 0%, ${accentColor}55 55%, transparent 100%)`,
          }}
        />

        {/* Workspace header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm', iconBg)}>
              <Icon size={14} className={iconColor} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800 leading-tight">{title}</h2>
              <p className="text-2xs text-slate-400 leading-tight mt-0.5">{description}</p>
            </div>
          </div>
          {headerRight}
        </div>

        {/* Tab bar */}
        <div className="flex items-end gap-0 overflow-x-auto scrollbar-none bg-slate-50/50">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-all duration-150 whitespace-nowrap flex-shrink-0 border-b-2',
                activeTab === tab.id
                  ? 'text-slate-800 font-semibold border-transparent'
                  : 'text-slate-500 hover:text-slate-700 border-transparent hover:bg-white/60',
              )}
            >
              {tab.label}
              {tab.badge !== undefined && (
                <span className={cn(
                  'text-2xs px-1.5 py-0.5 rounded-full font-bold leading-none',
                  tab.badgeColor ?? 'bg-slate-100 text-slate-600',
                )}>
                  {tab.badge}
                </span>
              )}
              {activeTab === tab.id && (
                <motion.div
                  layoutId={`ws-indicator-${wsId}`}
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-t-full"
                  style={{ backgroundColor: accentColor }}
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.35 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content — existing components render with their own card styling */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {children(activeTab)}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
