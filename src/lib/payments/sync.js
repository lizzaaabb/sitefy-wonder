import { paymentLinks } from './db'
import { getBogReceipt } from './bog'

// Asks the bank for the real status of an order and saves it.
// Success pages and callbacks never mark anything paid on their own word.
export async function syncOrder(orderId) {
  const col = await paymentLinks()
  const link = await col.findOne({ 'attempts.orderId': orderId })
  if (!link) return null

  const receipt = await getBogReceipt(orderId)
  const key = receipt?.order_status?.key || 'unknown'

  const set = { 'attempts.$[a].status': key, 'attempts.$[a].checkedAt': new Date() }
  if (key === 'completed' && link.status !== 'paid') {
    set.status = 'paid'
    set.paidAt = new Date()
    set.paidOrderId = orderId
    set.paidVia = receipt?.payment_detail?.transfer_method?.key || null
  }
  await col.updateOne({ _id: link._id }, { $set: set }, { arrayFilters: [{ 'a.orderId': orderId }] })
  return col.findOne({ _id: link._id })
}

// Re-checks the latest payment attempt of an unpaid link
export async function refreshLink(link) {
  if (!link || link.status !== 'open' || !link.attempts?.length) return link
  const last = link.attempts[link.attempts.length - 1]
  try {
    return (await syncOrder(last.orderId)) || link
  } catch (e) {
    console.error('refreshLink', e)
    return link
  }
}
