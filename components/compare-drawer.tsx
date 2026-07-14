'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { formatPrice, watches } from '@/lib/watches'
import { useStore } from '@/components/store-provider'
import { cn } from '@/lib/utils'

const specRows: {
  label: string
  key: 'price' | 'movement' | 'caseMaterial' | 'caseSize' | 'waterResistance' | 'powerReserve'
}[] = [
  { label: 'Price', key: 'price' },
  { label: 'Movement', key: 'movement' },
  { label: 'Case', key: 'caseMaterial' },
  { label: 'Diameter', key: 'caseSize' },
  { label: 'Water Resistance', key: 'waterResistance' },
  { label: 'Power Reserve', key: 'powerReserve' },
]

export function CompareDrawer() {
  const { compare, toggleCompare, clearCompare } = useStore()
  const [expanded, setExpanded] = useState(true)

  const items = watches.filter((w) => compare.includes(w.id))

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: 140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 140, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-4xl overflow-hidden rounded-2xl glass-strong shadow-luxe"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-luxe text-gold">
                Compare
              </span>
              <span className="text-xs text-muted-foreground">
                {items.length} of 3 selected
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setExpanded((v) => !v)}
                aria-label={expanded ? 'Collapse' : 'Expand'}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
              >
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform',
                    !expanded && 'rotate-180',
                  )}
                />
              </button>
              <button
                onClick={clearCompare}
                className="rounded-full px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
              >
                Clear
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                className="overflow-x-auto"
              >
                <div className="min-w-[520px] p-5">
                  {/* thumbnails */}
                  <div
                    className="grid gap-4"
                    style={{
                      gridTemplateColumns: `130px repeat(${items.length}, minmax(0,1fr))`,
                    }}
                  >
                    <div />
                    {items.map((w) => (
                      <div key={w.id} className="relative flex flex-col items-center text-center">
                        <button
                          onClick={() => toggleCompare(w.id)}
                          aria-label={`Remove ${w.name}`}
                          className="absolute -right-1 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground transition-colors hover:text-gold"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        <div className="relative h-20 w-20">
                          <Image
                            src={w.image || '/placeholder.svg'}
                            alt={w.name}
                            fill
                            sizes="80px"
                            className="object-contain"
                          />
                        </div>
                        <p className="mt-1 font-serif text-sm text-foreground">
                          {w.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* spec rows */}
                  <div className="mt-4 divide-y divide-border">
                    {specRows.map((row) => (
                      <div
                        key={row.key}
                        className="grid items-center gap-4 py-2.5"
                        style={{
                          gridTemplateColumns: `130px repeat(${items.length}, minmax(0,1fr))`,
                        }}
                      >
                        <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                          {row.label}
                        </span>
                        {items.map((w) => (
                          <span
                            key={w.id}
                            className="text-center text-sm text-foreground"
                          >
                            {row.key === 'price'
                              ? formatPrice(w.price)
                              : w[row.key]}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
