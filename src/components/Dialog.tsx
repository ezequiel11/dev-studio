import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
  }, [])
  return <dialog ref={dialog} aria-labelledby="dialog-title" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
    <div className="dialog-body"><button type="button" className="icon-button" aria-label="Cerrar ventana" onClick={() => dialog.current?.close()}><X size={21} /></button>
      <h2 id="dialog-title">{title}</h2>{children}
    </div>
  </dialog>
}
