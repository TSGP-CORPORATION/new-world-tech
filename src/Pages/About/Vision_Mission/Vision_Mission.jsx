import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Vision_Mission.css'

// Every image on this page switches by itself.
// Each list starts with the photo you chose for that spot; add or change paths freely.
const IMAGES = {
  hero: ['/class.jpeg', '/class_board.jpeg', '/cap_class.jpeg'],
  intro: ['/excellent.jpeg', '/cert.jpeg', '/pract.jpeg'],
  mission: ['/mission.jpeg', '/class_board.jpeg', '/cap_class.jpeg'],
  vision: ['/cert.jpeg', '/excellent.jpeg', '/mission.jpeg'],
  values: ['/pract.jpeg', '/goals.jpeg', '/class.jpeg'],
  objectives: ['/goals.jpeg', '/mission.jpeg', '/cert.jpeg'],
}

/* Auto-switching image: the next photo slides in over the current one until it covers it.
   startDelay staggers the first switch so the sections don't all change at the same moment. */
const ImageSwitcher = ({ images, interval = 6000, startDelay = 0 }) => {
  const [current, setCurrent] = useState(0)
  const [incoming, setIncoming] = useState(null)
  const firstRun = useRef(true)

  useEffect(() => {
    if (images.length < 2 || incoming !== null) return
    const wait = interval + (firstRun.current ? startDelay : 0)
    const timer = setTimeout(() => {
      firstRun.current = false
      setIncoming((current + 1) % images.length)
    }, wait)
    return () => clearTimeout(timer)
  }, [current, incoming, images.length, interval, startDelay])

  const handleEnd = (index) => {
    if (index === incoming) {
      setCurrent(incoming)
      setIncoming(null)
    }
  }

  return (
    <div className="mv-switcher" aria-hidden="true">
      {images.map((src, index) => {
        let state = 'hidden'
        if (index === current) state = 'current'
        if (index === incoming) state = 'incoming'
        return (
          <img
            key={src}
            src={src}
            alt=""
            className={`mv-slide mv-slide--${state}`}
            onAnimationEnd={() => handleEnd(index)}
          />
        )
      })}
    </div>
  )
}

const Vision_Mission = () => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(new Set())
  const refs = useRef([])

  // Fade each block in when it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)
            setVisible((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.1 }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const reveal = (index) => ({
    ref: (el) => (refs.current[index] = el),
    'data-index': index,
    className: visible.has(index) ? 'mv-reveal mv-reveal--visible' : 'mv-reveal',
  })

  const coreValues = t('missionVision.coreValues', { returnObjects: true }) || []
  const objectives = t('missionVision.objectives', { returnObjects: true }) || []

  return (
    <div className="mv-page">
      {/* ── Hero: switching photos with nothing on top of them ── */}
      <div className="mv-hero">
        <ImageSwitcher images={IMAGES.hero} interval={6000} />
        <div className="mv-hero-content">
          <h1>{t('missionVision.heroTitle')}</h1>
          <p>{t('missionVision.heroSubtitle')}</p>
        </div>
      </div>

      {/* ── Intro: heading + text left, photo right ── */}
      <section className="mv-intro">
        <div {...reveal(0)}>
          <div className="mv-intro-inner">
            <div className="mv-intro-text">
              <h2>{t('missionVision.bannerTitle')}</h2>
              <span className="mv-dash" aria-hidden="true" />
              <p>{t('missionVision.bannerText')}</p>
            </div>
            <div className="mv-intro-media">
              <ImageSwitcher images={IMAGES.intro} interval={6500} startDelay={1200} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Alternating rows: photo | colour panel ── */}
      <section className="mv-row">
        <div className="mv-row-media">
          <ImageSwitcher images={IMAGES.mission} interval={5500} startDelay={800} />
        </div>
        <div className="mv-row-panel mv-panel--mission">
          <div {...reveal(1)}>
            <h2>{t('missionVision.missionTitle')}</h2>
            <span className="mv-dash mv-dash--light" aria-hidden="true" />
            <p>{t('missionVision.missionText')}</p>
          </div>
        </div>
      </section>

      <section className="mv-row mv-row--reverse">
        <div className="mv-row-media">
          <ImageSwitcher images={IMAGES.vision} interval={6500} startDelay={1600} />
        </div>
        <div className="mv-row-panel mv-panel--vision">
          <div {...reveal(2)}>
            <h2>{t('missionVision.visionTitle')}</h2>
            <span className="mv-dash mv-dash--light" aria-hidden="true" />
            <p>{t('missionVision.visionText')}</p>
          </div>
        </div>
      </section>

      <section className="mv-row">
        <div className="mv-row-media">
          <ImageSwitcher images={IMAGES.values} interval={5500} startDelay={2400} />
        </div>
        <div className="mv-row-panel mv-panel--values">
          <div {...reveal(3)}>
            <h2>{t('missionVision.valuesTitle')}</h2>
            <span className="mv-dash mv-dash--light" aria-hidden="true" />
            <p>{t('missionVision.valuesSub')}</p>
            <ul className="mv-values">
              {coreValues.map((val, i) => (
                <li key={i}>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mv-row mv-row--reverse">
        <div className="mv-row-media">
          <ImageSwitcher images={IMAGES.objectives} interval={6500} startDelay={3200} />
        </div>
        <div className="mv-row-panel mv-panel--objectives">
          <div {...reveal(4)}>
            <h2>{t('missionVision.objectivesTitle')}</h2>
            <span className="mv-dash mv-dash--light" aria-hidden="true" />
            <p>{t('missionVision.objectivesSub')}</p>
            <ol className="mv-objectives">
              {objectives.map((obj, i) => (
                <li key={i}>
                  <span className="mv-objective-number">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{obj.title}</h3>
                    <p>{obj.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Vision_Mission