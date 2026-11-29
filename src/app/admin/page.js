import { Suspense } from 'react'
import { connection } from 'next/server'
import { isAdmin } from '@/lib/payments/session'
import CreateLinkForm from './CreateLinkForm'
import { AdminHeader, LoginView, getOrigin } from './shared'

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="adm" />}>
      <NewLink />
    </Suspense>
  )
}

async function NewLink() {
  await connection() // always render at request time
  if (!(await isAdmin())) return <LoginView />
  const origin = await getOrigin()

  return (
    <main className="adm">
      <AdminHeader active="new" />
      <h1 className="adm-title">ახალი ლინკი</h1>
      <p className="adm-muted">ჩაწერე თანხა, შექმენი ლინკი და გაუგზავნე კლიენტს.</p>
      <CreateLinkForm origin={origin} />
    </main>
  )
}
