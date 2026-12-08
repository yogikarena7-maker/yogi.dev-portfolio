'use client'

import { useEffect, useRef, useState } from 'react'

import { journey } from '@/lib/portfolio-data'

export function JourneyTimeline() {
  const track = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const element = track.current
    const items = list.current
    if (!element || !items) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const progress = Math.min(
        Math.max((window.innerHeight * 0.6 - rect.top) / rect.height, 0),
        1,
      )
      element.style.setProperty('--journey-progress', progress.toFixed(4))

      const reached = progress * rect.height
      let next = -1
      Array.from(items.children).forEach((item, index) => {
        if ((item as HTMLElement).offsetTop + 8 <= reached) next = index
      })
      setActive(next)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  const current = journey[Math.max(active, 0)]

  return (
    <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
      <div className="md:sticky md:top-28 md:col-span-5 md:self-start">
        <h2 className="text-4xl font-medium leading-[1.02] tracking-tighter text-balance sm:text-5xl lg:text-6xl">
          Started with logic.{' '}
          <span className="text-primary">Kept building deeper.</span>
        </h2>
        <p className="mt-6 max-w-sm leading-relaxed text-pretty text-muted-foreground">
          Scroll to travel the route, from board exams in Gujarat to shipping
          Android and AI builds.
        </p>

        <div
          aria-hidden
          className="mt-10 hidden items-end gap-4 border-t border-border pt-6 md:flex"
        >
          <span className="text-6xl font-medium leading-none tracking-tighter tabular-nums">
            0{Math.max(active, 0) + 1}
          </span>
          <span className="pb-1 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
            / 0{journey.length}
            <br />
            <span className="text-primary">{current.year}</span>
          </span>
        </div>
      </div>

      <div ref={track} className="relative md:col-span-7">
        <div
          aria-hidden
          className="absolute top-2 bottom-0 left-[7px] w-px bg-border"
        >
          <div className="size-full origin-top bg-primary [transform:scaleY(var(--journey-progress,0))]" />
          <span
            className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_24px_6px_var(--primary)]"
            style={{ top: 'calc(var(--journey-progress, 0) * 100%)' }}
          />
        </div>

        <ol ref={list} className="flex flex-col">
          {journey.map((step, index) => {
            const reached = index <= active
            return (
              <li
                key={step.year}
                data-reached={reached}
                aria-current={index === active ? 'step' : undefined}
                className="group relative pb-14 pl-12 last:pb-4"
              >
                <span
                  aria-hidden
                  className="absolute top-2 left-0 size-[15px] rounded-full border border-border bg-background transition-colors duration-500 group-data-[reached=true]:border-primary group-data-[reached=true]:bg-primary"
                />
                <div className="translate-y-3 opacity-40 transition duration-700 ease-out group-data-[reached=true]:translate-y-0 group-data-[reached=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none">
                  <p className="text-3xl font-medium tracking-tighter text-muted-foreground transition-colors duration-700 group-data-[reached=true]:text-primary md:text-4xl">
                    {step.year}
                  </p>
                  <h3 className="mt-3 text-xl font-medium tracking-tight text-balance md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {step.org}
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed text-pretty text-muted-foreground">
                    {step.body}
                  </p>
                  {step.badge && (
                    <p className="mt-4 inline-flex rounded-full border border-border px-3 py-1 font-mono text-[11px] text-foreground">
                      {step.badge}
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
