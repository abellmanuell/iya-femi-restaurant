import {
  ArrowRight,
  Bean,
  Bike,
  Clock,
  ChefHat,
  CookingPot,
  Drumstick,
  Flame,
  HeartHandshake,
  Leaf,
  Quote,
  Soup,
  Star,
  UtensilsCrossed,
  Wheat,
} from 'lucide-react'
import storefront from '../assets/iya-femi-restaurant.webp'
import { ButtonLink, ExternalButton, OrderNowButton } from '../components/Button'
import OrderNowSection from '../components/OrderNowSection'
import SectionHeading from '../components/SectionHeading'
import { site } from '../config/site'

const quickFacts = [
  { icon: Bike, text: 'Fast delivery via Foodrive' },
  { icon: Clock, text: 'Open Monday to Saturday' },
  { icon: ChefHat, text: 'Cooked fresh every morning' },
]

const highlights = [
  { icon: UtensilsCrossed, title: 'Authentic recipes', text: 'Traditional Nigerian dishes made the way Mama makes them at home.' },
  { icon: Flame, title: 'Cooked fresh daily', text: 'Soups, stews and swallows prepared fresh every morning.' },
  { icon: HeartHandshake, title: 'Made with love', text: 'Generous portions and warm service on every plate.' },
]

const dishes = [
  { icon: Flame, name: 'Party Jollof Rice', text: 'Smoky, rich and perfectly spiced, served with fried plantain.' },
  { icon: Soup, name: 'Amala & Ewedu', text: 'Soft amala with ewedu, gbegiri and assorted meat stew.' },
  { icon: CookingPot, name: 'Pounded Yam & Egusi', text: 'Smooth pounded yam with a hearty egusi soup.' },
  { icon: Drumstick, name: 'Fried Rice & Chicken', text: 'Colourful fried rice with crispy, well-seasoned chicken.' },
  { icon: Wheat, name: 'Ofada Rice & Ayamase', text: 'Local ofada rice with spicy green pepper ayamase sauce.' },
  { icon: Bean, name: 'Moi Moi', text: 'Steamed bean pudding, soft and full of flavour.' },
]

const testimonials = [
  { name: 'Tolu A.', text: 'Tastes exactly like home. The amala and ewedu is the best I have had in a long time.' },
  { name: 'Chinedu O.', text: 'I order through Foodrive almost every week. The food always arrives hot and the portions are generous.' },
  { name: 'Aisha B.', text: 'That jollof rice is something else! Friendly service and great value for money.' },
]

export default function Home() {
  return (
    <>
      {/* Landing hero — entirely brand color */}
      <section className="flex min-h-[calc(100svh-4.5rem)] flex-col bg-brand-800 text-white">
        <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-white/80">
              <Leaf className="size-3.5" /> Authentic Nigerian kitchen
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Taste the love in every bite.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              Welcome to {site.name}, where home-style Nigerian meals are cooked fresh every day.
              Eat with us, or get it delivered with Foodrive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <OrderNowButton variant="light">
                Order Now via Foodrive <ArrowRight className="size-4" />
              </OrderNowButton>
              <ButtonLink to="/about" variant="outlineLight">
                Our Story
              </ButtonLink>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
              <div className="flex text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              Loved by food lovers across the city
            </div>
          </div>

          <div className="group relative mx-auto aspect-square w-full max-w-md motion-safe:animate-hero-in lg:max-w-lg">
            {/* Ripple waves radiating out from the photo */}
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-white/25 motion-safe:animate-hero-ripple" />
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-white/25 motion-safe:animate-hero-ripple motion-safe:[animation-delay:2s]" />

            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-white/10" />
            {/* Slowly rotating dashed ring */}
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-dashed border-white/25 motion-safe:animate-hero-spin" />

            <div className="absolute inset-[12%] motion-safe:animate-hero-float">
              <div className="size-full overflow-hidden rounded-full shadow-2xl shadow-black/30 ring-4 ring-white/10 transition duration-500 group-hover:ring-white/25">
                <img
                  src={storefront}
                  alt={`${site.name} storefront, home-style Nigerian restaurant in Niger State`}
                  fetchPriority="high"
                  width={1400}
                  height={1050}
                  className="size-full object-cover object-[50%_40%] transition duration-700 ease-out group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 text-sm text-white/80 sm:grid-cols-3 sm:px-6 lg:px-10">
            {quickFacts.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <Icon className="size-5 shrink-0 text-white" /> {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-7xl bg-white px-4 py-20 sm:px-6 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-gray-200 bg-white p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-900">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dishes */}
      <section className="mx-auto max-w-7xl bg-white px-4 py-16 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Our menu"
          title="Signature dishes"
          description="A taste of what is cooking at Iya Femi. Find the full menu on Foodrive."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map(({ icon: Icon, name, text }) => (
            <article
              key={name}
              className="group rounded-3xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-800/30 hover:shadow-lg hover:shadow-brand-900/5"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-800 transition group-hover:bg-brand-800 group-hover:text-white">
                  <Icon className="size-7" />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-brand-900">{name}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ExternalButton href={site.foodrive.web} variant="outline">
            See full menu on Foodrive <ArrowRight className="size-4" />
          </ExternalButton>
        </div>
      </section>

      <OrderNowSection />

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl bg-white px-4 py-16 sm:px-6 lg:px-10">
        <SectionHeading eyebrow="Reviews" title="What our customers say" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl border border-gray-200 bg-white p-8">
              <Quote className="size-8 text-brand-500" />
              <blockquote className="mt-4 text-gray-700">{t.text}</blockquote>
              <figcaption className="mt-6 font-semibold text-brand-900">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-gray-200 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-xl font-bold text-brand-900 sm:text-3xl">Hungry already?</h2>
            <p className="mt-1 text-gray-600">Get in touch for catering, events and bulk orders.</p>
          </div>
          <ButtonLink to="/contact" variant="primary">
            Contact us <ArrowRight className="size-4" />
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
