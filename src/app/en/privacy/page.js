import LegalPage, { legalMetadata } from '@/components/Legal/LegalPage'

export const metadata = legalMetadata('en', 'privacy')

export default function Page() {
  return <LegalPage lang="en" doc="privacy" />
}
