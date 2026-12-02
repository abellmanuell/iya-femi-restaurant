import { Award, ChefHat, HeartHandshake, Leaf, Users, UtensilsCrossed } from 'lucide-react'
import logo from '../assets/iya-femi-logo.webp'
import OrderNowSection from '../components/OrderNowSection'
import SectionHeading from '../components/SectionHeading'
import { site } from '../config/site'

const values = [
  { icon: Leaf, title: 'Fresh ingredients', text: 'We buy fresh produce, meat and fish from trusted local markets every day.' },
  { icon: ChefHat, title: 'Time-honoured recipes', text: 'Every pot follows recipes passed down through generations.' },
  { icon: HeartHandshake, title: 'Warm hospitality', text: 'Every customer is family. Come hungry and leave happy.' },
]

const stats = [
  { icon: UtensilsCrossed, value: '20+', label: 'Dishes on the menu' },
  { icon: Users, value: '1,000s', label: 'Happy customers' },
  { icon: Award, value: '100%', label: 'Home-style cooking' },
]

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">About us</p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] text-brand-900 sm:text-6xl">
            The story behind {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-600">
            A kitchen built on family, flavour and the simple joy of sharing a good meal.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-10">
        <div className="relative mx-auto w-full max-w-md">
          <img
            src={logo}
            alt={`${site.name} logo`}
            width={800}
            height={800}
            loading="lazy"
            className="relative aspect-square w-full rounded-[2.5rem] bg-brand-800 object-cover "
          />
        </div>
        <div>
          <SectionHeading eyebrow="Our story" title="From Mama's kitchen to your table" />
          <div className="mt-6 space-y-4 text-lg text-gray-600">
            <p>
              {site.name} started with one simple idea: everyone deserves food that tastes like home.
              Iya Femi brought her family recipes, the same ones she cooked for her children, to a
              small kitchen and opened its doors to the community.
            </p>
            <p>
              Today we still cook the same way. Soups simmer slowly, stews are made from scratch and
              every plate is served generously. From smoky jollof to amala with ewedu, each dish
              carries the warmth of a Nigerian home.
            </p>
            <p>
              With Foodrive, our food now reaches you wherever you are, still hot and still made with love.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 rounded-3xl border border-gray-200 bg-white p-8 sm:grid-cols-3 sm:p-10">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon className="size-6" />
              </span>
              <div>
                <p className="text-3xl font-extrabold text-brand-900">{value}</p>
                <p className="text-sm text-gray-600">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <SectionHeading eyebrow="What we stand for" title="The Iya Femi way" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-gray-200 bg-white p-8 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-800">
                <Icon className="size-7" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-900">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <OrderNowSection />
    </>
  )
}
