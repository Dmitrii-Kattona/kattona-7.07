'use client'
import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import type { City } from '@/types'
import { CITIES } from '@/types'

// ── DateRangePicker ───────────────────────────────────────────
interface DateRangePickerProps {
  startDate: string | null
  endDate:   string | null
  onChange:  (start: string | null, end: string | null) => void
}

export function DateRangePicker({ startDate, endDate, onChange }: DateRangePickerProps) {
  const [open, setOpen] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  const label = startDate && endDate
    ? `${format(parseISO(startDate), 'MMM d')} – ${format(parseISO(endDate), 'MMM d')}`
    : startDate
    ? `From ${format(parseISO(startDate), 'MMM d')}`
    : 'Pick dates'

  return (
    <div className="relative">
      <label className="label" htmlFor="date-picker-btn">Dates</label>
      <button
        id="date-picker-btn"
        type="button"
        onClick={() => setOpen(!open)}
        className="input flex items-center gap-2 justify-between text-left cursor-pointer"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-tertiary shrink-0" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span className={startDate ? 'text-ink' : 'text-ink-tertiary'}>{label}</span>
        </span>
      </button>

      {open && (
        <div className="absolute top-full mt-2 left-0 z-50 bg-white rounded-2xl shadow-modal p-4 w-72 animate-slide-down" role="dialog" aria-label="Date range picker">
          <div className="space-y-3">
            <div>
              <label className="label" htmlFor="start-date">Pick up</label>
              <input
                id="start-date"
                type="date"
                min={today}
                value={startDate ?? ''}
                onChange={e => onChange(e.target.value, endDate)}
                className="input"
              />
            </div>
            <div>
              <label className="label" htmlFor="end-date">Return</label>
              <input
                id="end-date"
                type="date"
                min={startDate ?? today}
                value={endDate ?? ''}
                onChange={e => onChange(startDate, e.target.value)}
                className="input"
              />
            </div>
            <button className="btn-primary w-full" onClick={() => setOpen(false)}>
              Confirm dates
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── CitySelect ────────────────────────────────────────────────
interface CitySelectProps {
  value:    City | null
  onChange: (c: City | null) => void
}

export function CitySelect({ value, onChange }: CitySelectProps) {
  return (
    <div>
      <label className="label" htmlFor="city-select">City</label>
      <select
        id="city-select"
        value={value ?? ''}
        onChange={e => onChange((e.target.value as City) || null)}
        className="input appearance-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236B6B6B' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
      >
        <option value="">All cities</option>
        {CITIES.map(c => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>
    </div>
  )
}
