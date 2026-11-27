import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Education.module.css'

const academicFields = [
  {
    label: { en: 'Degree', th: 'ปริญญา' },
    value: {
      en: 'B.Ed. Computer Technology (CED)',
      th: 'ค.อ.บ. เทคโนโลยีคอมพิวเตอร์ (CED)',
    },
  },
  {
    label: { en: 'Enrolled', th: 'เข้าศึกษา' },
    value: { en: 'Jul 2024 – present', th: 'ก.ค. 2024 – ปัจจุบัน' },
    mono: true,
  },
  {
    label: { en: 'Curriculum', th: 'หลักสูตร' },
    value: { en: '64024024 · CED-DE-RA', th: '64024024 · CED-DE-RA' },
    mono: true,
  },
]

const honours = [
  {
    title: {
      en: 'Germany engineering study visit',
      th: 'ศึกษาดูงานด้านวิศวกรรมที่เยอรมนี',
    },
    role: {
      en: 'International program',
      th: 'โครงการต่างประเทศ',
    },
  },
  {
    title: {
      en: 'National robotics competition',
      th: 'การแข่งขันหุ่นยนต์ระดับชาติ',
    },
    role: {
      en: 'Competitor',
      th: 'ผู้เข้าแข่งขัน',
    },
  },
]

export default function Education() {
  const { lang } = useApp()
  const headerRef = useReveal()

  return (
    <section id="education" className={styles.section}>
      <div ref={headerRef} className={`${styles.header} reveal`}>
        <div className={styles.sectionMeta}>
          <span key={lang} className={styles.metaRoll}>
            {lang === 'th' ? '$ 04 / การศึกษา' : '$ 04 / Education'}
          </span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th' ? 'การศึกษาและเกียรติประวัติ' : 'Education and honours'}
          </span>
        </h2>
      </div>

      <div className={styles.stack}>
        <div className={styles.dossier}>
          <div className={styles.dossierHeader}>
            <div className={styles.orgIdentity}>
              <div className={styles.kmutnbBadge}>
                <img
                  src="/images/kmutnb.png"
                  width="250"
                  height="246"
                  alt="KMUTNB Emblem"
                  className={styles.kmutnbLogo}
                />
              </div>
              <div>
                <div className={styles.orgName}>
                  {lang === 'th'
                    ? 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ'
                    : "King Mongkut's University of Technology North Bangkok"}
                </div>
                <div className={styles.orgSub}>
                  {lang === 'th'
                    ? 'คณะครุศาสตร์อุตสาหกรรม ภาควิชาคอมพิวเตอร์ศึกษา'
                    : 'Faculty of Technical Education, Computer Education'}
                </div>
              </div>
            </div>

            <span className={styles.gpaxBadge}>GPAX 2.93</span>
          </div>

          <dl className={styles.grid3}>
            {academicFields.map((field) => (
              <div key={field.label.en} className={styles.field}>
                <dt className={styles.label}>{field.label[lang]}</dt>
                <dd className={`${styles.value} ${field.mono ? styles.monoValue : ''}`}>
                  {field.value[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.dossier}>
          <h3 className={styles.honoursTitle}>
            {lang === 'th' ? 'เกียรติประวัติและกิจกรรม' : 'Honours and activities'}
          </h3>
          <ul className={styles.honoursList}>
            {honours.map((item) => (
              <li key={item.title.en} className={styles.honoursRow}>
                <span className={styles.honoursName}>{item.title[lang]}</span>
                <span className={styles.honoursRole}>{item.role[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
