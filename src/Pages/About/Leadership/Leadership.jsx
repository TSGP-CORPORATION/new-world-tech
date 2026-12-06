import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Leadership.css'

/* Portrait with a plain fallback (the person's initial) if the photo is missing */
const LeaderPhoto = ({ src, name }) => {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="ld-photo ld-photo--fallback" aria-hidden="true">
        {name ? name.replace(/^(Mr|Mrs|Ms|Dr|Prof)\.?\s+/i, '').charAt(0) : ''}
      </div>
    )
  }

  return (
    <img
      className="ld-photo"
      src={src}
      alt={name}
      onError={() => setFailed(true)}
    />
  )
}

const Leadership = () => {
  const { t } = useTranslation()
  const leaders = t('leadership.leaders', { returnObjects: true }) || []

  return (
    <div className="ld-page">
      {/* ── Hero: photo with nothing on top of it ── */}
      <div className="ld-hero">
        <img src="/cap_class.jpeg" alt="" className="ld-hero-image" />
        <div className="ld-hero-content">
          <h1>{t('leadership.heroTitle')}</h1>
          <p>{t('leadership.heroSubtitle')}</p>
        </div>
      </div>

      {/* ── Profile(s) ── */}
      <section className="ld-profiles">
        {leaders.map((leader, i) => (
          <article className="ld-profile" key={i}>
            <LeaderPhoto src={leader.image} name={leader.name} />

            <div className="ld-info">
              <h2>{leader.name}</h2>
              <p className="ld-role">
                <span className="ld-role-dash" aria-hidden="true" />
                {leader.role}
              </p>

              <p className="ld-bio">{leader.bio}</p>

              <div className="ld-contact">
                <a href={`mailto:${leader.email || 'nwtvtinstitute@gmail.com'}`}>
                  {leader.email || 'nwtvtinstitute@gmail.com'}
                </a>
                {leader.linkedin && (
                  <a href={leader.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ── Quote ── */}
      <section className="ld-quote">
        <div className="ld-quote-inner">
          <blockquote>{t('leadership.quote')}</blockquote>
          <cite>{t('leadership.quoteAuthor')}</cite>
        </div>
      </section>
    </div>
  )
}

export default Leadership