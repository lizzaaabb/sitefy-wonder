import './payment.css'

// Private pages: only people with the link can open them, search engines stay out
export const metadata = {
  title: 'გადახდა · Sitefy',
  robots: { index: false, follow: false },
}

export const viewport = { themeColor: '#000000' }

export default function PaymentLayout({ children }) {
  return children
}
