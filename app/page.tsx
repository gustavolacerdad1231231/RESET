'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import CircularProgress from '@/components/CircularProgress'
import EmergencyButton from '@/components/EmergencyButton'
import BottomNav from '@/components/BottomNav'
import { useResetStore } from '@/lib/store'
import { getDailyQuote } from '@/lib/data'

export default function HomePage() {
  const { state, hydrated, getBrainReprogramPercent, getTotalDays, hasCheckedInToday } = useResetStore()
  const [quote, setQuote] = useState('')
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    setQuote(getDailyQuote())
    const t = setTimeout(() => setEntered(true), 50)
    return () => clearTimeout(t)
  }, [])

  const reprogramPercent = getBrainReprogramPercent()
  const totalDays = getTotalDays()
  const checkedToday = hasCheckedInToday()

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="w-7 h-7 rounded-full border-2 animate-spin" style={{ borderColor: 'var(--border)', borderTopColor: '#FFFFFF' }} />
      </div>
    )
  }

  return (
    <main className="page-container">
      <div className={`transition-all duration-200 ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
              Bem-vindo ao
            </p>
            <h1 style={{ fontFamily: 'var(--font-poppins)', fontSize: 32, fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.5px', lineHeight: 1.1 }}>
              RESET
            </h1>
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 12, padding: '10px 16px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
            <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, color: 'var(--text-tertiary)', fontWeight: 500, display: 'block', letterSpacing: '1px', textTransform: 'uppercase' }}>TOTAL</span>
            <span style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 22, color: '#FFFFFF', display: 'block', lineHeight: 1.1 }}>
              {totalDays}
            </span>
            <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, color: 'var(--text-tertiary)', display: 'block' }}>dias</span>
          </div>
        </div>

        {/* Circular Progress */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <CircularProgress days={state.currentStreak} target={90} size={210} />
            {state.currentStreak >= 90 && (
              <div className="absolute -top-2 -right-2 text-2xl animate-float">👑</div>
            )}
          </div>
        </div>

        {/* Brain Reprogramming Progress */}
        <div className="glass-card mb-3">
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500, fontSize: 14, color: 'var(--text-secondary)' }}>
              Reprogramação Cerebral
            </p>
            <span style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>
              {reprogramPercent}%
            </span>
          </div>
          <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
            <div
              className="transition-all duration-1000 ease-out"
              style={{ height: '100%', width: `${reprogramPercent}%`, background: '#FFFFFF', borderRadius: 2 }}
            />
          </div>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', marginTop: 8 }}>
            {reprogramPercent < 100
              ? `${90 - state.currentStreak} dias restantes para reprogramação completa`
              : 'Reprogramação cerebral completa!'}
          </p>
        </div>

        {/* Daily Quote */}
        <div
          className="mb-6"
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '16px 20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }}
        >
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, fontWeight: 600, letterSpacing: '1.5px', color: 'var(--text-tertiary)', marginBottom: 8, textTransform: 'uppercase' }}>
            Frase do dia
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: '#FFFFFF', lineHeight: 1.6, fontStyle: 'italic', fontWeight: 400 }}>
            "{quote}"
          </p>
        </div>

        {/* Quick Access Cards */}
        <p className="section-title">Acesso rápido</p>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <QuickCard href="/checkin" icon="✅" label="Check-in" sublabel={checkedToday ? 'Feito hoje!' : 'Fazer agora'} />
          <QuickCard href="/progresso" icon="🏆" label="Progresso" sublabel={`${state.currentStreak} dias`} />
          <QuickCard href="/exercicios" icon="💡" label="Exercícios" sublabel="15 atividades" />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <StatCard label="Tentações superadas" value={state.emergencyWins} icon="🛡️" />
          <StatCard label="Streak recorde" value={state.longestStreak} icon="🔥" suffix=" dias" />
        </div>

      </div>

      <BottomNav />
      <EmergencyButton />
    </main>
  )
}

function QuickCard({
  href,
  icon,
  label,
  sublabel,
}: {
  href: string
  icon: string
  label: string
  sublabel: string
}) {
  return (
    <Link href={href}>
      <div
        className="active:scale-95 transition-all duration-150"
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '14px 8px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          minHeight: 90,
          cursor: 'pointer',
          boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        }}
      >
        <span style={{ fontSize: 22 }}>{icon}</span>
        <span style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 11, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.3 }}>
          {label}
        </span>
        <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center' }}>
          {sublabel}
        </span>
      </div>
    </Link>
  )
}

function StatCard({
  label,
  value,
  icon,
  suffix = '',
}: {
  label: string
  value: number
  icon: string
  suffix?: string
}) {
  return (
    <div
      className="flex items-center gap-3"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        padding: 16,
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }}
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 24, color: '#FFFFFF', lineHeight: 1 }}>
          {value}{suffix}
        </p>
        <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 11, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.2 }}>
          {label}
        </p>
      </div>
    </div>
  )
}
