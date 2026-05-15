import { sleep } from '@/lib/utils'

// Simulate realistic network latency (150–500ms)
export async function mockDelay(min = 150, max = 400) {
  const ms = min + Math.floor(Math.random() * (max - min))
  await sleep(ms)
}

export function paginate<T>(data: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize
  const end = start + pageSize
  return {
    data: data.slice(start, end),
    total: data.length,
    page,
    pageSize,
    totalPages: Math.ceil(data.length / pageSize),
  }
}

export function filterBySearch<T>(data: T[], query: string, fields: (keyof T)[]): T[] {
  if (!query.trim()) return data
  const q = query.toLowerCase()
  return data.filter(item =>
    fields.some(f => String(item[f] ?? '').toLowerCase().includes(q))
  )
}

export function sortBy<T>(data: T[], key: keyof T, dir: 'asc' | 'desc' = 'asc'): T[] {
  return [...data].sort((a, b) => {
    const av = a[key], bv = b[key]
    if (av === bv) return 0
    const cmp = av < bv ? -1 : 1
    return dir === 'asc' ? cmp : -cmp
  })
}
