'use client'

import { useActionState, useState } from 'react'
import { login } from './actions'

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, null)
  const [show, setShow] = useState(false)

  return (
    <form action={action} className="adm-form">
      <div className="adm-pass">
        <input
          name="password"
          type={show ? 'text' : 'password'}
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          autoFocus
          aria-label="პაროლი"
          placeholder="პაროლი"
        />
        <button type="button" onClick={() => setShow((v) => !v)}>
          {show ? 'დამალვა' : 'ნახვა'}
        </button>
      </div>
      {error && <p className="adm-error">{error}</p>}
      <button className="adm-primary" disabled={pending}>
        {pending ? 'შესვლა...' : 'შესვლა'}
      </button>
    </form>
  )
}
