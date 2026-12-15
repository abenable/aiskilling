import {
  ArrowRight,
  BookOpenText,
  CheckCircle,
  CalendarCheck,
  ChatCircleText,
  FlowArrow,
  ImagesSquare,
  Laptop,
  PenNib,
  Plant,
  ShieldCheck,
  Table,
  UserPlus,
} from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { activities, audiences, bootcamp, manifesto, photo, pricing, site, skills, steps, tools, type Tone } from '#/content'
import { Cta, CtaAnchor, Reveal, easeOutExpo } from '../motion'

export function ToolsStrip() {
  return (
    <section aria-labelledby="tools-title" className="border-b border-ink/10 bg-surface-1/60">
      <div className="mx-auto max-w-7xl overflow-hidden px-5 py-8 md:px-8">
        <h2 id="tools-title" className="font-display text-xs font-semibold tracking-[0.16em] text-ink-faint uppercase">
          Tools you’ll get hands-on with
        </h2>
        <div className="fade-x mt-5 overflow-hidden">
          <ul className="flex w-max animate-marquee-x gap-10 pr-10 hover:[animation-play-state:paused]">
            {[...tools, ...tools].map((t, i) => (
              <li key={`${t.slug}-${i}`} aria-hidden={i >= tools.length || undefined} className="flex items-center gap-2.5 text-ink-muted">
                <img src={`/logos/${t.slug}.svg`} alt="" width={18} height={18} className="size-[18px] opacity-70" />
                <span className="font-display text-sm font-semibold tracking-[-0.01em]">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Words light up as the paragraph scrolls through the viewport. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = manifesto.split(' ')
  return (
    <section className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-36">
      <p ref={ref} className="font-display text-[clamp(1.6rem,3.8vw,3.1rem)] leading-[1.18] font-semibold tracking-[-0.03em]">
        {words.map((w, i) => (
          <LitWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={/hands-on|real/.test(w)}>
            {w}
          </LitWord>
        ))}
      </p>
    </section>
  )
}

function LitWord({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className={accent ? 'text-accent' : undefined}>
      {children}{' '}
    </motion.span>
  )
}

/** Accordion of photo panels: hover or focus one to open it. */
export function Audiences() {
  const [active, setActive] = useState(0)
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <h2 className="max-w-3xl text-display-lg">Built for wherever you’re starting from.</h2>
      </Reveal>
      <Reveal delay={0.08} className="mt-10">
        <ul className="flex flex-col gap-2 md:h-[32rem] md:flex-row">
          {audiences.map((a, i) => {
            const on = i === active
            return (
              <li
                key={a.slug}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                className={`tone-${a.tone} relative h-[22rem] overflow-hidden transition-[flex-grow] duration-700 ease-spring md:h-auto md:basis-0 ${on ? 'md:grow-[3]' : 'md:grow'}`}
              >
                <img
                  {...photo(a.slug)}
                  sizes="(min-width: 768px) 55vw, 100vw"
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover transition-[scale,filter] duration-1000 ease-out-expo ${on ? 'scale-100' : 'scale-105 md:grayscale-[0.55]'}`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-ink/5" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-surface-1 md:p-6">
                  <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.03em]">{a.label}</h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-spring ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] md:grid-rows-[0fr] md:opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-2 max-w-md text-surface-1/80">{a.line}</p>
                      <Link
                        to="/activities"
                        search={{ audience: a.slug }}
                        className="group mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold"
                      >
                        Explore activities
                        <ArrowRight size={14} weight="bold" className="transition-transform duration-500 ease-spring group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}

const formatOrder = ['workshops', 'meetups', 'online', 'bootcamps', 'team-training'] as const

/** Interactive format links — photo-led rows, not a card grid. */
export function Formats() {
  const items = formatOrder.map((s) => activities.find((a) => a.slug === s)!)
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <h2 className="max-w-3xl text-display-lg">Pick the format that fits you.</h2>
      </Reveal>
      <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {items.map((a, i) => (
          <Reveal key={a.slug} delay={i * 0.05} y={20}>
            <li>
              <Link
                to="/activities/$slug"
                params={{ slug: a.slug }}
                className={`tone-${a.tone} group grid items-center gap-5 py-6 md:grid-cols-[minmax(0,11rem)_1fr_auto] md:gap-8 md:py-7`}
              >
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-[4/3]">
                  <img
                    {...photo(a.slug)}
                    sizes="(min-width: 768px) 11rem, 100vw"
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-display text-[1.65rem] font-bold tracking-[-0.03em] md:text-[1.9rem]">{a.name}</h3>
                  <p className="mt-1.5 max-w-xl text-ink-muted">{a.tagline}</p>
                </div>
                <span
                  className="hidden size-11 place-items-center bg-ink text-surface-1 transition-transform duration-500 ease-spring group-hover:translate-x-1 md:grid"
                  style={{ background: 'var(--tone-a)' }}
                >
                  <ArrowRight size={18} weight="bold" />
                </span>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

const skillIcons = { chat: ChatCircleText, book: BookOpenText, pen: PenNib, table: Table, image: ImagesSquare, flow: FlowArrow, shield: ShieldCheck }
const skillTones: Tone[] = ['coral', 'magenta', 'violet', 'blue', 'orange', 'coral', 'magenta']

/** Horizontal skill strip driven by vertical scroll on desktop. */
export function Skills() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const distance = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(() => (reduce ? 0 : -scrollYProgress.get() * distance.get()))

  useEffect(() => {
    const el = track.current
    if (!el) return
    const wide = window.matchMedia('(min-width: 768px)')
    const measure = () => distance.set(wide.matches ? Math.max(0, el.scrollWidth - el.clientWidth) : 0)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    wide.addEventListener('change', measure)
    return () => {
      ro.disconnect()
      wide.removeEventListener('change', measure)
    }
  }, [distance])

  return (
    <section ref={section} className="relative md:motion-safe:h-[280vh]">
      <div className="flex flex-col justify-center overflow-hidden py-16 md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:h-[100dvh] md:motion-safe:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <p className="font-display text-xs font-semibold tracking-[0.16em] text-ink-faint uppercase">Practical skills</p>
          <h2 className="mt-3 max-w-3xl text-display-lg">What you’ll learn to do.</h2>
        </div>
        <motion.ul
          ref={track}
          style={{ x }}
          className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:snap-none md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:motion-safe:overflow-visible"
        >
          {skills.map((s, i) => {
            const Icon = skillIcons[s.icon]
            return (
              <li key={s.title} className={`tone-${skillTones[i]} group shrink-0 snap-start`}>
                <div className="relative flex h-[22rem] w-[min(78vw,20rem)] flex-col justify-end overflow-hidden md:h-[25rem] md:w-[22rem]">
                  <img
                    {...photo(`skill-${s.icon}`)}
                    sizes="(min-width: 768px) 22rem, 78vw"
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/10" />
                  <div className="relative p-6 text-surface-1">
                    <Icon size={26} weight="duotone" className="mb-4 text-sun" />
                    <h3 className="font-display text-[1.55rem] leading-tight font-bold tracking-[-0.03em]">{s.title}</h3>
                    <p className="mt-2 text-surface-1/75">{s.body}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </motion.ul>
        <div className="mx-auto mt-8 hidden w-full max-w-7xl px-8 md:motion-safe:block">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-accent" />
        </div>
      </div>
    </section>
  )
}

const stepIcons = [UserPlus, CalendarCheck, Laptop, Plant]

/** Sticky title beside a rail that fills as you read down the steps. */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  return (
    <section id="how" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
      <div className="self-start md:sticky md:top-28 md:col-span-5">
        <Reveal>
          <h2 className="text-display-lg">How it works</h2>
          <p className="mt-4 max-w-sm text-lg text-ink-muted">From curious to confident, at your own pace.</p>
        </Reveal>
      </div>
      <ol ref={ref} className="relative md:col-span-7">
        <span aria-hidden className="absolute top-3 bottom-3 left-[21px] w-px bg-ink/15" />
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute top-3 bottom-3 left-[21px] w-px origin-top bg-accent"
        />
        {steps.map((s, i) => (
          <Step key={s.title} i={i} title={s.title} body={s.body} progress={scrollYProgress} />
        ))}
      </ol>
    </section>
  )
}

function Step({ i, title, body, progress }: { i: number; title: string; body: string; progress: MotionValue<number> }) {
  const at = i / steps.length
  const lit = useTransform(progress, [at, at + 0.08], [0, 1])
  const Icon = stepIcons[i]
  return (
    <li className="relative pb-14 pl-16 last:pb-0">
      <span className="absolute top-0 left-0 grid size-11 place-items-center bg-surface-2 text-ink-muted">
        <Icon size={18} />
        <motion.span style={{ opacity: lit, scale: lit }} className="absolute inset-0 grid place-items-center bg-accent text-surface-1">
          <Icon size={18} weight="bold" />
        </motion.span>
      </span>
      <Reveal>
        <h3 className="pt-1.5 text-display-md">{title}</h3>
        <p className="mt-2.5 max-w-md text-lg text-ink-muted">{body}</p>
      </Reveal>
    </li>
  )
}

const galleryCells = ['col-span-2 md:col-span-4 md:row-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'col-span-2 md:col-span-2']

export function Gallery() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <h2 className="max-w-3xl text-display-lg">Inside our last bootcamp.</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-muted">
          {bootcamp.when}: group work on laptops, team pitches, and certificates to finish.
        </p>
      </Reveal>
      <ul className="mt-10 grid grid-cols-2 gap-2 md:auto-rows-[14rem] md:grid-cols-6">
        {bootcamp.photos.map((p, i) => (
          <motion.li
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.06, ease: easeOutExpo }}
            className={`relative aspect-[4/3] overflow-hidden md:aspect-auto ${galleryCells[i]}`}
          >
            <motion.img
              {...photo(p.name)}
              sizes={i === 0 ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
              alt={p.alt}
              loading="lazy"
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              whileHover={{ scale: 1.04, transition: { duration: 0.7, ease: easeOutExpo } }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: easeOutExpo }}
              className="size-full object-cover"
            />
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

/** Pricing: two interactive plans — panels only because they contain CTAs. */
export function Pricing() {
  const team = activities.find((a) => a.slug === 'team-training')!
  const { individual } = pricing
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <h2 className="max-w-3xl text-display-lg">Simple pricing.</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-muted">One monthly price for individuals. Teams get sessions built around their work.</p>
      </Reveal>
      <div className="mt-10 grid gap-3 md:grid-cols-2">
        <Reveal className="h-full">
          <Plan
            name="Individual"
            featured
            line={individual.line}
            includes={individual.includes}
            price={
              <>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-base font-semibold text-ink/65">{individual.currency}</span>
                  <span className="font-display text-5xl font-bold tracking-[-0.04em] tabular-nums md:text-6xl">{individual.amount}</span>
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">{individual.unit}</p>
              </>
            }
            cta={<Cta to="/join">Join the community</Cta>}
          />
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <Plan
            name="Teams"
            line={pricing.teams.line}
            includes={team.happens}
            price={
              <>
                <p className="font-display text-5xl font-bold tracking-[-0.04em] md:text-6xl">Let’s talk</p>
                <p className="mt-1.5 text-sm text-ink-muted">A quote shaped around your team.</p>
              </>
            }
            cta={
              <CtaAnchor variant="ghost" href={`mailto:${site.email}?subject=${encodeURIComponent(pricing.teams.emailSubject)}`}>
                Contact sales
              </CtaAnchor>
            }
          />
        </Reveal>
      </div>
    </section>
  )
}

function Plan({
  name,
  featured = false,
  line,
  price,
  includes,
  cta,
}: {
  name: string
  featured?: boolean
  line: string
  price: React.ReactNode
  includes: ReadonlyArray<string>
  cta: React.ReactNode
}) {
  return (
    <div
      className={`relative isolate flex h-full flex-col overflow-hidden p-7 md:p-9 ${
        featured ? 'bg-ink text-surface-1' : 'panel'
      }`}
    >
      {featured && <span className="studio-wash tone-coral opacity-80" />}
      <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{name}</h3>
      <p className={`mt-2 ${featured ? 'text-surface-1/75' : 'text-ink-muted'}`}>{line}</p>
      <div className="mt-7">{price}</div>
      <ul className="mt-7 space-y-3">
        {includes.map((item) => (
          <li key={item} className="flex gap-3">
            <CheckCircle size={20} weight="fill" className={`mt-0.5 shrink-0 ${featured ? 'text-sun' : 'text-accent'}`} />
            <span className={featured ? 'text-surface-1/90' : undefined}>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-9">{cta}</div>
    </div>
  )
}

export function Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-5 py-24 text-surface-1 md:px-8 md:py-32">
      <img
        {...photo('crowd')}
        sizes="100vw"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover opacity-40"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-display-xl">Start with one session.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-lg text-lg text-surface-1/75">
            Tell us who you are and what you want to learn. We’ll let you know when there’s a session that fits.
          </p>
          <div className="mt-9 flex justify-center">
            <Cta to="/join" variant="light">
              Join the community
            </Cta>
          </div>
          <p className="mt-7 text-sm text-surface-1/55">
            Prefer email?{' '}
            <a href={`mailto:${site.email}`} className="text-surface-1 underline decoration-surface-1/30 underline-offset-4 transition-colors hover:decoration-surface-1">
              {site.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
