// 날짜는 항상 기기 시간 기준 'YYYY-MM-DD' 문자열로 다뤄요.
export function toKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayKey(): string {
  return toKey(new Date())
}

export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split('-').map(Number)
  return toKey(new Date(y, m - 1, d + n))
}

export function won(n: number): string {
  return `${n.toLocaleString('ko-KR')}원`
}
