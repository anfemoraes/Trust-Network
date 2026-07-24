import React from 'react';

const RESOURCE_META = {
  socialTrust:    { label: "SOCIAL TRUST",     color: "var(--res-social)" },
  systemAccess:   { label: "SYSTEM ACCESS",    color: "var(--res-access)" },
  emotionalSanity:{ label: "EMOTIONAL SANITY", color: "var(--res-sanity)" }
};

const AACRA_COLORS = {
  Access:  "#2DD4BF",
  Analyze: "#F5A623",
  Create:  "#9B87F5",
  Reflect: "#5C9DEF",
  Act:     "#EF5C5C"
};

export default function Feedback({ feedback, closeFeedback }) {
  if (!feedback) return null;

  const { deltas, aacraLabel, text } = feedback;
  const tagColor = AACRA_COLORS[aacraLabel] || "var(--line)";
  const tagText = aacraLabel ? `DETECTED: ${aacraLabel.toUpperCase()}` : "NO CLEAR MOVE DETECTED";
  const textColor = aacraLabel ? "var(--bg)" : "var(--text)";

  return (
    <div className="panel feedback-card show">
      <h2>What happened</h2>
      <div>
        <span className="detected-tag" style={{ background: tagColor, color: textColor }}>
          {tagText}
        </span>
      </div>
      <div className="feedback-deltas">
        {Object.keys(deltas || {}).map(key => (
          <span key={key} className="delta-chip" style={{ color: RESOURCE_META[key].color }}>
            {RESOURCE_META[key].label} {deltas[key] > 0 ? '+' : ''}{deltas[key]}
          </span>
        ))}
      </div>
      <p className="feedback-text">{text}</p>
      <button className="continue-btn" onClick={closeFeedback}>Continue</button>
    </div>
  );
}
