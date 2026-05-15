import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, AlertTriangle, TrendingUp, TrendingDown,
  ChevronRight, Building2, Zap, Target,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNu } from '@/lib/format'
import type { DashboardKPIs, BranchRisk } from '../../types'

interface Props {
  kpis: DashboardKPIs
  branches?: BranchRisk[]
  loading?: boolean
}

// ─── Static AI Intelligence Content ─────────────────────────────────────────

const AI_NARRATIVES = [
  'Portfolio stress elevated 4.2% over the past 60 days, driven primarily by SME construction exposure deterioration in Samdrup Jongkhar and Phuentsholing. Tourism sector cashflow disruptions impacting 28 borrowers representing BTN 870M in combined exposure.',
  'Construction sector NPL ratio reached 8.4% — exceeding the RMA monitoring threshold of 7%. Combined with hospitality sector stress at 7.8%, dual-sector deterioration signals elevated systemic credit risk requiring immediate CRO oversight and enhanced provisioning.',
  'Salary disruption signals detected across 459 retail borrowers (BTN 1.26B exposure). Stoppage cases up 34 accounts this month. Early stress indicators suggest increasing retail delinquency risk in Q2 2026 requiring proactive restructuring assessment.',
]

const EMERGING_THREATS = [
  { label: 'SME EMI delays rising', severity: 'critical' as const },
  { label: 'Construction payments halted — 14 projects', severity: 'critical' as const },
  { label: 'Tourism revenue −22% YTD', severity: 'high' as const },
  { label: '34 salary stoppages detected', severity: 'high' as const },
  { label: 'CIB adverse flags — 8 new cases', severity: 'medium' as const },
  { label: 'GDP growth revised to 4.2%', severity: 'medium' as const },
]

const AI_RECOMMENDATIONS = [
  { action: 'Escalate 8 construction borrowers to Special Mention category', priority: 'critical' as const },
  { action: 'Initiate restructuring review — Mountain View Hotels Ltd.', priority: 'critical' as const },
  { action: 'Trigger CAP revision for Dorji Construction — 2 milestones overdue', priority: 'high' as const },
  { action: 'Increase monitoring frequency — Phuentsholing SME portfolio', priority: 'high' as const },
]

// ─── Risk Level Computation ──────────────────────────────────────────────────

type RiskLevel = 'CRITICAL' | 'ELEVATED' | 'WATCH' | 'STABLE'

interface RiskOutlook {
  level: RiskLevel
  label: string
  color: string
  dim: string
  bg: string
}

function getRiskOutlook(kpis: DashboardKPIs): RiskOutlook {
  if (kpis.criticalAlerts > 10 || kpis.nplRatio > 6)
    return { level: 'CRITICAL', label: 'Critical Monitoring', color: '#EF4444', dim: '#7F1D1D', bg: 'rgba(239,68,68,0.12)' }
  if (kpis.criticalAlerts > 5 || kpis.nplRatio > 4)
    return { level: 'ELEVATED', label: 'Elevated Risk', color: '#F97316', dim: '#7C2D12', bg: 'rgba(249,115,22,0.12)' }
  if (kpis.criticalAlerts > 2 || kpis.nplRatio > 2)
    return { level: 'WATCH', label: 'Under Watch', color: '#EAB308', dim: '#713F12', bg: 'rgba(234,179,8,0.10)' }
  return { level: 'STABLE', label: 'Stable Portfolio', color: '#22C55E', dim: '#14532D', bg: 'rgba(34,197,94,0.10)' }
}

// ─── Chip Styles ─────────────────────────────────────────────────────────────

const THREAT_CHIP: Record<typeof EMERGING_THREATS[0]['severity'], string> = {
  critical: 'bg-red-500/20 text-red-300 border border-red-500/25',
  high:     'bg-orange-500/15 text-orange-300 border border-orange-500/25',
  medium:   'bg-yellow-500/12 text-yellow-300 border border-yellow-500/25',
}

