import { syncOrder } from '@/lib/payments/sync'

// The bank calls this after a payment. We don't trust the message itself:
// we take the order id and ask the bank for the real status.
export async function POST(req) {
  let data
  try {
    data = await req.json()
  } catch {
    return new Response('bad request', { status: 400 })
  }

  const orderId = data?.body?.order_id || data?.order_id
  if (!orderId) return new Response('OK')

  try {
    await syncOrder(String(orderId))
    return new Response('OK')
  } catch (e) {
    console.error('payment callback', e)
    return new Response('retry', { status: 500 }) // the bank will try again
  }
}
