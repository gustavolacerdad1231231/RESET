'use client'

import { useState, useEffect, useCallback } from 'react'

export interface CheckIn {
  date: string
  kept: boolean
}

export interface ResetState {
  startDate: string
  currentStreak: number
  longestStreak: number
  totalDays: number
  emergencyUses: number
  emergencyWins: number
  checkIns: CheckIn[]
  lastCheckIn: string | null
}

const DEFAULT_STATE: ResetState = {
  startDate: new Date().toISOString().split('T')[0],
  currentStreak: 0,
  longestStreak: 0,
  totalDays: 0,
  emergencyUses: 0,
  emergencyWins: 0,
  checkIns: [],
  lastCheckIn: null,
}

const STORAGE_KEY = 'reset_app_data'

function loadState(): ResetState {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const initial = { ...DEFAULT_STATE, startDate: new Date().toISOString().split('T')[0] }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
      return initial
    }
    return JSON.parse(raw) as ResetState
  } catch {
    return DEFAULT_STATE
  }
}

function saveState(state: ResetState): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function computeTotalDays(startDate: string): number {
  const start = new Date(startDate)
  const now = new Date()
  const diff = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  return Math.max(0, diff)
}

export function useResetStore() {
  const [state, setState] = useState<ResetState>(DEFAULT_STATE)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const loaded = loadState()
    setState(loaded)
    setHydrated(true)
  }, [])

  const updateState = useCallback((updater: (prev: ResetState) => ResetState) => {
    setState(prev => {
      const next = updater(prev)
      saveState(next)
      return next
    })
  }, [])

  const doCheckIn = useCallback((kept: boolean) => {
    const today = new Date().toISOString().split('T')[0]
    updateState(prev => {
      const alreadyCheckedIn = prev.lastCheckIn === today
      if (alreadyCheckedIn) return prev

      const newCheckIn: CheckIn = { date: today, kept }
      const checkIns = [...prev.checkIns, newCheckIn].slice(-30)

      let currentStreak = kept ? prev.currentStreak + 1 : 0
      const longestStreak = Math.max(prev.longestStreak, currentStreak)
      const totalDays = computeTotalDays(prev.startDate)

      let startDate = prev.startDate
      if (!kept) {
        startDate = today
        currentStreak = 0
      }

      return {
        ...prev,
        startDate,
        currentStreak,
        longestStreak,
        totalDays,
        checkIns,
        lastCheckIn: today,
      }
    })
  }, [updateState])

  const useEmergency = useCallback(() => {
    updateState(prev => ({
      ...prev,
      emergencyUses: prev.emergencyUses + 1,
    }))
  }, [updateState])

  const winEmergency = useCallback(() => {
    updateState(prev => ({
      ...prev,
      emergencyWins: prev.emergencyWins + 1,
    }))
  }, [updateState])

  const relapse = useCallback(() => {
    const today = new Date().toISOString().split('T')[0]
    updateState(prev => {
      const newCheckIn: CheckIn = { date: today, kept: false }
      const checkIns = [...prev.checkIns, newCheckIn].slice(-30)
      return {
        ...prev,
        startDate: today,
        currentStreak: 0,
        totalDays: 0,
        checkIns,
        lastCheckIn: today,
      }
    })
  }, [updateState])

  const getTotalDays = useCallback(() => {
    return computeTotalDays(state.startDate)
  }, [state.startDate])

  const getBrainReprogramPercent = useCallback(() => {
    const days = state.currentStreak
    const target = 90
    return Math.min(100, Math.round((days / target) * 100))
  }, [state.currentStreak])

  const getTarget90Date = useCallback(() => {
    const start = new Date(state.startDate)
    const target = new Date(start.getTime() + 90 * 24 * 60 * 60 * 1000)
    return target.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
  }, [state.startDate])

  const hasCheckedInToday = useCallback(() => {
    const today = new Date().toISOString().split('T')[0]
    return state.lastCheckIn === today
  }, [state.lastCheckIn])

  const getLast7Days = useCallback((): Array<{ date: string; status: 'kept' | 'relapsed' | 'none' }> => {
    const result = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const dateStr = d.toISOString().split('T')[0]
      const checkIn = state.checkIns.find(c => c.date === dateStr)
      result.push({
        date: dateStr,
        status: checkIn ? (checkIn.kept ? 'kept' : 'relapsed') : 'none',
      } as const)
    }
    return result
  }, [state.checkIns])

  return {
    state,
    hydrated,
    doCheckIn,
    useEmergency,
    winEmergency,
    relapse,
    getTotalDays,
    getBrainReprogramPercent,
    getTarget90Date,
    hasCheckedInToday,
    getLast7Days,
  }
}
