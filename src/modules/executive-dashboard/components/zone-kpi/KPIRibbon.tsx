import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, Minus, AlertTriangle, Briefcase,
  Eye, RefreshCw, PiggyBank, BarChart2, Activity, ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu, formatPercent } from '@/lib/format'
import AnimatedCounter from '@/components/ui/AnimatedCounter/AnimatedCounter'
import SparklineChart from './SparklineChart'
import type { DashboardKPIs } from '../../types'

interface Props {
  kpis: DashboardKPIs
  sparklines: Record<string, number[]>
  loading?: boolean
}

interface KPIConfig {
  id: string
  label: string
  sublabel: string
  icon: typeof AlertTriangle
  value: number
  displayValue: string
  change?: number
  changeDir: 'up' | 'down' | 'neutral'
  changeGoodDir: 'up' | 'down'
  badge?: string
  badgeColor?: string
  sparklineKey?: string
  sparklineColor?: string
  accent: string
  accentBg: string
  sub1?: string
  sub2?: string
  intel?: string          // mini AI insight line
  critical?: boolean      // elevated treatment
  pulse?: boolean         // pulsing urgency dot
}

function KPICardSkeleton() {
  return (
    <div className="flex-shrink-0 w-[232px] rounded-xl border border-slate-200 p-4 space-y-3 animate-pulse bg-white">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 skeleton rounded-lg" />
        <div className="h-3 skeleton rounded w-24" />
      </div>
      <div className="h-7 skeleton rounded w-32" />
      <div className="h-8 skeleton rounded w-full" />
      <div className="h-3 skeleton rounded w-20" />
    </div>
  )
}

