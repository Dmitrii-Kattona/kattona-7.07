'use client'
import { useState } from 'react'
import { format } from 'date-fns'
import clsx from 'clsx'

interface Props {
  stats: { userCount: number; listingCount: number; bookingCount: number }
  pendingListings: any[]
  recentBookings: any[]
}

export function AdminDashboard({ stats, pendingListings, recentBookings }: Props) {
  const [tab, setTab] = useState<'overview' | 'listings' | 'bookings'>('overview')
  const [listings, setListings] = useState(pendingListings)
  const [actioning, setActioning] = useState<string | null>(null)

  const handleListing = async (id: string, action: 'ACTIVE' | 'REJECTED') => {
    setActioning(id)
    await fetch(`/api/admin/listings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: action }),
    })
    setListings(l => l.filter(x => x.id !== id))
    setActioning(null)
  }

  return (
    <div className="min-h-screen bg-surface-secondary">
      <div className="bg-white border-b border-surface-tertiary">
        <div className="container-page py-6">
          <h1 className="text-display-md text-ink mb-1">Admin Panel</h1>
          <p className="text-body-sm text-ink-tertiary">Kattona platform management</p>
        </div>
      </div>

      <div className="container-page py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total users',      value: stats.userCount,   icon: '👤' },
            { label: 'Active listings',  value: stats.listingCount, icon: '📦' },
            { label: 'Total bookings',   value: stats.bookingCount, icon: '📅' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-3xl p-6 shadow-card">
              <div className="text-2xl mb-2" aria-hidden="true">{s.icon}</div>
              <div className="text-display-md text-ink font-bold">{s.value}</div>
              <div className="text-caption text-ink-tertiary">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-2xl p-1.5 w-fit shadow-card">
          {(['overview', 'listings', 'bookings'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={clsx('px-5 py-2 rounded-xl text-body-sm font-medium capitalize transition-all', tab === t ? 'bg-brand text-white' : 'text-ink-tertiary hover:text-ink')}
              aria-pressed={tab === t}
            >
              {t === 'listings' ? `Pending (${listings.length})` : t}
            </button>
          ))}
        </div>

        {/* Pending listings */}
        {tab === 'listings' && (
          <div className="space-y-4">
            <h2 className="text-display-sm text-ink">Pending listings</h2>
            {listings.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center shadow-card">
                <p className="text-body-lg text-ink-tertiary">All listings reviewed ✓</p>
              </div>
            ) : listings.map(l => (
              <div key={l.id} className="bg-white rounded-3xl p-5 shadow-card flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex-1">
                  <p className="text-body-md font-semibold text-ink">{l.brand} {l.model}</p>
                  <p className="text-body-sm text-ink-tertiary">{l.city} · €{l.pricePerDay}/day · by {l.user?.name}</p>
                  <p className="text-caption text-ink-tertiary">{format(new Date(l.createdAt), 'MMM d, yyyy HH:mm')}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => handleListing(l.id, 'ACTIVE')}
                    disabled={actioning === l.id}
                    className="btn-primary btn-sm"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleListing(l.id, 'REJECTED')}
                    disabled={actioning === l.id}
                    className="btn-danger btn-sm"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Recent bookings */}
        {tab === 'bookings' && (
          <div className="space-y-4">
            <h2 className="text-display-sm text-ink">Recent bookings</h2>
            {recentBookings.map((b: any) => (
              <div key={b.id} className="bg-white rounded-3xl p-5 shadow-card flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="flex-1">
                  <p className="text-body-md font-semibold text-ink">{b.listing.brand} {b.listing.model}</p>
                  <p className="text-body-sm text-ink-tertiary">
                    {format(new Date(b.startDate), 'MMM d')} – {format(new Date(b.endDate), 'MMM d')}
                    {' · '}{b.renter?.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-body-md font-semibold text-ink">€{b.totalPrice}</p>
                  <span className="badge-gray">{b.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'overview' && (
          <div className="bg-white rounded-3xl p-8 shadow-card">
            <h2 className="text-display-sm text-ink mb-4">Platform overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm text-ink-tertiary">
              <p>🟢 Platform status: <strong className="text-success">Operational (test mode)</strong></p>
              <p>🌍 Active cities: Helsinki, Espoo, Vantaa, Kauniainen</p>
              <p>💳 Payments: <strong className="text-ink">Manual — arranged between owner & renter</strong></p>
              <p>🔑 Sign-in: <strong className="text-ink">Email magic link only</strong></p>
              <p>⚖️ Legal: Draft documents — not lawyer-reviewed</p>
              <p>🔒 No vehicle or payment data collected</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
