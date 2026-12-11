// Bank of Georgia online payments API (api.bog.ge)
const AUTH_URL = 'https://oauth2.bog.ge/auth/realms/bog/protocol/openid-connect/token'
const API = 'https://api.bog.ge/payments/v1'

// Which bank payment methods each option on our page opens.
// Add 'apple_pay', 'google_pay' to card once the bank enables them for the merchant.
export const BOG_METHODS = {
  card: ['card', 'apple_pay', 'google_pay'],
  bnpl: ['bnpl'],
  loan: ['bog_loan'],
}

// The bank gave installment (განვადება / BNPL) its own client id.
// BOG_LOAN_CLIENT_ID / BOG_LOAN_CLIENT_SECRET are used for those; card uses BOG_CLIENT_ID / BOG_CLIENT_SECRET.
const cachedTokens = {}
const credsFor = (kind) =>
  kind === 'loan' && process.env.BOG_LOAN_CLIENT_ID && process.env.BOG_LOAN_CLIENT_SECRET
    ? { id: process.env.BOG_LOAN_CLIENT_ID, secret: process.env.BOG_LOAN_CLIENT_SECRET }
    : { id: process.env.BOG_CLIENT_ID, secret: process.env.BOG_CLIENT_SECRET }

async function getToken(kind = 'card') {
  const { id, secret } = credsFor(kind)
  const cached = cachedTokens[id]
  if (cached && cached.expires > Date.now() + 30_000) return cached.token
  if (!id || !secret) throw new Error('BOG_CLIENT_ID / BOG_CLIENT_SECRET are not set')

  const res = await fetch(AUTH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`BOG auth failed (${res.status})`)
  const data = await res.json()
  cachedTokens[id] = { token: data.access_token, expires: Date.now() + (data.expires_in || 300) * 1000 }
  return cachedTokens[id].token
}

// Creates an order at the bank and returns the bank's payment page address
export async function createBogOrder({ amount, title, externalId, method, urls, loan = null }) {
  const token = await getToken(method === 'card' ? 'card' : 'loan')
  // the bank says which method this account does not have (e.g. google_pay): drop it and try again
  let methods = [...BOG_METHODS[method]]
  for (;;) {
  const res = await fetch(`${API}/ecommerce/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': 'ka',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      callback_url: urls.callback,
      external_order_id: externalId,
      purchase_units: {
        currency: 'GEL',
        total_amount: amount,
        basket: [
          {
            product_id: externalId,
            description: String(title).slice(0, 100),
            quantity: 1,
            unit_price: amount,
          },
        ],
      },
      redirect_urls: { success: urls.success, fail: urls.fail },
      payment_method: methods,
      ...(loan ? { config: { loan } } : {}),
    }),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  const notOn = /Unable to configure payment method:\s*([a-z_]+)/i.exec(data?.message || '')?.[1]
  if (res.status === 400 && notOn && methods.includes(notOn) && methods.length > 1) {
    console.warn('BOG: method not enabled for this account, retrying without it:', notOn)
    methods = methods.filter((m) => m !== notOn)
    continue
  }
  if (!res.ok || !data?._links?.redirect?.href) {
    console.error('BOG create order failed', res.status, JSON.stringify(data))
    throw new Error('BOG_ORDER_FAILED')
  }
  return { orderId: String(data.id), redirectUrl: data._links.redirect.href }
  }
}

// The bank's own record of an order: status, how it was paid, amount
export async function getBogReceipt(orderId) {
  // the order may belong to the card account or to the installment account
  let lastStatus = 0
  for (const kind of ['card', 'loan']) {
    const token = await getToken(kind)
    const res = await fetch(`${API}/receipt/${encodeURIComponent(orderId)}`, {
      headers: { Authorization: `Bearer ${token}`, 'Accept-Language': 'ka' },
      cache: 'no-store',
    })
    if (res.ok) return res.json()
    lastStatus = res.status
    if (!process.env.BOG_LOAN_CLIENT_ID) break
  }
  throw new Error(`BOG receipt failed (${lastStatus})`)
}
