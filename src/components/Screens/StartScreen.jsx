import React from 'react';

export default function StartScreen({ onStart, onInstructions }) {
  return (
    <div className="screen-container">
      <div className="eyebrow" style={{ fontSize: '14px', marginBottom: '16px' }}>
        System Initialized · Protocol AACRA
      </div>
      <h1 className="title-glow">TRUST NETWORK</h1>
      <p className="subtitle-large">
        Welcome to the simulation. In a digital world where everyone wants something from you, 
        trust is a resource you must spend carefully. 
        Will you be exploited, isolated, or will you find the balance?
      </p>
      
      <div style={{ display: 'flex', gap: '16px', marginTop: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={onStart}>
          INITIATE SIMULATION
        </button>
        <button className="btn-secondary" onClick={onInstructions}>
          VIEW PROTOCOLS (HOW TO PLAY)
        </button>
      </div>
    </div>
  );
}
