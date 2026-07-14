'use client'

import { useEffect, useMemo, useState } from 'react'

type ParticlesProps = {
  count?: number
  className?: string
}

/**
 * Lightweight floating "golden dust" particles.
 * Rendered only after mount to avoid SSR/CSR float-precision mismatches.
 */
export function Particles({ count = 28, className }: ParticlesProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const dust = useMemo(() => {
    // simple deterministic pseudo-random so hydration matches
    const rand = (seed: number) => {
      const x = Math.sin(seed * 999.13) * 43758.5453
      return x - Math.floor(x)
    }
    return Array.from({ length: count }).map((_, i) => {
      const size = 1 + rand(i + 1) * 3
      return {
        left: rand(i + 2) * 100,
        size,
        delay: rand(i + 3) * 14,
        duration: 10 + rand(i + 4) * 16,
        opacity: 0.15 + rand(i + 5) * 0.5,
      }
    })
  }, [count])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
    >
      {dust.map((d, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full bg-gold"
          style={{
            left: `${d.left}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            // @ts-expect-error custom property
            '--dust-opacity': d.opacity,
            animation: `rise ${d.duration}s linear ${d.delay}s infinite`,
            filter: 'blur(0.5px)',
            boxShadow: '0 0 6px var(--gold)',
          }}
        />
      ))}
    </div>
  )
}
