import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const DOCS: Record<string, { title: string; titleFi: string; content: string }> = {
  terms: {
    title: 'Terms of Service', titleFi: 'Käyttöehdot',
    content: `
## Kattona – Terms of Service (Käyttöehdot)

**Effective date:** 2025-01-01 | **Governing law:** Finnish law

> ⚠️ **Lawyer review notice:** This document is a draft generated for testing purposes. It must be reviewed and approved by a qualified Finnish legal professional (asianajaja) before the platform processes real transactions.

---

### 1. Platform nature
Kattona is a digital marketplace operated by Kattona Oy (Helsinki, Finland). Kattona connects roof box owners and renters. **Kattona does not own, install, transport, or inspect roof boxes.** The rental agreement is strictly between the owner (Vuokranantaja) and the renter (Vuokralainen).

### 2. Eligibility
You must be at least 18 years old and legally capable of entering contracts under Finnish law.

### 2a. Compatibility is self-certified
Kattona does not verify, inspect, or guarantee that any roof box fits any vehicle. Before booking, renters confirm their roof bar type through Kattona's compatibility check; this is a self-reported declaration, not a technical verification. Owners are responsible for accurately listing which roof bars and mounting systems their box supports. Final fitment must always be confirmed physically by the renter at pickup before driving.

### 3. Test version — no platform fee, no deposit
This test deployment does not process payments. Kattona does not charge a platform commission, hold a security deposit, or handle any money. Rental price, deposit (if any), and payment method are agreed directly between the owner and renter outside the platform.

### 5. Liability disclaimer
Kattona is not liable for: incorrect installation; property damage arising from use; personal injury; loss of items; compatibility issues. The renter accepts full responsibility for installation at pickup.

### 6. Dispute resolution
Disputes proceed: (1) Kattona mediation, (2) Finnish Consumer Disputes Board (kuluttajariitalautakunta), (3) Helsinki District Court.

### 7. Governing law
These terms are governed by Finnish law. The UN Convention on Contracts for the International Sale of Goods does not apply.
    `,
  },
  privacy: {
    title: 'Privacy Policy', titleFi: 'Tietosuojaseloste',
    content: `
## Kattona – Privacy Policy (Tietosuojaseloste)

> ⚠️ Requires review by a qualified Finnish lawyer before production use.

**Data controller:** Kattona Oy, Helsinki, Finland | privacy@kattona.fi

### Legal basis (GDPR Art. 6)
- Contract performance (Art. 6(1)(b)) – processing necessary to provide the rental marketplace service.
- Legitimate interests (Art. 6(1)(f)) – fraud prevention, platform safety.

### Data collected
- Account: name, email, phone number (optional, shown to renters only after a booking request)
- Usage: listings, bookings, reviews, messages

Kattona does not collect or store vehicle identification data, and does not process or store payment data in this test version — all payment is arranged directly between owner and renter.

### Data retention
Active accounts: retained for duration of account + 3 years. Deleted accounts: anonymised within 30 days.

### Your rights
Access, rectification, erasure ("right to be forgotten"), restriction, portability, objection. Contact: privacy@kattona.fi

### Third-party processors
Resend (transactional email); Vercel (hosting, EU region). No payment processor is used in this test version.

### Supervisory authority
Finnish Data Protection Ombudsman (Tietosuojavaltuutettu) – tietosuoja.fi
    `,
  },
  rental: {
    title: 'Rental Agreement', titleFi: 'Vuokrasopimus',
    content: `
## Kattona – Rental Agreement Template (Vuokrasopimus)

> ⚠️ Requires review by a qualified Finnish lawyer before production use.

This agreement is formed at checkout between the **owner** and **renter** under Finnish contract law (*laki varallisuusoikeudellisista oikeustoimista 228/1929*). Kattona is a marketplace facilitator and not a party to this agreement.

### Owner obligations
- Provide the roof box in the condition described and photographed.
- Ensure all mounting hardware is present and functional.
- Disclose any known defects prior to pickup.

### Renter obligations
- Own and have installed compatible roof bars before pickup.
- Install the box correctly per manufacturer instructions.
- Check all mounting points before driving; re-tighten after 50 km.
- Return the box in the same condition by the agreed date.

### Damage & deposit (test version)
No deposit is held by Kattona in this test version. Any deposit, damage handling, or compensation must be agreed directly between owner and renter, ideally in writing, before pickup.

### Cancellation
See Cancellation Policy (/legal/cancellation).
    `,
  },
  cancellation: {
    title: 'Cancellation Policy', titleFi: 'Peruutusehdot',
    content: `
## Kattona – Cancellation Policy (Peruutusehdot)

> ⚠️ Requires review by a qualified Finnish lawyer before production use.

| Cancellation timing | Refund |
|---|---|
| 48 h or more before pickup | Full refund |
| 24–48 h before pickup | 50% refund |
| Under 24 h before pickup | No refund |
| Owner cancellation (any time) | Full refund to renter + owner account warning |

Deposits are always fully refunded if the booking is cancelled.
    `,
  },
  damage: {
    title: 'Damage Policy', titleFi: 'Vahinkokäytäntö',
    content: `
## Kattona – Damage Policy (Vahinkokäytäntö)

> ⚠️ Requires review by a qualified Finnish lawyer before production use.

### Reporting
Damage must be reported within **24 hours** of return via the Kattona platform with timestamped photos. Reports after this window may not be eligible for deposit claims.

### Photo handover process
Both parties are prompted to take photos at pickup and return within the app. These serve as evidence in disputes.

### Excess
Renters pay a **€50 excess** for damage they caused. The insurer covers costs above this.

### Admin review
Kattona admins review both parties' evidence and make a binding decision on deposit release or capture within 5 business days.

### Insurance
Kattona works with a licensed Finnish insurer. Coverage activates automatically at payment and is included in the rental price.
    `,
  },
}

