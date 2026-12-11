// Shared by the server and the browser (no server-only imports here)

// 2900 -> "2,900 ₾", 2900.5 -> "2,900.50 ₾" (same text on server and browser)
export function formatGel(value) {
  const n = Math.round((Number(value) || 0) * 100) / 100
  const [int, dec] = n.toFixed(2).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${grouped}${dec === '00' ? '' : `.${dec}`} ₾`
}

// Accepts 2900 / 2,900 / 2 900 / 2900.50 / 2900,50 / "2900 ₾"
export function parseAmount(value) {
  let s = String(value ?? '')
    .replace(/[\s₾]/g, '')
    .replace(/ლარი|gel/gi, '')
  if (s.includes(',') && s.includes('.')) s = s.replace(/,/g, '')
  else if (/^\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g, '')
  else s = s.replace(',', '.')
  const n = Number(s)
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN
}

// 'bnpl' (ნაწილ-ნაწილ) is switched off: only card + installment are offered
export const ALL_METHODS = ['card', 'loan']

export const METHOD_INFO = {
  card: {
    title: 'ბარათით',
    sub: 'სრული თანხა ერთიანად · Visa, Mastercard, Apple Pay',
    button: 'გადახდა',
  },
  bnpl: {
    title: 'ნაწილ-ნაწილ',
    sub: 'თანხა რამდენიმე თვეზე გადანაწილდება',
    button: 'გაგრძელება',
  },
  loan: {
    title: 'განვადება',
    sub: 'თვეების რაოდენობას ბანკის ფანჯარაში აირჩევ',
    button: 'განვადების მოთხოვნა',
  },
}

// How the bank says it was paid -> text for the admin
export const PAID_VIA = {
  card: 'ბარათით',
  apple_pay: 'Apple Pay',
  google_pay: 'Google Pay',
  bnpl: 'ნაწილ-ნაწილ',
  bog_loan: 'განვადება',
  bog_p2p: 'ბანკის აპით',
  bog_loyalty: 'ქულებით',
}
