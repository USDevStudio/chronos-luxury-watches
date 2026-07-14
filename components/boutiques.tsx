'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const boutiques = [
  {
    city: 'Geneva',
    address: 'Rue du Rhône 42, 1204 Genève',
    phone: '+41 22 000 1874',
    hours: 'Mon–Sat · 10:00–19:00',
  },
  {
    city: 'Paris',
    address: '18 Place Vendôme, 75001 Paris',
    phone: '+33 1 00 00 1874',
    hours: 'Mon–Sat · 10:00–19:00',
  },
  {
    city: 'New York',
    address: '760 Madison Avenue, NY 10065',
    phone: '+1 212 000 1874',
    hours: 'Mon–Sun · 10:00–20:00',
  },
  {
    city: 'Tokyo',
    address: 'Ginza 4-Chome, Chūō-ku, Tokyo',
    phone: '+81 3 0000 1874',
    hours: 'Mon–Sun · 11:00–20:00',
  },
]

export function Boutiques() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="boutiques"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:py-36"
    >
      <SectionHeading
        eyebrow="Boutique Locations"
        title="Visit a CHRONOS maison"
        description="Step inside our salons for a private, unhurried encounter with haute horlogerie."
      />

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          {boutiques.map((b, i) => (
            <Reveal key={b.city} delay={i * 0.08}>
              <button
                onClick={() => setActive(i)}
                className={cn(
                  'group flex w-full items-start gap-4 rounded-2xl border p-6 text-left transition-all duration-400',
                  active === i
                    ? 'border-gold/50 bg-accent/40'
                    : 'border-border bg-card/30 hover:border-gold/30',
                )}
              >
                <span
                  className={cn(
                    'mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors',
                    active === i
                      ? 'border-gold bg-gold text-primary-foreground'
                      : 'border-border text-gold',
                  )}
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl text-foreground">
                    {b.city}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {b.address}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-gold" />
                      {b.phone}
                    </span>
                    <span>{b.hours}</span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-border shadow-luxe">
            <Image
              src="/watches/boutique.png"
              alt={`CHRONOS boutique in ${boutiques[active].city}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="text-[11px] uppercase tracking-luxe text-gold">
                Now Viewing
              </span>
              <p className="mt-1 font-serif text-4xl text-foreground">
                {boutiques[active].city}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {boutiques[active].address}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
