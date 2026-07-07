'use client'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { ROOF_BOX_BRANDS, ROOF_BAR_OPTIONS, MOUNT_OPTIONS, CITIES } from '@/types'

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 'success'

const STEPS = [
  'Brand & model', 'Compatible bars', 'Mounting system',
  'Photos', 'Price', 'Availability', 'Location', 'Declaration',
]

export default function ListYourBoxPage() {
  const { data: session } = useSession()
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState({
    brand: '', model: '', volume: '', maxSkis: '', maxLoad: '',
    compatibleBars: [] as string[], compatibleMounts: [] as string[],
    photos: [] as File[], pricePerDay: '',
    availStart: '', availEnd: '', blockedDates: [] as string[],
    city: '', address: '', lat: '', lng: '',
    declaration: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const update = (k: keyof typeof form, v: any) => setForm(f => ({ ...f, [k]: v }))

  const toggleArr = (k: 'compatibleBars' | 'compatibleMounts', val: string) => {
    update(k, form[k].includes(val) ? form[k].filter((x: string) => x !== val) : [...form[k], val])
  }

  const progress = typeof step === 'number' ? (step - 1) / 8 : 1

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const payload = {
        brand: form.brand, model: form.model,
        volume: form.volume ? Number(form.volume) : null,
        maxSkis: Number(form.maxSkis), maxLoad: Number(form.maxLoad),
        compatibleBars: form.compatibleBars, compatibleMounts: form.compatibleMounts,
        pricePerDay: Number(form.pricePerDay),
        city: form.city, lat: Number(form.lat), lng: Number(form.lng),
        availability: { blocked: form.blockedDates },
        photos: [],
      }
      const res = await fetch('/api/boxes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed to create listing')

      // Test version: no Stripe Connect onboarding — listings go straight to review.
      setStep('success')
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-surface-secondary flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-card p-10 max-w-md w-full text-center space-y-5">
          <div className="w-20 h-20 bg-success-light rounded-full flex items-center justify-center mx-auto" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <h1 className="text-display-md text-ink">Your listing is published!</h1>
          <p className="text-body-md text-ink-tertiary">We'll review it within 24 hours. In test mode, you'll receive booking requests via email — no bank details needed.</p>
          <a href="/profile" className="btn-primary w-full">Go to my profile</a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface-secondary">
      {/* Progress bar */}
      <div className="sticky top-16 z-30 bg-white border-b border-surface-tertiary">
        <div className="h-1 bg-surface-tertiary">
          <div className="h-full bg-brand transition-all duration-300" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="container-page py-3 flex items-center justify-between">
          <span className="text-body-sm font-semibold text-ink">
            {typeof step === 'number' ? STEPS[step - 1] : ''}
          </span>
          <span className="text-caption text-ink-tertiary">
            {typeof step === 'number' ? `${step} of 8` : ''}
          </span>
        </div>
      </div>

      <div className="container-page max-w-2xl py-12">

        {/* Step 1: Brand & Model */}
        {step === 1 && (
          <StepWrap title="Tell us about your roof box" sub="Takes about 3 minutes to complete." onNext={() => setStep(2)} nextDisabled={!form.brand || !form.maxSkis || !form.maxLoad}>
            <Field label="Brand">
              <select value={form.brand} onChange={e => update('brand', e.target.value)} className="input">
                <option value="">Select brand…</option>
                {ROOF_BOX_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </Field>
            <Field label="Model name">
              <input type="text" value={form.model} onChange={e => update('model', e.target.value)} placeholder="e.g. Motion XT XL" className="input" />
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Volume (l)">
                <input type="number" value={form.volume} onChange={e => update('volume', e.target.value)} placeholder="520" className="input" min={100} max={900} />
              </Field>
              <Field label="Max skis (pairs)">
                <input type="number" value={form.maxSkis} onChange={e => update('maxSkis', e.target.value)} placeholder="6" className="input" min={1} max={10} />
              </Field>
              <Field label="Max load (kg)">
                <input type="number" value={form.maxLoad} onChange={e => update('maxLoad', e.target.value)} placeholder="75" className="input" min={10} max={150} />
              </Field>
            </div>
          </StepWrap>
        )}

        {/* Step 2: Bars */}
        {step === 2 && (
          <StepWrap title="Compatible roof bars" sub="Select all bar types your box works with." onNext={() => setStep(3)} onBack={() => setStep(1)} nextDisabled={form.compatibleBars.length === 0}>
            <CheckboxGroup options={ROOF_BAR_OPTIONS} selected={form.compatibleBars} onToggle={v => toggleArr('compatibleBars', v)} />
          </StepWrap>
        )}

        {/* Step 3: Mounts */}
        {step === 3 && (
          <StepWrap title="Mounting system" sub="What clamping system does your box use?" onNext={() => setStep(4)} onBack={() => setStep(2)} nextDisabled={form.compatibleMounts.length === 0}>
            <CheckboxGroup options={MOUNT_OPTIONS} selected={form.compatibleMounts} onToggle={v => toggleArr('compatibleMounts', v)} />
          </StepWrap>
        )}

        {/* Step 4: Photos */}
        {step === 4 && (
          <StepWrap title="Add photos" sub="Min 4 photos required: front, side, rear, interior. Max 10 MB each." onNext={() => setStep(5)} onBack={() => setStep(3)} nextDisabled={form.photos.length < 4}>
            <div className="grid grid-cols-2 gap-3">
              {['Front', 'Side', 'Rear', 'Interior', 'Mounting system', 'Other'].map(angle => {
                const file = form.photos.find((f: File) => f.name.startsWith(angle.toLowerCase()))
                return (
                  <label key={angle} className="relative h-32 rounded-2xl border-2 border-dashed border-surface-tertiary hover:border-brand/40 bg-surface-secondary flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors">
                    <input
                      type="file" accept="image/*" className="sr-only"
                      onChange={e => {
                        const f = e.target.files?.[0]
                        if (f) update('photos', [...form.photos, f])
                      }}
                      aria-label={`Upload ${angle} photo`}
                    />
                    {file
                      ? <span className="text-success text-body-sm font-medium">✓ {angle}</span>
                      : <>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-tertiary" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                          <span className="text-caption text-ink-tertiary">{angle}</span>
                        </>
                    }
                  </label>
                )
              })}
            </div>
            <p className="text-caption text-ink-tertiary">{form.photos.length} / 4 required photos uploaded</p>
          </StepWrap>
        )}

        {/* Step 5: Price */}
        {step === 5 && (
          <StepWrap title="Set your daily price" sub="Test version: no payment is collected by Kattona. Renters arrange payment directly with you." onNext={() => setStep(6)} onBack={() => setStep(4)} nextDisabled={!form.pricePerDay}>
            <Field label="Price per day (€)">
              <input type="number" value={form.pricePerDay} onChange={e => update('pricePerDay', e.target.value)} placeholder="20" min={5} max={200} className="input text-2xl font-semibold text-center" />
            </Field>
            {form.pricePerDay && (
              <div className="bg-warning-light rounded-2xl p-4 text-body-sm" role="note">
                <p className="font-semibold text-[#8A5200] mb-1">🧪 Test mode</p>
                <p className="text-[#8A5200]/80">
                  This price is shown to renters for reference. You'll agree on payment directly when they contact you.
                </p>
              </div>
            )}
          </StepWrap>
        )}

        {/* Step 6: Availability */}
        {step === 6 && (
          <StepWrap title="When is your box available?" sub="Set the period renters can book." onNext={() => setStep(7)} onBack={() => setStep(5)}>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Available from">
                <input type="date" value={form.availStart} onChange={e => update('availStart', e.target.value)} className="input" min={new Date().toISOString().split('T')[0]} />
              </Field>
              <Field label="Available until">
                <input type="date" value={form.availEnd} onChange={e => update('availEnd', e.target.value)} className="input" min={form.availStart} />
              </Field>
            </div>
          </StepWrap>
        )}

        {/* Step 7: Location */}
        {step === 7 && (
          <StepWrap title="Pickup location" sub="Exact address shared only after booking is confirmed." onNext={() => setStep(8)} onBack={() => setStep(6)} nextDisabled={!form.city || !form.address}>
            <Field label="City">
              <select value={form.city} onChange={e => update('city', e.target.value)} className="input">
                <option value="">Select city…</option>
                {CITIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </Field>
            <Field label="Pickup address">
              <input type="text" value={form.address} onChange={e => update('address', e.target.value)} placeholder="Mannerheimintie 1, Helsinki" className="input" />
            </Field>
            <p className="text-caption text-ink-tertiary">Address is only shown to confirmed renters.</p>
          </StepWrap>
        )}

        {/* Step 8: Declaration */}
        {step === 8 && (
          <StepWrap title="Owner declaration" sub="Confirm the condition of your box before publishing." onNext={handleSubmit} onBack={() => setStep(7)} nextDisabled={!form.declaration} nextLabel={loading ? 'Submitting…' : 'Publish listing'} loading={loading}>
            <div className="space-y-3">
              {[
                'The roof box is functional and in the condition shown in the photos.',
                'All mounting hardware is complete and included.',
                'I am not aware of any hidden defects.',
                'Photos represent the current condition of the box.',
                'I accept Kattona\'s Owner Agreement and Terms of Service.',
              ].map((item, i) => (
                <label key={i} className="flex items-start gap-3 p-4 bg-surface-secondary rounded-2xl cursor-pointer hover:bg-surface-tertiary transition-colors">
                  <input
                    type="checkbox"
                    checked={form.declaration}
                    onChange={e => update('declaration', e.target.checked)}
                    className="mt-0.5 accent-brand w-4 h-4 shrink-0"
                    aria-label={item}
                  />
                  <span className="text-body-sm text-ink">{item}</span>
                </label>
              ))}
            </div>
            {error && <p className="text-caption text-danger" role="alert">{error}</p>}
          </StepWrap>
        )}

      </div>
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────

function StepWrap({ title, sub, children, onNext, onBack, nextDisabled, nextLabel, loading }: {
  title: string; sub: string; children: React.ReactNode
  onNext: () => void; onBack?: () => void
  nextDisabled?: boolean; nextLabel?: string; loading?: boolean
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display-md text-ink mb-2">{title}</h1>
        <p className="text-body-md text-ink-tertiary">{sub}</p>
      </div>
      <div className="space-y-4">{children}</div>
      <div className="flex gap-3 pt-2">
        {onBack && <button onClick={onBack} className="btn-secondary px-6">← Back</button>}
        <button onClick={onNext} disabled={nextDisabled || loading} className="btn-primary flex-1">
          {nextLabel ?? 'Next →'}
        </button>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="label">{label}</label>
      {children}
    </div>
  )
}

function CheckboxGroup({ options, selected, onToggle }: { options: readonly string[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group">
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => onToggle(opt)}
          aria-pressed={selected.includes(opt)}
          className={`px-4 py-2.5 rounded-xl text-body-sm font-medium border transition-all ${
            selected.includes(opt) ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-surface-tertiary hover:border-brand/30'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
