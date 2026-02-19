import { useLanguage } from '../../context/LanguageContext';

export default function GallerySection() {
  const { t } = useLanguage();
  const categories = t('gallery.categories') || [];

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section__header">
          <span className="section__badge">{t('gallery.badge')}</span>
          <h2 className="section__title">{t('gallery.title')}</h2>
        </div>

        <div className="gallery__grid">
          {Array.isArray(categories) && categories.map((category, index) => (
            <div key={index} className="gallery-card">
              <div className="gallery-card__image">
                <div className="image-placeholder" style={{ 
                  background: 'transparent',
                  width: '100%',
                  height: '100%'
                }}>
                  <div className="image-placeholder__icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                      <path d="M21 15L16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="image-placeholder__text">{category}</span>
                </div>
              </div>
              <div className="gallery-card__overlay">
                <span className="gallery-card__title">{category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
