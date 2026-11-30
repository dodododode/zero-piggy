import { won } from '../lib/date'
import type { AppData } from '../lib/model'

interface Props {
  data: AppData
  onChange: (patch: Partial<AppData>) => void
}

const AMOUNTS = [5000, 10000, 15000, 20000, 30000]
const GOALS = [5, 10, 15, 20]

export function Settings({ data, onChange }: Props) {
  return (
    <div className="screen settings">
      <h1 className="title-sm">설정</h1>

      <h2 className="label">평소 하루 지출 <small>앞으로 기록하는 0원 날부터 적용돼요</small></h2>
      <div className="chips">
        {AMOUNTS.map((a) => (
          <button key={a} className={`chip ${a === data.dailyAmount ? 'chip--on' : ''}`} onClick={() => onChange({ dailyAmount: a })}>
            {won(a)}
          </button>
        ))}
      </div>

      <h2 className="label">이번 달 0원 날 목표</h2>
      <div className="chips">
        {GOALS.map((g) => (
          <button key={g} className={`chip ${g === data.monthlyGoal ? 'chip--on' : ''}`} onClick={() => onChange({ monthlyGoal: g })}>
            {g}일
          </button>
        ))}
      </div>

      <div className="row">
        <span>짤랑 소리</span>
        <button className={`switch ${data.sound ? 'switch--on' : ''}`} onClick={() => onChange({ sound: !data.sound })} aria-pressed={data.sound} aria-label="짤랑 소리">
          <span />
        </button>
      </div>

      <div className="info">
        <p>• 0원 저금통은 실제 돈을 보관하거나 보내지 않아요. 돈을 안 쓴 날을 기록하는 앱이에요.</p>
        <p>• 기록은 이 휴대폰에만 저장돼요. 토스 앱을 지우거나 기기를 바꾸면 기록이 사라질 수 있어요.</p>
      </div>
    </div>
  )
}
