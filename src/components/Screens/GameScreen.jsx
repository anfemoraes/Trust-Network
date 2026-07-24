import React from 'react';
import Header from '../Header/Header';
import Chat from '../Chat/Chat';
import Controls from '../Controls/Controls';
import Feedback from '../Feedback/Feedback';
import EndCard from '../Feedback/EndCard';

export default function GameScreen({ gameState, onExit }) {
  const {
    resources,
    scenarios,
    currentScenarioKey,
    scenario,
    currentNode,
    chatHistory,
    currentMessages,
    feedback,
    gameOverKey,
    loadScenario,
    handleChoice,
    handleFreeText,
    closeFeedback,
    restart
  } = gameState;

  return (
    <div style={{ width: '100%' }}>
      <Header resources={resources} />

      <div className="tabs">
        {Object.keys(scenarios).map(key => (
          <button
            key={key}
            className={`tab-btn ${key === currentScenarioKey ? 'active' : ''}`}
            disabled={!!gameOverKey && gameOverKey !== 'win'}
            onClick={() => loadScenario(key)}
          >
            {scenarios[key].tabLabel}
          </button>
        ))}
        <button 
          className="tab-btn" 
          style={{ marginLeft: 'auto', borderColor: '#EF5C5C', color: '#EF5C5C' }}
          onClick={onExit}
        >
          ABORT SIMULATION
        </button>
      </div>

      <div className="stage">
        <div className="phone glass-panel">
          <Chat 
            contact={scenario.contact} 
            chatHistory={chatHistory} 
            currentMessages={currentMessages} 
          />
          {!feedback && !gameOverKey && (
            <Controls 
              node={currentNode} 
              handleChoice={handleChoice} 
              handleFreeText={handleFreeText} 
            />
          )}
          <EndCard 
            gameOverKey={gameOverKey} 
            resources={resources} 
            restart={restart} 
          />
        </div>

        <div className="sidebar">
          <div className="panel glass-panel">
            <h2>AACRA Superpowers</h2>
            <ul className="aacra-list">
              <li><span className="aacra-tag" style={{ background: '#2DD4BF' }}>A</span> Access — seek more info</li>
              <li><span className="aacra-tag" style={{ background: '#F5A623' }}>A</span> Analyze — examine signs</li>
              <li><span className="aacra-tag" style={{ background: '#9B87F5' }}>C</span> Create — propose a safe way</li>
              <li><span className="aacra-tag" style={{ background: '#5C9DEF' }}>R</span> Reflect — pause & feel</li>
              <li><span className="aacra-tag" style={{ background: '#EF5C5C' }}>A</span> Act — take a firm stance</li>
            </ul>
          </div>

          <Feedback feedback={feedback} closeFeedback={closeFeedback} />

          <div className="panel dev-note glass-panel">
            <b>System Note:</b> Typing your own replies engages the semantic engine to detect your intended AACRA protocol.
          </div>
        </div>
      </div>
    </div>
  );
}
