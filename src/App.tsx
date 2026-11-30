import { useEffect, useState } from 'react'
import { todayKey } from './lib/date'
import { clink, haptic } from './lib/feedback'
import { DEFAULT_DATA, loadData, saveData, stageOf, totalSaved, type AppData, type Category } from './lib/model'
import { IconCalendar, IconPig, IconSettings } from './components/icons'
import { Calendar } from './screens/Calendar'
import { Home } from './screens/Home'
import { Onboarding } from './screens/Onboarding'
import { Settings } from './screens/Settings'
import { SpentSheet } from './screens/SpentSheet'

type Tab = 'home' | 'calendar' | 'settings'

export default function App() {
  const [data, setData] = useState<AppData | null>(null)
  const [tab, setTab] = useState<Tab>('home')
  const [sheet, setSheet] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    loadData().then(setData).catch(() => setData(DEFAULT_DATA))
  }, [])

  if (!data) return <div className="loading" />

  const update = (next: AppData) => {
    setData(next)
    void saveData(next)
  }

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2200)
  }

  if (!data.onboarded) {
    return (
      <Onboarding
        dailyAmount={data.dailyAmount}
        monthlyGoal={data.monthlyGoal}
        onDone={(dailyAmount, monthlyGoal) => update({ ...data, dailyAmount, monthlyGoal, onboarded: true })}
      />
    )
  }

  const handleZero = () => {
    const before = stageOf(totalSaved(data)).stage
    const next: AppData = { ...data, records: { ...data.records, [todayKey()]: { type: 'zero', amount: data.dailyAmount } } }
    update(next)
    if (data.sound) clink()
    const after = stageOf(totalSaved(next)).stage
    if (after !== before) {
      haptic('confetti')
      showToast(`짠! 저금통이 ${after.name}로 변신했어요`)
    } else {
      haptic('success')
    }
  }

  const handleSpent = (amount: number, category: Category) => {
    update({ ...data, records: { ...data.records, [todayKey()]: { type: 'spent', amount, category } } })
    setSheet(false)
    showToast('기록했어요. 내일 다시 채워요!')
  }

  const handleUndo = () => {
    const records = { ...data.records }
    delete records[todayKey()]
    update({ ...data, records })
  }

  return (
    <div className="app">
      <main className="content">
        {tab === 'home' && <Home data={data} onZero={handleZero} onSpent={() => setSheet(true)} onUndo={handleUndo} />}
        {tab === 'calendar' && <Calendar data={data} />}
        {tab === 'settings' && <Settings data={data} onChange={(patch) => update({ ...data, ...patch })} />}
      </main>

      <nav className="tabbar">
        {([
          ['home', <IconPig />, '저금통'],
          ['calendar', <IconCalendar />, '달력'],
          ['settings', <IconSettings />, '설정'],
        ] as const).map(([id, icon, label]) => (
          <button key={id} className={`tab ${tab === id ? 'tab--on' : ''}`} onClick={() => { setTab(id); haptic('tap') }}>
            <span className="tab__icon">{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {sheet && <SpentSheet onClose={() => setSheet(false)} onSave={handleSpent} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
