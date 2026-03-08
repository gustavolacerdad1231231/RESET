'use client'

interface CircularProgressProps {
  days: number
  target?: number
  size?: number
}

export default function CircularProgress({ days, target = 90, size = 210 }: CircularProgressProps) {
  const radius = (size - 24) / 2
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(days / target, 1)
  const offset = circumference - progress * circumference
  const center = size / 2

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute top-0 left-0">
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#2C2C2E"
          strokeWidth="3"
        />
        {/* Progress */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-ring-circle"
        />
      </svg>

      {/* Inner content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <span
          style={{
            fontFamily: 'var(--font-poppins)',
            fontWeight: 700,
            fontSize: size * 0.30,
            color: '#FFFFFF',
            lineHeight: 1,
          }}
        >
          {days}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-poppins)',
            fontWeight: 500,
            fontSize: 11,
            color: '#8E8E93',
            letterSpacing: '2px',
            marginTop: 6,
            textTransform: 'uppercase' as const,
          }}
        >
          {days === 1 ? 'DIA LIMPO' : 'DIAS LIMPOS'}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-poppins)',
            fontWeight: 400,
            fontSize: 11,
            color: '#48484A',
            marginTop: 4,
          }}
        >
          meta: {target} dias
        </span>
      </div>
    </div>
  )
}
