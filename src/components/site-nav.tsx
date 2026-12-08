'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { PillLink } from '@/components/pill-link'
import { navLinks } from '@/lib/portfolio-data'

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-border bg-background/60 py-2 pr-2 pl-5 backdrop-blur-xl">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-medium tracking-tight"
        >
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          Yogi Karena
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <PillLink href="#contact" className="hidden h-9 px-4 md:inline-flex">
            Let&apos;s talk
            <ArrowUpRight aria-hidden />
          </PillLink>
          <Button
            variant="ghost"
            size="icon-lg"
            className="rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 flex max-w-7xl flex-col rounded-3xl border border-border bg-background/95 p-3 backdrop-blur-xl md:hidden"
        >
          {[...navLinks, { label: "Let's talk", href: '#contact' }].map(
            (link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-lg font-medium tracking-tight transition-colors hover:bg-muted"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 text-muted-foreground"
                />
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  )
}
