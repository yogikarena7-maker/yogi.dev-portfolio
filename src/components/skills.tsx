import { ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { skillGroups, workflow } from '@/lib/portfolio-data'

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
    >
      <SectionLabel
        index="04"
        title="How I think & work"
        note="Depth meets perspective"
      />

      <Reveal className="mt-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-medium leading-[1.02] tracking-tighter text-balance sm:text-5xl lg:text-6xl">
          How I work.
          <br />
          <span className="text-primary">From idea to impact.</span>
        </h2>
        <p className="max-w-sm leading-relaxed text-pretty text-muted-foreground">
          The full stack behind the builds, grouped by where it sits in the
          system.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.key} delay={(index % 3) * 90}>
            <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>{group.eyebrow}</span>
                <span aria-hidden className="text-primary">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-medium tracking-tight">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {group.note}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}

        <Reveal delay={180}>
          <article className="flex h-full flex-col rounded-3xl bg-primary p-6 text-primary-foreground">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]">
              Native Android & architecture
            </p>
            <h3 className="mt-6 text-2xl font-medium tracking-tight">
              Follow the thinking.
            </h3>
            <ol className="mt-6 flex flex-1 flex-col gap-4">
              {workflow.map((step, index) => (
                <li key={step} className="flex gap-4 leading-snug">
                  <span className="font-mono text-sm">0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <a
              href="#terminal"
              className="mt-8 inline-flex items-center gap-1.5 self-start text-sm font-medium underline underline-offset-4"
            >
              Inspect the stack in the terminal
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
