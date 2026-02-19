import { useLanguage } from '../../context/LanguageContext';

export default function ProgramsSection() {
  const { t } = useLanguage();
  const programs = t('programs.items') || [];

  return (
    <section id="programs" className="section programs">
      <div className="container">
        <div className="section__header">
          <span className="section__badge">{t('programs.badge')}</span>
          <h2 className="section__title">{t('programs.title')}</h2>
          <p className="section__subtitle">{t('programs.subtitle')}</p>
        </div>

        <div className="programs__grid">
          {Array.isArray(programs) && programs.map((program, index) => (
            <div key={index} className="program-card">
              <div className="program-card__icon">{program.code || (index + 1)}</div>
              <h3 className="program-card__title">{program.title}</h3>
              <span className="program-card__age">{program.age}</span>
              <p className="program-card__description">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
