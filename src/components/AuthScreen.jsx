import { useState } from 'react'

export function AuthScreen({ onSignIn }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: null, msg: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitting(true)
    setStatus({ type: null, msg: '' })

    const { error } = await onSignIn(email)
    if (error) {
      setStatus({ type: 'err', msg: error.message })
    } else {
      setStatus({ type: 'ok', msg: `Magic link sent to ${email}. Check your inbox and click the link to sign in.` })
    }
    setSubmitting(false)
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="auth-logo">SEND<span>//</span></h1>
        <div className="auth-sub">Training Protocol · Sign In</div>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            className="auth-input"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <button type="submit" className="auth-btn" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send Magic Link'}
          </button>
        </form>
        {status.msg && (
          <div className={`auth-msg ${status.type === 'err' ? 'auth-err' : ''}`}>
            {status.msg}
          </div>
        )}
      </div>
    </div>
  )
}
