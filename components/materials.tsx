'use client'

import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const materials = [
  {
    name: '18K Solid Gold',
    desc: 'Cast in-house from certified fair-mined gold for unmatched warmth and depth.',
  },
  {
    name: '950 Platinum',
    desc: 'The rarest of precious metals — dense, luminous, and virtually eternal.',
  },
  {
    name: 'Sapphire Crystal',
    desc: 'Scratch-proof domed glass, anti-reflective on both faces for pure clarity.',
  },
  {
    name: 'Forged Carbon',
    desc: 'Aerospace-grade composite, each pattern a one-of-a-kind fingerprint.',
  },
]

export function Materials() {
  return (
    <section
      id="materials"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:py-36"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <SectionHeading
            align="left"
            eyebrow="Premium Materials"
            title="Only the extraordinary"
            description="We source the world's most precious materials, then elevate them through techniques perfected over generations."
          />

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border sm:grid-cols-2">
            {materials.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className="group h-full bg-card/40 p-6 transition-colors duration-500 hover:bg-accent/40">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
                    <span className="font-serif text-sm">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-foreground">
                    {m.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {m.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="order-1 lg:order-2">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border shadow-luxe">
            <Image
              src="/watches/materials.png"
              alt="Raw luxury watchmaking materials: gold, platinum, sapphire and carbon fiber"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-background/40" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
