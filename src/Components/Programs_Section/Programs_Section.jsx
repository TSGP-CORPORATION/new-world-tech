import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { getProgramsData } from '../../data/programsData';
import './Programs_Section.css';

// How many programs to show on the home page (1 tall card + 2 stacked cards)
const PROGRAMS_SHOWN = 3;

const Programs_Section = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const programsData = getProgramsData(t).slice(0, PROGRAMS_SHOWN);

  // Use the program's own description if it has one, otherwise list its specialties
  const getDescription = (program) => {
    if (program.description) return program.description;
    if (program.desc) return program.desc;
    return (program.specialties || []).map((s) => s.name).join(', ');
  };

  return (
    <section className="nwt-prog">
      <div className="nwt-prog-inner">
        <header className="nwt-prog-intro">
          <h2 className="nwt-prog-heading">{t('home.ourPrograms')}</h2>
          <p className="nwt-prog-text">
            {t(
              'home.programsIntro',
              "Train for the careers that power Cameroon's future. From solar installation and electrical engineering to web design and digital marketing, every program puts real equipment in your hands and builds the skills employers look for."
            )}
          </p>
        </header>

        <div className="nwt-prog-grid">
          {programsData.map((program) => (
            <Link
              key={program.id}
              to={`/program/${program.id}`}
              className="nwt-prog-card"
            >
              <div
                className="nwt-prog-card-image"
                style={{ backgroundImage: `url(${program.image})` }}
                aria-hidden="true"
              />
              <div className="nwt-prog-card-content">
                <h3 className="nwt-prog-card-title">{program.name}</h3>
                <span className="nwt-prog-card-line" aria-hidden="true" />
                <p className="nwt-prog-card-desc">{getDescription(program)}</p>
              </div>
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="nwt-prog-btn"
          onClick={() => navigate('/programs')}
        >
          {t('home.viewAllPrograms')}
        </button>
      </div>
    </section>
  );
};

export default Programs_Section;