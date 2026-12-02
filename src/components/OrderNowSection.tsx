import { ArrowRight, Bike, Clock, ShieldCheck } from 'lucide-react'
import foodriveLogo from '../assets/foodrive-logo.webp'
import appleIcon from '../assets/apple.png'
import playIcon from '../assets/playstore.png'
import { LogoMark } from './Logo'
import { site } from '../config/site'

const perks = [
  { icon: Bike, title: 'Fast delivery', text: 'Hot meals from our kitchen to your door.' },
  { icon: Clock, title: 'Live tracking', text: 'Follow your order every step of the way.' },
  { icon: ShieldCheck, title: 'Secure checkout', text: 'Pay safely in the Foodrive app.' },
]

const storeBtn =
  'inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-2 pl-2 pr-5 text-sm font-semibold text-white transition hover:bg-white/20'

export function FoodriveTile({ className = 'size-12' }: { className?: string }) {
  return (
    <img
      src={foodriveLogo}
      alt=""
      className={`${className} shrink-0 object-contain drop-shadow-md`}
    />
  )
}

export default function OrderNowSection() {
  return (
    <section id="order" className="scroll-mt-18 mx-auto max-w-7xl bg-white px-4 py-20 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-foodrive-500 to-foodrive-700 px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
        <img
          src={foodriveLogo}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute -bottom-16 -right-16 size-80 opacity-10"
        />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <FoodriveTile />
              <div>
                <p className="text-xl font-extrabold leading-none">Foodrive</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Delivery partner
                </p>
              </div>
            </div>

            <h2 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl">
              Order Now via Foodrive
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              Craving Iya Femi&apos;s cooking? Get your favourite dishes delivered fresh with Foodrive.
              Order on the web or download the app.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.foodrive.web}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-foodrive-800 shadow-lg shadow-foodrive-900/20 transition hover:bg-foodrive-50"
              >
                Order on Foodrive <ArrowRight className="size-4" />
              </a>
              <a href={site.foodrive.appStore} target="_blank" rel="noopener noreferrer" className={storeBtn}>
                <span className="grid size-8 place-items-center rounded-full bg-white">
                  <img src={appleIcon} alt="" className="h-4 w-auto" />
                </span>
                App Store
              </a>
              <a href={site.foodrive.playStore} target="_blank" rel="noopener noreferrer" className={storeBtn}>
                <span className="grid size-8 place-items-center rounded-full bg-white">
                  <img src={playIcon} alt="" className="h-4 w-auto" />
                </span>
                Google Play
              </a>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
              <div className="flex items-center gap-2">
                <LogoMark className="size-12" />
                <span className="text-lg font-bold text-white/70">×</span>
                <FoodriveTile />
              </div>
              <div>
                <p className="font-bold">{site.name}</p>
                <p className="text-sm text-white/75">Now available on Foodrive</p>
              </div>
            </div>
            {perks.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-foodrive-700">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-white/75">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
