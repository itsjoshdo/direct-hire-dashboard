'use client'

import { useEffect, useState } from 'react'

const NAV_LOGO_ICON = '/img/nav/logo_icon.png'
const NAV_LOGO_WORDMARK = '/img/nav/logo_wordmark.png'

const GLASS_STYLE: React.CSSProperties = {
  /* Slightly more opaque background lets us cut the backdrop blur from 20px→10px
     and drop the saturate() pass — both repaint every scroll frame on a sticky
     element — while keeping the frosted look. */
  background: 'rgba(255, 255, 255, 0.82)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  borderBottomColor: 'rgba(15, 23, 42, 0.08)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close on scroll, lock body when open
  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    window.addEventListener('scroll', close, { passive: true, once: true })
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('scroll', close)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav
        className={`nav${menuOpen ? ' is-menu-open' : ''}`}
        id="nav"
        /* Open drawer wins over the scrolled glass so the header row matches
           the drawer's sheet exactly — see .nav.is-menu-open. */
        style={scrolled && !menuOpen ? GLASS_STYLE : undefined}
      >
        <a href="#" className="nav-brand">
          <img className="nav-brand-icon" src={NAV_LOGO_ICON} alt="JobNova icon" />
          <img className="nav-brand-wordmark" src={NAV_LOGO_WORDMARK} alt="JobNova" />
        </a>

        <div className="nav-tabs">
          <a href="#features"     className="nav-link">Features</a>
          <a href="#pricing"      className="nav-link">Pricing</a>
          <a href="#testimonials" className="nav-link">Testimonials</a>
          <a href="#faq"          className="nav-link">FAQs</a>
          <div className="nav-affiliate">
            <a href="#" className="nav-link">Affiliate</a>
            <span className="nav-badge">30%</span>
          </div>
        </div>

        <div className="nav-actions">
          <a href="#" className="btn btn-dark">Find Talents</a>
          <div className="nav-divider" />
          <a href="/jobs" className="btn btn-ghost">Login</a>
          <a href="/auth/login" className="btn btn-primary">
            Sign Up
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <button
          className={`nav-hamburger${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`nav-mobile${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="nav-mobile-links">
          <a href="#features"     className="nav-mobile-link" onClick={close}>Features</a>
          <a href="#pricing"      className="nav-mobile-link" onClick={close}>Pricing</a>
          <a href="#testimonials" className="nav-mobile-link" onClick={close}>Testimonials</a>
          <a href="#faq"          className="nav-mobile-link" onClick={close}>FAQs</a>
          <div className="nav-mobile-affiliate">
            <a href="#" className="nav-mobile-link" onClick={close}>Affiliate</a>
            <span className="nav-badge">30%</span>
          </div>
        </div>
        <div className="nav-mobile-actions">
          <a href="/jobs"       className="btn btn-ghost nav-mobile-btn" onClick={close}>Login</a>
          <a href="/auth/login" className="btn btn-primary nav-mobile-btn" onClick={close}>
            Sign Up
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && <div className="nav-overlay" onClick={close} aria-hidden="true" />}
    </>
  )
}
