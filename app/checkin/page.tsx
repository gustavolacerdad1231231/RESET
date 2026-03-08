'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import EmergencyButton from '@/components/EmergencyButton'
import BottomNav from '@/components/BottomNav'
import { useResetStore } from '@/lib/store'

type CheckInStatus = 'pending' | 'kept' | 'relapsed' | 'already-done'

export default function CheckInPage() {
  const router = useRouter()
  const { state, hydrated, doCheckIn, hasCheckedInToday, getLast7Days } = useResetStore()
  const [status, setStatus] = useState<CheckInStatus>('pending')
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 50)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (hydrated && hasCheckedInToday()) {
      setStatus('already-done')
    }
  }, [hydrated, hasCheckedInToday])

  function handleKept() {
    doCheckIn(true)
    setStatus('kept')
  }

  function handleRelapsed() {
    doCheckIn(false)
    setStatus('relapsed')
  }

  const last7 = getLast7Days()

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
              Check-in diário
            </p>
            <h1 style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 24, color: '#FFFFFF' }}>
              Como foi hoje?
            </h1>
          </div>
        </div>

        {/* Last 7 days */}
        <div className="glass-card mb-6">
          <p className="section-title" style={{ fontSize: 12, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
            Últimos 7 dias
          </p>
          <div className="flex justify-between items-center">
            {last7.map((day, i) => {
              const date = new Date(day.date + 'T12:00:00')
              const dayName = date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background:
                        day.status === 'kept'
                          ? 'rgba(48, 209, 88, 0.15)'
                          : day.status === 'relapsed'
                          ? 'rgba(255, 59, 48, 0.12)'
                          : 'var(--bg-tertiary)',
                      border:
                        day.status === 'kept'
                          ? '1px solid rgba(48, 209, 88, 0.4)'
                          : day.status === 'relapsed'
                          ? '1px solid rgba(255, 59, 48, 0.3)'
                          : '1px solid var(--border)',
                    }}
                  >
                    {day.status === 'kept' && <span className="text-xs" style={{ color: '#30D158' }}>✓</span>}
                    {day.status === 'relapsed' && <span className="text-xs" style={{ color: '#FF3B30', opacity: 0.8 }}>✕</span>}
                  </div>
                  <span
                    className="text-[10px] capitalize"
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      color: day.status === 'none' ? 'var(--text-tertiary)' : 'var(--text-secondary)',
                    }}
                  >
                    {dayName}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Main content based on status */}
        {status === 'pending' && (
          <div className="space-y-3 animate-slide-up">
            <button
              onClick={handleKept}
              className="w-full py-5 rounded-2xl flex items-center gap-4 px-5 transition-all active:scale-95"
              style={{
                background: 'rgba(48, 209, 88, 0.08)',
                border: '1px solid rgba(48, 209, 88, 0.25)',
              }}
            >
              <span className="text-3xl">✅</span>
              <div className="text-left">
                <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 15, color: '#FFFFFF' }}>
                  Mantive meu compromisso
                </p>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: '#30D158', marginTop: 2, opacity: 0.8 }}>
                  Hoje foi um dia de vitória
                </p>
              </div>
            </button>

            <button
              onClick={handleRelapsed}
              className="w-full py-5 rounded-2xl flex items-center gap-4 px-5 transition-all active:scale-95"
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
              }}
            >
              <span className="text-3xl">❌</span>
              <div className="text-left">
                <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 15, color: 'var(--text-secondary)' }}>
                  Recaí hoje
                </p>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                  Honestidade é o primeiro passo
                </p>
              </div>
            </button>

            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', textAlign: 'center' }}>
              Seja honesto consigo mesmo. Cada registro importa.
            </p>
          </div>
        )}

        {status === 'kept' && (
          <div
            className="rounded-2xl p-6 text-center animate-celebrate"
            style={{
              background: 'rgba(48, 209, 88, 0.06)',
              border: '1px solid rgba(48, 209, 88, 0.2)',
            }}
          >
            <div className="text-5xl mb-4">🏆</div>
            <h2 style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 22, color: '#FFFFFF', marginBottom: 8 }}>
              INCRÍVEL!
            </h2>
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 16, color: '#30D158', marginBottom: 12 }}>
              +1 DIA NO STREAK
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 4 }}>
              Agora você está em
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 64, color: '#FFFFFF', lineHeight: 1, marginBottom: 16 }}>
              {state.currentStreak}
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>
              {state.currentStreak === 1 && 'Primeiro dia! A jornada começa agora.'}
              {state.currentStreak === 7 && 'Uma semana completa! Medalha conquistada!'}
              {state.currentStreak === 14 && 'Duas semanas! Seu cérebro está se reorganizando.'}
              {state.currentStreak === 30 && '30 dias! Um mês de liberdade!'}
              {state.currentStreak === 90 && '90 DIAS! VOCÊ CONSEGUIU! LIBERDADE COMPLETA!'}
              {state.currentStreak > 1 && state.currentStreak !== 7 && state.currentStreak !== 14 && state.currentStreak !== 30 && state.currentStreak !== 90 &&
                'Continue assim. Cada dia conta.'}
            </p>
            <button
              onClick={() => router.push('/')}
              className="btn-primary w-full"
            >
              Ver meu progresso →
            </button>
          </div>
        )}

        {status === 'relapsed' && (
          <div
            className="rounded-2xl p-6 text-center animate-slide-up"
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
            }}
          >
            <div className="text-5xl mb-4">🌱</div>
            <h2 style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 20, color: '#FFFFFF', marginBottom: 12 }}>
              Tudo bem. Você não é seus erros.
            </h2>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
              Honestidade consigo mesmo é o maior ato de coragem. Cada recomeço é mais fácil que o anterior — porque você já sabe o que é possível.
            </p>
            <div
              className="rounded-xl p-4 mb-6 text-left space-y-2"
              style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}
            >
              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, fontWeight: 600, letterSpacing: '1.5px', color: 'var(--text-tertiary)', marginBottom: 12, textTransform: 'uppercase' }}>
                Próximos passos
              </p>
              {['Respira fundo. Este momento já passou.', 'Identifique o gatilho que levou à recaída.', 'Comprometa-se com o próximo período.', 'Use a página de emergência na próxima tentação.'].map((step, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{i + 1}.</span>
                  <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)' }}>{step}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => router.push('/')}
              className="btn-primary w-full"
            >
              Recomeçar agora →
            </button>
          </div>
        )}

        {status === 'already-done' && (
          <div
            className="rounded-2xl p-6 text-center"
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
            }}
          >
            <div className="text-5xl mb-4">✅</div>
            <h2 style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 20, color: '#FFFFFF', marginBottom: 8 }}>
              Check-in de hoje feito!
            </h2>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
              Você já registrou seu dia. Volte amanhã para continuar o streak.
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 64, color: '#FFFFFF', lineHeight: 1, marginBottom: 8 }}>
              {state.currentStreak}
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>
              dias no streak atual
            </p>
            <button
              onClick={() => router.push('/')}
              className="btn-primary w-full"
            >
              Ir para o início →
            </button>
          </div>
        )}

      </div>

      <BottomNav />
      <EmergencyButton />
    </main>
  )
}
