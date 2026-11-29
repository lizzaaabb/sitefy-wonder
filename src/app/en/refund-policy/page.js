import LegalPage, { legalMetadata } from '@/components/Legal/LegalPage'

export const metadata = legalMetadata('en', 'refund')

export default function Page() {
  return <LegalPage lang="en" doc="refund" />
}
