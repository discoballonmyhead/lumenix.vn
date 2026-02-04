import { useEffect, useRef, useState, useCallback } from 'react';
import { createGame, destroyGame } from './gameConfig';

/**
 * usePhaser - React hook for Phaser game integration
 * 
 * Usage:
 * ```jsx
 * import { usePhaser } from './game/usePhaser';
 * import MyScene from './game/scenes/MyScene';
 * 
 * function GameComponent() {
 *   const { startGame, stopGame, isRunning } = usePhaser([MyScene]);
 *   
 *   return (
 *     <div>
 *       <div id="game-container"></div>
 *       <button onClick={startGame}>Start</button>
 *       <button onClick={stopGame}>Stop</button>
 *     </div>
 *   );
 * }
 * ```
 * 
 * @param {Array} scenes - Array of Phaser Scene classes
 * @param {Object} config - Optional custom Phaser configuration
 * @returns {Object} - { startGame, stopGame, isRunning, game }
 */
export function usePhaser(scenes = [], config = {}) {
  const gameRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);

  // Start the game
  const startGame = useCallback(() => {
    // Don't start if already running
    if (gameRef.current) {
      console.warn('Game is already running');
      return;
    }

    // Check if container exists
    const container = document.getElementById('game-container');
    if (!container) {
      console.error('Game container not found. Make sure an element with id="game-container" exists.');
      return;
    }

    // Clear any existing content in container
    container.innerHTML = '';

    // Create the game
    gameRef.current = createGame(scenes, config);
    setIsRunning(true);

    console.log('Phaser game started');
  }, [scenes, config]);

  // Stop the game
  const stopGame = useCallback(() => {
    if (gameRef.current) {
      destroyGame(gameRef.current);
      gameRef.current = null;
      setIsRunning(false);
      console.log('Phaser game stopped');
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (gameRef.current) {
        destroyGame(gameRef.current);
        gameRef.current = null;
      }
    };
  }, []);

  return {
    startGame,
    stopGame,
    isRunning,
    game: gameRef.current,
  };
}

export default usePhaser;
