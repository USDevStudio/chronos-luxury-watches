'use client'

import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type LuxeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline'
  children: ReactNode
}

export function LuxeButton({
  variant = 'solid',
  className,
  children,
  ...props
}: LuxeButtonProps) {
  return (
    <button
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-luxe transition-all duration-500',
        variant === 'solid'
          ? 'bg-gold text-primary-foreground hover:shadow-[0_0_40px_-8px_var(--gold)]'
          : 'border border-gold/40 text-gold hover:border-gold',
        className,
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'outline' && (
        <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-gold/10 transition-transform duration-500 group-hover:scale-x-100" />
      )}
      {/* shimmer sweep */}
      <span className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <span className="absolute -inset-y-2 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-shimmer group-hover:opacity-100" />
      </span>
    </button>
  )
}
