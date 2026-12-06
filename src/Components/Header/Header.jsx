import React, { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './Header.css'
import { useNavigate } from 'react-router-dom'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
]

const Header = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef(null)

  const currentLang =
    LANGUAGES.find((l) => (i18n.language || 'en').startsWith(l.code)) || LANGUAGES[0]

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
    setLangOpen(false)
  }

  // Close the dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false)
      }
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') setLangOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <div className="header">
      <div className="header-left" onClick={() => navigate('/')}>
        <div className="image-and-abbrev">
          <img src="/logo.png" alt="" />
        </div>

        <hr className="header-divider" />

        <h1>{t('header.schoolName')}</h1>
      </div>

      <div className="middle-header"></div>

      <div className="right-header">
        {/* Language dropdown */}
        <div className="lang-dropdown" ref={langRef}>
          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLangOpen((o) => !o)}
            aria-haspopup="listbox"
            aria-expanded={langOpen}
          >
            <svg
              className="lang-globe"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>{currentLang.label}</span>
            <svg
              className={`lang-chevron ${langOpen ? 'open' : ''}`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {langOpen && (
            <ul className="lang-menu" role="listbox">
              {LANGUAGES.map((l) => (
                <li key={l.code} role="option" aria-selected={l.code === currentLang.code}>
                  <button
                    type="button"
                    className={`lang-option ${l.code === currentLang.code ? 'active' : ''}`}
                    onClick={() => changeLanguage(l.code)}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* View programs button */}
        <button
          type="button"
          className="btn btn-primary btn-programs"
          onClick={() => navigate('/programs')}
        >
          <span>{t('header.viewPrograms')}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Header