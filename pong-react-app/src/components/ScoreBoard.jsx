
import React from 'react';

const ScoreBoard = ({ score1, score2 }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', width: '600px', margin: '20px auto' }}>
      <div>
        <h2>Player 1</h2>
        <p>{score1}</p>
      </div>
      <div>
        <h2>Player 2</h2>
        <p>{score2}</p>
      </div>
    </div>
  );
};

export default ScoreBoard;
