import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'

// Helpers
function getWeekStart(d = new Date()) {
  const date = new Date(d)
  const day = date.getDay()
  const diff = date.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(date.setDate(diff)).toISOString().slice(0, 10)
}

function epley1RM(weight, reps) {
  return weight * (1 + reps / 30)
}

export function useTrainingData(userId) {
  const [sessions, setSessions] = useState({})       // keyed by `${weekStart}_${day}`
  const [weights, setWeights] = useState([])
  const [sends, setSends] = useState([])
  const [liftPRs, setLiftPRs] = useState({})
  const [loading, setLoading] = useState(true)

  // Initial load
  const loadAll = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    try {
      const [s, w, sn, p] = await Promise.all([
        supabase.from('sessions').select('*').eq('user_id', userId),
        supabase.from('weights').select('*').eq('user_id', userId).order('date', { ascending: true }),
        supabase.from('sends').select('*').eq('user_id', userId).order('date', { ascending: true }),
        supabase.from('lift_prs').select('*').eq('user_id', userId)
      ])

      // Sessions → keyed object
      const sessionMap = {}
      ;(s.data || []).forEach(row => {
        sessionMap[`${row.week_start}_${row.day}`] = {
          id: row.id,
          complete: row.complete,
          exercises: row.exercises || {}
        }
      })
      setSessions(sessionMap)
      setWeights(w.data || [])
      setSends(sn.data || [])

      const prMap = {}
      ;(p.data || []).forEach(r => {
        prMap[r.exercise_name] = { weight: r.weight, reps: r.reps, date: r.date }
      })
      setLiftPRs(prMap)
    } catch (e) {
      console.error('Load error:', e)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => { loadAll() }, [loadAll])

  // === Session ops ===
  const upsertSession = async (day, patch) => {
    const weekStart = getWeekStart()
    const key = `${weekStart}_${day}`
    const existing = sessions[key] || { exercises: {} }
    const next = {
      ...existing,
      ...patch,
      exercises: { ...existing.exercises, ...(patch.exercises || {}) }
    }
    setSessions(prev => ({ ...prev, [key]: next })) // optimistic

    const { data, error } = await supabase
      .from('sessions')
      .upsert({
        user_id: userId,
        week_start: weekStart,
        day,
        complete: next.complete ?? false,
        exercises: next.exercises
      }, { onConflict: 'user_id,week_start,day' })
      .select()
      .single()

    if (error) {
      console.error('Upsert session error:', error)
    } else if (data) {
      setSessions(prev => ({ ...prev, [key]: { ...next, id: data.id } }))
    }
  }

  const toggleExerciseDone = async (day, exerciseId) => {
    const weekStart = getWeekStart()
    const key = `${weekStart}_${day}`
    const current = sessions[key]?.exercises?.[exerciseId] || {}
    await upsertSession(day, {
      exercises: { [exerciseId]: { ...current, done: !current.done } }
    })
  }

  const logExerciseField = async (day, exerciseId, field, value, exerciseName) => {
    const weekStart = getWeekStart()
    const key = `${weekStart}_${day}`
    const current = sessions[key]?.exercises?.[exerciseId] || {}
    const updated = { ...current, [field]: value }
    await upsertSession(day, { exercises: { [exerciseId]: updated } })

    // PR tracking — when both weight + reps are set
    if (exerciseName && (field === 'weight' || field === 'reps')) {
      const w = parseFloat(updated.weight)
      const r = parseInt(updated.reps)
      if (w > 0 && r > 0) {
        const existing = liftPRs[exerciseName]
        const newE1 = epley1RM(w, r)
        const oldE1 = existing ? epley1RM(existing.weight, existing.reps) : 0
        if (newE1 > oldE1) {
          const today = new Date().toISOString().slice(0, 10)
          setLiftPRs(prev => ({ ...prev, [exerciseName]: { weight: w, reps: r, date: today } }))
          await supabase.from('lift_prs').upsert({
            user_id: userId,
            exercise_name: exerciseName,
            weight: w,
            reps: r,
            date: today
          }, { onConflict: 'user_id,exercise_name' })
        }
      }
    }
  }

  const completeSession = async (day) => {
    const weekStart = getWeekStart()
    const key = `${weekStart}_${day}`
    const current = sessions[key] || {}
    await upsertSession(day, { complete: !current.complete })
  }

  // === Weight ops ===
  const logWeight = async (value) => {
    const date = new Date().toISOString().slice(0, 10)
    const { data, error } = await supabase
      .from('weights')
      .insert({ user_id: userId, value, date })
      .select()
      .single()
    if (error) { console.error(error); return }
    setWeights(prev => [...prev, data])
  }

  // === Send ops ===
  const logSend = async (grade, name) => {
    const date = new Date().toISOString().slice(0, 10)
    const { data, error } = await supabase
      .from('sends')
      .insert({ user_id: userId, grade, name, date })
      .select()
      .single()
    if (error) { console.error(error); return }
    setSends(prev => [...prev, data])
  }

  // === Reset ===
  const resetAll = async () => {
    await Promise.all([
      supabase.from('sessions').delete().eq('user_id', userId),
      supabase.from('weights').delete().eq('user_id', userId),
      supabase.from('sends').delete().eq('user_id', userId),
      supabase.from('lift_prs').delete().eq('user_id', userId)
    ])
    setSessions({})
    setWeights([])
    setSends([])
    setLiftPRs({})
  }

  return {
    sessions, weights, sends, liftPRs, loading,
    toggleExerciseDone, logExerciseField, completeSession,
    logWeight, logSend, resetAll,
    weekStart: getWeekStart()
  }
}
