import { connection } from 'next/server'
import { Suspense } from 'react'
import { Shell, StatusIcon, Contact, PayIcon } from '../../ui'

export const metadata = { title: 'გადახდა ვერ შედგა · Sitefy' }

export default function FailPage({ params }) {
  return (
    <Suspense
      fallback={
        <Shell eyebrow="გადახდა">
          <StatusIcon kind="wait" />
        </Shell>
      }
    >
      <Failed params={params} />
    </Suspense>
  )
}

async function Failed({ params }) {
  await connection() // always render at request time
  const { code } = await params
  return (
    <Shell eyebrow="გადახდა">
      <StatusIcon kind="bad" />
      <h1 className="pay-title">გადახდა ვერ შედგა</h1>
      <p className="pay-text">თანხა არ ჩამოგეჭრა. შეგიძლია ხელახლა სცადო — სხვა ბარათით ან სხვა გზით.</p>

      <div className="pay-actions">
        <a className="pay-button" href={`/payment/${encodeURIComponent(code)}`}>
          <PayIcon name="retry" />
          თავიდან ცდა
        </a>
      </div>

      <ul className="pay-reasons">
        <li>ბარათზე არ იყო საკმარისი თანხა ან ლიმიტი</li>
        <li>ბანკმა არ დაადასტურა ან SMS კოდი არ შეიყვანე</li>
        <li>გადახდის გვერდი დაიხურა დასრულებამდე</li>
      </ul>

      <p className="pay-label pay-label-center">დახმარება გჭირდება?</p>
      <Contact />
    </Shell>
  )
}
