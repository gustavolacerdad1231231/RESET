'use client'

import Link from 'next/link'

export default function EmergencyButton() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2"
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-md mx-auto">
        <Link href="/emergencia" className="block">
          <button
            className="btn-emergency w-full flex items-center justify-center gap-2"
          >
            <span>🚨</span>
            <span>BOTÃO DE EMERGÊNCIA</span>
          </button>
        </Link>
      </div>
    </div>
  )
}
