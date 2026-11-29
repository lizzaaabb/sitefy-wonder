import { cookies } from 'next/headers'
import { createHmac, timingSafeEqual } from 'crypto'

// Admin login cookie, signed so it can't be faked. Lasts 90 days.
const COOKIE = 'sitefy_admin'
const MAX_AGE = 60 * 60 * 24 * 90

function secret() {
  const s = process.env.ADMIN_SECRET
  if (!s) throw new Error('ADMIN_SECRET is not set')
  return s
}

const sign = (value) => createHmac('sha256', secret()).update(value).digest('hex')

export function safeEqual(a, b) {
  const A = Buffer.from(String(a))
  const B = Buffer.from(String(b))
  return A.length === B.length && timingSafeEqual(A, B)
}

export async function createSession() {
  const value = `admin.${Date.now() + MAX_AGE * 1000}`
  ;(await cookies()).set(COOKIE, `${value}.${sign(value)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  })
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value
  if (!token) return false
  const i = token.lastIndexOf('.')
  const value = token.slice(0, i)
  if (!safeEqual(token.slice(i + 1), sign(value))) return false
  return Number(value.split('.')[1]) > Date.now()
}

export async function destroySession() {
  ;(await cookies()).delete(COOKIE)
}
