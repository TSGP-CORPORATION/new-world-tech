import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getProgramsData } from '../../data/programsData'
import progImg from '/programs.jpeg'
import './Programs.css'

const Programs = () => {
  const { t } = useTranslation()
  const programsData = getProgramsData(t)

  return (
    <div className="pg-page">
      {/* ── Hero: photo with nothing on top of it ── */}
      <div className="pg-hero">
        <img src={progImg} alt="" className="pg-hero-image" />
        <div className="pg-hero-content">
          <h1>{t('programs.pageTitle')}</h1>
          <p>{t('programs.pageSubtitle')}</p>
        </div>
      </div>

      {/* ── Programs ── */}
      <section className="pg-section">
        <h2 className="pg-heading">{t('programs.industryFocused')}</h2>

        <div className="pg-grid">
          {programsData.map((program) => {
            const count = program.specialties.length
            return (
              <Link
                key={program.id}
                to={`/program/${program.id}`}
                className="pg-card"
              >
                <div className="pg-card-media">
                  <img src={program.image} alt="" loading="lazy" />
                </div>
                <h3>{program.name}</h3>
                <p className="pg-card-meta">
                  <span className="pg-card-dash" aria-hidden="true" />
                  {count} {count === 1 ? t('programs.specialty') : t('programs.specialties')}
                </p>
                <p className="pg-card-format">{t('programs.onCampus')}</p>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Programs