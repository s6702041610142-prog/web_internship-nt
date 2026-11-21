import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Research.module.css'

const disciplines = [
  {
    id: '01',
    featured: true,
    title: {
      en: 'On-premises LLM deployment & benchmarking',
      th: 'การติดตั้งและทดสอบประสิทธิภาพโมเดลภาษา (Local LLM) บนเซิร์ฟเวอร์องค์กร',
    },
    period: { en: 'Weeks 3–4 · NT GPU cluster', th: 'สัปดาห์ที่ 3–4 · คลัสเตอร์ GPU ของ NT' },
    desc: {
      en: 'Deployed three open-weight models on NT GPU servers with Ollama and compared speed, memory use, and answer quality.',
      th: 'ติดตั้งโมเดล open-weight 3 ตัวบนเซิร์ฟเวอร์ GPU ของ NT ด้วย Ollama และเปรียบเทียบความเร็ว การใช้หน่วยความจำ และคุณภาพคำตอบ',
    },
    tags: ['Ollama', 'On-prem GPU'],
    icon: (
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
        <rect x="2" y="3" width="20" height="7" rx="2" />
        <rect x="2" y="14" width="20" height="7" rx="2" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
      </svg>
    ),
  },
  {
    id: '02',
    featured: false,
    title: {
      en: 'Quantum circuit simulation',
      th: 'การจำลองวงจรควอนตัมคอมพิวติ้ง (Quantum Circuit Simulation)',
    },
    period: { en: 'Weeks 5–6 · Simulation server', th: 'สัปดาห์ที่ 5–6 · เซิร์ฟเวอร์จำลองควอนตัม' },
    desc: {
      en: 'Set up a simulation server and studied superposition, entanglement, and where circuit size hits classical limits.',
      th: 'ตั้งค่าเซิร์ฟเวอร์จำลอง ศึกษาสถานะซ้อนทับ ความพัวพัน และขีดจำกัดเมื่อวงจรใหญ่ขึ้น',
    },
    tags: ['Qubits', 'Entanglement', 'Simulation'],
    icon: (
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
        <circle cx="12" cy="12" r="3" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
      </svg>
    ),
  },
  {
    id: '03',
    featured: false,
    title: {
      en: 'Polymer molecular simulation',
      th: 'การจำลองพลวัตโมเลกุลพอลิเมอร์ (Polymer Molecular Simulation)',
    },
    period: { en: 'Weeks 7–8 · Materials lab', th: 'สัปดาห์ที่ 7–8 · ห้องปฏิบัติการวัสดุศาสตร์' },
    desc: {
      en: 'Used a local LLM to prepare simulation parameters for polymer property research.',
      th: 'ใช้ Local LLM ช่วยเตรียมพารามิเตอร์การจำลองสำหรับงานวิจัยคุณสมบัติพอลิเมอร์',
    },
    tags: ['Molecular dynamics', 'AI-assisted'],
    icon: (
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
        <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
        <path d="M8.5 2h7" />
        <path d="M7 16h10" />
      </svg>
    ),
  },
]

