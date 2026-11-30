import { useState } from 'react'
import { Button } from '@toss/tds-mobile'
import { won } from '../lib/date'

interface Props {
  dailyAmount: number
  monthlyGoal: number
  onDone: (dailyAmount: number, monthlyGoal: number) => void
}

const AMOUNTS = [5000, 10000, 15000, 20000, 30000]
const GOALS = [5, 10, 15, 20]

/** 처음 한 번만 보이는 설정 화면. 건너뛰면 기본값(1만 원, 10일)으로 시작해요. */
export function Onboarding({ dailyAmount, monthlyGoal, onDone }: Props) {
  const [amount, setAmount] = useState(dailyAmount)
  const [goal, setGoal] = useState(monthlyGoal)

  return (
    <div className="screen onboarding">
      <div className="onboarding__body">
        <h1 className="title">돈을 안 쓴 날,<br />저금통을 채워요</h1>
        <p className="desc">평소 하루에 쓰는 만큼 저금통에 들어가요.<br />실제 돈이 아니라 아낀 금액을 기록하는 거예요.</p>

        <h2 className="label">평소 하루 지출</h2>
        <div className="chips">
          {AMOUNTS.map((a) => (
            <button key={a} className={`chip ${a === amount ? 'chip--on' : ''}`} onClick={() => setAmount(a)}>
              {won(a)}
            </button>
          ))}
        </div>

        <h2 className="label">이번 달 0원 날 목표</h2>
        <div className="chips">
          {GOALS.map((g) => (
            <button key={g} className={`chip ${g === goal ? 'chip--on' : ''}`} onClick={() => setGoal(g)}>
              {g}일
            </button>
          ))}
        </div>
      </div>

      <div className="bottom-actions">
        <Button display="full" size="xlarge" onClick={() => onDone(amount, goal)}>
          시작하기
        </Button>
        <button className="text-btn" onClick={() => onDone(dailyAmount, monthlyGoal)}>
          건너뛰기
        </button>
      </div>
    </div>
  )
}
