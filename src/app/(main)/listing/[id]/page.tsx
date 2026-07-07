import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { db } from '@/lib/db'
import { ListingGallery } from '@/components/listing/ListingGallery'
import { ListingSpecs } from '@/components/listing/ListingSpecs'
import { OwnerProfile } from '@/components/listing/OwnerProfile'
import { BookingWidget } from '@/components/booking/BookingWidget'

interface Props { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListing(params.id)
  if (!listing) return { title: 'Listing not found' }
  return {
    title: `Rent ${listing.brand} ${listing.model} in ${listing.city.charAt(0) + listing.city.slice(1).toLowerCase()}`,
    description: `${listing.brand} ${listing.model} · ${listing.maxSkis} pairs of skis · €${listing.pricePerDay}/day`,
    openGraph: { images: listing.photos[0] ? [listing.photos[0]] : [] },
  }
}

async function getListing(id: string) {
  try {
    const listing = await db.listing.findUnique({
      where: { id, status: 'ACTIVE' },
      include: {
        user: true,
        bookings: { where: { status: { in: ['CONFIRMED', 'ACTIVE'] } }, select: { startDate: true, endDate: true } },
        _count: { select: { bookings: true } },
      },
    })
    return listing
  } catch { return null }
}

export default async function ListingPage({ params }: Props) {
  const listing = await getListing(params.id)
  if (!listing) notFound()

  // Structured data
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${listing.brand} ${listing.model}`,
    description: `Roof box rental in ${listing.city}. Max ${listing.maxSkis} pairs of skis.`,
    image: listing.photos[0],
    offers: {
      '@type': 'Offer',
      price: listing.pricePerDay,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
  }

  const blockedDates = (listing.availability as any)?.blocked ?? []

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <div className="min-h-screen bg-white">
        {/* Gallery */}
        <ListingGallery photos={listing.photos} brand={listing.brand} model={listing.model} />

        <div className="container-page py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Left: main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title */}
              <div>
                <p className="text-body-sm text-ink-tertiary mb-1">
                  {listing.brand} · {listing.city.charAt(0) + listing.city.slice(1).toLowerCase()}
                </p>
                <h1 className="text-display-md text-ink">{listing.model}</h1>
              </div>

              {/* Specs */}
              <div className="divider" />
              <ListingSpecs listing={listing} />

              {/* Owner */}
              <div className="divider" />
              <OwnerProfile user={listing.user} completedRentals={listing._count.bookings} />

              {/* Legal notice */}
              <div className="divider" />
              <div className="bg-surface-secondary rounded-2xl p-5">
                <p className="text-body-sm font-semibold text-ink mb-2">⚠️ Important</p>
                <p className="text-body-sm text-ink-tertiary leading-relaxed">
                  Kattona is a digital marketplace only. You are responsible for installing the roof box correctly.
                  You must own compatible roof bars. Kattona does not guarantee compatibility and accepts no liability
                  for installation errors or resulting damage.
                </p>
              </div>
            </div>

            {/* Right: booking widget */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <BookingWidget
                  listingId={listing.id}
                  pricePerDay={listing.pricePerDay}
                  blockedDates={blockedDates}
                  maxSkis={listing.maxSkis}
                  maxLoad={listing.maxLoad}
                  compatibleBars={listing.compatibleBars}
                  compatibleMounts={listing.compatibleMounts}
                  ownerName={listing.user.name ?? 'Owner'}
                  ownerEmail={listing.user.email}
                  ownerPhone={listing.user.phone}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
