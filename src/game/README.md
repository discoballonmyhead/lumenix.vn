# Phaser Game Integration

## Quick Start

```jsx
import { usePhaser, StarCatcherScene } from './game';

function MyComponent() {
  const { startGame, stopGame, isRunning } = usePhaser([StarCatcherScene]);
  
  return (
    <>
      <div id="game-container"></div>
      <button onClick={startGame}>Play</button>
    </>
  );
}
```

## Game Container

Located in `HeroSection.jsx`:
```html
<div id="game-container" data-game-ready="true">
```

## Creating a New Scene

```javascript
// src/game/scenes/MyScene.js
import Phaser from 'phaser';

export default class MyScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MyScene' });
  }

  preload() {
    // Load assets
  }

  create() {
    this.add.text(400, 300, 'Hello!', { fontSize: '32px' });
  }

  update() {
    // Game loop
  }
}
```

Then export from `src/game/index.js`:
```javascript
export { default as MyScene } from './scenes/MyScene';
```

## usePhaser Hook

```javascript
const {
  startGame,  // Function - starts game
  stopGame,   // Function - stops game
  isRunning,  // Boolean - game state
  game        // Phaser.Game instance
} = usePhaser(scenes, config);
```

## Configuration

Edit `gameConfig.js` for default settings:
- Canvas size (800x600)
- Physics (Arcade)
- Scale mode (FIT)

## Resources

- [Phaser 3 Docs](https://photonstorm.github.io/phaser3-docs/)
- [Phaser Examples](https://phaser.io/examples)
