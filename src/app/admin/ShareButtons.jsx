'use client'

import { useState } from 'react'

// Copy / WhatsApp / open buttons for one payment link
export default function ShareButtons({ url, service, amountText, big = false }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const t = document.createElement('textarea')
      t.value = url
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const message = `გამარჯობა! ${service} — ${amountText}\nგადახდის ლინკი: ${url}`

  return (
    <div className={`adm-share${big ? ' adm-share-big' : ''}`}>
      <button type="button" className={`adm-btn${copied ? ' is-done' : ''}`} onClick={copy}>
        {copied ? 'დაკოპირდა ✓' : 'კოპირება'}
      </button>
      <a
        className="adm-btn adm-btn-wa"
        href={`https://wa.me/?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
      <a className="adm-btn" href={url} target="_blank" rel="noopener noreferrer">
        ნახვა
      </a>
    </div>
  )
}
