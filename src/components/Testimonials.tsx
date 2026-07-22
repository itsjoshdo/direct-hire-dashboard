const columns: {
  company: { src: string; alt: string }
  stars: string
  quote: string
  avatar: string
  name: string
  role: string
}[][] = [
  [
    {
      company: { src: '/img/testimonials/google.svg', alt: 'Google' },
      stars: '★★★★★',
      quote: '"I didn\'t review a single application. I set my criteria on a Sunday night and by Wednesday JobNova had already applied to 40+ roles and landed me three interviews — including the one at Google I ended up taking. That\'s the whole pitch: it actually applies for you, not just \'find and click.\'"',
      avatar: '/img/testimonials/avatar-sarah.png',
      name: 'Sarah Chen',
      role: 'Software Engineer',
    },
    {
      company: { src: '/img/testimonials/discord.svg', alt: 'Discord' },
      stars: '★★★★★',
      quote: '"Three countries, one dashboard. JobNova found roles I never would have searched for myself."',
      avatar: '/img/testimonials/avatar-lisa.png',
      name: 'Lisa Zhang',
      role: 'DevOps Engineer',
    },
    {
      company: { src: '/img/testimonials/dribbble.svg', alt: 'Dribbble' },
      stars: '★★★★★',
      quote: '"The response times floored me. Companies were reaching out within days, not weeks — and the quality of who reached out was even better than the volume."',
      avatar: '/img/testimonials/avatar-maria.png',
      name: 'Maria Lopez',
      role: 'Creative Director',
    },
  ],
  [
    {
      company: { src: '/img/testimonials/amazon.svg', alt: 'Amazon' },
      stars: '★★★★★',
      quote: '"JobNova didn\'t just find me a job posting — it found the hiring manager. I had a real conversation with Amazon\'s engineering lead before I even submitted anything. That\'s a different category of tool."',
      avatar: '/img/testimonials/avatar-mike.png',
      name: 'Mike Johnson',
      role: 'Product Manager',
    },
    {
      company: { src: '/img/testimonials/canva.svg', alt: 'Canva' },
      stars: '★★★★★',
      quote: '"Worth every dollar of the Pro plan. Multiple offers, zero spreadsheets."',
      avatar: '/img/testimonials/avatar-james.png',
      name: 'James Brown',
      role: 'Marketing Director',
    },
    {
      company: { src: '/img/testimonials/ibm.svg', alt: 'IBM' },
      stars: '★★★★☆',
      quote: '"Most job boards show you what\'s already been picked over. JobNova caught an IBM opening within hours of it going live, before it ever hit LinkedIn — I was the third applicant instead of the three-hundredth. That head start is the entire game in this market."',
      avatar: '/img/testimonials/avatar-tom.png',
      name: 'Tom Anderson',
      role: 'Business Analyst',
    },
  ],
  [
    {
      company: { src: '/img/testimonials/microsoft.svg', alt: 'Microsoft' },
      stars: '★★★★★',
      quote: '"Every application went out with a resume re-tuned for that specific role. My ATS score went from guesswork to 99% on every submission — I never touched a Word doc again."',
      avatar: '/img/testimonials/avatar-emily.png',
      name: 'Emily Davis',
      role: 'UX Designer',
    },
    {
      company: { src: '/img/testimonials/vercel.svg', alt: 'Vercel' },
      stars: '★★★★☆',
      quote: '"Set it once. Woke up to interview requests. That\'s it, that\'s the review."',
      avatar: '/img/testimonials/avatar-david.png',
      name: 'David Wilson',
      role: 'Data Scientist',
    },
    {
      company: { src: '/img/testimonials/zoom.svg', alt: 'Zoom' },
      stars: '★★★★★',
      quote: '"What sold me was the transparency — every single auto-applied job logged in my dashboard, so I always knew exactly where I stood without lifting a finger."',
      avatar: '/img/testimonials/avatar-alex.png',
      name: 'Alex Rivera',
      role: 'Full Stack Developer',
    },
  ],
]

function ReviewCard({ card }: { card: typeof columns[0][0] }) {
  return (
    <div className="review-card">
      <div className="review-card-header">
        <img src={card.company.src} alt={card.company.alt} className="review-company-logo" />
        <div className="review-stars">{card.stars}</div>
      </div>
      <p className="review-quote">{card.quote}</p>
      <div className="review-author">
        <img src={card.avatar} alt={card.name} className="review-avatar" />
        <div className="review-author-info">
          <strong className="review-name">{card.name}</strong>
          <span className="review-role">{card.role}</span>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header section-header--center scroll-fade">
          <p className="section-label">Testimonials</p>
          <h2 className="section-title">Trusted by Job Seekers Worldwide</h2>
        </div>
      </div>

      <div className="reviews-container scroll-fade">
        <div className="reviews-columns">
          {columns.map((col, ci) => (
            <div key={ci} className={`review-column review-column--${ci + 1}`}>
              {/* Duplicate for seamless loop */}
              {[...col, ...col].map((card, i) => (
                <ReviewCard key={i} card={card} />
              ))}
            </div>
          ))}
        </div>
        <div className="reviews-gradient-top" />
        <div className="reviews-gradient-bottom" />
      </div>
    </section>
  )
}
