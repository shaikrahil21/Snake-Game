import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(150);

  const moveSnake = useCallback(() => {
    if (!isStarted || gameOver) return;

    const newSnake = [...snake];
    const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      handleGameOver();
      return;
    }

    // Self collision
    if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
      handleGameOver();
      return;
    }

    newSnake.unshift(head);

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore((s) => s + 10);
      spawnFood(newSnake);
      // Speed up slightly
      setSpeed((prev) => Math.max(prev - 2, 60));
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, isStarted, gameOver]);

  const handleGameOver = () => {
    setGameOver(true);
    if (score > highScore) setHighScore(score);
  };

  const spawnFood = (currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while(true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Don't spawn food on snake body
      const onSnake = currentSnake.some(s => s.x === newFood.x && s.y === newFood.y);
      if (!onSnake) break;
    }
    setFood(newFood);
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setSpeed(150);
    setIsStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff'; // Neon Pink
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#00cccc'; // Neon Cyan
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ffff';
      }
      
      ctx.fillRect(
        segment.x * cellSize + 2,
        segment.y * cellSize + 2,
        cellSize - 4,
        cellSize - 4
      );
      ctx.shadowBlur = 0;
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <div className="flex justify-between w-full max-w-[400px]">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-1">Score</span>
          <span 
            className="text-6xl font-display neon-text-cyan glitch leading-none" 
            data-text={score}
          >
            {score}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-1">High Score</span>
          <span 
            className="text-6xl font-display neon-text-pink glitch leading-none" 
            data-text={highScore}
          >
            {highScore}
          </span>
        </div>
      </div>

      <div className="relative group">
        {/* Glow Effect Background */}
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-pink rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative block rounded-lg bg-neutral-950 border border-neutral-800"
        />

        <AnimatePresence>
          {!isStarted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-neutral-950/80 rounded-lg backdrop-blur-sm"
            >
              <button
                onClick={() => setIsStarted(true)}
                className="flex flex-col items-center gap-4 group cursor-pointer"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-full neon-border-cyan group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 neon-text-cyan translate-x-0.5" />
                </div>
                <span className="font-mono text-sm tracking-[0.2em] uppercase neon-text-cyan">Press to Start</span>
              </button>
            </motion.div>
          )}

          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950/90 rounded-lg backdrop-blur-md"
            >
              <Trophy className="w-12 h-12 neon-text-pink mb-4" />
              <h2 className="text-3xl font-display neon-text-pink mb-2 uppercase tracking-tighter">Game Over</h2>
              <div 
                className="text-7xl font-display neon-text-cyan mb-8 tracking-tighter glitch"
                data-text={`${score} PTS`}
              >
                {score} PTS
              </div>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-2 rounded-full border border-neon-cyan neon-text-cyan hover:bg-neon-cyan/10 transition-colors font-mono uppercase text-sm tracking-widest"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-neutral-600 font-mono text-[10px] uppercase tracking-[0.2em] animate-pulse">
        Use Arrows to Navigate
      </div>
    </div>
  );
}
