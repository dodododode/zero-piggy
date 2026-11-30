import { useEffect, useRef, useState } from 'react'
import { attachBanner, canShowBanner, initAds } from '../lib/ads'

/** 화면 맨 아래 배너 광고 1개. 토스 앱 밖이거나 광고가 없으면 자리를 차지하지 않아요. */
export function AdBanner() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(canShowBanner)

  useEffect(() => {
    if (!show) return
    let detach = () => {}
    let alive = true
    void initAds().then((ok) => {
      if (!alive) return
      if (!ok || !ref.current) return setShow(false)
      detach = attachBanner(ref.current, () => setShow(false))
    })
    return () => { alive = false; detach() }
  }, [show])

  if (!show) return null
  return <div ref={ref} className="ad-banner" />
}
