import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { Terminal } from '@/components/terminal'

const hints = [
  ['↑ ↓', 'Step through command history'],
  ['help', 'List everything the shell understands'],
  ['open zenda', 'Jump straight to a live project'],
]

export function TerminalSection() {
  return (
    <section
      id="terminal"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
    >
      <SectionLabel
        index="05"
        title="Interactive shell"
        note="Simulated · No real execution"
      />

      <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-4">
          <h2 className="text-4xl font-medium leading-[1.02] tracking-tighter text-balance sm:text-5xl">
            Inspect the stack.{' '}
            <span className="text-primary">Ask anything.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-pretty text-muted-foreground">
            A simulated shell. Type commands or tap a quick pill to explore my
            stack, projects, and availability.
          </p>
          <dl className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
            {hints.map(([key, description]) => (
              <div key={key} className="flex items-baseline gap-4">
                <dt className="w-24 shrink-0 font-mono text-xs text-primary">
                  {key}
                </dt>
                <dd className="text-sm text-muted-foreground">{description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="md:col-span-8">
          <Terminal />
        </Reveal>
      </div>
    </section>
  )
}
