'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Check, Mail, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { LuxeButton } from '@/components/luxe-button'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-border py-28 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2">
        {/* left */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] uppercase tracking-luxe text-gold">
              Private Appointment
            </span>
          </div>
          <Reveal>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
              Begin your CHRONOS journey
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Request a private viewing and our concierge will curate a
              selection tailored to your taste — in boutique or in the comfort
              of your home.
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            <a
              href="mailto:concierge@chronos.watch"
              className="group flex items-center gap-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-gold transition-colors group-hover:border-gold">
                <Mail className="h-4 w-4" />
              </span>
              <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                concierge@chronos.watch
              </span>
            </a>
            <a
              href="tel:+41220001874"
              className="group flex items-center gap-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-gold transition-colors group-hover:border-gold">
                <Phone className="h-4 w-4" />
              </span>
              <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                +41 22 000 1874
              </span>
            </a>
          </div>
        </div>

        {/* form */}
        <Reveal delay={0.15}>
          <div className="glass rounded-3xl p-8 shadow-luxe">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-primary-foreground">
                  <Check className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-foreground">
                  Request received
                </h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Our concierge will contact you within 24 hours to arrange your
                  private appointment.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="First name" name="first" />
                  <Field label="Last name" name="last" />
                </div>
                <Field label="Email" name="email" type="email" />
                <Field label="Phone" name="phone" type="tel" required={false} />
                <div>
                  <label className="mb-2 block text-[11px] uppercase tracking-widest text-muted-foreground">
                    Timepiece of interest
                  </label>
                  <select
                    name="model"
                    className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
                  >
                    <option>Aurum Chronograph</option>
                    <option>Spectre Skeleton</option>
                    <option>Luna Moonphase</option>
                    <option>Infinity Tourbillon</option>
                    <option>Undecided — advise me</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-[11px] uppercase tracking-widest text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
                    placeholder="Tell us how we can assist…"
                  />
                </div>
                <LuxeButton type="submit" className="w-full">
                  Request Appointment
                </LuxeButton>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required = true,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-2 block text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold"
      />
    </div>
  )
}
