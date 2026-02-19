import { useLanguage } from '../../context/LanguageContext';

export default function StatsSection() {
  const { t, content } = useLanguage();
  const stats = content.stats;

  return (
    <section className="stats">
      <div className="container">
        <div className="stats__grid">
          <div className="stat-card">
            <div className="stat-card__number">{stats.students}+</div>
            <div className="stat-card__label">{t('stats.students')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__number">{stats.teachers}+</div>
            <div className="stat-card__label">{t('stats.teachers')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__number">{stats.years}+</div>
            <div className="stat-card__label">{t('stats.years')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__number">{stats.awards}+</div>
            <div className="stat-card__label">{t('stats.awards')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
