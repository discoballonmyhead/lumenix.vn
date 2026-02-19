import { useLanguage } from '../context/LanguageContext';
import StatsSection from '../components/sections/StatsSection';
import TeachersSection from '../components/sections/TeachersSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import GallerySection from '../components/sections/GallerySection';
import CTASection from '../components/sections/CTASection';

export default function AboutPage() {
  const { t, content } = useLanguage();
  const about = t('about');
  const aboutPage = t('aboutPage');

  return (
    <main className="about-page">
      {/* Hero Banner */}
      <section className="about-hero">
        <div className="container">
          <h1 className="about-hero__title">{aboutPage?.title}</h1>
          <p className="about-hero__subtitle">{aboutPage?.subtitle}</p>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Mission & Vision */}
      <section className="section about-mission">
        <div className="container">
          <div className="about-mission__grid">
            <div className="about-mission__card">
              <div className="about-mission__icon">M</div>
              <h3>{about?.mission?.title}</h3>
              <p>{about?.mission?.text}</p>
            </div>
            <div className="about-mission__card">
              <div className="about-mission__icon">V</div>
              <h3>{about?.vision?.title}</h3>
              <p>{about?.vision?.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Content */}
      <section className="section nova-section">
        <div className="container about-content">
          <div className="about-content__text">
            <span className="section__badge">{about?.badge}</span>
            <h2 className="section__title">{about?.title}</h2>
            <p className="about-content__description">{about?.description}</p>
            
            <div className="about-content__features">
              {about?.features?.map((feature, index) => (
                <div key={index} className="about-content__feature">
                  <span className="about-content__feature-icon">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="about-content__images">
            <div className="about-content__image about-content__image--1">
              <ImagePlaceholder text="Campus Photo 1" />
            </div>
            <div className="about-content__image about-content__image--2">
              <ImagePlaceholder text="Campus Photo 2" />
            </div>
            <div className="about-content__image about-content__image--3">
              <ImagePlaceholder text="Campus Photo 3" />
            </div>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <TeachersSection />

      {/* Facilities Section */}
      <section className="section facilities">
        <div className="container">
          <div className="section__header">
            <span className="section__badge">Facilities</span>
            <h2 className="section__title">Our Facilities</h2>
          </div>
          <div className="facilities__grid">
            {['Classrooms', 'Playground', 'Library', 'Art Room', 'Music Room', 'Cafeteria'].map((facility, idx) => (
              <div key={idx} className="facilities__card">
                <div className="facilities__image">
                  <ImagePlaceholder text={facility} />
                </div>
                <h4 className="facilities__name">{facility}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Gallery */}
      <GallerySection />

      {/* CTA */}
      <CTASection />
    </main>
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
        </svg>
      </div>
      <span className="image-placeholder__text">{text}</span>
    </div>
  );
}
