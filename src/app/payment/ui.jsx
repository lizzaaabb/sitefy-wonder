import SitefyMark from '@/components/SitefyMark/SitefyMark'
import { SITE } from '@/config/site'

// Frame of every payment screen: glow, card with the Sitefy mark, secure note
export function Shell({ eyebrow, children }) {
  return (
    <main className="pay">
      <div className="pay-glow" aria-hidden="true" />
      <div className="pay-card">
        <div className="pay-brand">
          <SitefyMark className="pay-mark" gradient={false} title="" />
          SITEFY
        </div>
        {eyebrow && (
          <p className="pay-eyebrow">
            <i aria-hidden="true" />
            {eyebrow}
            <i aria-hidden="true" />
          </p>
        )}
        {children}
      </div>
      <p className="pay-secure">
        <PayIcon name="lock" />
        გადახდა ხდება საქართველოს ბანკის დაცულ გვერდზე. ბარათის მონაცემები ჩვენთან არ ინახება.
      </p>
      <p className="pay-legal">
        <a href="/geo/refund-policy">დაბრუნების პოლიტიკა</a>
        <i aria-hidden="true" />
        <a href="/geo/privacy">კონფიდენციალურობა</a>
      </p>
    </main>
  )
}

// Round status badge: ok / bad / wait
export function StatusIcon({ kind }) {
  return (
    <div className={`pay-status pay-status-${kind}`} aria-hidden="true">
      {kind === 'ok' && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path className="pay-draw" d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      )}
      {kind === 'bad' && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path className="pay-draw" d="M7 7l10 10" />
          <path className="pay-draw" d="M17 7 7 17" />
        </svg>
      )}
      {kind === 'wait' && <span className="pay-ring" />}
    </div>
  )
}

export function Summary({ link }) {
  return (
    <>
      <h1 className="pay-service">{link.service}</h1>
      {link.client && <p className="pay-client">{link.client}</p>}
    </>
  )
}

export function Contact() {
  return (
    <div className="pay-actions">
      <a className="pay-ghost pay-wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
        <PayIcon name="whatsapp" />
        WhatsApp
      </a>
      <a className="pay-ghost" href={`tel:${SITE.phone}`} dir="ltr">
        <PayIcon name="phone" />
        {SITE.phoneDisplay}
      </a>
    </div>
  )
}

const ICONS = {
  lock: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </g>
  ),
  card: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
      <path d="M2.5 9.5h19M6 15h4" />
    </g>
  ),
  bnpl: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5V12h8.5M12 12v8.5M12 12H3.5" />
    </g>
  ),
  loan: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13h2M14 13h2M8 16.5h2" />
    </g>
  ),
  phone: (
    <path
      d="M5.2 3.5h3l1.6 4.1-2 1.3a11 11 0 0 0 5.3 5.3l1.3-2 4.1 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z"
    />
  ),
  retry: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.3L3.5 8.3" />
      <path d="M3.5 3.5v4.8h4.8" />
    </g>
  ),
}

export function PayIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}
