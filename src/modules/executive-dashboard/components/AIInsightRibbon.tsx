import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const INSIGHTS = [
  { text: 'Portfolio stress elevated 4.2% over 60 days — SME construction and tourism sectors driving primary deterioration pressure', severity: 'high' as const },
  { text: '14 critical alerts active — 3 cases escalated to CRO level — Dorji Construction and Mountain View Hotels require immediate management action', severity: 'critical' as const },
  { text: 'Construction sector NPL ratio 8.4% exceeds RMA 7% monitoring threshold — enhanced sector provisioning assessment initiated', severity: 'critical' as const },
  { text: 'Samdrup Jongkhar branch: highest risk acceleration in portfolio — NPL ratio 9.1% (+1.8pp MoM) — branch-level escalation recommended', severity: 'high' as const },
  { text: '34 salary stoppage alerts across retail portfolio — BTN 124M exposure under active stress monitoring — EMI default risk elevated', severity: 'high' as const },
  { text: 'Rate shock scenario +2%: projects 2,860 borrower impacts and BTN 720M additional NPA risk — provision buffer assessment required', severity: 'medium' as const },
]

const SEVERITY_DOT: Record<typeof INSIGHTS[0]['severity'], string> = {
  critical: 'bg-red-500',
  high:     'bg-orange-400',
  medium:   'bg-yellow-400',
}

export default function AIInsightRibbon() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setDir(1)
      setIdx(i => (i + 1) % INSIGHTS.length)
    }, 6500)
    return () => clearInterval(id)
  }, [])

  function navigate(d: number) {
    setDir(d)
    setIdx(i => (i + d + INSIGHTS.length) % INSIGHTS.length)
  }

  const current = INSIGHTS[idx]

  return (
    <div
      className="flex items-center gap-3 px-5 py-2 border-b border-white/[0.07] flex-shrink-0"
      style={{ background: 'linear-gradient(90deg, #0C1526 0%, #16213E 50%, #0C1526 100%)' }}
    >
      {/* AI badge */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <div className="flex items-center gap-1 bg-blue-500/15 border border-blue-500/25 rounded px-1.5 py-0.5">
          <Brain size={9} className="text-blue-400" />
          <span className="text-2xs font-black text-blue-400 tracking-[0.15em]">AI</span>
        </div>
        <div className="w-px h-3 bg-white/[0.08]" />
      </div>

      {/* Rotating insight */}
      <div className="flex-1 relative overflow-hidden" style={{ height: '18px' }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: dir > 0 ? 10 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: dir > 0 ? -10 : 10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center gap-2"
          >
            <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', SEVERITY_DOT[current.severity])} />
            <p className="text-2xs text-slate-300 truncate">{current.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="flex items-center gap-0.5">
          {INSIGHTS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i) }}
              className="flex items-center justify-center"
            >
              <div className={cn(
                'rounded-full transition-all duration-300',
                i === idx ? 'w-3 h-1 bg-blue-400' : 'w-1 h-1 bg-white/20 hover:bg-white/40'
              )} />
            </button>
          ))}
        </div>
        <span className="text-2xs text-slate-600 tabular-nums w-6">{idx + 1}/{INSIGHTS.length}</span>
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => navigate(-1)}
            className="w-4 h-4 flex items-center justify-center rounded text-slate-600 hover:text-slate-300 transition-colors"
          >
            <ChevronLeft size={11} />
          </button>
          <button
            onClick={() => navigate(1)}
            className="w-4 h-4 flex items-center justify-center rounded text-slate-600 hover:text-slate-300 transition-colors"
          >
            <ChevronRight size={11} />
          </button>
        </div>
      </div>
    </div>
  )
}
