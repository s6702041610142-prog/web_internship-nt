import { AppProvider, useApp } from './AppContext'
import Navbar from './Navbar'
import Hero from './Hero'
import Research from './Research'
import Timeline from './Timeline'
import Skills from './Skills'
import Gallery from './Gallery'
import About from './About'
import styles from './App.module.css'

function PageContent() {
  const { lang } = useApp()

  return (
    <div className={styles.page}>
      <Navbar />
      <main>
        <Hero />
        <Research />
        <hr className={styles.divider} />
        <Timeline />
        <hr className={styles.divider} />
        <Skills />
        <hr className={styles.divider} />
        <Gallery />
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
              ? 'มจพ. กรุงเทพฯ (KMUTNB) — ศูนย์นวัตกรรม บมจ. โทรคมนาคมแห่งชาติ (2026)'
              : "King Mongkut's University of Technology North Bangkok (KMUTNB) — National Telecom PCL Innovation Center (2026)"}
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