interface Props { params: { doc: string } }

export async function generateStaticParams() {
  return Object.keys(DOCS).map(doc => ({ doc }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = DOCS[params.doc]
  if (!d) return { title: 'Not found' }
  return { title: `${d.title} | Kattona`, description: `Kattona ${d.title} — ${d.titleFi}` }
}

export default function LegalPage({ params }: Props) {
  const doc = DOCS[params.doc]
  if (!doc) notFound()

  return (
    <div className="min-h-screen bg-surface-secondary">
      <div className="container-page max-w-3xl py-12">
        <div className="mb-8">
          <p className="text-overline text-brand mb-2">Legal</p>
          <h1 className="text-display-lg text-ink">{doc.title}</h1>
          <p className="text-body-sm text-ink-tertiary mt-1">{doc.titleFi}</p>
        </div>

        <div className="bg-warning-light border border-amber-300 rounded-2xl p-4 mb-6" role="alert">
          <p className="text-body-sm font-semibold text-[#8A5200]">
            ⚠️ TEST VERSION — This document is a draft for testing purposes only. It has not been reviewed by a lawyer and does not constitute a legally binding agreement. Do not use for real transactions.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-card p-8 md:p-12">
          <div
            className="prose prose-gray max-w-none prose-headings:font-semibold prose-headings:text-ink prose-p:text-ink-tertiary prose-li:text-ink-tertiary prose-a:text-brand prose-th:text-ink prose-td:text-ink-tertiary"
            dangerouslySetInnerHTML={{
              __html: doc.content
                .replace(/^## (.+)$/gm, '<h2 class="text-display-sm text-ink mt-8 mb-4">$1</h2>')
                .replace(/^### (.+)$/gm, '<h3 class="text-body-lg font-semibold text-ink mt-6 mb-3">$1</h3>')
                .replace(/^> (.+)$/gm, '<div class="bg-warning-light border border-warning/30 rounded-2xl p-4 text-body-sm text-ink my-4">$1</div>')
                .replace(/^\*\*(.+?)\*\*/gm, '<strong>$1</strong>')
                .replace(/\*(.+?)\*/g, '<em>$1</em>')
                .replace(/^- (.+)$/gm, '<li class="text-body-sm text-ink-tertiary">$1</li>')
                .replace(/(<li.*<\/li>\n?)+/g, '<ul class="list-disc pl-5 space-y-1 my-3">$&</ul>')
                .replace(/\n---\n/g, '<hr class="my-8 border-surface-tertiary"/>')
                .replace(/\n\n/g, '</p><p class="text-body-sm text-ink-tertiary leading-relaxed mb-4">')
                .replace(/^(?!<)(.+)$/gm, '<p class="text-body-sm text-ink-tertiary leading-relaxed mb-4">$1</p>')
            }}
          />
        </div>

        <p className="text-caption text-ink-tertiary text-center mt-8">
          Questions? Contact us at <a href="mailto:legal@kattona.fi" className="text-brand">legal@kattona.fi</a>
        </p>
      </div>
    </div>
  )
}
