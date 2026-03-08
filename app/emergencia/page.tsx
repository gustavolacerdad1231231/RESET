'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useResetStore } from '@/lib/store'

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'done'

const CONSEQUENCES = [
  { icon: '📉', text: 'Perda do seu streak e todo o progresso acumulado' },
  { icon: '⚗️', text: 'Queda nos níveis de testosterona por até 7 dias' },
  { icon: '😔', text: 'Sentimento de vergonha, culpa e fraqueza' },
  { icon: '🧠', text: 'Reforço dos circuitos de vício no cérebro' },
  { icon: '💔', text: 'Traição do seu eu futuro e das suas metas' },
]

export default function EmergenciaPage() {
  const router = useRouter()
  const { useEmergency, winEmergency, relapse } = useResetStore()
  const [phase, setPhase] = useState<Phase>('idle')
  const [timer, setTimer] = useState(4)
  const [cycles, setCycles] = useState(0)
  const [showRelapse, setShowRelapse] = useState(false)
  const [showWin, setShowWin] = useState(false)
  const [entered, setEntered] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const registeredRef = useRef(false)

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 50)
    if (!registeredRef.current) {
      useEmergency()
      registeredRef.current = true
    }
    return () => clearTimeout(t)
  }, [useEmergency])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  function startBreathing() {
    setPhase('inhale')
    setTimer(4)
    setCycles(0)
    runPhase('inhale', 4, 0)
  }

  function runPhase(currentPhase: Phase, seconds: number, currentCycles: number) {
    if (intervalRef.current) clearInterval(intervalRef.current)

    let remaining = seconds
    setTimer(remaining)

    intervalRef.current = setInterval(() => {
      remaining -= 1
      setTimer(remaining)

      if (remaining <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current)

        if (currentPhase === 'inhale') {
          setPhase('hold')
          runPhase('hold', 4, currentCycles)
        } else if (currentPhase === 'hold') {
          setPhase('exhale')
          runPhase('exhale', 4, currentCycles)
        } else if (currentPhase === 'exhale') {
          const newCycles = currentCycles + 1
          setCycles(newCycles)
          if (newCycles >= 3) {
            setPhase('done')
          } else {
            setPhase('inhale')
            runPhase('inhale', 4, newCycles)
          }
        }
      }
    }, 1000)
  }

  function handleWin() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    winEmergency()
    setShowWin(true)
    setTimeout(() => router.push('/'), 2500)
  }

  function handleRelapse() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setShowRelapse(true)
  }

  function confirmRelapse() {
    relapse()
    router.push('/')
  }

  const phaseLabel: Record<Phase, string> = {
    idle: '',
    inhale: 'INSPIRE',
    hold: 'SEGURE',
    exhale: 'EXPIRE',
    done: 'FEITO!',
  }

  const phaseColor: Record<Phase, string> = {
    idle: '#8E8E93',
    inhale: '#FFFFFF',
    hold: '#8E8E93',
    exhale: '#48484A',
    done: '#30D158',
  }

  const breatheScale = phase === 'inhale' ? 'scale-125' : phase === 'exhale' ? 'scale-90' : 'scale-110'

  return (
    <main
      className="min-h-screen pb-10 px-4 pt-14 max-w-md mx-auto"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className={`transition-all duration-200 ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>

        {/* Back */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 transition-colors"
          style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}
        >
          ← Voltar
        </button>

        {/* Hero */}
        <div className="mb-8">
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500, marginBottom: 8 }}>
            Respira. Lembra do que está em jogo.
          </p>
          <h1
            style={{ fontFamily: 'var(--font-poppins)', fontSize: '1.875rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.15 }}
          >
            VOCÊ É MAIS FORTE<br />DO QUE ISSO.
          </h1>
        </div>

        {/* Consequences */}
        <div
          className="rounded-2xl p-4 mb-6"
          style={{
            background: 'rgba(255, 59, 48, 0.06)',
            border: '1px solid rgba(255, 59, 48, 0.18)',
          }}
        >
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, fontWeight: 600, letterSpacing: '1.5px', color: '#FF3B30', marginBottom: 12, textTransform: 'uppercase' }}>
            Se você ceder agora...
          </p>
          <div className="space-y-2.5">
            {CONSEQUENCES.map((c, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-lg leading-none mt-0.5">{c.icon}</span>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Breathing exercise */}
        <div
          className="rounded-2xl p-5 mb-6 text-center"
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
          }}
        >
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 10, fontWeight: 600, letterSpacing: '1.5px', color: 'var(--text-tertiary)', marginBottom: 16, textTransform: 'uppercase' }}>
            Exercício de respiração
          </p>

          {phase === 'idle' ? (
            <>
              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.5 }}>
                3 ciclos de respiração 4-4-4<br />
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Ativa o sistema nervoso parassimpático</span>
              </p>
              <button
                onClick={startBreathing}
                className="btn-secondary transition-all active:scale-95"
                style={{ paddingLeft: 24, paddingRight: 24, paddingTop: 12, paddingBottom: 12, fontSize: 14 }}
              >
                Iniciar respiração
              </button>
            </>
          ) : (
            <>
              {/* Breathing circle */}
              <div className="flex justify-center mb-4">
                <div
                  className={`rounded-full flex items-center justify-center transition-all duration-1000 ease-in-out ${breatheScale}`}
                  style={{
                    width: 120,
                    height: 120,
                    background: `${phaseColor[phase]}12`,
                    border: `2px solid ${phaseColor[phase]}40`,
                  }}
                >
                  <div className="text-center">
                    <p
                      className="font-bold text-3xl leading-none"
                      style={{ fontFamily: 'var(--font-poppins)', color: phaseColor[phase], fontWeight: 700 }}
                    >
                      {phase === 'done' ? '✓' : timer}
                    </p>
                  </div>
                </div>
              </div>

              <p
                className="font-bold text-lg mb-1"
                style={{ fontFamily: 'var(--font-poppins)', color: phaseColor[phase], fontWeight: 600, letterSpacing: '2px' }}
              >
                {phaseLabel[phase]}
              </p>
              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'var(--text-tertiary)' }}>
                {phase !== 'done' ? `Ciclo ${cycles + 1} de 3` : 'Exercício completo! Você está em controle.'}
              </p>
            </>
          )}
        </div>

        {/* Action buttons */}
        {!showWin && !showRelapse && (
          <div className="space-y-3">
            <button
              onClick={handleWin}
              className="w-full py-4 rounded-2xl font-bold text-base transition-all active:scale-95"
              style={{
                fontFamily: 'var(--font-poppins)',
                background: '#30D158',
                color: '#000000',
                fontWeight: 600,
              }}
            >
              ✓ Superei a tentação
            </button>
            <button
              onClick={handleRelapse}
              className="w-full py-3 rounded-2xl font-medium text-sm transition-all active:scale-95"
              style={{
                fontFamily: 'var(--font-poppins)',
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              Recaí...
            </button>
          </div>
        )}

        {/* Win celebration */}
        {showWin && (
          <div
            className="rounded-2xl p-6 text-center animate-celebrate"
            style={{
              background: 'rgba(48, 209, 88, 0.08)',
              border: '1px solid rgba(48, 209, 88, 0.25)',
            }}
          >
            <p className="text-4xl mb-3">🏆</p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 20, color: '#30D158', marginBottom: 8 }}>
              MISSÃO CUMPRIDA!
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)' }}>
              Você provou que é mais forte. Voltando ao início...
            </p>
          </div>
        )}

        {/* Relapse confirmation */}
        {showRelapse && (
          <div
            className="rounded-2xl p-5 animate-slide-up"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
          >
            <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 16, color: '#FFFFFF', marginBottom: 8 }}>
              Tudo bem. Recomeços existem.
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.55 }}>
              Uma recaída não define quem você é. O que define é a decisão de tentar de novo agora. Você já chegou aqui — isso mostra coragem.
            </p>
            <button
              onClick={confirmRelapse}
              className="w-full py-4 rounded-2xl font-bold text-base transition-all active:scale-95 btn-primary"
            >
              Recomeçar agora →
            </button>
          </div>
        )}

      </div>
    </main>
  )
}
