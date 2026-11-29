'use server'

import { randomBytes } from 'crypto'
import { ObjectId } from 'mongodb'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { paymentLinks } from '@/lib/payments/db'
import { createSession, destroySession, isAdmin, safeEqual } from '@/lib/payments/session'
import { ALL_METHODS, formatGel, parseAmount } from '@/lib/payments/money'

export async function login(_prev, formData) {
  const pass = process.env.SITEFY_ADMIN_PASSWORD
  if (!pass) return 'პაროლი არ არის დაყენებული (SITEFY_ADMIN_PASSWORD)'
  if (!safeEqual(String(formData.get('password') ?? ''), pass)) {
    await new Promise((r) => setTimeout(r, 700)) // slows down guessing
    return 'პაროლი არასწორია'
  }
  await createSession()
  redirect('/admin')
}

export async function logout() {
  await destroySession()
  redirect('/admin')
}

// short, readable codes without look-alike letters (no 0/o, 1/l/i)
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'
function newCode(length = 8) {
  return Array.from(randomBytes(length), (b) => ALPHABET[b % ALPHABET.length]).join('')
}

export async function createLink(_prev, formData) {
  if (!(await isAdmin())) return { error: 'ხელახლა შედი სისტემაში' }

  const service = String(formData.get('service') ?? '').trim().slice(0, 120)
  const client = String(formData.get('client') ?? '').trim().slice(0, 120)
  const amount = parseAmount(formData.get('amount'))
  const methods = ALL_METHODS.filter((m) => formData.get(`m_${m}`) === 'on')

  if (!service) return { error: 'ჩაწერე, რის საფასურია' }
  if (!(amount > 0)) return { error: 'ჩაწერე სწორი თანხა, მაგ. 2900' }
  if (!methods.length) return { error: 'მონიშნე ერთი გადახდის გზა მაინც' }

  const col = await paymentLinks()
  let code = newCode()
  while (await col.findOne({ code })) code = newCode()

  await col.insertOne({
    code,
    service,
    client,
    amount,
    methods,
    status: 'open',
    attempts: [],
    createdAt: new Date(),
  })
  revalidatePath('/admin', 'layout')
  return { ok: true, code, service, amountText: formatGel(amount) }
}

export async function deleteLink(formData) {
  if (!(await isAdmin())) return
  const id = String(formData.get('id') ?? '')
  if (!ObjectId.isValid(id)) return
  await (await paymentLinks()).deleteOne({ _id: new ObjectId(id) })
  revalidatePath('/admin', 'layout')
}

export async function setLinkActive(formData) {
  if (!(await isAdmin())) return
  const id = String(formData.get('id') ?? '')
  if (!ObjectId.isValid(id)) return
  const active = formData.get('active') === '1'
  await (await paymentLinks()).updateOne(
    { _id: new ObjectId(id), status: { $ne: 'paid' } },
    { $set: { status: active ? 'open' : 'cancelled' } }
  )
  revalidatePath('/admin', 'layout')
}
