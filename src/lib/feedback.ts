import { site } from '../config/site'

export const visitTypes = ['Dine-in', 'Delivery (Foodrive)', 'Takeaway'] as const
export type VisitType = (typeof visitTypes)[number]

/** Shape of a feedback submission. Keep in sync with the future backend. */
export type Feedback = {
  rating: number // 1–5
  name: string
  email?: string
  visitType: VisitType
  dish?: string
  message: string
}

export type SubmitResult = { via: 'api' } | { via: 'email' }

// Set VITE_API_URL (e.g. in .env) once the backend exists. Feedback is then
// POSTed as JSON to `${VITE_API_URL}/feedback`.
const apiUrl = import.meta.env.VITE_API_URL as string | undefined

export async function submitFeedback(feedback: Feedback): Promise<SubmitResult> {
  if (apiUrl) {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedback),
    })
    if (!res.ok) throw new Error(`Feedback request failed (${res.status})`)
    return { via: 'api' }
  }

  // No backend yet: hand the feedback to the customer's email app so it isn't lost.
  const lines = [
    `Rating: ${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)} (${feedback.rating}/5)`,
    `Visit: ${feedback.visitType}`,
    ...(feedback.dish ? [`Ordered: ${feedback.dish}`] : []),
    '',
    feedback.message,
    '',
    `— ${feedback.name}${feedback.email ? ` (${feedback.email})` : ''}`,
  ]
  const subject = encodeURIComponent(`Feedback from ${feedback.name} (${feedback.rating}/5)`)
  const body = encodeURIComponent(lines.join('\n'))
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  return { via: 'email' }
}
