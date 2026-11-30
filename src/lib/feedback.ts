import { generateHapticFeedback } from '@apps-in-toss/web-framework'

/** 진동 (토스 앱 밖에서는 조용히 무시돼요) */
export function haptic(type: 'tap' | 'success' | 'confetti' = 'tap') {
  try {
    void Promise.resolve(generateHapticFeedback({ type })).catch(() => {})
  } catch {
    /* 지원하지 않는 환경 */
  }
}

let ctx: AudioContext | null = null

/** 짤랑 소리. 파일 없이 소리를 만들어서 앱 용량이 늘지 않아요. */
export function clink() {
  try {
    ctx ??= new AudioContext()
    const now = ctx.currentTime
    ;[1760, 2637].forEach((freq, i) => {
      const osc = ctx!.createOscillator()
      const gain = ctx!.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, now + i * 0.06)
      gain.gain.exponentialRampToValueAtTime(0.25, now + i * 0.06 + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.35)
      osc.connect(gain).connect(ctx!.destination)
      osc.start(now + i * 0.06)
      osc.stop(now + i * 0.06 + 0.4)
    })
  } catch {
    /* 소리를 못 내는 환경 */
  }
}
