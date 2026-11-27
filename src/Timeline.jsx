import { useState, useEffect, useRef } from 'react'
import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Timeline.module.css'

const workHistory = [
  {
    id: 'nt',
    logo: '/nt.svg',
    period: { en: 'Apr – Jun 2026', th: 'เม.ย. – มิ.ย. 2026' },
    role: { en: 'Research Assistant', th: 'ผู้ช่วยวิจัย' },
    org: {
      en: 'National Telecom PCL, Innovation Center',
      th: 'บมจ. โทรคมนาคมแห่งชาติ ศูนย์นวัตกรรม',
    },
    bullets: {
      en: [
        'Deployed Ollama on GPU servers and benchmarked Llama 4 Scout, Gemma 3:27B, and Qwen 3.5.',
        'Set up a quantum circuit simulation server and tested superposition and entanglement circuits.',
        'Used a local LLM to prepare polymer simulation parameters and presented results to Innovation Center leadership.',
      ],
      th: [
        'ติดตั้ง Ollama บนเซิร์ฟเวอร์ GPU และทดสอบ Llama 4 Scout, Gemma 3:27B, Qwen 3.5',
        'ตั้งค่าเซิร์ฟเวอร์จำลองวงจรควอนตัม และทดสอบวงจรสถานะซ้อนทับและความพัวพัน',
        'ใช้ Local LLM เตรียมพารามิเตอร์จำลองพอลิเมอร์ และนำเสนอผลต่อผู้บริหารศูนย์นวัตกรรม',
      ],
    },
    quote: {
      text: '“I were very impressed with Teerapol during his internship. He was punctual, engaged in his tasks and an excellent problem solver. His eagerness to succeed and his attention to detail were very welcome in my fast-paced environment.”',
      author: {
        en: 'Dr.–Ing. Somrak Petchartee, Senior Director',
        th: 'Dr.–Ing. Somrak Petchartee ผู้อำนวยการอาวุโส',
      },
    },
    photos: [
      {
        id: 1,
        alt: 'National Telecom Innovation Center server rack infrastructure',
        image: '/images/server-rack.jpg',
        width: 383,
        height: 680,
        title: {
          en: 'On-premises GPU & simulation server rack',
          th: 'ตู้แร็คเซิร์ฟเวอร์ GPU และระบบจำลองการประมวลผลภายในองค์กร',
        },
        meta: {
          en: 'NT Innovation Center · Hardware infrastructure',
          th: 'ศูนย์นวัตกรรม NT · โครงสร้างพื้นฐานฮาร์ดแวร์',
        },
      },
      {
        id: 2,
        alt: 'Local AI workstation and model benchmarking environment',
        image: '/images/ai-workstation.jpg',
        width: 1050,
        height: 1400,
        title: {
          en: 'AI benchmarking & Ollama workstation',
          th: 'เวิร์กสเตชันสำหรับทดสอบประสิทธิภาพโมเดล AI และระบบ Ollama',
        },
        meta: {
          en: 'Weeks 3–4 · Local LLM evaluation bench',
          th: 'สัปดาห์ที่ 3–4 · ชุดทดสอบโมเดลภาษา Local LLM',
        },
      },
      {
        id: 3,
        alt: 'Data center and simulation laboratory at National Telecom',
        image: '/images/lab.jpg',
        width: 1477,
        height: 1108,
        title: {
          en: 'Innovation Center research laboratory',
          th: 'ห้องปฏิบัติการวิจัยและดาต้าเซ็นเตอร์ ศูนย์นวัตกรรม NT',
        },
        meta: {
          en: 'Weeks 5–8 · Quantum & polymer simulation lab',
          th: 'สัปดาห์ที่ 5–8 · ห้องปฏิบัติการจำลองควอนตัมและพอลิเมอร์',
        },
      },
    ],
  },
  {
    id: 'it',
    period: { en: 'Sep – Nov 2025', th: 'ก.ย. – พ.ย. 2025' },
    role: {
      en: 'IT Support & Network Technician',
      th: 'ไอทีซัพพอร์ตและช่างเครือข่าย',
    },
    org: {
      en: 'LAN infrastructure, network diagnostics & system support',
      th: 'ระบบเครือข่าย LAN การวิเคราะห์ปัญหาการเชื่อมต่อ และดูแลระบบ',
    },
    bullets: {
      en: [
        'Installed, configured, and maintained LAN network infrastructure, including structured cable routing and network equipment setup.',
        'Diagnosed and resolved internet and network connectivity issues to maintain stable, continuous operations.',
        'Provided hardware and software troubleshooting across desktop computers, laptops, and peripherals.',
      ],
      th: [
        'ติดตั้ง ตั้งค่า และดูแลระบบเครือข่าย LAN รวมถึงการเดินสายสัญญาณและติดตั้งอุปกรณ์เครือข่าย',
        'วิเคราะห์และแก้ไขปัญหาระบบอินเทอร์เน็ตและการเชื่อมต่อเครือข่ายให้ทำงานได้อย่างเสถียรและต่อเนื่อง',
        'แก้ไขปัญหาด้านฮาร์ดแวร์และซอฟต์แวร์ของคอมพิวเตอร์ตั้งโต๊ะ โน้ตบุ๊ก และอุปกรณ์ต่อพ่วง',
      ],
    },
  },
]

