import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'

import { BrowserFrame } from '@/components/browser-frame'
import { PillLink } from '@/components/pill-link'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { profile, projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}

function FeaturedProject({
  project,
  reversed,
}: {
  project: Project
  reversed: boolean
}) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <Reveal className={cn('md:col-span-7', reversed && 'md:order-2')}>
        <BrowserFrame
          project={project}
          sizes="(min-width: 768px) 58vw, 100vw"
        />
      </Reveal>

      <Reveal delay={120} className="md:col-span-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-primary">{project.number}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            {project.eyebrow}
          </span>
        </div>
        <h3 className="mt-4 text-3xl font-medium tracking-tight text-balance lg:text-4xl">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-lg text-muted-foreground">{project.subtitle}</p>
        )}
        <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5">
          <Tags tags={project.tags} />
        </div>

        {project.deepDive && (
          <details className="group mt-5 rounded-2xl border border-border bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {project.deepDive.summary}
              <Plus
                aria-hidden
                className="size-4 shrink-0 text-primary transition-transform group-open:rotate-45"
              />
            </summary>
            <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">
              {project.deepDive.body}
            </p>
          </details>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <PillLink href={project.url}>
            Live site
            <ArrowUpRight aria-hidden />
          </PillLink>
          {project.repo && (
            <PillLink href={project.repo} variant="outline">
              GitHub repository
              <ArrowUpRight aria-hidden />
            </PillLink>
          )}
        </div>
      </Reveal>
    </article>
  )
}

function CompactProject({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="flex h-full flex-col gap-5">
        <BrowserFrame
          project={project}
          sizes="(min-width: 768px) 30vw, 100vw"
        />
        <div className="flex flex-1 flex-col">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-primary">
              {project.number}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {project.eyebrow}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-medium tracking-tight">
            {project.title}
          </h3>
          <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">
            {project.description}
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium underline-offset-4 hover:text-primary hover:underline"
          >
            Launch demo
            <span className="sr-only">of {project.title}</span>
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export function Work() {
  const featured = projects.filter((project) => project.featured)
  const compact = projects.filter((project) => !project.featured)

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
    >
      <SectionLabel
        index="02"
        title="Selected work"
        note="Built. Verified. Shipped as code."
      />

      <Reveal className="mt-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-medium leading-[1.02] tracking-tighter text-balance sm:text-5xl lg:text-6xl">
          Ideas are a start.
          <br />
          <span className="text-primary">This is the work.</span>
        </h2>
        <p className="max-w-sm leading-relaxed text-pretty text-muted-foreground">
          From native Android architecture with Gemini AI to zero-dependency
          relational event portals. Real projects, live and linked.
        </p>
      </Reveal>

      <div className="mt-16 flex flex-col gap-20 md:gap-28">
        {featured.map((project, index) => (
          <FeaturedProject
            key={project.slug}
            project={project}
            reversed={index % 2 === 1}
          />
        ))}
      </div>

      <div className="mt-20 md:mt-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          More ways I build
        </p>
        <div className="mt-8 grid gap-12 md:grid-cols-3 md:gap-8">
          {compact.map((project, index) => (
            <CompactProject
              key={project.slug}
              project={project}
              delay={index * 100}
            />
          ))}
        </div>
      </div>

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-16 flex items-center justify-between gap-4 border-y border-border py-6 text-xl font-medium tracking-tight transition-colors hover:text-primary md:text-2xl"
      >
        Explore all repositories on GitHub
        <ArrowRight
          aria-hidden
          className="size-6 transition-transform group-hover:translate-x-1"
        />
      </a>
    </section>
  )
}
