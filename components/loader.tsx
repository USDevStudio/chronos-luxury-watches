'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

export function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2400)
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    if (done) document.body.style.overflow = ''
  }, [done])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="relative flex h-32 w-32 items-center justify-center">
            <motion.span
              className="absolute inset-0 rounded-full border border-gold/20"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="absolute inset-0 rounded-full border-t border-gold"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="font-serif text-2xl text-gold"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              C
            </motion.span>
          </div>
          <motion.p
            className="mt-8 font-serif text-sm tracking-luxe text-muted-foreground"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          >
            CHRONOS
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
