'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'How does it work?',
    a: 'JobNova uses advanced AI algorithms to match your skills and interests to global jobs that are difficult to find on mainstream job sites. You\'ll receive daily, personalized recommendations. Nearly all jobs we surface are postings listed within the past 8 hours.',
  },
  {
    q: 'Do I have to review or approve each application?',
    a: 'No. JobNova is the only platform that applies fully hands-free. Other "auto-apply" tools surface matches but still make you open and submit each one yourself — with JobNova, you set your criteria once and the system finds matching roles and applies on your behalf, around the clock. Every application is logged in your dashboard, so you can always see exactly what was applied to — but you never have to lift a finger to send them.',
  },
  {
    q: 'Will employers know I used AI to apply?',
    a: 'No. Jobnova submits your real resume and real information — it just handles the process of filling out and submitting applications on your behalf. Employers see your actual credentials, exactly as you provided them. It\'s no different from using a career coach or resume service.',
  },
  {
    q: 'What makes Jobnova different from LinkedIn Easy Apply?',
    a: 'LinkedIn Easy Apply still requires you to fill out a separate form for every single job. Jobnova is different — you set your criteria once and the system finds matching roles and fully handles every submission from there, hands-free. No reviewing each match, no repeated forms, no manual clicking, across 7+ job boards at once.',
  },
  {
    q: 'Which areas and functions do you support for job searching?',
    a: 'JobNova covers 30+ industries including tech, finance, consulting, design, and marketing — across product, engineering, operations, and more. New categories are added regularly based on user demand.',
  },
  {
    q: 'Can I cancel my subscription at any time?',
    a: 'Yes — you can cancel anytime and you won\'t be charged again. Cancelling stops future renewals, and your access stays active through the end of the current billing period. Please note that cancelling partway through a billing period does not qualify for a partial or prorated refund — you keep full access until that period ends.',
  },
  {
    q: 'Who can I contact for support or queries?',
    a: 'You can reach our support team at libaedugroup@gmail.com. We typically respond within a few hours on business days.',
  },
  {
    q: 'How many job recommendations will I receive?',
    a: 'Free plan users receive up to 10 curated matches daily. Pro and Pro+ users receive unlimited personalized recommendations with priority delivery before listings go public.',
  },
  {
    q: 'How often will I receive job alerts?',
    a: 'You can configure your alert frequency — instantly, daily digest, or weekly summary. Most users opt for real-time alerts so they can be first to apply.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="faq" id="faq">
      <div className="container">

        <div className="section-header section-header--center scroll-fade">
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list scroll-fade">
          {faqs.map((faq, i) => (
            <div key={faq.q} className={`faq-item${openIndex === i ? ' open' : ''}`}>
              <button
                className="faq-question"
                aria-expanded={openIndex === i}
                onClick={() => toggle(i)}
              >
                {faq.q}
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">{faq.a}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
