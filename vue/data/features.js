// Shared data + helpers for the "How It Works" / Features section.
// Ported verbatim from the original React implementation.

export const sources = [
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
   used in the hero and the Direct Hire Signal panel below. */
export const COMPANY_POOL = [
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

export function byName(name) {
  const company = COMPANY_POOL.find(c => c.name === name)
  if (!company) throw new Error(`Unknown company: ${name}`)
  return company
}

export function shuffle(arr) {
  const next = [...arr]
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export const FEATURES = [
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

/* ── Instant Job Notification grid config ── */
export const PAGE_COUNT = 50
export const ACTIVE_LOGO_COUNT = 18
export const ROLE_POOL = [
  'Product Designer', 'Software Engineer', 'Data Scientist', 'Frontend Engineer',
  'Product Manager', 'UX Researcher', 'DevOps Engineer', 'Operations Manager',
  'Marketing Lead', 'Financial Analyst', 'Backend Engineer', 'Account Executive',
]

export function initialTiles() {
  const tiles = Array(PAGE_COUNT).fill(null)
  const cells = shuffle([...Array(PAGE_COUNT).keys()]).slice(0, ACTIVE_LOGO_COUNT)
  const companies = shuffle(COMPANY_POOL).slice(0, ACTIVE_LOGO_COUNT)
  cells.forEach((cell, i) => { tiles[cell] = companies[i] })
  return tiles
}

/* Flip one anonymous tile to a freshly-detected company and revert one
   existing logo tile back to anonymous, keeping the logo count steady. */
export function flipTiles(tiles) {
  const empties = tiles.reduce((acc, t, i) => (t === null ? [...acc, i] : acc), [])
  const filled = tiles.reduce((acc, t, i) => (t !== null ? [...acc, i] : acc), [])
  if (!empties.length || !filled.length) return { tiles, hit: null }

  const newCell = empties[Math.floor(Math.random() * empties.length)]
  const revertCell = filled[Math.floor(Math.random() * filled.length)]
  const shown = new Set(tiles.filter(t => t !== null).map(c => c.name))
  const available = COMPANY_POOL.filter(c => !shown.has(c.name))
  const pool = available.length ? available : COMPANY_POOL
  const company = pool[Math.floor(Math.random() * pool.length)]

  const next = [...tiles]
  next[revertCell] = null
  next[newCell] = company

  const role = ROLE_POOL[Math.floor(Math.random() * ROLE_POOL.length)]
  return { tiles: next, hit: { cell: newCell, company, role } }
}

/* ── AI Auto Apply feeds ── */
/* Spread across job functions — not just engineering — so every kind of
   job seeker sees their role flowing through the auto-apply. */
export const OUT_FEED = [
  { role: 'Product Manager',   company: byName('OpenAI') },
  { role: 'Product Designer',  company: byName('Linear') },
  { role: 'Data Scientist',    company: byName('Databricks') },
  { role: 'Growth Marketer',   company: byName('Stripe') },
  { role: 'AI Engineer',       company: byName('Anthropic') },
  { role: 'Account Executive', company: byName('Vercel') },
]
export const OUT_CYCLE = 18  // full cycle; 6 cards staggered evenly (~3s apart)

/* Intake chips streaming in from each direction — distinct from the
   companies above so it reads as "many findings in, few matches out". */
export const INTAKE_FEEDS = {
  tl: [byName('Scale AI'), byName('Perplexity'), byName('Glean'), byName('Cursor')],
  l:  [byName('Mistral AI'), byName('Hugging Face'), byName('Replit'), byName('Runway')],
  bl: [byName('Discord'), byName('Coinbase'), byName('Robinhood'), byName('Ramp')],
}
