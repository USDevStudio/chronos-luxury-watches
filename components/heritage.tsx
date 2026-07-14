'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Award } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { Counter } from '@/components/counter'
import { cn } from '@/lib/utils'

const timeline = [
  {
    year: '1874',
    title: 'The First Spark',
    body: 'Founder Augustin Chronos opens a modest atelier in the Vallée de Joux, hand-filing his first balance wheel.',
  },
  {
    year: '1921',
    title: 'The Grand Complication',
    body: 'CHRONOS unveils its first minute repeater, astonishing collectors at the Geneva salon.',
  },
  {
    year: '1968',
    title: 'Conquering The Deep',
    body: 'The Abyss dives to 600 metres, redefining what a luxury tool watch could withstand.',
  },
  {
    year: '2004',
    title: 'Defying Gravity',
    body: 'Our flying tourbillon debuts, suspended by a single sapphire bridge.',
  },
  {
    year: 'Today',
    title: 'A New Century',
    body: 'Five generations later, every CHRONOS remains assembled entirely by hand.',
  },
]

const awards = [
  'Grand Prix d’Horlogerie — Gold',
  'Red Dot: Best of the Best',
  'Geneva Watchmaking Grand Prix',
  'Design Excellence Laureate',
]

export function Heritage() {
  const [active, setActive] = useState(0)
  const current = timeline[active]

  return (
    <section
      id="heritage"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Heritage & Awards"
          title="A century and a half of mastery"
          description="Since 1874, CHRONOS has authored some of horology's most defining chapters."
        />

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2">
          {/* timeline */}
          <div>
            <div className="relative flex flex-wrap gap-2">
              {timeline.map((t, i) => (
                <button
                  key={t.year}
                  onClick={() => setActive(i)}
                  className={cn(
                    'relative rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-all duration-300',
                    active === i
                      ? 'border-gold bg-gold text-primary-foreground'
                      : 'border-border text-muted-foreground hover:border-gold/50 hover:text-foreground',
                  )}
                >
                  {t.year}
                </button>
              ))}
            </div>

            <div className="relative mt-8 min-h-[180px] border-l border-border pl-8">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-gold" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.year}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="font-serif text-5xl text-gold/80">
                    {current.year}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-foreground">
                    {current.title}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                    {current.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* image + awards */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-luxe">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/watches/heritage.png"
                  alt="Historic CHRONOS watchmaking atelier"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </div>
              <div className="grid grid-cols-2 gap-px bg-border">
                {awards.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-3 bg-card p-5"
                  >
                    <Award className="h-5 w-5 shrink-0 text-gold" />
                    <span className="text-xs leading-snug text-foreground">
                      {a}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* big stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-border pt-12 md:grid-cols-4">
          {[
            { to: 1874, label: 'Founded', plain: true },
            { to: 42, suffix: '', label: 'Awards Won' },
            { to: 89, suffix: 'k', label: 'Collectors' },
            { to: 12, suffix: '', label: 'Boutiques' },
          ].map((s) => (
            <Reveal key={s.label} className="text-center">
              <Counter
                to={s.to}
                suffix={'suffix' in s ? s.suffix : ''}
                plain={'plain' in s ? s.plain : false}
                className="font-serif text-4xl text-foreground sm:text-5xl"
              />
              <p className="mt-2 text-[11px] uppercase tracking-luxe text-muted-foreground">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
