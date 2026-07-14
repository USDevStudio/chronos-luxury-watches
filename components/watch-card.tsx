'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Heart, Scale } from 'lucide-react'
import { formatPrice, type Watch } from '@/lib/watches'
import { useStore } from '@/components/store-provider'
import { cn } from '@/lib/utils'

export function WatchCard({ watch }: { watch: Watch }) {
  const { isWishlisted, toggleWishlist, isComparing, toggleCompare } =
    useStore()
  const wishlisted = isWishlisted(watch.id)
  const comparing = isComparing(watch.id)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-sm transition-colors duration-500 hover:border-gold/40"
    >
      {/* actions */}
      <div className="absolute right-4 top-4 z-20 flex flex-col gap-2">
        <button
          onClick={() => toggleWishlist(watch.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-all duration-300',
            wishlisted
              ? 'border-gold bg-gold text-primary-foreground'
              : 'border-border bg-background/40 text-foreground hover:border-gold hover:text-gold',
          )}
        >
          <Heart
            className={cn('h-4 w-4', wishlisted && 'fill-current')}
          />
        </button>
        <button
          onClick={() => toggleCompare(watch.id)}
          aria-label={comparing ? 'Remove from compare' : 'Add to compare'}
          aria-pressed={comparing}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-all duration-300',
            comparing
              ? 'border-gold bg-gold text-primary-foreground'
              : 'border-border bg-background/40 text-foreground hover:border-gold hover:text-gold',
          )}
        >
          <Scale className="h-4 w-4" />
        </button>
      </div>

      {/* image */}
      <div className="relative aspect-square overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--gold)_16%,transparent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <Image
          src={watch.image || '/placeholder.svg'}
          alt={`${watch.name} luxury timepiece`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col border-t border-border p-6">
        <span className="text-[10px] uppercase tracking-luxe text-gold">
          {watch.category}
        </span>
        <h3 className="mt-2 font-serif text-2xl font-medium text-foreground">
          {watch.name}
        </h3>
        <p className="mt-1 text-sm italic leading-relaxed text-muted-foreground">
          {watch.tagline}
        </p>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
              From
            </p>
            <p className="font-serif text-xl text-foreground">
              {formatPrice(watch.price)}
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.18em] text-gold opacity-0 transition-all duration-300 group-hover:opacity-100">
            Discover →
          </span>
        </div>
      </div>
    </motion.article>
  )
}
