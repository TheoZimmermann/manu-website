import Link from 'next/link'

import { clsx } from 'clsx/lite'
import type { ComponentProps } from 'react'

const sizes = {
  md: 'px-3 py-1',
  lg: 'px-4 py-2',
}

export function ButtonLink({
  size = 'md',
  color = 'primary',
  className,
  href,
  ...props
}: {
  href: string
  size?: keyof typeof sizes
  color?: 'primary' | 'secondary' | 'light'
} & Omit<ComponentProps<'a'>, 'href'>) {
  return (
    <Link
      href={href}
      className={clsx(
        'inline-flex shrink-0 items-center justify-center gap-1 rounded-full text-sm/7 font-medium',
        color === 'primary' && 'bg-primary-600 text-white hover:bg-primary-700',
        color === 'secondary' && 'bg-secondary-500 text-surface-950 hover:bg-secondary-400',
        color === 'light' && 'bg-white text-primary-700 hover:bg-primary-50',
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}

export function PlainButtonLink({
  size = 'md',
  color = 'primary',
  href,
  className,
  ...props
}: {
  href: string
  size?: keyof typeof sizes
  color?: 'primary' | 'light'
} & Omit<ComponentProps<'a'>, 'href'>) {
  return (
    <Link
      href={href}
      className={clsx(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-sm/7 font-medium',
        color === 'primary' && 'text-primary-700 hover:bg-primary-600/10',
        color === 'light' && 'text-white hover:bg-white/15',
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
