export default function FeatureVisualResume() {
  const lines = [100, 78, 92, 63, 88, 71]

  return (
    <div className="fvr-wrap">
      <div className="fvr-doc">
        <div className="fvr-scanner" />

        <div className="fvr-badge">
          <span className="fvr-score">94</span>
          <span className="fvr-badge-lbl">ATS</span>
        </div>

        <div className="fvr-name-bar" />
        <div className="fvr-sub-bar" />
        <div className="fvr-divider" />

        <div className="fvr-lines">
          {lines.map((w, i) => (
            <div key={i} className="fvr-line" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}
