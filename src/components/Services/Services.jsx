'use client'

// "What we build": a bento of 3 glass cards, each with a live-looking mockup —
// 01 one-page website (browser with a hotel site), 02 online store (phone shop),
// 03 CRM development (dashboard). Light follows the cursor, mockups tilt in 3D.
import { useLang } from '@/i18n/LanguageContext'
import useInView from '@/hooks/useInView'
import { SITE } from '@/config/site'
import './Services.css'

function SiteMock() {
  return (
    <div className="sv-browser" aria-hidden="true">
      <div className="sv-browser-bar">
        <i /><i /><i />
        <span className="sv-url">soleil-villas.ge</span>
      </div>
      <div className="sv-browser-screen">
        <div className="sv-photo" />
        <div className="sv-site-nav">
          <b>Soleil</b>
          <span><i /><i /><i /><i /></span>
        </div>
        <div className="sv-site-hero">
          <small><span />Private villas · Batumi</small>
          <strong>Where time<i>slows down</i></strong>
          <em>Book a villa<span>→</span></em>
        </div>
      </div>
    </div>
  )
}

function ShopMock() {
  return (
    <div className="sv-phone" aria-hidden="true">
      <div className="sv-phone-screen">
        <div className="sv-shop-top">
          <b>MAISON</b>
          <span className="sv-bag"><i>2</i></span>
        </div>
        <div className="sv-shop-hero">
          <span className="sv-shop-photo" />
          <span className="sv-heart" />
          <div>
            <small>NEW · EXTRAIT</small>
            <strong>Aqua <i>Essence</i></strong>
            <em>₾ 189</em>
          </div>
        </div>
        <div className="sv-shop-grid">
          <span><i className="sv-obj sv-obj-a" /><b>Lumière</b><em>₾ 145</em></span>
          <span><i className="sv-obj sv-obj-b" /><b>Nuit Bleue</b><em>₾ 210</em></span>
        </div>
        <div className="sv-shop-pay">Checkout · ₾ 378</div>
      </div>
    </div>
  )
}

