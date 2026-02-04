import Phaser from 'phaser';

/**
 * StarCatcherScene - A simple educational game for children
 * 
 * Gameplay:
 * - Stars fall from the sky
 * - Player moves left/right to catch stars
 * - Each star caught increases the score
 * - Game ends when timer runs out
 * 
 * This is a sample game to demonstrate Phaser integration.
 * Replace or modify this scene for your custom game.
 */
export default class StarCatcherScene extends Phaser.Scene {
  constructor() {
    super({ key: 'StarCatcherScene' });
    
    // Game state
    this.score = 0;
    this.timeLeft = 30;
    this.gameOver = false;
  }

  preload() {
    // Create simple graphics as textures (no external assets needed)
    this.createTextures();
  }

  createTextures() {
    // Create star texture
    const starGraphics = this.make.graphics({ x: 0, y: 0, add: false });
    starGraphics.fillStyle(0xFFD700, 1);
    starGraphics.fillStar(20, 20, 5, 20, 8);
    starGraphics.generateTexture('star', 40, 40);
    starGraphics.destroy();

    // Create player (basket) texture
    const basketGraphics = this.make.graphics({ x: 0, y: 0, add: false });
    basketGraphics.fillStyle(0xFF6B35, 1);
    basketGraphics.fillRoundedRect(0, 0, 80, 40, 10);
    basketGraphics.fillStyle(0xE55A2B, 1);
    basketGraphics.fillRoundedRect(5, 5, 70, 30, 8);
    basketGraphics.generateTexture('basket', 80, 40);
    basketGraphics.destroy();

    // Create cloud texture
    const cloudGraphics = this.make.graphics({ x: 0, y: 0, add: false });
    cloudGraphics.fillStyle(0xFFFFFF, 0.8);
    cloudGraphics.fillCircle(30, 30, 25);
    cloudGraphics.fillCircle(55, 25, 30);
    cloudGraphics.fillCircle(80, 30, 25);
    cloudGraphics.generateTexture('cloud', 110, 60);
    cloudGraphics.destroy();
  }

  create() {
    // Reset game state
    this.score = 0;
    this.timeLeft = 30;
    this.gameOver = false;

    // Background gradient
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x87CEEB, 0x87CEEB, 0xE0F6FF, 0xE0F6FF, 1);
    bg.fillRect(0, 0, 800, 600);

    // Add decorative clouds
    this.add.image(100, 80, 'cloud').setAlpha(0.7);
    this.add.image(600, 120, 'cloud').setAlpha(0.6);
    this.add.image(350, 60, 'cloud').setAlpha(0.5);

    // Ground
    const ground = this.add.graphics();
    ground.fillStyle(0x90EE90, 1);
    ground.fillRect(0, 550, 800, 50);
    ground.fillStyle(0x7CCD7C, 1);
    ground.fillRect(0, 550, 800, 10);

    // Create player
    this.player = this.physics.add.sprite(400, 520, 'basket');
    this.player.setCollideWorldBounds(true);
    this.player.body.setAllowGravity(false);
    this.player.setImmovable(true);

    // Create stars group
    this.stars = this.physics.add.group();

    // Spawn stars periodically
    this.starTimer = this.time.addEvent({
      delay: 800,
      callback: this.spawnStar,
      callbackScope: this,
      loop: true,
    });

    // Collision detection
    this.physics.add.overlap(this.player, this.stars, this.collectStar, null, this);

