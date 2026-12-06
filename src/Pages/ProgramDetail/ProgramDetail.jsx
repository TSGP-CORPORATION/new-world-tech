import React, { useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getProgramsData } from '../../data/programsData'
import './ProgramDetail.css'

const OTHER_PROGRAMS_SHOWN = 4

const ProgramDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const programsData = getProgramsData(t)
  const program = programsData.find((p) => p.id === parseInt(id))

  // Start at the top when moving from one program to another
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!program) {
    return (
      <div className="pd-not-found">
        <h2>{t('programDetail.notFound')}</h2>
        <button type="button" onClick={() => navigate('/')}>
          {t('programDetail.goHome')}
        </button>
      </div>
    )
  }

  const otherPrograms = programsData
    .filter((p) => p.id !== program.id)
    .slice(0, OTHER_PROGRAMS_SHOWN)

  const overview = [
    { title: t('programDetail.curriculum'), text: t('programDetail.curriculumDesc') },
    { title: t('programDetail.instructors'), text: t('programDetail.instructorsDesc') },
    { title: t('programDetail.career'), text: t('programDetail.careerDesc') },
  ]

  return (
    <div className="pd-page">
      {/* ── Hero: photo with nothing on top of it ── */}
      <div className="pd-hero">
        <img src={program.image} alt="" className="pd-hero-image" />
        <h1 className="pd-hero-title">{program.name}</h1>
      </div>

      {/* ── Intro ── */}
      <section className="pd-intro">
        <p>{program.description}</p>
      </section>

      {/* ── What we offer: text + facts left, specialties right ── */}
      <section className="pd-offer">
        <div className="pd-offer-text">
          <h2 className="pd-heading">{t('programDetail.whyChoose')}</h2>
          <p>{t('programDetail.whyChooseDesc')}</p>

          <dl className="pd-facts">
            <div className="pd-fact">
              <dt>{t('programDetail.duration')}</dt>
              <dd>{program.duration}</dd>
            </div>
            <div className="pd-fact">
              <dt>{t('programDetail.entryRequirements')}</dt>
              <dd>{program.entryConditions}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="pd-btn"
            onClick={() => navigate('/admissions')}
          >
            {t('programDetail.enrollNow')}
          </button>
        </div>

        <div className="pd-offer-list">
          <h2 className="pd-heading">{t('programDetail.specialtiesCourses')}</h2>
          <ul className="pd-specialties">
            {program.specialties.map((specialty, index) => (
              <li key={index}>{specialty.name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="pd-overview">
        <h2 className="pd-heading">{t('programDetail.overview')}</h2>
        <div className="pd-overview-grid">
          {overview.map((item) => (
            <div className="pd-overview-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Other programs ── */}
      {otherPrograms.length > 0 && (
        <section className="pd-others">
          <h2 className="pd-heading">{t('programs.pageTitle')}</h2>
          <div className="pd-others-grid">
            {otherPrograms.map((other) => (
              <Link to={`/program/${other.id}`} className="pd-other" key={other.id}>
                <div className="pd-other-media">
                  <img src={other.image} alt="" />
                </div>
                <h3>{other.name}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default ProgramDetail