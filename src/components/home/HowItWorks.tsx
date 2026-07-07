// src/components/home/HowItWorks.tsx
export function HowItWorks() {
  const steps = [
    { n: '01', title: 'Browse boxes nearby',    body: 'See every available box in Helsinki, Espoo, Vantaa, and Kauniainen — sorted by distance, price, or rating.' },
    { n: '02', title: 'Check it fits your bars',body: 'Open a listing and answer two quick questions about your roof bars before booking.' },
    { n: '03', title: 'Send a request',         body: 'Test version: confirm the safety checklist and send a request. No payment is collected here.' },
    { n: '04', title: 'Pick up and go',         body: 'Meet the owner, take photos together. Return the same way. Deposit released within 24 hours.' },
  ]

  return (
    <section className="section bg-surface-secondary" id="how-it-works" aria-labelledby="how-title">
      <div className="container-page">
        <div className="text-center mb-14">
          <p className="text-overline text-brand mb-3">How it works</p>
          <h2 id="how-title" className="text-display-lg text-ink text-balance">Find a box in 60 seconds</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" role="list">
          {steps.map(s => (
            <div key={s.n} className="bg-white rounded-3xl p-7 shadow-card" role="listitem">
              <div className="text-4xl font-bold text-surface-tertiary mb-5 font-mono" aria-hidden="true">{s.n}</div>
              <h3 className="text-body-lg font-semibold text-ink mb-2">{s.title}</h3>
              <p className="text-body-sm text-ink-tertiary leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── TrustSection ──────────────────────────────────────────────
export function TrustSection() {
  const items = [
    { icon: '🛡️', title: 'Insurance on every rental',    body: 'Full damage cover is automatically included. Renters pay a €50 excess only if they caused damage.' },
    { icon: '✅', title: 'Verified owners',              body: 'Every owner completes email, phone, and photo verification. Listings are reviewed before going live.' },
    { icon: '🔧', title: 'Self-check before booking',    body: 'Tell us your roof bars in 30 seconds — we show whether this box\'s owner lists them as compatible.' },
    { icon: '📩', title: 'Direct arrangement',           body: 'Test version: no payments are processed here. The owner contacts you directly to arrange pickup and payment.' },
  ]

  return (
    <section className="section" aria-labelledby="trust-title">
      <div className="container-page">
        <div className="text-center mb-14">
          <p className="text-overline text-brand mb-3">Why Kattona</p>
          <h2 id="trust-title" className="text-display-lg text-ink text-balance">Built for trust</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" role="list">
          {items.map(item => (
            <div key={item.title} className="bg-surface-secondary rounded-3xl p-8" role="listitem">
              <div className="text-3xl mb-4" aria-hidden="true">{item.icon}</div>
              <h3 className="text-body-lg font-semibold text-ink mb-2">{item.title}</h3>
              <p className="text-body-sm text-ink-tertiary leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── OwnerCTA ──────────────────────────────────────────────────
export function OwnerCTA() {
  return (
    <section className="section bg-ink" aria-labelledby="owner-cta-title">
      <div className="container-page max-w-3xl text-center">
        <p className="text-overline text-brand mb-4">For owners</p>
        <h2 id="owner-cta-title" className="text-display-lg text-white mb-5 text-balance">
          Own a roof box?<br />Earn from it.
        </h2>
        <p className="text-body-lg text-white/60 mb-10 text-balance">
          List it in 3 minutes. Renters contact you directly to arrange pickup and payment — no platform fee in this test version.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/list-your-box" className="btn-primary btn-lg">
            List my roof box
          </a>
          <a href="/#how-it-works" className="btn-lg bg-white/10 text-white hover:bg-white/20 rounded-2xl px-8 py-4 font-semibold transition-colors">
            See how it works
          </a>
        </div>
      </div>
    </section>
  )
}

// ── FeaturedListings ──────────────────────────────────────────
import { ListingCard } from '@/components/listing/ListingCard'

const DEMO_LISTINGS: any[] = [
  {
    id: 'demo-1', brand: 'Thule', model: 'Motion XT XL', photos: [],
    pricePerDay: 20, city: 'HELSINKI', maxSkis: 6, maxLoad: 75,
    compatibleBars: ['Thule WingBar Evo', 'Thule SquareBar', 'OEM Aero Bars'],
    compatibleMounts: ['PowerClick'],
    _avgRating: 4.9, _reviewCount: 12, _distance: 1.2,
  },
  {
    id: 'demo-2', brand: 'Hapro', model: 'Traxer 6.6', photos: [],
    pricePerDay: 15, city: 'ESPOO', maxSkis: 4, maxLoad: 50,
    compatibleBars: ['Thule WingBar Evo', 'OEM Square Bars'],
    compatibleMounts: ['Universal Clamp'],
    _avgRating: 4.6, _reviewCount: 8, _distance: 3.1,
  },
  {
    id: 'demo-3', brand: 'Thule', model: 'Motion XT XXL', photos: [],
    pricePerDay: 25, city: 'VANTAA', maxSkis: 7, maxLoad: 75,
    compatibleBars: ['Thule WingBar Evo', 'Thule ProBar', 'OEM Aero Bars'],
    compatibleMounts: ['PowerClick', 'FastGrip'],
    _avgRating: 5.0, _reviewCount: 3, _distance: 4.8,
  },
]

export function FeaturedListings() {
  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container-page">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-overline text-brand mb-2">Available now</p>
            <h2 id="featured-title" className="text-display-lg text-ink">Boxes near Helsinki</h2>
          </div>
          <a href="/search" className="btn-ghost hidden sm:inline-flex">View all →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DEMO_LISTINGS.map(l => <ListingCard key={l.id} listing={l} />)}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <a href="/search" className="btn-secondary">View all available boxes</a>
        </div>
      </div>
    </section>
  )
}
