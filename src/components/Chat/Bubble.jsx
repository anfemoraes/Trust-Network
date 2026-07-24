import React from 'react';

export default function Bubble({ who, text }) {
  return (
    <div className={`bubble ${who}`}>
      {text}
    </div>
  );
}
