'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUp, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const columns = [
  {
    title: 'Collections',
    links: ['Chronographs', 'Tourbillons', 'Moonphase', 'Diver', 'Classic', 'Limited Editions'],
  },
  {
    title: 'Maison',
    links: ['Heritage', 'Craftsmanship', 'Sustainability', 'Careers', 'Press', 'Awards'],
  },
  {
    title: 'Client Services',
    links: ['Book Appointment', 'Servicing', 'Warranty', 'Authenticity', 'Contact', 'FAQ'],
  },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3000)
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-border bg-background">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="font-serif text-3xl tracking-[0.2em] text-foreground">
              CHRONOS
            </a>
            <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
              Purveyors of exceptional timepieces since 1875. Each CHRONOS is a testament to
              uncompromising artistry, engineered to be treasured for generations.
            </p>

            <form onSubmit={handleSubscribe} className="mt-8 max-w-sm">
              <label htmlFor="footer-email" className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Join the inner circle
              </label>
              <div className="mt-3 flex items-center gap-2 border-b border-border pb-2 focus-within:border-primary">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-primary transition-transform hover:translate-x-1"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
              <AnimatePresence>
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-xs text-primary"
                  >
                    Welcome to the CHRONOS inner circle.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs uppercase tracking-[0.25em] text-foreground">{col.title}</h4>
              <ul className="mt-6 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {'\u00A9'} {new Date().getFullYear()} CHRONOS Manufacture. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Instagram', 'X', 'YouTube', 'LinkedIn'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
              >
                {s}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Privacy
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Terms
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollTop}
        aria-label="Back to top"
        className="group absolute right-6 top-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary transition-all hover:-translate-y-1 hover:border-primary lg:right-8"
      >
        <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
      </button>
    </footer>
  )
}
