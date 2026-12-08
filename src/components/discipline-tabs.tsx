'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { disciplines } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function DisciplineTabs() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const active = disciplines[selected]
  const external = active.link.href.startsWith('http')

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step =
      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (selected + step + disciplines.length) % disciplines.length
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-5 md:p-6">
      <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>Three disciplines. One perspective.</span>
        <span aria-hidden>
          0{selected + 1} / 0{disciplines.length}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Explore my disciplines"
        onKeyDown={handleKeyDown}
        className="mt-5 flex flex-wrap gap-2"
      >
        {disciplines.map((discipline, index) => (
          <button
            key={discipline.id}
            ref={(node) => {
              tabs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`discipline-tab-${discipline.id}`}
            aria-selected={index === selected}
            aria-controls="discipline-panel"
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              index === selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:text-foreground',
            )}
          >
            {discipline.label}
          </button>
        ))}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        id="discipline-panel"
        aria-labelledby={`discipline-tab-${active.id}`}
        className="mt-6 animate-in duration-500 fade-in slide-in-from-bottom-2"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
          {active.eyebrow}
        </p>
        <h3 className="mt-3 text-2xl font-medium tracking-tight text-balance">
          {active.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {active.body}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {active.strengths.map((strength) => (
            <li
              key={strength}
              className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {strength}
            </li>
          ))}
        </ul>
        <a
          href={active.link.href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:text-primary hover:underline"
        >
          {active.link.label}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </div>
  )
}
