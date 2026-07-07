import Link from 'next/link'
import Image from 'next/image'
import type { BoxListing } from '@/types'
import clsx from 'clsx'

interface Props {
  listing: BoxListing
}

export function ListingCard({ listing }: Props) {
  return (
    <Link href={`/listing/${listing.id}`} className="card-hover group block">
      {/* Image */}
      <div className="relative h-52 bg-surface-secondary overflow-hidden">
        {listing.photos[0] ? (
          <Image
            src={listing.photos[0]}
            alt={`${listing.brand} ${listing.model} roof box`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <PlaceholderImage brand={listing.brand} />
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="text-caption text-ink-tertiary mb-0.5">{listing.brand}</p>
        <h3 className="text-body-lg font-semibold text-ink mb-2">{listing.model}</h3>

        <div className="flex flex-wrap gap-3 text-body-sm text-ink-tertiary mb-4">
          <span className="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {listing.city.charAt(0) + listing.city.slice(1).toLowerCase()}
            {listing._distance != null && ` · ${listing._distance.toFixed(1)} km`}
          </span>
          <span className="flex items-center gap-1">
            🎿 {listing.maxSkis} pairs
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-display-sm text-ink">€{listing.pricePerDay}</span>
            <span className="text-body-sm text-ink-tertiary"> / day</span>
          </div>

          {listing._reviewCount ? (
            <div className="flex items-center gap-1 text-body-sm text-ink-tertiary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B" stroke="none" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>{listing._avgRating?.toFixed(1)} ({listing._reviewCount})</span>
            </div>
          ) : (
            <span className="text-caption text-ink-tertiary">New</span>
          )}
        </div>
      </div>
    </Link>
  )
}

function PlaceholderImage({ brand }: { brand: string }) {
  const colors: Record<string, string> = {
    Thule: 'bg-blue-50', Hapro: 'bg-green-50', Yakima: 'bg-yellow-50',
  }
  return (
    <div className={clsx('w-full h-full flex items-center justify-center', colors[brand] ?? 'bg-surface-secondary')}>
      <svg width="64" height="40" viewBox="0 0 80 40" fill="none" aria-hidden="true">
        <rect x="4" y="10" width="72" height="22" rx="8" fill="#CBD5E1" opacity=".6"/>
        <rect x="4" y="10" width="72" height="10" rx="8" fill="#94A3B8" opacity=".6"/>
        <rect x="28" y="24" width="24" height="8" rx="3" fill="#CBD5E1" opacity=".6"/>
      </svg>
    </div>
  )
}
