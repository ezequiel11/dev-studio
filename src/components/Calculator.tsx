import { useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Calculator as CalculatorIcon, Check, Clock3, RotateCcw } from 'lucide-react'
import { features, projectRules, projectRule, type FeatureId, type ProjectType } from '../config/pricing'
import { businessTypes, contactMethods, timelines, budgets, emptyCustomer, estimate, mxn, quoteMessage, validateCustomer, type Customer } from '../quote'
import { ContactActions } from './ContactActions'

export type QuotePreset = { type: ProjectType; service?: string; features?: readonly FeatureId[] }
const steps = ['Proyecto', 'Funciones', 'Tus datos', 'Estimación']
const ids = Object.keys(features) as FeatureId[]

export function Calculator({ preset }: { preset?: QuotePreset }) {
  const [step, setStep] = useState(0)
  const [type, setType] = useState<ProjectType | ''>(preset?.type ?? '')
  const [selected, setSelected] = useState<FeatureId[]>([...(preset?.features ?? [])])
  const [customer, setCustomer] = useState<Customer>(emptyCustomer)
  const [service, setService] = useState(preset?.service)
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const result = type ? estimate(type, selected) : null
  const included = type ? estimate(type, []).selected : []
  function go(to: number) {
    setError('')
    setStep(to)
    requestAnimationFrame(() => heading.current?.focus())
  }
  function reset() {
    setType('')
    setService(undefined)
    setSelected([])
    setCustomer(emptyCustomer)
    go(0)
  }
  function next(event: FormEvent) {
    event.preventDefault()
    if (!type) return setError('Selecciona un tipo de proyecto para continuar.')
    if (step === 2 && !validateCustomer(customer)) return setError('Completa los campos obligatorios con información válida.')
    go(step + 1)
  }
  function selectField(label: string, key: keyof Customer, options: string[]) {
    return <label>{label}<select required value={customer[key]} onChange={event => setCustomer({ ...customer, [key]: event.target.value })}><option value="">Selecciona una opción</option>{options.map(option => <option key={option}>{option}</option>)}</select></label>
  }
  return <div className="calculator panel">
    <div className="calculator-top"><div><CalculatorIcon size={20} /> Cotizador de proyectos</div><button className="text-button" type="button" onClick={reset}><RotateCcw size={15} /> Reiniciar</button></div>
    <ol className="steps" aria-label="Progreso">{steps.map((label, index) => <li key={label} aria-current={index === step ? 'step' : undefined} className={index <= step ? 'reached' : ''}><span>{index < step ? <Check size={14} /> : index + 1}</span>{label}</li>)}</ol>
    <form className="calculator-body" onSubmit={next}>
      <h3 tabIndex={-1} ref={heading}>{['¿Qué necesitas construir?', '¿Qué funciones necesitas?', 'Cuéntame sobre tu negocio', 'Tu estimación preliminar'][step]}</h3>
      {step === 0 && <fieldset className="choices">
        <legend className="sr-only">Tipo de proyecto</legend>
        {service && <p className="form-note">Servicio seleccionado: {service}</p>}
        {(Object.keys(projectRules) as ProjectType[]).map(id => <label className="choice" key={id}>
          <input type="radio" name="project" checked={type === id} onChange={() => { setType(id); setService(undefined); setError('') }} />
          {projectRules[id].title}
        </label>)}
      </fieldset>}
      {step === 1 && <fieldset className="choices">
        <legend className="sr-only">Funcionalidades adicionales</legend>
        {ids.map(id => <label className="choice" key={id}>
          <input type="checkbox" checked={included.includes(id) || selected.includes(id)} disabled={included.includes(id)} onChange={event => setSelected(current => event.target.checked ? [...current, id] : current.filter(item => item !== id))} />
          <span>{features[id].title}{included.includes(id) && <small>Incluida</small>}</span>
        </label>)}
      </fieldset>}
      {step === 2 && <div className="fields">
        <label>Nombre<input required maxLength={100} value={customer.name} onChange={event => setCustomer({ ...customer, name: event.target.value })} autoComplete="name" /></label>
        <label>Nombre del negocio<input required maxLength={100} value={customer.company} onChange={event => setCustomer({ ...customer, company: event.target.value })} autoComplete="organization" /></label>
        {selectField('Giro del negocio', 'businessType', businessTypes)}
        {selectField('Contacto preferido', 'preference', contactMethods)}
        {selectField('Tiempo esperado', 'timeline', timelines)}
        {selectField('Presupuesto estimado', 'budget', budgets)}
        <label className="full">Describe tu proyecto (opcional)<textarea maxLength={700} rows={3} value={customer.description} onChange={event => setCustomer({ ...customer, description: event.target.value })} /></label>
      </div>}
      {step === 3 && type && result && <div className="quote-result">
        <div className="estimate"><span>Rango estimado</span><strong>{result.range ? result.range.map(mxn).join(' – ') : 'Requiere evaluación'}</strong>
          {result.delivery && <p><Clock3 size={15} /> Entrega aproximada de {result.delivery} para el alcance base</p>}</div>
        <h4>{projectRule(type).title}</h4><p>{result.scope}</p>
        <h4>Funcionalidades</h4>
        {result.selected.length ? <ul className="tags">{result.selected.map(id => <li key={id}>{features[id].title}</li>)}</ul> : <p>Por definir</p>}
        {result.notes.map(note => <p className="form-note" key={note}>{note}</p>)}
        <p className="form-note">Esta estimación es orientativa. El precio y los tiempos se confirman después de revisar el alcance. Los servicios externos se cotizan por separado cuando corresponda.</p>
        <ContactActions message={quoteMessage(type, selected, customer, service)} subject="Cotización de proyecto" />
      </div>}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="calculator-nav">
        {step > 0 && <button type="button" className="button secondary" onClick={() => go(step - 1)}><ArrowLeft size={16} /> Volver</button>}
        {step < 3 && <button type="submit" className="button primary">{step === 2 ? 'Ver estimación' : 'Continuar'} <ArrowRight size={16} /></button>}
      </div>
    </form>
  </div>
}
