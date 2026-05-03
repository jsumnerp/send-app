import { useState, useMemo } from 'react'
import { useAuth } from './hooks/useAuth'
import { useTrainingData } from './hooks/useTrainingData'
import { AuthScreen } from './components/AuthScreen'
import { TodayPanel } from './components/TodayPanel'
import { WeekPanel, NutritionPanel, ProgressPanel, ProgramPanel } from './components/Panels'
import { program, days } from './data/program'

const TABS = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'Week' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'progress', label: 'Progress' },
  { id: 'program', label: 'Program' }
]

export default function App() {
  const { session, loading: authLoading, signIn, verifyCode, signOut, user } = useAuth()

  if (authLoading) {
    return <div className="loading-screen">Loading…</div>
  }

  if (!session) {
    return <AuthScreen onSignIn={signIn} onVerifyCode={verifyCode} />
  }

  return <AuthedApp user={user} onSignOut={signOut} />
}

function AuthedApp({ user, onSignOut }) {
  const data = useTrainingData(user.id)
  const [activeTab, setActiveTab] = useState('today')

  const stats = useMemo(() => {
    const completedSessions = Object.values(data.sessions).filter(s => s.complete).length
    const weekNum = Math.max(1, Math.floor(completedSessions / 5) + 1)
    const streak = calcStreak(data.sessions)
    return { completedSessions, weekNum, streak }
  }, [data.sessions])

  if (data.loading) {
    return <div className="loading-screen">Syncing…</div>
  }

  return (
    <div className="container">
      <header>
        <div>
          <h1 className="logo">SEND<span>//</span></h1>
          <div className="subtitle">Training Protocol · v1.0 · 72→78kg</div>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="stats">
            <div>Week<span>{stats.weekNum}</span></div>
            <div>Sessions<span>{stats.completedSessions}</span></div>
            <div>Streak<span>{stats.streak}</span></div>
          </div>
          <button className="signout-btn" onClick={onSignOut}>Sign Out</button>
        </div>
      </header>

      <nav className="tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {activeTab === 'today' && <TodayPanel data={data} />}
      {activeTab === 'week' && <WeekPanel />}
      {activeTab === 'nutrition' && <NutritionPanel />}
      {activeTab === 'progress' && <ProgressPanel data={data} />}
      {activeTab === 'program' && <ProgramPanel />}
    </div>
  )
}

function calcStreak(sessions) {
  let streak = 0
  const today = new Date()
  for (let i = 0; i < 30; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dayKey = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]
    const ws = (() => {
      const dd = new Date(d)
      const dy = dd.getDay()
      const diff = dd.getDate() - dy + (dy === 0 ? -6 : 1)
      return new Date(dd.setDate(diff)).toISOString().slice(0, 10)
    })()
    const key = `${ws}_${dayKey}`
    const s = sessions[key]
    if (program[dayKey].rest || s?.complete) {
      streak++
    } else if (i === 0) {
      continue
    } else {
      break
    }
  }
  return streak
}
