import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function Navigation() {
  const { language, setLanguage, t, content } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isHomePage = location.pathname === '/';

  // Navigation items - some are page links, some are section anchors
  const navItems = [
    { key: 'home', to: '/', type: 'link' },
    { key: 'about', to: '/about', type: 'link' },
    { key: 'programs', to: isHomePage ? '#programs' : '/#programs', type: 'anchor' },
    { key: 'pricing', to: isHomePage ? '#pricing' : '/#pricing', type: 'anchor' },
    { key: 'gallery', to: isHomePage ? '#gallery' : '/#gallery', type: 'anchor' },
    { key: 'contact', to: isHomePage ? '#contact' : '/#contact', type: 'anchor' },
  ];

  return (
    <nav className={`navigation ${isScrolled ? 'navigation--scrolled' : ''} ${language === 'vi' ? 'navigation--vi' : ''}`}>
      <div className="container navigation__inner">
        <Link to="/" className="navigation__logo">
          <span className="navigation__logo-icon">LUA</span>
          <span className="navigation__logo-text">{content.site.name}</span>
        </Link>

        <ul className={`navigation__menu ${isMobileMenuOpen ? 'navigation__menu--open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.key}>
              {item.type === 'link' ? (
                <Link to={item.to} className="navigation__link">
                  {t(`nav.${item.key}`)}
                </Link>
              ) : (
                <a href={item.to} className="navigation__link">
                  {t(`nav.${item.key}`)}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="navigation__actions">
          <div className="language-toggle">
            <button
              className={`language-toggle__btn ${language === 'vi' ? 'language-toggle__btn--active' : ''}`}
              onClick={() => setLanguage('vi')}
            >
              VI
            </button>
            <button
              className={`language-toggle__btn ${language === 'en' ? 'language-toggle__btn--active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
