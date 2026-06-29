'use client'

import { useEffect, useRef, useState } from 'react'
import { ScanLine, Check, Clock, Sparkles, Briefcase, MapPin, DollarSign, Bell, Zap, Cog, X, SlidersHorizontal } from 'lucide-react'

const sources = [
  { name: 'LinkedIn',      logo: '/img/logos/linkedin.png' },
  { name: 'Indeed',        logo: '/img/logos/indeed.png' },
  { name: 'Glassdoor',     logo: '/img/logos/glassdoor.png' },
  { name: 'ZipRecruiter',  logo: '/img/logos/zip-recruiter.png' },
  { name: 'Monster',       logo: '/img/logos/monster.png' },
  { name: 'CareerBuilder', logo: '/img/logos/career-builder.png' },
  { name: 'Dice',          logo: '/img/logos/dice.png' },
]

/* Companies shown inside the "Instant Job Notification" grid and the
   "AI Auto Apply" intake/output cards — kept separate from the companies
   used in the hero (Google, Stripe, Apple, Airbnb, Netflix, Uber, Figma,
   Vercel) and the Direct Hire Signal panel below. */
type Company = { name: string; logo: string }

const COMPANY_POOL: Company[] = [
  // Recognizable anchors — kept from the original set
  { name: 'Microsoft',              logo: '/img/logos/companies/microsoft.png' },
  { name: 'Salesforce',             logo: '/img/logos/companies/salesforce.png' },
  { name: 'Slack',                  logo: '/img/logos/companies/slack.png' },
  { name: 'Notion',                 logo: '/img/logos/companies/notion.png' },
  { name: 'Atlassian',              logo: '/img/logos/companies/atlassian.png' },
  { name: 'Asana',                  logo: '/img/logos/companies/asana.png' },
  { name: 'Zoom',                   logo: '/img/logos/companies/zoom.png' },
  { name: 'GitHub',                 logo: '/img/logos/companies/github.png' },
  { name: 'Cloudflare',             logo: '/img/logos/companies/cloudflare.png' },
  { name: 'ServiceNow',             logo: '/img/logos/companies/servicenow.png' },
  { name: 'Oracle',                 logo: '/img/logos/companies/oracle.png' },
  { name: 'SAP',                    logo: '/img/logos/companies/sap.png' },
  { name: 'Intel',                  logo: '/img/logos/companies/intel.png' },
  { name: 'NVIDIA',                 logo: '/img/logos/companies/nvidia.png' },
  { name: 'Cisco',                  logo: '/img/logos/companies/cisco.png' },
  { name: 'IBM',                    logo: '/img/logos/companies/ibm.png' },
  { name: 'Shopify',                logo: '/img/logos/companies/shopify.png' },
  { name: 'Squarespace',            logo: '/img/logos/companies/squarespace.png' },
  { name: 'Adobe',                  logo: '/img/logos/companies/adobe.png' },
  { name: 'Amazon',                 logo: '/img/logos/companies/amazon.png' },
  { name: 'Meta',                   logo: '/img/logos/companies/meta.png' },
  { name: 'Spotify',                logo: '/img/logos/companies/spotify.png' },

  // Frontier AI labs / model companies
  { name: 'OpenAI',                 logo: '/img/logos/companies/openai.png' },
  { name: 'Anthropic',              logo: '/img/logos/companies/anthropic.png' },
  { name: 'xAI',                    logo: '/img/logos/companies/xai.png' },
  { name: 'Mistral AI',             logo: '/img/logos/companies/mistral-ai.png' },
  { name: 'Perplexity',             logo: '/img/logos/companies/perplexity.png' },
  { name: 'Hugging Face',           logo: '/img/logos/companies/hugging-face.png' },
  { name: 'DeepSeek',               logo: '/img/logos/companies/deepseek.png' },
  { name: 'World Labs',             logo: '/img/logos/companies/world-labs.png' },
  { name: 'Midjourney',             logo: '/img/logos/companies/midjourney.png' },
  { name: 'Runway',                 logo: '/img/logos/companies/runway.png' },
  { name: 'ElevenLabs',             logo: '/img/logos/companies/elevenlabs.png' },
  { name: 'Black Forest Labs',      logo: '/img/logos/companies/black-forest-labs.png' },
  { name: 'Suno',                   logo: '/img/logos/companies/suno.png' },
  { name: 'Udio',                   logo: '/img/logos/companies/udio.png' },
  { name: 'Pika',                   logo: '/img/logos/companies/pika.png' },
  { name: 'Thinking Machines Lab',  logo: '/img/logos/companies/thinking-machines-lab.png' },

  // AI infrastructure / compute / dev tools
  { name: 'Databricks',             logo: '/img/logos/companies/databricks.png' },
  { name: 'Scale AI',               logo: '/img/logos/companies/scale-ai.png' },
  { name: 'CoreWeave',              logo: '/img/logos/companies/coreweave.png' },
  { name: 'Cerebras',               logo: '/img/logos/companies/cerebras.png' },
  { name: 'Cursor',                 logo: '/img/logos/companies/cursor.png' },
  { name: 'Replit',                 logo: '/img/logos/companies/replit.png' },
  { name: 'Vercel',                 logo: '/img/logos/companies/vercel.png' },
  { name: 'Glean',                  logo: '/img/logos/companies/glean.png' },

  // Fintech unicorns
  { name: 'Stripe',                 logo: '/img/logos/companies/stripe.png' },
  { name: 'Plaid',                  logo: '/img/logos/companies/plaid.png' },
  { name: 'Ramp',                   logo: '/img/logos/companies/ramp.png' },
  { name: 'Brex',                   logo: '/img/logos/companies/brex.png' },
  { name: 'Deel',                   logo: '/img/logos/companies/deel.png' },
  { name: 'Rippling',               logo: '/img/logos/companies/rippling.png' },
  { name: 'Revolut',                logo: '/img/logos/companies/revolut.png' },
  { name: 'Monzo',                  logo: '/img/logos/companies/monzo.png' },
  { name: 'Wise',                   logo: '/img/logos/companies/wise.png' },
  { name: 'Nubank',                 logo: '/img/logos/companies/nubank.png' },
  { name: 'Chime',                  logo: '/img/logos/companies/chime.png' },
  { name: 'Navan',                  logo: '/img/logos/companies/navan.png' },

  // Consumer / other famous high-growth startups
  { name: 'Linear',                 logo: '/img/logos/companies/linear.png' },
  { name: 'Discord',                logo: '/img/logos/companies/discord.png' },
  { name: 'Robinhood',              logo: '/img/logos/companies/robinhood.png' },
  { name: 'Coinbase',               logo: '/img/logos/companies/coinbase.png' },
  { name: 'Anduril',                logo: '/img/logos/companies/anduril.png' },
  { name: 'SpaceX',                 logo: '/img/logos/companies/spacex.png' },
  { name: 'Waymo',                  logo: '/img/logos/companies/waymo.png' },
  { name: 'Neuralink',              logo: '/img/logos/companies/neuralink.png' },
  { name: 'Saronic',                logo: '/img/logos/companies/saronic.png' },
]

