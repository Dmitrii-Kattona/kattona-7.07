import type { CompatibilityResult } from '@/types'

/**
 * Renters never get an automated "your car" match — Kattona doesn't know
 * what bars are on any given car. This only checks whether a renter-stated
 * bar type is on a listing's declared compatible list. The result is always
 * advisory; the renter explicitly confirms fitment themselves at booking.
 */
export function checkStatedBarCompatibility(
  listingBars: string[],
  statedBar: string,
): CompatibilityResult {
  if (!statedBar) {
    return { compatible: 'check', reason: 'Select your roof bars to check compatibility' }
  }

  if (statedBar === 'Other / Unknown') {
    return { compatible: 'check', reason: 'Message the owner to confirm before booking' }
  }

  if (listingBars.includes(statedBar)) {
    return { compatible: 'yes', reason: `Owner lists ${statedBar} as compatible` }
  }

  return {
    compatible: 'check',
    reason: `Owner hasn't listed ${statedBar} — confirm with them before booking`,
  }
}
