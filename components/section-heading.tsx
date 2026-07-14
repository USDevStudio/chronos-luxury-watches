import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-gold" />
        <span className="text-[11px] uppercase tracking-luxe text-gold">
          {eyebrow}
        </span>
        {align === 'center' && <span className="h-px w-8 bg-gold" />}
      </div>
      <h2 className="max-w-3xl text-balance font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
