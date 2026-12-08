'use client'

import dynamic from 'next/dynamic'

const HeroScene = dynamic(
  () => import('./hero-scene').then((module) => module.HeroScene),
  { ssr: false },
)

export function HeroCanvas() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="hero-glow absolute inset-0" />
      <HeroScene />
    </div>
  )
}
