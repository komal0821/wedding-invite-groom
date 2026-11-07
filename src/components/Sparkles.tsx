import { useMemo } from 'react'
import { REDUCED } from '../lib/motion'

/** Twinkling gold glints scattered over the parent (which must be position:relative) */
export function Sparkles({ count = 10, color = '#f3e9d2' }: { count?: number; color?: string }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 6 + Math.random() * 9,
        delay: `${(Math.random() * 3).toFixed(2)}s`,
        dur: `${(1.8 + Math.random() * 2.2).toFixed(2)}s`,
      })),
    [count],
  )
  if (REDUCED) return null
  return (
    <div className="sparkles" aria-hidden>
      {dots.map((d, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          style={{ left: d.left, top: d.top, width: d.size, height: d.size, animationDelay: d.delay, animationDuration: d.dur }}
        >
          <path d="M10 0c.8 5.6 3.6 8.6 10 10-6.4 1.4-9.2 4.4-10 10-.8-5.6-3.6-8.6-10-10 6.4-1.4 9.2-4.4 10-10z" fill={color} />
        </svg>
      ))}
    </div>
  )
}
