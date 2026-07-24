import React, { useState } from 'react';

const AACRA_COLORS = {
  Access:  "#2DD4BF",
  Analyze: "#F5A623",
  Create:  "#9B87F5",
  Reflect: "#5C9DEF",
  Act:     "#EF5C5C"
};

export default function Controls({ node, handleChoice, handleFreeText }) {
  const [inputValue, setInputValue] = useState('');

  if (!node) return null;

  if (node.type === 'freeText') {
    const submit = () => {
      if (!inputValue.trim()) return;
      handleFreeText(inputValue.trim());
      setInputValue('');
    };

    return (
      <div className="choices">
        <div className="free-hint">Your own words — the game will detect which AACRA move you used.</div>
        <div className="free-input-row">
          <input 
            type="text" 
            placeholder={node.placeholder || "Type your reply..."} 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            autoFocus
          />
          <button onClick={submit}>Send</button>
        </div>
      </div>
    );
  }

  return (
    <div className="choices">
      {node.choices && node.choices.map((choice, i) => {
        const color = AACRA_COLORS[choice.aacra] || "var(--line)";
        return (
          <button 
            key={i} 
            className="choice-btn" 
            style={{ borderLeft: `3px solid ${color}` }}
            onClick={() => handleChoice(choice)}
          >
            <span style={{
              display: 'inline-block',
              fontFamily: 'var(--mono)',
              fontSize: '10px',
              fontWeight: 600,
              color: color,
              letterSpacing: '0.05em',
              marginRight: '8px'
            }}>
              {choice.aacra.toUpperCase()}
            </span>
            {choice.label}
          </button>
        );
      })}
    </div>
  );
}
