'use client'

import { useEffect, useRef, useState } from 'react'

const apps = [
  { initial: 'G', company: 'Google',    role: 'Software Engineer II', cls: 'fvaa-card-1' },
  { initial: 'M', company: 'Meta',      role: 'Product Designer',     cls: 'fvaa-card-2' },
  { initial: 'A', company: 'Anthropic', role: 'ML Engineer',          cls: 'fvaa-card-3' },
]

export default function FeatureVisualAutoApply() {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = 247
    const duration = 1800
    const steps = 60
    let step = 0
    let timer: ReturnType<typeof setInterval>

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timer = setInterval(() => {
        step++
        setCount(Math.min(Math.floor((step / steps) * target), target))
        if (step >= steps) clearInterval(timer)
      }, duration / steps)
    }, { threshold: 0.4 })

    if (ref.current) observer.observe(ref.current)
    return () => { observer.disconnect(); clearInterval(timer) }
  }, [])

  return (
    <div className="fvaa-wrap" ref={ref}>
      <div className="fvaa-counter">
        <span className="fvaa-count">{count}</span>
        <span className="fvaa-label">Applications sent</span>
      </div>
      <div className="fvaa-list">
        {apps.map((a) => (
          <div key={a.company} className={`fvaa-card ${a.cls}`}>
            <div className="fvaa-av">{a.initial}</div>
            <div className="fvaa-info">
              <span className="fvaa-company">{a.company}</span>
              <span className="fvaa-role">{a.role}</span>
            </div>
            <div className="fvaa-chk">✓</div>
          </div>
        ))}
      </div>
    </div>
  )
}
