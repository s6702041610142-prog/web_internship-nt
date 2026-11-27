import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './About.module.css'

export default function About() {
  const { lang } = useApp()
  const headerRef = useReveal()

  return (
    <section id="about" className={styles.section}>
      <div ref={headerRef} className={`${styles.header} reveal`}>
        <div className={styles.sectionMeta}>
          <span key={lang} className={styles.metaRoll}>{lang === 'th' ? '$ 05 / ติดต่อ' : '$ 05 / Contact'}</span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th' ? 'ติดต่อผม' : 'Get in touch'}
          </span>
        </h2>
      </div>

      <div className={styles.dossier}>
        <div className={styles.dossierHeader}>
          <div className={styles.orgIdentity}>
            <img
              src="/images/profile.jpg"
              width="516"
              height="682"
              alt="Teerapol Aeamsa-ard"
              className={styles.contactAvatar}
            />
            <div>
              <div className={styles.orgName}>
                {lang === 'th' ? 'ธีรพล เอี่ยมสะอาด' : 'Teerapol Aeamsa-ard'}
              </div>
              <div className={styles.orgSub}>
                {lang === 'th' ? 'ข้อมูลติดต่อ' : 'Contact details'}
              </div>
            </div>
          </div>

          <a
            href="/Teerapol_Aeamsa-ard_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeBtn}
          >
            {lang === 'th' ? 'ดาวน์โหลดเรซูเม่' : 'Download resume'}
          </a>
        </div>

        <dl className={styles.grid}>
          <div className={styles.field}>
            <dt className={styles.label}>
              {lang === 'th' ? 'อีเมล' : 'Email'}
            </dt>
            <dd className={`${styles.value} ${styles.monoValue}`}>
              <a href="mailto:teerapol.aea@gmail.com" className={styles.contactLink}>
                teerapol.aea@gmail.com
              </a>
            </dd>
          </div>
          <div className={styles.field}>
            <dt className={styles.label}>
              {lang === 'th' ? 'โทรศัพท์' : 'Phone'}
            </dt>
            <dd className={`${styles.value} ${styles.monoValue}`}>
              <a href="tel:0973300778" className={styles.contactLink}>
                097-330-0778
              </a>
            </dd>
          </div>
          <div className={styles.field}>
            <dt className={styles.label}>
              {lang === 'th' ? 'ที่อยู่' : 'Location'}
            </dt>
            <dd className={styles.value}>
              {lang === 'th'
                ? 'อ.เมืองนนทบุรี จ.นนทบุรี'
                : 'Mueang Nonthaburi, Nonthaburi'}
            </dd>
          </div>
          <div className={styles.field}>
            <dt className={styles.label}>
              {lang === 'th' ? 'ภาษา' : 'Languages'}
            </dt>
            <dd className={styles.value}>
              {lang === 'th'
                ? 'ไทย (เจ้าของภาษา), อังกฤษ (พื้นฐาน)'
                : 'Thai (native), English (basic)'}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
