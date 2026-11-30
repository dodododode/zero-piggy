import { useState } from 'react'
import { toKey, todayKey, won } from '../lib/date'
import { monthZeroDays, type AppData } from '../lib/model'

const WEEK = ['일', '월', '화', '수', '목', '금', '토']

/** 이번 달 동전 도장 달력 */
export function Calendar({ data }: { data: AppData }) {
  const now = new Date()
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() + 1 })
  const first = new Date(ym.y, ym.m - 1, 1)
  const days = new Date(ym.y, ym.m, 0).getDate()
  const cells: (number | null)[] = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const today = todayKey()

  let spentSum = 0
  for (let d = 1; d <= days; d++) {
    const r = data.records[toKey(new Date(ym.y, ym.m - 1, d))]
    if (r?.type === 'spent') spentSum += r.amount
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
        <div><span>0원 날</span><b>{zeroDays}일{isThisMonth ? ` / 목표 ${data.monthlyGoal}일` : ''}</b></div>
        <div><span>쓴 돈</span><b>{won(spentSum)}</b></div>
      </div>

      <div className="cal-grid">
        {WEEK.map((w) => <div key={w} className="cal-week">{w}</div>)}
        {cells.map((d, i) => {
          if (d === null) return <div key={`e${i}`} />
          const key = toKey(new Date(ym.y, ym.m - 1, d))
          const r = data.records[key]
          return (
            <div key={key} className={`cal-cell ${key === today ? 'cal-cell--today' : ''}`}>
              <span className="cal-day">{d}</span>
              {r?.type === 'zero' && <span className="stamp">🪙</span>}
              {r?.type === 'spent' && <span className="spent">{r.amount >= 10000 ? `${Math.round(r.amount / 1000)}천` : r.amount.toLocaleString('ko-KR')}</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
