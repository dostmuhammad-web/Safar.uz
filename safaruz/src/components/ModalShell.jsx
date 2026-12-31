import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export default function ModalShell({ onClose, labelledBy, className = '', children, hideDefaultClose = false }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    const focusTimer = setTimeout(() => {
      const focusable = dialogRef.current?.querySelector('button, input, select, textarea, [tabindex]')
      focusable?.focus({ preventScroll: true })
    }, 40)

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
      clearTimeout(focusTimer)
    }
  }, [onClose])

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className={`modal-card ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        {!hideDefaultClose && (
          <button type="button" className="modal-close" onClick={onClose} aria-label="Oynani yopish">
            <X size={20} />
          </button>
        )}
        {children}
      </div>
    </div>,
    document.body,
  )
}
