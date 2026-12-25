import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface Props {
  label: string
  onClose: () => void
  className?: string
  children: ReactNode
}

/** Native dialog: the browser handles the focus trap, Escape, and focus return. */
export default function Modal({ label, onClose, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`modal ${className}`}
      onCancel={(e) => {
        e.preventDefault()
        ref.current?.close()
        onClose()
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return
        ref.current?.close()
        onClose()
      }}
    >
      <button
        type="button"
        className="modal__close"
        aria-label="Close"
        onClick={() => {
          ref.current?.close()
          onClose()
        }}
      >
        <X size={22} aria-hidden />
      </button>
      <div className="modal__body">{children}</div>
    </dialog>
  )
}
