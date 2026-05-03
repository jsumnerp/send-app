import { useState } from 'react'

export function AuthScreen({ onSignIn, onVerifyCode }) {
  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [status, setStatus] = useState({ type: null, msg: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSendCode = async (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitting(true)
    setStatus({ type: null, msg: '' })

    const { error } = await onSignIn(email)
    if (error) {
      setStatus({ type: 'err', msg: error.message })
    } else {
      setStep('code')
      setStatus({ type: 'ok', msg: `Code sent to ${email}. Enter the 6-digit code below.` })
    }
    setSubmitting(false)
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    if (code.length !== 6) return
    setSubmitting(true)
    setStatus({ type: null, msg: '' })

    const { error } = await onVerifyCode(email, code)
    if (error) {
      setStatus({ type: 'err', msg: error.message })
      setSubmitting(false)
    }
  }

  const handleBack = () => {
    setStep('email')
    setCode('')
    setStatus({ type: null, msg: '' })
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="auth-logo">SEND<span>//</span></h1>
        <div className="auth-sub">Training Protocol · Sign In</div>
        {step === 'email' ? (
          <form onSubmit={handleSendCode}>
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
              {submitting ? 'Sending…' : 'Send Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify}>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="auth-input"
              placeholder="6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              required
              autoComplete="one-time-code"
              autoFocus
            />
            <button type="submit" className="auth-btn" disabled={submitting || code.length !== 6}>
              {submitting ? 'Verifying…' : 'Verify Code'}
            </button>
            <button
              type="button"
              onClick={handleBack}
              disabled={submitting}
              style={{ background: 'none', border: 'none', color: 'inherit', opacity: 0.6, cursor: 'pointer', marginTop: 12, fontSize: 13, textDecoration: 'underline' }}
            >
              Use a different email
            </button>
          </form>
        )}
        {status.msg && (
          <div className={`auth-msg ${status.type === 'err' ? 'auth-err' : ''}`}>
            {status.msg}
          </div>
        )}
      </div>
    </div>
  )
}
