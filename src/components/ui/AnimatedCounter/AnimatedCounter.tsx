import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  value: number
  duration?: number
  format?: (n: number) => string
  className?: string
  prefix?: string
  suffix?: string
}

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export default function AnimatedCounter({
  value,
  duration = 1200,
  format,
  className,
  prefix = '',
  suffix = '',
}: Props) {
  const [display, setDisplay] = useState(0)
  const startRef = useRef<number | null>(null)
  const startValueRef = useRef(0)
  const rafRef = useRef<number>()

  useEffect(() => {
    startValueRef.current = display
    startRef.current = null

    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOut(progress)
      const current = startValueRef.current + (value - startValueRef.current) * eased
      setDisplay(Math.round(current))
      if (progress < 1) rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [value, duration])

  const formatted = format ? format(display) : display.toLocaleString('en-IN')

  return (
    <span className={cn('tabular-nums', className)}>
      {prefix}{formatted}{suffix}
    </span>
  )
}
