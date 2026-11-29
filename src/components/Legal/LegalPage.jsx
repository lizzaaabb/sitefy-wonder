// Refund / privacy page in one of the three languages
import SitefyMark from '@/components/SitefyMark/SitefyMark'
import { LANGUAGES } from '@/i18n/translations'
import { SLUGS } from '@/i18n/routes'
import { LEGAL, LEGAL_UPDATED } from '@/i18n/legal'
import { COMPANY } from '@/config/company'
import './Legal.css'

const PATHS = { refund: 'refund-policy', privacy: 'privacy' }

export function legalMetadata(lang, doc) {
  const d = LEGAL[lang][doc]
  const languages = Object.fromEntries(Object.entries(SLUGS).map(([c, s]) => [c, `/${s}/${PATHS[doc]}`]))
  return {
    metadataBase: new URL('https://sitefy.ge'),
    title: `${d.title} · Sitefy`,
    description: d.intro,
    alternates: { canonical: `/${SLUGS[lang]}/${PATHS[doc]}`, languages },
  }
}

export default function LegalPage({ lang, doc }) {
  const L = LEGAL[lang]
  const d = L[doc]
  const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'ltr'
  const other = doc === 'refund' ? 'privacy' : 'refund'
  const companyLines = [COMPANY.legalName, COMPANY.idCode, COMPANY.address].filter(Boolean)

  return (
    <main className="legal" lang={lang} dir={dir} data-lang={lang}>
      <div className="legal-glow" aria-hidden="true" />

      <header className="legal-top">
        <a className="legal-brand" href={`/${SLUGS[lang]}`} aria-label={L.home}>
          <SitefyMark className="legal-mark" gradient={false} title="" />
          <span dir="ltr">SITEFY</span>
        </a>
        <nav className="legal-langs" dir="ltr" aria-label="Language">
          {LANGUAGES.map((l) => (
            <a
              key={l.code}
              href={`/${SLUGS[l.code]}/${PATHS[doc]}`}
              lang={l.code}
              className={l.code === lang ? 'is-on' : ''}
              aria-current={l.code === lang ? 'page' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      <article className="legal-body">
        <p className="legal-eyebrow">
          <i aria-hidden="true" />
          {L.updated}: {LEGAL_UPDATED[lang]}
          <i aria-hidden="true" />
        </p>
        <h1 className="legal-title">{d.title}</h1>
        <p className="legal-intro">{d.intro}</p>

        {d.sections.map((s, i) => (
          <section key={s.h} className="legal-section">
            <h2>
              <span className="legal-num" dir="ltr">
                {String(i + 1).padStart(2, '0')}
              </span>
              {s.h}
            </h2>
            {s.p.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}

        {companyLines.length > 0 && (
          <section className="legal-section legal-company">
            <h2>{L.company}</h2>
            {companyLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </section>
        )}

        <nav className="legal-links">
          <a href={`/${SLUGS[lang]}/${PATHS[other]}`}>{L[other].title}</a>
          <a href={`/${SLUGS[lang]}`}>{L.home}</a>
        </nav>
      </article>
    </main>
  )
}
