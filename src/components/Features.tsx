'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import FeatureVisualAgent from './FeatureVisualAgent'
import FeatureVisualResume from './FeatureVisualResume'
import FeatureVisualAutoApply from './FeatureVisualAutoApply'

const LottiePlayer = dynamic(
  () => import('@lottiefiles/react-lottie-player').then(mod => mod.Player),
  { ssr: false }
)

const DURATION = 6000

type Feature = {
  id: string
  label: string
  title: string
  body: string
  lottie?: string
  Visual?: React.ComponentType
}

const FEATURES: Feature[] = [
  {
    id: 'notification',
    label: 'Instant Job Notification',
    title: 'Be first before the listing goes public',
    body: 'Our neural network scans 50,000+ sources per second. Precision-matched alerts arrive before the job hits public boards — giving you a critical head start every time.',
    lottie: '/animations/Instant Job Notification.json',
  },
  {
    id: 'agent',
    label: 'AI Agent Support',
    title: 'A career advocate that never clocks out',
    body: 'A persistent AI agent that learns your goals, handles recruiter outreach, and manages your entire pipeline — all while you focus on life.',
    Visual: FeatureVisualAgent,
  },
  {
    id: 'resume',
    label: 'AI Resume Customizer',
    title: '100% ATS-optimized, 0% effort',
    body: 'Instantly re-tune your resume for every role. Tailored keywords and perfect formatting — automatically adapted to pass every ATS filter.',
    Visual: FeatureVisualResume,
  },
  {
    id: 'auto-apply',
    label: 'AI Auto Apply',
    title: '300+ jobs applied while you live your life',
    body: 'Set your criteria once. Our agent automatically applies to matching positions around the clock — no forms, no repetition, no burnout.',
    Visual: FeatureVisualAutoApply,
  },
]

export default function Features() {
  const [active, setActive] = useState(0)
  const [epoch, setEpoch] = useState(0)

  const advance = () => {
    setActive(prev => (prev + 1) % FEATURES.length)
    setEpoch(e => e + 1)
  }

  const jumpTo = (i: number) => {
    setActive(i)
    setEpoch(e => e + 1)
  }

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header section-header--center">
          <p className="section-label">✦ How It Works</p>
          <h2 className="section-title">Discover. Optimize. Apply.</h2>
          <p className="section-body">
            Your AI agent handles every step — you just show up to interviews.
          </p>
        </div>

        <div className="features-body">
          {/* Left: feature list */}
          <div className="features-list">
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                className={`features-item${i === active ? ' is-active' : ''}`}
                onClick={() => i !== active && jumpTo(i)}
              >
                <div className="features-item-content">
                  <p className="features-item-label">{f.label}</p>
                  <h3 className="features-item-title">{f.title}</h3>
                  <div className="features-item-desc">
                    <div className="features-item-desc-inner">
                      <p>{f.body}</p>
                    </div>
                  </div>
                </div>
                <div className="features-progress">
                  {i === active && (
                    <div
                      key={`pb-${active}-${epoch}`}
                      className="features-progress-bar"
                      style={{ animationDuration: `${DURATION}ms` }}
                      onAnimationEnd={advance}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: preview */}
          <div className="features-preview-wrap">
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                className={`features-preview features-preview--${f.id}${i === active ? ' is-active' : ''}`}
              >
                {f.lottie ? (
                  <LottiePlayer
                    key={i === active ? `lottie-${epoch}` : `lottie-idle-${i}`}
                    autoplay
                    loop
                    src={f.lottie}
                    className="features-lottie"
                  />
                ) : f.Visual ? (
                  <f.Visual key={i === active ? `visual-${epoch}` : `visual-idle-${i}`} />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
