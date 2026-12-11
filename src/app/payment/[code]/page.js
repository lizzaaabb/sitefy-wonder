import { connection } from 'next/server'
import { Suspense } from 'react'
import { paymentLinks } from '@/lib/payments/db'
import { refreshLink } from '@/lib/payments/sync'
import { formatGel, ALL_METHODS } from '@/lib/payments/money'
import { Shell, StatusIcon, Summary, Contact } from '../ui'
import PayBox from './PayBox'

export default function PaymentPage({ params }) {
  return (
    <Suspense
      fallback={
        <Shell eyebrow="გადახდა">
          <StatusIcon kind="wait" />
        </Shell>
      }
    >
      <Payment params={params} />
    </Suspense>
  )
}

async function Payment({ params }) {
  await connection() // always render at request time
  const { code } = await params
  const col = await paymentLinks()
  let link = await col.findOne({ code: String(code).toLowerCase() })

  if (!link || link.status === 'cancelled') {
    return (
      <Shell eyebrow="გადახდა">
        <StatusIcon kind="bad" />
        <h1 className="pay-title">ლინკი ვერ მოიძებნა</h1>
        <p className="pay-text">ლინკი არასწორია ან აღარ არის აქტიური. დაგვიკავშირდი და ახალს გამოგიგზავნით.</p>
        <Contact />
      </Shell>
    )
  }

  link = await refreshLink(link)

  if (link.status === 'paid') {
    return (
      <Shell eyebrow="გადახდილია">
        <StatusIcon kind="ok" />
        <Summary link={link} />
        <p className="pay-amount">{formatGel(link.amount)}</p>
        <p className="pay-text">ეს თანხა უკვე გადახდილია. მადლობა!</p>
      </Shell>
    )
  }

  return (
    <Shell eyebrow="გადახდა">
      <Summary link={link} />
      <p className="pay-amount">{formatGel(link.amount)}</p>
      <div className="pay-divider" />
      <PayBox code={link.code} methods={(link.methods || []).filter((m) => ALL_METHODS.includes(m)).length ? link.methods.filter((m) => ALL_METHODS.includes(m)) : ['card']} amount={link.amount} bogClientId={process.env.BOG_LOAN_CLIENT_ID || process.env.BOG_CLIENT_ID || ''} />
    </Shell>
  )
}
