import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import OrderNowSection from '../components/OrderNowSection'
import { InstagramIcon, TikTokIcon } from '../components/SocialIcons'
import { site } from '../config/site'

const cards = [
  { icon: Phone, title: 'Call us', value: site.phone, href: `tel:${site.phone.replace(/\s+/g, '')}` },
  { icon: Mail, title: 'Email us', value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, title: 'Visit us', value: site.address },
  { icon: Clock, title: 'Opening hours', value: site.hours.map((h) => `${h.days}: ${h.time}`).join(' · ') },
]

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-ink outline-none transition placeholder:text-ink/40 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/15'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-10 lg:pt-24">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Contact us</p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] text-brand-900 sm:text-6xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-600">
            Questions, catering, events or feedback: reach out and we&apos;ll get back to you soon.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, value, href }) => {
            const content = (
              <>
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-800">
                  <Icon className="size-5" />
                </span>
                <p className="mt-4 text-lg font-bold text-brand-900">{title}</p>
                <p className="mt-1 break-words text-sm text-gray-600">{value}</p>
              </>
            )
            const cls = 'block rounded-3xl border border-gray-200 bg-white p-6'
            return href ? (
              <a key={title} href={href} className={`${cls} transition hover:-translate-y-1 hover:border-brand-800/30`}>{content}</a>
            ) : (
              <div key={title} className={cls}>{content}</div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-10">
        <form onSubmit={onSubmit} className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-10">
          <h2 className="text-3xl font-extrabold text-brand-900">Send us a message</h2>
          <p className="mt-2 text-gray-600">This opens your email app with your message ready to send.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-brand-900">
              Name
              <input required className={inputClass} placeholder="Your name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-brand-900">
              Email
              <input required type="email" className={inputClass} placeholder="you@example.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-brand-900 sm:col-span-2">
              Message
              <textarea required rows={5} className={`${inputClass} resize-y`} placeholder="How can we help?" value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
          </div>
          <button type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
            Send message <Send className="size-4" />
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border border-gray-200 bg-white p-8">
            <h3 className="text-2xl font-bold text-brand-900">Follow us</h3>
            <p className="mt-2 text-gray-600">See what&apos;s cooking today on our socials.</p>
            <div className="mt-6 grid gap-3">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4 font-medium text-brand-900 transition hover:border-brand-800/30 hover:bg-brand-50">
                <InstagramIcon className="size-5 text-brand-700" /> @iyafemirestaurant
              </a>
              <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4 font-medium text-brand-900 transition hover:border-brand-800/30 hover:bg-brand-50">
                <TikTokIcon className="size-5 text-brand-700" /> @iyafemirestaurant
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-8">
            <h3 className="text-2xl font-bold text-brand-900">Catering & events</h3>
            <p className="mt-2 text-gray-600">
              Planning a party, office lunch or celebration? We cater for groups of all sizes. Send us
              the details and we&apos;ll put a menu together for you.
            </p>
          </div>
        </div>
      </section>

      <OrderNowSection />
    </>
  )
}
