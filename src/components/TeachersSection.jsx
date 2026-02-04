import { useLanguage } from '../context/LanguageContext';

export default function TeachersSection() {
  const { t } = useLanguage();
  const teachers = t('teachers.items') || [];
  const avatars = ['👩‍🏫', '👩‍🎓', '👨‍🏫'];

  return (
    <section id="teachers" className="section nova-section">
      <div className="container">
        <div className="section__header">
          <span className="section__badge">{t('teachers.badge')}</span>
          <h2 className="section__title">{t('teachers.title')}</h2>
          <p className="section__subtitle">{t('teachers.subtitle')}</p>
        </div>

        <div className="teachers__grid">
          {Array.isArray(teachers) && teachers.map((teacher, index) => (
            <div key={index} className="teacher-card">
              <div className="teacher-card__avatar">{avatars[index] || '👤'}</div>
              <h3 className="teacher-card__name">{teacher.name}</h3>
              <p className="teacher-card__role">{teacher.role}</p>
              <p className="teacher-card__experience">{teacher.experience}</p>
              <p className="teacher-card__description">{teacher.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
