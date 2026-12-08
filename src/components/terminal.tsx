'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'

import { Button } from '@/components/ui/button'
import { journey, profile, projects, skillGroups } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

type Tone = 'command' | 'plain' | 'muted' | 'accent'
type Output = { tone: Tone; text: string; href?: string }
type Line = Output & { id: number }

const PROMPT = 'yogi@atelier:~$'
const LINE_DELAY = 55

const QUICK_COMMANDS = [
  'whoami',
  'cat skills.json',
  'ls projects/',
  'git log --oneline',
  'sudo hire-intern yogi',
  'brew coffee',
  'clear',
]

const INTRO: Output[] = [
  { tone: 'muted', text: 'Zenda shell v1.0 · simulated, no real execution.' },
  { tone: 'muted', text: 'Type `help` to list commands.' },
]

const HELP: [string, string][] = [
  ['whoami', 'who is behind this shell'],
  ['cat skills.json', 'print the full skills matrix'],
  ['ls projects/', 'list shipped projects'],
  ['open <project>', 'get the live link, e.g. open zenda'],
  ['git log --oneline', 'the journey so far, as commits'],
  ['contact', 'email, GitHub and LinkedIn'],
  ['sudo hire-intern yogi', 'start the offer sequence'],
  ['brew coffee', 'refuel'],
  ['clear', 'clear the screen'],
]

const COMMIT_HASHES = ['3f8b2d1', '9c1e5a8', 'b72d0f3', 'e4a91c7', 'a05f7e2']

const plain = (text: string): Output => ({ tone: 'plain', text })
const muted = (text: string): Output => ({ tone: 'muted', text })
const accent = (text: string, href?: string): Output => ({
  tone: 'accent',
  text,
  href,
})

function resolve(input: string): Output[] | 'clear' {
  const command = input.trim().replace(/\s+/g, ' ')
  const lower = command.toLowerCase()

  if (lower === 'clear') return 'clear'

  if (lower === 'help') {
    return [
      muted('Available commands'),
      ...HELP.map(([name, about]) => plain(`  ${name.padEnd(24)}${about}`)),
    ]
  }

  if (lower === 'whoami') {
    return [
      accent(profile.name),
      plain(profile.role),
      plain(`BCA candidate · ${profile.location}`),
      muted('Status: open to full-time software internships, immediate start'),
    ]
  }

  if (lower === 'cat skills.json') {
    const matrix = Object.fromEntries(
      skillGroups.map((group) => [group.key, group.skills]),
    )
    return JSON.stringify(matrix, null, 2).split('\n').map(plain)
  }

  if (lower === 'ls' || lower === 'ls projects' || lower === 'ls projects/') {
    return [
      muted(`total ${projects.length}`),
      ...projects.map((project) =>
        accent(`${project.slug.padEnd(16)}${project.displayUrl}`, project.url),
      ),
    ]
  }

  if (lower.startsWith('open ')) {
    const slug = lower.slice(5).replace(/\/$/, '')
    const project = projects.find((item) => item.slug === slug)
    if (!project) {
      return [
        plain(`open: no project named "${slug}"`),
        muted('Run `ls projects/` to see what is available.'),
      ]
    }
    return [
      plain(`${project.title} is live:`),
      accent(project.url, project.url),
    ]
  }

  if (lower === 'git log' || lower === 'git log --oneline') {
    return journey
      .map((step, index) => ({ step, hash: COMMIT_HASHES[index] }))
      .reverse()
      .map(({ step, hash }, index) =>
        plain(`${hash} ${index === 0 ? '(HEAD -> main) ' : ''}${step.commit}`),
      )
  }

  if (lower === 'contact') {
    return [
      accent(`email     ${profile.email}`, `mailto:${profile.email}`),
      accent(`github    ${profile.github}`, profile.github),
      accent(`linkedin  ${profile.linkedin}`, profile.linkedin),
    ]
  }

  if (lower === 'sudo hire-intern yogi') {
    return [
      muted('[sudo] password for recruiter: ********'),
      plain('Access granted. Initiating offer sequence...'),
      plain('Checking availability... immediate.'),
      accent(`Send the offer to ${profile.email}`, `mailto:${profile.email}`),
    ]
  }

  if (lower.startsWith('sudo')) {
    return [
      plain('Nice try. Only `sudo hire-intern yogi` is in the sudoers file.'),
    ]
  }

  if (lower === 'brew coffee') {
    return [
      muted('==> Pouring masala-chai--1.0.bottle'),
      plain('Fuel level: 100%. Ready to ship.'),
    ]
  }

  return [
    plain(`command not found: ${command}`),
    muted('Type `help` to list commands.'),
  ]
}

