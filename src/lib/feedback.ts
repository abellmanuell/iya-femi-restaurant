import { site } from '../config/site'

export const visitTypes = ['Dine-in', 'Delivery (Foodrive)', 'Takeaway'] as const
export type VisitType = (typeof visitTypes)[number]

/** How each visit type is sent to the Foodrive (F2) backend. */
const visitTypeCodes: Record<VisitType, 'dine_in' | 'delivery' | 'takeaway'> = {
  'Dine-in': 'dine_in',
  'Delivery (Foodrive)': 'delivery',
  Takeaway: 'takeaway',
}

/** Shape of a feedback submission. */
export type Feedback = {
  rating: number // 1–5
  visitType: VisitType
  message: string
}

export type SubmitResult = { via: 'api' } | { via: 'email' }

// Feedback is saved in the Foodrive backend (F2) for this restaurant's business,
// where the restaurant reads it in the Now app. Set in .env (see .env.example):
//   VITE_API_URL     e.g. https://api.example.com/api
//   VITE_BUSINESS_ID Iya Femi's business id in Foodrive (1)
const apiUrl = import.meta.env.VITE_API_URL as string | undefined
const businessId = (import.meta.env.VITE_BUSINESS_ID as string | undefined) || '1'

/** A failed request, carrying the server's message when it sent one. */
export class FeedbackError extends Error {}

export async function submitFeedback(feedback: Feedback): Promise<SubmitResult> {
  if (apiUrl) {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/feedback/public/${businessId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating: feedback.rating,
        visitType: visitTypeCodes[feedback.visitType],
        message: feedback.message,
      }),
    })
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { message?: string } | null
      throw new FeedbackError(body?.message ?? `Feedback request failed (${res.status})`)
    }
    return { via: 'api' }
  }

  // No backend yet: hand the feedback to the customer's email app so it isn't lost.
  const lines = [
    `Rating: ${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)} (${feedback.rating}/5)`,
    `Visit: ${feedback.visitType}`,
    '',
    feedback.message,
  ]
  const subject = encodeURIComponent(`Customer feedback (${feedback.rating}/5)`)
  const body = encodeURIComponent(lines.join('\n'))
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  return { via: 'email' }
}