const projects = [
  {
    title: {
      en: 'IoT Earthquake Alert System',
      th: 'ระบบแจ้งเตือนแผ่นดินไหว IoT',
    },
    meta: 'ESP32 · Embedded Web Server',
    desc: {
      en: 'An ESP32 with a vibration sensor that shows live readings and alerts on a built-in web page.',
      th: 'ESP32 ต่อเซนเซอร์วัดแรงสั่น แสดงค่าและแจ้งเตือนผ่านหน้าเว็บในตัว',
    },
    icon: (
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
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: {
      en: 'National Robotics Competition',
      th: 'แข่งขันหุ่นยนต์ระดับชาติ',
    },
    meta: 'National Representative · Arduino',
    desc: {
      en: 'Programmed robot motion and sensors in C/C++ on Arduino for a national competition.',
      th: 'เขียนโปรแกรมควบคุมการเคลื่อนที่และเซนเซอร์ของหุ่นยนต์ด้วย C/C++ บน Arduino ในการแข่งขันระดับชาติ',
    },
    icon: (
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
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <line x1="8" y1="16" x2="8" y2="16.01" />
        <line x1="16" y1="16" x2="16" y2="16.01" />
      </svg>
    ),
  },
  {
    title: {
      en: 'Germany Engineering Study Visit',
      th: 'ศึกษาดูงานที่เยอรมนี',
    },
    meta: 'International Study Program',
    desc: {
      en: 'Visited engineering sites and research facilities in Germany on an international study program.',
      th: 'ศึกษาดูงานด้านวิศวกรรมและสถาบันวิจัยในประเทศเยอรมนี',
    },
    icon: (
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
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
]

function InferencePipelineDiagram({ lang }) {
  return (
    <div className={styles.diagramWrap}>
      <div className={styles.diagramHeader}>
        <span className={styles.diagramLabel}>
          {lang === 'th' ? 'เส้นทางคำขอ' : 'Request flow'}
        </span>
        <span className={styles.diagramMode}>
          {lang === 'th' ? 'ภายในองค์กร' : 'On-premises'}
        </span>
      </div>
      <svg
        viewBox="0 0 760 148"
        className={styles.diagramSvg}
        role="img"
        aria-label="Request flow diagram showing internal request routed through Ollama GPU server to Llama 4 Scout, Gemma 3 27B, and Qwen 3.5"
      >
        <path d="M 164 74 L 276 74" className={styles.diagramLine} />
        <path d="M 444 74 C 488 74, 488 30, 536 30" className={styles.diagramLine} />
        <path d="M 444 74 L 536 74" className={styles.diagramLine} />
        <path d="M 444 74 C 488 74, 488 118, 536 118" className={styles.diagramLine} />

        <path d="M 164 74 L 276 74" className={styles.diagramPulse} />
        <path d="M 444 74 C 488 74, 488 30, 536 30" className={styles.diagramPulse} />
        <path d="M 444 74 L 536 74" className={styles.diagramPulse} />
        <path d="M 444 74 C 488 74, 488 118, 536 118" className={styles.diagramPulse} />

        <rect x="16" y="48" width="148" height="52" rx="8" className={styles.nodeBox} />
        <text x="32" y="70" className={styles.nodeTitle}>Internal client</text>
        <text x="32" y="88" className={styles.nodeSub}>Prompt / Document</text>

        <rect x="276" y="42" width="168" height="64" rx="8" className={styles.nodeBoxHub} />
        <text x="294" y="68" className={styles.nodeTitle}>Ollama GPU Server</text>
        <text x="294" y="88" className={styles.nodeSubAccent}>NT Innovation Center</text>

        <rect x="536" y="12" width="208" height="36" rx="6" className={styles.nodeBox} />
        <text x="552" y="34" className={styles.nodeMono}>Llama 4 Scout · Reasoning</text>

        <rect x="536" y="56" width="208" height="36" rx="6" className={styles.nodeBox} />
        <text x="552" y="78" className={styles.nodeMono}>Gemma 3:27B · Thai/EN</text>

        <rect x="536" y="100" width="208" height="36" rx="6" className={styles.nodeBox} />
        <text x="552" y="122" className={styles.nodeMono}>Qwen 3.5 · Code / Tools</text>
      </svg>
    </div>
  )
}

export default function Research() {
  const { lang } = useApp()
  const headerRef = useReveal()
  const gridRef = useReveal()

  return (
    <section id="research" className={styles.section}>
      <div ref={headerRef} className={`${styles.header} reveal`}>
        <div className={styles.sectionMeta}>
          <span key={lang} className={styles.metaRoll}>{lang === 'th' ? '$ 01 / งานวิจัย' : '$ 01 / Research'}</span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th'
              ? 'งานวิจัยที่ศูนย์นวัตกรรม NT'
              : 'Research at NT Innovation Center'}
          </span>
        </h2>
        <p className={styles.desc}>
          {lang === 'th'
            ? 'งานวิจัย 3 ด้านตลอด 8 สัปดาห์ บนฮาร์ดแวร์ภายในองค์กรทั้งหมด'
            : 'Three tracks over eight weeks, all on on-premises hardware.'}
        </p>
      </div>

      <div ref={gridRef} className={`${styles.grid} reveal`}>
        {disciplines.map((item) => (
          <article
            key={item.id}
            className={`${styles.card} ${item.featured ? styles.cardFeatured : ''}`}
          >
            <div className={styles.cardTop}>
              <div className={styles.iconBox}>{item.icon}</div>
              <span className={styles.period}>{item.period[lang]}</span>
            </div>

            <h3 className={styles.cardTitle}>{item.title[lang]}</h3>
            <p className={styles.cardDesc}>{item.desc[lang]}</p>

            {item.featured && <InferencePipelineDiagram lang={lang} />}

            <div className={styles.tagRow}>
              {item.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className={styles.subHeader}>
        <h3 className={styles.subTitle}>
          {lang === 'th' ? 'โปรเจกต์อื่น ๆ' : 'Other projects'}
        </h3>
      </div>

      <div className={styles.projectGrid}>
        {projects.map((proj) => (
          <article key={proj.meta} className={`${styles.card} ${styles.projectCard}`}>
            <div className={styles.cardTop}>
              <div className={styles.iconBox}>{proj.icon}</div>
              <span className={styles.period}>{proj.meta}</span>
            </div>

            <h4 className={styles.projectTitle}>{proj.title[lang]}</h4>
            <p className={styles.cardDesc}>{proj.desc[lang]}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
