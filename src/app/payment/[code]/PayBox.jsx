'use client'

import { useEffect, useState } from 'react'
import { METHOD_INFO } from '@/lib/payments/money'
import { PayIcon } from '../ui'

export default function PayBox({ code, methods }) {
  const [method, setMethod] = useState(methods[0])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // coming back from the bank with the browser's Back button: unlock the button
  useEffect(() => {
    const onShow = (e) => e.persisted && setBusy(false)
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  const pay = async () => {
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/payment/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, method }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.url) throw new Error(data.error || 'შეცდომა. სცადე თავიდან.')
      window.location.href = data.url
    } catch (e) {
      setError(e.message)
      setBusy(false)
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
            გადამისამართება...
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
