import { Link } from 'react-router'
import logo from '../assets/iya-femi-logo.webp'
import { site } from '../config/site'

type Props = { light?: boolean; className?: string }

export function LogoMark({ className = 'size-10' }: { className?: string }) {
  return (
    <span
      className={`${className} shrink-0 overflow-hidden rounded-xl bg-brand-800 ring-1 ring-black/5`}
    >
      <img src={logo} alt="" className="size-full scale-150 object-cover" />
    </span>
  )
}

export default function Logo({ light = false, className = '' }: Props) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label={`${site.name} home`}>
      <LogoMark />
      <span
        className={`text-base font-extrabold leading-tight tracking-tight sm:text-lg ${
          light ? 'text-white' : 'text-brand-800'
        }`}
      >
        {site.name}
      </span>
    </Link>
  )
}
