import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth, type OAuthProvider } from '../lib/auth'
import { safeNext } from '../lib/safeNext'
import './auth.css'

type Pending = null | 'email' | OAuthProvider

function GoogleMark() {
  return (
    <svg className="oauth-mark" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
      />
    </svg>
  )
}

function FacebookMark() {
  return (
    <svg className="oauth-mark" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path
        fill="#fff"
        d="M16.5 12.5h-2.3V21h-3.4v-8.5H9.2V9.8h1.6V8.3c0-1.9 1.1-3 2.8-3 .8 0 1.6.1 1.6.1v2.2h-1.1c-.9 0-1.2.4-1.2 1.1v1.1h2.5l-.4 2.7z"
      />
    </svg>
  )
}

export default function Login() {
  const { signIn, signInWithOAuth } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const next = safeNext(searchParams.get('next'), '/profile')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState<Pending>(null)
  const busy = pending !== null

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setPending('email')
    const { error: signInError } = await signIn(email, password)
    if (signInError) {
      setPending(null)
      setError(signInError)
      return
    }
    // Clears a stale target left by an abandoned/denied OAuth attempt so it can't hijack
    // this unrelated, successful email sign-in's redirect (see OAuthReturn in App.tsx).
    sessionStorage.removeItem('spotted_oauth_next')
    navigate(next)
  }

  async function handleOAuth(provider: OAuthProvider) {
    setError(null)
    setPending(provider)
    // Survives the full-page OAuth round-trip; OAuthReturn in App.tsx consumes it.
    sessionStorage.setItem('spotted_oauth_next', next)
    const redirectTo = window.location.origin + window.location.pathname
    const { error: oauthError } = await signInWithOAuth(provider, { redirectTo })
    if (oauthError) {
      sessionStorage.removeItem('spotted_oauth_next')
      setPending(null)
      setError(oauthError)
    }
    // On success the browser is already navigating to the provider.
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Log in</h1>
        <p className="auth-subtitle">Welcome back to Spotted</p>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <div className="auth-oauth">
          <button
            type="button"
            className="auth-oauth-btn"
            onClick={() => handleOAuth('google')}
            disabled={busy}
            aria-busy={pending === 'google'}
          >
            <GoogleMark />
            <span>{pending === 'google' ? 'Redirecting…' : 'Continue with Google'}</span>
          </button>
          <button
            type="button"
            className="auth-oauth-btn"
            onClick={() => handleOAuth('facebook')}
            disabled={busy}
            aria-busy={pending === 'facebook'}
          >
            <FacebookMark />
            <span>{pending === 'facebook' ? 'Redirecting…' : 'Continue with Facebook'}</span>
          </button>
        </div>

        <div className="auth-divider">
          <span>or continue with email</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={busy} aria-busy={pending === 'email'}>
            {pending === 'email' ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="auth-footer">
          New here? <Link to={`/signup?next=${encodeURIComponent(next)}`}>Sign up</Link>
        </p>
      </div>
    </div>
  )
}
