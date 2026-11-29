import LegalPage, { legalMetadata } from '@/components/Legal/LegalPage'

export const metadata = legalMetadata('ka', 'refund')

export default function Page() {
  return <LegalPage lang="ka" doc="refund" />
}
