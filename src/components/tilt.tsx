'use client'

import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function Tilt({
  children,
  className,
  max = 8,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return
    const element = ref.current
    if (!element) return

    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty('--tilt-x', `${(0.5 - y) * max}deg`)
      element.style.setProperty('--tilt-y', `${(x - 0.5) * max}deg`)
      element.style.setProperty('--glare-x', `${x * 100}%`)
      element.style.setProperty('--glare-y', `${y * 100}%`)
    })
  }

  function handleLeave() {
    const element = ref.current
    if (!element) return
    cancelAnimationFrame(frame.current)
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn('tilt', className)}
    >
      {children}
    </div>
  )
}
