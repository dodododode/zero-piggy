import { loadFullScreenAd, showFullScreenAd, TossAds } from '@apps-in-toss/web-framework'

/**
 * 광고 그룹 ID.
 * 지금은 공식 테스트 ID예요. 개발·테스트 중에 진짜 ID를 쓰면 정책 위반이 될 수 있어서,
 * 콘솔에서 받은 진짜 ID는 검수에 낼 때 바꿔 넣어요.
 */
export const AD_IDS = {
  /** 놓친 날 채우기 (리워드) */
  reward: 'ait-ad-test-rewarded-id',
  /** 달력 화면 아래 배너 */
  banner: 'ait-ad-test-banner-id',
}

function supported(check: () => boolean): boolean {
  try {
    return check()
  } catch {
    return false
  }
}

/** 앱을 켤 때 한 번 배너 광고를 준비해요. 준비가 끝나야 배너를 붙일 수 있어요. */
let initPromise: Promise<boolean> | null = null
export function initAds(): Promise<boolean> {
  if (initPromise) return initPromise
  initPromise = new Promise<boolean>((resolve) => {
    if (!supported(() => TossAds.initialize.isSupported())) return resolve(false)
    try {
      TossAds.initialize({
        callbacks: { onInitialized: () => resolve(true), onInitializationFailed: () => resolve(false) },
      })
    } catch {
      resolve(false) // 광고가 없어도 앱은 그대로 써요
    }
  })
  return initPromise
}

export function canShowBanner(): boolean {
  return supported(() => TossAds.attachBanner.isSupported())
}

/** 배너를 붙이고, 떼는 함수를 돌려줘요 */
export function attachBanner(target: HTMLElement, onEmpty: () => void): () => void {
  try {
    const slot = TossAds.attachBanner(AD_IDS.banner, target, {
      theme: 'light',
      tone: 'grey',
      variant: 'card',
      callbacks: { onNoFill: onEmpty, onAdFailedToRender: onEmpty },
    })
    return () => slot.destroy()
  } catch {
    onEmpty()
    return () => {}
  }
}

export function canShowRewardAd(): boolean {
  return supported(() => loadFullScreenAd.isSupported() && showFullScreenAd.isSupported())
}

// 리워드 광고는 미리 불러 두면 버튼을 눌렀을 때 바로 나와요 (그룹당 1개만 준비돼요)
let ready = false
let loading: Promise<boolean> | null = null

export function preloadRewardAd(): Promise<boolean> {
  if (ready) return Promise.resolve(true)
  if (loading) return loading
  if (!canShowRewardAd()) return Promise.resolve(false)
  loading = new Promise<boolean>((resolve) => {
    const timer = window.setTimeout(() => done(false), 8000)
    let off = () => {}
    function done(ok: boolean) {
      window.clearTimeout(timer)
      ready = ok
      loading = null
      off()
      resolve(ok)
    }
    try {
      off = loadFullScreenAd({
        options: { adGroupId: AD_IDS.reward },
        onEvent: (e) => e.type === 'loaded' && done(true),
        onError: () => done(false),
      })
    } catch {
      done(false)
    }
  })
  return loading
}

/**
 * 리워드 광고를 보여줘요.
 * - 'rewarded': 끝까지 봤어요 → 기록해요
 * - 'closed': 중간에 닫았어요 → 기록하지 않아요
 * - 'unavailable': 광고를 못 불러왔어요 (토스 앱 밖, 광고 없음 등) → 사용자를 막지 않고 그냥 기록해요
 */
export async function watchRewardAd(): Promise<'rewarded' | 'closed' | 'unavailable'> {
  const ok = await preloadRewardAd()
  if (!ok) return 'unavailable'
  ready = false // 한 번 보여준 광고는 다시 못 써요
  return new Promise((resolve) => {
    let earned = false
    let settled = false
    const finish = (r: 'rewarded' | 'closed' | 'unavailable') => {
      if (settled) return
      settled = true
      resolve(r)
      void preloadRewardAd() // 다음 광고를 미리 준비
    }
    try {
      showFullScreenAd({
        options: { adGroupId: AD_IDS.reward },
        onEvent: (e) => {
          if (e.type === 'userEarnedReward') {
            earned = true
            finish('rewarded') // 일부 안드로이드 버전은 닫힘 이벤트가 안 와서 보상 시점에 바로 끝내요
          } else if (e.type === 'dismissed') finish(earned ? 'rewarded' : 'closed')
          else if (e.type === 'failedToShow') finish('unavailable')
        },
        onError: () => finish('unavailable'),
      })
    } catch {
      finish('unavailable')
    }
  })
}
