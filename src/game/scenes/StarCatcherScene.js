import Phaser from 'phaser';

export default class StarCatcherScene extends Phaser.Scene {
  constructor() {
    super({ key: 'StarCatcherScene' });
    this.score = 0;
    this.timeLeft = 30;
    this.gameOver = false;
  }

  preload() {
    // Create textures programmatically
    const starGraphics = this.make.graphics({ add: false });
    starGraphics.fillStyle(0xFFD700, 1);
    starGraphics.fillCircle(15, 15, 15);
    starGraphics.generateTexture('star', 30, 30);
    starGraphics.destroy();

    const basketGraphics = this.make.graphics({ add: false });
    basketGraphics.fillStyle(0xFF6B35, 1);
    basketGraphics.fillRoundedRect(0, 0, 80, 30, 8);
    basketGraphics.generateTexture('basket', 80, 30);
    basketGraphics.destroy();
  }

  create() {
    this.score = 0;
    this.timeLeft = 30;
    this.gameOver = false;

    // Background
    this.add.rectangle(400, 300, 800, 600, 0x87CEEB);
    this.add.rectangle(400, 575, 800, 50, 0x90EE90);

    // Player
    this.player = this.physics.add.sprite(400, 540, 'basket');
    this.player.setCollideWorldBounds(true);
    this.player.body.setAllowGravity(false);
    this.player.setImmovable(true);

    // Stars group
    this.stars = this.physics.add.group();

    // Spawn timer
    this.starTimer = this.time.addEvent({
      delay: 800,
      callback: this.spawnStar,
      callbackScope: this,
      loop: true,
    });

    // Collision
    this.physics.add.overlap(this.player, this.stars, this.collectStar, null, this);

    // UI
    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#FF6B35',
    });

    this.timerText = this.add.text(780, 20, 'Time: 30', {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#4ECDC4',
    }).setOrigin(1, 0);

    this.add.text(400, 580, 'Use arrow keys or touch to move', {
      fontSize: '14px',
      color: '#666',
    }).setOrigin(0.5);

    // Game timer
    this.gameTimer = this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true,
    });

    // Input
    this.cursors = this.input.keyboard.createCursorKeys();

    this.input.on('pointermove', (pointer) => {
      if (!this.gameOver) {
        this.player.x = Phaser.Math.Clamp(pointer.x, 40, 760);
      }
    });
  }

  update() {
    if (this.gameOver) return;

    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-400);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(400);
    } else {
      this.player.setVelocityX(0);
    }

    this.stars.getChildren().forEach((star) => {
      if (star.y > 620) star.destroy();
    });
  }

  spawnStar() {
    if (this.gameOver) return;
    const x = Phaser.Math.Between(50, 750);
    const star = this.stars.create(x, -20, 'star');
    star.setVelocityY(Phaser.Math.Between(150, 300));
  }

  collectStar(player, star) {
    star.destroy();
    this.score += 10;
    this.scoreText.setText(`Score: ${this.score}`);
  }

  updateTimer() {
    this.timeLeft--;
    this.timerText.setText(`Time: ${this.timeLeft}`);
    if (this.timeLeft <= 0) this.endGame();
  }

  endGame() {
    this.gameOver = true;
    this.starTimer.destroy();
    this.gameTimer.destroy();

    this.add.rectangle(400, 300, 800, 600, 0x000000, 0.7);
    this.add.text(400, 250, 'Great Job!', {
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#FFD700',
    }).setOrigin(0.5);

    this.add.text(400, 320, `Final Score: ${this.score}`, {
      fontSize: '32px',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    const playAgain = this.add.text(400, 400, 'Play Again', {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#FFFFFF',
      backgroundColor: '#FF6B35',
      padding: { x: 30, y: 15 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    playAgain.on('pointerdown', () => this.scene.restart());
  }
}
