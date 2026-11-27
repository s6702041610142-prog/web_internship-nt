import { useState, useEffect, useRef } from 'react'
import { useApp } from './AppContext'
import useReveal from './useReveal'
import styles from './Gallery.module.css'

const photos = [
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
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const { lang } = useApp()
  const headerRef = useReveal()
  const gridRef = useReveal()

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
    <section id="gallery" className={styles.section}>
      <div ref={headerRef} className={`${styles.header} reveal`}>
        <div className={styles.sectionMeta}>
          <span key={lang} className={styles.metaRoll}>{lang === 'th' ? '$ 04 / ห้องปฏิบัติการ' : '$ 04 / Lab'}</span>
        </div>
        <h2 className={styles.title}>
          <span key={lang} className={styles.titleRoll}>
            {lang === 'th' ? 'สถานที่ทำงานจริง' : 'Where the work happened'}
          </span>
        </h2>
      </div>

      <div ref={gridRef} className={`${styles.grid} reveal`}>
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            className={styles.frame}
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
              className={styles.image}
            />
          </button>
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
