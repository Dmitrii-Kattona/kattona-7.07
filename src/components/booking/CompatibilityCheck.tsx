'use client'
import { useState } from 'react'
import { ROOF_BAR_OPTIONS } from '@/types'

interface Props {
  listingBars: string[]
  listingMounts: string[]
  onConfirmed: () => void
  onCancel: () => void
}

type Step = 'ask-bars' | 'select-bars' | 'result-yes' | 'result-check' | 'result-no'

/**
 * Shown when a renter tries to book a box.
 * Kattona never claims to know whether the box fits — it asks the renter
 * two short questions and lets them self-certify, same way they would
 * checking a tow-bar fitment guide themselves.
 */
export function CompatibilityCheck({ listingBars, listingMounts, onConfirmed, onCancel }: Props) {
  const [step, setStep] = useState<Step>('ask-bars')
  const [hasBars, setHasBars] = useState<boolean | null>(null)
  const [selectedBar, setSelectedBar] = useState<string>('')

  const handleHasBars = (value: boolean) => {
    setHasBars(value)
    if (!value) { setStep('result-no'); return }
    setStep('select-bars')
  }

  const handleBarSelect = (bar: string) => {
    setSelectedBar(bar)
    if (bar === 'Other / Unknown') { setStep('result-check'); return }
    const fits = listingBars.includes(bar)
    setStep(fits ? 'result-yes' : 'result-check')
  }

  return (
    <div className="bg-white rounded-3xl border border-surface-tertiary p-6 space-y-5">

      {step === 'ask-bars' && (
        <div className="space-y-4 animate-fade-in">
          <div>
            <p className="text-body-md font-semibold text-ink mb-1">Quick check before you book</p>
            <p className="text-body-sm text-ink-tertiary">This box requires roof bars already installed on your car. Do you have them?</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleHasBars(true)} className="btn-secondary py-4">Yes, I have bars</button>
            <button onClick={() => handleHasBars(false)} className="btn-secondary py-4">No / not sure</button>
          </div>
        </div>
      )}

      {step === 'select-bars' && (
        <div className="space-y-4 animate-fade-in">
          <div>
            <p className="text-body-md font-semibold text-ink mb-1">Which roof bars do you have?</p>
            <p className="text-body-sm text-ink-tertiary">Check your car's roof — this is usually printed on the bars themselves or in your accessory invoice.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Roof bar options">
            {ROOF_BAR_OPTIONS.map(bar => (
              <button
                key={bar}
                onClick={() => handleBarSelect(bar)}
                className="px-3.5 py-2.5 rounded-xl text-body-sm font-medium border border-surface-tertiary bg-white text-ink hover:border-brand/40 transition-colors"
              >
                {bar}
              </button>
            ))}
          </div>
          <button onClick={() => setStep('ask-bars')} className="btn-ghost text-body-sm">← Back</button>
        </div>
      )}

      {step === 'result-yes' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-start gap-3 bg-success-light rounded-2xl p-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success shrink-0 mt-0.5" aria-hidden="true">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <div>
              <p className="text-body-sm font-semibold text-success">This box lists your bars as compatible</p>
              <p className="text-caption text-success/80 mt-0.5">{selectedBar} is on the owner's compatible list for this box.</p>
            </div>
          </div>
          <p className="text-caption text-ink-tertiary leading-relaxed">
            This is a self-check based on what you told us — Kattona doesn't physically verify fitment. You're responsible for confirming the mounting points actually match before driving.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setStep('ask-bars')} className="btn-secondary">Start over</button>
            <button onClick={onConfirmed} className="btn-primary flex-1">Continue to booking</button>
          </div>
        </div>
      )}

      {step === 'result-check' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-start gap-3 bg-warning-light rounded-2xl p-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning shrink-0 mt-0.5" aria-hidden="true">
              <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            </svg>
            <div>
              <p className="text-body-sm font-semibold text-warning">We can't confirm this automatically</p>
              <p className="text-caption text-warning/80 mt-0.5">
                {selectedBar === 'Other / Unknown'
                  ? "You're not sure which bars you have — message the owner with a photo before booking."
                  : `${selectedBar} isn't on this owner's listed compatible bars. It may still fit — message them to confirm.`}
              </p>
            </div>
          </div>
          <div className="bg-surface-secondary rounded-2xl p-4">
            <p className="text-body-sm font-medium text-ink mb-1">This box lists:</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {listingBars.map(b => <span key={b} className="badge-blue">{b}</span>)}
            </div>
          </div>
          <p className="text-caption text-ink-tertiary leading-relaxed">
            You can still proceed — Kattona never inspects boxes or vehicles. Compatibility is always confirmed between you and the owner directly. If you book without checking, you accept the risk that it may not fit.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setStep('select-bars')} className="btn-secondary">Pick different bars</button>
            <button onClick={onConfirmed} className="btn-primary flex-1">Book anyway</button>
          </div>
        </div>
      )}

      {step === 'result-no' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-start gap-3 bg-danger-light rounded-2xl p-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-danger shrink-0 mt-0.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
            </svg>
            <div>
              <p className="text-body-sm font-semibold text-danger">You'll need roof bars first</p>
              <p className="text-caption text-danger/80 mt-0.5">Kattona only rents roof boxes — not bars, not installation. You need compatible bars already mounted on your car before this box can be used.</p>
            </div>
          </div>
          <button onClick={onCancel} className="btn-secondary w-full">Got it, I'll sort that out first</button>
        </div>
      )}
    </div>
  )
}
