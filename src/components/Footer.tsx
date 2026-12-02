import { Link } from 'react-router'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import foodriveLogo from '../assets/foodrive-logo.webp'
import { InstagramIcon, TikTokIcon } from './SocialIcons'
import { navLinks, site } from '../config/site'

const socialClass =
  'grid size-10 place-items-center rounded-full bg-brand-50 text-brand-800 transition hover:bg-brand-800 hover:text-white'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white text-gray-600">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed">{site.tagline}</p>
          <div className="mt-6 flex gap-3">
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialClass}>
              <InstagramIcon />
            </a>
            <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={socialClass}>
              <TikTokIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-900">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-brand-800">{l.label}</Link>
              </li>
            ))}
            <li>
              <a href={site.foodrive.web} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-800">
                Order on Foodrive
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-900">Visit us</h3>
          <address className="not-italic">
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="size-4 shrink-0 text-brand-600" />{site.address}</li>
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-brand-600" />{site.phone}</li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 text-brand-600" />{site.email}</li>
          </ul>
          </address>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-900">Opening hours</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex gap-3">
                <Clock className="size-4 shrink-0 text-brand-600" />
                <span><span className="font-semibold text-brand-900">{h.days}</span> · {h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a
            href={site.foodrive.web}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-foodrive-700"
          >
            Delivery powered by
            <img src={foodriveLogo} alt="" className="size-5" />
            <span className="font-bold text-foodrive-700">Foodrive</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
