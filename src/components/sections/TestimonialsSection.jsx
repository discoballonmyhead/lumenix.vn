import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const testimonials = t('testimonials.items') || [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length === 0) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (!Array.isArray(testimonials) || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[activeIndex];

  return (
    <section className="section nova-section">
      <div className="container">
        <div className="section__header">
          <span className="section__badge">{t('testimonials.badge')}</span>
          <h2 className="section__title">{t('testimonials.title')}</h2>
        </div>

        <div className="testimonials__slider">
          <div className="testimonial-card">
            <span className="testimonial-card__quote">"</span>
            <p className="testimonial-card__text">{current.text}</p>
            <div className="testimonial-card__author">
              <div className="testimonial-card__avatar" style={{
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--primary)',
                fontFamily: 'var(--font-display)'
              }}>
                {current.initials || current.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <span className="testimonial-card__name">{current.name}</span>
              <span className="testimonial-card__role">{current.role}</span>
            </div>
          </div>

          <div className="testimonials__dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonials__dot ${index === activeIndex ? 'testimonials__dot--active' : ''}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
