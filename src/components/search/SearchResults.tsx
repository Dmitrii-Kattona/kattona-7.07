'use client'
import { useEffect, useState } from 'react'
import { useSearchStore } from '@/store/searchStore'
import { ListingCard } from '@/components/listing/ListingCard'
import type { BoxListing, City } from '@/types'

const SORT_OPTIONS = [
  { value: 'distance', label: 'Distance' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top rated' },
] as const

interface Props {
  city: City | null
  startDate: string | null
  endDate: string | null
  sort: string
}

export function SearchResults({ city, startDate, endDate, sort: initialSort }: Props) {
  const { sort, setSort } = useSearchStore()
  const [listings, setListings] = useState<BoxListing[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true)
      const params = new URLSearchParams()
      if (city)      params.set('city', city)
      if (startDate) params.set('start', startDate)
      if (endDate)   params.set('end', endDate)
      if (sort)      params.set('sort', sort)

      const res = await fetch(`/api/boxes?${params}`)
      const data = await res.json()
      setListings(data.listings ?? [])
      setLoading(false)
    }
    fetchListings()
  }, [city, startDate, endDate, sort])

  return (
    <div className="container-page py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-display-sm text-ink">
            {loading ? 'Searching…' : `${listings.length} box${listings.length !== 1 ? 'es' : ''} available`}
          </h1>
          {city && <p className="text-body-sm text-ink-tertiary mt-1">{city.charAt(0) + city.slice(1).toLowerCase()}{startDate ? ` · ${startDate}` : ''}</p>}
        </div>

        <select
          value={sort}
          onChange={e => setSort(e.target.value as any)}
          className="input text-body-sm py-2 px-3 w-auto"
          aria-label="Sort results"
        >
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <p className="text-body-sm text-ink-tertiary mb-6 max-w-lg">
        Compatibility with your roof bars is checked when you open a listing — Kattona doesn't pre-filter by car.
      </p>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : listings.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {listings.map(l => <ListingCard key={l.id} listing={l} />)}
        </div>
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 bg-surface-tertiary rounded-2xl flex items-center justify-center mb-4" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink-tertiary">
          <rect x="2" y="7" width="20" height="14" rx="3"/><path d="M16 3H8L2 7h20l-6-4z"/>
        </svg>
      </div>
      <h2 className="text-display-sm text-ink mb-2">No boxes available</h2>
      <p className="text-body-md text-ink-tertiary max-w-sm">
        No boxes found for these dates. Try adjusting your dates or searching across all 4 cities.
      </p>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="h-52 bg-surface-tertiary" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-surface-tertiary rounded-full w-1/3" />
        <div className="h-5 bg-surface-tertiary rounded-full w-2/3" />
        <div className="h-3 bg-surface-tertiary rounded-full w-1/2" />
        <div className="h-8 bg-surface-tertiary rounded-full w-1/3 mt-4" />
      </div>
    </div>
  )
}
