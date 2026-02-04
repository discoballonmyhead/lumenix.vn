import { useLanguage } from '../context/LanguageContext';

export default function HeroSection({ onStartGame, gameActive }) {
  const { t } = useLanguage();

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
            <a href="#contact" className="btn btn--primary">{t('hero.cta')}</a>
            <a href="#about" className="btn btn--secondary">{t('hero.ctaSecondary')}</a>
            {onStartGame && (
              <button onClick={onStartGame} className="btn btn--game">
                🎮 {t('hero.playGame')}
              </button>
            )}
          </div>
        </div>

        <div className="hero__game-wrapper">
          {/* 
            PHASER GAME CONTAINER
            =====================
            This div is the designated container for the Phaser game.
            
            Attributes:
            - id="game-container": Target for Phaser initialization
            - data-game-ready="true": Indicates container is ready for game
            
            See /src/game/README.md for integration instructions
          */}
          <div 
            id="game-container" 
            data-game-ready="true"
            aria-label="Interactive game area"
          >
            {!gameActive && <GamePlaceholder />}
          </div>
        </div>
      </div>
    </section>
  );
}

function GamePlaceholder() {
  return (
    <div className="game-placeholder">
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background elements */}
        <ellipse cx="200" cy="280" rx="180" ry="20" fill="#90EE90" opacity="0.5"/>
        
        {/* Sun */}
        <circle cx="350" cy="50" r="30" fill="#FFD700">
          <animate attributeName="r" values="30;35;30" dur="3s" repeatCount="indefinite"/>
        </circle>
        
        {/* Clouds */}
        <g fill="#FFFFFF" opacity="0.9">
          <ellipse cx="80" cy="60" rx="40" ry="25"/>
          <ellipse cx="110" cy="55" rx="35" ry="20"/>
          <ellipse cx="60" cy="55" rx="25" ry="15"/>
        </g>
        
        {/* Rainbow */}
        <path d="M 50 200 Q 200 50 350 200" stroke="#FF6B6B" strokeWidth="8" fill="none" opacity="0.6"/>
        <path d="M 60 200 Q 200 60 340 200" stroke="#FFD93D" strokeWidth="8" fill="none" opacity="0.6"/>
        <path d="M 70 200 Q 200 70 330 200" stroke="#6BCB77" strokeWidth="8" fill="none" opacity="0.6"/>
        <path d="M 80 200 Q 200 80 320 200" stroke="#4D96FF" strokeWidth="8" fill="none" opacity="0.6"/>
        
        {/* Stars */}
        <g fill="#FFD700">
          <polygon points="150,80 153,90 163,90 155,97 158,107 150,100 142,107 145,97 137,90 147,90">
            <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite"/>
          </polygon>
          <polygon points="280,100 283,110 293,110 285,117 288,127 280,120 272,127 275,117 267,110 277,110">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite"/>
          </polygon>
          <polygon points="100,120 103,130 113,130 105,137 108,147 100,140 92,147 95,137 87,130 97,130">
            <animate attributeName="opacity" values="1;0.7;1" dur="1.8s" repeatCount="indefinite"/>
          </polygon>
        </g>
        
        {/* Child 1 - Waving */}
        <g transform="translate(120, 180)">
          {/* Body */}
          <ellipse cx="0" cy="40" rx="25" ry="35" fill="#FF6B35"/>
          {/* Head */}
          <circle cx="0" cy="-5" r="25" fill="#FFDAB9"/>
          {/* Hair */}
          <ellipse cx="0" cy="-20" rx="22" ry="15" fill="#4A3728"/>
          {/* Eyes */}
          <circle cx="-8" cy="-5" r="4" fill="#333"/>
          <circle cx="8" cy="-5" r="4" fill="#333"/>
          {/* Smile */}
          <path d="M -8 5 Q 0 12 8 5" stroke="#333" strokeWidth="2" fill="none"/>
          {/* Waving arm */}
          <ellipse cx="30" cy="20" rx="8" ry="20" fill="#FFDAB9" transform="rotate(-30)">
            <animateTransform attributeName="transform" type="rotate" values="-30;-45;-30" dur="1s" repeatCount="indefinite"/>
          </ellipse>
        </g>
        
        {/* Child 2 - Jumping */}
        <g transform="translate(200, 170)">
          <animateTransform attributeName="transform" type="translate" values="200,170;200,160;200,170" dur="0.8s" repeatCount="indefinite"/>
          {/* Body */}
          <ellipse cx="0" cy="50" rx="25" ry="35" fill="#4ECDC4"/>
          {/* Head */}
          <circle cx="0" cy="5" r="25" fill="#FFDAB9"/>
          {/* Pigtails */}
          <circle cx="-25" cy="-5" r="12" fill="#2C1810"/>
          <circle cx="25" cy="-5" r="12" fill="#2C1810"/>
          {/* Eyes */}
          <circle cx="-8" cy="5" r="4" fill="#333"/>
          <circle cx="8" cy="5" r="4" fill="#333"/>
          {/* Big smile */}
          <path d="M -10 15 Q 0 25 10 15" stroke="#333" strokeWidth="2" fill="none"/>
        </g>
        
        {/* Child 3 - With book */}
        <g transform="translate(280, 185)">
          {/* Body */}
          <ellipse cx="0" cy="40" rx="25" ry="35" fill="#9B72CF"/>
          {/* Head */}
          <circle cx="0" cy="-5" r="25" fill="#FFDAB9"/>
          {/* Hair */}
          <path d="M -20 -15 Q 0 -35 20 -15" fill="#1a1a2e" stroke="#1a1a2e" strokeWidth="8"/>
          {/* Glasses */}
          <circle cx="-10" cy="-5" r="8" fill="none" stroke="#333" strokeWidth="2"/>
          <circle cx="10" cy="-5" r="8" fill="none" stroke="#333" strokeWidth="2"/>
          <line x1="-2" y1="-5" x2="2" y2="-5" stroke="#333" strokeWidth="2"/>
          {/* Eyes */}
          <circle cx="-10" cy="-5" r="3" fill="#333"/>
          <circle cx="10" cy="-5" r="3" fill="#333"/>
          {/* Smile */}
          <path d="M -6 8 Q 0 13 6 8" stroke="#333" strokeWidth="2" fill="none"/>
          {/* Book */}
          <rect x="-20" cy="25" width="20" height="25" fill="#E74C3C" rx="2"/>
          <rect x="-18" cy="27" width="16" height="21" fill="#FFF" rx="1"/>
        </g>
        
        {/* Flowers */}
        <g>
          <circle cx="50" cy="260" r="8" fill="#FF6B6B"/>
          <circle cx="50" cy="260" r="4" fill="#FFD93D"/>
          <rect x="48" y="268" width="4" height="20" fill="#6BCB77"/>
        </g>
        <g>
          <circle cx="350" cy="255" r="10" fill="#9B72CF"/>
          <circle cx="350" cy="255" r="5" fill="#FFD93D"/>
          <rect x="348" y="265" width="4" height="25" fill="#6BCB77"/>
        </g>
        
        {/* Butterflies */}
        <g transform="translate(320, 120)">
          <animateTransform attributeName="transform" type="translate" values="320,120;330,110;320,120" dur="3s" repeatCount="indefinite"/>
          <ellipse cx="0" cy="0" rx="3" ry="6" fill="#FF6B6B"/>
          <ellipse cx="-8" cy="-3" rx="8" ry="5" fill="#FFB6C1" transform="rotate(-20)"/>
          <ellipse cx="8" cy="-3" rx="8" ry="5" fill="#FFB6C1" transform="rotate(20)"/>
        </g>
      </svg>
    </div>
  );
}
