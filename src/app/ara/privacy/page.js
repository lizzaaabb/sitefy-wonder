import LegalPage, { legalMetadata } from '@/components/Legal/LegalPage'

export const metadata = legalMetadata('ar', 'privacy')

export default function Page() {
  return <LegalPage lang="ar" doc="privacy" />
}
