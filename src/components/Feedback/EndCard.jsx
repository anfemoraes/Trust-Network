import React from 'react';

const RESOURCE_META = {
  socialTrust:    { label: "SOCIAL TRUST",     color: "var(--res-social)" },
  systemAccess:   { label: "SYSTEM ACCESS",    color: "var(--res-access)" },
  emotionalSanity:{ label: "EMOTIONAL SANITY", color: "var(--res-sanity)" }
};

const LOSE_COPY = {
  systemAccess:    { title: "Exploited", text: "System Access hit zero — you handed over money, data, or access with no verification, and it was used against you." },
  socialTrust:     { title: "Isolated", text: "Social Trust hit zero — constant suspicion shut out the real people around you. You're locked out of the relationships and opportunities that needed trust to begin with." },
  emotionalSanity: { title: "Burned Out", text: "Emotional Sanity hit zero — staying vigilant against every possible manipulation, all the time, wore you down before anything even got through." }
};

const WIN_FLOOR = 25;

export default function EndCard({ gameOverKey, resources, restart }) {
  if (!gameOverKey) return null;

  let eyebrow = "";
  let headline = "";
  let headlineColor = "";
  let subtext = "";

  if (gameOverKey !== 'win') {
    const copy = LOSE_COPY[gameOverKey];
    eyebrow = copy.title;
    headline = copy.title;
    headlineColor = RESOURCE_META[gameOverKey].color;
    subtext = copy.text;
  } else {
    const allBalanced = Object.keys(RESOURCE_META).every(key => resources[key] >= WIN_FLOOR);
    eyebrow = allBalanced ? "Balanced Trust" : "Scenario complete";
    headline = allBalanced ? "You held the balance" : "Survived, but imbalanced";
    headlineColor = allBalanced ? "#2DD4BF" : "#F5A623";
    subtext = allBalanced
      ? "You kept all three resources above the safety floor through this scenario."
      : "You made it through, but at least one resource dropped below a healthy floor. Worth reviewing which choices cost you the most.";
  }

  return (
    <div className="end-card show">
      <div className="eyebrow">{eyebrow}</div>
      <div className="end-score" style={{ color: headlineColor }}>{headline}</div>
      <div className="end-breakdown">
        {Object.keys(RESOURCE_META).map(key => {
          const meta = RESOURCE_META[key];
          const val = Math.max(0, Math.min(100, resources[key]));
          return (
            <span key={key} style={{ color: meta.color }}>
              <b>{val}</b>{meta.label}
            </span>
          );
        })}
      </div>
      <p className="feedback-text" style={{ maxWidth: '270px' }}>{subtext}</p>
      <button className="continue-btn" onClick={restart} style={{ maxWidth: '200px' }}>Play again</button>
    </div>
  );
}
