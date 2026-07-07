import type { Metadata } from 'next'
import { db } from '@/lib/db'
import { ListingCard } from '@/components/listing/ListingCard'
import { ROOF_BOX_BRANDS } from '@/types'

interface Props { params: { brand: string } }

// Don't try to call the DB at build time — generate statically from the
// known brand list instead. DB is only hit at request time.
export function generateStaticParams() {
  return ROOF_BOX_BRANDS.map(brand => ({ brand: brand.toLowerCase() }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brandName = params.brand.charAt(0).toUpperCase() + params.brand.slice(1)
  return {
    title: `Rent ${brandName} Roof Boxes in Helsinki`,
    description: `Find and rent ${brandName} roof boxes from local owners in Helsinki, Espoo, Vantaa and Kauniainen.`,
  }
}

export default async function BrandPage({ params }: Props) {
  const brandName = params.brand.charAt(0).toUpperCase() + params.brand.slice(1)

  let listings: any[] = []
  try {
    listings = await db.listing.findMany({
      where: { brand: { equals: brandName, mode: 'insensitive' }, status: 'ACTIVE' },
      include: {
        user: {
          select: {
            id: true, name: true, image: true,
            idVerified: true, phoneVerified: true, createdAt: true,
          },
        },
      },
      orderBy: { pricePerDay: 'asc' },
    })
  } catch {
    // DB not available (e.g. during build preview) — show empty state
  }

  return (
    <div className="min-h-screen bg-surface-secondary">
      <div className="bg-white border-b border-surface-tertiary py-10">
        <div className="container-page">
          <p className="text-overline text-brand mb-2">Roof box rental</p>
          <h1 className="text-display-lg text-ink">Rent a {brandName} Roof Box</h1>
          <p className="text-body-lg text-ink-tertiary mt-2">
            {listings.length} {brandName} box{listings.length !== 1 ? 'es' : ''} available in the Helsinki area
          </p>
        </div>
      </div>
      <div className="container-page py-10">
        {listings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-card">
            <p className="text-body-lg text-ink-tertiary mb-4">No {brandName} boxes listed yet.</p>
            <a href="/search" className="btn-primary">Browse all boxes</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {listings.map((l: any) => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </div>
    </div>
  )
}