const toneClass: Record<Tone, string> = {
  command: 'text-foreground',
  plain: 'text-foreground/85',
  muted: 'text-muted-foreground',
  accent: 'text-primary',
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(() =>
    INTRO.map((line, id) => ({ ...line, id })),
  )
  const [value, setValue] = useState('')

  const shell = useRef<HTMLDivElement>(null)
  const output = useRef<HTMLDivElement>(null)
  const nextId = useRef(INTRO.length)
  const timers = useRef<number[]>([])
  const busy = useRef(false)
  const history = useRef<string[]>([])
  const historyIndex = useRef(0)

  const print = useCallback((line: Output) => {
    const id = nextId.current++
    setLines((previous) => [...previous, { ...line, id }])
  }, [])

  const run = useCallback(
    (raw: string) => {
      const command = raw.trim()
      if (!command || busy.current) return

      history.current.push(command)
      historyIndex.current = history.current.length

      const result = resolve(command)
      if (result === 'clear') {
        setLines([])
        return
      }

      print({ tone: 'command', text: command })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        result.forEach(print)
        return
      }

      busy.current = true
      result.forEach((line, index) => {
        const timer = window.setTimeout(
          () => {
            print(line)
            if (index === result.length - 1) busy.current = false
          },
          LINE_DELAY * (index + 1),
        )
        timers.current.push(timer)
      })
    },
    [print],
  )

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])

  useEffect(() => {
    const element = shell.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        run('whoami')
      },
      { threshold: 0.4 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [run])

  useEffect(() => {
    const element = output.current
    if (element) element.scrollTop = element.scrollHeight
  }, [lines])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    run(value)
    setValue('')
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) {
      if (event.key === 'Enter') event.preventDefault()
      return
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return

    event.preventDefault()
    const step = event.key === 'ArrowUp' ? -1 : 1
    const next = Math.min(
      Math.max(historyIndex.current + step, 0),
      history.current.length,
    )
    historyIndex.current = next
    setValue(history.current[next] ?? '')
  }

  return (
    <div
      ref={shell}
      role="region"
      aria-label="Interactive terminal simulator"
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-primary/10"
    >
      <div className="flex items-center gap-4 border-b border-border px-5 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-3 rounded-full bg-primary" />
          <span className="size-3 rounded-full bg-foreground/25" />
          <span className="size-3 rounded-full bg-foreground/25" />
        </span>
        <span className="flex-1 truncate font-mono text-xs text-muted-foreground">
          yogi@atelier:~
        </span>
        <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Simulated
        </span>
      </div>

      <div
        aria-label="Quick command shortcuts"
        className="flex flex-wrap gap-2 border-b border-border px-5 py-3"
      >
        {QUICK_COMMANDS.map((command) => (
          <Button
            key={command}
            variant="outline"
            size="sm"
            className="rounded-full font-mono text-xs"
            onClick={() => run(command)}
          >
            {command}
          </Button>
        ))}
      </div>

      <div
        ref={output}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
        className="h-80 overflow-y-auto px-5 py-4 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={cn('break-words whitespace-pre-wrap', toneClass[line.tone])}
          >
            {line.tone === 'command' && (
              <span className="text-primary">{PROMPT} </span>
            )}
            {line.href ? (
              <a
                href={line.href}
                {...(line.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                {line.text}
              </a>
            ) : (
              line.text
            )}
          </div>
        ))}
        <span
          aria-hidden
          className="caret mt-1 inline-block h-4 w-2 bg-primary align-middle"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 border-t border-border px-5 py-3 font-mono text-[13px]"
      >
        <label htmlFor="terminal-input" className="shrink-0 text-primary">
          <span className="sr-only">Enter a terminal command. Prompt: </span>
          <span aria-hidden className="hidden sm:inline">
            {PROMPT}
          </span>
          <span aria-hidden className="sm:hidden">
            $
          </span>
        </label>
        <input
          id="terminal-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type a command…"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent py-1 text-foreground outline-none placeholder:text-muted-foreground/60"
        />
        <Button type="submit" size="sm" className="rounded-full px-3 font-mono text-xs">
          Run
        </Button>
      </form>
    </div>
  )
}