export default function Timeline() {
  const { lang } = useApp()
  const headerRef = useReveal()
  const [selected, setSelected] = useState(null)

  const closeBtnRef = useRef(null)
  const photoBtnRefs = useRef({})
  const openPhotoIdRef = useRef(null)

  // Focus management: focus the close button when the modal opens, and
  // return focus to the photo button that opened it when it closes.
  useEffect(() => {
    if (selected) {
      openPhotoIdRef.current = selected.id
      closeBtnRef.current?.focus()
    } else if (openPhotoIdRef.current) {
      photoBtnRefs.current[openPhotoIdRef.current]?.focus()
      openPhotoIdRef.current = null
    }
  }, [selected])

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section id="timeline" className={styles.section}>
      <div ref={headerRef} className={`${styles.header} reveal`}>
        <div className={styles.sectionMeta}>
          <span key={lang} className={styles.metaRoll}>
            {lang === 'th' ? '$ 01 / ประสบการณ์' : '$ 01 / Experience'}
          </span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th' ? 'ประสบการณ์ทำงาน' : 'Work experience'}
          </span>
        </h2>
      </div>

      <div className={styles.workList}>
        {workHistory.map((job) => (
          <article key={job.id} className={styles.workCard}>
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

            {job.quote && (
              <div className={styles.quoteBox}>
                <blockquote className={styles.quoteText}>{job.quote.text}</blockquote>
                <div className={styles.quoteAuthor}>{job.quote.author[lang]}</div>
              </div>
            )}

            {job.photos && (
              <div className={styles.photoStrip}>
                {job.photos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    className={styles.photoFrame}
                    onClick={() => setSelected(photo)}
                    aria-label={photo.title[lang]}
                    ref={(el) => {
                      photoBtnRefs.current[photo.id] = el
                    }}
                  >
                    <img
                      src={photo.image}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      className={styles.photoImage}
                    />
                  </button>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {selected && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title[lang]}
        >
          <div className={styles.modalPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <div className={styles.modalTitle}>{selected.title[lang]}</div>
                <div className={styles.modalMeta}>{selected.meta[lang]}</div>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                ref={closeBtnRef}
                onClick={() => setSelected(null)}
              >
                <kbd className={styles.keycap}>Esc</kbd>
                <span>{lang === 'th' ? 'ปิด' : 'Close'}</span>
              </button>
            </div>
            <img
              src={selected.image}
              width={selected.width}
              height={selected.height}
              alt={selected.alt}
              className={styles.modalImage}
            />
          </div>
        </div>
      )}
    </section>
  )
}