function byName(name: string): Company {
  const company = COMPANY_POOL.find(c => c.name === name)
  if (!company) throw new Error(`Unknown company: ${name}`)
  return company
}

function shuffle<T>(arr: T[]): T[] {
  const next = [...arr]
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

type Feature = {
  id: string
  label: string
  title: string
  body: string
  duration: number
}

const FEATURES: Feature[] = [
  {
    id: 'notification',
    label: 'Instant Job Notification',
    title: 'Be first before the listing goes public',
    body: 'We monitor 15,000+ company career pages directly, catching openings the moment they go live — before they ever hit LinkedIn or Indeed. You get the alert first.',
    duration: 11000,
  },
  {
    id: 'auto-apply',
    label: 'AI Auto Apply',
    title: '300+ jobs applied while you live your life',
    body: 'Set your criteria once and walk away. Other tools still make you review and submit each match — JobNova is the only platform that applies fully hands-free, around the clock.',
    duration: 11000,
  },
  {
    id: 'resume',
    label: 'AI Resume Customizer',
    title: '100% ATS-optimized, 0% effort',
    body: 'Instantly re-tune your resume for every role. Tailored keywords and perfect formatting — automatically adapted to pass every ATS filter.',
    duration: 11000,
  },
  {
    id: 'direct-hire',
    label: 'Direct Hire Signal',
    title: 'Skip the void. Connect to who\'s actually hiring.',
    body: 'JobNova finds the real hiring manager behind every role and secures a direct referral on your behalf — so a real human knows your name before you apply.',
    duration: 11000,
  },
]

/* Counts from 0 → target with an ease-out curve, restarting each time the
   panel becomes active (and resetting to 0 while it's hidden). */
function useCountUp(target: number, active: boolean, duration = 1500) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) {
      setValue(0)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

/* ── Instant Job Notification ─────────────────────────────────────
   A live monitoring console. A dense grid of company career pages is
   continuously swept by a radar; the instant a page posts a new role
   the tile pings and an alert fires — and a head-start timeline shows
   JobNova alerting you *now*, hours before the role surfaces on the
   job boards. */
/* A 6×4 grid of company career pages. Most tiles are anonymous placeholder
   cards; a rotating subset show a real watched-company logo. Every cycle,
   one anonymous tile "becomes" a newly-detected company (a different one
   than is currently shown anywhere on the grid) while one existing logo
   tile reverts back to anonymous — so the grid is always partway between
   generic and identified, mimicking new postings being found live. */
const PAGE_COUNT = 50
const ACTIVE_LOGO_COUNT = 18
const ROLE_POOL = [
  'Product Designer', 'Software Engineer', 'Data Scientist', 'Frontend Engineer',
  'Product Manager', 'UX Researcher', 'DevOps Engineer', 'Operations Manager',
  'Marketing Lead', 'Financial Analyst', 'Backend Engineer', 'Account Executive',
]

type GridTile = Company | null
type Hit = { cell: number; company: Company; role: string } | null

function initialTiles(): GridTile[] {
  const tiles: GridTile[] = Array(PAGE_COUNT).fill(null)
  const cells = shuffle([...Array(PAGE_COUNT).keys()]).slice(0, ACTIVE_LOGO_COUNT)
  const companies = shuffle(COMPANY_POOL).slice(0, ACTIVE_LOGO_COUNT)
  cells.forEach((cell, i) => { tiles[cell] = companies[i] })
  return tiles
}

/* Flip one anonymous tile to a freshly-detected company and revert one
   existing logo tile back to anonymous, keeping the logo count steady. */
function flipTiles(tiles: GridTile[]): { tiles: GridTile[]; hit: Hit } {
  const empties = tiles.reduce<number[]>((acc, t, i) => (t === null ? [...acc, i] : acc), [])
  const filled = tiles.reduce<number[]>((acc, t, i) => (t !== null ? [...acc, i] : acc), [])
  if (!empties.length || !filled.length) return { tiles, hit: null }

  const newCell = empties[Math.floor(Math.random() * empties.length)]
  const revertCell = filled[Math.floor(Math.random() * filled.length)]
  const shown = new Set(tiles.filter((t): t is Company => t !== null).map(c => c.name))
  const available = COMPANY_POOL.filter(c => !shown.has(c.name))
  const pool = available.length ? available : COMPANY_POOL
  const company = pool[Math.floor(Math.random() * pool.length)]

  const next = [...tiles]
  next[revertCell] = null
  next[newCell] = company

  const role = ROLE_POOL[Math.floor(Math.random() * ROLE_POOL.length)]
  return { tiles: next, hit: { cell: newCell, company, role } }
}

function InstantAlertMock({ active }: { active: boolean }) {
  const [grid, setGrid] = useState<{ tiles: GridTile[]; hit: Hit }>(() => ({
    tiles: Array(PAGE_COUNT).fill(null),
    hit: null,
  }))
  const [pages, setPages] = useState(15000)

  /* Flip a tile to a newly-detected company on a steady cadence. */
  useEffect(() => {
    if (!active) { setGrid({ tiles: Array(PAGE_COUNT).fill(null), hit: null }); return }
    setGrid(flipTiles(initialTiles()))
    const id = setInterval(() => setGrid(prev => flipTiles(prev.tiles)), 3400)
    return () => clearInterval(id)
  }, [active])

  const { tiles, hit } = grid

  /* Ramp the live "pages watched" counter, then keep it ticking. */
  useEffect(() => {
    if (!active) { setPages(15000); return }
    let raf = 0
    const start = performance.now()
    const from = 15000, to = 15247, dur = 1400
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setPages(Math.round(from + (to - from) * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const ticker = setInterval(() => setPages(p => p + Math.floor(Math.random() * 2) + 1), 1100)
    return () => { cancelAnimationFrame(raf); clearInterval(ticker) }
  }, [active])

  return (
    <div className="ijn" key={active ? 'on' : 'off'}>
      {/* Header — scanner status bar */}
      <div className="ijn-head">
        <div className="ijn-scanner">
          <span className="ijn-scan-icon"><ScanLine size={16} strokeWidth={2.25} /></span>
          <div className="ijn-scan-copy">
            <span className="ijn-scan-title">
              Monitoring <b className="ijn-scan-num">{pages.toLocaleString()}+</b> career pages
            </span>
            <span className="ijn-scan-status">
              <span className="ijn-scan-track"><span className="ijn-scan-sweep" /></span>
              Scanning in real time
            </span>
          </div>
        </div>
      </div>

      {/* Monitoring grid with rotating radar sweep */}
      <div className="ijn-grid-wrap">
        <span className="ijn-radar" />
        <span className="ijn-radar-ring" />
        <div className="ijn-grid">
          {tiles.map((tile, i) => {
            const isHit = hit?.cell === i
            return tile ? (
              <div className={`ijn-cell ijn-cell--logo${isHit ? ' is-hit' : ''}`} key={i}>
                <img src={tile.logo} alt={tile.name} />
                {isHit && <span className="ijn-ping" />}
                {isHit && <span className="ijn-new-tag"><Zap size={9} strokeWidth={2.5} /> New</span>}
              </div>
            ) : (
              <div
                className="ijn-cell ijn-cell--page"
                key={i}
                style={{ ['--d' as string]: `${(i % 5) * 0.4 + i * 0.07}s` }}
              >
                <span className="ijn-page-bar" />
                <span className="ijn-page-bar ijn-page-bar--short" />
              </div>
            )
          })}
        </div>
      </div>

      {/* Instant alert — you're first */}
      <div className="ijn-alert" key={hit ? `${hit.cell}-${hit.company.name}` : 'init'}>
        <span className="ijn-alert-icon"><Bell size={17} strokeWidth={2.25} /></span>
        <div className="ijn-alert-body">
          <div className="ijn-alert-top">
            <span className="ijn-alert-title">New opening detected</span>
            <span className="ijn-first"><Zap size={11} strokeWidth={2.5} /> You're first</span>
          </div>
          <span className="ijn-alert-meta">
            {hit ? `${hit.role} at ${hit.company.name} · just now` : 'Scanning for new postings…'}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── AI Resume Customizer ─────────────────────────────────────────
   Two-phase story that visualises "re-tune your resume for every role":
   first a job description is scanned and its key requirements are
   extracted, then the resume is re-tailored to match — those same
   keywords injected and an ATS score counting to 99%. */
function ResumeMock({ active }: { active: boolean }) {
  const [phase, setPhase] = useState<'scan' | 'tailor'>('scan')
  const score = useCountUp(99, active && phase === 'tailor', 1500)
  const keywords = ['Roadmapping', 'AI / ML', 'Stakeholder Mgmt', 'Go-to-Market']

  /* split the 11000ms feature cycle 50/50 — scan for 5.5s, tailor for
     5.5s, then loop (resets to scan whenever the panel is hidden). */
  useEffect(() => {
    if (!active) { setPhase('scan'); return }
    const timers: ReturnType<typeof setTimeout>[] = []
    const run = () => {
      setPhase('scan')
      timers.push(setTimeout(() => setPhase('tailor'), 5500))
      timers.push(setTimeout(run, 11000))
    }
    run()
    return () => timers.forEach(clearTimeout)
  }, [active])

  return (
    <div className="resume-mock" key={active ? 'on' : 'off'}>
      {phase === 'scan' ? (
        <div className="resume-stage" key="scan">
          <div className="resume-mock-doc resume-jd">
            <span className="resume-scan" />
            <div className="resume-jd-head">
              <div className="resume-jd-id">
                <div className="resume-jd-logo" />
                <div>
                  <div className="resume-doc-name">Senior Product Manager</div>
                  <div className="resume-jd-posted"><Clock size={10} /> Posted 2h ago</div>
                </div>
              </div>
              <span className="resume-jd-badge"><Briefcase size={11} /> Job Description</span>
            </div>

            <div className="resume-jd-meta">
              <span className="resume-jd-chip"><MapPin size={11} /> Remote</span>
              <span className="resume-jd-chip"><Briefcase size={11} /> Full-time</span>
              <span className="resume-jd-chip"><DollarSign size={11} /> $180k–$220k</span>
            </div>

            <div className="resume-jd-section">
              <div className="resume-jd-label">What you'll do</div>
              <div className="resume-jd-reqs">
                <div className="resume-jd-req"><span className="resume-jd-dot" /><span className="resume-jd-bar" style={{ width: '90%' }} /></div>
                <div className="resume-jd-req"><span className="resume-jd-dot" /><span className="resume-jd-bar" style={{ width: '78%' }} /></div>
              </div>
            </div>

            <div className="resume-jd-section">
              <div className="resume-jd-label">Requirements</div>
              <div className="resume-jd-reqs">
                {keywords.map((k, i) => (
                  <div className="resume-jd-req" key={k}>
                    <span className="resume-jd-dot" />
                    <span className="resume-jd-tag" style={{ ['--d' as string]: `${0.5 + i * 0.42}s` }}>{k}</span>
                    <span className="resume-jd-bar" style={{ width: ['34%', '26%', '38%', '28%'][i] }} />
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="resume-scanbar">
            <span className="resume-scanbar-icon"><ScanLine size={18} strokeWidth={2.25} /></span>
            <div className="resume-meter-text">
              <span className="resume-meter-title">Scanning job description</span>
              <span className="resume-meter-sub">Extracting role requirements…</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="resume-stage" key="tailor">
          <div className="resume-mock-doc resume-cv">
            <div className="resume-cv-head">
              <div className="resume-cv-id">
                <div className="resume-cv-avatar" />
                <div>
                  <div className="resume-doc-name">My Resume</div>
                  <div className="resume-doc-role">Senior Product Manager</div>
                </div>
              </div>
              <div className="resume-cv-contact">
                <span className="resume-cv-contact-line" style={{ width: 56 }} />
                <span className="resume-cv-contact-line" style={{ width: 40 }} />
                <span className="resume-cv-contact-line" style={{ width: 48 }} />
              </div>
            </div>

            <div className="resume-cv-section">
              <div className="resume-cv-label">Summary</div>
              <div className="resume-cv-summary">
                <span className="resume-cv-bar resume-cv-bar--meta" style={{ width: '97%' }} />
                <span className="resume-cv-bar resume-cv-bar--meta" style={{ width: '86%' }} />
              </div>
            </div>

            <div className="resume-cv-section">
              <div className="resume-cv-label">Experience</div>
              <div className="resume-cv-entry">
                <div className="resume-cv-entry-top">
                  <span className="resume-cv-bar resume-cv-bar--title" style={{ width: 150 }} />
                  <span className="resume-cv-bar resume-cv-bar--date" style={{ width: 58 }} />
                </div>
                <span className="resume-cv-bar resume-cv-bar--meta" style={{ width: '34%' }} />
                <div className="resume-cv-bullets">
                  <span className="resume-cv-bullet"><i /><b style={{ width: '88%' }} /></span>
                </div>
              </div>
              <div className="resume-cv-entry">
                <div className="resume-cv-entry-top">
                  <span className="resume-cv-bar resume-cv-bar--title" style={{ width: 128 }} />
                  <span className="resume-cv-bar resume-cv-bar--date" style={{ width: 52 }} />
                </div>
                <span className="resume-cv-bar resume-cv-bar--meta" style={{ width: '30%' }} />
              </div>
            </div>

            <div className="resume-cv-section">
              <div className="resume-cv-label">Education</div>
              <div className="resume-cv-entry">
                <div className="resume-cv-entry-top">
                  <span className="resume-cv-bar resume-cv-bar--title" style={{ width: 138 }} />
                  <span className="resume-cv-bar resume-cv-bar--date" style={{ width: 50 }} />
                </div>
                <span className="resume-cv-bar resume-cv-bar--meta" style={{ width: '28%' }} />
              </div>
            </div>

            <div className="resume-cv-section">
              <div className="resume-cv-label">Skills · tailored to role</div>
              <div className="resume-doc-keywords">
                {keywords.map((k, i) => (
                  <span className="resume-kw" style={{ ['--d' as string]: `${0.35 + i * 0.22}s` }} key={k}>
                    <Sparkles size={11} /> {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="resume-meter">
            <div
              className="resume-meter-ring"
              style={{ ['--p' as string]: `${score * 3.6}deg` }}
            >
              <span className="resume-meter-num">{score}<i>%</i></span>
            </div>
            <div className="resume-meter-text">
              <span className="resume-meter-title">ATS Score · Tailored</span>
              <span className="resume-meter-sub">Re-tuned for this role</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ── AI Auto Apply ────────────────────────────────────────────────
   A filter + auto-apply engine: job findings stream in from every
   direction into a large intake, the machine filters out the irrelevant
   ones (dropped with an ✗) and auto-applies only to the matches, which
   leave the smaller output pipe in a single line as "✓ Applied". */
/* Spread across job functions — not just engineering — so every kind of
   job seeker sees their role flowing through the auto-apply. */
const OUT_FEED = [
  { role: 'Product Manager',   company: byName('OpenAI') },
  { role: 'Product Designer',  company: byName('Linear') },
  { role: 'Data Scientist',    company: byName('Databricks') },
  { role: 'Growth Marketer',   company: byName('Stripe') },
  { role: 'AI Engineer',       company: byName('Anthropic') },
  { role: 'Account Executive', company: byName('Vercel') },
]
const OUT_CYCLE = 18  // full cycle; 6 cards staggered evenly (~3s apart) — each
                      // slides out, dwells to read, then exits (no overlap)

/* Intake chips streaming in from each direction — distinct from the
   companies above so it reads as "many findings in, few matches out". */
const INTAKE_FEEDS: Record<'tl' | 'l' | 'bl', Company[]> = {
  tl: [byName('Scale AI'), byName('Perplexity'), byName('Glean'), byName('Cursor')],
  l:  [byName('Mistral AI'), byName('Hugging Face'), byName('Replit'), byName('Runway')],
  bl: [byName('Discord'), byName('Coinbase'), byName('Robinhood'), byName('Ramp')],
}

function AutoApplyMock({ active }: { active: boolean }) {
  const count = useCountUp(300, active, 1900)

  return (
    <div className="mch" key={active ? 'on' : 'off'}>
      <div className="mch-header">
        <div className="mch-criteria-bar">
          <span className="mch-criteria-icon"><SlidersHorizontal size={13} strokeWidth={2.25} /></span>
          <span className="mch-criteria-label">Your Criteria · Set Once</span>
          <span className="mch-criteria-chip">Senior</span>
          <span className="mch-criteria-chip">Remote</span>
          <span className="mch-criteria-chip">$120k+</span>
        </div>
        <div className="mch-clock-pill">
          <Clock size={12} strokeWidth={2.5} className="mch-clock-icon" /> Around the clock
        </div>
      </div>

      <div className="mch-stage">
        {/* intake — job findings stream in from three directions */}
        {(['tl', 'l', 'bl'] as const).map(dir => (
          <div className={`mch-feed mch-feed--${dir}`} key={dir}>
            {INTAKE_FEEDS[dir].map((co, n) => (
              <span className="mch-chip" style={{ ['--d' as string]: `${-n * 0.82}s` }} key={co.name}>
                <span className="mch-chip-ico"><img src={co.logo} alt={co.name} /></span>
                <span className="mch-chip-bars"><i /><i /></span>
              </span>
            ))}
          </div>
        ))}

        {/* the machine */}
        <div className="mch-unit">
          <span className="mch-mouth mch-mouth--in" />
          <span className="mch-mouth mch-mouth--out" />
          <div className="mch-body">
            <div className="mch-body-top">
              <span className="mch-vent" />
              <div className="mch-leds"><i style={{ ['--d' as string]: '0s' }} /><i style={{ ['--d' as string]: '0.4s' }} /><i style={{ ['--d' as string]: '0.8s' }} /></div>
            </div>
            <div className="mch-window">
              <span className="mch-core" />
              <div className="mch-gears">
                <span className="mch-gear mch-gear--1"><Cog size={46} strokeWidth={1.5} /></span>
                <span className="mch-gear mch-gear--2"><Cog size={34} strokeWidth={1.5} /></span>
                <span className="mch-gear mch-gear--3"><Cog size={40} strokeWidth={1.5} /></span>
              </div>
              <span className="mch-scan" />
            </div>
            <div className="mch-readout">
              <div className="mch-readout-num">{count}<i>+</i></div>
              <div className="mch-readout-meta">
                <span className="mch-readout-label">Matched &amp; applied</span>
                <span className="mch-readout-bar"><i /></span>
              </div>
            </div>
          </div>
          {/* stamp press over the output */}
          <div className="mch-stamp">
            <span className="mch-stamp-rod" />
            <span className="mch-stamp-head"><Check size={15} strokeWidth={3.5} /></span>
          </div>
        </div>

        {/* filtered out — irrelevant jobs are discarded */}
        <div className="mch-reject">
          {[0, 1, 2].map(n => (
            <span className="mch-chip mch-chip--reject" style={{ ['--d' as string]: `${-n * 1.7}s` }} key={n}>
              <span className="mch-chip-ico mch-chip-ico--x"><X size={10} strokeWidth={2.8} /></span>
              <span className="mch-chip-bars"><i /><i /></span>
            </span>
          ))}
        </div>

        {/* output — only the matches, applied, leaving in a single line */}
        <div className="mch-out">
          {OUT_FEED.map((c, i) => (
            <div className="mch-card mch-card--applied" style={{ ['--d' as string]: `${(i / OUT_FEED.length) * -OUT_CYCLE}s` }} key={i}>
              <span className="mch-card-logo"><img src={c.company.logo} alt={c.company.name} /></span>
              <div className="mch-card-text">
                <span className="mch-card-co">{c.company.name}</span>
                <span className="mch-card-sub mch-card-sub--ok"><Check size={9} strokeWidth={3.5} /> {c.role} · Applied</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Direct Hire Signal ───────────────────────────────────────────
   Hiring managers with their referral status and a confirmation banner. */
function DirectHireMock({ active }: { active: boolean }) {
  const managers = [
    { initial: 'O', color: '#635BFF', photo: '/img/headshots/olivia-bennet.png',  name: 'Olivia Bennett', title: 'Head of Engineering',  company: 'Stripe',    status: 'referred'    },
    { initial: 'M', color: '#5E6AD2', photo: '/img/headshots/marcus-webb.png',    name: 'Marcus Webb',    title: 'Design Lead',           company: 'Figma',     status: 'connected'   },
    { initial: 'S', color: '#E50914', photo: '/img/headshots/sofia-ramirez.png',  name: 'Sofia Ramirez',  title: 'VP of Product',         company: 'Netflix',   status: 'signal-sent' },
    { initial: 'A', color: '#4285F4', photo: '/img/headshots/amara-okafor.png',   name: 'Amara Okafor',   title: 'Engineering Manager',   company: 'Google',    status: 'referred'    },
    { initial: 'A', color: '#0866FF', photo: '/img/headshots/aisha-rahman.png',   name: 'Aisha Rahman',   title: 'Head of Talent',        company: 'Meta',      status: 'connected'   },
    { initial: 'T', color: '#1DB954', photo: '/img/headshots/tom-bradley.png',    name: 'Tom Bradley',    title: 'Senior Recruiter',      company: 'Spotify',   status: 'signal-sent' },
    { initial: 'M', color: '#FF0000', photo: '/img/headshots/mei-lin.png',        name: 'Mei Lin',        title: 'Creative Director',     company: 'Adobe',     status: 'referred'    },
    { initial: 'D', color: '#FF9900', photo: '/img/headshots/diego-morales.png',  name: 'Diego Morales',  title: 'Operations Manager',    company: 'Amazon',    status: 'connected'   },
    { initial: 'A', color: '#FF5A5F', photo: '/img/headshots/arjun-gupta.png',    name: 'Arjun Gupta',    title: 'Engineering Lead',      company: 'Airbnb',    status: 'signal-sent' },
    { initial: 'F', color: '#00C4CC', photo: '/img/headshots/fatima-ahmadi.png',  name: 'Fatima Ahmadi',  title: 'Head of Design',        company: 'Canva',     status: 'referred'    },
    { initial: 'H', color: '#0061FF', photo: '/img/headshots/hamza-haddad.png',   name: 'Hamza Haddad',   title: 'Director of Product',   company: 'Uber',      status: 'connected'   },
    { initial: 'M', color: '#1DB954', photo: '/img/headshots/mathew-wang.png',    name: 'Mathew Wang',    title: 'VP of Engineering',     company: 'Dropbox',   status: 'signal-sent' },
  ]
  const loop = [...managers, ...managers]
  return (
    <div className="dhm" key={active ? 'on' : 'off'}>
      <div className="dhm-stream">
        <div className="dhm-track">
          {loop.map((m, i) => (
            <div className="dhm-row" key={i}>
              <div className="dhm-avatar" style={{ background: m.color }}>
                <img className="dhm-avatar-img" src={m.photo} alt={m.name} loading="lazy" />
              </div>
              <div className="dhm-info">
                <span className="dhm-name">{m.name}</span>
                <span className="dhm-role">{m.title} · {m.company}</span>
              </div>
              <span className={`dhm-status dhm-status--${m.status}`}>
                {m.status === 'referred' ? '✓ Referred' : m.status === 'connected' ? 'Connected' : 'Signal sent'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="dhm-confirm">
        <div className="dhm-confirm-glow" />
        <div className="dhm-confirm-left">
          <span className="dhm-confirm-icon"><Check size={14} strokeWidth={3} /></span>
          <div className="dhm-confirm-copy">
            <span className="dhm-confirm-title">Referral confirmed</span>
            <span className="dhm-confirm-sub">Olivia Bennett · Head of Engineering at Stripe</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeaturePanel({ feature, active }: { feature: Feature; active: boolean }) {
  if (feature.id === 'notification') {
    return <InstantAlertMock active={active} />
  }
  if (feature.id === 'resume') {
    return <ResumeMock active={active} />
  }
  if (feature.id === 'auto-apply') {
    return <AutoApplyMock active={active} />
  }
  if (feature.id === 'direct-hire') {
    return <DirectHireMock active={active} />
  }
  return <div className={`features-preview-card features-preview-card--${feature.id}`} />
}

export default function Features() {
  const [active, setActive] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  /* Desktop: scroll progress through the tall track pins the panel and drives
     which of the four steps is active, so all four unfold before the page
     continues. Mobile (< 860px): the track isn't pinned and steps are tapped. */
  useEffect(() => {
    const isDesktop = () => window.matchMedia('(min-width: 860px)').matches
    let raf = 0
    const update = () => {
      raf = 0
      const el = scrollRef.current
      if (!el || !isDesktop()) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      if (total <= 0) return
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const scaled = (scrolled / total) * FEATURES.length
      const idx = Math.min(FEATURES.length - 1, Math.floor(scaled))
      setActive(idx)
      /* Per-frame fill fraction is written straight to the DOM as a CSS var so it
         never triggers a React re-render while the section is pinned. The active
         step's progress bar reads it via calc(var(--sub) * 100%). */
      el.style.setProperty('--sub', String(Math.min(Math.max(scaled - idx, 0), 1)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  /* On desktop a click scrolls to that step's band (scroll then drives active);
     on mobile it just selects the step. */
  const handleItemClick = (i: number) => {
    const el = scrollRef.current
    if (el && window.matchMedia('(min-width: 860px)').matches) {
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const target = window.scrollY + rect.top + ((i + 0.5) / FEATURES.length) * total
      window.scrollTo({ top: target, behavior: 'smooth' })
    } else {
      setActive(i)
    }
  }

  return (
    <section className="features" id="features">
      <div className="features-inner">
        {/* Section header */}
        <div className="container">
          <div className="section-header section-header--center scroll-fade">
            <p className="section-label">How It Works</p>
            <h2 className="section-title">Inside 15,000+ companies.<br />Before jobs go public.</h2>
            <p className="section-body">
              The real edge isn't job boards — it's direct access. JobNova monitors 15,000+ company career pages in real-time, catching openings the moment they're posted. Job boards are just the backup.
            </p>
          </div>

          {/* Primary source — company career pages */}
          <div className="features-primary-source scroll-fade">
            <div className="features-primary-stat">
              <span className="features-primary-num">15,000+</span>
              <span className="features-primary-unit">company career pages</span>
            </div>
            <div className="features-primary-divider" />
            <div className="features-primary-body">
              <p className="features-primary-desc">
                Monitored directly and in real-time. Most openings never reach LinkedIn or Indeed first — we catch them the moment they go live, giving you a window no job board can match.
              </p>
              <div className="features-primary-badge">
                <span className="features-primary-dot" />
                Our primary source
              </div>
            </div>
          </div>

          {/* Supplementary — job board logos */}
          <p className="features-sources-label scroll-fade">Also monitors every major job board</p>
          <div className="features-sources scroll-fade">
            {sources.map((s) => (
              <div key={s.name} className="features-source">
                <img
                  src={s.logo}
                  alt={s.name}
                  className="features-source-logo"
                  style={s.name === 'Monster' ? { borderRadius: 0 } : undefined}
                />
                <span className="features-source-name">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main content — pinned while scroll unfolds all four steps */}
        <div className="features-scroll" ref={scrollRef}>
          <div className="features-sticky">
            <div className="container features-body">

          {/* Left: feature list */}
          <div className="features-list">
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                className={`features-item${i === active ? ' is-active' : ''}`}
                onClick={() => handleItemClick(i)}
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
                  <div
                    className="features-progress-bar"
                    style={{ width: i < active ? '100%' : i === active ? 'calc(var(--sub, 0) * 100%)' : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right: preview */}
          <div className="features-preview-wrap">
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                className={`features-preview${i === active ? ' is-active' : ''}`}
              >
                <FeaturePanel feature={f} active={i === active} />
              </div>
            ))}
          </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
