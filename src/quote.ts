import { business } from './config/business'
import { features, featureRelations, featureConflicts, projectRule, type FeatureId, type ProjectType } from './config/pricing'

const currency = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })
export const mxn = (amount: number) => `${currency.format(amount)} MXN`

function expandFeatures(ids: FeatureId[]) {
  const expanded = new Set(ids)
  for (const id of expanded) {
    for (const dependency of featureRelations[id] ?? []) expanded.add(dependency)
  }
  return expanded
}

export function estimate(type: ProjectType, selected: FeatureId[]) {
  const rule = projectRule(type)
  const included = expandFeatures(rule.included)
  const requested = expandFeatures(selected)
  const ordered = (Object.keys(features) as FeatureId[]).filter(id => included.has(id) || requested.has(id))
  const extras = ordered.filter(id => !included.has(id))
  const conflicts = featureConflicts[type]
  const notes = extras.flatMap(id => conflicts?.[id] ? [conflicts[id]] : [])
  const undefinedExtras = extras.filter(id => features[id].range === null)
  const needsReview = rule.range === null || undefinedExtras.length > 0 || notes.length > 0
  const range = rule.range && extras.reduce<[number, number]>(([min, max], id) => {
    const additional = features[id].range
    return additional ? [min + additional[0], max + additional[1]] : [min, max]
  }, rule.range)
  return {
    range: needsReview ? null : range,
    delivery: !needsReview && extras.length === 0 ? rule.delivery : undefined,
    needsReview,
    notes,
    scope: rule.scope,
    selected: ordered,
  }
}

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const hasWhatsApp = (number: string) => /^[1-9]\d{7,14}$/.test(number)
export function contactLinks(message: string, subject: string, channels: Pick<typeof business, 'whatsapp' | 'email'> = business) {
  const clean = message.replace(/\r?\n/g, '\n')
  return {
    whatsapp: hasWhatsApp(channels.whatsapp) ? `https://wa.me/${channels.whatsapp}?text=${encodeURIComponent(clean)}` : null,
    email: emailPattern.test(channels.email) ? `mailto:${encodeURIComponent(channels.email).replace('%40', '@')}?subject=${encodeURIComponent(subject.replace(/[\r\n]/g, ' '))}&body=${encodeURIComponent(clean.replace(/\n/g, '\r\n'))}` : null,
  }
}

export const businessTypes = ['Comercio', 'Restaurante o alimentos', 'Servicios profesionales', 'Venta en línea', 'Otro']
export const contactMethods = ['WhatsApp', 'Correo electrónico', 'Cualquiera']
export const timelines = ['Lo antes posible', 'En 1 a 2 meses', 'En 3 meses o más', 'Por definir']
export const budgets = ['Menos de $5,000 MXN', '$5,000 a $9,999 MXN', '$10,000 a $19,999 MXN', '$20,000 MXN o más', 'Por definir']

export type Customer = { name: string; company: string; businessType: string; preference: string; timeline: string; budget: string; description: string }
export const emptyCustomer: Customer = { name: '', company: '', businessType: '', preference: '', timeline: '', budget: '', description: '' }
export function validateCustomer(data: Customer) {
  return Boolean(data.name.trim() && data.company.trim() && businessTypes.includes(data.businessType) && contactMethods.includes(data.preference) && timelines.includes(data.timeline) && budgets.includes(data.budget))
}

export function quoteMessage(type: ProjectType, selected: FeatureId[], customer: Customer, service?: string) {
  const result = estimate(type, selected)
  return [
    'Hola, me interesa cotizar un proyecto.', '', `Nombre: ${customer.name.trim()}`, `Negocio: ${customer.company.trim()}`,
    `Giro: ${customer.businessType}`, `Tipo de proyecto: ${projectRule(type).title}`,
    ...(service ? [`Servicio: ${service}`] : []),
    `Funcionalidades: ${result.selected.map(id => features[id].title).join(', ') || 'Por definir'}`,
    `Presupuesto estimado: ${customer.budget}`, `Tiempo esperado: ${customer.timeline}`,
    `Contacto preferido: ${customer.preference}`, `Estimación preliminar: ${result.range ? result.range.map(mxn).join(' a ') : 'Requiere evaluación'}`,
    ...(customer.description.trim() ? [`Descripción: ${customer.description.trim()}`] : []),
    '', 'Me gustaría recibir más información.',
  ].join('\n')
}

export type Contact = { name: string; email: string; company: string; service: string; description: string }
export function validateContact(data: Contact) {
  return Boolean(data.name.trim() && emailPattern.test(data.email.trim()) && data.company.trim() && data.service && data.description.trim())
}
