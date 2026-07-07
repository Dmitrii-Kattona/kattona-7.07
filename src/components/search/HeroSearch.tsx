'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSearchStore } from '@/store/searchStore'
import { DateRangePicker } from '@/components/search/DateRangePicker'
import { CitySelect } from '@/components/search/CitySelect'
import type { City } from '@/types'

export function HeroSearch() {
  const router = useRouter()
  const { city, setCity, startDate, endDate, setDates } = useSearchStore()
  const [loading, setLoading] = useState(false)

  const handleSearch = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (city)      params.set('city', city)
    if (startDate) params.set('start', startDate)
    if (endDate)   params.set('end', endDate)
    router.push(`/search?${params.toString()}`)
  }

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink-secondary/90 to-ink" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1519619091416-f5d671ea5c5e?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full container-page py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
          <span className="text-caption text-white/80 tracking-wider uppercase">Helsinki · Espoo · Vantaa · Kauniainen</span>
        </div>

        <h1 className="text-display-xl text-white text-balance mb-5 max-w-3xl">
          Rent a Roof Box<br />from People Near You.
        </h1>
        <p className="text-body-lg text-white/70 max-w-xl mb-12 text-balance">
          Browse boxes nearby. Check it fits your roof bars in 30 seconds when you book.
        </p>

        <div className="w-full max-w-xl bg-white rounded-3xl p-6 shadow-modal">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <CitySelect value={city} onChange={(c: City | null) => setCity(c)} />
              <DateRangePicker startDate={startDate} endDate={endDate} onChange={setDates} />
            </div>

            <button
              onClick={handleSearch}
              disabled={loading}
              className="btn-primary btn-lg w-full mt-1 gap-3"
              aria-label="Search for available roof boxes"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              {loading ? 'Searching…' : 'Find a Roof Box'}
            </button>
          </div>
        </div>

        <p className="mt-6 text-body-sm text-white/50">
          Own a roof box?{' '}
          <a href="/list-your-box" className="text-white/80 underline underline-offset-2 hover:text-white transition-colors">
            Earn with it →
          </a>
        </p>
      </div>
    </section>
  )
}
