import { addDays, todayKey } from './date'
import { loadText, saveText } from './storage'

export const CATEGORIES = ['식비', '카페', '교통', '쇼핑', '기타'] as const
export type Category = (typeof CATEGORIES)[number]

export type DayRecord =
  | { type: 'zero'; amount: number } // 0원인 날: 그날 아낀 금액(그날의 '평소 하루 지출')
  | { type: 'spent'; amount: number; category: Category } // 쓴 날: 쓴 금액

export interface DonePig {
  doneAt: string // 황금 돼지를 완성하고 새 저금통을 시작한 날
  days: number // 그 저금통에 모은 0원 날 수
  amount: number // 그 저금통에 기록된 아낀 금액
}

export interface AppData {
  version: 1
  onboarded: boolean
  dailyAmount: number // 평소 하루 지출 = 0원인 날 아낀 금액으로 기록
  monthlyGoal: number // 이번 달 0원 날 목표(일)
  sound: boolean
  records: Record<string, DayRecord>
  pigStart: string // 지금 저금통을 시작한 날 (이 날부터의 0원 날로 돼지가 자라요)
  donePigs: DonePig[] // 완성한 황금 돼지 도감
}

export const DEFAULT_DATA: AppData = {
  version: 1,
  onboarded: false,
  dailyAmount: 10000,
  monthlyGoal: 10,
  sound: true,
  records: {},
  pigStart: '0000-00-00',
  donePigs: [],
}

const KEY = 'zero-piggy:data'

export async function loadData(): Promise<AppData> {
  const raw = await loadText(KEY)
  if (!raw) return DEFAULT_DATA
  try {
    return { ...DEFAULT_DATA, ...(JSON.parse(raw) as Partial<AppData>) }
  } catch {
    return DEFAULT_DATA
  }
}

export function saveData(data: AppData): Promise<void> {
  return saveText(KEY, JSON.stringify(data))
}

/** 지금 저금통의 0원 날 수와 아낀 금액 */
export function currentPig(data: AppData): { days: number; amount: number } {
  let days = 0
  let amount = 0
  for (const [k, r] of Object.entries(data.records)) {
    if (k >= data.pigStart && r.type === 'zero') {
      days += 1
      amount += r.amount
    }
  }
  return { days, amount }
}

/** 오늘(또는 오늘 기록이 없으면 어제)부터 거꾸로 이어진 0원 날 수 */
export function currentStreak(data: AppData): number {
  let key = todayKey()
  if (data.records[key]?.type !== 'zero') key = addDays(key, -1)
  let n = 0
  while (data.records[key]?.type === 'zero') {
    n += 1
    key = addDays(key, -1)
  }
  return n
}

/** 어제 기록을 빠뜨렸는지 (예전에 기록한 적이 있는 사람만) */
export function missedYesterday(data: AppData): boolean {
  const y = addDays(todayKey(), -1)
  if (data.records[y]) return false
  return Object.keys(data.records).some((k) => k < y)
}

export function monthZeroDays(data: AppData, year: number, month: number): number {
  const prefix = `${year}-${String(month).padStart(2, '0')}-`
  return Object.entries(data.records).filter(([k, r]) => k.startsWith(prefix) && r.type === 'zero').length
}

export interface Stage {
  days: number // 이 단계가 되는 0원 날 수
  name: string
  scale: number
}

// 0원 날이 쌓일수록 저금통이 자라요. 첫날 바로 변신하지 않도록 3일부터 시작해요.
export const STAGES: Stage[] = [
  { days: 0, name: '빈 저금통', scale: 0.82 },
  { days: 3, name: '아기 돼지', scale: 0.88 },
  { days: 10, name: '통통 돼지', scale: 0.97 },
  { days: 20, name: '황금 돼지', scale: 1 },
]

export function stageIndex(days: number): number {
  let i = 0
  STAGES.forEach((s, idx) => {
    if (days >= s.days) i = idx
  })
  return i
}
