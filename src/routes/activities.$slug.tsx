import { ArrowLeft, ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Cta, Reveal, Words, easeOutExpo } from '#/components/motion'
import { Upcoming } from '#/components/upcoming'
import { activities, audiences, photo, site } from '#/content'
import { seo } from '#/lib/seo'
import { getUpcoming } from '#/server/functions'

export const Route = createFileRoute('/activities/$slug')({
  loader: ({ params }) => {
    const activity = activities.find((a) => a.slug === params.slug)
    if (!activity) throw notFound()
    return { activity, events: getUpcoming({ data: { kind: activity.slug } }) }
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({ title: `AI ${loaderData.activity.short.toLowerCase()}`, description: loaderData.activity.summary, path: `/activities/${loaderData.activity.slug}` })
      : {},
  component: ActivityPage,
})

function ActivityPage() {
  const { activity: a, events } = Route.useLoaderData()
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const others = activities.filter((o) => o.slug !== a.slug)

  return (
    <>
      <section className={`tone-${a.tone} relative isolate min-h-[70dvh] overflow-hidden bg-ink pt-24 text-surface-1 md:min-h-[78dvh] md:pt-28`}>
        <div ref={frame} className="absolute inset-0 -z-20 overflow-hidden">
          <motion.img
            {...photo(a.slug)}
            sizes="100vw"
            alt=""
            style={{ y: imgY, scale: 1.12 }}
            className="size-full object-cover object-center"
          />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgb(18_26_22/0.9)_0%,rgb(18_26_22/0.55)_55%,rgb(18_26_22/0.3)_100%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-linear-to-b from-transparent to-canvas" />

        <div className="mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-end px-5 pb-14 md:px-8 md:pb-20">
          <Link to="/activities" className="group inline-flex w-fit items-center gap-2 text-sm text-surface-1/70 transition-colors hover:text-surface-1">
            <ArrowLeft size={14} className="transition-transform duration-500 ease-spring group-hover:-translate-x-1" />
            All activities
          </Link>
          <p className="mt-6 font-display text-sm font-semibold tracking-[0.14em] text-sun uppercase">{site.name}</p>
          <h1 className="mt-2 max-w-3xl text-display-xl">
            <Words text={a.name} />
          </h1>
          <p className="mt-4 max-w-xl text-lg text-surface-1/75 animate-[fade-up_1s_var(--ease-out-expo)_0.35s_both]">{a.tagline}</p>
          <div className="mt-8 animate-[fade-up_1s_var(--ease-out-expo)_0.45s_both]">
            <Cta to="/join" search={{ interest: a.slug }} variant="light">
              Join the community
            </Cta>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-12 md:px-8 md:py-20">
        <Reveal className="md:col-span-7">
          <h2 className="text-display-md">What happens</h2>
          <p className="mt-4 max-w-xl text-lg text-ink-muted">{a.summary}</p>
          <ul className="mt-8 space-y-4">
            {a.happens.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: i * 0.06, ease: easeOutExpo }}
                className="flex gap-3 text-lg"
              >
                <span className="mt-2 size-1.5 shrink-0 bg-accent" />
                {h}
              </motion.li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="md:col-span-5">
          <div className="h-full bg-ink p-7 text-surface-1 md:p-8">
            <h2 className="text-display-md">You’ll leave with</h2>
            <ul className="mt-5 space-y-3.5">
              {a.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-surface-1/90">
                  <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-sun" />
                  {o}
                </li>
              ))}
            </ul>
            <h3 className="mt-9 font-display text-xs font-semibold tracking-[0.12em] text-surface-1/45 uppercase">A good fit for</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {audiences
                .filter((au) => (a.audiences as readonly string[]).includes(au.slug))
                .map((au) => (
                  <Link
                    key={au.slug}
                    to="/activities"
                    search={{ audience: au.slug }}
                    className="bg-surface-1/10 px-3 py-1.5 font-display text-sm font-semibold transition-colors hover:bg-surface-1/20"
                  >
                    {au.name}
                  </Link>
                ))}
            </div>
          </div>
        </Reveal>
      </section>

      <Upcoming events={events} title={`Upcoming ${a.short.toLowerCase()}`} />

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <Reveal>
          <h2 className="text-display-md">Other ways to learn</h2>
        </Reveal>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {others.map((o, i) => (
            <motion.li
              key={o.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: easeOutExpo }}
            >
              <Link
                to="/activities/$slug"
                params={{ slug: o.slug }}
                className={`tone-${o.tone} group flex items-center justify-between gap-4 py-5`}
              >
                <span>
                  <span className="block font-display text-xl font-bold tracking-[-0.02em]">{o.short}</span>
                  <span className="mt-1 block text-sm text-ink-muted">{o.tagline}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 transition-transform duration-500 ease-spring group-hover:translate-x-1" style={{ color: 'var(--tone-a)' }} />
              </Link>
            </motion.li>
          ))}
        </ul>
      </section>
    </>
  )
}
