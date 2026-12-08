import { ArrowUp, ArrowUpRight } from 'lucide-react'

import { CopyEmailButton } from '@/components/copy-email-button'
import { PillLink } from '@/components/pill-link'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { profile } from '@/lib/portfolio-data'

const socials = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Email', href: `mailto:${profile.email}` },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 pt-24 md:px-10 md:pt-32"
    >
      <SectionLabel
        index="06"
        title="The next chapter"
        note="Let's make it matter"
      />

      <Reveal className="mt-14">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          Immediate · Open to full-time software internships
        </p>

        <h2 className="mt-8 text-[13vw] font-medium leading-[0.9] tracking-tighter text-balance md:text-[9vw] xl:text-[8rem]">
          Something great starts with{' '}
          <span className="text-primary">a hello.</span>
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <CopyEmailButton email={profile.email} />
          <PillLink href={`mailto:${profile.email}`} className="h-12 px-6">
            Send email
            <ArrowUpRight aria-hidden />
          </PillLink>
        </div>

        <p className="mt-8 max-w-xl leading-relaxed text-pretty text-muted-foreground">
          Android engineering, AI integration, full-stack software development.
          If you are looking for an ambitious intern who ships clean, verified
          code, I would love to connect.
        </p>
      </Reveal>

      <footer className="mt-24 border-t border-border py-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <a href="#top" className="text-2xl font-medium tracking-tight">
            Yogi Karena<span className="text-primary">.</span>
          </a>

          <ul className="flex flex-wrap items-center gap-6">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(social.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.label}
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>© 2026 Yogi Karena</span>
          <span>Built with intent. Architectural precision.</span>
          <span>Rajkot, Gujarat, India → The world</span>
        </div>
      </footer>
    </section>
  )
}
