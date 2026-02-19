import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

/*
 * ===========================================
 * HERO CONFIGURATION (Dev-side settings)
 * ===========================================
 */

// Set to 'slideshow' or 'video'
const HERO_MODE = 'slideshow';

// Slideshow settings
const SLIDES = [
  { label: 'Slide 1 - Campus', color: '#FFE5D9', src: null },    // Add src: '/images/slide1.jpg' when ready
  { label: 'Slide 2 - Classroom', color: '#D4E5FF', src: null },
  { label: 'Slide 3 - Activities', color: '#D9FFE5', src: null },
  { label: 'Slide 4 - Students', color: '#FFD9E5', src: null },
];
const SLIDE_INTERVAL = 5000; // 5 seconds

// Video settings
const VIDEO_SRC = null; // Set to '/videos/hero.mp4' when ready

/*
 * ===========================================
 */

export default function HeroWithCarousel() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides
  useEffect(() => {
    if (HERO_MODE !== 'slideshow') return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero hero--carousel">
      {/* Background */}
      <div className="hero__background">
        {HERO_MODE === 'video' ? (
          <div className="hero__video-container">
            {VIDEO_SRC ? (
              <video autoPlay muted loop playsInline className="hero__video">
                <source src={VIDEO_SRC} type="video/mp4" />
              </video>
            ) : (
              <div className="hero__video-placeholder">
                <div className="image-placeholder image-placeholder--dark">
                  <div className="image-placeholder__icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                      <path d="M10 9L15 12L10 15V9Z" fill="currentColor" />
                    </svg>
                  </div>
                  <span className="image-placeholder__text">Video Background</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="hero__carousel">
            {SLIDES.map((slide, index) => (
              <div
                key={index}
                className={`hero__slide ${index === currentSlide ? 'hero__slide--active' : ''}`}
                style={{ backgroundColor: slide.color }}
              >
                {slide.src ? (
                  <img src={slide.src} alt={slide.label} className="hero__slide-image" />
                ) : (
                  <div className="hero__slide-placeholder">
                    <span>{slide.label}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="hero__overlay"></div>
      </div>

      {/* Content */}
      <div className="container hero__content-wrapper">
        <div className="hero__content hero__content--centered">
          <span className="hero__badge hero__badge--light">{t('hero.badge')}</span>
          <h1 className="hero__title hero__title--light">
            {t('hero.title')} <br />
            <span className="hero__title-highlight hero__title-highlight--light">
              {t('hero.titleHighlight')}
            </span>
          </h1>
          <p className="hero__subtitle hero__subtitle--light">{t('hero.subtitle')}</p>
          <div className="hero__buttons hero__buttons--centered">
            <a href="#programs" className="btn btn--primary btn--lg">{t('hero.cta')}</a>
            <a href="/about" className="btn btn--outline-light btn--lg">{t('hero.ctaSecondary')}</a>
          </div>
        </div>

        {/* Carousel Dots (slideshow mode only) */}
        {HERO_MODE === 'slideshow' && (
          <div className="hero__carousel-controls">
            <div className="hero__carousel-dots">
              {SLIDES.map((_, index) => (
                <button
                  key={index}
                  className={`hero__carousel-dot ${index === currentSlide ? 'hero__carousel-dot--active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

    </section>
  );
}
