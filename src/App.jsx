import { LanguageProvider } from './context/LanguageContext';
import { usePhaser, StarCatcherScene } from './game';

// Components
import NovaBackground from './components/NovaBackground';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import ProgramsSection from './components/ProgramsSection';
import TeachersSection from './components/TeachersSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

// Styles
import './styles/main.css';

function AppContent() {
  const { startGame, stopGame, isRunning } = usePhaser([StarCatcherScene]);

  const handleStartGame = () => {
    if (isRunning) {
      stopGame();
    } else {
      startGame();
    }
  };

  return (
    <>
      <NovaBackground />
      <Navigation />
      <main>
        <HeroSection 
          onStartGame={handleStartGame} 
          gameActive={isRunning}
        />
        <StatsSection />
        <AboutSection />
        <ProgramsSection />
        <TeachersSection />
        <PricingSection />
        <TestimonialsSection />
        <GallerySection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App
