import { AppProvider, useApp } from './AppContext'
import Navbar from './Navbar'
import Hero from './Hero'
import Timeline from './Timeline'
import Research from './Research'
import Skills from './Skills'
import Education from './Education'
import About from './About'
import styles from './App.module.css'

function PageContent() {
  const { lang } = useApp()

  return (
    <div className={styles.page}>
      <Navbar />
      <main>
        <Hero />
        <Timeline />
        <hr className={styles.divider} />
        <Research />
        <hr className={styles.divider} />
        <Skills />
        <hr className={styles.divider} />
        <Education />
        <hr className={styles.divider} />
        <About />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLeft}>
            <span className={styles.footerPrimary}>
              {lang === 'th' ? 'ธีรพล เอี่ยมสะอาด (Teerapol Aeamsa-ard)' : 'Teerapol Aeamsa-ard'}
            </span>
            <a href="mailto:teerapol.aea@gmail.com" className={styles.footerEmail}>
              teerapol.aea@gmail.com
            </a>
          </div>
          <span className={styles.footerMeta}>
            {lang === 'th'
              ? 'ค.อ.บ. เทคโนโลยีคอมพิวเตอร์ (CED) มจพ. · AI ระบบเครือข่าย และไซเบอร์ซีกูริตี้'
              : 'B.Ed. Computer Technology (CED), KMUTNB · AI, Networking & Cybersecurity'}
          </span>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <PageContent />
    </AppProvider>
  )
}
