import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { RISK_COLORS } from '@/constants'
import type { RiskLevel } from '@/types'

export interface HeatCell {
  id: string
  label: string
  sublabel?: string
  value: number        // 0-100
  riskLevel: RiskLevel
  count?: number
  onClick?: () => void
}

interface Props {
  cells: HeatCell[]
  columns?: number
  className?: string
  showValues?: boolean
}

export default function HeatMap({ cells, columns = 5, className, showValues }: Props) {
  return (
    <div
      className={cn('grid gap-1.5', className)}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {cells.map((cell, i) => {
        const color = RISK_COLORS[cell.riskLevel]
        const opacity = 0.15 + (cell.value / 100) * 0.7

        return (
          <motion.div
            key={cell.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.02 }}
            className={cn(
              'relative rounded-lg p-2 border cursor-default overflow-hidden',
              cell.onClick && 'cursor-pointer hover:scale-[1.02] transition-transform'
            )}
            style={{ borderColor: color + '40', backgroundColor: color + Math.round(opacity * 255).toString(16).padStart(2, '0') }}
            onClick={cell.onClick}
            title={`${cell.label}: ${cell.value}${cell.count !== undefined ? ` (${cell.count})` : ''}`}
          >
            <p className="text-2xs font-semibold truncate" style={{ color }}>
              {cell.label}
            </p>
            {cell.sublabel && (
              <p className="text-2xs text-slate-500 truncate">{cell.sublabel}</p>
            )}
            {showValues && (
              <p className="text-sm font-bold mt-0.5" style={{ color }}>
                {cell.value}
                {cell.count !== undefined && (
                  <span className="text-2xs font-normal ml-1">({cell.count})</span>
                )}
              </p>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
