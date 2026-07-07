import { Suspense } from 'react'
import { LoginForm } from './LoginForm'

export const metadata = { title: 'Sign in' }

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-secondary p-4">
      <Suspense fallback={<div className="text-ink-tertiary">Loading…</div>}>
        <LoginForm />
      </Suspense>
    </div>
  )
}
