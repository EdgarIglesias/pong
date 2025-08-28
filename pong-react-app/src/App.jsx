import React, { useState } from 'react';
import './App.css';
import GameCanvas from './components/GameCanvas';
import ScoreBoard from './components/ScoreBoard';

function App() {
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);

  return (
    <div className="App">
      <h1>Pong</h1>
      <ScoreBoard score1={score1} score2={score2} />
      <GameCanvas setScore1={setScore1} setScore2={setScore2} />
    </div>
  );
}

export default App;