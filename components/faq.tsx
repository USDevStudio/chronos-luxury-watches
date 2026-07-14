'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'Are CHRONOS timepieces limited in production?',
    a: 'Every CHRONOS reference is produced in strictly limited numbers. Grand complications such as the Infinity Tourbillon are limited to fewer than 30 pieces annually, each individually numbered and archived.',
  },
  {
    q: 'What warranty accompanies my purchase?',
    a: 'All timepieces are protected by our International Lifetime Guarantee, covering the movement and craftsmanship, alongside complimentary servicing for the first decade of ownership.',
  },
  {
    q: 'Can I commission a bespoke timepiece?',
    a: 'Yes. Our Atelier Privé program allows collectors to co-create unique pieces — from dial engraving to complication selection — in direct collaboration with our master horologists.',
  },
  {
    q: 'How should I service my watch?',
    a: 'We recommend a complete service every 5 to 7 years. Simply contact any CHRONOS boutique and our concierge will arrange secured collection and delivery worldwide.',
  },
  {
    q: 'Do you offer secure international delivery?',
    a: 'Every order is delivered by insured private courier with signature verification, discreet packaging, and full authentication documentation.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="relative mx-auto max-w-3xl scroll-mt-24 px-6 py-28 md:py-36"
    >
      <SectionHeading eyebrow="Frequently Asked" title="Answers, refined" />

      <div className="mt-14 divide-y divide-border border-y border-border">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <Reveal key={f.q} delay={i * 0.05}>
              <div>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={cn(
                      'font-serif text-lg transition-colors sm:text-xl',
                      isOpen ? 'text-gold' : 'text-foreground',
                    )}
                  >
                    {f.q}
                  </span>
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                      isOpen
                        ? 'rotate-45 border-gold text-gold'
                        : 'border-border text-muted-foreground',
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-14 leading-relaxed text-muted-foreground">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
