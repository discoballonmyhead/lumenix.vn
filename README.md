# Little Stars Academy

Vietnamese kindergarten website built with **Vite + React + React Router**.

## Features

- **Two Hero Variants:**
  - `HeroWithGame` - Interactive Phaser game with image fallback
  - `HeroWithCarousel` - Auto-sliding images or video background
- **Separate About Page** - Stats, teachers, facilities, testimonials
- **Diverse Pricing** - Enrollment fees, tuition by age, add-ons, discounts (not subscriptions)
- **Bilingual** - Vietnamese (default) / English
- **Fully Responsive** - Mobile, tablet, desktop

## Quick Start

```bash
npm install
npm run dev
```

Site runs at `http://localhost:5173`

## Switching Hero Type

In `src/App.jsx`, change the `heroType` prop:

```jsx
// Carousel with slideshow/video (default)
<Route path="/" element={<HomePage heroType="carousel" />} />

// Game with fallback image
<Route path="/" element={<HomePage heroType="game" />} />
```

## Project Structure

```
src/
├── pages/
│   ├── HomePage.jsx      # Main landing page
│   └── AboutPage.jsx     # Separate about page
├── components/
│   ├── hero/
│   │   ├── HeroWithGame.jsx
│   │   └── HeroWithCarousel.jsx
│   ├── sections/         # Modular sections
│   └── common/           # Nav, Footer
├── game/                 # Phaser integration
├── data/content.json     # All text content
└── styles/main.css
```

## Adding Images

Replace `<ImagePlaceholder />` components with actual images:
- Hero slides in `HeroWithCarousel.jsx`
- About images in `AboutPage.jsx`
- Teacher photos in `TeachersSection.jsx`
- Gallery images in `GallerySection.jsx`

## Pricing Structure

The pricing is organized into:
1. **Enrollment Fees** - One-time fees (application, registration, facility)
2. **Tuition by Age** - Semester-based fees per age group
3. **Add-on Services** - Optional extras (bus, English, talent classes)
4. **Discounts** - Sibling, annual payment, referral bonuses

Edit in `src/data/content.json` under `pricing`.

## Build

```bash
npm run build
# Deploy the 'dist' folder
```
