import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'outline' | 'light' | 'outlineLight'

const styles: Record<Variant, string> = {
  primary: 'bg-brand-800 text-white hover:bg-brand-700',
  outline: 'border border-brand-800/25 text-brand-800 hover:border-brand-800 hover:bg-brand-50',
  light: 'bg-white text-brand-800 hover:bg-brand-50',
  outlineLight: 'border border-white/30 text-white hover:border-white hover:bg-white/10',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400'

type Common = { variant?: Variant; className?: string; children: ReactNode }

export function ButtonLink({
  to,
  variant = 'primary',
  className = '',
  children,
}: Common & { to: string }) {
  return (
    <Link to={to} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  )
}

/**
 * Takes the customer to the Foodrive "Order Now" section (#order).
 * Scrolls smoothly when the section is on the current page; otherwise goes to the Home page's section.
 */
export function OrderNowButton({
  variant = 'primary',
  className = '',
  children,
  onClick,
}: Common & { onClick?: () => void }) {
  return (
    <Link
      to="/#order"
      className={`${base} ${styles[variant]} ${className}`}
      onClick={(e) => {
        const section = document.getElementById('order')
        if (section) {
          e.preventDefault()
          section.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        onClick?.()
      }}
    >
      {children}
    </Link>
  )
}

export function ExternalButton({
  href,
  variant = 'primary',
  className = '',
  children,
  ...rest
}: Common & ComponentProps<'a'>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
