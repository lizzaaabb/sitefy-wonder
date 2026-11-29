'use client'

import { deleteLink, setLinkActive } from './actions'
import ShareButtons from './ShareButtons'

const STATUS = {
  open: { text: 'მოლოდინში', cls: 'is-open' },
  paid: { text: 'გადახდილია', cls: 'is-paid' },
  cancelled: { text: 'გაუქმებული', cls: 'is-off' },
}

export default function LinkRow({ row, origin }) {
  const url = `${origin}/payment/${row.code}`
  const st = STATUS[row.status] || STATUS.open

  return (
    <li className={`adm-item ${st.cls}`}>
      <div className="adm-item-head">
        <div className="adm-item-main">
          <p className="adm-item-service">{row.service}</p>
          <p className="adm-item-meta">
            {row.client && <span>{row.client}</span>}
            <span>{row.created}</span>
          </p>
        </div>
        <div className="adm-item-side">
          <p className="adm-item-amount">{row.amountText}</p>
          <span className={`adm-pill ${st.cls}`}>{st.text}</span>
        </div>
      </div>

      {row.status === 'paid' && (
        <p className="adm-note adm-note-ok">
          გადაიხადა {row.paid}
          {row.paidVia && ` · ${row.paidVia}`}
        </p>
      )}
      {row.lastFailed && <p className="adm-note adm-note-bad">ბოლო მცდელობა ვერ შედგა</p>}
      {row.started && <p className="adm-note">კლიენტმა გადახდა დაიწყო</p>}

      <div className="adm-item-actions">
        {row.status === 'open' && <ShareButtons url={url} service={row.service} amountText={row.amountText} />}

        <div className="adm-item-manage">
          {row.status !== 'paid' && (
            <form action={setLinkActive}>
              <input type="hidden" name="id" value={row.id} />
              <input type="hidden" name="active" value={row.status === 'open' ? '0' : '1'} />
              <button className="adm-link">{row.status === 'open' ? 'გაუქმება' : 'აქტივაცია'}</button>
            </form>
          )}
          <form
            action={deleteLink}
            onSubmit={(e) => {
              if (!confirm(`წავშალო "${row.service}"?`)) e.preventDefault()
            }}
          >
            <input type="hidden" name="id" value={row.id} />
            <button className="adm-link adm-link-danger">წაშლა</button>
          </form>
        </div>
      </div>
    </li>
  )
}
