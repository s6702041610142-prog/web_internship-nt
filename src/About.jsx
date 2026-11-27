import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './About.module.css'

const internshipFields = [
  {
    label: { en: 'Role', th: 'ตำแหน่ง' },
    value: { en: 'Research Assistant', th: 'ผู้ช่วยวิจัย' },
  },
  {
    label: { en: 'Period', th: 'ช่วงเวลา' },
    value: { en: '20 Apr – 16 Jun 2026', th: '20 เม.ย. – 16 มิ.ย. 2026' },
    mono: true,
  },
  {
    label: { en: 'Supervisor', th: 'ผู้ดูแล' },
    value: {
      en: 'Dr.–Ing. Somrak Petchartee, Senior Director',
      th: 'Dr.–Ing. Somrak Petchartee ผู้อำนวยการอาวุโส',
    },
  },
]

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
            {lang === 'th'
              ? 'ช่องทางติดต่อ คำรับรอง และการศึกษา'
              : 'Contact, endorsement, and education'}
          </span>
        </h2>
      </div>

      <div className={styles.stack}>
        {/* 1. Contact Card */}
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

        {/* 2. Internship Card */}
        <div className={styles.dossier}>
          <div className={styles.dossierHeader}>
            <div className={styles.orgIdentity}>
              <div className={styles.logoBadge}>
                <img
                  src="/nt.svg"
                  width="512"
                  height="331"
                  alt="National Telecom PCL"
                  className={styles.ntLogo}
                />
              </div>
              <div>
                <div className={styles.orgName}>
                  {lang === 'th'
                    ? 'บมจ. โทรคมนาคมแห่งชาติ'
                    : 'National Telecom PCL'}
                </div>
                <div className={styles.orgSub}>
                  {lang === 'th'
                    ? 'ศูนย์นวัตกรรม สำนักงานใหญ่'
                    : 'Innovation Center, headquarters'}
                </div>
              </div>
            </div>
          </div>

          <dl className={styles.grid3}>
            {internshipFields.map((field) => (
              <div key={field.label.en} className={styles.field}>
                <dt className={styles.label}>{field.label[lang]}</dt>
                <dd className={`${styles.value} ${field.mono ? styles.monoValue : ''}`}>
                  {field.value[lang]}
                </dd>
              </div>
            ))}
          </dl>

          <div className={styles.endorsement}>
            <div className={styles.endorsementLabel}>
              {lang === 'th'
                ? 'คำรับรองจากผู้ดูแล'
                : "Supervisor's recommendation"}
            </div>
            <blockquote className={styles.quote}>
              “I was very impressed with Teerapol during his internship. He was punctual, engaged
              in his tasks and an excellent problem solver. His eagerness to succeed and his
              attention to detail were very welcome in my fast-paced environment.”
            </blockquote>
          </div>
        </div>

        {/* 3. Education Card */}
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
      </div>
    </section>
  )
}
