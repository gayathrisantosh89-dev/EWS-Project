import { Bell, Search, ChevronDown, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { CLIENT_NAME } from '@/constants'
import { formatDate } from '@/lib/format'

const MOCK_USER = {
  name: 'Karma Wangchuk',
  role: 'Chief Risk Officer',
  initials: 'KW',
}

export default function TopBar() {
  const today = formatDate(new Date(), 'long')

  return (
    <header
      className="flex-shrink-0 h-[60px] border-b border-slate-200 bg-white flex items-center px-6 gap-4 z-30"
      style={{ boxShadow: '0 1px 0 0 #E2E8F0' }}
    >
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search customers, loans, alerts…"
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg
                       placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2
                       focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
        </div>
      </div>

      <div className="flex-1" />

      {/* Date */}
      <span className="text-xs text-slate-400 hidden lg:block">{today}</span>

      {/* Refresh */}
      <button className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
        <RefreshCw size={15} />
      </button>

      {/* Alerts bell */}
      <button className="relative p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
        <Bell size={15} />
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"
        />
      </button>

      {/* User */}
      <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200 cursor-pointer group">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-semibold">{MOCK_USER.initials}</span>
        </div>
        <div className="hidden md:block">
          <div className="text-sm font-medium text-slate-700 leading-tight">{MOCK_USER.name}</div>
          <div className="text-2xs text-slate-400">{MOCK_USER.role}</div>
        </div>
        <ChevronDown size={13} className={cn('text-slate-400 group-hover:text-slate-600 transition-colors')} />
      </div>
    </header>
  )
}