export default function KPIRibbon({ kpis, sparklines, loading }: Props) {
  if (loading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-1 scrollable">
        {Array.from({ length: 8 }).map((_, i) => <KPICardSkeleton key={i} />)}
      </div>
    )
  }

  const cards: KPIConfig[] = [
    {
      id: 'exposure',
      label: 'Total Portfolio',
      sublabel: 'Gross Exposure',
      icon: BarChart2,
      value: kpis.totalExposure,
      displayValue: formatNu(kpis.totalExposure, true),
      change: kpis.totalExposureChange,
      changeDir: 'up',
      changeGoodDir: 'down',
      sparklineKey: 'exposure',
      sparklineColor: '#3B82F6',
      accent: '#3B82F6',
      accentBg: '#EFF6FF',
      sub1: `+${kpis.totalExposureChange}% vs last month`,
      sub2: '14 branches active',
      intel: 'Construction + Tourism = 37% of portfolio',
    },
    {
      id: 'risky',
      label: 'Risky Exposure',
      sublabel: 'High + Critical Risk',
      icon: AlertTriangle,
      value: kpis.riskyExposure,
      displayValue: formatNu(kpis.riskyExposure, true),
      change: kpis.riskyExposureChange,
      changeDir: 'up',
      changeGoodDir: 'down',
      sparklineKey: 'risky',
      sparklineColor: '#F97316',
      accent: '#F97316',
      accentBg: '#FFF7ED',
      sub1: `${formatPercent(kpis.riskyExposurePct, 1)} of portfolio`,
      sub2: `+${kpis.riskyExposureChange}% MoM`,
      intel: 'Construction sector: 38% of risky exposure',
      critical: true,
    },
    {
      id: 'npl',
      label: 'NPL Ratio',
      sublabel: 'Predicted NPA Exposure',
      icon: TrendingUp,
      value: kpis.nplRatio,
      displayValue: `${kpis.nplRatio.toFixed(2)}%`,
      change: kpis.nplChange,
      changeDir: 'up',
      changeGoodDir: 'down',
      sparklineKey: 'npl',
      sparklineColor: '#EF4444',
      accent: '#EF4444',
      accentBg: '#FEF2F2',
      sub1: formatNu(kpis.predictedNPA, true) + ' predicted NPA',
      sub2: `${kpis.npaProbability}% probability`,
      intel: 'Exceeds RMA 5% threshold by +0.82pp',
      critical: true,
      pulse: true,
    },
    {
      id: 'alerts',
      label: 'Active Alerts',
      sublabel: 'System-wide',
      icon: Activity,
      value: kpis.activeAlerts,
      displayValue: String(kpis.activeAlerts),
      change: kpis.alertChange,
      changeDir: 'up',
      changeGoodDir: 'down',
      badge: `${kpis.criticalAlerts} Critical`,
      badgeColor: 'bg-red-100 text-red-700',
      sparklineKey: 'alerts',
      sparklineColor: '#EF4444',
      accent: '#EF4444',
      accentBg: '#FEF2F2',
      sub1: `${kpis.criticalAlerts} critical · ${kpis.highAlerts} high`,
      sub2: `+${kpis.alertChange} this week`,
      intel: '12 high-severity alerts pending first review',
      critical: true,
      pulse: true,
    },
    {
      id: 'cases',
      label: 'Active Cases',
      sublabel: 'Investigations',
      icon: Briefcase,
      value: kpis.activeCases,
      displayValue: String(kpis.activeCases),
      change: kpis.caseChange,
      changeDir: kpis.caseChange < 0 ? 'down' : 'up',
      changeGoodDir: 'down',
      badge: `${kpis.escalatedCases} Escalated`,
      badgeColor: 'bg-orange-100 text-orange-700',
      sparklineKey: 'cases',
      sparklineColor: '#F97316',
      accent: '#8B5CF6',
      accentBg: '#F5F3FF',
      sub1: `${kpis.escalatedCases} escalated · ${kpis.pendingReviewCases} review`,
      sub2: `${kpis.caseChange > 0 ? '+' : ''}${kpis.caseChange} vs last week`,
      intel: '8 cases overdue SLA — CRO escalation required',
    },
    {
      id: 'observation',
      label: 'Under Observation',
      sublabel: 'RMA Aligned',
      icon: Eye,
      value: kpis.observationAccounts3M + kpis.observationAccounts6M,
      displayValue: String(kpis.observationAccounts3M + kpis.observationAccounts6M),
      changeDir: 'neutral',
      changeGoodDir: 'down',
      badge: kpis.observationBreaches > 0 ? `${kpis.observationBreaches} Breached` : undefined,
      badgeColor: 'bg-red-100 text-red-700',
      accent: '#0EA5E9',
      accentBg: '#F0F9FF',
      sub1: `3M: ${kpis.observationAccounts3M} · 6M: ${kpis.observationAccounts6M}`,
      sub2: `${kpis.observationBreaches} breach indicators`,
      intel: '3 accounts within 14 days of period end',
      pulse: kpis.observationBreaches > 0,
    },
    {
      id: 'restructured',
      label: 'Restructured',
      sublabel: 'Active Accounts',
      icon: RefreshCw,
      value: kpis.restructuredCount,
      displayValue: String(kpis.restructuredCount),
      changeDir: 'neutral',
      changeGoodDir: 'down',
      accent: '#8B5CF6',
      accentBg: '#F5F3FF',
      sub1: formatNu(kpis.restructuredExposure, true) + ' exposure',
      sub2: `${kpis.restructuringSuccess}% rehabilitation rate`,
      intel: '58% rehab rate — +2pp improvement YoY',
    },
    {
      id: 'recovery',
      label: 'Recovery Pipeline',
      sublabel: 'Active Recovery',
      icon: PiggyBank,
      value: kpis.recoveryPipeline,
      displayValue: formatNu(kpis.recoveryPipeline, true),
      changeDir: 'neutral',
      changeGoodDir: 'up',
      accent: '#10B981',
      accentBg: '#ECFDF5',
      sub1: `${kpis.recoveryStages} pipeline stages`,
      sub2: `${kpis.recoveryEfficiency}% recovery efficiency`,
      intel: 'Litigation stage: BTN 248M — highest urgency',
    },
  ]

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollable">
      {cards.map((card, i) => {
        const Icon = card.icon
        const isNeg = card.changeDir === 'up' && card.changeGoodDir === 'down'
        const TrendIcon = card.changeDir === 'up' ? TrendingUp : card.changeDir === 'down' ? TrendingDown : Minus
        const trendColor = card.changeDir === 'neutral'
          ? 'text-slate-400'
          : isNeg ? 'text-red-500' : 'text-emerald-500'

        // Premium card background for critical metrics
        const cardStyle = card.critical
          ? {
              background: `linear-gradient(145deg, #ffffff 55%, ${card.accentBg} 100%)`,
              boxShadow: `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04), inset 0 0 0 1px ${card.accent}1a`,
            }
          : {}

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.055, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'flex-shrink-0 w-[232px] rounded-xl border overflow-hidden',
              'hover:shadow-card-hover hover:scale-[1.01] transition-all duration-200 cursor-pointer group',
              card.critical
                ? 'border-slate-200'
                : 'bg-white border-slate-200 shadow-card',
            )}
            style={card.critical ? cardStyle : {}}
          >
            {/* Top accent bar — thicker for critical */}
            <div
              className={cn('w-full', card.critical ? 'h-[3px]' : 'h-[2px]')}
              style={{ backgroundColor: card.accent }}
            />

            <div className="p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: card.accentBg }}
                  >
                    <Icon size={13} style={{ color: card.accent }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 leading-tight">{card.label}</p>
                    <p className="text-2xs text-slate-400">{card.sublabel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {card.pulse && (
                    <div className="relative">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: card.accent }} />
                      <div
                        className="absolute inset-0 rounded-full animate-ping"
                        style={{ backgroundColor: card.accent, opacity: 0.4 }}
                      />
                    </div>
                  )}
                  <ChevronRight size={12} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                </div>
              </div>

              {/* Primary value — larger for critical */}
              <div className="flex items-end gap-2 mb-1">
                <span className={cn(
                  'font-black text-slate-800 tabular-nums leading-none tracking-tight',
                  card.critical ? 'text-[1.65rem]' : 'text-2xl'
                )}>
                  <AnimatedCounter
                    value={typeof card.value === 'number' ? card.value : 0}
                    format={
                      card.id === 'npl'
                        ? (n) => n.toFixed(2) + '%'
                        : ['exposure', 'risky', 'recovery'].includes(card.id)
                        ? (n) => formatNu(n, true)
                        : undefined
                    }
                  />
                </span>
                {card.change !== undefined && (
                  <div className={cn('flex items-center gap-0.5 text-xs font-semibold mb-0.5', trendColor)}>
                    <TrendIcon size={11} />
                    <span>{Math.abs(card.change)}{card.id === 'npl' ? 'pp' : '%'}</span>
                  </div>
                )}
              </div>

              {/* Badge */}
              {card.badge && (
                <span className={cn('inline-block text-2xs font-bold px-1.5 py-0.5 rounded-full mb-2', card.badgeColor)}>
                  {card.badge}
                </span>
              )}

              {/* Sparkline */}
              {card.sparklineKey && sparklines[card.sparklineKey] && (
                <div className="my-2">
                  <SparklineChart
                    data={sparklines[card.sparklineKey]}
                    color={card.sparklineColor ?? card.accent}
                    height={34}
                  />
                </div>
              )}

              {/* Sub info */}
              <div className="border-t border-slate-100 pt-2 mt-1 space-y-0.5">
                <p className="text-2xs text-slate-500">{card.sub1}</p>
                <p className="text-2xs text-slate-400">{card.sub2}</p>
              </div>

              {/* Mini intel insight */}
              {card.intel && (
                <div
                  className="mt-2 px-2 py-1 rounded-md"
                  style={{ backgroundColor: `${card.accent}0d` }}
                >
                  <p className="text-2xs font-medium leading-tight" style={{ color: `${card.accent}cc` }}>
                    {card.intel}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
