import { useCallback, useEffect, useRef, useState } from 'react'
import { addDays, todayKey } from './lib/date'
import { initAds, preloadRewardAd, watchRewardAd } from './lib/ads'
import { clink, haptic } from './lib/feedback'
import { currentPig, DEFAULT_DATA, loadData, saveData, stageIndex, STAGES, type AppData, type Category, type DayRecord } from './lib/model'
import { IconCalendar, IconPig, IconSettings } from './components/icons'
import { Calendar } from './screens/Calendar'
import { DaySheet } from './screens/DaySheet'
import { Home } from './screens/Home'
import { Onboarding } from './screens/Onboarding'
import { Settings } from './screens/Settings'

type Tab = 'home' | 'calendar' | 'settings'

const WEEK = ['일', '월', '화', '수', '목', '금', '토']
function dayTitle(key: string): string {
  if (key === todayKey()) return '오늘'
  if (key === addDays(todayKey(), -1)) return '어제'
  const [y, m, d] = key.split('-').map(Number)
  return `${m}월 ${d}일 (${WEEK[new Date(y, m - 1, d).getDay()]})`
}

export default function App() {
  const [data, setData] = useState<AppData | null>(null)
  const [tab, setTab] = useState<Tab>('home')
  const [sheet, setSheet] = useState<{ date: string; mode: 'zero' | 'spent' } | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [levelUp, setLevelUp] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    loadData().then(setData).catch(() => setData(DEFAULT_DATA))
    void initAds()
  }, [])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  const closeSheet = useCallback(() => setSheet(null), [])

  if (!data) return <div className="loading" />

  const update = (next: AppData) => {
    setData(next)
    void saveData(next)
  }

  if (!data.onboarded) {
    return (
      <Onboarding
        dailyAmount={data.dailyAmount}
        monthlyGoal={data.monthlyGoal}
        onDone={(dailyAmount, monthlyGoal) => update({ ...data, dailyAmount, monthlyGoal, onboarded: true, pigStart: todayKey() })}
      />
    )
  }

  /** 하루 기록을 바꾸고, 저금통이 변신했으면 축하해요 */
  const setRecord = (date: string, record: DayRecord | null) => {
    const records = { ...data.records }
    if (record) records[date] = record
    else delete records[date]
    const next = { ...data, records }
    const before = stageIndex(currentPig(data).days)
    const after = stageIndex(currentPig(next).days)
    update(next)
    if (after > before) {
      haptic('confetti')
      setLevelUp(STAGES[after].name)
      window.setTimeout(() => setLevelUp(null), 2600)
      if (tab !== 'home') showToast(`짠! 저금통이 ${STAGES[after].name}로 변신했어요`)
    } else if (record?.type === 'zero') {
      haptic('success')
    }
    return next
  }

  /** 지난 날인데 기록이 없으면 '놓친 날'이에요. 채우려면 광고를 봐요. */
  const needsAd = (date: string) => date !== todayKey() && !data.records[date]

  const openSheet = (date: string, mode: 'zero' | 'spent') => {
    if (needsAd(date)) void preloadRewardAd()
    setSheet({ date, mode })
  }

  const handleZero = async (date: string) => {
    if (needsAd(date)) {
      const result = await watchRewardAd()
      if (result === 'closed') {
        showToast('광고를 끝까지 보면 채울 수 있어요')
        return
      }
    }
    setRecord(date, { type: 'zero', amount: data.dailyAmount })
    if (data.sound && date === todayKey()) clink()
    if (date !== todayKey()) showToast(`${dayTitle(date)} 0원으로 기록했어요`)
    setSheet(null)
  }

  const handleSpent = (date: string, amount: number, category: Category) => {
    setRecord(date, { type: 'spent', amount, category })
    setSheet(null)
    showToast(date === todayKey() ? '기록했어요. 내일 다시 채워요!' : `${dayTitle(date)} 기록을 남겼어요`)
  }

  const handleClear = (date: string) => {
    setRecord(date, null)
    setSheet(null)
  }

  const handleNewPig = () => {
    const pig = currentPig(data)
    // 오늘 아직 기록 전이면 오늘부터, 이미 기록했으면 내일부터 새 저금통이 자라요
    const startToday = !data.records[todayKey()]
    update({ ...data, donePigs: [...data.donePigs, { doneAt: todayKey(), ...pig }], pigStart: startToday ? todayKey() : addDays(todayKey(), 1) })
    showToast(startToday ? '황금 돼지를 도감에 넣었어요. 새 저금통 시작!' : '황금 돼지를 도감에 넣었어요. 내일부터 새 저금통이에요!')
  }

  return (
    <div className="app">
      <main className="content">
        {tab === 'home' && (
          <Home
            data={data}
            levelUp={levelUp}
            onZero={() => handleZero(todayKey())}
            onSpent={() => openSheet(todayKey(), 'spent')}
            onUndo={() => handleClear(todayKey())}
            onFixYesterday={() => openSheet(addDays(todayKey(), -1), 'zero')}
            onNewPig={handleNewPig}
          />
        )}
        {tab === 'calendar' && <Calendar data={data} onPickDay={(date) => openSheet(date, 'zero')} />}
        {tab === 'settings' && <Settings data={data} onChange={(patch) => update({ ...data, ...patch })} />}
      </main>

      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}

      <nav className="tabbar">
        {([
          ['home', <IconPig />, '저금통'],
          ['calendar', <IconCalendar />, '달력'],
          ['settings', <IconSettings />, '설정'],
        ] as const).map(([id, icon, label]) => (
          <button
            key={id}
            className={`tab ${tab === id ? 'tab--on' : ''}`}
            aria-current={tab === id ? 'page' : undefined}
            onClick={() => { setTab(id); setToast(null); haptic('tap') }}
          >
            <span className="tab__icon">{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {sheet && (
        <DaySheet
          key={sheet.date}
          title={dayTitle(sheet.date)}
          dailyAmount={data.dailyAmount}
          record={data.records[sheet.date]}
          initialMode={sheet.mode}
          needsAd={needsAd(sheet.date)}
          onClose={closeSheet}
          onZero={() => handleZero(sheet.date)}
          onSpent={(amount, category) => handleSpent(sheet.date, amount, category)}
          onClear={() => handleClear(sheet.date)}
        />
      )}
    </div>
  )
}
