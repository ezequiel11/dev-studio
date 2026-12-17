import { useState } from 'react'
import { Copy, Mail, MessageCircle, Check } from 'lucide-react'
import { contactLinks } from '../quote'

export function ContactActions({ message, subject }: { message: string; subject: string }) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle')
  const links = contactLinks(message, subject)
  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopyState('copied')
    } catch {
      setCopyState('manual')
    }
  }
  return <>
    {!links.whatsapp && !links.email && <p className="form-note">Los canales de contacto aún están por configurar. Puedes copiar el resumen para conservarlo.</p>}
    <div className="form-actions">
      {links.whatsapp && <a className="button primary" href={links.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enviar por WhatsApp</a>}
      {links.email && <a className="button secondary" href={links.email}><Mail size={16} /> Enviar por correo</a>}
      <button className={links.whatsapp || links.email ? 'button secondary' : 'button primary'} type="button" onClick={copy}>{copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />} Copiar resumen</button>
    </div>
    <div role="status" className="form-note">{copyState === 'copied' && 'Resumen copiado.'}</div>
    {copyState === 'manual' && <label>Selecciona y copia este resumen<textarea readOnly value={message} rows={6} onFocus={event => event.currentTarget.select()} /></label>}
  </>
}
