import { useState } from 'react'
import { program, meals, macros, principles, progressionRules, days } from '../data/program'

export function WeekPanel() {
  return (
    <>
      <h2 className="section-title">Weekly Schedule</h2>
      {days.map(d => {
        const s = program[d]
        return (
          <div key={d} className="exercise" style={{ marginBottom: '16px' }}>
            <div className="exercise-header">
              <div className="exercise-info">
                <div className="exercise-name" style={{ fontSize: '1.1rem' }}>{d} — {s.type}</div>
                <div className="exercise-prescription">{s.duration} · {s.location}</div>
                <div className="exercise-notes" style={{ marginTop: '12px', paddingTop: '12px' }}>
                  {s.notes}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </>
  )
}

export function NutritionPanel() {
  return (
    <>
      <h2 className="section-title">Daily Targets</h2>
      <div className="nutrition-grid">
        <div className="macro-card">
          <div className="macro-label">Calories</div>
          <div className="macro-value">{macros.calories}</div>
          <div className="macro-unit">{macros.caloriesNote}</div>
        </div>
        <div className="macro-card">
          <div className="macro-label">Protein</div>
          <div className="macro-value">{macros.protein}</div>
          <div className="macro-unit">{macros.proteinNote}</div>
        </div>
        <div className="macro-card">
          <div className="macro-label">Carbs</div>
          <div className="macro-value">{macros.carbs}</div>
          <div className="macro-unit">{macros.carbsNote}</div>
        </div>
        <div className="macro-card">
          <div className="macro-label">Fat</div>
          <div className="macro-value">{macros.fat}</div>
          <div className="macro-unit">{macros.fatNote}</div>
        </div>
      </div>

      <h2 className="section-title">Sample Day</h2>
      {meals.map(m => (
        <div key={m.name} className="meal">
          <div className="meal-name">{m.name}</div>
          <div className="meal-cals">{m.cals}</div>
          <div className="meal-desc">{m.desc}</div>
        </div>
      ))}

      <div className="session-notes" style={{ marginTop: '24px' }}>
        <strong style={{ color: 'var(--accent-2)' }}>Around climbing:</strong> Eat a real meal 2-3 hours before, get 30-40g protein with carbs within an hour after. Never train fasted on board or limit days.
        <br /><br />
        <strong style={{ color: 'var(--accent-2)' }}>Rate of gain:</strong> Aim for 0.25-0.35 kg/week. Weigh yourself 3x per week, average it. If scale isn't moving in 2 weeks, add 150-200 kcal/day.
      </div>
    </>
  )
}

export function ProgressPanel({ data }) {
  const [weightVal, setWeightVal] = useState('')
  const [sendGrade, setSendGrade] = useState('')
  const [sendName, setSendName] = useState('')

  const handleLogWeight = async () => {
    const v = parseFloat(weightVal)
    if (!v || v < 30 || v > 200) {
      alert('Enter a valid weight (kg)')
      return
    }
    await data.logWeight(v)
    setWeightVal('')
  }

  const handleLogSend = async () => {
    if (!sendGrade.trim() || !sendName.trim()) {
      alert('Enter both grade and problem name')
      return
    }
    await data.logSend(sendGrade.trim(), sendName.trim())
    setSendGrade('')
    setSendName('')
  }

  const handleReset = async () => {
    if (!confirm('Wipe ALL training data? This cannot be undone.')) return
    await data.resetAll()
  }

  const weightHistory = [...data.weights].reverse().slice(0, 10)
  const sendHistory = [...data.sends].reverse().slice(0, 15)
  const prs = Object.entries(data.liftPRs)

  return (
    <>
      <div className="progress-section">
        <h2 className="section-title">Bodyweight</h2>
        <div className="weight-log">
          <input
            type="number"
            step="0.1"
            className="weight-input"
            value={weightVal}
            placeholder="Weight (kg)"
            onChange={(e) => setWeightVal(e.target.value)}
          />
          <button className="btn" onClick={handleLogWeight}>Log</button>
        </div>
        {weightHistory.length === 0 ? (
          <div className="empty-state">No weight logs yet. Start tracking 3x per week.</div>
        ) : (
          <table className="history-table">
            <thead><tr><th>Date</th><th>Weight</th><th>Δ</th></tr></thead>
            <tbody>
              {weightHistory.map((w, i) => {
                const prev = weightHistory[i + 1]
                const delta = prev ? (w.value - prev.value).toFixed(1) : null
                const color = delta === null ? 'var(--text-dim)' : delta >= 0 ? 'var(--success)' : 'var(--accent)'
                return (
                  <tr key={w.id}>
                    <td>{w.date}</td>
                    <td>{w.value} kg</td>
                    <td style={{ color }}>{delta === null ? '—' : (delta >= 0 ? '+' : '') + delta}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      <div className="progress-section">
        <h2 className="section-title">Lift PRs</h2>
        {prs.length === 0 ? (
          <div className="empty-state">No PRs logged yet. Heaviest weight × reps will appear here.</div>
        ) : (
          <table className="history-table">
            <thead><tr><th>Lift</th><th>Best Set</th><th>Date</th></tr></thead>
            <tbody>
              {prs.map(([lift, pr]) => (
                <tr key={lift}>
                  <td>{lift}</td>
                  <td>{pr.weight}kg × {pr.reps}</td>
                  <td>{pr.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="progress-section">
        <h2 className="section-title">Climbing Sends</h2>
        <div className="weight-log">
          <input
            type="text"
            className="weight-input"
            value={sendGrade}
            placeholder="Grade (V5)"
            onChange={(e) => setSendGrade(e.target.value)}
            style={{ flex: '0 0 100px' }}
          />
          <input
            type="text"
            className="weight-input"
            value={sendName}
            placeholder="Problem name"
            onChange={(e) => setSendName(e.target.value)}
            style={{ flex: 1, textAlign: 'left' }}
          />
          <button className="btn" onClick={handleLogSend}>Log Send</button>
        </div>
        {sendHistory.length === 0 ? (
          <div className="empty-state">No sends logged yet.</div>
        ) : (
          <table className="history-table">
            <thead><tr><th>Date</th><th>Grade</th><th>Problem</th></tr></thead>
            <tbody>
              {sendHistory.map(s => (
                <tr key={s.id}>
                  <td>{s.date}</td>
                  <td style={{ color: 'var(--accent)' }}>{s.grade}</td>
                  <td>{s.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <button className="reset-btn" onClick={handleReset}>Reset All Data</button>
    </>
  )
}

export function ProgramPanel() {
  return (
    <>
      <h2 className="section-title">Core Principles</h2>
      {principles.map(p => (
        <div key={p.title} className="principle">
          <div className="principle-title">{p.title}</div>
          <div className="principle-text">{p.text}</div>
        </div>
      ))}

      <h2 className="section-title" style={{ marginTop: '32px' }}>Progression Rules</h2>
      {progressionRules.map(p => (
        <div key={p.title} className="principle">
          <div className="principle-title">{p.title}</div>
          <div className="principle-text">{p.text}</div>
        </div>
      ))}
    </>
  )
}