const REC_BORDER: Record<typeof AI_RECOMMENDATIONS[0]['priority'], string> = {
  critical: 'border-l-red-500',
  high:     'border-l-orange-400',
  medium:   'border-l-yellow-400',
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function PortfolioIntelligenceCenter({ kpis, branches = [], loading }: Props) {
  const [narrativeIdx, setNarrativeIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setNarrativeIdx(i => (i + 1) % AI_NARRATIVES.length)
    }, 9000)
    return () => clearInterval(id)
  }, [])

  if (loading) {
    return <div className="h-[218px] skeleton rounded-2xl" />
  }

  const outlook = getRiskOutlook(kpis)
  const topBranches = [...branches]
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 3)

  const nplPctOfThreshold = Math.min((kpis.nplRatio / 5) * 100, 120)

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #0D2040 0%, #1B3462 48%, #0E2248 100%)',
        boxShadow: '0 20px 48px -8px rgba(13,32,64,0.4), 0 0 0 1px rgba(100,150,255,0.12), inset 0 1px 0 rgba(255,255,255,0.06)',
      }}
    >
      {/* Top accent gradient line */}
      <div
        className="h-[2px] w-full"
        style={{ background: `linear-gradient(90deg, ${outlook.color} 0%, ${outlook.color}60 35%, transparent 70%)` }}
      />

      {/* Intel header bar */}
      <div className="flex items-center justify-between px-6 py-2 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 bg-blue-400/15 border border-blue-400/20 rounded px-2 py-0.5">
            <Brain size={10} className="text-blue-300" />
            <span className="text-2xs font-bold text-blue-300 tracking-[0.12em]">PORTFOLIO INTELLIGENCE CENTER</span>
          </div>
          <span className="text-2xs text-slate-500">·</span>
          <span className="text-2xs text-slate-400 font-medium">AI-Assisted · Live Analysis</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xs text-slate-400 tabular-nums">
            {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
          </span>
          <span className="text-slate-500">·</span>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-2xs text-emerald-400 font-medium">Live</span>
          </div>
        </div>
      </div>

      {/* Main 3-column layout */}
      <div className="grid grid-cols-[240px_1fr_230px] divide-x divide-white/[0.08]">

        {/* ── Column 1: Risk Outlook ───────────────────────────────────── */}
        <div className="px-5 py-4">
          <p className="text-2xs font-bold text-blue-200/50 uppercase tracking-[0.1em] mb-3">
            Portfolio Risk Outlook
          </p>

          {/* Risk level badge */}
          <div className="flex items-center gap-2 mb-4">
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: outlook.color }} />
              <div
                className="absolute inset-0 rounded-full animate-ping"
                style={{ backgroundColor: outlook.color, opacity: 0.35 }}
              />
            </div>
            <span className="text-sm font-black tracking-widest" style={{ color: outlook.color }}>
              {outlook.level}
            </span>
          </div>

          {/* Key metrics */}
          <div className="space-y-2.5 mb-4">
            <div>
              <p className="text-2xs text-blue-200/50 mb-0.5">Total Exposure</p>
              <p className="text-xl font-black text-white tabular-nums leading-none tracking-tight">
                {formatNu(kpis.totalExposure, true)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-2xs text-blue-200/50 mb-0.5">NPL Ratio</p>
                <div className="flex items-center gap-1">
                  <p className="text-base font-bold text-red-300 tabular-nums">{kpis.nplRatio.toFixed(2)}%</p>
                  <TrendingUp size={10} className="text-red-300" />
                </div>
                <p className="text-2xs text-red-400/70">+{kpis.nplChange}pp MoM</p>
              </div>
              <div>
                <p className="text-2xs text-blue-200/50 mb-0.5">Critical</p>
                <p className="text-base font-bold text-orange-300 tabular-nums">{kpis.criticalAlerts}</p>
                <p className="text-2xs text-orange-400/70">{kpis.escalatedCases} escalated</p>
              </div>
            </div>
          </div>

          {/* RMA threshold bar */}
          <div
            className="rounded-lg p-2.5 border border-white/[0.08]"
            style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-2xs text-blue-200/50">vs RMA Threshold (5%)</p>
              <span className={cn(
                'text-2xs font-bold tabular-nums',
                kpis.nplRatio > 5 ? 'text-red-400' : 'text-emerald-400'
              )}>
                {kpis.nplRatio > 5 ? '▲' : '▼'} {((kpis.nplRatio / 5) * 100).toFixed(0)}%
              </span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(nplPctOfThreshold, 100)}%` }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background: kpis.nplRatio > 5
                    ? 'linear-gradient(90deg, #EF4444, #DC2626)'
                    : 'linear-gradient(90deg, #22C55E, #16A34A)',
                }}
              />
            </div>
          </div>
        </div>

        {/* ── Column 2: AI Narrative + Emerging Threats ────────────────── */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-2xs font-bold text-blue-200/50 uppercase tracking-[0.1em]">
              AI Portfolio Analysis
            </p>
            <div className="flex items-center gap-1.5">
              <Zap size={9} className="text-blue-300" />
              <span className="text-2xs text-blue-300/80 font-medium">AI Generated</span>
              <span className="text-2xs text-slate-500">·</span>
              <span className="text-2xs text-slate-500 tabular-nums">{narrativeIdx + 1}/{AI_NARRATIVES.length}</span>
            </div>
          </div>

          {/* Rotating narrative */}
          <div className="mb-4" style={{ minHeight: '54px' }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={narrativeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="text-sm text-slate-300 leading-[1.65]"
              >
                {AI_NARRATIVES[narrativeIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Narrative progress dots */}
          <div className="flex items-center gap-1 mb-4">
            {AI_NARRATIVES.map((_, i) => (
              <button key={i} onClick={() => setNarrativeIdx(i)}>
                <div className={cn(
                  'rounded-full transition-all duration-300',
                  i === narrativeIdx ? 'w-4 h-1 bg-blue-400' : 'w-1 h-1 bg-white/20 hover:bg-white/40'
                )} />
              </button>
            ))}
          </div>

          <div className="h-px bg-white/[0.08] mb-3.5" />

          {/* Emerging threats */}
          <div className="flex items-center gap-2 mb-2.5">
            <AlertTriangle size={10} className="text-orange-300 flex-shrink-0" />
            <p className="text-2xs font-bold text-blue-200/50 uppercase tracking-[0.1em]">Emerging Threats</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {EMERGING_THREATS.map((threat, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.08 + i * 0.04 }}
                className={cn('text-2xs px-2 py-0.5 rounded-full font-medium', THREAT_CHIP[threat.severity])}
              >
                {threat.label}
              </motion.span>
            ))}
          </div>
        </div>

        {/* ── Column 3: AI Recommendations + Branch Stress ─────────────── */}
        <div className="px-5 py-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Target size={10} className="text-blue-300/60" />
            <p className="text-2xs font-bold text-blue-200/50 uppercase tracking-[0.1em]">AI Recommendations</p>
          </div>

          <div className="space-y-1.5 mb-4">
            {AI_RECOMMENDATIONS.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + i * 0.06 }}
                className={cn(
                  'flex items-start gap-2 p-2 rounded-lg border-l-2 cursor-pointer transition-colors',
                  REC_BORDER[rec.priority],
                )}
                style={{ backgroundColor: 'rgba(255,255,255,0.035)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.065)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.035)')}
              >
                <ChevronRight size={9} className="text-slate-500 flex-shrink-0 mt-0.5" />
                <p className="text-2xs text-slate-300 leading-relaxed">{rec.action}</p>
              </motion.div>
            ))}
          </div>

          {/* Branch stress highlights */}
          {topBranches.length > 0 && (
            <>
              <div className="h-px bg-white/[0.08] mb-3" />
              <div className="flex items-center gap-1.5 mb-2">
                <Building2 size={10} className="text-blue-300/60" />
                <p className="text-2xs font-bold text-blue-200/50 uppercase tracking-[0.1em]">Branch Deterioration</p>
              </div>
              <div className="space-y-2">
                {topBranches.map(b => (
                  <div key={b.id} className="flex items-center gap-2">
                    <span className={cn(
                      'w-1.5 h-1.5 rounded-full flex-shrink-0',
                      b.riskLevel === 'critical' ? 'bg-red-500' :
                      b.riskLevel === 'high' ? 'bg-orange-400' : 'bg-yellow-400'
                    )} />
                    <span className="text-2xs text-blue-100/60 flex-1 truncate">{b.branch}</span>
                    <span className="text-2xs text-blue-100/50 tabular-nums font-medium">{b.riskScore}</span>
                    <TrendingUp size={9} className="text-red-300 flex-shrink-0" />
                    <span className="text-2xs text-red-300 tabular-nums">+{b.nplMovement.toFixed(1)}pp</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
