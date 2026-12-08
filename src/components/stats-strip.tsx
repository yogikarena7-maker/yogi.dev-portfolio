import { ArrowUpRight } from 'lucide-react'

import { CountUp } from '@/components/count-up'
import { stats } from '@/lib/portfolio-data'

export function StatsStrip() {
  return (
    <section
      aria-label="Academic and project milestones"
      className="mx-auto w-full max-w-7xl px-5 md:px-10"
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-3 bg-background p-6">
            <p className="text-4xl font-medium tracking-tighter lg:text-5xl">
              <CountUp value={stat.value} decimals={stat.decimals} />
              <span className="ml-1 text-lg tracking-normal text-primary">
                {stat.suffix}
              </span>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
        <a
          href="#work"
          className="group flex flex-col justify-between gap-6 bg-primary p-6 text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <ArrowUpRight
            aria-hidden
            className="size-6 self-end transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="font-mono text-xs uppercase leading-relaxed tracking-[0.18em]">
            The work.
            <br />
            The real-world impact.
          </span>
        </a>
      </div>
    </section>
  )
}
