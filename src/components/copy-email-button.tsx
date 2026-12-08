'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="lg"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className="h-12 gap-3 rounded-full px-5 font-mono text-sm"
      >
        {copied ? 'Copied to clipboard' : email}
        {copied ? (
          <Check aria-hidden className="text-primary" />
        ) : (
          <Copy aria-hidden />
        )}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </>
  )
}
