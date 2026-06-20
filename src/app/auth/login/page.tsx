'use client'

import { useState } from 'react'
import Image from 'next/image'

type Testimonial = {
  stars: number
  text: string
  name: string
  role: string
  initials: string
  color: string
}

const col1: Testimonial[] = [
  {
    stars: 5,
    text: 'I discovered Jobnova just in time as I was finishing my master\'s degree. Thanks to its real-time alerts, I was among the first to know about openings at top firms that perfectly matched my background. I eventually landed a full-time offer at BCG.',
    name: 'Karen Wang',
    role: 'Strategy Consultant · BCG',
    initials: 'KW',
    color: '#4285F4',
  },
  {
    stars: 5,
    text: 'The AI matching is frighteningly accurate. Within my first week I had interviews lined up at three companies I\'d been trying to get into for years. Jobnova found angles I never would have discovered on my own.',
    name: 'Daniel Osei',
    role: 'Product Manager · Notion',
    initials: 'DO',
    color: '#635BFF',
  },
  {
    stars: 5,
    text: 'I was skeptical of auto-apply tools after bad experiences with others. Jobnova is completely different — it only applies to roles I\'ve confirmed, and the quality of matches is genuinely impressive.',
    name: 'Priya Nair',
    role: 'Software Engineer · Stripe',
    initials: 'PN',
    color: '#0CAA41',
  },
  {
    stars: 5,
    text: 'Saved me countless hours every week. I used to spend my evenings scrolling job boards and filling out the same information over and over. Now I just review my matches and Jobnova handles the rest.',
    name: 'Marcus Lee',
    role: 'UX Designer · Figma',
    initials: 'ML',
    color: '#F24E1E',
  },
]

const col2: Testimonial[] = [
  {
    stars: 5,
    text: 'Jobnova offers access to a wide range of high-potential opportunities — many of which I couldn\'t easily find on LinkedIn. It significantly reduced the time and effort I spent searching across different platforms.',
    name: 'Jaime Carvajal',
    role: 'Data Analyst · University of Manchester',
    initials: 'JC',
    color: '#E11D48',
  },
  {
    stars: 5,
    text: 'Got my first-ever response from a FAANG company within 48 hours of setting up my profile. The first-to-apply advantage is real — I was in the interview pipeline before most people even saw the listing.',
    name: 'Sophie Turner',
    role: 'ML Engineer · Google',
    initials: 'ST',
    color: '#EA4335',
  },
  {
    stars: 5,
    text: 'As a career changer, I was worried about relevance of matches. Jobnova nailed it — every suggestion made sense given my background, even across industries. It felt like it actually read my resume.',
    name: 'Amir Hassan',
    role: 'Operations Lead · Amazon',
    initials: 'AH',
    color: '#FF9900',
  },
  {
    stars: 5,
    text: 'The tracking dashboard alone is worth it. For the first time in my job search I knew exactly where every application stood. No more wondering if my resume even got opened.',
    name: 'Chloe Dubois',
    role: 'Marketing Manager · Canva',
    initials: 'CD',
    color: '#00C4CC',
  },
]


function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="login-testimonial">
      <div className="login-testimonial-stars">{'★'.repeat(t.stars)}</div>
      <p className="login-testimonial-text">{t.text}</p>
      <div className="login-testimonial-author">
        <div className="login-testimonial-avatar" style={{ background: t.color }}>{t.initials}</div>
        <div>
          <strong>{t.name}</strong>
          <span>{t.role}</span>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [emailError, setEmailError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) {
      setEmailError('Please enter a valid email')
      return
    }
    setEmailError('')
    window.location.href = '/jobs'
  }

  return (
    <div className="login-shell">

      <a href="/" className="login-exit" aria-label="Back to homepage">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </a>

      {/* Left panel */}
      <div className="login-left">
        <div className="login-left-top">
          <div className="login-left-logo">
            <Image src="/img/nav/logo_icon.png" alt="JobNova icon" width={32} height={32} />
            <Image src="/img/nav/logo_wordmark.png" alt="JobNova" width={90} height={22} />
          </div>
          <h2 className="login-left-heading">The New Way to Get Hired.</h2>
          <p className="login-left-subheading">AI that finds, matches, and applies to jobs for you — around the clock.</p>
        </div>

        {/* Scrolling testimonials */}
        <div className="login-reviews-container">
          <div className="login-review-row login-review-row--1">
            {[...col1, ...col1].map((t, i) => <TestimonialCard key={i} t={t} />)}
          </div>
          <div className="login-review-row login-review-row--2">
            {[...col2, ...col2].map((t, i) => <TestimonialCard key={i} t={t} />)}
          </div>
          <div className="login-reviews-fade-left" />
          <div className="login-reviews-fade-right" />
        </div>
      </div>

      {/* Right panel */}
      <div className="login-right">
        <div className="login-form-wrap">

          <div className="login-logo">
            <Image src="/img/nav/logo_icon.png" alt="JobNova icon" width={36} height={36} />
            <Image src="/img/nav/logo_wordmark.png" alt="JobNova" width={100} height={24} />
          </div>

          <div className="login-form-header">
            <h1>Create Your JobNova Account</h1>
            <p>Let&apos;s get you hired faster.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError('') }}
                placeholder="Enter your email"
                className={`login-input${emailError ? ' login-input--error' : ''}`}
                autoComplete="email"
              />
              {emailError && <span className="login-field-error">{emailError}</span>}
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>
              <div className="login-input-wrap">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="login-input"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                      <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" strokeWidth="2"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                      <circle cx="12" cy="12" r="3" strokeWidth="2"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit">SIGN UP</button>
          </form>

          <div className="login-divider"><span>or Sign up with Google</span></div>

          <button className="login-google">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign up with Google
          </button>

          <div className="login-footer-links">
            <p>Already have an account? <a href="/auth/login">Sign in</a></p>
          </div>

        </div>
      </div>

    </div>
  )
}
