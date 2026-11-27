import { useState, useEffect } from 'react'
import { useApp } from './AppContext'
import useReveal from './useReveal'
import { InteractiveHoverButton } from './InteractiveHoverButton'
import styles from './Hero.module.css'

const workbenchTabs = [
  {
    id: 'llm',
    label: { en: 'Local LLM', th: 'Local LLM' },
    host: 'nt-gpu-node-01 · Ollama',
    summary: {
      en: 'Three open-weight models on NT GPU servers',
      th: 'โมเดล open-weight 3 ตัวบนเซิร์ฟเวอร์ GPU ของ NT',
    },
    period: { en: 'Weeks 3–4', th: 'สัปดาห์ที่ 3–4' },
    rows: [
      {
        name: 'Llama 4 Scout',
        note: {
          en: 'Long-context reasoning',
          th: 'การวิเคราะห์บริบทยาว',
        },
      },
      {
        name: 'Gemma 3:27B',
        note: {
          en: 'Thai and English tasks',
          th: 'งานภาษาไทยและอังกฤษ',
        },
      },
      {
        name: 'Qwen 3.5',
        note: {
          en: 'Code and structured output',
          th: 'โค้ดและข้อมูลแบบมีโครงสร้าง',
        },
      },
    ],
  },
  {
    id: 'quantum',
    label: { en: 'Quantum', th: 'ควอนตัม' },
    host: 'nt-qsim-server',
    summary: {
      en: 'Circuit simulation on a dedicated server',
      th: 'จำลองวงจรบนเซิร์ฟเวอร์เฉพาะ',
    },
    period: { en: 'Weeks 5–6', th: 'สัปดาห์ที่ 5–6' },
    rows: [
      {
        name: 'Bell states',
        note: {
          en: 'Superposition and entanglement',
          th: 'สถานะซ้อนทับและความพัวพัน',
        },
      },
      {
        name: 'CNOT circuits',
        note: {
          en: 'Multi-qubit gates',
          th: 'เกตหลายคิวบิต',
        },
      },
      {
        name: 'Scaling study',
        note: {
          en: 'Classical simulation limits',
          th: 'ขีดจำกัดการจำลองบนคอมพิวเตอร์ทั่วไป',
        },
      },
    ],
  },
  {
    id: 'polymer',
    label: { en: 'Polymer', th: 'พอลิเมอร์' },
    host: 'nt-mat-sim',
    summary: {
      en: 'Polymer modeling with local AI help',
      th: 'จำลองพอลิเมอร์ร่วมกับ AI ภายใน',
    },
    period: { en: 'Weeks 7–8', th: 'สัปดาห์ที่ 7–8' },
    rows: [
      {
        name: 'Chain modeling',
        note: {
          en: 'Monomer sequence simulation',
          th: 'จำลองลำดับมอนอเมอร์',
        },
      },
      {
        name: 'AI-assisted setup',
        note: {
          en: 'Local LLM prepares parameters',
          th: 'ใช้ Local LLM เตรียมพารามิเตอร์',
        },
      },
      {
        name: 'Final presentation',
        note: {
          en: 'Findings shared with NT engineers',
          th: 'นำเสนอผลต่อวิศวกร NT',
        },
      },
    ],
  },
]

export default function Hero() {
  const [activeTab, setActiveTab] = useState('llm')
  const { lang } = useApp()

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.key === '1') setActiveTab('llm')
      if (e.key === '2') setActiveTab('quantum')
      if (e.key === '3') setActiveTab('polymer')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const currentTab = workbenchTabs.find((t) => t.id === activeTab) || workbenchTabs[0]

  const copyRef = useReveal()
  const visualRef = useReveal()

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.container}>
        <div ref={copyRef} className={`${styles.copyCol} reveal ${styles.revealCopy}`}>
          <div className={styles.profileRow}>
            <img
              src="/images/profile.jpg"
              width="516"
              height="682"
              alt="Teerapol Aeamsa-ard"
              className={styles.avatar}
            />
            <div className={styles.profileText}>
              <span className={styles.profileName}>
                {lang === 'th' ? 'ธีรพล เอี่ยมสะอาด' : 'Teerapol Aeamsa-ard'}
              </span>
              <span className={styles.profileRole}>
                {lang === 'th'
                  ? 'ผู้ช่วยวิจัย ศูนย์นวัตกรรม NT'
                  : 'Research Assistant, NT Innovation Center'}
              </span>
            </div>
          </div>

          <h1 className={styles.headline}>
            <span key={lang} className={styles.rollText}>
              {lang === 'th'
                ? 'Local LLM ระบบเครือข่าย และสมองกลฝังตัว'
                : 'Local LLMs, networks, and embedded systems'}
            </span>
          </h1>

          <p className={styles.subhead}>
            <span key={lang} className={styles.rollText}>
              {lang === 'th'
                ? 'นักศึกษาเทคโนโลยีคอมพิวเตอร์ มจพ. ผู้ทดสอบโมเดลภาษาบนเซิร์ฟเวอร์ภายในที่ศูนย์นวัตกรรม NT'
                : 'Computer Technology student at KMUTNB who benchmarked on-premises language models at the National Telecom Innovation Center.'}
            </span>
          </p>

          <div className={styles.actions}>
            <InteractiveHoverButton
              type="button"
              text={lang === 'th' ? 'ดูงานวิจัย' : 'See research'}
              onClick={() => scrollTo('research')}
              className={styles.heroHoverBtn}
            />
            <a
              href="/Teerapol_Aeamsa-ard_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              {lang === 'th' ? 'ดาวน์โหลดเรซูเม่' : 'Download resume'}
            </a>
          </div>

          <div className={styles.affiliations}>
            <img src="/nt.svg" alt="National Telecom PCL" className={styles.affNt} />
            <img src="/images/kmutnb.png" alt="KMUTNB" className={styles.affKmutnb} />
          </div>
        </div>

        <div ref={visualRef} className={`${styles.visualCol} reveal ${styles.revealVisual}`}>
          <div className={styles.workbench}>
            <div className={styles.workbenchHeader}>
              <div className={styles.hostInfo}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.terminalIcon}
                  aria-hidden="true"
                >
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <span className={styles.hostName}>{currentTab.host}</span>
                <span className={styles.cursor} aria-hidden="true" />
              </div>

              <div className={styles.tabGroup} role="tablist" aria-label="Research domains">
                {workbenchTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`${styles.tabBtn} ${
                      activeTab === tab.id ? styles.tabBtnActive : ''
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <span>{tab.label[lang]}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className={styles.workbenchSummary}>{currentTab.summary[lang]}</p>

            <div className={styles.moduleList} role="tabpanel">
              {currentTab.rows.map((row) => (
                <div key={row.name} className={styles.moduleCard}>
                  <span className={styles.moduleName}>{row.name}</span>
                  <span className={styles.moduleNote}>{row.note[lang]}</span>
                </div>
              ))}
            </div>

            <div className={styles.workbenchFooter}>
              <span className={styles.workbenchPeriod}>{currentTab.period[lang]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
