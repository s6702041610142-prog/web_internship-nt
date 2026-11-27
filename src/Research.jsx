import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Research.module.css'

const projects = [
  {
    id: '01',
    featured: true,
    context: {
      en: 'At National Telecom · 2026',
      th: 'ที่ บมจ. โทรคมนาคมแห่งชาติ · 2026',
    },
    title: {
      en: 'Local LLM serving on GPU servers',
      th: 'ให้บริการ Local LLM บนเซิร์ฟเวอร์ GPU',
    },
    desc: {
      en: 'Deployed three open-weight models with Ollama on on-premises GPUs and compared speed, memory use, and answer quality.',
      th: 'ติดตั้งโมเดล open-weight 3 ตัวด้วย Ollama บน GPU ภายในองค์กร และเปรียบเทียบความเร็ว การใช้หน่วยความจำ และคุณภาพคำตอบ',
    },
    tags: ['Ollama', 'Linux', 'GPU'],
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
    context: {
      en: 'Personal project',
      th: 'โปรเจกต์ส่วนตัว',
    },
    title: {
      en: 'IoT earthquake alert',
      th: 'ระบบแจ้งเตือนแผ่นดินไหว IoT',
    },
    desc: {
      en: 'An ESP32 with a vibration sensor that shows live readings and alerts on a built-in web page.',
      th: 'ESP32 ต่อเซนเซอร์วัดแรงสั่น แสดงค่าและแจ้งเตือนผ่านหน้าเว็บในตัว',
    },
    tags: ['ESP32', 'C/C++', 'Web server'],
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
    id: '03',
    featured: false,
    context: {
      en: 'National competition',
      th: 'การแข่งขันระดับชาติ',
    },
    title: {
      en: 'Robotics competition',
      th: 'แข่งขันหุ่นยนต์',
    },
    desc: {
      en: 'Programmed robot motion and sensors in C/C++ on Arduino as a national-level competitor.',
      th: 'เขียนโปรแกรมควบคุมการเคลื่อนที่และเซนเซอร์ของหุ่นยนต์ด้วย C/C++ บน Arduino ในการแข่งขันระดับชาติ',
    },
    tags: ['Arduino', 'C/C++'],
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
    id: '04',
    featured: false,
    context: {
      en: 'At National Telecom · 2026',
      th: 'ที่ บมจ. โทรคมนาคมแห่งชาติ · 2026',
    },
    title: {
      en: 'Quantum and polymer simulation',
      th: 'การจำลองควอนตัมและพอลิเมอร์',
    },
    desc: {
      en: 'Set up a quantum circuit simulation server and used a local LLM to prepare polymer simulation parameters.',
      th: 'ตั้งค่าเซิร์ฟเวอร์จำลองวงจรควอนตัม และใช้ Local LLM เตรียมพารามิเตอร์จำลองพอลิเมอร์',
    },
    tags: ['Quantum circuits', 'Python'],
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
          <span key={lang} className={styles.metaRoll}>
            {lang === 'th' ? '$ 02 / โปรเจกต์' : '$ 02 / Projects'}
          </span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th' ? 'โปรเจกต์ที่เลือกมา' : 'Selected projects'}
          </span>
        </h2>
      </div>

      <div ref={gridRef} className={`${styles.grid} reveal`}>
        {projects.map((item) => (
          <article
            key={item.id}
            className={`${styles.card} ${item.featured ? styles.cardFeatured : ''}`}
          >
            <div className={styles.cardTop}>
              <div className={styles.iconBox}>{item.icon}</div>
              <span className={styles.context}>{item.context[lang]}</span>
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
    </section>
  )
}
