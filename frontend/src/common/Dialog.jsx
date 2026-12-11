import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ children, labelledBy, onClose, onKeyDown, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={labelledBy}
      onClose={(event) => { if (!event.currentTarget.open) onClose() }}
      onKeyDown={onKeyDown}
      onClick={(event) => { if (event.target === event.currentTarget) ref.current.close() }}
    >
      <div className="dialog-body">
        <button className="icon-button dialog-close" aria-label="Close preview" onClick={() => ref.current.close()}><X size={21} aria-hidden="true" /></button>
        {children}
      </div>
    </dialog>
  )
}
