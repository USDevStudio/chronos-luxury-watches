'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { categories, watches } from '@/lib/watches'
import { SectionHeading } from '@/components/section-heading'
import { WatchCard } from '@/components/watch-card'
import { cn } from '@/lib/utils'

export function Collection() {
  const [active, setActive] =
    useState<(typeof categories)[number]>('All')

  const filtered =
    active === 'All'
      ? watches
      : watches.filter((w) => w.category === active)

  return (
    <section
      id="collection"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:py-36"
    >
      <SectionHeading
        eyebrow="Featured Collection"
        title="Masterpieces For The Few"
        description="Each CHRONOS timepiece is a limited testament to obsessive craftsmanship — assembled by hand, certified for eternity."
      />

      {/* filter */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={cn(
              'relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors duration-300',
              active === c
                ? 'text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {active === c && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gold"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            {c}
          </button>
        ))}
      </div>

      {/* grid */}
      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((w) => (
            <WatchCard key={w.id} watch={w} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
