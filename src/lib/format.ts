// Bhutan currency formatting (Nu / BTN)

export function formatNu(value: number, compact = false): string {
  if (compact) {
    if (value >= 10_000_000) return `Nu. ${(value / 10_000_000).toFixed(2)}Cr`
    if (value >= 100_000) return `Nu. ${(value / 100_000).toFixed(2)}L`
    if (value >= 1_000) return `Nu. ${(value / 1_000).toFixed(1)}K`
  }
  return `Nu. ${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
}

export function formatPercent(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`
}

export function formatDate(date: string | Date, style: 'short' | 'medium' | 'long' = 'medium'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  if (style === 'short') return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
  if (style === 'long') return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const diff = Date.now() - d.getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  return formatDate(d, 'short')
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-IN')
}

export function truncate(str: string, len: number): string {
  return str.length > len ? str.slice(0, len) + '…' : str
}
