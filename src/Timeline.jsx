import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Timeline.module.css'

const workHistory = [
  {
    logo: '/nt.svg',
    period: { en: 'Apr 2026 – Jun 2026', th: 'เม.ย. 2026 – มิ.ย. 2026' },
    role: { en: 'Research Assistant', th: 'ผู้ช่วยวิจัย' },
    org: {
      en: 'National Telecom PCL — Innovation Center (Headquarters)',
      th: 'ศูนย์นวัตกรรม บมจ. โทรคมนาคมแห่งชาติ',
    },
    bullets: {
      en: [
        'Set up GPU servers and benchmarked Llama 4 Scout, Gemma 3:27B, and Qwen 3.5 with Ollama.',
        'Ran quantum and polymer simulations and presented results to Innovation Center leadership.',
      ],
      th: [
        'ติดตั้งเซิร์ฟเวอร์ GPU และทดสอบ Llama 4 Scout, Gemma 3:27B, Qwen 3.5 ด้วย Ollama',
        'จำลองวงจรควอนตัมและพอลิเมอร์ และนำเสนอผลต่อผู้บริหารศูนย์นวัตกรรม',
      ],
    },
  },
  {
    period: { en: 'Sep 2025 – Nov 2025', th: 'ก.ย. 2025 – พ.ย. 2025' },
    role: {
      en: 'IT Support & Network Technician',
      th: 'ไอทีซัพพอร์ตและช่างเครือข่าย',
    },
    org: {
      en: 'Desktop and LAN support',
      th: 'งานดูแลคอมพิวเตอร์และเครือข่าย LAN',
    },
    bullets: {
      en: [
        'Fixed hardware, software, and network problems on desktops, laptops, and peripherals.',
        'Installed and maintained LAN cabling and network equipment.',
      ],
      th: [
        'แก้ปัญหาฮาร์ดแวร์ ซอฟต์แวร์ และเครือข่ายของคอมพิวเตอร์และอุปกรณ์ต่อพ่วง',
        'ติดตั้งและดูแลสาย LAN และอุปกรณ์เครือข่าย',
      ],
    },
  },
]

const weeks = [
  {
    week: { en: 'Weeks 1–2', th: 'สัปดาห์ที่ 1–2' },
    title: {
      en: 'Infrastructure onboarding & GPU server setup',
      th: 'ปฐมนิเทศระบบโครงสร้างพื้นฐานและตั้งค่าเซิร์ฟเวอร์ GPU',
    },
  },
  {
    week: { en: 'Weeks 3–4', th: 'สัปดาห์ที่ 3–4' },
    title: {
      en: 'Local LLM benchmarking & enterprise evaluation',
      th: 'การวัดประสิทธิภาพ Local LLM และประเมินการใช้งานในองค์กร',
    },
  },
  {
    week: { en: 'Weeks 5–6', th: 'สัปดาห์ที่ 5–6' },
    title: {
      en: 'Quantum computing simulation server',
      th: 'การตั้งค่าเซิร์ฟเวอร์จำลองควอนตัมและการออกแบบวงจร',
    },
  },
  {
    week: { en: 'Weeks 7–8', th: 'สัปดาห์ที่ 7–8' },
    title: {
      en: 'Polymer molecular simulation & final presentation',
      th: 'การจำลองโครงสร้างพอลิเมอร์และการนำเสนอผลงานวิจัยฉบับสมบูรณ์',
    },
  },
]

export default function Timeline() {
  const { lang } = useApp()
  const headerRef = useReveal()

  return (
    <section id="timeline" className={styles.section}>
      <div ref={headerRef} className={`${styles.header} reveal`}>
        <div className={styles.sectionMeta}>
          <span key={lang} className={styles.metaRoll}>{lang === 'th' ? '$ 02 / ประสบการณ์' : '$ 02 / Experience'}</span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th' ? 'ประสบการณ์ทำงาน' : 'Work experience'}
          </span>
        </h2>
      </div>

      <div className={styles.workGrid}>
        {workHistory.map((job) => (
          <article key={job.role.en} className={styles.workCard}>
            <div className={styles.workTop}>
              <div className={styles.workIdentity}>
                {job.logo && (
                  <div className={styles.workLogoBadge}>
                    <img src={job.logo} alt="NT" className={styles.workLogo} />
                  </div>
                )}
                <div>
                  <h3 className={styles.workRole}>{job.role[lang]}</h3>
                  <div className={styles.workOrg}>{job.org[lang]}</div>
                </div>
              </div>
              <span className={styles.workPeriod}>{job.period[lang]}</span>
            </div>
            <ul className={styles.bulletList}>
              {job.bullets[lang].map((b) => (
                <li key={b} className={styles.bulletItem}>
                  {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className={styles.subHeader}>
        <h3 className={styles.subTitle}>
          {lang === 'th' ? 'การฝึกงานรายสัปดาห์' : 'Internship by week'}
        </h3>
      </div>

      <ol className={styles.weekList}>
        {weeks.map((item) => (
          <li key={item.week.en} className={styles.weekRow}>
            <span className={styles.weekLabel}>{item.week[lang]}</span>
            <span className={styles.weekTitle}>{item.title[lang]}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
