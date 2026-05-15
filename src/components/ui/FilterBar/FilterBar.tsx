import { useState } from 'react'
import { Search, Filter, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/types'
import SeverityChip from '@/components/ui/SeverityChip/SeverityChip'

interface FilterOption {
  value: string
  label: string
}

interface FilterGroup {
  key: string
  label: string
  options: FilterOption[]
  multiple?: boolean
}

interface Props {
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (v: string) => void
  filterGroups?: FilterGroup[]
  activeFilters?: Record<string, string[]>
  onFilterChange?: (key: string, values: string[]) => void
  onReset?: () => void
  rightSlot?: React.ReactNode
  className?: string
}

const RISK_FILTERS: FilterOption[] = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
  { value: 'watch', label: 'Watch' },
]

export default function FilterBar({
  searchPlaceholder = 'Search…',
  searchValue = '',
  onSearchChange,
  filterGroups = [],
  activeFilters = {},
  onFilterChange,
  onReset,
  rightSlot,
  className,
}: Props) {
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  const totalActive = Object.values(activeFilters).flat().length

  return (
    <div className={cn('flex items-center gap-3 flex-wrap', className)}>
      {/* Search */}
      <div className="relative flex-shrink-0">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={searchValue}
          onChange={e => onSearchChange?.(e.target.value)}
          placeholder={searchPlaceholder}
          className="pl-8 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg
                     placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2
                     focus:ring-blue-500/20 focus:border-blue-400 w-52 transition-all"
        />
      </div>

      {/* Filter groups */}
      {filterGroups.map(group => {
        const active = activeFilters[group.key] ?? []
        return (
          <div key={group.key} className="relative">
            <button
              onClick={() => setOpenGroup(openGroup === group.key ? null : group.key)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition-all',
                active.length > 0
                  ? 'bg-blue-50 border-blue-200 text-blue-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <Filter size={12} />
              {group.label}
              {active.length > 0 && (
                <span className="bg-blue-600 text-white text-2xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {active.length}
                </span>
              )}
              <ChevronDown size={12} />
            </button>
            {openGroup === group.key && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-panel z-20 p-2 min-w-[160px]">
                {group.options.map(opt => {
                  const isActive = active.includes(opt.value)
                  return (
                    <button
                      key={opt.value}
                      onClick={() => {
                        const next = isActive
                          ? active.filter(v => v !== opt.value)
                          : group.multiple ? [...active, opt.value] : [opt.value]
                        onFilterChange?.(group.key, next)
                      }}
                      className={cn(
                        'w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-left transition-colors',
                        isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'
                      )}
                    >
                      <span className={cn(
                        'w-3.5 h-3.5 rounded border flex-shrink-0 flex items-center justify-center',
                        isActive ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                      )}>
                        {isActive && <span className="block w-1.5 h-1.5 bg-white rounded-sm" />}
                      </span>
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {/* Reset */}
      {totalActive > 0 && (
        <button
          onClick={onReset}
          className="flex items-center gap-1 px-2.5 py-2 text-xs text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X size={12} />
          Clear ({totalActive})
        </button>
      )}

      <div className="flex-1" />
      {rightSlot}
    </div>
  )
}
