'use client'

const sources = [
  { name: 'LinkedIn',      domain: 'linkedin.com',      color: '#0A66C2' },
  { name: 'Indeed',        domain: 'indeed.com',         color: '#2164F3' },
  { name: 'Glassdoor',     domain: 'glassdoor.com',      color: '#0CAA41' },
  { name: 'ZipRecruiter',  domain: 'ziprecruiter.com',   color: '#4A90D9' },
  { name: 'Monster',       domain: 'monster.com',         color: '#6D1ECC' },
  { name: 'CareerBuilder', domain: 'careerbuilder.com',  color: '#1565C0' },
  { name: 'Dice',          domain: 'dice.com',            color: '#EB2227' },
]


export default function OpportunityProof() {
  return (
    <section className="opportunity" id="opportunity">
      <div className="container">
        <div className="section-header section-header--center">
          <p className="section-label">✦ The Opportunity</p>
          <h2 className="section-title">Every major job board.<br />One intelligent search.</h2>
          <p className="section-body">
            Jobnova searches across all the places jobs are posted — so you don't have to.
            The question was never whether good jobs exist. It's whether you can find them faster than everyone else.
          </p>
        </div>

        {/* Source logo strip */}
        <div className="opportunity-sources">
          {sources.map((s) => (
            <div key={s.name} className="opportunity-source">
              <img
                src={`https://logo.clearbit.com/${s.domain}`}
                alt={s.name}
                className="opportunity-source-logo"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent) {
                    const fallback = document.createElement('span')
                    fallback.className = 'opportunity-source-fallback'
                    fallback.textContent = s.name[0]
                    fallback.style.background = s.color
                    parent.appendChild(fallback)
                  }
                }}
              />
              <span className="opportunity-source-name">{s.name}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
