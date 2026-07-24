import { useState } from 'react';
import scenariosData from '../data/scenarios.json';
import { classifyAACRA, FREE_INPUT_EFFECTS } from './aacraClassifier';

const START_VALUE = 50;

export function useGameState() {
  const [resources, setResources] = useState({ socialTrust: START_VALUE, systemAccess: START_VALUE, emotionalSanity: START_VALUE });
  const [currentScenarioKey, setCurrentScenarioKey] = useState('friendInTrouble');
  const [currentNodeKey, setCurrentNodeKey] = useState(scenariosData['friendInTrouble'].startNode);
  const [chatHistory, setChatHistory] = useState([]); // [{ who: 'them' | 'me' | 'system', text: '...' }]
  const [gameOverKey, setGameOverKey] = useState(null); // 'socialTrust' | 'systemAccess' | 'emotionalSanity' | 'win'
  const [feedback, setFeedback] = useState(null); // { deltas, aacraLabel, text }
  const [pendingNext, setPendingNext] = useState(null);

  const scenario = scenariosData[currentScenarioKey];
  const currentNode = currentNodeKey && currentNodeKey !== 'end' ? scenario.nodes[currentNodeKey] : null;

  // Initialize a new scenario
  const loadScenario = (key) => {
    if (gameOverKey && gameOverKey !== 'win') return; // Can't switch if lost
    setCurrentScenarioKey(key);
    const newScenario = scenariosData[key];
    setCurrentNodeKey(newScenario.startNode);
    setChatHistory([]);
    setFeedback(null);
    setGameOverKey(null);
  };

  // Helper to merge deltas
  const mergeDeltas = (a, b) => {
    const out = { ...a };
    Object.keys(b || {}).forEach(key => { out[key] = (out[key] || 0) + b[key]; });
    return out;
  };

  // Apply changes to resources and check for game over
  const applyEffects = (deltas, aacraLabel, feedbackText, nextNodeId) => {
    let newResources = { ...resources };
    let lostKey = null;

    Object.keys(deltas || {}).forEach(key => {
      newResources[key] = Math.max(0, Math.min(100, newResources[key] + deltas[key]));
      if (newResources[key] <= 0 && !lostKey) {
        lostKey = key;
      }
    });

    setResources(newResources);
    setFeedback({ deltas, aacraLabel, text: feedbackText });
    setPendingNext(nextNodeId);
    
    if (lostKey) {
      setGameOverKey(lostKey);
    }
  };

  const handleChoice = (choice) => {
    setChatHistory(prev => [...prev, { who: 'me', text: choice.label }]);
    applyEffects(choice.deltas, choice.aacra, `[${choice.aacra.toUpperCase()}] ${choice.feedback}`, choice.next);
  };

  const handleFreeText = (text) => {
    setChatHistory(prev => [...prev, { who: 'me', text }]);
    const category = classifyAACRA(text);
    const baseEffect = category ? FREE_INPUT_EFFECTS[category] : FREE_INPUT_EFFECTS.none;

    if (currentNode.disengageKeywords) {
      const lower = text.toLowerCase();
      const disengaged = currentNode.disengageKeywords.some(kw => lower.includes(kw));
      if (disengaged) {
        applyEffects(
          { emotionalSanity: 8, socialTrust: 3 },
          "Act",
          "You set a boundary and stepped back. With someone who responds to distance with guilt instead of respect, disengaging IS the ACT move.",
          currentNode.nextDisengage
        );
        return;
      }
      
      const combined = mergeDeltas(baseEffect.deltas, { emotionalSanity: -5 });
      applyEffects(
        combined,
        category,
        baseEffect.note + " But notice: replying keeps Nova engaged. Sometimes the healthiest move is ACT: ending the interaction.",
        currentNode.nextEngage
      );
      return;
    }

    applyEffects(baseEffect.deltas, category, baseEffect.note, currentNode.next);
  };

  const closeFeedback = () => {
    setFeedback(null);
    if (gameOverKey) {
       // Already handled, UI will show end card
    } else if (pendingNext) {
      if (pendingNext === 'end') {
        setGameOverKey('win'); // Reached the end naturally
      } else {
        setCurrentNodeKey(pendingNext);
        setPendingNext(null);
      }
    }
  };

  const restart = () => {
    setResources({ socialTrust: START_VALUE, systemAccess: START_VALUE, emotionalSanity: START_VALUE });
    setGameOverKey(null);
    setFeedback(null);
    setPendingNext(null);
    loadScenario(currentScenarioKey);
  };

  // Add initial messages to chat history when a node loads, if they aren't there yet
  // We do this via a function that the UI calls, or we compute it on the fly.
  // For simplicity, we just expose the current node's messages to the UI to render.
  
  const currentMessages = currentNode ? currentNode.messages : [];

  return {
    resources,
    scenarios: scenariosData,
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
  };
}
