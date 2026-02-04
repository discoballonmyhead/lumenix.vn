import Phaser from 'phaser';

/**
 * Phaser Game Configuration for Lumina Academy
 * 
 * This file contains the base Phaser configuration and a React hook
 * for integrating Phaser games into the website.
 */

// Default game configuration
export const defaultGameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#FFF9F5',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 800,
    height: 600,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 300 },
      debug: false,
    },
  },
  audio: {
    disableWebAudio: false,
  },
};

/**
 * Creates and returns a new Phaser game instance
 * @param {Object} config - Phaser configuration object (merged with defaults)
 * @param {Array} scenes - Array of Phaser Scene classes to add
 * @returns {Phaser.Game} - The Phaser game instance
 */
export function createGame(scenes = [], customConfig = {}) {
  const config = {
    ...defaultGameConfig,
    ...customConfig,
    scene: scenes,
  };

  return new Phaser.Game(config);
}

/**
 * Destroys a Phaser game instance safely
 * @param {Phaser.Game} game - The game instance to destroy
 */
export function destroyGame(game) {
  if (game) {
    game.destroy(true);
  }
}

export default { createGame, destroyGame, defaultGameConfig };
