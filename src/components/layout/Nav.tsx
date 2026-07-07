'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

export function Nav() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isAdmin = (session?.user as any)?.role === 'ADMIN' || (session?.user as any)?.role === 'MODERATOR'

  return (
    <header className="sticky top-[37px] z-50 bg-white/80 backdrop-blur-xl border-b border-surface-tertiary">
      <nav className="container-page flex items-center justify-between h-16" aria-label="Main navigation">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-ink">
          <span className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center text-white text-sm font-bold">K</span>
          Kattona
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink href="/search" label="Rent a box" active={pathname.startsWith('/search')} />
          <NavLink href="/list-your-box" label="List your box" active={pathname.startsWith('/list')} />
          <NavLink href="/#how-it-works" label="How it works" active={false} />
          {isAdmin && <NavLink href="/admin" label="Admin" active={pathname.startsWith('/admin')} />}
        </div>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-3">
          {session ? (
            <div className="flex items-center gap-3">
              <Link href="/bookings" className="btn-ghost text-body-sm">My bookings</Link>
              <button
                onClick={() => signOut()}
                className="w-9 h-9 rounded-full bg-surface-secondary flex items-center justify-center text-body-sm font-semibold text-ink hover:bg-surface-tertiary transition-colors"
                aria-label="Account menu"
              >
                {session.user?.name?.[0]?.toUpperCase() ?? '?'}
              </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="text-body-sm text-ink-secondary hover:text-ink transition-colors px-3 py-2">Log in</Link>
              <Link href="/list-your-box" className="btn-primary btn-sm">List your box</Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden btn-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          }
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-surface-tertiary bg-white animate-slide-down">
          <div className="container-page py-4 flex flex-col gap-2">
            <MobileNavLink href="/search" label="Rent a box" onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/list-your-box" label="List your box" onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/#how-it-works" label="How it works" onClick={() => setMenuOpen(false)} />
            {session ? (
              <>
                <MobileNavLink href="/bookings" label="My bookings" onClick={() => setMenuOpen(false)} />
                <button onClick={() => { signOut(); setMenuOpen(false) }} className="text-left px-4 py-3 text-body-md text-danger">Sign out</button>
              </>
            ) : (
              <div className="pt-2 flex flex-col gap-2">
                <Link href="/auth/login" className="btn-secondary w-full justify-center" onClick={() => setMenuOpen(false)}>Log in</Link>
                <Link href="/list-your-box" className="btn-primary w-full justify-center" onClick={() => setMenuOpen(false)}>List your box</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={clsx(
        'px-4 py-2 rounded-xl text-body-sm font-medium transition-colors',
        active ? 'bg-brand-light text-brand' : 'text-ink-secondary hover:text-ink hover:bg-surface-secondary'
      )}
    >
      {label}
    </Link>
  )
}

function MobileNavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link href={href} onClick={onClick} className="px-4 py-3 text-body-md text-ink hover:bg-surface-secondary rounded-xl transition-colors">
      {label}
    </Link>
  )
}
