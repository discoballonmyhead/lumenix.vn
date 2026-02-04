# Lumina Academy

A beautiful, responsive Vietnamese kindergarten website built with **Vite + React** featuring:
- 🎨 Animated nova background (orange, lavender, turquoise, Vietnam red)
- 🌐 Bilingual support (Vietnamese/English)
- 🎮 Phaser game container ready for integration
- 📱 Fully responsive design
- 📄 JSON-based content management

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The site will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── NovaBackground   # Animated gradient background
│   ├── Navigation       # Sticky nav with language toggle
│   ├── HeroSection      # Hero with GAME CONTAINER
│   └── ...              # Other sections
├── context/             # Language context (VI/EN)
├── data/content.json    # All text content
├── game/                # Phaser game integration
│   ├── README.md        # 📖 PHASER DOCUMENTATION
│   ├── usePhaser.js     # React hook
│   └── scenes/          # Game scenes
└── styles/main.css      # All styles
```

## 🎮 Game Container

The hero section includes a ready-to-use game container:

```jsx
<div id="game-container" data-game-ready="true">
  {/* Phaser game renders here */}
</div>
```

**See `src/game/README.md` for complete Phaser integration guide!**

## 🌐 Changing Content

Edit `src/data/content.json` to update all text in both languages.

## 📦 Deployment

```bash
npm run build
# Deploy the 'dist' folder to any static host
```
