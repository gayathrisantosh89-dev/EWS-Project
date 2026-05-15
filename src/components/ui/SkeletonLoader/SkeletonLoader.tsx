import { cn } from '@/lib/utils'

interface Props {
  className?: string
  lines?: number
  width?: string
}

export default function SkeletonLoader({ className, lines = 1, width }: Props) {
  if (lines > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn('skeleton h-4 rounded', className)}
            style={{ width: i === lines - 1 ? '75%' : width ?? '100%' }}
          />
        ))}
      </div>
    )
  }
  return (
    <div
      className={cn('skeleton h-4 rounded', className)}
      style={{ width: width ?? '100%' }}
    />
  )
}
