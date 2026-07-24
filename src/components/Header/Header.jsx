import React from 'react';

const RESOURCE_META = {
  socialTrust:    { label: "SOCIAL TRUST",     color: "var(--res-social)" },
  systemAccess:   { label: "SYSTEM ACCESS",    color: "var(--res-access)" },
  emotionalSanity:{ label: "EMOTIONAL SANITY", color: "var(--res-sanity)" }
};

export default function Header({ resources }) {
  return (
    <header>
      <div>
        <div className="eyebrow">Trust Network · playable prototype</div>
        <h1>Who should I trust?</h1>
        <p className="subtitle">Everyone in this network wants something from you. Trust everyone and you get exploited. Trust no one and you get isolated. Balance all three resources to win.</p>
      </div>
      <div className="resources">
        {Object.keys(RESOURCE_META).map(key => {
          const meta = RESOURCE_META[key];
          const val = Math.max(0, Math.min(100, resources[key]));
          return (
            <div key={key} className="resource-row">
              <div className="resource-top">
                <span>{meta.label}</span>
                <b>{val}</b>
              </div>
              <div className="bar-track">
                <div 
                  className="bar-fill" 
                  style={{ width: `${val}%`, backgroundColor: meta.color }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </header>
  );
}
