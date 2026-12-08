import type { ComponentProps } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function PillLink({
  href,
  variant = 'default',
  className,
  children,
  ...props
}: ComponentProps<'a'> & { variant?: 'default' | 'outline' }) {
  const external = href?.startsWith('http')

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        buttonVariants({ variant, size: 'lg' }),
        'h-11 gap-2 rounded-full px-5',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
