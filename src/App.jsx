import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';

// Common components
import NovaBackground from './components/common/NovaBackground';
import Navigation from './components/common/Navigation';
import Footer from './components/common/Footer';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

// Styles
import './styles/main.css';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <NovaBackground />
        <Navigation />
        <Routes>
          {/* 
            Change heroType to 'game' for game hero, or 'carousel' for slideshow
            Example: <Route path="/" element={<HomePage heroType="game" />} />
          */}
          <Route path="/" element={<HomePage heroType="carousel" />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
