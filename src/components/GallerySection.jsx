import { useLanguage } from '../context/LanguageContext';

export default function GallerySection() {
  const { t } = useLanguage();
  const categories = t('gallery.categories') || [];
  const icons = ['📚', '🎮', '🎉', '🏕️', '🎨', '⚽'];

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
                {icons[index] || '📷'}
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
