import React from 'react';

export default function InstructionsScreen({ onBack }) {
  return (
    <div className="screen-container">
      <div className="glass-panel instructions-card">
        <h2>System Protocols (How to Play)</h2>
        
        <p>In this simulation, you will chat with different contacts. Every choice you make will affect three critical resources:</p>
        
        <ul className="aacra-list" style={{ marginBottom: '24px' }}>
          <li><span style={{ color: 'var(--res-social)', fontWeight: 'bold' }}>SOCIAL TRUST:</span> Your relationships with real people. Drops if you are too paranoid or get publicly scammed.</li>
          <li><span style={{ color: 'var(--res-access)', fontWeight: 'bold' }}>SYSTEM ACCESS:</span> Your money and digital security. Drops if you get exploited.</li>
          <li><span style={{ color: 'var(--res-sanity)', fontWeight: 'bold' }}>EMOTIONAL SANITY:</span> Your mental energy. Drops when you are emotionally manipulated or overly stressed.</li>
        </ul>
        
        <p style={{ color: 'var(--res-sanity)', fontWeight: '600' }}>
          WARNING: If any of these resources hit 0, the simulation ends immediately.
        </p>

        <h3 style={{ fontFamily: 'var(--display)', color: 'var(--text)', marginTop: '32px' }}>
          Your Defense: The AACRA Superpowers
        </h3>
        <p>Use these powers to navigate conversations safely:</p>
        <ul className="aacra-list">
          <li><span className="aacra-tag" style={{ background: '#2DD4BF' }}>A</span> <b>Access:</b> Seek more information or proof.</li>
          <li><span className="aacra-tag" style={{ background: '#F5A623' }}>A</span> <b>Analyze:</b> Examine inconsistencies and red flags.</li>
          <li><span className="aacra-tag" style={{ background: '#9B87F5' }}>C</span> <b>Create:</b> Propose a safe, alternative way to verify.</li>
          <li><span className="aacra-tag" style={{ background: '#5C9DEF' }}>R</span> <b>Reflect:</b> Pause and recognize emotional pressure.</li>
          <li><span className="aacra-tag" style={{ background: '#EF5C5C' }}>A</span> <b>Act:</b> Take a firm, protective stance (say no, block).</li>
        </ul>
      </div>
      
      <button className="btn-secondary" onClick={onBack}>
        RETURN TO SYSTEM MENU
      </button>
    </div>
  );
}
