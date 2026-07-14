'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '@/components/reveal'
import { Counter } from '@/components/counter'

const stats = [
  { to: 438, suffix: '', label: 'Hand-finished components' },
  { to: 6, suffix: ' mo', label: 'Average build time' },
  { to: 150, suffix: '+', label: 'Years of savoir-faire' },
]

const steps = [
  {
    n: '01',
    title: 'Conception',
    body: 'Every caliber begins as a sketch, refined across hundreds of iterations before a single gear is cut.',
  },
  {
    n: '02',
    title: 'Hand Assembly',
    body: 'A master horologist assembles each movement under magnification, adjusting to the micron.',
  },
  {
    n: '03',
    title: 'Certification',
    body: 'Timepieces endure 15 days of chronometric testing before earning the CHRONOS seal.',
  },
]

export function Craftsmanship() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      id="craftsmanship"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-28 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        {/* image */}
        <Reveal>
          <div
            ref={ref}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-luxe"
          >
            <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
              <Image
                src="/watches/craftsmanship.png"
                alt="A CHRONOS master watchmaker assembling a movement by hand"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-5">
              <p className="font-serif text-lg italic text-foreground">
                “Time is the ultimate luxury. We spend ours perfecting yours.”
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-luxe text-gold">
                Élise Moreau · Master Horologist
              </p>
            </div>
          </div>
        </Reveal>

        {/* copy */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] uppercase tracking-luxe text-gold">
              Swiss Craftsmanship
            </span>
          </div>
          <Reveal>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
              Where patience becomes precision
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              In our atelier nestled in the Vallée de Joux, a single artisan may
              devote six months to one movement. No shortcuts. No compromise.
              Only the relentless pursuit of horological perfection.
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={0.15 + i * 0.1}>
                <div className="group flex gap-5 border-b border-border pb-6">
                  <span className="font-serif text-2xl text-gold/70 transition-colors group-hover:text-gold">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {s.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.2 + i * 0.1}>
                <div>
                  <Counter
                    to={s.to}
                    suffix={s.suffix}
                    className="font-serif text-3xl text-gold sm:text-4xl"
                  />
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
