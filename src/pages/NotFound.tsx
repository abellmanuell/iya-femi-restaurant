import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { LogoMark } from '../components/Logo'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <LogoMark className="size-20" />
      <p className="mt-8 text-7xl font-extrabold text-brand-800">404</p>
      <h1 className="mt-2 text-2xl font-bold text-brand-900">This plate is empty</h1>
      <p className="mt-3 text-gray-600">We couldn&apos;t find the page you were looking for.</p>
      <ButtonLink to="/" className="mt-8">
        <ArrowLeft className="size-4" /> Back to home
      </ButtonLink>
    </section>
  )
}
