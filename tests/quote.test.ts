import { describe, expect, it } from 'vitest'
import { business } from '../src/config/business'
import { pricing, projectRules } from '../src/config/pricing'
import { contactLinks, emptyCustomer, estimate, mxn, quoteMessage, validateContact, validateCustomer } from '../src/quote'

const details = { name: ' María & Luz ', company: 'Té #1', businessType: 'Comercio', preference: 'WhatsApp', timeline: 'Por definir', budget: 'Por definir', description: 'Una página de té' }

describe('Estimación', () => {
  it('aplica los precios base de la sección comercial al cotizador', () => {
    for (const plan of pricing.filter(plan => plan.type !== 'other')) expect(estimate(plan.type, []).range?.[0]).toBe(plan.price)
    expect(mxn(12000)).toBe('$12,000 MXN')
  })
  it('evita cobros duplicados e incluye dependencias una sola vez', () => {
    expect(estimate('catalog', ['catalog', 'whatsapp']).range).toEqual(projectRules.catalog.range)
    const withDashboard = estimate('landing', ['dashboard'])
    expect(estimate('landing', ['dashboard', 'database', 'auth', 'dashboard'])).toEqual(withDashboard)
    expect(withDashboard.range).toEqual([8500, 16200])
  })
  it('reserva evaluación para costos sin reglas y requisitos incompatibles', () => {
    expect(estimate('automation', []).range).toBeNull()
    expect(estimate('custom', ['ai']).needsReview).toBe(true)
    expect(estimate('landing', ['payments']).notes).toHaveLength(1)
  })
  it('muestra el tiempo solo si está configurado para el alcance base', () => {
    expect(estimate('landing', ['whatsapp']).delivery).toBe('1 a 2 semanas')
    expect(estimate('landing', ['contact']).delivery).toBeUndefined()
  })
})

describe('Contacto', () => {
  it('valida campos requeridos y opciones conocidas', () => {
    expect(validateCustomer(emptyCustomer)).toBe(false)
    expect(validateCustomer(details)).toBe(true)
    expect(validateCustomer({ ...details, name: '   ' })).toBe(false)
    expect(validateCustomer({ ...details, budget: 'desconocido' })).toBe(false)
    const contact = { ...details, email: 'usuario@example.com', service: 'Páginas web' }
    expect(validateContact(contact)).toBe(true)
    expect(validateContact({ ...contact, email: 'incorrecto' })).toBe(false)
    expect(validateContact({ ...contact, description: '   ' })).toBe(false)
  })
  it('prepara un mensaje legible y codifica caracteres reservados en cada canal', () => {
    const message = quoteMessage('landing', ['contact'], details, 'Páginas web')
    const links = contactLinks(message, 'Cotización & alcance', { whatsapp: '525500000000', email: 'usuario+proyectos@example.com' })
    expect(message).toContain('Nombre: María & Luz')
    expect(message).toContain('Negocio: Té #1')
    expect(message).toContain('Formulario de contacto')
    expect(new URL(links.whatsapp!).searchParams.get('text')).toBe(message)
    const email = new URL(links.email!)
    expect(email.pathname).toBe('usuario%2Bproyectos@example.com')
    expect(email.searchParams.get('subject')).toBe('Cotización & alcance')
    expect(email.searchParams.get('body')?.replace(/\r\n/g, '\n')).toBe(message)
  })
  it('omite canales vacíos o inválidos y conserva la configuración pública esperada', () => {
    expect(business.name).toBe('Ezequiel Dev Studio')
    expect(business.location).toBe('México')
    expect(contactLinks('Hola', 'Consulta', { whatsapp: '', email: '' })).toEqual({ whatsapp: null, email: null })
    expect(contactLinks('Hola', 'Consulta', { whatsapp: '+52 (55)', email: 'invalido' })).toEqual({ whatsapp: null, email: null })
  })
})
