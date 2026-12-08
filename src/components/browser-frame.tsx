import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

import { Tilt } from '@/components/tilt'
import type { Project } from '@/lib/portfolio-data'

export function BrowserFrame({
  project,
  sizes,
}: {
  project: Project
  sizes: string
}) {
  return (
    <Tilt max={5}>
      <div className="tilt-inner">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the live ${project.title} site`}
          className="group/frame block overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60"
        >
          <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
            <span aria-hidden className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-foreground/15" />
              <span className="size-2.5 rounded-full bg-foreground/15" />
              <span className="size-2.5 rounded-full bg-foreground/15" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-full bg-background/70 px-3 py-1 text-center font-mono text-[11px] text-muted-foreground">
              {project.displayUrl}
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground transition group-hover/frame:translate-x-0.5 group-hover/frame:-translate-y-0.5 group-hover/frame:text-primary"
            />
          </div>

          <div className="relative aspect-[1024/486] overflow-hidden">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-700 group-hover/frame:scale-[1.04]"
            />
            <div
              aria-hidden
              className="tilt-glare absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100"
            />
          </div>
        </a>
      </div>
    </Tilt>
  )
}
