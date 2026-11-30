// 저금통 캐릭터 그림 (스티커 그림체). 이미지 파일 없이 SVG 코드로 그려서 앱 용량이 늘지 않아요.
/* eslint-disable */
const STAGE_COLORS = [
  // 빈 저금통, 아기, 통통, 황금
  { hi: '#FFF1F3', base: '#FFD6DD', dark: '#F2A9B7', deep: '#E58A9C', ink: '#4A2F36' },
  { hi: '#FFE6EB', base: '#FFBFCB', dark: '#F497A9', deep: '#E57890', ink: '#4A2F36' },
  { hi: '#FFE0E7', base: '#FFAABB', dark: '#F28399', deep: '#DE6380', ink: '#4A2F36' },
  { hi: '#FFF6C9', base: '#FFD54F', dark: '#F2B01E', deep: '#D98F00', ink: '#5A3B00' },
]
const FAT = [0, 0, 1, 1] // 통통함

function parts(stage: number) {
  const f = FAT[stage]
  return { rx: 82 + f * 10, ry: 72 + f * 3 }
}

function crown(c: string, outline?: string) {
  const st = outline ? `stroke="${outline}" stroke-width="5" stroke-linejoin="round"` : ''
  return `<g transform="translate(120 30)">
    <path d="M-26 14 L-30 -12 L-14 2 L0 -18 L14 2 L30 -12 L26 14 Z" fill="${c}" ${st}/>
    <circle cx="0" cy="-18" r="4" fill="#FF6B8B"/><circle cx="-30" cy="-12" r="3.2" fill="#6BC6FF"/><circle cx="30" cy="-12" r="3.2" fill="#6BC6FF"/>
  </g>`
}
function sparkles(fill: string) {
  const s = (x: number, y: number, r: number) => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${fill}"/>`
  return `<g class="sparkle">${s(26, 70, 13)}${s(214, 50, 10)}${s(222, 150, 12)}${s(18, 160, 8)}</g>`
}

// ② 스티커 (굵은 테두리 + 흰 외곽선)
export function stickerPig(stage: number, happy: boolean): string {
  const c = STAGE_COLORS[stage], { rx, ry } = parts(stage), gold = stage === 3
  const ink = '#3B2A2F', sw = 5
  const o = `stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"`
  const shape = (extra?: string) => `
    <path d="M${120 + rx - 6} 140 q22 -4 20 -22 q-2 -14 -14 -8 q-8 6 2 12" stroke="${extra || ink}" stroke-width="${extra ? 20 : 6}" fill="none" stroke-linecap="round"/>
    <rect x="78" y="176" width="26" height="34" rx="11" ${extra ? `fill="${extra}" stroke="${extra}" stroke-width="16"` : `fill="${c.dark}" ${o}`}/>
    <rect x="136" y="176" width="26" height="34" rx="11" ${extra ? `fill="${extra}" stroke="${extra}" stroke-width="16"` : `fill="${c.dark}" ${o}`}/>
    <path d="M66 76 Q54 26 100 52 Z" ${extra ? `fill="${extra}" stroke="${extra}" stroke-width="22" stroke-linejoin="round"` : `fill="${c.dark}" ${o}`}/>
    <path d="M174 76 Q186 26 140 52 Z" ${extra ? `fill="${extra}" stroke="${extra}" stroke-width="22" stroke-linejoin="round"` : `fill="${c.dark}" ${o}`}/>
    <ellipse cx="120" cy="${200 - ry}" rx="${rx}" ry="${ry}" ${extra ? `fill="${extra}" stroke="${extra}" stroke-width="16"` : `fill="${c.base}" ${o}`}/>`
  const eyes = happy
    ? `<path d="M84 112 Q93 101 102 112" stroke="${ink}" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M138 112 Q147 101 156 112" stroke="${ink}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="93" cy="110" rx="7" ry="9" fill="${ink}"/><ellipse cx="147" cy="110" rx="7" ry="9" fill="${ink}"/><circle cx="95" cy="106" r="2.6" fill="#fff"/><circle cx="149" cy="106" r="2.6" fill="#fff"/>`
  return `<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg">
  ${gold ? sparkles('#FFC21A') : ''}
  <g transform="translate(3 5)" opacity=".12">${shape('#000')}</g>
  ${shape('#fff')}
  ${shape()}
  <path d="M${120 - rx + 22} ${200 - ry + 10} Q${120 - rx + 40} ${200 - ry * 1.85} 110 ${200 - ry * 1.9}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M72 64 Q66 44 88 56" fill="none" stroke="${c.hi}" stroke-width="5" stroke-linecap="round"/>
  <path d="M168 64 Q174 44 152 56" fill="none" stroke="${c.hi}" stroke-width="5" stroke-linecap="round"/>
  <rect x="100" y="${136 - ry}" width="40" height="10" rx="5" fill="${ink}"/>
  ${eyes}
  <ellipse cx="74" cy="134" rx="12" ry="7" fill="#FF6F8E" opacity=".5"/><ellipse cx="166" cy="134" rx="12" ry="7" fill="#FF6F8E" opacity=".5"/>
  <ellipse cx="120" cy="142" rx="27" ry="19" fill="${c.dark}" ${o}/>
  <ellipse cx="111" cy="143" rx="4.5" ry="6.5" fill="${ink}"/><ellipse cx="129" cy="143" rx="4.5" ry="6.5" fill="${ink}"/>
  <path d="M110 170 Q120 ${happy ? 180 : 175} 130 170" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  ${gold ? crown('#FFC21A', ink) : ''}
</svg>`
}

