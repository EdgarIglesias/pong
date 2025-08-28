
# How to Recreate the Pong Game

This document provides instructions on how to recreate the Pong game project from scratch.

## Project Setup

1.  **Create a new React project using Vite:**

    ```bash
    npm create vite@latest pong-react-app -- --template react
    cd pong-react-app
    npm install
    ```

2.  **Create the necessary files and folders.** The final file structure should look like this:

    ```
    pong-react-app/
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── vite.svg
    └── src/
        ├── App.css
        ├── App.jsx
        ├── main.jsx
        ├── components/
        │   ├── GameCanvas.jsx
        │   └── ScoreBoard.jsx
        └── logic/
            ├── Ball.js
            ├── Paddle.js
            └── PowerUp.js
    ```

## Code

Here is the complete code for each file in the project.

### `package.json`

```json
{
  "name": "pong-react-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.1.1",
    "react-dom": "^19.1.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.33.0",
    "@types/react": "^19.1.10",
    "@types/react-dom": "^19.1.7",
    "@vitejs/plugin-react": "^5.0.0",
    "eslint": "^9.33.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "globals": "^16.3.0",
    "vite": "^7.1.2"
  }
}
```

### `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
```

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vite + React</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `src/main.jsx`

```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `src/App.jsx`

```javascript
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
```

### `src/App.css`

```css
body {
  background-color: #0d0221;
  color: #f0f0f0;
  font-family: 'Courier New', Courier, monospace;
}

.App {
  text-align: center;
}

h1 {
  font-size: 3em;
  margin-bottom: 20px;
  color: #ff00ff;
  text-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff;
}

canvas {
  border: 2px solid #00ffff;
  box-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff;
}
```

### `src/components/ScoreBoard.jsx`

```javascript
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
```

### `src/components/GameCanvas.jsx`

```javascript
import React, { useRef, useEffect } from 'react';
import Ball from '../logic/Ball';
import Paddle from '../logic/Paddle';
import PowerUp from '../logic/PowerUp';

const GameCanvas = ({ setScore1, setScore2 }) => {
  const canvasRef = useRef(null);
  const gameObjects = useRef(null);
  const pressedKeys = useRef(new Set());

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;

    const paddle1 = new Paddle(10, canvas.height / 2 - 50, 20, 100, '#ff00ff');
    const paddle2 = new Paddle(canvas.width - 30, canvas.height / 2 - 50, 20, 100, '#ff00ff');
    const ball = new Ball(canvas.width / 2, canvas.height / 2, 10, '#00ffff');
    ball.lastTouchedBy = null;

    gameObjects.current = { paddle1, paddle2, ball, powerUps: [] };

    const handleKeyDown = (e) => {
      pressedKeys.current.add(e.key);
    };

    const handleKeyUp = (e) => {
      pressedKeys.current.delete(e.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const powerUpInterval = setInterval(() => {
      const x = Math.random() * (canvas.width - 100) + 50;
      const y = Math.random() * (canvas.height - 100) + 50;
      const type = Math.random() > 0.5 ? 'increase_paddle' : 'increase_ball_speed';
      const powerUp = new PowerUp(x, y, 20, type);
      gameObjects.current.powerUps.push(powerUp);
    }, 10000);

    let animationFrameId;

    const gameLoop = () => {
      const { paddle1, paddle2, ball, powerUps } = gameObjects.current;

      if (pressedKeys.current.has('w')) {
        paddle1.moveUp();
      }
      if (pressedKeys.current.has('s')) {
        paddle1.moveDown();
      }
      if (pressedKeys.current.has('ArrowUp')) {
        paddle2.moveUp();
      }
      if (pressedKeys.current.has('ArrowDown')) {
        paddle2.moveDown();
      }

      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      paddle1.draw(ctx);
      paddle2.draw(ctx);
      ball.draw(ctx);
      powerUps.forEach((p) => p.draw(ctx));

      ball.move();

      // Wall collision
      if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.speedY = -ball.speedY;
      }

      // Paddle 1 collision
      if (
        ball.speedX < 0 &&
        ball.x - ball.radius < paddle1.x + paddle1.width &&
        ball.x + ball.radius > paddle1.x &&
        ball.y - ball.radius < paddle1.y + paddle1.height &&
        ball.y + ball.radius > paddle1.y
      ) {
        ball.speedX = -ball.speedX;
        ball.lastTouchedBy = paddle1;
      }

      // Paddle 2 collision
      if (
        ball.speedX > 0 &&
        ball.x + ball.radius > paddle2.x &&
        ball.x - ball.radius < paddle2.x + paddle2.width &&
        ball.y - ball.radius < paddle2.y + paddle2.height &&
        ball.y + ball.radius > paddle2.y
      ) {
        ball.speedX = -ball.speedX;
        ball.lastTouchedBy = paddle2;
      }

      // Power-up collision
      powerUps.forEach((powerUp, index) => {
        if (
          ball.x > powerUp.x &&
          ball.x < powerUp.x + powerUp.size &&
          ball.y > powerUp.y &&
          ball.y < powerUp.y + powerUp.size
        ) {
          if (powerUp.type === 'increase_paddle' && ball.lastTouchedBy) {
            ball.lastTouchedBy.height += 20;
          }
          if (powerUp.type === 'increase_ball_speed') {
            ball.speedX *= 1.2;
            ball.speedY *= 1.2;
          }
          powerUps.splice(index, 1);
        }
      });

      // Score
      if (ball.x - ball.radius < 0) {
        setScore2((s) => s + 1);
        ball.reset(canvas.width / 2, canvas.height / 2);
      }

      if (ball.x + ball.radius > canvas.width) {
        setScore1((s) => s + 1);
        ball.reset(canvas.width / 2, canvas.height / 2);
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(powerUpInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, [setScore1, setScore2]);

  return <canvas ref={canvasRef} style={{ background: '#0d0221' }} />;
};

export default GameCanvas;
```

