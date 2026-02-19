import Phaser from 'phaser';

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
};

export function createGame(scenes = [], customConfig = {}) {
  const config = {
    ...defaultGameConfig,
    ...customConfig,
    scene: scenes,
  };
  return new Phaser.Game(config);
}

export function destroyGame(game) {
  if (game) {
    game.destroy(true);
  }
}

export default { createGame, destroyGame, defaultGameConfig };
