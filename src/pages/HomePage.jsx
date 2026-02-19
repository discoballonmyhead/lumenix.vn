import { useState } from 'react';
import { HeroWithGame, HeroWithCarousel } from '../components/hero';
import { usePhaser, StarCatcherScene } from '../game';

// Sections
import StatsSection from '../components/sections/StatsSection';
import AboutSection from '../components/sections/AboutSection';
import ProgramsSection from '../components/sections/ProgramsSection';
import PricingSection from '../components/sections/PricingSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import GallerySection from '../components/sections/GallerySection';
import CTASection from '../components/sections/CTASection';

export default function HomePage({ heroType = 'carousel' }) {
  const { startGame, stopGame, isRunning } = usePhaser([StarCatcherScene]);
  const [gameError, setGameError] = useState(false);

  const handleStartGame = () => {
    try {
      if (isRunning) {
        stopGame();
      } else {
        startGame();
      }
    } catch (error) {
      console.error('Game error:', error);
      setGameError(true);
    }
  };

  return (
    <main>
      {/* Toggle between hero types - change heroType prop to switch */}
      {heroType === 'game' ? (
        <HeroWithGame
          onStartGame={handleStartGame}
          gameActive={isRunning}
          gameError={gameError}
        />
      ) : (
        <HeroWithCarousel />
      )}

      <StatsSection />
      <AboutSection />
      <ProgramsSection />
      <PricingSection />
      <TestimonialsSection />
      <GallerySection />
      <CTASection />
    </main>
  );
}
