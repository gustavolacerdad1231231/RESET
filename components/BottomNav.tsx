'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', icon: '⚡', label: 'Início' },
  { href: '/checkin', icon: '✅', label: 'Check-in' },
  { href: '/progresso', icon: '📈', label: 'Progresso' },
  { href: '/exercicios', icon: '🧠', label: 'Exercícios' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <div
      className="fixed left-0 right-0 z-40"
      style={{
        bottom: 80,
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="max-w-md mx-auto">
        <nav className="flex items-center justify-around py-2 px-1">
          {navItems.map(item => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-150"
              >
                <span className="text-xl leading-none">{item.icon}</span>
                <span
                  className="text-[10px] font-medium tracking-wide"
                  style={{
                    fontFamily: 'var(--font-poppins)',
                    color: isActive ? '#FFFFFF' : '#48484A',
                  }}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
