import { connection } from 'next/server'
import { Suspense } from 'react'
import { headers } from 'next/headers'
import SitefyMark from '@/components/SitefyMark/SitefyMark'
import { isAdmin } from '@/lib/payments/session'
import { paymentLinks } from '@/lib/payments/db'
import { refreshLink } from '@/lib/payments/sync'
import { formatGel, PAID_VIA } from '@/lib/payments/money'
import { logout } from './actions'
import LoginForm from './LoginForm'
import CreateLinkForm from './CreateLinkForm'
import LinkRow from './LinkRow'
import AutoRefresh from './AutoRefresh'

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="adm" />}>
      <Admin />
    </Suspense>
  )
}

function Brand() {
  return (
    <span className="adm-brand">
      <SitefyMark className="adm-mark" gradient={false} title="" />
      SITEFY
    </span>
  )
}

const TZ = 'Asia/Tbilisi'
const fmtDate = (d) =>
  d ? new Date(d).toLocaleString('ka-GE', { timeZone: TZ, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''

async function Admin() {
  await connection() // always render at request time
  if (!(await isAdmin())) {
    return (
      <main className="adm adm-center">
        <div className="adm-login-card">
          <Brand />
          <h1 className="adm-login-title">გადახდები</h1>
          <p className="adm-muted">შესასვლელად ჩაწერე პაროლი</p>
          <LoginForm />
        </div>
      </main>
    )
  }

  const h = await headers()
  const host = h.get('x-forwarded-host') || h.get('host')
  const proto = h.get('x-forwarded-proto') || (host?.startsWith('localhost') ? 'http' : 'https')
  const origin = (process.env.SITE_URL || `${proto}://${host}`).replace(/\/$/, '')

  const col = await paymentLinks()
  let list = await col.find({}).sort({ createdAt: -1 }).limit(300).toArray()

  // ask the bank about links someone started paying but that aren't marked paid yet
  const pending = list.filter((l) => l.status === 'open' && l.attempts?.length).slice(0, 10)
  if (pending.length) {
    const fresh = new Map((await Promise.all(pending.map(refreshLink))).map((l) => [String(l._id), l]))
    list = list.map((l) => fresh.get(String(l._id)) || l)
  }

  const paid = list.filter((l) => l.status === 'paid')
  const open = list.filter((l) => l.status === 'open')
  const paidSum = paid.reduce((s, l) => s + (l.amount || 0), 0)

  const rows = list.map((l) => {
    const last = l.attempts?.[l.attempts.length - 1]
    return {
      id: String(l._id),
      code: l.code,
      service: l.service,
      client: l.client || '',
      amountText: formatGel(l.amount),
      status: l.status,
      created: fmtDate(l.createdAt),
      paid: fmtDate(l.paidAt),
      paidVia: l.paidVia ? PAID_VIA[l.paidVia] || l.paidVia : '',
      lastFailed: l.status === 'open' && last?.status === 'rejected',
      started: l.status === 'open' && Boolean(last) && last.status !== 'rejected',
    }
  })

  return (
    <main className="adm">
      <AutoRefresh />
      <header className="adm-top">
        <Brand />
        <form action={logout}>
          <button className="adm-link">გასვლა</button>
        </form>
      </header>

      <h1 className="adm-title">გადახდები</h1>

      <div className="adm-stats">
        <div className="adm-stat">
          <span>შემოსული</span>
          <b>{formatGel(paidSum)}</b>
        </div>
        <div className="adm-stat">
          <span>გადახდილი</span>
          <b>{paid.length}</b>
        </div>
        <div className="adm-stat">
          <span>მოლოდინში</span>
          <b>{open.length}</b>
        </div>
      </div>

      <CreateLinkForm origin={origin} />

      <section className="adm-section">
        <h2 className="adm-h2">ყველა ლინკი</h2>
        {rows.length === 0 ? (
          <p className="adm-empty">ჯერ ლინკი არ შეგიქმნია. ზემოთ ჩაწერე თანხა და შექმენი პირველი.</p>
        ) : (
          <ul className="adm-list">
            {rows.map((r) => (
              <LinkRow key={`${r.id}-${r.status}`} row={r} origin={origin} />
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
