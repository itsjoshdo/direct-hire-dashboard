const stats = [
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="var(--color-main-default)" viewBox="0 0 24 24">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      </svg>
    ),
    value: '90%',
    label: 'less time spent on manual search',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="var(--color-main-default)" viewBox="0 0 24 24">
        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      </svg>
    ),
    value: '3x',
    label: 'higher visibility to recruiters',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="var(--color-main-default)" viewBox="0 0 24 24">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      </svg>
    ),
    value: '300+',
    label: 'jobs auto-applied per week',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="var(--color-main-default)" viewBox="0 0 24 24">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      </svg>
    ),
    value: 'Unlimited',
    label: 'insider-only opportunities',
  },
]

export default function Problem() {
  return (
    <section className="problem">
      <div className="container">
        <div className="section-header section-header--center scroll-fade">
          <p className="section-label">The Problem</p>
        </div>

        <div className="problem-statement scroll-fade">
          <h2 className="problem-headline">
            The average job seeker sends <span className="problem-headline-accent">100+ applications</span>
            <br />and hears back from <span className="problem-headline-accent">fewer than 3.</span>
          </h2>
          <p className="problem-body">
            It's not your resume. It's the process. Most candidates apply too late, to the wrong roles, on too few platforms — manually, one form at a time. By the time you hit submit, the best positions are already filled.
          </p>
        </div>

        <div className="problem-stats-divider">
          <span>Jobnova by the Numbers</span>
        </div>

        <div className="why-grid scroll-fade">
          {stats.map((stat, i) => (
            <div key={stat.value} className={`why-card fade-up d${i + 1}`}>
              <div className="why-icon">{stat.icon}</div>
              <div className="why-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
              <div className="why-bar" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
