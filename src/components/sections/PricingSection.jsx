import { useLanguage } from '../../context/LanguageContext';

export default function PricingSection() {
  const { t } = useLanguage();
  const pricing = t('pricing');
  
  if (!pricing || typeof pricing !== 'object') return null;

  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <div className="section__header">
          <span className="section__badge">{pricing.badge}</span>
          <h2 className="section__title">{pricing.title}</h2>
          <p className="section__subtitle">{pricing.subtitle}</p>
        </div>

        <div className="pricing__layout">
          {/* Enrollment Fees */}
          {pricing.enrollment && (
            <div className="pricing__block pricing__block--enrollment">
              <h3 className="pricing__block-title">{pricing.enrollment.title}</h3>
              <div className="pricing__items pricing__items--horizontal">
                {pricing.enrollment.items?.map((item, idx) => (
                  <div key={idx} className="pricing__item pricing__item--simple">
                    <span className="pricing__item-name">{item.name}</span>
                    <span className="pricing__item-price">{item.price} <small>{pricing.currency}</small></span>
                    {item.note && <span className="pricing__item-note">{item.note}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tuition by Age */}
          {pricing.tuition && (
            <div className="pricing__block pricing__block--tuition">
              <h3 className="pricing__block-title">{pricing.tuition.title}</h3>
              <div className="pricing__tuition-grid">
                {pricing.tuition.items?.map((item, idx) => (
                  <div key={idx} className="pricing__tuition-card">
                    <div className="pricing__tuition-header">
                      <h4 className="pricing__tuition-name">{item.name}</h4>
                      <span className="pricing__tuition-age">{item.age}</span>
                    </div>
                    <div className="pricing__tuition-price">
                      <span className="pricing__tuition-amount">{item.price}</span>
                      <span className="pricing__tuition-currency">{pricing.currency}</span>
                    </div>
                    <span className="pricing__tuition-monthly">{item.monthly}</span>
                    {item.includes && (
                      <ul className="pricing__tuition-includes">
                        {item.includes.map((inc, i) => (
                          <li key={i}>{inc}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons and Discounts */}
          <div className="pricing__extras">
            {pricing.addons && (
              <div className="pricing__block pricing__block--addons">
                <h3 className="pricing__block-title">{pricing.addons.title}</h3>
                <div className="pricing__addon-list">
                  {pricing.addons.items?.map((item, idx) => (
                    <div key={idx} className="pricing__addon-item">
                      <div className="pricing__addon-info">
                        <span className="pricing__addon-name">{item.name}</span>
                        {item.note && <span className="pricing__addon-note">{item.note}</span>}
                      </div>
                      <span className="pricing__addon-price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pricing.discounts && (
              <div className="pricing__block pricing__block--discounts">
                <h3 className="pricing__block-title">{pricing.discounts.title}</h3>
                <div className="pricing__discount-list">
                  {pricing.discounts.items?.map((item, idx) => (
                    <div key={idx} className="pricing__discount-item">
                      <div className="pricing__discount-info">
                        <span className="pricing__discount-name">{item.name}</span>
                        {item.note && <span className="pricing__discount-note">{item.note}</span>}
                      </div>
                      <span className="pricing__discount-value">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="pricing__footer">
            {pricing.note && <p className="pricing__note">{pricing.note}</p>}
            <a href="#contact" className="btn btn--primary btn--lg">{pricing.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
