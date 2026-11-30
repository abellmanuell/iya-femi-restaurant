import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { ExternalButton } from './Button'
import { navLinks, site } from '../config/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const dark = useLocation().pathname === '/'

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      dark
        ? isActive
          ? 'bg-white text-brand-800'
          : 'text-white/75 hover:bg-white/10 hover:text-white'
        : isActive
          ? 'bg-brand-800 text-white'
          : 'text-brand-900/70 hover:bg-brand-50 hover:text-brand-900'
    }`

  return (
    <header
      className={`sticky top-0 z-50 ${
        dark ? 'bg-brand-800' : 'border-b border-gray-200 bg-white/90 backdrop-blur-xl'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-10">
        <Logo light={dark} />

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <ExternalButton
            href={site.foodrive.web}
            variant={dark ? 'light' : 'primary'}
            className="px-5 py-2.5"
          >
            Order Now <ArrowRight className="size-4" />
          </ExternalButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`ml-auto grid size-10 place-items-center rounded-full md:hidden ${
            dark ? 'text-white hover:bg-white/10' : 'text-brand-900 hover:bg-brand-50'
          }`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div
          className={`px-4 pb-6 pt-3 md:hidden ${
            dark ? 'border-t border-white/10 bg-brand-800' : 'border-t border-gray-200 bg-white'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <ExternalButton
            href={site.foodrive.web}
            variant={dark ? 'light' : 'primary'}
            className="mt-4 w-full"
          >
            Order Now via Foodrive <ArrowRight className="size-4" />
          </ExternalButton>
        </div>
      )}
    </header>
  )
}
