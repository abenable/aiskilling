import { motion, useReducedMotion } from 'motion/react'
import { photo, site } from '#/content'
import { Cta, Words, easeOutExpo } from '../motion'

/**
 * Full-bleed photographic hero: brand leads, then one line of promise + CTAs.
 * No side panels, prompt cards, badges, or stats in the first viewport.
 */
export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden bg-ink text-surface-1">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <motion.img
          {...photo('bootcamp-cohort')}
          sizes="100vw"
          alt=""
          className="size-full object-cover object-[center_35%]"
          initial={reduce ? false : { scale: 1.12 }}
          animate={reduce ? undefined : { scale: 1 }}
          transition={{ duration: 8, ease: easeOutExpo }}
        />
      </div>
      {/* Legibility wash only — no chips, badges, or floating labels */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgb(18_26_22/0.88)_0%,rgb(18_26_22/0.55)_48%,rgb(18_26_22/0.35)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-canvas" />

      <div className="mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-end px-5 pt-28 pb-16 md:justify-center md:px-8 md:pb-24 md:pt-24">
        <p className="font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.92] font-bold tracking-[-0.045em] animate-[rise_1.1s_var(--ease-out-expo)_both]">
          {site.name}
        </p>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(1.35rem,2.8vw,2.15rem)] leading-snug font-semibold tracking-[-0.025em] text-surface-1/92">
          <span className="sr-only">Hands-on AI skills for studies, career, ideas and business.</span>
          <span aria-hidden>
            <Words text="Hands-on AI skills for the work you already do." delay={0.2} />
          </span>
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-surface-1/72 animate-[fade-up_1s_var(--ease-out-expo)_0.55s_both] md:text-xl">
          Workshops, meetups and bootcamps in Kampala and across Africa — real tools, real tasks, people learning beside you.
        </p>
        <div className="mt-9 flex flex-wrap gap-3 animate-[fade-up_1s_var(--ease-out-expo)_0.7s_both]">
          <Cta to="/join" variant="light">
            Join the community
          </Cta>
          <Cta to="/activities" variant="ghost" className="text-surface-1! ring-surface-1/35! hover:bg-surface-1/10!">
            Explore activities
          </Cta>
        </div>
      </div>
    </section>
  )
}
