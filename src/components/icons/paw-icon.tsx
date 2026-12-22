import { clsx } from 'clsx/lite'
import type { ComponentProps } from 'react'

export function PawIcon({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      width={13}
      height={13}
      viewBox="0 0 13 13"
      fill="none"
      strokeWidth={1}
      role="image"
      className={clsx('inline-block', className)}
      {...props}
    >
      <ellipse cx="6.5" cy="9.3" rx="3.1" ry="2.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="2.7" cy="5.6" r="1.1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5.2" cy="3.2" r="1.1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.8" cy="3.2" r="1.1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10.3" cy="5.6" r="1.1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
