import type { CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { HeroCanvas } from '@/components/hero-canvas'
import { PillLink } from '@/components/pill-link'

const delay = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="hero-grid absolute inset-0" />
      <HeroCanvas />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-24 pb-6 md:px-10 md:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Native Android · AI Systems · Full-Stack
          </span>
          <span>Rajkot, India · Immediate availability</span>
        </div>

        <div className="mt-auto flex flex-col gap-6 pt-56 md:pt-24">
          <p
            className="rise font-mono text-xs uppercase tracking-[0.25em] text-primary"
            style={delay(100)}
          >
            Clean architecture. Secure code. Shipped builds.
          </p>

          <h1
            className="rise text-[21vw] font-medium leading-[0.82] tracking-tighter sm:text-[13vw] xl:text-[11rem]"
            style={delay(200)}
          >
            <span className="block sm:inline">Yogi</span>{' '}
            <span className="block sm:inline">
              Karena<span className="text-primary">.</span>
            </span>
          </h1>

          <div
            className="rise flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            style={delay(350)}
          >
            <p className="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
              I build native Android apps, secure Gemini AI systems, and robust
              relational web architectures.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <PillLink href="#work">
                Explore my work
                <ArrowDown aria-hidden />
              </PillLink>
              <PillLink href="#contact" variant="outline">
                Start a conversation
                <ArrowUpRight aria-hidden />
              </PillLink>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <a
            href="#about"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Scroll to discover
            <ArrowDown aria-hidden className="size-3" />
          </a>
          <span>BCA candidate · Semester 5 completed</span>
        </div>
      </div>
    </section>
  )
}
