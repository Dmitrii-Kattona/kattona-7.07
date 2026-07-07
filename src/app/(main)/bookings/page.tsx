'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { format } from 'date-fns'
import Image from 'next/image'
import clsx from 'clsx'

const STATUS_STYLES: Record<string, string> = {
  PENDING:   'badge-yellow',
  CONFIRMED: 'badge-blue',
  ACTIVE:    'badge-green',
  COMPLETED: 'badge-gray',
  CANCELLED: 'badge-gray',
  DISPUTED:  'bg-danger-light text-danger',
}

export default function BookingsPage() {
  const { data: session } = useSession()
  const [bookings, setBookings] = useState<any[]>([])
  const [role, setRole]         = useState<'renter' | 'owner'>('renter')
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    if (!session) return
    setLoading(true)
    fetch(`/api/bookings?role=${role}`)
      .then(r => r.json())
      .then(d => { setBookings(d.bookings ?? []); setLoading(false) })
  }, [session, role])

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-display-md text-ink mb-4">Sign in to view bookings</h1>
          <a href="/auth/login" className="btn-primary">Sign in</a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface-secondary">
      <div className="container-page py-10">
        <h1 className="text-display-md text-ink mb-6">My bookings</h1>

        {/* Role toggle */}
        <div className="flex gap-2 mb-8 bg-white rounded-2xl p-1.5 w-fit shadow-card">
          {(['renter', 'owner'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={clsx('px-5 py-2 rounded-xl text-body-sm font-medium transition-all', role === r ? 'bg-brand text-white shadow-sm' : 'text-ink-tertiary hover:text-ink')}
              aria-pressed={role === r}
            >
              {r === 'renter' ? 'As renter' : 'As owner'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-4">
            {[...Array(3)].map((_, i) => <SkeletonRow key={i} />)}
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-card">
            <p className="text-body-lg text-ink-tertiary mb-4">No bookings yet</p>
            {role === 'renter'
              ? <a href="/search" className="btn-primary">Find a roof box</a>
              : <a href="/list-your-box" className="btn-primary">List your box</a>
            }
          </div>
        ) : (
          <div className="grid gap-4">
            {bookings.map((b: any) => <BookingRow key={b.id} booking={b} role={role} />)}
          </div>
        )}
      </div>
    </div>
  )
}

function BookingRow({ booking: b, role }: { booking: any; role: string }) {
  return (
    <div className="bg-white rounded-3xl shadow-card p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center animate-fade-in">
      {/* Photo */}
      <div className="w-20 h-16 rounded-2xl bg-surface-secondary overflow-hidden shrink-0">
        {b.listing.photos[0]
          ? <Image src={b.listing.photos[0]} alt="" width={80} height={64} className="object-cover w-full h-full" />
          : <div className="w-full h-full flex items-center justify-center text-ink-tertiary text-xl" aria-hidden="true">📦</div>
        }
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="text-body-md font-semibold text-ink">{b.listing.brand} {b.listing.model}</span>
          <span className={clsx('text-caption px-2 py-0.5 rounded-full font-medium', STATUS_STYLES[b.status] ?? 'badge-gray')}>
            {b.status}
          </span>
        </div>
        <p className="text-body-sm text-ink-tertiary">
          {format(new Date(b.startDate), 'MMM d')} – {format(new Date(b.endDate), 'MMM d, yyyy')}
          {' · '}{b.listing.city.charAt(0) + b.listing.city.slice(1).toLowerCase()}
        </p>
        {role === 'owner' && b.renter && (
          <p className="text-caption text-ink-tertiary mt-0.5">Renter: {b.renter.name}</p>
        )}
      </div>

      {/* Price */}
      <div className="text-right shrink-0">
        <p className="text-body-lg font-semibold text-ink">€{b.totalPrice.toFixed(0)}</p>
        <p className="text-caption text-ink-tertiary">{role === 'owner' ? 'est. total — arrange directly' : 'arrange with owner'}</p>
      </div>

      {/* Action */}
      {b.status === 'CONFIRMED' && (
        <a href={`/booking/${b.id}`} className="btn-secondary btn-sm shrink-0">View details</a>
      )}
    </div>
  )
}

function SkeletonRow() {
  return (
    <div className="bg-white rounded-3xl p-5 flex gap-4 items-center animate-pulse shadow-card">
      <div className="w-20 h-16 rounded-2xl bg-surface-tertiary shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-surface-tertiary rounded-full w-1/3" />
        <div className="h-3 bg-surface-tertiary rounded-full w-1/2" />
      </div>
      <div className="h-6 w-16 bg-surface-tertiary rounded-full" />
    </div>
  )
}
