import { useState, useEffect } from 'react'
import { useApp } from './AppContext'
import styles from './Navbar.module.css'

const navItems = [
  { id: 'timeline', en: 'Experience', th: 'ประสบการณ์' },
  { id: 'research', en: 'Projects', th: 'โปรเจกต์' },
  { id: 'skills', en: 'Skills', th: 'ทักษะ' },
  { id: 'education', en: 'Education', th: 'การศึกษา' },
  { id: 'about', en: 'Contact', th: 'ติดต่อ' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [collapsed, setCollapsed] = useState(false)
  const { lang, toggleLang, theme, toggleTheme } = useApp()

  // One combined scroll effect: highlight the section in view AND collapse the
  // bar when scrolling down (then re-expand when scrolling up), the same
  // "magic" as the framer-motion animated nav, done natively.
  useEffect(() => {
    const ids = navItems.map((i) => i.id)
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      // Collapse when scrolling down past a small threshold; expand on up.
      setCollapsed((coll) => {
        const scrollingDown = y > lastY && y > 120
        const reExpand = !scrollingDown && (lastY - y > 80)
        return scrollingDown ? true : reExpand ? false : coll
      })
      lastY = y

      const offset = 120
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu when the Escape key is pressed.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const scrollTo = (id) => {
    setMenuOpen(false)
    setCollapsed(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`${styles.header}${collapsed ? ` ${styles.headerCollapsed}` : ''}`}
    >
      <nav className={styles.nav} aria-label="Main navigation">
        <a
          href="#top"
          className={styles.brand}
          onClick={(e) => {
            e.preventDefault()
            setMenuOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className={styles.brandMark} aria-hidden="true">
            TA
          </span>
          <span className={styles.brandName}>
            <span key={lang} className={styles.rollText}>
              {lang === 'th' ? 'ธีรพล เอี่ยมสะอาด' : 'Teerapol Aeamsa-ard'}
            </span>
          </span>
        </a>

        <ul className={styles.links}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`${styles.link} ${activeId === item.id ? styles.linkActive : ''}`}
                aria-current={activeId === item.id ? 'true' : undefined}
              >
                <span key={lang} className={styles.rollText}>
                  {lang === 'th' ? item.th : item.en}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={toggleLang}
            className={styles.toggleBtn}
            aria-label={lang === 'en' ? 'Switch to Thai language' : 'Switch to English language'}
            title={lang === 'en' ? 'เปลี่ยนเป็นภาษาไทย' : 'Switch to English'}
          >
            <span className={lang === 'en' ? styles.langActive : styles.langMuted}>EN</span>
            <span className={styles.langDivider}>/</span>
            <span className={lang === 'th' ? styles.langActive : styles.langMuted}>TH</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className={styles.iconBtn}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={
              theme === 'dark'
                ? lang === 'th'
                  ? 'โหมดสว่าง'
                  : 'Light mode'
                : lang === 'th'
                  ? 'โหมดมืด'
                  : 'Dark mode'
            }
          >
            {theme === 'dark' ? (
              <svg
                key={theme}
                className={styles.themeIcon}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg
                key={theme}
                className={styles.themeIcon}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a
            href="/Teerapol_Aeamsa-ard_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            {lang === 'th' ? 'เรซูเม่' : 'Resume'}
          </a>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <ul className={styles.mobileLinks}>
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={styles.mobileLink}
                >
                  <span key={lang} className={styles.rollText}>
                    {lang === 'th' ? item.th : item.en}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
