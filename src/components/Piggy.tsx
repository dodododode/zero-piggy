import type { Stage } from '../lib/model'

interface Props {
  stage: Stage
  bounce: boolean
  happy: boolean
}

/** 저금통 캐릭터 (SVG로 직접 그려서 이미지 파일이 필요 없어요) */
export function Piggy({ stage, bounce, happy }: Props) {
  const { body, dark, golden } = stage
  return (
    <div className={`piggy ${bounce ? 'piggy--bounce' : ''}`} style={{ transform: `scale(${stage.scale})` }}>
      <svg viewBox="0 0 220 180" width="220" height="180" aria-label={stage.name} role="img">
        {golden && (
          <g className="sparkles" fill="#FFC21A">
            <path d="M28 40 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" />
            <path d="M192 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
            <path d="M200 120 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
          </g>
        )}
        {/* 다리 */}
        <rect x="58" y="138" width="22" height="28" rx="9" fill={dark} />
        <rect x="140" y="138" width="22" height="28" rx="9" fill={dark} />
        {/* 꼬리 */}
        <path d="M188 96 q18 -8 10 -22 q-8 -10 -14 2" stroke={dark} strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* 몸통 */}
        <ellipse cx="110" cy="100" rx="82" ry="62" fill={body} />
        {/* 귀 */}
        <path d="M62 52 L54 18 L90 40 Z" fill={dark} />
        <path d="M150 40 L172 16 L166 54 Z" fill={dark} />
        {/* 동전 넣는 구멍 */}
        <rect x="92" y="42" width="40" height="8" rx="4" fill={dark} />
        {/* 눈 */}
        {happy ? (
          <>
            <path d="M66 88 q8 -10 16 0" stroke="#3B2A2F" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M104 88 q8 -10 16 0" stroke="#3B2A2F" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="74" cy="88" r="6" fill="#3B2A2F" />
            <circle cx="112" cy="88" r="6" fill="#3B2A2F" />
          </>
        )}
        {/* 볼 */}
        <ellipse cx="62" cy="108" rx="10" ry="6" fill={golden ? '#FFB020' : '#FF9AAE'} opacity="0.7" />
        <ellipse cx="128" cy="108" rx="10" ry="6" fill={golden ? '#FFB020' : '#FF9AAE'} opacity="0.7" />
        {/* 코 */}
        <ellipse cx="40" cy="104" rx="18" ry="15" fill={dark} />
        <ellipse cx="34" cy="104" rx="3.5" ry="5" fill="#3B2A2F" />
        <ellipse cx="46" cy="104" rx="3.5" ry="5" fill="#3B2A2F" />
      </svg>
    </div>
  )
}
