import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'
import type { City } from '@prisma/client'

// ── GET /api/boxes ────────────────────────────────────────────
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const city      = searchParams.get('city') as City | null
  const startDate = searchParams.get('start')
  const endDate   = searchParams.get('end')
  const sort      = searchParams.get('sort') ?? 'distance'
  const bars      = searchParams.getAll('bars')

  try {
    const where: any = { status: 'ACTIVE' }
    if (city) where.city = city

    const listings = await db.listing.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, image: true, idVerified: true, phoneVerified: true, createdAt: true } },
        bookings: {
          where: { status: { in: ['CONFIRMED', 'ACTIVE'] } },
          select: { startDate: true, endDate: true },
        },
        _count: { select: { bookings: true } },
      },
    })

    // Filter by date availability
    let filtered = listings.filter(l => {
      if (!startDate || !endDate) return true
      const reqStart = new Date(startDate)
      const reqEnd   = new Date(endDate)
      const conflict = l.bookings.some(b =>
        b.startDate < reqEnd && b.endDate > reqStart
      )
      return !conflict
    })

    // Filter by bar compatibility
    if (bars.length > 0) {
      filtered = filtered.filter(l => {
        if (bars.includes('Other / Unknown')) return true
        return bars.some(b => l.compatibleBars.includes(b))
      })
    }

    // Compute aggregate rating from reviews
    const listingIds = filtered.map(l => l.id)
    const reviews = listingIds.length > 0
      ? await db.review.findMany({
          where: { booking: { listingId: { in: listingIds } } },
          select: { booking: { select: { listingId: true } }, rating: true },
        })
      : []

    const ratingMap = new Map<string, { sum: number; count: number }>()
    for (const r of reviews) {
      const id = r.booking.listingId
      const cur = ratingMap.get(id) ?? { sum: 0, count: 0 }
      ratingMap.set(id, { sum: cur.sum + r.rating, count: cur.count + 1 })
    }

    const enriched = filtered.map(l => {
      const rt = ratingMap.get(l.id)
      return {
        ...l,
        bookings: undefined,
        _count: undefined,
        _avgRating:    rt ? rt.sum / rt.count : null,
        _reviewCount:  rt?.count ?? 0,
      }
    })

    // Sort
    const sorted = [...enriched].sort((a, b) => {
      if (sort === 'price_asc')  return a.pricePerDay - b.pricePerDay
      if (sort === 'price_desc') return b.pricePerDay - a.pricePerDay
      if (sort === 'rating')     return (b._avgRating ?? 0) - (a._avgRating ?? 0)
      return 0 // distance — frontend handles geo sort
    })

    return NextResponse.json({ listings: sorted })
  } catch (err) {
    console.error('GET /api/boxes error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// ── POST /api/boxes ───────────────────────────────────────────
const CreateListingSchema = z.object({
  brand:            z.string().min(1),
  model:            z.string().min(1),
  volume:           z.number().nullable().optional(),
  maxSkis:          z.number().min(1).max(10),
  maxLoad:          z.number().min(5).max(200),
  compatibleBars:   z.array(z.string()).min(1),
  compatibleMounts: z.array(z.string()).min(1),
  pricePerDay:      z.number().min(1).max(500),
  photos:           z.array(z.string()),
  city:             z.enum(['HELSINKI', 'ESPOO', 'VANTAA', 'KAUNIAINEN']),
  lat:              z.number().optional().default(60.1699),
  lng:              z.number().optional().default(24.9384),
  availability:     z.object({ blocked: z.array(z.string()) }).optional().default({ blocked: [] }),
})

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const userId = (session.user as any).id
  const body   = await req.json()

  const parsed = CreateListingSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten() }, { status: 422 })
  }

  const data = parsed.data

  try {
    const listing = await db.listing.create({
      data: {
        userId,
        brand:            data.brand,
        model:            data.model,
        volume:           data.volume ?? null,
        maxSkis:          data.maxSkis,
        maxLoad:          data.maxLoad,
        compatibleBars:   data.compatibleBars,
        compatibleMounts: data.compatibleMounts,
        pricePerDay:      data.pricePerDay,
        photos:           data.photos,
        city:             data.city as City,
        lat:              data.lat,
        lng:              data.lng,
        availability:     data.availability,
        status:           'PENDING',
      },
    })
    return NextResponse.json({ listing }, { status: 201 })
  } catch (err) {
    console.error('POST /api/boxes error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
