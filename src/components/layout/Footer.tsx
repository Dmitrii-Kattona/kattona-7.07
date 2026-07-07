import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-surface-secondary border-t border-surface-tertiary mt-auto">
      <div className="container-page py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg text-ink mb-3">
              <span className="w-6 h-6 bg-brand rounded-md flex items-center justify-center text-white text-xs font-bold">K</span>
              Kattona
            </div>
            <p className="text-body-sm text-ink-tertiary leading-relaxed max-w-xs">
              Peer-to-peer roof box rental in the Helsinki metropolitan area.
            </p>
          </div>

          <div>
            <h3 className="text-overline text-ink-tertiary mb-4">Renters</h3>
            <ul className="space-y-2.5">
              {[['Find a roof box', '/search'], ['How it works', '/#how-it-works'], ['Insurance', '/insurance'], ['FAQ', '/faq']].map(([l, h]) => (
                <li key={h}><Link href={h} className="text-body-sm text-ink-secondary hover:text-ink transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-overline text-ink-tertiary mb-4">Owners</h3>
            <ul className="space-y-2.5">
              {[['List your box', '/list-your-box'], ['Pricing & fees', '/fees'], ['Owner protection', '/insurance'], ['Owner FAQ', '/faq#owner']].map(([l, h]) => (
                <li key={h}><Link href={h} className="text-body-sm text-ink-secondary hover:text-ink transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-overline text-ink-tertiary mb-4">Legal</h3>
            <ul className="space-y-2.5">
              {[['Terms of Service', '/legal/terms'], ['Privacy Policy', '/legal/privacy'], ['Rental Agreement', '/legal/rental'], ['Cancellation Policy', '/legal/cancellation'], ['Damage Policy', '/legal/damage']].map(([l, h]) => (
                <li key={h}><Link href={h} className="text-body-sm text-ink-secondary hover:text-ink transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-caption text-ink-tertiary">© 2025 Kattona Oy · Helsinki, Finland 🇫🇮</p>
          <p className="text-caption text-ink-tertiary max-w-md text-right">
            Kattona is a digital marketplace only. Rental agreements are between owners and renters.
          </p>
        </div>
      </div>
    </footer>
  )
}
