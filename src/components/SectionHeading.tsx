type Props = {
  eyebrow: string
  title: string
  description?: string
  center?: boolean
}

export default function SectionHeading({ eyebrow, title, description, center }: Props) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-gray-600">{description}</p>}
    </div>
  )
}
