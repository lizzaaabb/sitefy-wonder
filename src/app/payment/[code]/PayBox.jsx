'use client'

import { useEffect, useState } from 'react'
import { METHOD_INFO } from '@/lib/payments/money'
import { PayIcon } from '../ui'

// Bank of Georgia calculator (month picker for installment / BNPL), loaded only when needed
function loadBogSdk(clientId) {
  if (window.BOG?.Calculator) return Promise.resolve(window.BOG)
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = `https://webstatic.bog.ge/bog-sdk/bog-sdk.js?version=2&client_id=${encodeURIComponent(clientId)}`
    s.async = true
    s.onload = () => (window.BOG?.Calculator ? resolve(window.BOG) : reject(new Error('sdk')))
    s.onerror = () => reject(new Error('sdk'))
    document.head.appendChild(s)
  })
}

async function startPayment(body) {
  const res = await fetch('/api/payment/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'შეცდომა. სცადე თავიდან.')
  return data
}

export default function PayBox({ code, methods, amount, bogClientId }) {
  const [method, setMethod] = useState(methods[0])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // coming back from the bank with the browser's Back button: unlock the button
  useEffect(() => {
    const onShow = (e) => e.persisted && setBusy(false)
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  const fail = (message) => {
    setError(message)
    setBusy(false)
  }

  const payByCard = async () => {
    const data = await startPayment({ code, method })
    if (!data.url) throw new Error('შეცდომა. სცადე თავიდან.')
    window.location.href = data.url
  }

  // installment / BNPL: the bank's window opens here, the client picks months there
  const payByLoan = async () => {
    // Does the bank's calculator work for this shop? If not, go straight to the bank's payment
    // page (installment only) - the client picks the months there.
    const calc = await fetch('https://api.bog.ge/payments/v1/ecommerce/installment/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, bnpl: method === 'bnpl', client_id: bogClientId }),
    }).catch(() => null)
    if (!calc?.ok) {
      const data = await startPayment({ code, method })
      if (!data.url) throw new Error('შეცდომა. სცადე თავიდან ან აირჩიე „ბარათით“.')
      window.location.href = data.url
      return
    }

    // the bank's own window shows the months / conditions
    let BOG
    try {
      BOG = await loadBogSdk(bogClientId)
    } catch {
      throw new Error('ბანკის ფანჯარა ვერ ჩაიტვირთა. სცადე თავიდან ან აირჩიე „ბარათით“.')
    }
    BOG.Calculator.open({
      amount,
      bnpl: method === 'bnpl',
      onClose: () => setBusy(false),
      onRequest: (selected, successCb, closeCb) => {
        startPayment({ code, method, loan: { month: selected?.month, type: selected?.discount_code } })
          .then((data) => successCb(data.orderId))
          .catch((e) => {
            closeCb()
            fail(e.message)
          })
      },
    })
  }

  const pay = async () => {
    setBusy(true)
    setError('')
    try {
      if (method === 'card') await payByCard()
      else await payByLoan()
    } catch (e) {
      fail(e.message)
    }
  }

  return (
    <>
      {methods.length > 1 && <p className="pay-label">აირჩიე გადახდის გზა</p>}

      <div className="pay-methods" role="radiogroup" aria-label="გადახდის გზა">
        {methods.map((m) => {
          const on = method === m
          return (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={on}
              className={`pay-method${on ? ' is-on' : ''}`}
              onClick={() => setMethod(m)}
              disabled={busy}
            >
              <span className="pay-method-icon">
                <PayIcon name={m} />
              </span>
              <span className="pay-method-text">
                <b>{METHOD_INFO[m].title}</b>
                <small>{METHOD_INFO[m].sub}</small>
              </span>
              <span className="pay-radio" aria-hidden="true" />
            </button>
          )
        })}
      </div>

      <button type="button" className="pay-button" onClick={pay} disabled={busy}>
        {busy ? (
          <>
            <span className="pay-spinner" aria-hidden="true" />
            {method === 'card' ? 'გადამისამართება...' : 'ბანკის ფანჯარა იხსნება...'}
          </>
        ) : (
          METHOD_INFO[method].button
        )}
      </button>

      {error && (
        <p className="pay-error" role="alert">
          {error}
        </p>
      )}
    </>
  )
}