    // UI - Score
    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontFamily: 'Nunito, Arial',
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#FF6B35',
      stroke: '#FFFFFF',
      strokeThickness: 4,
    });

    // UI - Timer
    this.timerText = this.add.text(780, 20, 'Time: 30', {
      fontFamily: 'Nunito, Arial',
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#4ECDC4',
      stroke: '#FFFFFF',
      strokeThickness: 4,
    }).setOrigin(1, 0);

    // UI - Instructions
    this.add.text(400, 580, '← → Arrow keys or touch to move', {
      fontFamily: 'Quicksand, Arial',
      fontSize: '16px',
      color: '#666666',
    }).setOrigin(0.5);

    // Countdown timer
    this.gameTimer = this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true,
    });

    // Input handling
    this.cursors = this.input.keyboard.createCursorKeys();

    // Touch/mouse input for mobile
    this.input.on('pointermove', (pointer) => {
      if (!this.gameOver) {
        this.player.x = Phaser.Math.Clamp(pointer.x, 40, 760);
      }
    });
  }

  update() {
    if (this.gameOver) return;

    // Keyboard controls
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-400);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(400);
    } else {
      this.player.setVelocityX(0);
    }

    // Remove stars that fall off screen
    this.stars.getChildren().forEach((star) => {
      if (star.y > 620) {
        star.destroy();
      }
    });
  }

  spawnStar() {
    if (this.gameOver) return;

    const x = Phaser.Math.Between(50, 750);
    const star = this.stars.create(x, -20, 'star');
    star.setVelocityY(Phaser.Math.Between(150, 300));
    star.setBounce(0);
    star.setScale(Phaser.Math.FloatBetween(0.6, 1.0));

    // Add rotation animation
    this.tweens.add({
      targets: star,
      angle: 360,
      duration: 2000,
      repeat: -1,
    });
  }

  collectStar(player, star) {
    // Visual feedback
    this.tweens.add({
      targets: star,
      scale: 1.5,
      alpha: 0,
      duration: 200,
      onComplete: () => star.destroy(),
    });

    // Update score
    this.score += 10;
    this.scoreText.setText(`Score: ${this.score}`);

    // Score popup
    const popup = this.add.text(star.x, star.y, '+10', {
      fontFamily: 'Nunito, Arial',
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#FFD700',
      stroke: '#FFFFFF',
      strokeThickness: 3,
    }).setOrigin(0.5);

    this.tweens.add({
      targets: popup,
      y: popup.y - 50,
      alpha: 0,
      duration: 500,
      onComplete: () => popup.destroy(),
    });
  }

  updateTimer() {
    this.timeLeft--;
    this.timerText.setText(`Time: ${this.timeLeft}`);

    if (this.timeLeft <= 0) {
      this.endGame();
    }
  }

  endGame() {
    this.gameOver = true;
    this.starTimer.destroy();
    this.gameTimer.destroy();

    // Stop all stars
    this.stars.getChildren().forEach((star) => {
      star.body.setVelocity(0);
    });

    // Game over overlay
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.7);
    overlay.fillRect(0, 0, 800, 600);

    // Game over text
    this.add.text(400, 200, '🌟 Great Job! 🌟', {
      fontFamily: 'Nunito, Arial',
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#FFD700',
      stroke: '#FFFFFF',
      strokeThickness: 6,
    }).setOrigin(0.5);

    this.add.text(400, 280, `Final Score: ${this.score}`, {
      fontFamily: 'Nunito, Arial',
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    // Play again button
    const buttonBg = this.add.graphics();
    buttonBg.fillStyle(0xFF6B35, 1);
    buttonBg.fillRoundedRect(300, 350, 200, 60, 15);

    const playAgainText = this.add.text(400, 380, 'Play Again', {
      fontFamily: 'Nunito, Arial',
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    playAgainText.on('pointerover', () => {
      buttonBg.clear();
      buttonBg.fillStyle(0xE55A2B, 1);
      buttonBg.fillRoundedRect(300, 350, 200, 60, 15);
    });

    playAgainText.on('pointerout', () => {
      buttonBg.clear();
      buttonBg.fillStyle(0xFF6B35, 1);
      buttonBg.fillRoundedRect(300, 350, 200, 60, 15);
    });

    playAgainText.on('pointerdown', () => {
      this.scene.restart();
    });
  }
}

// Helper function to draw a star shape
Phaser.GameObjects.Graphics.prototype.fillStar = function(cx, cy, spikes, outerRadius, innerRadius) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  this.beginPath();
  this.moveTo(cx, cy - outerRadius);

  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    this.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    this.lineTo(x, y);
    rot += step;
  }

  this.lineTo(cx, cy - outerRadius);
  this.closePath();
  this.fillPath();
};