function CrmMock() {
  const bars = [
    [62, 38], [48, 30], [70, 44], [100, 76, 'on'], [52, 34], [40, 22],
  ]
  return (
    <div className="sv-dash" aria-hidden="true">
      <aside className="sv-dash-side">
        <div className="sv-logo"><span>✦</span>Orbit</div>
        <small>MAIN</small>
        {['Dashboard', 'Tasks', 'Reports', 'Clients', 'Payments', 'Employees', 'Automations'].map((n, i) => (
          <i key={n} className={i === 0 ? 'on' : ''}><b />{n}</i>
        ))}
        <div className="sv-store">
          <em>Storage</em>
          <span>{Array.from({ length: 16 }).map((_, i) => <u key={i} className={i < 11 ? 'on' : ''} />)}</span>
        </div>
      </aside>
      <div className="sv-dash-main">
        <div className="sv-dash-top">
          <span className="sv-mlogo"><b>✦</b>Orbit</span>
          <span className="sv-search">Search</span>
          <span className="sv-bell" />
          <span className="sv-avatar" />
        </div>
        <div className="sv-hello">
          <div><strong>Welcome back, Lizi</strong><small>Track and grow your business with real-time insights.</small></div>
          <span className="sv-pill">This month</span>
        </div>
        <div className="sv-kpis">
          <div><small>Balance</small><strong>₾74,000<i>.50</i></strong></div>
          <div><small>Income</small><strong>₾260,500<i>.40</i></strong></div>
          <div><small>Expenses</small><strong>₾52,000<i>.00</i></strong></div>
          <div className="glow"><small>Profit</small><strong>₾208,500<i>.40</i></strong></div>
        </div>
        <div className="sv-panels">
          <div className="sv-panel">
            <b>Revenue forecast</b><small>Revenue and expenses</small>
            <div className="sv-bars">
              {bars.map(([a, b2, on], i) => (
                <span key={i} className={on || ''} style={{ '--i': i }}>
                  <i style={{ height: `${a}%` }} /><i style={{ height: `${b2}%` }} />
                </span>
              ))}
              <em className="sv-tip">Apr<br /><b>₾3,500</b></em>
            </div>
          </div>
          <div className="sv-panel">
            <b>Expenses</b><small>Half-yearly</small>
            <div className="sv-line">
              <svg viewBox="0 0 300 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="svLineFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#22d3ee" stopOpacity="0.32" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="svLineStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#38bdf8" />
                    <stop offset="1" stopColor="#67e8f9" />
                  </linearGradient>
                </defs>
                <path className="sv-area" d="M0 70 C25 40 40 40 60 62 S95 100 115 80 S150 20 175 30 S200 60 215 50 S240 40 255 58 S280 40 300 8 V120 H0 Z" />
                <path className="sv-curve" d="M0 70 C25 40 40 40 60 62 S95 100 115 80 S150 20 175 30 S200 60 215 50 S240 40 255 58 S280 40 300 8" />
                <line x1="200" y1="0" x2="200" y2="120" className="sv-guide" />
              </svg>
              <span className="sv-chart-dot" />
              <em className="sv-tip sv-tip-line">₾2,800</em>
            </div>
          </div>
        </div>
        <nav className="sv-tabbar">
          <i className="on" /><i /><i /><i />
        </nav>
        <div className="sv-table">
          <div className="sv-th"><span>Name</span><span>Role</span><span>Status</span><span>Salary</span></div>
          {[
            ['Nino Beridze', 'Project manager', 1, '₾4,500'],
            ['Giorgi Kapanadze', 'Designer', 1, '₾3,800'],
            ['Ana Lomidze', 'Sales rep', 0, '₾2,900'],
          ].map(([name, role, paid, sum]) => (
            <div key={name} className="sv-tr">
              <span><i />{name}</span>
              <span>{role}</span>
              <span><em className={paid ? 'paid' : ''}>{paid ? 'Paid' : 'Unpaid'}</em></span>
              <span>{sum}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const MOCKS = { site: SiteMock, shop: ShopMock, crm: CrmMock }

export default function Services({ id = 'services' }) {
  const { lang, dir, t } = useLang()
  const s = t.services
  const [ref, seen] = useInView(0.12)

  // cursor light + a gentle 3D tilt of the mockup
  const onMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    el.style.setProperty('--rx', `${((y / r.height) - 0.5) * -6}deg`)
    el.style.setProperty('--ry', `${((x / r.width) - 0.5) * 8}deg`)
  }
  const onLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <section id={id} ref={ref} className={`services ${seen ? 'services-seen' : ''}`} data-lang={lang} dir={dir}>
      <div className="services-head">
        <p className="services-eyebrow">
          <i aria-hidden="true" />
          {s.eyebrow}
          <i aria-hidden="true" />
        </p>
        <h2 className="services-title">{s.title}</h2>
        <p className="services-sub">{s.sub}</p>
      </div>

      <ol className="services-bento">
        {s.items.map((item, i) => {
          const Mock = MOCKS[item.art]
          return (
            <li
              key={item.k}
              className={`services-card services-card-${item.art}`}
              style={{ '--d': `${0.3 + i * 0.16}s` }}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <span className="services-glow" aria-hidden="true" />
              <span className="services-edge" aria-hidden="true" />

              <div className="services-copy">
                <div className="services-top">
                  <span className="services-num">{item.k}</span>
                  <span className="services-kind">{item.kind}</span>
                </div>
                <h3 className="services-name">{item.title}</h3>
                <p className="services-lead">{item.lead}</p>
                <p className="services-text">{item.text}</p>
                <ul className="services-tags">
                  {item.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                {item.price && (
                  <div className="services-price">
                    <small>{s.priceLabel}</small>
                    <div className="services-price-opts">
                      {item.price.map((p) => (
                        <div key={p.amount} className="services-price-opt">
                          <strong>
                            {p.from && s.fromBefore && <i>{s.fromBefore}</i>}
                            <b>{p.amount}</b>
                            <span>₾</span>
                            {p.from && s.fromAfter && <i>{s.fromAfter}</i>}
                          </strong>
                          {p.note && <em>{p.note}</em>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <a
                  className="services-cta"
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`${s.waHello} ${item.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{s.cta}</span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg>
                  </i>
                </a>
              </div>

              <div className="services-stage">
                <Mock />
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
