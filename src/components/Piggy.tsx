import { STAGES } from '../lib/model'
import { stickerPig } from './pigArt'

interface Props {
  stage: number
  bounce: boolean
  happy: boolean
  levelUp: boolean
  label: string
}

/** 저금통 캐릭터. 단계에 따라 색과 크기가 바뀌고, 황금 돼지는 왕관을 써요. */
export function Piggy({ stage, bounce, happy, levelUp, label }: Props) {
  return (
    <div
      className={`piggy ${bounce ? 'piggy--bounce' : ''} ${levelUp ? 'piggy--levelup' : ''}`}
      style={{ transform: `scale(${STAGES[stage].scale})` }}
    >
      <div className="piggy__art" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: stickerPig(stage, happy) }} />
    </div>
  )
}

/** 달력 도장용 작은 돼지 얼굴 */
export function MiniPig() {
  return (
    <svg viewBox="0 0 32 28" width="22" height="19" aria-hidden="true">
      <path d="M6 9 L5 2 L12 6Z M26 9 L27 2 L20 6Z" fill="#F497A9" stroke="#3B2A2F" strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="16" cy="15" rx="13" ry="11.5" fill="#FFBFCB" stroke="#3B2A2F" strokeWidth="1.8" />
      <circle cx="11" cy="13" r="1.4" fill="#3B2A2F" />
      <circle cx="21" cy="13" r="1.4" fill="#3B2A2F" />
      <ellipse cx="16" cy="18" rx="4.6" ry="3.4" fill="#F497A9" stroke="#3B2A2F" strokeWidth="1.4" />
      <circle cx="14.4" cy="18" r="0.9" fill="#3B2A2F" />
      <circle cx="17.6" cy="18" r="0.9" fill="#3B2A2F" />
    </svg>
  )
}
