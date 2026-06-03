const tasks = [
  { label: 'Resume tailored to role', done: true,  cls: 'fva-task-1' },
  { label: 'Applied to 12 positions', done: true,  cls: 'fva-task-2' },
  { label: 'Recruiter outreach…',     done: false, cls: 'fva-task-3' },
]

export default function FeatureVisualAgent() {
  return (
    <div className="fva-wrap">
      <div className="fva-panel">
        <div className="fva-head">
          <div className="fva-avatar">N</div>
          <div className="fva-meta">
            <span className="fva-name">Nova</span>
            <div className="fva-status">
              <span className="fva-dot" />
              <span className="fva-status-txt">Active now</span>
            </div>
          </div>
        </div>
        <div className="fva-tasks">
          {tasks.map((t) => (
            <div key={t.label} className={`fva-task${t.done ? ' fva-task--done' : ''} ${t.cls}`}>
              <div className={`fva-chk${t.done ? ' fva-chk--done' : ''}`}>
                {t.done && '✓'}
              </div>
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
