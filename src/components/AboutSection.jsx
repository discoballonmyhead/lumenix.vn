import { useLanguage } from '../context/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();
  const features = t('about.features') || [];

  return (
    <section id="about" className="section nova-section">
      <div className="container about__inner">
        <div className="about__image">
          <div className="about__image-main">
            <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Classroom scene */}
              <rect x="20" y="20" width="360" height="260" rx="20" fill="#FFF9F5"/>
              
              {/* Whiteboard */}
              <rect x="120" y="40" width="160" height="100" rx="8" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="2"/>
              <text x="200" y="75" textAnchor="middle" fill="#FF6B35" fontSize="14" fontWeight="bold">ABC 123</text>
              <text x="200" y="100" textAnchor="middle" fill="#4ECDC4" fontSize="12">★ ★ ★</text>
              <circle cx="200" cy="125" r="8" fill="#FFD700"/>
              
              {/* Desks and children */}
              <g transform="translate(60, 160)">
                <rect x="-20" y="20" width="60" height="30" rx="4" fill="#DEB887"/>
                <circle cx="10" cy="-10" r="20" fill="#FFDAB9"/>
                <ellipse cx="10" cy="5" rx="15" ry="20" fill="#FF6B35"/>
                <circle cx="5" cy="-12" r="3" fill="#333"/>
                <circle cx="15" cy="-12" r="3" fill="#333"/>
              </g>
              
              <g transform="translate(170, 160)">
                <rect x="-20" y="20" width="60" height="30" rx="4" fill="#DEB887"/>
                <circle cx="10" cy="-10" r="20" fill="#FFDAB9"/>
                <ellipse cx="10" cy="5" rx="15" ry="20" fill="#4ECDC4"/>
                <circle cx="5" cy="-12" r="3" fill="#333"/>
                <circle cx="15" cy="-12" r="3" fill="#333"/>
              </g>
              
              <g transform="translate(280, 160)">
                <rect x="-20" y="20" width="60" height="30" rx="4" fill="#DEB887"/>
                <circle cx="10" cy="-10" r="20" fill="#FFDAB9"/>
                <ellipse cx="10" cy="5" rx="15" ry="20" fill="#9B72CF"/>
                <circle cx="5" cy="-12" r="3" fill="#333"/>
                <circle cx="15" cy="-12" r="3" fill="#333"/>
              </g>
              
              {/* Decorations */}
              <circle cx="50" cy="50" r="15" fill="#FFD700" opacity="0.5"/>
              <circle cx="350" cy="50" r="15" fill="#FF6B6B" opacity="0.5"/>
              <polygon points="50,80 55,95 70,95 58,105 63,120 50,110 37,120 42,105 30,95 45,95" fill="#FFD700" opacity="0.7"/>
            </svg>
          </div>
        </div>

        <div className="about__content">
          <span className="section__badge">{t('about.badge')}</span>
          <h2 className="section__title">{t('about.title')}</h2>
          <p>{t('about.description')}</p>

          <div className="about__features">
            {Array.isArray(features) && features.map((feature, index) => (
              <div key={index} className="about__feature">
                <span className="about__feature-icon">✓</span>
                <span className="about__feature-text">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
