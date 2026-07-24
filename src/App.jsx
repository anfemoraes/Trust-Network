import React, { useState } from 'react';
import { useGameState } from './engine/useGameState';
import StartScreen from './components/Screens/StartScreen';
import InstructionsScreen from './components/Screens/InstructionsScreen';
import GameScreen from './components/Screens/GameScreen';
import './index.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('start'); // 'start' | 'instructions' | 'game'
  const gameState = useGameState();

  const handleStart = () => {
    gameState.restart();
    setCurrentScreen('game');
  };

  return (
    <div className="app">
      {currentScreen === 'start' && (
        <StartScreen 
          onStart={handleStart} 
          onInstructions={() => setCurrentScreen('instructions')} 
        />
      )}

      {currentScreen === 'instructions' && (
        <InstructionsScreen 
          onBack={() => setCurrentScreen('start')} 
        />
      )}

      {currentScreen === 'game' && (
        <GameScreen 
          gameState={gameState} 
          onExit={() => setCurrentScreen('start')} 
        />
      )}
    </div>
  );
}

export default App;
