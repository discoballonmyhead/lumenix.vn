# Phaser Game Integration Guide

## Lumina Academy - Game Development Documentation

This guide explains how to create, integrate, and customize Phaser games for the Lumina Academy website.

---

## Table of Contents

1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [Project Structure](#project-structure)
4. [Creating a New Game Scene](#creating-a-new-game-scene)
5. [Using the usePhaser Hook](#using-the-usephaser-hook)
6. [Game Container](#game-container)
7. [Configuration Options](#configuration-options)
8. [Best Practices for Kids Games](#best-practices-for-kids-games)
9. [Asset Management](#asset-management)
10. [Mobile & Touch Support](#mobile--touch-support)
11. [Localization](#localization)
12. [Examples](#examples)
13. [Troubleshooting](#troubleshooting)

---

## Overview

The website includes a ready-to-use Phaser 3 game integration system. The game container is located in the Hero section and can display any Phaser game.

**Features:**
- Pre-configured Phaser 3 setup
- React hook for easy integration (`usePhaser`)
- Sample game included (Star Catcher)
- Mobile/touch support
- Responsive scaling
- Kid-friendly default settings

---

## Quick Start

### 1. Import the hook and scene

```jsx
import { usePhaser, StarCatcherScene } from './game';
```

### 2. Use in your component

```jsx
function App() {
  const { startGame, stopGame, isRunning } = usePhaser([StarCatcherScene]);

  return (
    <div>
      <div id="game-container"></div>
      <button onClick={startGame}>Play Game</button>
      {isRunning && <button onClick={stopGame}>Stop</button>}
    </div>
  );
}
```

That's it! The game will render inside the `#game-container` element.

---

## Project Structure

```
src/game/
├── index.js              # Main exports
├── gameConfig.js         # Phaser configuration
├── usePhaser.js          # React hook
├── README.md             # This documentation
└── scenes/
    └── StarCatcherScene.js  # Sample game
```

---

## Creating a New Game Scene

### Basic Scene Template

```javascript
// src/game/scenes/MyGameScene.js
import Phaser from 'phaser';

export default class MyGameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MyGameScene' });
  }

  preload() {
    // Load assets here
    // this.load.image('player', '/assets/player.png');
  }

  create() {
    // Set up game objects
    this.add.text(400, 300, 'Hello Lumina!', {
      fontSize: '32px',
      color: '#FF6B35'
    }).setOrigin(0.5);
  }

  update(time, delta) {
    // Game loop - runs every frame
  }
}
```

### Register Your Scene

Add your scene to the game index:

```javascript
// src/game/index.js
export { default as MyGameScene } from './scenes/MyGameScene';
```

### Use Your Scene

```jsx
import { usePhaser, MyGameScene } from './game';

const { startGame } = usePhaser([MyGameScene]);
```

---

## Using the usePhaser Hook

### API Reference

```javascript
const {
  startGame,  // Function: Starts the Phaser game
  stopGame,   // Function: Stops and destroys the game
  isRunning,  // Boolean: Whether game is currently running
  game        // Phaser.Game | null: The game instance
} = usePhaser(scenes, config);
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `scenes` | `Array<Phaser.Scene>` | Array of scene classes |
| `config` | `Object` | Optional Phaser config overrides |

### Custom Configuration

```jsx
const { startGame } = usePhaser([MyScene], {
  width: 1024,
  height: 768,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 500 }
    }
  }
});
```

---

## Game Container

The game renders inside an element with `id="game-container"`. This is pre-configured in the HeroSection component.

### Container Attributes

```html
<div 
  id="game-container" 
  data-game-ready="true"
  aria-label="Interactive game area"
>
  <!-- Phaser canvas renders here -->
</div>
```

### Styling the Container

The container has these default styles (from `main.css`):

```css
#game-container {
  width: 100%;
  aspect-ratio: 4/3;
  max-width: 600px;
  background: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,249,245,0.9));
  border-radius: 30px;
  box-shadow: 0 20px 25px rgba(0,0,0,0.1);
  overflow: hidden;
}
```

---

## Configuration Options

### Default Configuration

```javascript
// From gameConfig.js
const defaultGameConfig = {
  type: Phaser.AUTO,           // WebGL with Canvas fallback
  parent: 'game-container',    // Container element ID
  backgroundColor: '#FFF9F5',  // Light warm background
  scale: {
    mode: Phaser.Scale.FIT,    // Fit to container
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
```

### Recommended Settings for Kids Games

```javascript
{
  // Use softer physics
  physics: {
    arcade: {
      gravity: { y: 200 },  // Slower falling
      debug: false
    }
  },
  
  // Ensure good performance
  render: {
    antialias: true,
    pixelArt: false
  },
  
  // Audio settings
  audio: {
    disableWebAudio: false
  }
}
```

---

## Best Practices for Kids Games

### 1. Visual Design

```javascript
// Use bright, friendly colors
const COLORS = {
  primary: 0xFF6B35,    // Orange
  secondary: 0x4ECDC4,  // Turquoise
  accent: 0x9B72CF,     // Lavender
  gold: 0xFFD700,       // Gold for rewards
  white: 0xFFFFFF,
  background: 0xFFF9F5
};

// Large, readable text
this.add.text(x, y, 'Score: 0', {
  fontFamily: 'Nunito, Arial',
  fontSize: '32px',
  fontWeight: 'bold',
  color: '#FF6B35',
  stroke: '#FFFFFF',
  strokeThickness: 4
});
```

### 2. Touch-Friendly Inputs

```javascript
// Make clickable areas large (minimum 44x44 pixels)
const button = this.add.rectangle(400, 300, 200, 80, 0xFF6B35);
button.setInteractive({ useHandCursor: true });

// Support both mouse and touch
this.input.on('pointerdown', (pointer) => {
  // Handle input
});
```

### 3. Positive Feedback

```javascript
// Always reward, never punish harshly
collectStar(player, star) {
  // Visual celebration
  this.tweens.add({
    targets: star,
    scale: 1.5,
    alpha: 0,
    duration: 300
  });
  
  // Sound effect (optional)
  // this.sound.play('collect');
  
  // Score popup
  const popup = this.add.text(star.x, star.y, '+10 ⭐', {
    fontSize: '28px',
    color: '#FFD700'
  });
  
  this.tweens.add({
    targets: popup,
    y: popup.y - 50,
    alpha: 0,
    duration: 500,
    onComplete: () => popup.destroy()
  });
}
```

### 4. Simple Controls

```javascript
// Option 1: Arrow keys
this.cursors = this.input.keyboard.createCursorKeys();

update() {
  if (this.cursors.left.isDown) {
    this.player.setVelocityX(-200);
  } else if (this.cursors.right.isDown) {
    this.player.setVelocityX(200);
  }
}

// Option 2: Click/tap to position
this.input.on('pointerdown', (pointer) => {
  this.player.x = pointer.x;
});

// Option 3: Tilt controls (mobile)
if (window.DeviceOrientationEvent) {
  window.addEventListener('deviceorientation', (e) => {
    this.player.x += e.gamma * 0.5;
  });
}
```

---

## Asset Management

### Without External Files (Recommended for Simple Games)

Create textures programmatically:

```javascript
preload() {
  // Create a star shape
  const graphics = this.make.graphics({ add: false });
  graphics.fillStyle(0xFFD700);
  graphics.fillCircle(20, 20, 20);
  graphics.generateTexture('star', 40, 40);
  graphics.destroy();
}
```

### With External Assets

1. Place assets in `/public/game-assets/`
2. Load in preload():

```javascript
preload() {
  this.load.image('player', '/game-assets/player.png');
  this.load.spritesheet('character', '/game-assets/character.png', {
    frameWidth: 64,
    frameHeight: 64
  });
  this.load.audio('music', '/game-assets/background.mp3');
}
```

---

## Mobile & Touch Support

### Responsive Scaling

Already configured in `gameConfig.js`:

```javascript
scale: {
  mode: Phaser.Scale.FIT,
  autoCenter: Phaser.Scale.CENTER_BOTH
}
```

### Touch Input

```javascript
create() {
  // Touch/mouse move
  this.input.on('pointermove', (pointer) => {
    if (pointer.isDown) {
      this.player.x = pointer.x;
    }
  });
  
  // Touch/click
  this.input.on('pointerdown', (pointer) => {
    this.handleClick(pointer.x, pointer.y);
  });
}
```

### Prevent Scroll on Mobile

Add to your CSS:

```css
#game-container canvas {
  touch-action: none;
}
```

---

## Localization

Access the website's language context in your game:

```javascript
// In your React component
import { useLanguage } from '../context/LanguageContext';

function GameSection() {
  const { language, t } = useLanguage();
  
  const { startGame } = usePhaser([MyScene], {
    // Pass language to scene
    callbacks: {
      preBoot: (game) => {
        game.registry.set('language', language);
        game.registry.set('translations', {
          score: t('game.score'),
          playAgain: t('game.playAgain')
        });
      }
    }
  });
}

// In your scene
create() {
  const lang = this.game.registry.get('language');
  const translations = this.game.registry.get('translations');
  
  this.add.text(20, 20, translations.score + ': 0');
}
```

---

## Examples

### Example 1: Alphabet Matching Game

```javascript
export default class AlphabetScene extends Phaser.Scene {
  constructor() {
    super({ key: 'AlphabetScene' });
  }

  create() {
    const letters = 'ABCDEF'.split('');
    const shuffled = [...letters].sort(() => Math.random() - 0.5);
    
    // Create draggable letters
    letters.forEach((letter, i) => {
      const text = this.add.text(100 + i * 100, 200, letter, {
        fontSize: '64px',
        color: '#FF6B35'
      }).setInteractive({ draggable: true });
      
      text.on('drag', (pointer, dragX, dragY) => {
        text.x = dragX;
        text.y = dragY;
      });
    });
    
    // Create target zones
    shuffled.forEach((letter, i) => {
      this.add.rectangle(100 + i * 100, 400, 80, 80, 0xE5E5E5);
      this.add.text(100 + i * 100, 400, letter, {
        fontSize: '32px',
        color: '#CCCCCC'
      }).setOrigin(0.5);
    });
  }
}
```

### Example 2: Counting Game

```javascript
export default class CountingScene extends Phaser.Scene {
  create() {
    const targetNumber = Phaser.Math.Between(1, 5);
    let count = 0;
    
    this.add.text(400, 50, `Tap ${targetNumber} stars!`, {
      fontSize: '32px'
    }).setOrigin(0.5);
    
    // Spawn stars
    for (let i = 0; i < 10; i++) {
      const star = this.add.text(
        Phaser.Math.Between(100, 700),
        Phaser.Math.Between(150, 500),
        '⭐',
        { fontSize: '48px' }
      ).setInteractive();
      
      star.on('pointerdown', () => {
        if (!star.selected) {
          star.selected = true;
          star.setScale(1.5);
          count++;
          
          if (count === targetNumber) {
            this.showSuccess();
          }
        }
      });
    }
  }
  
  showSuccess() {
    this.add.text(400, 300, '🎉 Great Job! 🎉', {
      fontSize: '48px',
      color: '#FFD700'
    }).setOrigin(0.5);
  }
}
```

---

## Troubleshooting

### Game doesn't appear

1. Check that `#game-container` exists in the DOM
2. Ensure the container has width/height
3. Check browser console for errors

### Performance issues

```javascript
// Reduce particle counts
// Use object pooling
this.stars = this.physics.add.group({
  maxSize: 20,  // Limit active objects
  runChildUpdate: false
});
```

### Touch not working on mobile

```javascript
// Enable input on game config
input: {
  touch: true,
  activePointers: 3
}
```

### Canvas is blurry

```javascript
// Enable crisp rendering
render: {
  antialias: false,
  pixelArt: true,
  roundPixels: true
}
```

---

## Resources

- [Phaser 3 Documentation](https://photonstorm.github.io/phaser3-docs/)
- [Phaser 3 Examples](https://phaser.io/examples)
- [Phaser Discord Community](https://discord.gg/phaser)

---

## Need Help?

For questions about this integration, check the source code comments or create an issue in the project repository.
