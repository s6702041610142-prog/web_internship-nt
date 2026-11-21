import { forwardRef } from 'react'
import styles from './InteractiveHoverButton.module.css'

export const InteractiveHoverButton = forwardRef(function InteractiveHoverButton(
  { text = 'Button', className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={`${styles.button}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <span className={styles.label}>{text}</span>
      <span className={styles.arrowGroup} aria-hidden="true">
        <span>{text}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
      <span className={styles.blob} aria-hidden="true" />
    </button>
  )
})

InteractiveHoverButton.displayName = 'InteractiveHoverButton'

export default InteractiveHoverButton