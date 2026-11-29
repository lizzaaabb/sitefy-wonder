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

let cached = null

async function getToken() {
  if (cached && cached.expires > Date.now() + 30_000) return cached.token
  const id = process.env.BOG_CLIENT_ID
  const secret = process.env.BOG_CLIENT_SECRET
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
  cached = { token: data.access_token, expires: Date.now() + (data.expires_in || 300) * 1000 }
  return cached.token
}

// Creates an order at the bank and returns the bank's payment page address
export async function createBogOrder({ amount, title, externalId, method, urls, loan = null }) {
  const token = await getToken()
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
      payment_method: BOG_METHODS[method],
      ...(loan ? { config: { loan } } : {}),
    }),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data?._links?.redirect?.href) {
    console.error('BOG create order failed', res.status, JSON.stringify(data))
    throw new Error('BOG_ORDER_FAILED')
  }
  return { orderId: String(data.id), redirectUrl: data._links.redirect.href }
}

// The bank's own record of an order: status, how it was paid, amount
export async function getBogReceipt(orderId) {
  const token = await getToken()
  const res = await fetch(`${API}/receipt/${encodeURIComponent(orderId)}`, {
    headers: { Authorization: `Bearer ${token}`, 'Accept-Language': 'ka' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`BOG receipt failed (${res.status})`)
  return res.json()
}
