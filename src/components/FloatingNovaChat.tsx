'use client'

import { useState } from 'react'

const NOVA_CHIPS = ['Explore Company Questions', 'Analyze My Resume', 'Connect with Employees']

/**
 * Nova's mark — the JobNova bolt. Same path as public/img/Credit.svg and the
 * credits pill, so the assistant carries the product's own mark rather than a
 * lookalike traced off the logo PNG.
 *
 * Inline SVG on purpose: this was an <img> pointing at an ephemeral Figma MCP
 * asset URL (.../api/mcp/asset/ba1b2d6c…) that now 404s, so the widget both
 * depended on figma.com at runtime and rendered its alt text as the "logo".
 * The art is 12x16, so width tracks height to keep the bolt in proportion.
 */
function NovaMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      className="nova-mark"
      width={size * 0.75}
      height={size}
      viewBox="0 0 12 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.35343 15.677L11.881 7.19356C12.098 6.86024 12.01 6.40976 11.684 6.1877C11.5677 6.10833 11.431 6.066 11.2912 6.06606H6.94507V0.725344C6.94507 0.324837 6.62782 0 6.23639 0C5.99931 0 5.77814 0.121166 5.64659 0.322951L0.119031 8.80644C-0.0979978 9.13976 -0.00998805 9.59 0.315786 9.8123C0.432163 9.89175 0.568929 9.93416 0.708833 9.93417H5.05494V15.2747C5.05494 15.6752 5.37219 16 5.76362 16C6.0007 16 6.2221 15.8788 6.35343 15.677Z" />
    </svg>
  )
}

export default function FloatingNovaChat() {
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState('')

  return (
    <div className="nova-float">
      {open && (
        <div className="nova-float-panel">
          <div className="nova-float-hd">
            <div className="nova-float-av">
              <NovaMark size={20} />
            </div>
            <div>
              <p className="nova-float-name">Nova</p>
              <p className="nova-float-sub">AI Career Assistant</p>
            </div>
            <span className="nova-float-online" />
            <button className="nova-float-close" onClick={() => setOpen(false)} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div className="nova-float-body">
            <div className="nova-float-bubble">
              <p><strong>Hi! 👋 I&apos;m Nova.</strong></p>
              <p>Your personal AI career assistant. Let&apos;s get started!</p>
            </div>
            <div className="nova-float-chips">
              {NOVA_CHIPS.map(c => (
                <button key={c} className="nova-float-chip">{c}</button>
              ))}
            </div>
          </div>
          <div className="nova-float-input-row">
            <input
              className="nova-float-input"
              placeholder="Ask me anything…"
              value={msg}
              onChange={e => setMsg(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') setMsg('') }}
            />
            <button className={`nova-float-send${msg ? ' is-ready' : ''}`} aria-label="Send">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      )}

      <button className={`nova-float-btn${open ? ' is-open' : ''}`} onClick={() => setOpen(v => !v)} aria-label="Open Nova AI chat">
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        ) : (
          <NovaMark size={24} />
        )}
        {!open && <span className="nova-float-pip" />}
      </button>
    </div>
  )
}
