/**
 * Lumina Academy - Game Module
 * 
 * This module provides Phaser game integration for the website.
 * 
 * Quick Start:
 * ```jsx
 * import { usePhaser, StarCatcherScene } from './game';
 * 
 * function MyComponent() {
 *   const { startGame, stopGame, isRunning } = usePhaser([StarCatcherScene]);
 *   // ...
 * }
 * ```
 */

// Core exports
export { createGame, destroyGame, defaultGameConfig } from './gameConfig';
export { usePhaser } from './usePhaser';

// Scene exports
export { default as StarCatcherScene } from './scenes/StarCatcherScene';
