'use client'
import { useState, useEffect } from 'react'
import ModalShell from './ModalShell'
import { LinkedInGlyph } from './DirectHireSignalCard'

/** Demo flow only — no credentials are validated, transmitted or stored.
 *  Any input advances the flow; nothing is kept once the modal unmounts. */
type Method = 'credentials' | '2fa'
type Step = 'form' | 'verify' | 'loading' | 'success'

const CONVERSATION_OPTIONS = [
  'Do not import conversations',
  'Import unread conversations',
  'Import conversations from the last 30 days',
  'Import all conversations',
]

const COUNTRY_OPTIONS = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'India']

/** LinkedIn's own mark, kept in brand blue — recolouring another company's logo
 *  is worse than showing it. Every other accent here is Jobnova black + lime. */
function LinkedInBadge({ size = 34 }: { size?: number }) {
  return (
    <span className="dh-lin-badge" style={{ '--sz': `${size}px` } as React.CSSProperties}>
      <LinkedInGlyph size={Math.round(size * 0.56)} />
    </span>
  )
}

function BenefitsSection() {
  const [open, setOpen] = useState(true)
  return (
    <div className="dh-cn-benefits">
      <button
        type="button"
        className="dh-cn-benefits-hd"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        Benefits &amp; Security
        <svg
          className={`dh-cn-chev${open ? ' is-open' : ''}`}
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <>
          <div className="dh-cn-cards">
            <div className="dh-cn-card">
              <span className="dh-cn-card-ico">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.93 19.07a10 10 0 0 1 0-14.14M19.07 4.93a10 10 0 0 1 0 14.14M7.76 16.24a6 6 0 0 1 0-8.48M16.24 7.76a6 6 0 0 1 0 8.48" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
              </span>
              <p className="dh-cn-card-t">Real-time signals</p>
              <p className="dh-cn-card-d">Find hiring managers posting relevant roles.</p>
            </div>
            <div className="dh-cn-card">
              <span className="dh-cn-card-ico">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" />
                </svg>
              </span>
              <p className="dh-cn-card-t">Outreach bank</p>
              <p className="dh-cn-card-d">Save and organize contacts.</p>
            </div>
            <div className="dh-cn-card">
              <span className="dh-cn-card-ico">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <line x1="12" y1="8" x2="12" y2="12" /><line x1="10" y1="10" x2="14" y2="10" />
                </svg>
              </span>
              <p className="dh-cn-card-t">Personalized outreach</p>
              <p className="dh-cn-card-d">Prepare custom outreach for review.</p>
            </div>
          </div>

          <div className="dh-cn-note">
            <p className="dh-cn-note-t">
              Your LinkedIn connection is secure. JobNova only uses it to find relevant hiring
              signals and prepare outreach you approve.
            </p>
            <ul className="dh-cn-note-list">
              {['Secure connection', 'You approve outreach', 'Disconnect anytime'].map(t => (
                <li key={t} className="dh-cn-note-item">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

type Props = {
  onClose: () => void
  onConnected: () => void
}

export default function ConnectLinkedInModal({ onClose, onConnected }: Props) {
  const [step, setStep] = useState<Step>('form')
  const [method, setMethod] = useState<Method>('credentials')
  const [usedAuthApp, setUsedAuthApp] = useState(false)
  const [hasSecretKey, setHasSecretKey] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [secretKey, setSecretKey] = useState('')
  const [code, setCode] = useState('')
  const [conversations, setConversations] = useState(CONVERSATION_OPTIONS[0])
  const [country, setCountry] = useState(COUNTRY_OPTIONS[0])

  // The "connecting" pause before success.
  useEffect(() => {
    if (step !== 'loading') return
    const t = setTimeout(() => setStep('success'), 1900)
    return () => clearTimeout(t)
  }, [step])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Credentials alone need a code from LinkedIn; the 2FA path already
    // supplied a secret key, so it connects straight through.
    setStep(method === 'credentials' ? 'verify' : 'loading')
  }

  return (
    <ModalShell
      label="Connect LinkedIn"
      onClose={onClose}
      dismissible={step !== 'loading'}
      className={step === 'form' ? undefined : 'dh-cn-modal--sm'}
    >
        {/* Header */}
        <div className="dh-cn-hd">
          {step === 'verify' ? (
            <button type="button" className="dh-cn-back" onClick={() => setStep('form')} aria-label="Back">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          ) : (
            <LinkedInBadge />
          )}
          <div className="dh-cn-hd-text">
            <p className="dh-cn-title">Connect LinkedIn</p>
            {step === 'form' && (
              <p className="dh-cn-sub">
                Securely connect your LinkedIn account to unlock Direct Hire Signals.
              </p>
            )}
          </div>
          {step !== 'loading' && (
            <button type="button" className="dh-cn-close" onClick={onClose} aria-label="Close">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        {/* ── Step: credentials / 2FA form ─────────────────────────── */}
        {step === 'form' && (
          <form className="dh-cn-body" onSubmit={handleSubmit}>
            <BenefitsSection />

            <div className="dh-cn-seg" role="tablist">
              <button
                type="button" role="tab" aria-selected={method === '2fa'}
                className={`dh-cn-seg-btn${method === '2fa' ? ' is-active' : ''}`}
                onClick={() => setMethod('2fa')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="7" y="2" width="10" height="20" rx="2" /><line x1="11" y1="18" x2="13" y2="18" />
                </svg>
                2FA / Authenticator
              </button>
              <button
                type="button" role="tab" aria-selected={method === 'credentials'}
                className={`dh-cn-seg-btn${method === 'credentials' ? ' is-active' : ''}`}
                onClick={() => setMethod('credentials')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Credentials Login
              </button>
            </div>

            {method === '2fa' && (
              <div className="dh-cn-note dh-cn-confirm">
                <label className="dh-cn-check">
                  <input type="checkbox" checked={usedAuthApp} onChange={e => setUsedAuthApp(e.target.checked)} />
                  <span>
                    <span className="dh-cn-check-t">Yes, I confirm I used an Authenticator app</span>
                    <span className="dh-cn-check-d">
                      To use this method, your LinkedIn 2FA should be enabled through an
                      authenticator app, not only SMS.
                    </span>
                  </span>
                </label>
                <label className="dh-cn-check">
                  <input type="checkbox" checked={hasSecretKey} onChange={e => setHasSecretKey(e.target.checked)} />
                  <span>
                    <span className="dh-cn-check-t">Yes, I have my 2FA secret key or verification code</span>
                    <span className="dh-cn-check-d">
                      Your 2FA secret key or verification code comes from LinkedIn or your
                      authenticator app. Keep in mind that LinkedIn may only show the secret key
                      during setup.
                    </span>
                  </span>
                </label>
              </div>
            )}

            <div className="dh-cn-field">
              <label className="dh-cn-label" htmlFor="dh-cn-email">LinkedIn email or username</label>
              <input
                id="dh-cn-email" className="dh-cn-input" type="text" autoComplete="off"
                placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="dh-cn-field">
              <label className="dh-cn-label" htmlFor="dh-cn-pw">LinkedIn password</label>
              <input
                id="dh-cn-pw" className="dh-cn-input" type="password" autoComplete="off"
                placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)}
              />
            </div>

            {method === '2fa' && (
              <div className="dh-cn-field">
                {/* Link sits on the label row — the "Password … Forgot password?"
                    pattern. Below the help text it was an orphan, right-aligned
                    against nothing. */}
                <div className="dh-cn-label-row">
                  <label className="dh-cn-label" htmlFor="dh-cn-key">2FA secret key</label>
                  <button type="button" className="dh-cn-link">Can&apos;t find your 2FA key?</button>
                </div>
                <input
                  id="dh-cn-key" className="dh-cn-input" type="text" autoComplete="off"
                  placeholder="Your 2FA secret key" value={secretKey} onChange={e => setSecretKey(e.target.value)}
                />
                <p className="dh-cn-help">
                  Your 2FA secret key comes from LinkedIn when setting up app-based Two-Step
                  Verification. This is different from the 6-digit code shown in your Authenticator app.
                </p>
              </div>
            )}

            <div className="dh-cn-field">
              <label className="dh-cn-label" htmlFor="dh-cn-conv">Select which LinkedIn conversations to load</label>
              <div className="dh-cn-select-wrap">
                <select
                  id="dh-cn-conv" className="dh-cn-select"
                  value={conversations} onChange={e => setConversations(e.target.value)}
                >
                  {CONVERSATION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                <svg className="dh-cn-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              <p className="dh-cn-help">
                You can change this later. JobNova only uses conversation access for outreach
                actions you approve.
              </p>
            </div>

            <div className="dh-cn-field">
              <label className="dh-cn-label" htmlFor="dh-cn-country">Select your country</label>
              <div className="dh-cn-select-wrap">
                <select
                  id="dh-cn-country" className="dh-cn-select"
                  value={country} onChange={e => setCountry(e.target.value)}
                >
                  {COUNTRY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                <svg className="dh-cn-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            <button type="submit" className="dh-cn-primary">Continue</button>
          </form>
        )}

        {/* ── Step: LinkedIn verification code ─────────────────────── */}
        {step === 'verify' && (
          <form className="dh-cn-body dh-cn-body--center" onSubmit={e => { e.preventDefault(); setStep('loading') }}>
            <LinkedInBadge size={54} />
            <p className="dh-cn-h2">LinkedIn verification</p>
            <p className="dh-cn-p">
              LinkedIn may send a verification code by SMS, email, or authenticator app. Enter the
              code below to finish connecting your account.
            </p>
            <div className="dh-cn-field dh-cn-field--center">
              <label className="dh-cn-label" htmlFor="dh-cn-code">6-digit verification code</label>
              <input
                id="dh-cn-code" className="dh-cn-input dh-cn-input--code" type="text"
                inputMode="numeric" maxLength={6} autoComplete="off" placeholder="000000"
                value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
              />
              <p className="dh-cn-help">
                This code comes from LinkedIn or your authenticator app. JobNova uses it only to
                complete the connection process.
              </p>
            </div>
            <button type="submit" className="dh-cn-primary">Verify and Connect</button>
          </form>
        )}

        {/* ── Step: connecting ─────────────────────────────────────── */}
        {step === 'loading' && (
          <div className="dh-cn-body dh-cn-body--center dh-cn-body--tall">
            <span className="dh-cn-spinner" aria-hidden="true" />
            <p className="dh-cn-h2">Please wait</p>
            <p className="dh-cn-p" role="status">
              We are connecting your LinkedIn account and setting everything up.
            </p>
          </div>
        )}

        {/* ── Step: connected ──────────────────────────────────────── */}
        {step === 'success' && (
          <div className="dh-cn-body dh-cn-body--center dh-cn-body--tall">
            <span className="dh-cn-tick" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <p className="dh-cn-h2">LinkedIn connected successfully</p>
            <p className="dh-cn-p" role="status">
              You can now view real Direct Hire Signals matched to your job preferences and send
              outreach in bulk after review.
            </p>
            <button type="button" className="dh-cn-primary" onClick={onConnected}>
              View Direct Hire Signals
            </button>
          </div>
        )}
    </ModalShell>
  )
}
