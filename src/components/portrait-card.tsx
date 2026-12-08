import Image from 'next/image'

import { Tilt } from '@/components/tilt'

export function PortraitCard() {
  return (
    <Tilt max={12} className="mx-auto w-full max-w-sm">
      <div className="tilt-inner relative">
        <div
          aria-hidden
          className="absolute -inset-4 rounded-[2.5rem] bg-primary/25 blur-3xl [transform:translateZ(-60px)]"
        />

        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card">
          <Image
            src="/images/portrait.webp"
            alt="3D illustrated portrait of Yogi Karena with round glasses and an olive shirt"
            fill
            sizes="(min-width: 768px) 384px, 90vw"
            className="object-cover object-top"
          />
          <div aria-hidden className="tilt-glare absolute inset-0" />
        </div>

        <span className="absolute top-8 -left-3 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] [transform:translateZ(70px)]">
          Kotlin · Compose
        </span>
        <span className="absolute -right-3 bottom-28 rounded-full bg-primary px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground [transform:translateZ(90px)]">
          Gemini AI
        </span>

        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background/90 px-4 py-3 [transform:translateZ(45px)]">
          <div>
            <p className="font-medium tracking-tight">Yogi Karena</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Rajkot, India
            </p>
          </div>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            Available
          </span>
        </div>
      </div>
    </Tilt>
  )
}
