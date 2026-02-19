import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();
  const about = t('about');
  const features = about?.features || [];

  return (
    <section id="about" className="section nova-section">
      <div className="container about__inner">
        <div className="about__image">
          <div className="about__image-main">
            <ImagePlaceholder text="About Image" />
          </div>
        </div>

        <div className="about__content">
          <span className="section__badge">{about?.badge}</span>
          <h2 className="section__title">{about?.title}</h2>
          <p>{about?.description}</p>

          <div className="about__features">
            {Array.isArray(features) && features.map((feature, index) => (
              <div key={index} className="about__feature">
                <span className="about__feature-icon">✓</span>
                <span className="about__feature-text">{feature}</span>
              </div>
            ))}
          </div>

          <Link to="/about" className="btn btn--primary" style={{ marginTop: '24px' }}>
            {about?.learnMore || 'Learn More'}
          </Link>
        </div>
      </div>
    </section>
  );
}

function ImagePlaceholder({ text = "Image" }) {
  return (
    <div className="image-placeholder">
      <div className="image-placeholder__icon">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
          <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
          <path d="M21 15L16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 18L9 13L3 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="image-placeholder__text">{text}</span>
    </div>
  );
}
