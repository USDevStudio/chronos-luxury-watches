'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const reviews = [
  {
    quote:
      'My Infinity Tourbillon is nothing short of wearable art. Fifteen years collecting, and CHRONOS remains the pinnacle of my vault.',
    name: 'Jonathan Vale',
    title: 'Private Collector, Monaco',
  },
  {
    quote:
      'The finishing is otherworldly. Under a loupe, every bevel is mirror-perfect. This is horology at its most uncompromising.',
    name: 'Dr. Amara Okafor',
    title: 'Independent Watch Critic',
  },
  {
    quote:
      'From the boutique experience to the movement itself, CHRONOS operates on a level few maisons can even approach.',
    name: 'Henrik Lindqvist',
    title: 'Auction House Director',
  },
  {
    quote:
      'I gifted the Luna Moonphase to my wife. The moment she opened it, time genuinely stood still. Flawless.',
    name: 'Rafael Mendoza',
    title: 'Entrepreneur, Madrid',
  },
]

export function Reviews() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)

  const go = (d: number) => {
    setDir(d)
    setIndex((prev) => (prev + d + reviews.length) % reviews.length)
  }

  const r = reviews[index]

  return (
    <section className="relative overflow-hidden border-y border-border bg-card/30 py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by the discerning"
        />

        <div className="mt-14 flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-gold text-gold" />
          ))}
        </div>

        <div className="relative mt-8 min-h-[220px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-2xl"
            >
              <p className="text-balance font-serif text-2xl font-light italic leading-relaxed text-foreground sm:text-3xl">
                “{r.quote}”
              </p>
              <footer className="mt-8">
                <p className="font-serif text-lg text-gold">{r.name}</p>
                <p className="mt-1 text-[11px] uppercase tracking-luxe text-muted-foreground">
                  {r.title}
                </p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDir(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-gold' : 'w-1.5 bg-border'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
