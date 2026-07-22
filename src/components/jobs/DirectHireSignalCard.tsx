'use client'
import { useState } from 'react'
import type { DirectHireSignal } from './directHireData'
import { MatchRing, getJobCardMatchTier } from './JobCard'

export const LinkedInGlyph = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

/** LinkedIn profile photo with an initials fallback (no blue source badge — the
 *  "via LinkedIn" cue lives in the meta row and on the Contact button instead).
 *  While locked, the manager's identity is withheld — that's what connecting buys. */
function SignalAvatar({ signal, locked }: { signal: DirectHireSignal; locked: boolean }) {
  const [imgError, setImgError] = useState(false)
  const initials = locked
    ? 'HM'
    : signal.hiringManagerName
        .split(' ')
        .slice(0, 2)
        .map(w => w[0])
        .join('')
  const showPhoto = !locked && !!signal.hiringManagerPhotoUrl && !imgError

  return (
    <div className="dh-av">
      {showPhoto ? (
        <img
          className="dh-av-img"
          src={signal.hiringManagerPhotoUrl as string}
          alt={signal.hiringManagerName}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="dh-av-fallback">{initials}</div>
      )}
    </div>
  )
}

/** Freshness tier drives the recency pill — the card's hero signal. */
type RecencyTier = 'fresh' | 'warm' | 'cool'
function getRecencyTier(daysAgo: number): RecencyTier {
  if (daysAgo <= 1) return 'fresh'
  if (daysAgo <= 3) return 'warm'
  return 'cool'
}

type Props = {
  signal: DirectHireSignal
  onContact: (signal: DirectHireSignal) => void
  /** Preview mode: the manager stays anonymous and every action routes to connect. */
  locked?: boolean
  onLockedAction?: () => void
}

export default function DirectHireSignalCard({ signal, onContact, locked = false, onLockedAction }: Props) {
  const openPost = () => {
    if (locked) {
      onLockedAction?.()
      return
    }
    window.open(signal.linkedInPostUrl, '_blank', 'noopener,noreferrer')
  }

  const handleContact = (e: React.MouseEvent) => {
    e.stopPropagation() // don't double-trigger the card's open handler
    if (locked) {
      onLockedAction?.()
      return
    }
    onContact(signal)
  }

  // Always show the match ring whenever a score exists — no threshold, low scores included.
  const showMatch = typeof signal.matchScore === 'number'
  const recencyTier = getRecencyTier(signal.postedDaysAgo)

  // Show at most 2 category chips; collapse any extras into a "+N" chip.
  const categoryChips = signal.categories.slice(0, 2)
  const overflowCount = signal.categories.length - categoryChips.length

  const card = (
    <article
      className={`dh-card${locked ? ' dh-card--locked' : ''}`}
      role="link"
      tabIndex={0}
      aria-label={
        locked
          ? `Connect LinkedIn to see who is hiring for ${signal.jobTitle} at ${signal.companyName}`
          : `Open LinkedIn post for ${signal.jobTitle} at ${signal.companyName}`
      }
      onClick={openPost}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          openPost()
        }
      }}
    >
      {/* Top row — hiring manager + recency pill (hero) */}
      <div className="dh-card-top">
        <SignalAvatar signal={signal} locked={locked} />
        <div className="dh-mgr">
          <p className="dh-mgr-name">{locked ? 'Hiring Manager' : signal.hiringManagerName}</p>
          <p className="dh-mgr-title">
            {signal.hiringManagerTitle} · {signal.companyName}
          </p>
        </div>
        <span className={`dh-rec dh-rec--${recencyTier}`}>
          <span className="dh-rec-dot" />
          {signal.postedAt}
        </span>
      </div>

      {/* Role + match ring (secondary), then meta */}
      <div className="dh-card-body">
        <div className="dh-body-main">
          <h3
            className="dh-role"
            onClick={e => {
              e.stopPropagation()
              openPost()
            }}
          >
            {signal.jobTitle}
          </h3>
          <div className="dh-meta-row">
            <span className="dh-meta-item">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="dh-loc">{signal.location}</span>
            </span>
            <span className="dh-meta-dot" />
            <span className="dh-source">
              <LinkedInGlyph size={11} />
              via LinkedIn
            </span>
          </div>
        </div>
        {showMatch && (
          <MatchRing pct={signal.matchScore as number} tier={getJobCardMatchTier(signal.matchScore as number)} />
        )}
      </div>

      {/* Original LinkedIn post — 2-line snippet for context */}
      <p className="dh-preview">{signal.postPreview}</p>

      {/* Footer — category chips (left) + Contact (right) on one row */}
      <div className="dh-card-ft">
        {categoryChips.length > 0 && (
          <div className="dh-chips">
            {categoryChips.map(c => (
              <span key={c} className="jb-tag">
                {c}
              </span>
            ))}
            {overflowCount > 0 && <span className="jb-tag dh-tag--more">+{overflowCount}</span>}
          </div>
        )}
        <button className="dh-contact-btn" onClick={handleContact}>
          <LinkedInGlyph size={12} />
          {locked ? 'Connect to contact' : 'Contact'}
          <svg className="dh-contact-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </article>
  )

  if (!locked) return card

  // The flag sits outside the card because the card is desaturated with a CSS
  // filter, and a filter drains its whole subtree — a child can't opt back into
  // colour. Keeping it out here is what lets the lime survive.
  return (
    <div className="dh-sample-wrap">
      <p className="dh-sample-flag">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="13" /><line x1="12" y1="16.5" x2="12" y2="16.5" />
        </svg>
        Example
      </p>
      {card}
    </div>
  )
}
