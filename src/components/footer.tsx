import { Link } from '@tanstack/react-router'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { site } from '#/content'
import { Logo } from './nav'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['35%', '0%'])
  const opacity = useTransform(scrollYProgress, [0.25, 1], [0, 1])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-ink/10 bg-ink text-surface-1 pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <span className="[&_span]:text-surface-1 [&_.bg-accent]:bg-sun [&_.bg-surface-1]:bg-ink">
            <Logo />
          </span>
          <p className="mt-5 max-w-xs text-surface-1/70">
            Hands-on AI sessions in Kampala and across Africa for students, professionals, startups and teams.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-surface-1/50 uppercase">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link to="/activities" className="transition-colors hover:text-sun">Activities</Link></li>
            <li><Link to="/" hash="how" className="transition-colors hover:text-sun">How it works</Link></li>
            <li><Link to="/" hash="pricing" className="transition-colors hover:text-sun">Pricing</Link></li>
            <li><Link to="/" hash="upcoming" className="transition-colors hover:text-sun">Upcoming sessions</Link></li>
            <li><Link to="/join" className="transition-colors hover:text-sun">Join the community</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-surface-1/50 uppercase">Contact</h2>
          <a href={`mailto:${site.email}`} className="mt-4 inline-block break-all transition-colors hover:text-sun">
            {site.email}
          </a>
        </div>
      </div>

      <motion.p
        aria-hidden
        style={{ y, opacity }}
        className="mt-16 bg-linear-to-b from-surface-1/25 to-surface-1/0 bg-clip-text text-center font-display text-[15vw] leading-[0.82] font-bold tracking-[-0.06em] whitespace-nowrap text-transparent select-none"
      >
        {site.name}
      </motion.p>
      <p className="mx-auto max-w-7xl px-5 pb-8 text-sm text-surface-1/45 md:px-8">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  )
}
