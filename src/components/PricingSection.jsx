import { useLanguage } from '../context/LanguageContext';

export default function PricingSection() {
  const { t } = useLanguage();
  const plans = t('pricing.items') || [];

  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <div className="section__header">
          <span className="section__badge">{t('pricing.badge')}</span>
          <h2 className="section__title">{t('pricing.title')}</h2>
          <p className="section__subtitle">{t('pricing.subtitle')}</p>
        </div>

        <div className="pricing__grid">
          {Array.isArray(plans) && plans.map((plan, index) => (
            <div 
              key={index} 
              className={`pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}
            >
              {plan.popular && (
                <span className="pricing-card__popular-badge">{t('pricing.popular')}</span>
              )}
              <h3 className="pricing-card__name">{plan.name}</h3>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">{plan.price}</span>
                <span className="pricing-card__currency"> {t('pricing.currency')}</span>
                <span className="pricing-card__period">{t('pricing.period')}</span>
              </div>
              <ul className="pricing-card__features">
                {Array.isArray(plan.features) && plan.features.map((feature, idx) => (
                  <li key={idx} className="pricing-card__feature">{feature}</li>
                ))}
              </ul>
              <button className={`btn ${plan.popular ? 'btn--primary' : 'btn--secondary'}`}>
                {t('pricing.cta')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
