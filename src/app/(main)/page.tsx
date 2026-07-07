import type { Metadata } from 'next'
import { HeroSearch } from '@/components/search/HeroSearch'
import { HowItWorks } from '@/components/home/HowItWorks'
import { TrustSection } from '@/components/home/TrustSection'
import { OwnerCTA } from '@/components/home/OwnerCTA'
import { FeaturedListings } from '@/components/home/FeaturedListings'

export const metadata: Metadata = {
  title: 'Kattona – Rent a Roof Box in Helsinki',
  description: 'Find a compatible roof box in 60 seconds. Rent from trusted local owners in Helsinki, Espoo, Vantaa and Kauniainen.',
}

export default function HomePage() {
  return (
    <>
      <HeroSearch />
      <HowItWorks />
      <FeaturedListings />
      <TrustSection />
      <OwnerCTA />
    </>
  )
}
