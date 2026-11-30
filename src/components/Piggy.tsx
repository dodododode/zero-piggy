import { STAGES, type Stage } from '../lib/model'
import { stickerPig } from './pigArt'

interface Props {
  stage: Stage
  bounce: boolean
  happy: boolean
}

/** 저금통 캐릭터. 모인 금액 단계에 따라 색과 크기가 바뀌고, 황금 돼지는 왕관을 써요. */
export function Piggy({ stage, bounce, happy }: Props) {
  const index = Math.max(0, STAGES.indexOf(stage))
  return (
    <div className={`piggy ${bounce ? 'piggy--bounce' : ''}`} style={{ transform: `scale(${stage.scale})` }}>
      <div
        className="piggy__art"
        role="img"
        aria-label={stage.name}
        dangerouslySetInnerHTML={{ __html: stickerPig(index, happy) }}
      />
    </div>
  )
}
