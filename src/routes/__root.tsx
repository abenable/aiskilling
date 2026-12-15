import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'
import { Footer } from '#/components/footer'
import { Cta } from '#/components/motion'
import { Nav } from '#/components/nav'
import { seo } from '#/lib/seo'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => {
    const base = seo({})
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#e8ede6' },
        ...base.meta,
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/logo.png' },
      ],
    }
  },
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[70] -translate-y-20 bg-ink px-4 py-2 font-display text-sm font-semibold text-surface-1 focus:translate-y-0"
        >
          Skip to content
        </a>
        {/* "user": transforms switch off under prefers-reduced-motion, opacity fades stay. */}
        <MotionConfig reducedMotion="user">
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
        <div className="grain" aria-hidden />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <section className="relative mx-auto mt-28 mb-20 grid min-h-[60dvh] max-w-3xl place-items-center px-6 py-24 text-center">
      <span className="studio-wash tone-violet" />
      <div>
        <p className="font-display text-[clamp(5rem,18vw,12rem)] leading-none font-bold tracking-[-0.06em] text-accent/25">404</p>
        <h1 className="mt-2 text-display-md">This page wandered off.</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-muted">The link may be old, or the page moved. Everything else is one click away.</p>
        <div className="mt-8 flex justify-center">
          <Cta to="/">Back to home</Cta>
        </div>
        <Link to="/activities" className="mt-5 inline-block text-sm text-ink-muted underline-offset-4 hover:underline">
          Explore activities
        </Link>
      </div>
    </section>
  )
}
