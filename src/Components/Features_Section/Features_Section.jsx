import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Features_Section.css';

// Time each feature stays on screen before moving to the next
const FEATURE_INTERVAL = 6000;

const Features_Section = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Change the image paths here if you want different photos
  const features = [
    {
      key: 'certification',
      image: '/cert.jpeg',
      title: t('features.certification'),
      description: t(
        'features.certificationDesc',
        'Finish your program with a recognised qualification and a structured internship with our industry partners.'
      ),
      stat: t('features.certificationStat', '6'),
      statLabel: t('features.certificationStatLabel', 'Industry partners'),
    },
    {
      key: 'practical',
      image: '/pract.jpeg',
      title: t('features.practical'),
      description: t(
        'features.practicalDesc',
        'You spend your time in the workshop, wiring, installing and troubleshooting on real equipment, not just reading about it.'
      ),
      stat: t('features.practicalStat', '100%'),
      statLabel: t('features.practicalStatLabel', 'Hands-on training'),
    },
    {
      key: 'flexible',
      image: '/cap_class.jpeg',
      title: t('features.flexible'),
      description: t(
        'features.flexibleDesc',
        'Study at a pace that works for you, with tuition payable in installments so your training fits your life and your budget.'
      ),
      stat: t('features.flexibleStat', '3'),
      statLabel: t('features.flexibleStatLabel', 'Payment installments per semester'),
    },
  ];

  // Move to the next feature automatically (pauses while hovering)
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % features.length);
    }, FEATURE_INTERVAL);
    return () => clearTimeout(timer);
  }, [active, paused, features.length]);

  const current = features[active];

  return (
    <section
      className="nwt-feat"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="nwt-feat-inner">
        {/* Left: text, indicator, stat */}
        <div className="nwt-feat-text">
          <div className="nwt-feat-copy" key={current.key}>
            <h2 className="nwt-feat-heading">{current.title}</h2>
            <p className="nwt-feat-desc">{current.description}</p>
          </div>

          <div className="nwt-feat-dots" role="tablist" aria-label="Features">
            {features.map((f, index) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={f.title}
                className={`nwt-feat-dot${index === active ? ' active' : ''}`}
                onClick={() => setActive(index)}
              />
            ))}
          </div>

          <div className="nwt-feat-stat" key={`${current.key}-stat`}>
            <span className="nwt-feat-stat-value">{current.stat}</span>
            <span className="nwt-feat-stat-label">{current.statLabel}</span>
          </div>
        </div>

        {/* Right: image card */}
        <div className="nwt-feat-card">
          <div className="nwt-feat-card-media">
            {features.map((f, index) => (
              <div
                key={f.key}
                className={`nwt-feat-card-image${index === active ? ' active' : ''}`}
                style={{ backgroundImage: `url(${f.image})` }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features_Section;