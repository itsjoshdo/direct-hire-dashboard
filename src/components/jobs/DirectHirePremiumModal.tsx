'use client'
import ModalShell from './ModalShell'

type Props = {
  onClose: () => void
  /** DEMO SHORTCUT — "See plans" jumps straight to the connect flow so the
   *  whole journey can be walked in one sitting. In the real product this must
   *  go to /jobs/subscribtion; a button labelled "See plans" that connects
   *  LinkedIn instead is a lie, and connecting is a billable event. Replace
   *  with a link to the plans page before this ships. */
  onSeePlans: () => void
}

/**
 * Shown when a free user reaches for anything that would connect LinkedIn.
 *
 * This is the shop window, not the lock. Every connected account is billable —
 * on peak simultaneous connections, so a connection can't be un-billed within
 * its period — which means entitlement has to be enforced at the connect
 * endpoint on the server. This only stops the UI from offering the action.
 */
export default function DirectHirePremiumModal({ onClose, onSeePlans }: Props) {
  return (
    <ModalShell label="Direct Hire is Premium" onClose={onClose} className="dh-cn-modal--sm">
      <div className="dh-cn-body dh-cn-body--center dh-cn-body--tall">
        <span className="dh-prem-badge" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.5c0 4.142 3.358 7.5 7.5 7.5-4.142 0-7.5 3.358-7.5 7.5 0-4.142-3.358-7.5-7.5-7.5 4.142 0 7.5-3.358 7.5-7.5Z" />
          </svg>
        </span>
        <p className="dh-cn-h2">Direct Hire is Premium</p>
        <p className="dh-cn-p">
          Connect LinkedIn to reach hiring managers directly, before roles hit the job boards.
        </p>
        {/* DEMO: goes to the connect flow, not /jobs/subscribtion. See Props. */}
        <button type="button" className="dh-cn-primary dh-prem-cta" onClick={onSeePlans}>
          See plans
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
        <button type="button" className="dh-prem-later" onClick={onClose}>
          Maybe later
        </button>
      </div>
    </ModalShell>
  )
}
