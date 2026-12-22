import { clsx } from 'clsx/lite'
import type { ComponentProps } from 'react'

export function HeartIcon({ className, ...props }: ComponentProps<'svg'>) {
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
      <path
        d="M6.5 11.5C6.5 11.5 1 8.2 1 4.7C1 3 2.3 1.5 4.1 1.5C5.1 1.5 6 2 6.5 2.8C7 2 7.9 1.5 8.9 1.5C10.7 1.5 12 3 12 4.7C12 8.2 6.5 11.5 6.5 11.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
