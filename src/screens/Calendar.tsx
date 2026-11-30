import { useState } from 'react'
import { MiniPig } from '../components/Piggy'
import { addDays, toKey, todayKey, won } from '../lib/date'
import { monthZeroDays, type AppData } from '../lib/model'
import { AdBanner } from '../components/AdBanner'

const WEEK = ['일', '월', '화', '수', '목', '금', '토']
const EDIT_DAYS = 7 // 오늘 포함 최근 7일은 눌러서 기록할 수 있어요

function short(n: number): string {
  if (n >= 10000) return `${Math.round(n / 1000) / 10}만`
  return n.toLocaleString('ko-KR')
}

/** 이번 달 돼지 도장 달력 */
export function Calendar({ data, onPickDay }: { data: AppData; onPickDay: (date: string) => void }) {
  const now = new Date()
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() + 1 })
  const first = new Date(ym.y, ym.m - 1, 1)
  const days = new Date(ym.y, ym.m, 0).getDate()
  const cells: (number | null)[] = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const today = todayKey()
  const editFrom = addDays(today, -(EDIT_DAYS - 1))

  let spentSum = 0
  let savedSum = 0
  for (let d = 1; d <= days; d++) {
    const r = data.records[toKey(new Date(ym.y, ym.m - 1, d))]
    if (r?.type === 'spent') spentSum += r.amount
    if (r?.type === 'zero') savedSum += r.amount
  }
  const zeroDays = monthZeroDays(data, ym.y, ym.m)
  const isThisMonth = ym.y === now.getFullYear() && ym.m === now.getMonth() + 1

  const move = (delta: number) => {
    const d = new Date(ym.y, ym.m - 1 + delta, 1)
    setYm({ y: d.getFullYear(), m: d.getMonth() + 1 })
  }

  return (
    <div className="screen calendar">
      <div className="cal-head">
        <button className="icon-btn" onClick={() => move(-1)} aria-label="지난달">‹</button>
        <h1 className="cal-title">{ym.y}년 {ym.m}월</h1>
        <button className="icon-btn" onClick={() => move(1)} disabled={isThisMonth} aria-label="다음 달">›</button>
      </div>

      <div className="cal-summary">
        <div><span>0원 날</span><b>{zeroDays}일{isThisMonth ? ` / ${data.monthlyGoal}일` : ''}</b></div>
        <div><span>아낀 금액</span><b>{won(savedSum)}</b></div>
        <div><span>쓴 돈</span><b>{won(spentSum)}</b></div>
      </div>

      <div className="cal-grid">
        {WEEK.map((w) => <div key={w} className="cal-week">{w}</div>)}
        {cells.map((d, i) => {
          if (d === null) return <div key={`e${i}`} />
          const key = toKey(new Date(ym.y, ym.m - 1, d))
          const r = data.records[key]
          const editable = key >= editFrom && key <= today
          const missed = editable && !r && key < today
          const cls = `cal-cell ${key === today ? 'cal-cell--today' : ''} ${missed ? 'cal-cell--missed' : ''} ${key > today ? 'cal-cell--future' : ''}`
          const content = (
            <>
              <span className="cal-day">{d}</span>
              {r?.type === 'zero' && <MiniPig />}
              {r?.type === 'spent' && <span className="spent">{short(r.amount)}</span>}
              {missed && <span className="cal-plus" aria-hidden="true">+</span>}
            </>
          )
          return editable ? (
            <button key={key} className={cls} onClick={() => onPickDay(key)} aria-label={`${ym.m}월 ${d}일 ${r ? (r.type === 'zero' ? '0원' : `${r.amount}원 씀`) : '기록 없음'}, 눌러서 기록`}>
              {content}
            </button>
          ) : (
            <div key={key} className={cls}>{content}</div>
          )
        })}
      </div>
      <p className="cal-help">최근 7일은 날짜를 눌러서 기록하거나 고칠 수 있어요</p>
      <AdBanner />
    </div>
  )
}
