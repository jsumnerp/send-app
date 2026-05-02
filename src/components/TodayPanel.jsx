import { useState } from 'react'
import { program, days } from '../data/program'

function getDayKey(date = new Date()) {
  const d = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][date.getDay()]
  return d
}

export function TodayPanel({ data }) {
  const [currentDay, setCurrentDay] = useState(getDayKey())
  const session = program[currentDay]
  const sessionKey = `${data.weekStart}_${currentDay}`
  const logged = data.sessions[sessionKey] || { exercises: {} }

  return (
    <>
      <div className="week-grid">
        {days.map(d => {
          const s = program[d]
          const key = `${data.weekStart}_${d}`
          const ses = data.sessions[key]
          const isActive = d === currentDay
          const isComplete = ses?.complete
          return (
            <div
              key={d}
              className={`day-card ${isActive ? 'active' : ''} ${isComplete ? 'complete' : ''} ${s.rest ? 'rest' : ''}`}
              onClick={() => setCurrentDay(d)}
            >
              <div className="day-name">{d}</div>
              <div className="day-type">{s.type}</div>
            </div>
          )
        })}
      </div>

      <SessionView day={currentDay} session={session} logged={logged} data={data} />
    </>
  )
}

function SessionView({ day, session, logged, data }) {
  return (
    <div className="session">
      <div className="session-header">
        <div>
          <h2 className="session-title">
            {session.type.split(' ')[0]} <span>{session.type.split(' ').slice(1).join(' ')}</span>
          </h2>
          <div className="session-meta">{day} · {session.duration} · {session.location}</div>
        </div>
      </div>

      <div className="session-notes">{session.notes}</div>

      {session.exercises.length === 0 ? (
        <div className="empty-state">No exercises today. Recover hard.</div>
      ) : (
        session.exercises.map(ex => {
          const exLog = logged.exercises[ex.id] || {}
          return (
            <ExerciseRow
              key={ex.id}
              exercise={ex}
              log={exLog}
              onToggle={() => data.toggleExerciseDone(day, ex.id)}
              onLogField={(field, value) => data.logExerciseField(day, ex.id, field, value, ex.name)}
            />
          )
        })
      )}

      {session.exercises.length > 0 && (
        <button className="complete-session" onClick={() => data.completeSession(day)}>
          {logged.complete ? '✓ Session Complete' : 'Complete Session'}
        </button>
      )}
    </div>
  )
}

function ExerciseRow({ exercise, log, onToggle, onLogField }) {
  return (
    <div className={`exercise ${log.done ? 'done' : ''}`}>
      <div className="exercise-header">
        <div className="exercise-info">
          <div className="exercise-name">{exercise.name}</div>
          <div className="exercise-prescription">
            <span>{exercise.prescription}</span>
            {exercise.video && (
              <a href={exercise.video} target="_blank" rel="noopener noreferrer" className="video-link">
                ▶ Form
              </a>
            )}
          </div>
        </div>
        <div className="exercise-controls">
          {(exercise.logFields || []).map(field => (
            <div key={field}>
              <input
                type={field === 'hardest_grade' ? 'text' : 'number'}
                className="log-input"
                value={log[field] || ''}
                placeholder={field === 'weight' ? 'kg' : field === 'reps' ? 'reps' : 'V?'}
                onChange={(e) => onLogField(field, e.target.value)}
              />
              <div className="log-label">{field.replace('_', ' ')}</div>
            </div>
          ))}
          <button
            className={`check-btn ${log.done ? 'checked' : ''}`}
            onClick={onToggle}
          >
            ✓
          </button>
        </div>
      </div>
      {exercise.notes && <div className="exercise-notes">{exercise.notes}</div>}
    </div>
  )
}
