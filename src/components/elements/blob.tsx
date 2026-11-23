import { clsx } from 'clsx/lite'
import type { ComponentProps } from 'react'

/**
 * The brand blob — the organic shape behind the logo lettering.
 * Decorative by default: size, rotate and color (via `text-*`) through `className`.
 */
export function Blob({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 232 204"
      aria-hidden="true"
      className={clsx('pointer-events-none shrink-0', className)}
      {...props}
    >
      <path
        fill="currentColor"
        d="M50.7363 15.6518C-26.0417 49.1778 -10.4837 143.427 62.5693 184.441C139.016 227.361 193.552 195.674 224.542 113.663C262.69 12.7048 141.488 -23.9762 50.7363 15.6518Z"
      />
    </svg>
  )
}
