import type { Metadata } from 'next'
import GuidesSection from '@/components/home/GuidesSection'

export const metadata: Metadata = {
  title: "Sign Buyer's Guides | Sign Zone Dallas–Fort Worth",
  description:
    'Learn how to choose a sign, understand landlord requirements, and navigate permits for your North Texas business.',
  alternates: {
    canonical: '/guides',
  },
  openGraph: {
    title: "Commercial Sign Buyer's Guides | Sign Zone DFW",
    description:
      'Compare sign types and learn about municipal permits, landlord requirements, and visibility.',
    url: 'https://www.signzoneusa.com/guides',
  },
}

export default function Page() {
  return <GuidesSection asH1={true} />
}
