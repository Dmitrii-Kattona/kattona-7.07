import type { Metadata } from 'next'
import { SearchResults } from '@/components/search/SearchResults'
import type { City } from '@/types'

export const metadata: Metadata = {
  title: 'Find a Roof Box',
  description: 'Available roof boxes in Helsinki, Espoo, Vantaa and Kauniainen.',
}

interface Props {
  searchParams: { city?: string; start?: string; end?: string; sort?: string }
}

export default function SearchPage({ searchParams }: Props) {
  return (
    <div className="min-h-screen bg-surface-secondary">
      <SearchResults
        city={(searchParams.city as City) ?? null}
        startDate={searchParams.start ?? null}
        endDate={searchParams.end ?? null}
        sort={(searchParams.sort as any) ?? 'distance'}
      />
    </div>
  )
}
