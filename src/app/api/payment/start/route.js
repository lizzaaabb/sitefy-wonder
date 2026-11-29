import { paymentLinks } from '@/lib/payments/db'
import { createBogOrder } from '@/lib/payments/bog'

// Client pressed "pay": create the order at the bank and send them there
export async function POST(req) {
  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'არასწორი მოთხოვნა' }, { status: 400 })
  }

  const code = String(body?.code || '').toLowerCase()
  const method = String(body?.method || '')

  const col = await paymentLinks()
  const link = await col.findOne({ code })
  if (!link) return Response.json({ error: 'ლინკი ვერ მოიძებნა' }, { status: 404 })
  if (link.status === 'paid') return Response.json({ error: 'ეს თანხა უკვე გადახდილია' }, { status: 409 })
  if (link.status !== 'open') return Response.json({ error: 'ლინკი აღარ არის აქტიური' }, { status: 409 })
  if (!link.methods?.includes(method)) {
    return Response.json({ error: 'გადახდის ეს გზა მიუწვდომელია' }, { status: 400 })
  }

  const site = (process.env.SITE_URL || new URL(req.url).origin).replace(/\/$/, '')
  const externalId = `${code}-${Date.now().toString(36)}`

  try {
    const { orderId, redirectUrl } = await createBogOrder({
      amount: link.amount,
      title: link.service,
      externalId,
      method,
      urls: {
        success: `${site}/payment/${code}/success`,
        fail: `${site}/payment/${code}/fail`,
        callback: `${site.startsWith('https://') ? site : 'https://sitefy.ge'}/api/payment/callback`, // bank needs https (localhost isn't)
      },
    })
    await col.updateOne(
      { _id: link._id },
      { $push: { attempts: { orderId, externalId, method, status: 'created', createdAt: new Date() } } }
    )
    return Response.json({ url: redirectUrl })
  } catch (e) {
    console.error('payment start', e)
    return Response.json(
      { error: 'ბანკთან კავშირი ვერ მოხერხდა. სცადე ცოტა ხანში ან დაგვიკავშირდი.' },
      { status: 502 }
    )
  }
}
