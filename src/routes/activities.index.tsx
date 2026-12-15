import { ArrowRight, FunnelSimpleX } from '@phosphor-icons/react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Words, easeOutExpo } from '#/components/motion'
import { Upcoming } from '#/components/upcoming'
import { activities, audiences, photo, site } from '#/content'
import { activitiesSearch } from '#/lib/schemas'
import { seo } from '#/lib/seo'
import { getUpcoming } from '#/server/functions'

export const Route = createFileRoute('/activities/')({
  validateSearch: activitiesSearch,
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => ({
    items: activities.filter(
      (a) => (!deps.type || a.slug === deps.type) && (!deps.audience || (a.audiences as readonly string[]).includes(deps.audience)),
    ),
    events: getUpcoming({ data: { kind: deps.type } }),
  }),
  head: () =>
    seo({
      title: 'Activities',
      description: 'Workshops, meetups, bootcamps, online sessions and team training for anyone learning to use AI.',
      path: '/activities',
    }),
  component: ActivitiesPage,
})

function ActivitiesPage() {
  const { items, events } = Route.useLoaderData()
  const search = Route.useSearch()
  const typeName = activities.find((a) => a.slug === search.type)?.short

  return (
    <>
      <section className="relative pt-28 pb-12 md:pt-36">
        <span className="studio-wash tone-violet" />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="font-display text-sm font-semibold tracking-[0.14em] text-accent uppercase">{site.name}</p>
          <h1 className="mt-3 max-w-4xl text-display-xl">
            <Words text="Ways to learn" />
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted animate-[fade-up_1s_var(--ease-out-expo)_0.25s_both]">
            Workshops, meetups, bootcamps and more. Filter by format or by who it’s for.
          </p>

          <div className="mt-10 space-y-3.5 animate-[fade-up_1s_var(--ease-out-expo)_0.4s_both]">
            <ChipGroup
              label="Format"
              group="type"
              current={search.type}
              options={activities.map((a) => ({ value: a.slug, label: a.short }))}
              allLabel="All formats"
            />
            <ChipGroup
              label="For"
              group="audience"
              current={search.audience}
              options={audiences.map((a) => ({ value: a.slug, label: a.label }))}
              allLabel="Everyone"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        <p aria-live="polite" className="mb-5 text-sm text-ink-faint">
          {items.length} {items.length === 1 ? 'format' : 'formats'}
        </p>
        <motion.ul layout className="divide-y divide-ink/10 border-y border-ink/10">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((a, i) => (
              <motion.li
                key={a.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, delay: i * 0.04, ease: easeOutExpo }}
              >
                <Link
                  to="/activities/$slug"
                  params={{ slug: a.slug }}
                  className={`tone-${a.tone} group grid items-center gap-5 py-5 md:grid-cols-[minmax(0,12rem)_1fr_auto] md:gap-8`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden md:aspect-[4/3]">
                    <img
                      {...photo(a.slug)}
                      sizes="(min-width: 768px) 12rem, 100vw"
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">{a.name}</h2>
                    <p className="mt-1.5 text-ink-muted">{a.tagline}</p>
                  </div>
                  <span className="hidden size-11 place-items-center bg-ink text-surface-1 transition-colors duration-300 group-hover:bg-accent md:grid">
                    <ArrowRight size={18} weight="bold" />
                  </span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {items.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid place-items-center px-6 py-16 text-center panel"
          >
            <FunnelSimpleX size={28} className="text-ink-muted" />
            <h2 className="mt-4 text-display-md">No format matches both filters.</h2>
            <p className="mt-2 text-ink-muted">Try another combination, or see everything we run.</p>
            <Link
              to="/activities"
              resetScroll={false}
              viewTransition={false}
              className="mt-6 bg-ink px-5 py-2.5 font-display text-sm font-semibold text-surface-1 transition-transform active:scale-[0.98]"
            >
              Clear filters
            </Link>
          </motion.div>
        )}
      </section>

      <Upcoming events={events} title={typeName ? `Upcoming ${typeName.toLowerCase()}` : 'Upcoming sessions'} />
    </>
  )
}

function ChipGroup<K extends 'type' | 'audience'>({
  label,
  group,
  current,
  options,
  allLabel,
}: {
  label: string
  group: K
  current: string | undefined
  options: { value: string; label: string }[]
  allLabel: string
}) {
  const all = [{ value: undefined, label: allLabel }, ...options]
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="w-14 font-display text-xs font-semibold tracking-[0.08em] text-ink-faint uppercase">{label}</span>
      {all.map((o) => {
        const on = current === o.value
        return (
          <Link
            key={o.label}
            to="/activities"
            search={(prev) => ({ ...prev, [group]: o.value })}
            resetScroll={false}
            viewTransition={false}
            aria-current={on ? 'true' : undefined}
            className={`relative px-3.5 py-2 font-display text-sm font-semibold transition-colors duration-300 ${on ? 'text-surface-1' : 'text-ink-muted ring-1 ring-ink/12 hover:text-ink hover:ring-ink/25'}`}
          >
            {on && (
              <motion.span
                layoutId={`chip-${group}`}
                className="absolute inset-0 bg-ink"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{o.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
