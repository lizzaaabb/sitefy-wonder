import { connection } from 'next/server'
import { Suspense } from 'react'
import { paymentLinks } from '@/lib/payments/db'
import { refreshLink } from '@/lib/payments/sync'
import { formatGel } from '@/lib/payments/money'
import { Shell, StatusIcon, Summary, Contact } from '../../ui'

export const metadata = { title: 'გადახდა დასრულდა · Sitefy' }

export default function SuccessPage({ params }) {
  return (
    <Suspense
      fallback={
        <Shell eyebrow="ვამოწმებთ">
          <StatusIcon kind="wait" />
          <p className="pay-text">ვამოწმებთ გადახდას ბანკში...</p>
        </Shell>
      }
    >
      <Result params={params} />
    </Suspense>
  )
}

async function Result({ params }) {
  await connection() // always render at request time
  const { code } = await params
  const col = await paymentLinks()
  let link = await col.findOne({ code: String(code).toLowerCase() })
  if (!link) {
    return (
      <Shell eyebrow="გადახდა">
        <StatusIcon kind="bad" />
        <h1 className="pay-title">ლინკი ვერ მოიძებნა</h1>
        <Contact />
      </Shell>
    )
  }

  // the bank decides, not this address
  link = await refreshLink(link)

  if (link.status === 'paid') {
    return (
      <Shell eyebrow="გადახდილია">
        <StatusIcon kind="ok" />
        <h1 className="pay-title">მადლობა!</h1>
        <p className="pay-text">გადახდა წარმატებით დასრულდა.</p>
        <div className="pay-receipt">
          <Summary link={link} />
          <p className="pay-amount pay-amount-sm">{formatGel(link.amount)}</p>
        </div>
        <p className="pay-text pay-text-sm">მალე დაგიკავშირდებით შემდეგი ნაბიჯებისთვის.</p>
      </Shell>
    )
  }

  return (
    <Shell eyebrow="მუშავდება">
      <StatusIcon kind="wait" />
      <h1 className="pay-title">გადახდა მუშავდება</h1>
      <p className="pay-text">
        ბანკი ჯერ ადასტურებს გადახდას. განვადებისა და ნაწილ-ნაწილ გადახდის დროს ამას შეიძლება რამდენიმე წუთი
        დასჭირდეს.
      </p>
      <div className="pay-actions">
        <a className="pay-button" href={`/payment/${link.code}/success`}>
          სტატუსის განახლება
        </a>
      </div>
      <Contact />
    </Shell>
  )
}
