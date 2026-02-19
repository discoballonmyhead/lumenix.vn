import { useEffect, useRef, useState, useCallback } from 'react';
import { createGame, destroyGame } from './gameConfig';

export function usePhaser(scenes = [], config = {}) {
  const gameRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);

  const startGame = useCallback(() => {
    if (gameRef.current) {
      console.warn('Game is already running');
      return;
    }

    const container = document.getElementById('game-container');
    if (!container) {
      console.error('Game container not found');
      return;
    }

    container.innerHTML = '';
    gameRef.current = createGame(scenes, config);
    setIsRunning(true);
  }, [scenes, config]);

  const stopGame = useCallback(() => {
    if (gameRef.current) {
      destroyGame(gameRef.current);
      gameRef.current = null;
      setIsRunning(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (gameRef.current) {
        destroyGame(gameRef.current);
        gameRef.current = null;
      }
    };
  }, []);

  return { startGame, stopGame, isRunning, game: gameRef.current };
}

export default usePhaser;
