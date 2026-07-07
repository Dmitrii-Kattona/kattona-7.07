'use client'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { useSearchParams } from 'next/navigation'

export function LoginForm() {
  const searchParams = useSearchParams()
  const callbackUrl  = searchParams.get('callbackUrl') ?? '/'
  const [email, setEmail]     = useState('')
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await signIn('email', { email, callbackUrl, redirect: false })
    setSent(true)
    setLoading(false)
  }

  if (sent) {
    return (
      <div className="bg-white rounded-3xl shadow-card p-10 max-w-md w-full text-center space-y-4">
        <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mx-auto text-2xl" aria-hidden="true">✉️</div>
        <h1 className="text-display-sm text-ink">Check your email</h1>
        <p className="text-body-md text-ink-tertiary">
          We sent a magic link to <strong>{email}</strong>. Click it to sign in — no password needed.
        </p>
        <button onClick={() => setSent(false)} className="btn-ghost">Use a different email</button>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl shadow-card p-8 max-w-md w-full space-y-5 animate-fade-in">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 font-bold text-xl text-ink mb-6">
          <span className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white font-bold">K</span>
          Kattona
        </div>
        <h1 className="text-display-sm text-ink mb-2">Sign in</h1>
        <p className="text-body-sm text-ink-tertiary">
          Test version — email sign-in only. No password needed.
        </p>
      </div>

      <div className="bg-warning-light rounded-xl px-4 py-2.5 text-caption font-medium text-[#8A5200] text-center">
        🧪 Test mode — email magic link only
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="label" htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="input"
            autoComplete="email"
          />
        </div>
        <button type="submit" disabled={loading || !email} className="btn-primary w-full">
          {loading ? 'Sending…' : 'Send magic link'}
        </button>
      </form>

      <p className="text-caption text-ink-tertiary text-center">
        By continuing, you agree to our{' '}
        <a href="/legal/terms" className="underline underline-offset-2">Terms</a> and{' '}
        <a href="/legal/privacy" className="underline underline-offset-2">Privacy Policy</a>.
        Both are test drafts.
      </p>
    </div>
  )
}
