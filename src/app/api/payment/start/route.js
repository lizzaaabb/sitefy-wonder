import { paymentLinks } from '@/lib/payments/db'
import { createBogOrder } from '@/lib/payments/bog'

const LOAN_METHODS = new Set(['bnpl', 'loan'])

// Client pressed "pay": create the order at the bank.
// Card -> returns the bank page address. Installment / BNPL -> returns the order id for the bank's window.
export async function POST(req) {
  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'არასწორი მოთხოვნა' }, { status: 400 })
  }

  const code = String(body?.code || '').toLowerCase()
  const method = String(body?.method || '')

  // months + condition chosen in the bank's calculator
  let loan = null
  // no months yet = the client picks them on the bank's page
  if (LOAN_METHODS.has(method) && body?.loan) {
    const month = Number(body?.loan?.month)
    if (!Number.isInteger(month) || month < 1 || month > 120) {
      return Response.json({ error: 'აირჩიე თვეების რაოდენობა' }, { status: 400 })
    }
    const type = body?.loan?.type == null ? '' : String(body.loan.type).slice(0, 64)
    loan = { month, ...(type ? { type } : {}) }
  }

  const col = await paymentLinks()
  const link = await col.findOne({ code })
  if (!link) return Response.json({ error: 'ლინკი ვერ მოიძებნა' }, { status: 404 })
  if (link.status === 'paid') return Response.json({ error: 'ეს თანხა უკვე გადახდილია' }, { status: 409 })
  if (link.status !== 'open') return Response.json({ error: 'ლინკი აღარ არის აქტიური' }, { status: 409 })
  if (method === 'bnpl' || !link.methods?.includes(method)) {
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
      loan,
      urls: {
        success: `${site}/payment/${code}/success`,
        fail: `${site}/payment/${code}/fail`,
        callback: `${site.startsWith('https://') ? site : 'https://sitefy.ge'}/api/payment/callback`, // bank needs https
      },
    })
    await col.updateOne(
      { _id: link._id },
      { $push: { attempts: { orderId, externalId, method, loan, status: 'created', createdAt: new Date() } } }
    )
    return Response.json({ url: redirectUrl, orderId })
  } catch (e) {
    console.error('payment start', e)
    const byMethod = {
      bnpl: 'ნაწილ-ნაწილ გადახდა ამ თანხაზე ახლა მიუწვდომელია. აირჩიე „ბარათით“ ან დაგვიკავშირდი.',
      loan: 'განვადება ამ თანხაზე ახლა მიუწვდომელია. აირჩიე „ბარათით“ ან დაგვიკავშირდი.',
    }
    return Response.json(
      { error: byMethod[method] || 'ბანკთან კავშირი ვერ მოხერხდა. სცადე ცოტა ხანში ან დაგვიკავშირდი.' },
      { status: 502 }
    )
  }
}
