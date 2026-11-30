import { useState } from 'react'
import { Button } from '@toss/tds-mobile'
import { CATEGORIES, type Category } from '../lib/model'

interface Props {
  onClose: () => void
  onSave: (amount: number, category: Category) => void
}

/** '오늘은 썼어요' 바텀시트. 금액과 카테고리만 한 번에 입력해요. */
export function SpentSheet({ onClose, onSave }: Props) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<Category>('식비')
  const value = Math.min(Number(amount.replace(/[^0-9]/g, '')), 99_999_999)

  return (
    <div className="sheet-dim" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="오늘 쓴 돈 기록">
        <div className="sheet__handle" />
        <h2 className="sheet__title">오늘은 얼마 썼나요?</h2>
        <div className="amount-input">
          <input
            inputMode="numeric"
            placeholder="0"
            value={value ? value.toLocaleString('ko-KR') : ''}
            onChange={(e) => setAmount(e.target.value)}
            autoFocus
          />
          <span>원</span>
        </div>
        <div className="chips">
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip ${c === category ? 'chip--on' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <p className="hint">저금통은 줄어들지 않아요. 내일 다시 채우면 돼요!</p>
        <Button display="full" size="xlarge" disabled={!value} onClick={() => onSave(value, category)}>
          기록하기
        </Button>
      </div>
    </div>
  )
}
