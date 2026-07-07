'use client'
import Image from 'next/image'
import { useState } from 'react'
import clsx from 'clsx'

// ── ListingGallery ────────────────────────────────────────────
export function ListingGallery({ photos, brand, model }: { photos: string[]; brand: string; model: string }) {
  const [current, setCurrent] = useState(0)
  const list = photos.length > 0 ? photos : ['/placeholder-box.jpg']

  return (
    <div className="relative bg-surface-secondary">
      <div className="relative h-72 md:h-[480px] overflow-hidden">
        {list[current] && (
          <Image
            src={list[current]}
            alt={`${brand} ${model} — photo ${current + 1}`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        )}

        {list.length > 1 && (
          <>
            <button
              onClick={() => setCurrent(p => (p - 1 + list.length) % list.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-card flex items-center justify-center hover:bg-white transition-colors"
              aria-label="Previous photo"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button
              onClick={() => setCurrent(p => (p + 1) % list.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-card flex items-center justify-center hover:bg-white transition-colors"
              aria-label="Next photo"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-caption px-3 py-1 rounded-full backdrop-blur-sm">
          {current + 1} / {list.length}
        </div>
      </div>

      {/* Thumbnails */}
      {list.length > 1 && (
        <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar">
          {list.map((src, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={clsx(
                'relative w-16 h-12 rounded-xl overflow-hidden shrink-0 transition-all',
                i === current ? 'ring-2 ring-brand' : 'opacity-60 hover:opacity-100',
              )}
              aria-label={`Photo ${i + 1}`}
              aria-current={i === current}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── ListingSpecs ──────────────────────────────────────────────
export function ListingSpecs({ listing }: { listing: { brand: string; model: string; volume?: number | null; maxSkis: number; maxLoad: number; compatibleBars: string[]; compatibleMounts: string[] } }) {
  const specs = [
    { label: 'Brand',           value: listing.brand },
    { label: 'Model',           value: listing.model },
    { label: 'Max skis',        value: `${listing.maxSkis} pairs` },
    { label: 'Max load',        value: `${listing.maxLoad} kg` },
    { label: 'Volume',          value: listing.volume ? `${listing.volume} l` : '—' },
  ]
  return (
    <section aria-labelledby="specs-title">
      <h2 id="specs-title" className="text-display-sm text-ink mb-5">Box specs</h2>
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {specs.map(({ label, value }) => (
          <div key={label} className="bg-surface-secondary rounded-2xl p-4">
            <dt className="text-caption text-ink-tertiary mb-1">{label}</dt>
            <dd className="text-body-md font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 space-y-3">
        <div>
          <p className="text-body-sm font-semibold text-ink mb-2">Compatible roof bars</p>
          <div className="flex flex-wrap gap-2">
            {listing.compatibleBars.map(b => <span key={b} className="badge-blue">{b}</span>)}
          </div>
        </div>
        <div>
          <p className="text-body-sm font-semibold text-ink mb-2">Mounting system</p>
          <div className="flex flex-wrap gap-2">
            {listing.compatibleMounts.map(m => <span key={m} className="badge-gray">{m}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── OwnerProfile ──────────────────────────────────────────────
export function OwnerProfile({ user, completedRentals }: { user: any; completedRentals: number }) {
  return (
    <section aria-labelledby="owner-title">
      <h2 id="owner-title" className="text-display-sm text-ink mb-5">Owner</h2>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-brand-light flex items-center justify-center text-brand font-bold text-xl shrink-0" aria-hidden="true">
          {user.name?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-body-lg font-semibold text-ink">{user.name ?? 'Owner'}</p>
            {user.idVerified && (
              <span className="badge-green" aria-label="Identity verified">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                Verified
              </span>
            )}
          </div>
          <p className="text-body-sm text-ink-tertiary">
            {completedRentals} completed rental{completedRentals !== 1 ? 's' : ''}
            {' · '}Member since {new Date(user.createdAt).getFullYear()}
          </p>
        </div>
      </div>
    </section>
  )
}
