import { addDays, todayKey } from './date'
import { loadText, saveText } from './storage'

export const CATEGORIES = ['식비', '카페', '교통', '쇼핑', '기타'] as const
export type Category = (typeof CATEGORIES)[number]

export type DayRecord =
  | { type: 'zero'; amount: number } // 0원인 날: 저금통에 넣은 금액(그날의 '평소 하루 지출')
  | { type: 'spent'; amount: number; category: Category } // 쓴 날: 쓴 금액

export interface AppData {
  version: 1
  onboarded: boolean
  dailyAmount: number // 평소 하루 지출 = 0원인 날 저금통에 들어가는 금액
  monthlyGoal: number // 이번 달 0원 날 목표(일)
  sound: boolean
  records: Record<string, DayRecord>
}

export const DEFAULT_DATA: AppData = {
  version: 1,
  onboarded: false,
  dailyAmount: 10000,
  monthlyGoal: 10,
  sound: true,
  records: {},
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

/** 저금통에 모인 총액 (실제 돈이 아니라 아낀 금액 기록) */
export function totalSaved(data: AppData): number {
  return Object.values(data.records).reduce((sum, r) => (r.type === 'zero' ? sum + r.amount : sum), 0)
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

export function monthZeroDays(data: AppData, year: number, month: number): number {
  const prefix = `${year}-${String(month).padStart(2, '0')}-`
  return Object.entries(data.records).filter(([k, r]) => k.startsWith(prefix) && r.type === 'zero').length
}

export interface Stage {
  min: number
  name: string
  scale: number
  body: string
  dark: string
  golden?: boolean
}

// 모인 금액에 따라 저금통이 커지고 변신해요.
export const STAGES: Stage[] = [
  { min: 0, name: '빈 저금통', scale: 0.78, body: '#FFD3DA', dark: '#F5A3B1' },
  { min: 10000, name: '아기 돼지', scale: 0.86, body: '#FFC2CD', dark: '#F28FA2' },
  { min: 50000, name: '통통 돼지', scale: 0.96, body: '#FFB1C0', dark: '#EE7D93' },
  { min: 100000, name: '황금 돼지', scale: 1.04, body: '#FFD45C', dark: '#E8A90C', golden: true },
]

export function stageOf(total: number): { stage: Stage; next?: Stage } {
  let i = 0
  STAGES.forEach((s, idx) => {
    if (total >= s.min) i = idx
  })
  return { stage: STAGES[i], next: STAGES[i + 1] }
}
