import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Hero.module.css'

const glanceRows = [
  {
    key: 'education',
    label: { en: 'Education', th: 'การศึกษา' },
    value: {
      en: 'B.Ed. Computer Technology, KMUTNB',
      th: 'ค.อ.บ. เทคโนโลยีคอมพิวเตอร์ มจพ.',
    },
  },
  {
    key: 'gpax',
    label: { en: 'GPAX', th: 'เกรดเฉลี่ย' },
    value: '2.93 / 4.00',
    mono: true,
  },
  {
    key: 'latest-role',
    label: { en: 'Latest role', th: 'งานล่าสุด' },
    value: {
      en: 'Research Assistant, National Telecom (Apr – Jun 2026)',
      th: 'ผู้ช่วยวิจัย บมจ. โทรคมนาคมแห่งชาติ (เม.ย. – มิ.ย. 2026)',
    },
  },
  {
    key: 'focus',
    label: { en: 'Focus', th: 'ความสนใจหลัก' },
    value: {
      en: 'Local LLMs & RAG, Networking, Cybersecurity',
      th: 'Local LLM และ RAG, ระบบเครือข่าย, ไซเบอร์ซีกูริตี้',
    },
  },
  {
    key: 'location',
    label: { en: 'Location', th: 'ที่อยู่' },
    value: { en: 'Nonthaburi, Thailand', th: 'นนทบุรี' },
  },
  {
    key: 'languages',
    label: { en: 'Languages', th: 'ภาษา' },
    value: {
      en: 'Thai (native), English (basic)',
      th: 'ไทย (เจ้าของภาษา), อังกฤษ (พื้นฐาน)',
    },
  },
]

export default function Hero() {
  const { lang } = useApp()

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const copyRef = useReveal()
  const visualRef = useReveal()

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.container}>
        <div ref={copyRef} className={`${styles.copyCol} reveal ${styles.revealCopy}`}>
          <img
            src="/images/profile.jpg"
            width="516"
            height="682"
            alt={lang === 'th' ? 'ธีรพล เอี่ยมสะอาด' : 'Teerapol Aeamsa-ard'}
            className={styles.avatar}
          />

          <h1 className={styles.headline}>
            <span key={lang} className={styles.rollText}>
              {lang === 'th' ? 'ธีรพล เอี่ยมสะอาด' : 'Teerapol Aeamsa-ard'}
            </span>
          </h1>

          <p className={styles.roleLine}>
            <span key={lang} className={styles.rollText}>
              {lang === 'th'
                ? 'AI ระบบเครือข่าย และความมั่นคงปลอดภัยไซเบอร์ · นักศึกษาเทคโนโลยีคอมพิวเตอร์ มจพ.'
                : 'AI, networking & cybersecurity · Computer Technology student, KMUTNB'}
            </span>
          </p>

          <p className={styles.subhead}>
            <span key={lang} className={styles.rollText}>
              {lang === 'th'
                ? 'สนใจและลงมือทำทั้งระบบ Local LLM และ RAG โครงสร้างพื้นฐานเครือข่าย LAN/เราเตอร์ การจำลองเซิร์ฟเวอร์ และการทดสอบความปลอดภัยของเครือข่ายบน Linux'
                : 'Hands-on across local LLMs and RAG pipelines, LAN and router infrastructure, server virtualization, and network security testing on Linux.'}
            </span>
          </p>

          <div className={styles.actions}>
            <a
              href="/Teerapol_Aeamsa-ard_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              {lang === 'th' ? 'ดาวน์โหลดเรซูเม่' : 'Download resume'}
            </a>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className={styles.btnSecondary}
            >
              {lang === 'th' ? 'ติดต่อผม' : 'Contact me'}
            </button>
          </div>
        </div>

        <div ref={visualRef} className={`${styles.visualCol} reveal ${styles.revealVisual}`}>
          <div className={styles.glanceCard}>
            <h2 className={styles.glanceTitle}>
              {lang === 'th' ? 'ข้อมูลโดยสรุป' : 'At a glance'}
            </h2>
            <dl className={styles.glanceList}>
              {glanceRows.map((row) => {
                const valueText = typeof row.value === 'string' ? row.value : row.value[lang]
                return (
                  <div key={row.key} className={styles.glanceRow}>
                    <dt className={styles.glanceTerm}>{row.label[lang]}</dt>
                    <dd
                      className={`${styles.glanceDesc}${row.mono ? ` ${styles.glanceMono}` : ''}`}
                    >
                      {valueText}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
