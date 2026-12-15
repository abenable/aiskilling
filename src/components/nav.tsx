import { Link } from '@tanstack/react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '#/content'
import { Cta, easeOutExpo } from './motion'

const links = [
  { label: 'Activities', to: '/activities' },
  { label: 'How it works', to: '/', hash: 'how' },
  { label: 'Pricing', to: '/', hash: 'pricing' },
  { label: 'Upcoming', to: '/', hash: 'upcoming' },
] as const

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden className="grid size-7 place-items-center bg-accent">
        <span className="size-2.5 bg-surface-1" />
      </span>
      <span className="font-display text-[17px] font-bold tracking-[-0.03em]">{site.name}</span>
    </span>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 180)
  })

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.header
        className="site-nav fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-canvas/85 backdrop-blur-md"
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
          <Link to="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHovered(null)}>
            {links.map((l) => (
              <li key={l.label} className="relative">
                <Link
                  to={l.to}
                  hash={'hash' in l ? l.hash : undefined}
                  onPointerEnter={() => setHovered(l.label)}
                  className="relative z-10 block px-3.5 py-2 font-display text-sm font-semibold tracking-[-0.01em] text-ink-muted transition-colors duration-300 hover:text-ink data-[status=active]:text-ink"
                  activeOptions={{ includeHash: true }}
                >
                  {l.label}
                </Link>
                {hovered === l.label && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-x-1 inset-y-1 bg-ink/[0.06]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Cta to="/join" className="py-2! px-4! text-sm!">
              Join the community
            </Cta>
          </div>

          <button
            type="button"
            className="relative grid size-10 place-items-center bg-ink/5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-ink transition-transform duration-500 ease-spring ${open ? 'rotate-45' : '-translate-y-[3.5px]'}`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-ink transition-transform duration-500 ease-spring ${open ? '-rotate-45' : 'translate-y-[3.5px]'}`}
            />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas/95 px-6 pt-24 pb-10 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <ul className="flex flex-col gap-1">
              {[{ label: 'Home', to: '/' as const }, ...links, { label: 'Join the community', to: '/join' as const }].map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: easeOutExpo }}
                >
                  <Link
                    to={l.to}
                    hash={'hash' in l ? l.hash : undefined}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-display text-[2.35rem] leading-tight font-bold tracking-[-0.04em]"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href={`mailto:${site.email}`}
              className="text-ink-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.35 } }}
            >
              {site.email}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
