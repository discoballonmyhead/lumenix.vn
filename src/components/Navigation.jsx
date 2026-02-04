import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Navigation() {
  const { language, setLanguage, t, content } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['home', 'about', 'programs', 'teachers', 'pricing', 'gallery', 'contact'];

  return (
    <nav className={`navigation ${isScrolled ? 'navigation--scrolled' : ''}`}>
      <div className="container navigation__inner">
        <a href="#" className="navigation__logo">
          <span className="navigation__logo-icon">⭐</span>
          {content.site.name}
        </a>

        <ul className={`navigation__menu ${isMobileMenuOpen ? 'navigation__menu--open' : ''}`}>
          {navItems.map((item) => (
            <li key={item}>
              <a 
                href={`#${item}`} 
                className="navigation__link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(`nav.${item}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="navigation__actions">
          <div className="language-toggle">
            <button 
              className={`language-toggle__btn ${language === 'vi' ? 'language-toggle__btn--active' : ''}`}
              onClick={() => setLanguage('vi')}
            >
              🇻🇳 VI
            </button>
            <button 
              className={`language-toggle__btn ${language === 'en' ? 'language-toggle__btn--active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              🇬🇧 EN
            </button>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
