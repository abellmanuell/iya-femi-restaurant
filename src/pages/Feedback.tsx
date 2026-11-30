import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageSquareHeart, Send, Star } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { site } from '../config/site'
import { submitFeedback, visitTypes, type VisitType } from '../lib/feedback'

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-ink outline-none transition placeholder:text-ink/40 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/15'

const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

const emptyForm = { name: '', email: '', visitType: visitTypes[0] as VisitType, dish: '', message: '' }

type Status = 'idle' | 'submitting' | 'sent' | 'emailed' | 'error'

export default function Feedback() {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<Status>('idle')
  const [ratingError, setRatingError] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!rating) {
      setRatingError(true)
      return
    }
    setStatus('submitting')
    try {
      const result = await submitFeedback({
        rating,
        name: form.name.trim(),
        email: form.email.trim() || undefined,
        visitType: form.visitType,
        dish: form.dish.trim() || undefined,
        message: form.message.trim(),
      })
      setStatus(result.via === 'api' ? 'sent' : 'emailed')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setRating(0)
    setForm(emptyForm)
    setStatus('idle')
  }

  const shown = hover || rating

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-10 lg:pt-24">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Feedback</p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] text-brand-900 sm:text-6xl">
            How was your meal?
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-600">
            Whether you ate with us or ordered through Foodrive, tell us what you loved and what we
            can do better. Every note is read by the {site.shortName} team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6 lg:px-10">
        {status === 'sent' || status === 'emailed' ? (
          <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center sm:p-12">
            <CheckCircle2 className="mx-auto size-14 text-brand-600" />
            <h2 className="mt-6 text-3xl font-extrabold text-brand-900">Thank you!</h2>
            <p className="mx-auto mt-3 max-w-md text-gray-600">
              {status === 'sent'
                ? 'Your feedback has been received. We truly appreciate you taking the time.'
                : 'Your email app should now be open with your feedback ready. Just press send and it will reach us.'}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full border border-brand-800/25 px-6 py-3 text-sm font-semibold text-brand-800 transition hover:border-brand-800 hover:bg-brand-50"
              >
                Leave more feedback
              </button>
              <ButtonLink to="/">Back to home</ButtonLink>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-800">
                <MessageSquareHeart className="size-5" />
              </span>
              <h2 className="text-2xl font-extrabold text-brand-900 sm:text-3xl">Share your experience</h2>
            </div>

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold text-brand-900">Your rating</legend>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-label={`${n} star${n > 1 ? 's' : ''} – ${ratingLabels[n]}`}
                      aria-pressed={rating === n}
                      onClick={() => {
                        setRating(n)
                        setRatingError(false)
                      }}
                      onMouseEnter={() => setHover(n)}
                      className="rounded-lg p-1 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-brand-400"
                    >
                      <Star
                        className={`size-9 transition ${n <= shown ? 'fill-accent-500 text-accent-500' : 'text-gray-300'}`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-600">
                  {shown ? ratingLabels[shown] : 'Tap a star to rate'}
                </span>
              </div>
              {ratingError && <p className="mt-2 text-sm text-red-600">Please choose a rating.</p>}
            </fieldset>

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold text-brand-900">How did you enjoy your food?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {visitTypes.map((v) => (
                  <label
                    key={v}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition has-focus-visible:ring-4 has-focus-visible:ring-brand-500/15 ${
                      form.visitType === v
                        ? 'border-brand-800 bg-brand-800 text-white'
                        : 'border-gray-200 text-brand-900 hover:border-brand-800/30 hover:bg-brand-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="visitType"
                      value={v}
                      checked={form.visitType === v}
                      onChange={() => setForm({ ...form, visitType: v })}
                      className="sr-only"
                    />
                    {v}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-brand-900">
                Name
                <input required className={inputClass} placeholder="Your name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-brand-900">
                <span>Email <span className="font-normal text-gray-500">(optional)</span></span>
                <input type="email" className={inputClass} placeholder="you@example.com" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-brand-900 sm:col-span-2">
                <span>What did you order? <span className="font-normal text-gray-500">(optional)</span></span>
                <input className={inputClass} placeholder="e.g. Amala & Ewedu, Party Jollof Rice" value={form.dish}
                  onChange={(e) => setForm({ ...form, dish: e.target.value })} />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-brand-900 sm:col-span-2">
                Your feedback
                <textarea required rows={5} className={`${inputClass} resize-y`}
                  placeholder="Tell us about the food, the service, or anything we could improve."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
            </div>

            {status === 'error' && (
              <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                Sorry, we couldn&apos;t send your feedback. Please try again in a moment.
              </p>
            )}

            <button type="submit" disabled={status === 'submitting'}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60">
              {status === 'submitting' ? 'Sending…' : 'Submit feedback'} <Send className="size-4" />
            </button>
          </form>
        )}
      </section>
    </>
  )
}
