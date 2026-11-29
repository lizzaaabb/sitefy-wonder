import LegalPage, { legalMetadata } from '@/components/Legal/LegalPage'

export const metadata = legalMetadata('ar', 'refund')

export default function Page() {
  return <LegalPage lang="ar" doc="refund" />
}
