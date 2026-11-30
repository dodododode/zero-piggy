import { useState } from 'react'
import { Button } from '@toss/tds-mobile'
import { won } from '../lib/date'
import { stickerPig } from '../components/pigArt'

interface Props {
  dailyAmount: number
  monthlyGoal: number
  onDone: (dailyAmount: number, monthlyGoal: number) => void
}

const AMOUNTS = [5000, 10000, 15000, 20000, 30000]
const GOALS = [5, 10, 15, 20]

/** 처음 한 번만 보이는 설정 화면. 기본값(1만 원, 10일)이 미리 골라져 있어서 바로 시작해도 돼요. */
export function Onboarding({ dailyAmount, monthlyGoal, onDone }: Props) {
  const [amount, setAmount] = useState(dailyAmount)
  const [goal, setGoal] = useState(monthlyGoal)

  return (
    <div className="screen onboarding">
      <div className="onboarding__body">
        <div className="onboarding__pig" aria-hidden="true" dangerouslySetInnerHTML={{ __html: stickerPig(1, true) }} />
        <h1 className="title">돈을 안 쓴 날,<br />저금통을 채워요</h1>
        <p className="desc">0원 날이 쌓일수록 돼지가 자라서 20일이면 황금 돼지가 돼요.<br />실제 돈이 아니라 아낀 금액을 기록하는 앱이에요.</p>

        <h2 className="label">평소 하루 지출 <small>0원인 날 아낀 금액으로 기록돼요</small></h2>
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
        <Button display="block" size="xlarge" onClick={() => onDone(amount, goal)}>
          시작하기
        </Button>
      </div>
    </div>
  )
}
