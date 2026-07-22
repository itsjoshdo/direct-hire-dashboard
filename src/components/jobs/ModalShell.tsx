'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type Props = {
  /** Announced as the dialog's name. */
  label: string
  onClose: () => void
  /** False while something is in flight — blocks Escape and scrim-click. */
  dismissible?: boolean
  className?: string
  children: ReactNode
}

/**
 * The modal shell every Direct Hire dialog sits in. Extracted rather than
 * copied: focus handling, inert, the scroll lock and Escape all have to be
 * right on every dialog, and duplicating them is how one of them quietly ends
 * up wrong.
 *
 * What it does, and why:
 *  - portals to <body> so it isn't caught by the inert subtree below
 *  - marks .jb-layout inert, which pulls the page behind out of BOTH the tab
 *    order and the a11y tree — that's what makes aria-modal="true" honest
 *    rather than a claim the keyboard ignores
 *  - moves focus to the dialog on open and back to the opener on close
 *  - locks page scroll: the background must not scroll under a dialog, and any
 *    movement back there would force the scrim to repaint every frame
 */
export default function ModalShell({ label, onClose, dismissible = true, className, children }: Props) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const appRoot = document.querySelector<HTMLElement>('.jb-layout')
    appRoot?.setAttribute('inert', '')
    modalRef.current?.focus()
    return () => {
      appRoot?.removeAttribute('inert')
      opener?.focus?.()
    }
  }, [])

  useEffect(() => {
    const de = document.documentElement
    const prevHtml = de.style.overflow
    const prevBody = document.body.style.overflow
    de.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      de.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dismissible) onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [dismissible, onClose])

  return createPortal(
    <div className="dh-cn-overlay" onClick={() => dismissible && onClose()}>
      <div className="dh-cn-scrim" aria-hidden="true" />
      <div
        ref={modalRef}
        tabIndex={-1}
        className={`dh-cn-modal${className ? ` ${className}` : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
