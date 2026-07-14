'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'

type CounterProps = {
  to: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
  plain?: boolean
}

export function Counter({
  to,
  suffix = '',
  prefix = '',
  duration = 2000,
  className,
  plain = false,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame: number
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setValue(Math.round(eased * to))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {plain ? value : value.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}
