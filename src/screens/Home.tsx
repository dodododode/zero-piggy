import { useState } from 'react'
import { Button } from '@toss/tds-mobile'
import { Piggy } from '../components/Piggy'
import { won, todayKey } from '../lib/date'
import { currentPig, currentStreak, missedYesterday, stageIndex, STAGES, type AppData } from '../lib/model'

interface Props {
  data: AppData
  levelUp: string | null // 방금 변신한 단계 이름 (축하 연출용)
  onZero: () => void
  onSpent: () => void
  onUndo: () => void
  onFixYesterday: () => void
  onNewPig: () => void
}

export function Home({ data, levelUp, onZero, onSpent, onUndo, onFixYesterday, onNewPig }: Props) {
  const [dropping, setDropping] = useState(false)
  const { days, amount } = currentPig(data)
  const streak = currentStreak(data)
  const si = stageIndex(days)
  const stage = STAGES[si]
  const next = STAGES[si + 1]
  const today = data.records[todayKey()]
  const progress = next ? (days - stage.days) / (next.days - stage.days) : 1

  const handleZero = () => {
    if (dropping) return
    setDropping(true)
    onZero()
    window.setTimeout(() => setDropping(false), 900)
  }

  return (
    <div className="screen home">
      {missedYesterday(data) ? (
        <button className="streak streak--missed" onClick={onFixYesterday}>
          어제 기록을 놓쳤어요 · <u>기록하기</u>
        </button>
      ) : (
        <div className="streak">{streak > 0 ? `연속 0원 ${streak}일째` : '오늘부터 0원 도전!'}</div>
      )}

      <div className="total">
        <div className="total__label">{stage.name} · 0원 날</div>
        <div className="total__amount">{days}일</div>
        <div className="total__sub">아낀 금액 {won(amount)}</div>
      </div>

      <div className="piggy-stage">
        {dropping && <div className="coin" aria-hidden="true">♥</div>}
        {levelUp && (
          <div className="levelup" role="status">
            <span>짠! {levelUp}로 변신했어요</span>
          </div>
        )}
        <Piggy
          stage={si}
          bounce={dropping}
          happy={today?.type === 'zero'}
          levelUp={!!levelUp}
          label={`${stage.name}, 0원 날 ${days}일${today?.type === 'zero' ? ', 오늘 기록함' : ''}`}
        />
      </div>

      <div className="next">
        <div className="bar" aria-hidden="true"><div className="bar__fill" style={{ width: `${Math.max(progress, 0.04) * 100}%` }} /></div>
        <ol className="roadmap" aria-label="저금통 단계">
          {STAGES.map((s, i) => (
            <li key={s.name} className={i <= si ? 'on' : ''} aria-current={i === si ? 'step' : undefined}>
              <span className="roadmap__dot" />
              {s.name}
              <small>{s.days}일</small>
            </li>
          ))}
        </ol>
        {next ? (
          <div className="next__text">{next.name}까지 0원 날 {next.days - days}일 남았어요</div>
        ) : (
          <button className="newpig" onClick={onNewPig}>
            황금 돼지 완성! <u>도감에 넣고 새 저금통 시작</u>
          </button>
        )}
      </div>

      <p className="notice">실제 돈이 아니라 아낀 금액을 기록하는 앱이에요</p>

      <div className="bottom-actions">
        {!today && (
          <>
            <Button display="block" size="xlarge" onClick={handleZero}>
              오늘 0원! 저금통에 넣기
            </Button>
            <button className="text-btn" onClick={onSpent}>오늘은 썼어요</button>
          </>
        )}
        {today?.type === 'zero' && (
          <>
            <div className="done">오늘 아낀 {won(today.amount)}을 기록했어요</div>
            <button className="text-btn" onClick={onUndo}>실수로 눌렀어요</button>
          </>
        )}
        {today?.type === 'spent' && (
          <>
            <div className="done">오늘은 {won(today.amount)} 썼어요. 내일 다시 채워요!</div>
            <button className="text-btn" onClick={onUndo}>기록 지우기</button>
          </>
        )}
        {data.donePigs.length > 0 && <p className="collection">완성한 황금 돼지 {data.donePigs.length}마리</p>}
      </div>
    </div>
  )
}
