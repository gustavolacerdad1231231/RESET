'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import EmergencyButton from '@/components/EmergencyButton'
import BottomNav from '@/components/BottomNav'
import {
  exercises,
  type Exercise,
  categoryLabels,
} from '@/lib/data'

const STORAGE_KEY = 'reset_exercises_done'
const todayKey = () => new Date().toISOString().split('T')[0]

function loadDoneToday(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw) as { date: string; ids: string[] }
    if (parsed.date !== todayKey()) return new Set()
    return new Set(parsed.ids)
  } catch {
    return new Set()
  }
}

function saveDone(ids: Set<string>): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayKey(), ids: Array.from(ids) }))
}

const ALL_CATEGORIES = ['all', 'mental', 'fisico', 'social', 'espiritual'] as const
type Filter = typeof ALL_CATEGORIES[number]

const filterLabels: Record<Filter, string> = {
  all: 'Todos',
  mental: '🧠 Mental',
  fisico: '💪 Físico',
  social: '🤝 Social',
  espiritual: '✨ Espiritual',
}

export default function ExerciciosPage() {
  const router = useRouter()
  const [doneToday, setDoneToday] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<Filter>('all')
  const [hydrated, setHydrated] = useState(false)
  const [entered, setEntered] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    setDoneToday(loadDoneToday())
    setHydrated(true)
    const t = setTimeout(() => setEntered(true), 50)
    return () => clearTimeout(t)
  }, [])

  function toggleDone(id: string) {
    setDoneToday(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      saveDone(next)
      return next
    })
  }

  const filtered = filter === 'all' ? exercises : exercises.filter(e => e.category === filter)
  const doneCount = exercises.filter(e => doneToday.has(e.id)).length

  return (
    <main className="page-container">
      <div className={`transition-all duration-200 ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={() => router.back()}
            className="transition-colors"
            style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            ←
          </button>
          <div>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Biblioteca
            </p>
            <h1 style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 24, color: '#FFFFFF' }}>
              Exercícios
            </h1>
          </div>
        </div>

        {/* Progress today */}
        {hydrated && (
          <div className="glass-card mb-5">
            <div className="flex items-center justify-between mb-2">
              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>
                Feitos hoje
              </p>
              <span style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>
                {doneCount}/{exercises.length}
              </span>
            </div>
            <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
              <div
                className="transition-all duration-500"
                style={{
                  height: '100%',
                  width: `${(doneCount / exercises.length) * 100}%`,
                  background: '#FFFFFF',
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        )}

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 -mx-4 px-4">
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-150"
              style={{
                fontFamily: 'var(--font-poppins)',
                background: filter === cat ? '#FFFFFF' : 'var(--bg-tertiary)',
                color: filter === cat ? '#000000' : 'var(--text-secondary)',
                border: filter === cat ? 'none' : '1px solid var(--border)',
                fontWeight: filter === cat ? 600 : 500,
              }}
            >
              {filterLabels[cat]}
            </button>
          ))}
        </div>

        {/* Exercise list */}
        <div className="space-y-2 mb-6">
          {filtered.map(exercise => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              done={doneToday.has(exercise.id)}
              expanded={expandedId === exercise.id}
              onToggleDone={() => toggleDone(exercise.id)}
              onToggleExpand={() => setExpandedId(expandedId === exercise.id ? null : exercise.id)}
            />
          ))}
        </div>

      </div>

      <BottomNav />
      <EmergencyButton />
    </main>
  )
}

function ExerciseCard({
  exercise,
  done,
  expanded,
  onToggleDone,
  onToggleExpand,
}: {
  exercise: Exercise
  done: boolean
  expanded: boolean
  onToggleDone: () => void
  onToggleExpand: () => void
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        background: done ? 'rgba(48, 209, 88, 0.05)' : 'var(--bg-secondary)',
        border: done ? '1px solid rgba(48, 209, 88, 0.2)' : '1px solid var(--border)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }}
    >
      {/* Header row */}
      <div
        className="flex items-center gap-3 p-4 cursor-pointer select-none"
        onClick={onToggleExpand}
      >
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{
            background: done ? 'rgba(48, 209, 88, 0.1)' : 'var(--bg-tertiary)',
          }}
        >
          {done ? <span style={{ color: '#30D158', fontSize: 18 }}>✓</span> : exercise.icon}
        </div>

        <div className="flex-1 min-w-0">
          <p
            className={`font-medium text-sm leading-snug truncate ${done ? 'line-through' : ''}`}
            style={{ fontFamily: 'var(--font-poppins)', color: done ? 'var(--text-tertiary)' : '#FFFFFF', fontWeight: 500 }}
          >
            {exercise.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-md"
              style={{
                fontFamily: 'var(--font-poppins)',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border)',
              }}
            >
              {categoryLabels[exercise.category]}
            </span>
            <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, color: 'var(--text-tertiary)' }}>
              ⏱ {exercise.duration}
            </span>
          </div>
        </div>

        <button
          onClick={e => { e.stopPropagation(); onToggleDone() }}
          className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-90"
          style={{
            background: done ? 'rgba(48, 209, 88, 0.12)' : 'var(--bg-tertiary)',
            border: done ? '1px solid rgba(48, 209, 88, 0.35)' : '1px solid var(--border)',
          }}
          title={done ? 'Marcar como não feito' : 'Marcar como feito'}
        >
          {done
            ? <span style={{ color: '#30D158', fontSize: 14 }}>✓</span>
            : <span style={{ color: 'var(--text-tertiary)', fontSize: 12 }}>○</span>
          }
        </button>
      </div>

      {/* Expandable description */}
      {expanded && (
        <div
          className="px-4 pb-4 animate-fade-in"
          onClick={onToggleExpand}
        >
          <div
            className="rounded-xl p-3"
            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}
          >
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {exercise.description}
            </p>
          </div>
          {!done && (
            <button
              onClick={e => { e.stopPropagation(); onToggleDone() }}
              className="mt-3 w-full py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95"
              style={{
                background: 'rgba(48, 209, 88, 0.08)',
                border: '1px solid rgba(48, 209, 88, 0.25)',
                color: '#30D158',
                fontFamily: 'var(--font-poppins)',
                fontWeight: 500,
              }}
            >
              ✓ Marcar como feito hoje
            </button>
          )}
        </div>
      )}
    </div>
  )
}
