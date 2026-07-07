'use client'
import { useState } from 'react'
import { useSession, signIn } from 'next-auth/react'
import { differenceInCalendarDays, parseISO } from 'date-fns'
import { SAFETY_CHECKLIST } from '@/types'
import { useSearchStore } from '@/store/searchStore'
import { CompatibilityCheck } from '@/components/booking/CompatibilityCheck'
import clsx from 'clsx'

type Step = 'compat' | 'dates' | 'safety' | 'auth' | 'confirmed'

interface Props {
  listingId: string
  pricePerDay: number
  blockedDates: string[]
  maxSkis: number
  maxLoad: number
  compatibleBars: string[]
  compatibleMounts: string[]
  ownerName: string
  ownerEmail: string
  ownerPhone?: string | null
}

export function BookingWidget({
  listingId, pricePerDay, blockedDates, maxSkis, maxLoad,
  compatibleBars, compatibleMounts, ownerName, ownerEmail, ownerPhone,
}: Props) {
  const { data: session } = useSession()
  const { startDate, endDate, setDates } = useSearchStore()

  const [step, setStep] = useState<Step>('compat')
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const today = new Date().toISOString().split('T')[0]
  const days = startDate && endDate
    ? Math.max(1, differenceInCalendarDays(parseISO(endDate), parseISO(startDate)))
    : 0
  const subtotal = pricePerDay * days

  const allChecked = SAFETY_CHECKLIST.every(i => checked.has(i.id))

  const toggleCheck = (id: string) => {
    setChecked(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const handleReserve = () => {
    if (!startDate || !endDate) { setError('Please select dates.'); return }
    setError('')
    setStep('safety')
  }

  const handleSafetyNext = () => {
    if (!allChecked) return
    if (!session) { setStep('auth'); return }
    submitBookingRequest()
  }

  const submitBookingRequest = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listingId, startDate, endDate, safetyConfirmed: true }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Booking request failed')
      setStep('confirmed')
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  // ── Confirmed (test-mode request sent) ──────────────────────
  if (step === 'confirmed') {
    return (
      <div className="bg-white rounded-3xl shadow-card p-6 space-y-5 animate-fade-in">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-warning-light rounded-full flex items-center justify-center mx-auto" aria-hidden="true">
            <span className="text-2xl">📩</span>
          </div>
          <h2 className="text-display-sm text-ink">Booking request sent!</h2>
          <p className="text-body-sm text-ink-tertiary">
            This is a test version — payment happens directly between you and the owner. They'll contact you within 24 hours to arrange pickup and payment.
          </p>
        </div>

        <div className="bg-surface-secondary rounded-2xl p-4 space-y-2 text-body-sm text-left">
          <div className="flex justify-between"><span className="text-ink-tertiary">Dates</span><span className="font-medium">{startDate} → {endDate}</span></div>
          <div className="flex justify-between"><span className="text-ink-tertiary">Owner</span><span className="font-medium">{ownerName}</span></div>
          <div className="flex justify-between"><span className="text-ink-tertiary">Est. total</span><span className="font-medium">€{subtotal.toFixed(2)} (arrange directly)</span></div>
        </div>

        <div className="bg-brand-light rounded-2xl p-4 space-y-1.5">
          <p className="text-body-sm font-semibold text-brand">Owner contact</p>
          <p className="text-body-sm text-brand/90">✉️ {ownerEmail}</p>
          {ownerPhone && <p className="text-body-sm text-brand/90">📞 {ownerPhone}</p>}
        </div>

        <div className="flex gap-3">
          <a href="/bookings" className="btn-secondary flex-1 text-center">View my bookings</a>
          <a href="/" className="btn-primary flex-1 text-center">Back to home</a>
        </div>
      </div>
    )
  }

  // ── Step 0: compatibility self-check ────────────────────────
  if (step === 'compat') {
    return (
      <div className="space-y-4">
        <div className="bg-white rounded-3xl shadow-card p-6">
          <div className="flex items-end gap-1 mb-1">
            <span className="text-display-md text-ink">€{pricePerDay}</span>
            <span className="text-body-sm text-ink-tertiary pb-1">/ day</span>
          </div>
          <p className="text-caption text-ink-tertiary">🎿 Max {maxSkis} pairs · ⚖️ Max {maxLoad} kg</p>
        </div>
        <CompatibilityCheck
          listingBars={compatibleBars}
          listingMounts={compatibleMounts}
          onConfirmed={() => setStep('dates')}
          onCancel={() => window.history.back()}
        />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl shadow-card overflow-hidden">
      <div className="p-6 border-b border-surface-tertiary flex items-center justify-between">
        <div>
          <div className="flex items-end gap-1">
            <span className="text-display-md text-ink">€{pricePerDay}</span>
            <span className="text-body-sm text-ink-tertiary pb-1">/ day</span>
          </div>
          <p className="text-caption text-ink-tertiary mt-1">🎿 Max {maxSkis} pairs · ⚖️ Max {maxLoad} kg</p>
        </div>
        {step !== 'dates' && (
          <button onClick={() => setStep('compat')} className="text-caption text-ink-tertiary underline">Re-check fit</button>
        )}
      </div>

      <div className="p-6 space-y-4">

        {(step === 'dates' || step === 'safety') && (
          <>
            <div>
              <label className="label" htmlFor="bw-from">Pick up</label>
              <input id="bw-from" type="date" min={today} value={startDate ?? ''} onChange={e => setDates(e.target.value, endDate)} className="input" />
            </div>
            <div>
              <label className="label" htmlFor="bw-to">Return</label>
              <input id="bw-to" type="date" min={startDate ?? today} value={endDate ?? ''} onChange={e => setDates(startDate, e.target.value)} className="input" />
            </div>
          </>
        )}

        {days > 0 && (
          <div className="bg-surface-secondary rounded-2xl p-4 space-y-2 text-body-sm">
            <div className="flex justify-between"><span className="text-ink-tertiary">€{pricePerDay} × {days} day{days !== 1 ? 's' : ''}</span><span>€{subtotal.toFixed(2)}</span></div>
            <p className="text-caption text-ink-tertiary pt-1">Test version — no payment is collected here. You'll arrange payment directly with the owner.</p>
          </div>
        )}

        {step === 'safety' && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-body-sm font-semibold text-ink">Before you send a request, confirm all of the following:</p>
            <fieldset>
              <legend className="sr-only">Safety checklist</legend>
              <div className="space-y-2.5">
                {SAFETY_CHECKLIST.map(item => (
                  <label key={item.id} className={clsx(
                    'flex items-start gap-3 p-3.5 rounded-xl cursor-pointer transition-colors',
                    checked.has(item.id) ? 'bg-success-light' : 'bg-surface-secondary hover:bg-surface-tertiary',
                  )}>
                    <input
                      type="checkbox"
                      checked={checked.has(item.id)}
                      onChange={() => toggleCheck(item.id)}
                      className="mt-0.5 accent-brand w-4 h-4 shrink-0"
                      aria-label={item.en}
                    />
                    <span className="text-body-sm text-ink leading-snug">{item.en}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 'auth' && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-body-sm font-semibold text-ink">Sign in to send your request</p>
            <p className="text-caption text-ink-tertiary">Test version uses email sign-in only.</p>
            <button onClick={() => signIn('email')} className="btn-primary w-full">Continue with email (magic link)</button>
          </div>
        )}

        {error && <p className="text-caption text-danger" role="alert">{error}</p>}

        {step === 'dates' && (
          <button onClick={handleReserve} disabled={!startDate || !endDate || days === 0} className="btn-primary w-full">
            Request to book{days > 0 ? ` — €${subtotal.toFixed(0)}` : ''}
          </button>
        )}

        {step === 'safety' && (
          <button onClick={handleSafetyNext} disabled={!allChecked || loading} className="btn-primary w-full">
            {loading ? 'Sending…' : 'Confirm booking request'}
          </button>
        )}

        {step === 'auth' && (
          <button onClick={() => setStep('dates')} className="btn-ghost w-full">← Back</button>
        )}

        {(step === 'dates' || step === 'safety') && (
          <p className="text-caption text-ink-tertiary text-center">No payment is collected. This sends a request to the owner.</p>
        )}
      </div>
    </div>
  )
}
