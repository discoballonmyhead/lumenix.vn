import { useLanguage } from '../../context/LanguageContext';

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="cta">
      <div className="container cta__content">
        <h2 className="cta__title">{t('cta.title')}</h2>
        <p className="cta__subtitle">{t('cta.subtitle')}</p>
        <a href="#contact" className="btn">{t('cta.button')}</a>
      </div>
    </section>
  );
}
