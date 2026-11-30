import { useState } from 'react'
import { Button } from '@toss/tds-mobile'
import { Piggy } from '../components/Piggy'
import { won, todayKey } from '../lib/date'
import { currentStreak, stageOf, totalSaved, type AppData } from '../lib/model'

interface Props {
  data: AppData
  onZero: () => void
  onSpent: () => void
  onUndo: () => void
}

export function Home({ data, onZero, onSpent, onUndo }: Props) {
  const [dropping, setDropping] = useState(false)
  const total = totalSaved(data)
  const streak = currentStreak(data)
  const { stage, next } = stageOf(total)
  const today = data.records[todayKey()]
  const progress = next ? Math.min(1, (total - stage.min) / (next.min - stage.min)) : 1

  const handleZero = () => {
    if (dropping) return
    setDropping(true)
    onZero()
    window.setTimeout(() => setDropping(false), 900)
  }

  return (
    <div className="screen home">
      <div className="streak">{streak > 0 ? `🔥 연속 0원 ${streak}일째` : '오늘부터 0원 도전!'}</div>

      <div className="total">
        <div className="total__label">{stage.name}에 모인 금액</div>
        <div className="total__amount">{won(total)}</div>
      </div>

      <div className="piggy-stage">
        {dropping && <div className="coin">₩</div>}
        <Piggy stage={stage} bounce={dropping} happy={today?.type === 'zero'} />
      </div>

      <div className="next">
        {next ? (
          <>
            <div className="bar"><div className="bar__fill" style={{ width: `${progress * 100}%` }} /></div>
            <div className="next__text">{next.name}까지 {won(next.min - total)}</div>
          </>
        ) : (
          <div className="next__text">황금 돼지 완성! 대단해요 ✨</div>
        )}
      </div>

      <p className="notice">실제 돈이 아니라 아낀 금액을 기록해요</p>

      <div className="bottom-actions">
        {!today && (
          <>
            <Button display="full" size="xlarge" onClick={handleZero}>
              오늘 0원! 저금통에 넣기
            </Button>
            <button className="text-btn" onClick={onSpent}>오늘은 썼어요</button>
          </>
        )}
        {today?.type === 'zero' && (
          <>
            <div className="done">오늘 저금통에 {won(today.amount)} 넣었어요 🐷</div>
            <button className="text-btn" onClick={onUndo}>실수로 눌렀어요</button>
          </>
        )}
        {today?.type === 'spent' && (
          <>
            <div className="done">오늘은 {won(today.amount)} 썼어요. 내일 다시 채워요!</div>
            <button className="text-btn" onClick={onUndo}>기록 지우기</button>
          </>
        )}
      </div>
    </div>
  )
}
