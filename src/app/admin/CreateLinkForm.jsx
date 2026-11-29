'use client'

import { useActionState } from 'react'
import { ALL_METHODS, METHOD_INFO } from '@/lib/payments/money'
import { createLink } from './actions'
import ShareButtons from './ShareButtons'

export default function CreateLinkForm({ origin }) {
  const [state, action, pending] = useActionState(createLink, null)
  const url = state?.ok ? `${origin}/payment/${state.code}` : ''

  return (
    <section className="adm-card">
      <h2 className="adm-h2">დეტალები</h2>

      <form action={action} className="adm-form">
        <label className="adm-field">
          <span>რის საფასურია</span>
          <input name="service" required maxLength={120} autoComplete="off" placeholder="მაგ. ონლაინ მაღაზია" />
        </label>
        <div className="adm-row">
          <label className="adm-field">
            <span>თანხა</span>
            <div className="adm-amount">
              <input name="amount" required inputMode="decimal" autoComplete="off" placeholder="2900" />
              <b>₾</b>
            </div>
          </label>
          <label className="adm-field">
            <span>
              კლიენტი <em>არასავალდებულო</em>
            </span>
            <input name="client" maxLength={120} autoComplete="off" placeholder="სახელი ან კომპანია" />
          </label>
        </div>

        <fieldset className="adm-methods">
          <legend>რით შეეძლება გადახდა</legend>
          {ALL_METHODS.map((m) => (
            <label key={m} className="adm-check">
              <input type="checkbox" name={`m_${m}`} defaultChecked />
              <span>{METHOD_INFO[m].title}</span>
            </label>
          ))}
        </fieldset>

        {state?.error && <p className="adm-error">{state.error}</p>}
        <button className="adm-primary" disabled={pending}>
          {pending ? 'იქმნება...' : 'ლინკის შექმნა'}
        </button>
      </form>

      {state?.ok && (
        <div className="adm-new" key={state.code}>
          <p className="adm-new-title">
            ლინკი მზადაა · {state.service} · {state.amountText}
          </p>
          <p className="adm-url" dir="ltr">
            {url}
          </p>
          <ShareButtons url={url} service={state.service} amountText={state.amountText} big />
          <a className="adm-more" href="/admin/orders">ყველა შეკვეთა →</a>
        </div>
      )}
    </section>
  )
}
