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