import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SearchParams, City } from '@/types'

interface SearchStore {
  city: City | null
  startDate: string | null
  endDate: string | null
  sort: SearchParams['sort']

  setCity: (c: City | null) => void
  setDates: (start: string | null, end: string | null) => void
  setSort: (s: SearchParams['sort']) => void
  reset: () => void
}

const DEFAULT = {
  city: null, startDate: null, endDate: null, sort: 'distance' as const,
}

export const useSearchStore = create<SearchStore>()(
  persist(
    (set) => ({
      ...DEFAULT,
      setCity:  (city) => set({ city }),
      setDates: (startDate, endDate) => set({ startDate, endDate }),
      setSort:  (sort) => set({ sort }),
      reset:    () => set(DEFAULT),
    }),
    {
      name: 'kattona-search',
      partialize: (s) => ({ city: s.city, startDate: s.startDate, endDate: s.endDate }),
    },
  ),
)
