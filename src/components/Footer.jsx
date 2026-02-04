import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, content } = useLanguage();
  const navItems = ['home', 'about', 'programs', 'teachers', 'pricing', 'gallery', 'contact'];

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">⭐</span>
              {content.site.name}
            </div>
            <p className="footer__description">{t('footer.description')}</p>
            <div className="footer__social">
              <a href={content.social.facebook} className="footer__social-link" aria-label="Facebook">📘</a>
              <a href={content.social.instagram} className="footer__social-link" aria-label="Instagram">📸</a>
              <a href={content.social.youtube} className="footer__social-link" aria-label="YouTube">🎬</a>
              <a href={content.social.zalo} className="footer__social-link" aria-label="Zalo">💬</a>
            </div>
          </div>

          <div>
            <h4 className="footer__title">{t('footer.quickLinks')}</h4>
            <ul className="footer__links">
              {navItems.slice(0, 5).map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="footer__link">{t(`nav.${item}`)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__title">{t('footer.contactTitle')}</h4>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              <span>{content.contact.address}</span>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              <span>{content.contact.phone}</span>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">✉️</span>
              <span>{content.contact.email}</span>
            </div>
          </div>

          <div>
            <h4 className="footer__title">{t('footer.newsletter.title')}</h4>
            <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                className="footer__newsletter-input" 
                placeholder={t('footer.newsletter.placeholder')}
              />
              <button type="submit" className="footer__newsletter-btn">
                {t('footer.newsletter.button')}
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
