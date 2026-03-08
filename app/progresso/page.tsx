'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import EmergencyButton from '@/components/EmergencyButton'
import BottomNav from '@/components/BottomNav'
import { useResetStore } from '@/lib/store'
import { badges } from '@/lib/data'

export default function ProgressoPage() {
  const router = useRouter()
  const { state, hydrated, getTotalDays, getTarget90Date } = useResetStore()
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 50)
    return () => clearTimeout(t)
  }, [])

  const totalDays = getTotalDays()
  const target90Date = getTarget90Date()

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
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => router.back()}
            className="transition-colors"
            style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            ←
          </button>
          <div>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Sua jornada
            </p>
            <h1 style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 24, color: '#FFFFFF' }}>
              Progresso
            </h1>
          </div>
        </div>

        {/* Current streak — hero */}
        <div
          className="rounded-2xl p-6 mb-4 text-center"
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }}
        >
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 11, fontWeight: 500, letterSpacing: '2px', color: 'var(--text-tertiary)', marginBottom: 4, textTransform: 'uppercase' }}>
            Streak atual
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 80, color: '#FFFFFF', lineHeight: 1, marginBottom: 4 }}>
            {state.currentStreak}
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500, fontSize: 14, color: 'var(--text-secondary)' }}>
            {state.currentStreak === 1 ? 'dia limpo' : 'dias limpos'}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatBox label="Total de dias" value={totalDays} sub="desde o início" icon="📅" />
          <StatBox label="Recorde" value={state.longestStreak} sub="melhor streak" icon="🏅" />
          <StatBox label="Tentações" value={state.emergencyUses} sub="momentos difíceis" icon="⚡" />
          <StatBox label="Vitórias" value={state.emergencyWins} sub="superou a crise" icon="🛡️" />
        </div>

        {/* Target date */}
        {state.currentStreak < 90 && (
          <div
            className="rounded-2xl p-4 mb-6 flex items-center gap-3"
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
            }}
          >
            <span className="text-2xl">🎯</span>
            <div>
              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 11, fontWeight: 500, letterSpacing: '1px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                Previsão para 90 dias
              </p>
              <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 15, color: '#FFFFFF', marginTop: 2 }}>
                {target90Date}
              </p>
            </div>
          </div>
        )}

        {state.currentStreak >= 90 && (
          <div
            className="rounded-2xl p-5 mb-6 text-center animate-celebrate"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <p className="text-4xl mb-2">👑</p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 18, color: '#FFFFFF' }}>
              META ALCANÇADA!
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)' }}>
              90 dias de liberdade completa. Você é incrível.
            </p>
          </div>
        )}

        {/* Badges */}
        <p className="section-title">Medalhas</p>
        <div className="space-y-3 mb-6">
          {badges.map(badge => {
            const earned = state.currentStreak >= badge.requiredDays || state.longestStreak >= badge.requiredDays
            return (
              <div
                key={badge.id}
                className="rounded-2xl p-4 flex items-center gap-4 transition-all duration-200"
                style={{
                  background: earned ? 'var(--bg-secondary)' : 'var(--bg-primary)',
                  border: earned ? '1px solid #FFFFFF' : '1px solid var(--border)',
                  opacity: earned ? 1 : 0.45,
                  boxShadow: earned ? '0 1px 3px rgba(0,0,0,0.3)' : 'none',
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    background: earned ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                    filter: earned ? 'none' : 'grayscale(1)',
                  }}
                >
                  {badge.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="font-semibold text-sm truncate"
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      color: earned ? '#FFFFFF' : 'var(--text-tertiary)',
                      fontWeight: 600,
                    }}
                  >
                    {badge.title}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text-secondary)' }}
                  >
                    {badge.subtitle}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  {earned ? (
                    <span
                      className="text-xs font-semibold px-2 py-1 rounded-lg"
                      style={{
                        background: 'rgba(48, 209, 88, 0.1)',
                        color: '#30D158',
                        border: '1px solid rgba(48, 209, 88, 0.3)',
                        fontFamily: 'var(--font-poppins)',
                      }}
                    >
                      ✓ Conquistada
                    </span>
                  ) : (
                    <span
                      className="text-xs font-medium px-2 py-1 rounded-lg"
                      style={{
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-tertiary)',
                        border: '1px solid var(--border)',
                        fontFamily: 'var(--font-poppins)',
                      }}
                    >
                      🔒 {badge.requiredDays}d
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

      </div>

      <BottomNav />
      <EmergencyButton />
    </main>
  )
}

function StatBox({
  label,
  value,
  sub,
  icon,
}: {
  label: string
  value: number
  sub: string
  icon: string
}) {
  return (
    <div
      className="rounded-2xl p-4"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>
          {label}
        </p>
      </div>
      <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 30, color: '#FFFFFF', lineHeight: 1, marginBottom: 4 }}>
        {value}
      </p>
      <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 11, color: 'var(--text-tertiary)' }}>
        {sub}
      </p>
    </div>
  )
}
