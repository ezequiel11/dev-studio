import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { services } from '../config/services'
import { validateContact, type Contact as ContactData } from '../quote'
import { ContactActions } from './ContactActions'

const initial: ContactData = { name: '', email: '', company: '', service: '', description: '' }
export function Contact() {
  const [data, setData] = useState(initial)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  function update(key: keyof ContactData, value: string) {
    setData({ ...data, [key]: value })
    setMessage('')
    setError('')
  }
  function prepare(event: FormEvent) {
    event.preventDefault()
    if (!validateContact(data)) return setError('Revisa tus datos y completa todos los campos.')
    setMessage(['Hola, me interesa hablar sobre un proyecto.', '', `Nombre: ${data.name.trim()}`, `Correo: ${data.email.trim()}`, `Negocio: ${data.company.trim()}`, `Servicio: ${data.service}`, `Proyecto: ${data.description.trim()}`].join('\n'))
  }
  return <form className="panel contact-form" onSubmit={prepare}>
    <div className="fields">
      <label>Nombre<input required maxLength={100} autoComplete="name" placeholder="Tu nombre" value={data.name} onChange={event => update('name', event.target.value)} /></label>
      <label>Correo electrónico<input required maxLength={150} type="email" autoComplete="email" placeholder="nombre@ejemplo.com" value={data.email} onChange={event => update('email', event.target.value)} /></label>
      <label>Nombre del negocio<input required maxLength={100} autoComplete="organization" placeholder="Tu negocio" value={data.company} onChange={event => update('company', event.target.value)} /></label>
      <label>Servicio de interés<select required value={data.service} onChange={event => update('service', event.target.value)}><option value="">Selecciona un servicio</option>{services.map(service => <option key={service.id}>{service.title}</option>)}<option>Otro</option></select></label>
      <label className="full">Cuéntame qué necesitas<textarea required rows={4} maxLength={1000} placeholder="¿Qué te gustaría resolver?" value={data.description} onChange={event => update('description', event.target.value)} /></label>
    </div>
    {error && <p className="error" role="alert">{error}</p>}
    {message ? <><h3 className="contact-ready">Tu mensaje está listo para compartir</h3><ContactActions message={message} subject="Consulta de proyecto" /></> : <button className="button primary" type="submit">Preparar mi mensaje <ArrowRight size={16} /></button>}
  </form>
}
