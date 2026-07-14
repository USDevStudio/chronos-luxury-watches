'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus, X } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const shots = [
  { src: '/watches/gallery-1.png', label: 'The Gentleman', span: 'row-span-2' },
  { src: '/watches/gallery-2.png', label: 'Sapphire Study', span: '' },
  { src: '/watches/gallery-4.png', label: 'Against The Elements', span: '' },
  { src: '/watches/movement-macro.png', label: 'The Beating Heart', span: 'row-span-2' },
  { src: '/watches/gallery-3.png', label: 'The Salon', span: '' },
  { src: '/watches/boutique.png', label: 'After Dark', span: '' },
]

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 md:py-36">
      <SectionHeading
        eyebrow="Cinematic Gallery"
        title="Moments in motion"
        description="A visual chronicle of light, metal, and mechanical poetry."
      />

      <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
        {shots.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.06}
            className={cn(s.span, i === 0 && 'col-span-2 md:col-span-1')}
          >
            <button
              onClick={() => setOpen(i)}
              className="group relative h-full w-full overflow-hidden rounded-2xl border border-border"
            >
              <Image
                src={s.src || '/placeholder.svg'}
                alt={s.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <span className="text-xs uppercase tracking-luxe text-foreground">
                  {s.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  <Plus className="h-4 w-4" />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 p-6 backdrop-blur-xl"
          >
            <button
              aria-label="Close gallery"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl border border-border shadow-luxe"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={shots[open].src || '/placeholder.svg'}
                alt={shots[open].label}
                fill
                sizes="90vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="text-sm uppercase tracking-luxe text-gold">
                  {shots[open].label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
