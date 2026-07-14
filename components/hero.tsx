'use client'

import Image from 'next/image'
import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Particles } from '@/components/particles'
import { LuxeButton } from '@/components/luxe-button'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const watchY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const watchScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // mouse-follow lighting + tilt
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateY = useSpring(useTransform(mx, [0, 1], [-14, 14]), {
    stiffness: 60,
    damping: 18,
  })
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), {
    stiffness: 60,
    damping: 18,
  })
  const glowX = useTransform(mx, [0, 1], ['30%', '70%'])
  const glowY = useTransform(my, [0, 1], ['30%', '70%'])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* ambient gradients */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute h-[50rem] w-[50rem] rounded-full opacity-60 blur-[120px]"
          style={{
            left: glowX,
            top: glowY,
            x: '-50%',
            y: '-50%',
            background:
              'radial-gradient(circle, color-mix(in oklch, var(--gold) 30%, transparent) 0%, transparent 65%)',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--background)_90%)]" />
      </div>

      <Particles count={34} />

      {/* watch */}
      <motion.div
        style={{ y: watchY, scale: watchScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          style={{ rotateY, rotateX, transformPerspective: 1200 }}
          className="animate-float-slow"
        >
          <div className="relative h-[62vh] max-h-[640px] w-[62vh] max-w-[640px]">
            <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl" />
            <Image
              src="/watches/hero-watch.png"
              alt="CHRONOS signature tourbillon timepiece floating in darkness"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 640px"
              className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.65)]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* legibility scrim behind text */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_60%_50%_at_center,color-mix(in_oklch,var(--background)_88%,transparent)_0%,transparent_72%)]"
      />

      {/* content */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 1 }}
          className="mb-6 text-[11px] uppercase tracking-luxe text-gold"
        >
          Maison Horlogère · Est. 1874
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.75, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-balance font-serif text-5xl font-light leading-[1.05] text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Time Crafted To{' '}
          <span className="gold-gradient-text italic">Perfection</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.95, duration: 1 }}
          className="mt-6 max-w-md text-pretty text-sm uppercase tracking-[0.28em] text-muted-foreground sm:text-base"
        >
          Swiss Precision. Timeless Elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.15, duration: 1 }}
          className="pointer-events-auto mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <LuxeButton
            onClick={() =>
              document
                .getElementById('collection')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Explore Collection
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </LuxeButton>
          <LuxeButton
            variant="outline"
            onClick={() =>
              document
                .getElementById('craftsmanship')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Our Craft
          </LuxeButton>
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-luxe text-muted-foreground">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-gold" />
        </motion.div>
      </motion.div>
    </section>
  )
}
