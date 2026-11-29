import Link from 'next/link'
import { headers } from 'next/headers'
import SitefyMark from '@/components/SitefyMark/SitefyMark'
import { logout } from './actions'
import LoginForm from './LoginForm'
import AutoRefresh from './AutoRefresh'

export function Brand() {
  return (
    <span className="adm-brand">
      <SitefyMark className="adm-mark" gradient={false} title="" />
      SITEFY
    </span>
  )
}

export async function getOrigin() {
  const h = await headers()
  const host = h.get('x-forwarded-host') || h.get('host')
  const proto = h.get('x-forwarded-proto') || (host?.startsWith('localhost') ? 'http' : 'https')
  return (process.env.SITE_URL || `${proto}://${host}`).replace(/\/$/, '')
}

export function LoginView() {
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

// Top bar + switch between "new link" and "orders"
export function AdminHeader({ active, autoRefresh = false }) {
  return (
    <>
      {autoRefresh && <AutoRefresh />}
      <header className="adm-top">
        <Brand />
        <form action={logout}>
          <button className="adm-link">გასვლა</button>
        </form>
      </header>
      <nav className="adm-tabs" aria-label="ადმინი">
        <Link href="/admin" className={active === 'new' ? 'is-on' : ''} aria-current={active === 'new' ? 'page' : undefined}>
          ახალი ლინკი
        </Link>
        <Link
          href="/admin/orders"
          className={active === 'orders' ? 'is-on' : ''}
          aria-current={active === 'orders' ? 'page' : undefined}
        >
          შეკვეთები
        </Link>
      </nav>
    </>
  )
}
