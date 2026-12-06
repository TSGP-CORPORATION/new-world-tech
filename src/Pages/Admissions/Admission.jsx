import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import admissionImg from '/admissions.jpeg'
import './Admissions.css'

// Fees shown on the page (change them here)
const REGISTRATION_FEE = '30,000'
const TUITION_FEE = '320,000'
const CURRENCY = 'FCFA'

// Contact numbers used by the buttons
const PHONE_LINK = 'tel:+237678587861'
const WHATSAPP_LINK = 'https://wa.me/237678587861'

const Admission = () => {
  const { t } = useTranslation()
  const [openFaq, setOpenFaq] = useState(null)

  const steps = t('admissions.steps', { returnObjects: true }) || []
  const documents = t('admissions.documents', { returnObjects: true }) || []
  const faqs = t('admissions.faqs', { returnObjects: true }) || []
  const testimonials = t('admissions.testimonials', { returnObjects: true }) || []
  const requirements = t('admissions.requirements', { returnObjects: true }) || []
  const accredCards = t('admissions.accredCards', { returnObjects: true }) || []

  return (
    <div className="ad-page">
      {/* ── Hero: photo with nothing on top of it ── */}
      <div className="ad-hero">
        <img src={admissionImg} alt="" className="ad-hero-image" />
        <div className="ad-hero-content">
          <h1>
            {t('admissions.heroTitle')}{' '}
            <span>{t('admissions.heroYear')}</span>
          </h1>
          <p>{t('admissions.heroSubtitle')}</p>
        </div>
      </div>

      {/* ── Key information ── */}
      <div className="ad-facts">
        <div className="ad-facts-inner">
          <div className="ad-fact">
            <strong>{t('admissions.strip.admissionPeriodLabel')}</strong>
            <span>{t('admissions.strip.admissionPeriod')}</span>
          </div>
          <div className="ad-fact">
            <strong>{t('admissions.strip.officeHoursLabel')}</strong>
            <span>{t('admissions.strip.officeHours')}</span>
          </div>
          <div className="ad-fact">
            <strong>{t('admissions.strip.locationLabel')}</strong>
            <span>{t('admissions.strip.location')}</span>
          </div>
          <div className="ad-fact">
            <strong>{t('admissions.strip.phoneLabel')}</strong>
            <a href={PHONE_LINK}>{t('admissions.strip.phone')}</a>
          </div>
        </div>
      </div>

      {/* ── Requirements ── */}
      <section className="ad-section">
        <h2 className="ad-heading">{t('admissions.requirementsTitle')}</h2>
        <p className="ad-sub">{t('admissions.requirementsSub')}</p>
        <div className="ad-grid ad-grid--2">
          {requirements.map((req, i) => (
            <div key={i} className="ad-item">
              <h3>{req.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: req.desc }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Documents ── */}
      <section className="ad-section" id="documents">
        <h2 className="ad-heading">{t('admissions.documentsTitle')}</h2>
        <p className="ad-sub">{t('admissions.documentsSub')}</p>

        <div className="ad-table-wrap">
          <table className="ad-table">
            <thead>
              <tr>
                <th>{t('admissions.tableDoc')}</th>
                <th>{t('admissions.tableCopies')}</th>
                <th>{t('admissions.tableStatus')}</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, i) => (
                <tr key={i}>
                  <td>{doc.item}</td>
                  <td>{doc.copies}</td>
                  <td className={doc.required ? 'ad-required' : 'ad-optional'}>
                    {doc.required ? t('admissions.required') : t('admissions.optional')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p
          className="ad-notice"
          dangerouslySetInnerHTML={{ __html: t('admissions.documentsNotice') }}
        />
      </section>

      {/* ── Fees ── */}
      <section className="ad-section">
        <h2 className="ad-heading">{t('admissions.feesTitle')}</h2>
        <p className="ad-sub">{t('admissions.feesSub')}</p>
        <div className="ad-grid ad-grid--2">
          <div className="ad-fee">
            <span className="ad-fee-label">{t('admissions.registrationFeeLabel')}</span>
            <span className="ad-fee-amount">
              {REGISTRATION_FEE} <small>{CURRENCY}</small>
            </span>
            <p>{t('admissions.registrationFeeDesc')}</p>
          </div>
          <div className="ad-fee">
            <span className="ad-fee-label">{t('admissions.tuitionFeeLabel')}</span>
            <span className="ad-fee-amount">
              {TUITION_FEE} <small>{CURRENCY}</small>
            </span>
            <p>{t('admissions.tuitionFeeDesc')}</p>
          </div>
        </div>
      </section>

      {/* ── Steps ── */}
      <section className="ad-section" id="apply-steps">
        <h2 className="ad-heading">{t('admissions.stepsTitle')}</h2>
        <p className="ad-sub">{t('admissions.stepsSub')}</p>
        <ol className="ad-steps">
          {steps.map((step, i) => (
            <li key={i}>
              <span className="ad-step-number">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Accreditation ── */}
      <section className="ad-section">
        <h2 className="ad-heading">{t('admissions.accredTitle')}</h2>
        <p className="ad-sub">{t('admissions.accredSub')}</p>
        <div className="ad-grid ad-grid--3">
          {accredCards.map((card, i) => (
            <div key={i} className="ad-item">
              <h3>{card.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: card.desc }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="ad-section">
        <h2 className="ad-heading">{t('admissions.testimonialsTitle')}</h2>
        <div className="ad-grid ad-grid--3">
          {testimonials.map((item, i) => (
            <figure key={i} className="ad-quote">
              <blockquote>{item.text}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                {item.program && <span>{item.program}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="ad-section">
        <h2 className="ad-heading">{t('admissions.faqTitle')}</h2>
        <div className="ad-faq">
          {faqs.map((faq, i) => (
            <div key={i} className="ad-faq-item">
              <button
                type="button"
                className="ad-faq-question"
                aria-expanded={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span className="ad-faq-mark" aria-hidden="true">
                  {openFaq === i ? '−' : '+'}
                </span>
              </button>
              {openFaq === i && <p className="ad-faq-answer">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ── Find us ── */}
      <section className="ad-section">
        <h2 className="ad-heading">{t('admissions.findUsTitle')}</h2>
        <p className="ad-sub">{t('admissions.findUsSub')}</p>

        <div className="ad-contact">
          <div className="ad-contact-info">
            <dl>
              <div>
                <dt>{t('admissions.contact.addressLabel')}</dt>
                <dd>{t('admissions.contact.address')}</dd>
              </div>
              <div>
                <dt>{t('admissions.contact.hoursLabel')}</dt>
                <dd>{t('admissions.contact.hours')}</dd>
              </div>
              <div>
                <dt>{t('admissions.contact.phoneLabel')}</dt>
                <dd>{t('admissions.contact.phone')}</dd>
              </div>
            </dl>

            <div className="ad-buttons">
              <a href={PHONE_LINK} className="ad-btn ad-btn--solid">
                {t('admissions.contact.callBtn')}
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="ad-btn ad-btn--outline"
              >
                {t('admissions.contact.whatsappBtn')}
              </a>
            </div>
          </div>

          <div className="ad-map">
            <iframe
              title="Campus Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.6558!2d11.4994884!3d3.8480236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf3099886c07%3A0xd395d573f13a3108!2sNEW+WORLD+TECHNOLOGY!5e0!3m2!1sen!2scm!4v1741200000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Closing message (light background so it never blends into the footer) ── */}
      <div className="ad-closing">
        <div className="ad-closing-inner">
          <h2>{t('admissions.ctaTitle')}</h2>
          <p>{t('admissions.ctaText')}</p>
        </div>
      </div>
    </div>
  )
}

export default Admission