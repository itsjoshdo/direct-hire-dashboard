'use client'

import { useEffect, useState } from 'react'
import HeroCounter from './HeroCounter'

const HERO_BADGE_ICON = '/img/hero/badge_icon.svg'

const jobCards = [
  {
    company: 'Google',
    logo: '/img/hero/google.png',
    title: 'Product Designer',
    location: 'Remote · Full-time',
    time: 'Posted 1m ago',
    cls: 'job-card-1',
  },
  {
    company: 'Stripe',
    logo: '/img/hero/stripe.png',
    title: 'Software Engineer',
    location: 'New York · Hybrid',
    time: 'Posted 2m ago',
    cls: 'job-card-2',
  },
  {
    company: 'Apple',
    logo: '/img/hero/apple.png',
    title: 'iOS Developer',
    location: 'Cupertino · On-site',
    time: 'Posted 3m ago',
    cls: 'job-card-3',
  },
]

const TOASTS = [
  { logo: '/img/hero/airbnb.png',  company: 'Airbnb',  role: 'UX Researcher',       time: 'Just now' },
  { logo: '/img/hero/netflix.png', company: 'Netflix', role: 'Data Scientist',       time: '1m ago'   },
  { logo: '/img/hero/uber.png',    company: 'Uber',    role: 'Operations Manager',   time: '2m ago'   },
  { logo: '/img/hero/figma.png',   company: 'Figma',   role: 'Developer Advocate',   time: '3m ago'   },
  { logo: '/img/hero/vercel.png',  company: 'Vercel',  role: 'Solutions Architect',  time: '4m ago'   },
]


export default function Hero() {
  const [toastIdx, setToastIdx] = useState(0)
  const [toastKey, setToastKey] = useState(0)

  useEffect(() => {
    setToastIdx(Math.floor(Math.random() * TOASTS.length))
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setToastIdx(i => (i + 1) % TOASTS.length)
      setToastKey(k => k + 1)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const toast = TOASTS[toastIdx]

  return (
    <section className="hero" id="hero">
      <div className="hero-card">

        {/* Left Content */}
        <div className="hero-left fade-up">
          <div className="hero-text-group">
            <div className="hero-pill">
              <img src={HERO_BADGE_ICON} alt="" width={20} height={20} />
              <span>We apply. You interview.</span>
            </div>

            <h1 className="hero-heading">
              The New Way Talent Meets{' '}
              <span className="hero-heading-accent">Opportunity</span>{' '}
              in the AI Era.
            </h1>

            <div className="hero-subtext-group">
              <p className="hero-subtext">
                We work for your career — even while you sleep.
              </p>
              <p className="hero-subtext hero-subtext--muted">
                Discover opportunities · Optimize your resume · Auto-apply 24/7
              </p>
            </div>
          </div>

          <a href="/auth/login" className="cta-btn cta-btn--hero">
            Start for Free <span className="cta-btn-arrow" aria-hidden="true">→</span>
          </a>
        </div>

        {/* Right Visual — Product mockup + floating cards */}
        <div className="hero-right">
          <div className="hero-product-wrap">
            {/*
              LCP image — see the matching <link rel="preload"> in app/layout.tsx;
              the two must stay in sync or the browser fetches the image twice.

              The <source> is media-gated because .hero-right is display:none below
              860px, yet a hidden <img> is still downloaded. Under 860px no source
              matches, so the browser falls back to the img's own 640w src (34KB)
              and never fetches the full-size art nobody can see.

              The art is square and object-fit:cover into a ~680x738 box, so the
              crop is small and height is the binding dimension: 1600w covers a
              DPR-2 laptop (needs ~1476px), 2400w covers wide/retina desktops.

              The slot is 50vw at every desktop width (left edge on the 50vw
              column seam, right edge bleeding to the viewport edge). Below
              1400px the box is taller than it is wide, so `sizes` states 760px
              -- the height, not the width -- because that is what cover has to
              fill. Understating it here is what fetches a soft image.
            */}
            <picture>
              <source
                media="(min-width: 860px)"
                type="image/webp"
                srcSet="/img/hero/mockup-7-1600.webp 1600w, /img/hero/mockup-7-2400.webp 2400w"
                sizes="(min-width: 1400px) 50vw, 760px"
              />
              <img
                className="hero-product-img"
                src="/img/hero/mockup-7-640.webp"
                alt="JobNova AI application dashboard"
                width={1600}
                height={1600}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>

          {/* Floating Job Cards */}
          {jobCards.map((card) => (
            <div key={card.company} className={`hero-job-card ${card.cls}`}>
              <div className="hero-job-header">
                <img src={card.logo} alt={card.company} className="hero-job-logo-img" />
                <span className="hero-job-company">{card.company}</span>
              </div>
              <div className="hero-job-title">{card.title}</div>
              <div className="hero-job-meta">{card.location}</div>
              <div className="hero-job-time">
                <span className="hero-job-dot" aria-hidden="true" />
                {card.time}
              </div>
            </div>
          ))}

          {/* Live applications counter */}
          <div className="hero-counter-chip">
            <HeroCounter />
          </div>

          {/* Cycling "just applied" toast */}
          <div className="hero-toast-wrap">
            <div className="hero-toast" key={toastKey}>
              <img
                className="hero-toast-logo"
                src={toast.logo}
                alt={toast.company}
              />
              <div className="hero-toast-text">
                <span className="hero-toast-action">
                  <span className="hero-toast-check" aria-hidden="true">✓</span>
                  Auto Applied · {toast.company}
                </span>
                <span className="hero-toast-meta">{toast.role} · {toast.time}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
