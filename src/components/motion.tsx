import { createLink } from '@tanstack/react-router'
import { ArrowRight } from '@phosphor-icons/react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import type { ComponentPropsWithRef, ReactNode } from 'react'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const

/** Fade-up as the block scrolls into view (below-the-fold content only). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  )
}

/** Headline that rises in word by word. Pure CSS so it paints before hydration. */
export function Words({ text, delay = 0, step = 0.06 }: { text: string; delay?: number; step?: number }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
      <span
        className="inline-block animate-[word-in_1s_var(--ease-out-expo)_both]"
        style={{ animationDelay: `${delay + i * step}s` }}
      >
        {w}
        {' '}
      </span>
    </span>
  ))
}

/** Soft pull toward the cursor on fine pointers. */
export function Magnetic({ children, strength = 0.18 }: { children: ReactNode; strength?: number }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.35 })
  return (
    <motion.span
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}

const ctaStyles = {
  primary: 'bg-accent text-surface-1 hover:bg-ink',
  ghost: 'bg-transparent text-ink ring-1 ring-inset ring-ink/20 hover:bg-ink/5',
  light: 'bg-surface-1 text-ink hover:bg-canvas',
}

/** The CTA look as a plain anchor, for external and mailto links. */
export function CtaAnchor({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ComponentPropsWithRef<'a'> & { variant?: keyof typeof ctaStyles }) {
  return (
    <Magnetic>
      <a
        {...props}
        className={`group inline-flex items-center gap-2.5 rounded-[6px] px-5 py-3 text-[15px] font-display font-semibold tracking-[-0.02em] whitespace-nowrap transition-[background-color,color,transform] duration-300 ease-out-expo active:scale-[0.98] ${ctaStyles[variant]} ${className}`}
      >
        {children}
        <ArrowRight size={16} weight="bold" className="transition-transform duration-300 ease-spring group-hover:translate-x-1" />
      </a>
    </Magnetic>
  )
}

/** Rectangular CTA. Typed like a router Link. */
export const Cta = createLink(CtaAnchor)
