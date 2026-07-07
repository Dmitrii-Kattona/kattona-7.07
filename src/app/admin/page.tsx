import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db'
import { AdminDashboard } from '@/components/admin/AdminDashboard'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  const role = (session?.user as any)?.role
  if (!role || !['ADMIN', 'MODERATOR'].includes(role)) redirect('/')

  try {
    const [userCount, listingCount, bookingCount, pendingListings, recentBookings] =
      await Promise.all([
        db.user.count(),
        db.listing.count({ where: { status: 'ACTIVE' } }),
        db.booking.count({ where: { status: { in: ['CONFIRMED', 'ACTIVE', 'COMPLETED'] } } }),
        db.listing.findMany({
          where: { status: 'PENDING' },
          include: { user: { select: { name: true, email: true } } },
          orderBy: { createdAt: 'desc' },
          take: 10,
        }),
        db.booking.findMany({
          include: {
            listing: { select: { brand: true, model: true } },
            renter:  { select: { name: true, email: true } },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        }),
      ])

    return (
      <AdminDashboard
        stats={{ userCount, listingCount, bookingCount }}
        pendingListings={JSON.parse(JSON.stringify(pendingListings))}
        recentBookings={JSON.parse(JSON.stringify(recentBookings))}
      />
    )
  } catch (err) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-display-sm text-ink mb-4">Database not available</h1>
          <p className="text-body-md text-ink-tertiary">Check that DATABASE_URL is set in your environment variables.</p>
        </div>
      </div>
    )
  }
}
