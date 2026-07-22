'use client'
import { useState, useEffect, useMemo } from 'react'
import DirectHireSignalCard, { LinkedInGlyph } from './DirectHireSignalCard'
import ConnectLinkedInModal from './ConnectLinkedInModal'
import DirectHirePremiumModal from './DirectHirePremiumModal'
import LocationFilter from './LocationFilter'
import { FilterDropdownButton, SortPanelItemButton, SearchClearButton } from '@/components/Buttons'
import {
  CURRENT_USER,
  DIRECT_HIRE_SIGNALS,
  SAMPLE_SIGNALS,
  CATEGORY_OPTIONS,
  POSTED_OPTIONS,
  filterSignals,
  trackContactClick,
  type DirectHireSignal,
} from './directHireData'

const ONBOARDING_STEPS = ['Connect LinkedIn', 'Direct Hire Signals', 'Send Outreach in Bulk']

/** The three-step path to bulk outreach. Connecting completes step 1 and moves
 *  the active marker to step 2. */
function OnboardingStrip({
  connected,
  isPro,
  onConnect,
}: { connected: boolean; isPro: boolean; onConnect: () => void }) {
  const activeIndex = connected ? 1 : 0
  return (
    <div className={`dh-onboard${connected ? ' is-connected' : ''}`}>
      <div className="dh-onboard-main">
        {!connected && (
          <p className="dh-onboard-title">
            {isPro
              ? 'Connect LinkedIn to unlock Direct Hire Signals'
              : 'Direct Hire Signals is a Premium feature'}
            {/* A fact about the feature, shown to everyone — not a nag aimed at
                free users. Matches the demo's "Direct Hire Signals ✦ Premium". */}
            <span className="dh-prem-pill">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5c0 4.142 3.358 7.5 7.5 7.5-4.142 0-7.5 3.358-7.5 7.5 0-4.142-3.358-7.5-7.5-7.5 4.142 0 7.5-3.358 7.5-7.5Z" />
              </svg>
              Premium
            </span>
          </p>
        )}
        <ol className="dh-onboard-steps">
        {ONBOARDING_STEPS.map((label, i) => {
          const isActive = i === activeIndex
          const isDone = i < activeIndex
          return (
            <li
              key={label}
              className={`dh-onboard-step${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="dh-onboard-num">
                {isDone ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className="dh-onboard-label">{label}</span>
            </li>
          )
        })}
        </ol>
      </div>
      {connected ? (
        <span className="dh-onboard-connected">
          <LinkedInGlyph size={12} />
          LinkedIn connected
        </span>
      ) : (
        <button className="dh-contact-btn dh-contact-btn--linkedin" type="button" onClick={onConnect}>
          <LinkedInGlyph size={12} />
          Connect LinkedIn
          <svg className="dh-contact-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      )}
    </div>
  )
}

function SignalCardSkeleton() {
  return (
    <div className="dh-card dh-skel" aria-hidden="true">
      <div className="dh-card-top">
        <div className="dh-skel-av" />
        <div className="dh-skel-lines">
          <span className="dh-skel-line dh-skel-line--60" />
          <span className="dh-skel-line dh-skel-line--40" />
        </div>
        <span className="dh-skel-rec" />
      </div>
      <div className="dh-card-body">
        <div className="dh-body-main">
          <span className="dh-skel-line dh-skel-line--title" />
          <span className="dh-skel-line dh-skel-line--40" />
        </div>
        <span className="dh-skel-ring" />
      </div>
      <div className="dh-skel-preview">
        <span className="dh-skel-line dh-skel-line--full" />
        <span className="dh-skel-line dh-skel-line--60" />
      </div>
      <div className="dh-card-ft">
        <div className="dh-chips">
          <span className="dh-skel-pill" />
          <span className="dh-skel-pill" />
        </div>
        <span className="dh-skel-btn" />
      </div>
    </div>
  )
}

export default function DirectHireBoard() {
  const [loading, setLoading] = useState(true)
  // Connection is in-memory only, so a refresh always returns to the
  // disconnected state and the connect flow can be demoed again.
  const [connected, setConnected] = useState(false)
  const [connectOpen, setConnectOpen] = useState(false)
  const [premiumOpen, setPremiumOpen] = useState(false)

  // Entitlement. Stands in for a flag the server sends; defaults to the Free
  // state, which is what the rest of the dashboard already shows this user as.
  // `?pro=1` flips it so both states are demoable without editing code — read
  // in an effect rather than during render, so it can't desync hydration.
  //
  // This gate is presentation only. Every connected LinkedIn account is
  // billable — priced on peak simultaneous connections, so a connection can't
  // be un-billed within its period — which means the connect endpoint has to
  // reject unentitled callers server-side. This just stops the UI offering it.
  const [isPro, setIsPro] = useState(CURRENT_USER.isPro)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('pro')) setIsPro(true)
  }, [])

  /** Every route to connecting funnels through here, so the gate can't be
   *  bypassed by reaching for a different button. */
  const requestConnect = () => (isPro ? setConnectOpen(true) : setPremiumOpen(true))
  const [query, setQuery] = useState('')
  // Location is pre-filled from onboarding; multi-select via the shared dropdown.
  const [locations, setLocations] = useState<Set<string>>(new Set([CURRENT_USER.onboardingLocation]))
  const toggleLocation = (loc: string) => setLocations(prev => {
    const n = new Set(prev); n.has(loc) ? n.delete(loc) : n.add(loc); return n
  })
  const [category, setCategory] = useState<string>('All categories')
  const [postedDays, setPostedDays] = useState<number>(3) // default: last 3 days
  const [openFilter, setOpenFilter] = useState<string | null>(null)

  // Simulate the initial crawl/fetch so skeletons are visible.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  // Close any open dropdown when clicking outside its trigger/panel.
  useEffect(() => {
    if (openFilter === null) return
    const onDown = (e: PointerEvent) => {
      const root = document.querySelector<HTMLElement>(`[data-dh-filter="${openFilter}"]`)
      if (root && e.target instanceof Node && !root.contains(e.target)) setOpenFilter(null)
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [openFilter])

  const realResults = useMemo(
    () =>
      filterSignals(
        DIRECT_HIRE_SIGNALS,
        { query, locations, category, postedDays },
        CURRENT_USER.jobCategories,
      ),
    [query, locations, category, postedDays],
  )
  // Pre-connect there are no crawled signals, so the feed shows the fictional
  // samples verbatim — unfiltered, since filtering examples would imply they're
  // a live result set (and a narrow filter could empty the page entirely).
  const results = connected ? realResults : SAMPLE_SIGNALS

  const postedLabel = POSTED_OPTIONS.find(o => o.days === postedDays)?.label ?? 'Last 3 days'

  // Context line, e.g. "Showing Product Design, Engineering roles near New York"
  const shownCategories =
    category === 'All categories' ? CURRENT_USER.jobCategories.slice(0, 2).join(', ') : category
  const firstLoc = Array.from(locations)[0]
  const locShort = firstLoc ? firstLoc.split(',')[0].trim() : 'anywhere'

  const handleContact = (signal: DirectHireSignal) => {
    trackContactClick({
      userId: CURRENT_USER.id,
      signalId: signal.id,
      hiringManagerName: signal.hiringManagerName,
      companyName: signal.companyName,
      linkedInPostUrl: signal.linkedInPostUrl,
      clickedAt: new Date().toISOString(),
    })
    window.open(signal.linkedInPostUrl, '_blank', 'noopener,noreferrer')
  }

  const grid = (
    <div className={`dh-grid${connectOpen ? ' is-frozen' : ''}`}>
      {results.map(s => (
        <DirectHireSignalCard
          key={s.id}
          signal={s}
          onContact={handleContact}
          locked={!connected}
          onLockedAction={requestConnect}
        />
      ))}
    </div>
  )

  return (
    <>
      {/* Fixed filter row + compact context line (no page title — matches the
          tab-driven chrome of the Recommend Jobs tab) */}
      <div className="dh-head">
        <OnboardingStrip connected={connected} isPro={isPro} onConnect={requestConnect} />

        {/* Filter row — inert while previewing samples: nothing here should
            imply the examples are a live, filtered result set. */}
        <div className={`dh-filters${connected ? '' : ' is-inert'}`} inert={!connected}>
          <div className={`jb-search dh-search${query ? ' is-filled' : ''}`}>
            <svg className="jb-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            <input
              className="jb-search-input"
              placeholder="Search roles, companies, hiring managers…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && <SearchClearButton onClick={() => setQuery('')} />}
          </div>

          {/* Filter chips — one row beneath the search bar */}
          <div className="dh-filter-chips">
          {/* Location — unified with the Recommend tab's dropdown (pre-filled from onboarding) */}
          <LocationFilter
            open={openFilter === 'location'}
            onToggleOpen={() => setOpenFilter(f => (f === 'location' ? null : 'location'))}
            selected={locations}
            onToggle={toggleLocation}
            onReset={() => setLocations(new Set())}
          />

          {/* Category */}
          <div className="jb-drop-wrap" data-dh-filter="category">
            <FilterDropdownButton
              open={openFilter === 'category'}
              active={category !== 'All categories'}
              onClick={() => setOpenFilter(f => (f === 'category' ? null : 'category'))}
            >
              {category}
            </FilterDropdownButton>
            {openFilter === 'category' && (
              <div className="jb-filter-panel">
                {CATEGORY_OPTIONS.map(c => (
                  <SortPanelItemButton key={c} selected={category === c} onClick={() => { setCategory(c); setOpenFilter(null) }}>
                    {c}
                  </SortPanelItemButton>
                ))}
              </div>
            )}
          </div>

          {/* Posted date */}
          <div className="jb-drop-wrap" data-dh-filter="posted">
            <FilterDropdownButton
              open={openFilter === 'posted'}
              active={postedDays !== 3}
              onClick={() => setOpenFilter(f => (f === 'posted' ? null : 'posted'))}
            >
              {postedLabel}
            </FilterDropdownButton>
            {openFilter === 'posted' && (
              <div className="jb-filter-panel">
                {POSTED_OPTIONS.map(o => (
                  <SortPanelItemButton key={o.days} selected={postedDays === o.days} onClick={() => { setPostedDays(o.days); setOpenFilter(null) }}>
                    {o.label}
                  </SortPanelItemButton>
                ))}
              </div>
            )}
          </div>

          </div>
        </div>

        {connected && (
          <p className="dh-stats">
            <strong>{loading ? '—' : results.length}</strong> signal{results.length === 1 ? '' : 's'}
            <span className="dh-stats-dot" />
            Updated 2h ago
            <span className="dh-stats-dot" />
            Showing <span className="dh-stats-em">{shownCategories}</span> near{' '}
            <span className="dh-stats-em">{locShort}</span>
          </p>
        )}
      </div>

      {/* Scrolling results */}
      <div className="jb-list-scroll">
        {loading ? (
          <div className="dh-grid">
            {Array.from({ length: 6 }).map((_, i) => <SignalCardSkeleton key={i} />)}
          </div>
        ) : results.length > 0 ? (
          connected ? (
            grid
          ) : (
            /* Samples live inside their own framed region so the disclaimer
               frames every card at once, not just the one you're reading. */
            <section className="dh-samples" aria-label="Example Direct Hire Signals">
              <div className="dh-samples-hd">
                <span className="dh-samples-chip">Example preview</span>
                <p className="dh-samples-note">
                  These aren&apos;t real posts — they show what Direct Hire Signals looks like.
                  Connect LinkedIn to see real people hiring near you.
                </p>
              </div>
              {grid}
            </section>
          )
        ) : (
          <div className="dh-empty">
            <div className="dh-empty-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <p className="dh-empty-title">No direct hire signals found yet</p>
            <p className="dh-empty-desc">Try adjusting your location, job category, or posted date filters.</p>
            <a className="dh-empty-btn" href="#">Update Job Preferences</a>
          </div>
        )}
      </div>

      {connectOpen && (
        <ConnectLinkedInModal
          onClose={() => setConnectOpen(false)}
          onConnected={() => {
            setConnected(true)
            setConnectOpen(false)
          }}
        />
      )}

      {premiumOpen && (
        <DirectHirePremiumModal
          onClose={() => setPremiumOpen(false)}
          // DEMO: hands off to the connect flow so the gated → connected
          // journey can be walked end to end. Real destination is the plans
          // page — see DirectHirePremiumModal.
          onSeePlans={() => {
            setPremiumOpen(false)
            setConnectOpen(true)
          }}
        />
      )}
    </>
  )
}
