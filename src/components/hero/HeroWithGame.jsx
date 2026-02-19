import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function HeroWithGame({ onStartGame, gameActive, gameError }) {
  const { t } = useLanguage();
  const [showFallback, setShowFallback] = useState(false);

  // If game has error or user chooses fallback, show image
  const shouldShowFallback = showFallback || gameError;

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">{t('hero.badge')}</span>
          <h1 className="hero__title">
            {t('hero.title')} <br />
            <span className="hero__title-highlight">{t('hero.titleHighlight')}</span>
          </h1>
          <p className="hero__subtitle">{t('hero.subtitle')}</p>
          <div className="hero__buttons">
            <a href="#programs" className="btn btn--primary">{t('hero.cta')}</a>
            <a href="/about" className="btn btn--secondary">{t('hero.ctaSecondary')}</a>
          </div>
        </div>

        <div className="hero__media-wrapper">
          {shouldShowFallback ? (
            <div className="hero__fallback-image">
              <FallbackImage />
              <button
                className="hero__try-game-btn"
                onClick={() => setShowFallback(false)}
              >
                {t('hero.tryGame') || 'Try Game'}
              </button>
            </div>
          ) : (
            <div className="hero__game-container">
              <div
                id="game-container"
                data-game-ready="true"
                aria-label="Interactive game area"
              >
                {!gameActive && <GamePlaceholder onStartGame={onStartGame} t={t} />}
              </div>
              {gameError && (
                <button
                  className="hero__fallback-btn"
                  onClick={() => setShowFallback(true)}
                >
                  {t('hero.viewImage') || 'View Image Instead'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function GamePlaceholder({ onStartGame, t }) {
  return (
    <div className="game-placeholder">
      <div className="game-placeholder__icon">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" />
          <path d="M10 8L16 12L10 16V8Z" fill="currentColor" />
        </svg>
      </div>
      <p className="game-placeholder__text">{t('hero.gameArea') || 'Interactive Game'}</p>
      {onStartGame && (
        <button onClick={onStartGame} className="btn btn--game btn--sm">
          {t('hero.playGame') || 'Play Game'}
        </button>
      )}
    </div>
  );
}

function FallbackImage() {
  return (
    <div className="hero__image-placeholder">
      <div className="image-placeholder">
        <div className="image-placeholder__icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
            <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
            <path d="M21 15L16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 18L9 13L3 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="image-placeholder__text">Hero Image</span>
      </div>
    </div>
  );
}
