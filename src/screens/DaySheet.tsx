import { useEffect, useState } from 'react'
import { Button } from '@toss/tds-mobile'
import { won } from '../lib/date'
import { CATEGORIES, type Category, type DayRecord } from '../lib/model'

interface Props {
  title: string // 예: "오늘", "11월 28일 (금)"
  dailyAmount: number
  record?: DayRecord
  initialMode: 'zero' | 'spent'
  /** 놓친 날을 0원으로 채울 때는 짧은 광고를 봐요 */
  needsAd?: boolean
  onClose: () => void
  onZero: () => void | Promise<void>
  onSpent: (amount: number, category: Category) => void
  onClear: () => void
}

/** 하루 기록 바텀시트. 오늘은 '썼어요' 입력, 지난 날은 0원/썼어요를 고르거나 지울 수 있어요. */
export function DaySheet({ title, dailyAmount, record, initialMode, needsAd = false, onClose, onZero, onSpent, onClear }: Props) {
  const [mode, setMode] = useState<'zero' | 'spent'>(record?.type ?? initialMode)
  const [amount, setAmount] = useState(record?.type === 'spent' ? String(record.amount) : '')
  const [category, setCategory] = useState<Category>(record?.type === 'spent' ? record.category : '식비')
  const [busy, setBusy] = useState(false)
  const value = Math.min(Number(amount.replace(/[^0-9]/g, '')), 99_999_999)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="sheet-dim" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${title} 기록`}>
        <div className="sheet__head">
          <h2 className="sheet__title">{title}은 어땠나요?</h2>
          <button className="sheet__close" onClick={onClose} aria-label="닫기">✕</button>
        </div>

        <div className="segment" role="tablist">
          <button role="tab" aria-selected={mode === 'zero'} className={mode === 'zero' ? 'on' : ''} onClick={() => setMode('zero')}>0원이었어요</button>
          <button role="tab" aria-selected={mode === 'spent'} className={mode === 'spent' ? 'on' : ''} onClick={() => setMode('spent')}>썼어요</button>
        </div>

        {mode === 'zero' ? (
          <>
            <p className="sheet__desc">아낀 금액 {won(dailyAmount)}이 저금통에 기록돼요.</p>
            {needsAd && <p className="hint">놓친 날은 짧은 광고를 보고 채울 수 있어요.</p>}
          </>
        ) : (
          <>
            <label className="amount-input">
              <input
                inputMode="numeric"
                placeholder="0"
                aria-label="쓴 금액"
                value={value ? value.toLocaleString('ko-KR') : ''}
                onChange={(e) => setAmount(e.target.value)}
                autoFocus
              />
              <span>원</span>
            </label>
            <div className="chips">
              {CATEGORIES.map((c) => (
                <button key={c} className={`chip ${c === category ? 'chip--on' : ''}`} aria-pressed={c === category} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
            <p className="hint">저금통은 줄어들지 않아요. 다음 날 다시 채우면 돼요!</p>
          </>
        )}

        <div className="sheet__actions">
          <Button
            display="block"
            size="xlarge"
            disabled={busy || (mode === 'spent' && !value)}
            onClick={async () => {
              if (mode === 'spent') return onSpent(value, category)
              setBusy(true)
              try { await onZero() } finally { setBusy(false) }
            }}
          >
            {mode === 'zero' && needsAd ? (busy ? '광고 불러오는 중…' : '광고 보고 채우기') : '기록하기'}
          </Button>
          {record && <button className="text-btn" onClick={onClear}>기록 지우기</button>}
        </div>
      </div>
    </div>
  )
}
