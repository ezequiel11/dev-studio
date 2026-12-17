import { useState, type ReactNode } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import * as m from 'motion/react-m'
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, CodeXml, Globe, Layers, LayoutDashboard, LifeBuoy, MapPin, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react'
import { business } from './config/business'
import { services, type ServiceId } from './config/services'
import { pricing, pricingDisclaimer } from './config/pricing'
import { projects } from './config/projects'
import { orderPage } from './config/orderPage'
import { faq } from './config/faq'
import { processSteps } from './config/process'
import { contactLinks, mxn } from './quote'
import { Navigation, Brand, navigation } from './components/Navigation'
import { Dashboard, PhonePreview, StorePreview } from './components/Dashboard'
import { Calculator, type QuotePreset } from './components/Calculator'
import { Dialog } from './components/Dialog'
import { Contact } from './components/Contact'

const priceIcons = { Globe, Building2, ShoppingBag, LayoutDashboard, Layers, LifeBuoy }
const stack = ['React', 'TypeScript', 'Java / Spring Boot', 'Angular', 'PostgreSQL', 'REST APIs']

function SectionHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>
}

export default function App() {
  const [quote, setQuote] = useState<{ key: number; preset?: QuotePreset }>({ key: 0 })
  const [dialog, setDialog] = useState<typeof projects[number] | 'privacy' | null>(null)
  const channels = contactLinks('Hola, me interesa hablar sobre un proyecto.', 'Consulta de proyecto')
  function startQuote(preset: QuotePreset) {
    setQuote(previous => ({ key: previous.key + 1, preset }))
  }
  function quoteService(id: ServiceId) {
    const service = services.find(item => item.id === id)!
    startQuote({ type: service.type, service: service.title, features: 'features' in service ? service.features : undefined })
  }
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Navigation />
    <main id="contenido" tabIndex={-1}>
      <section id="inicio" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-label"><span /> {business.tagline}</div>
            <h1>Tu negocio merece <span>tecnología a su medida.</span></h1>
            <p>Diseño y desarrollo páginas web, aplicaciones y sistemas personalizados que simplifican tu operación, automatizan procesos y te ayudan a vender más.</p>
            <div className="hero-actions"><a className="button primary" href="#cotizador">Cotizar mi proyecto <ArrowUpRight size={18} /></a><a className="button secondary" href="#proyectos">Ver proyectos <ArrowDown size={16} /></a></div>
            <div className="hero-meta"><span><MapPin size={15} /> {business.location}</span><span><CodeXml size={16} /> Desarrollo independiente</span></div>
          </div>
          <LazyMotion features={domAnimation}><m.div className="hero-visual" initial={{ y: 8 }} animate={{ y: 0 }} transition={{ duration: .5 }}>
            <div className="visual-grid" /><Dashboard interactive /><PhonePreview />
          </m.div></LazyMotion>
        </div>
      </section>
      <div className="tech-strip"><div className="container"><span>Tecnologías que utilizo</span><ul>{stack.map(item => <li key={item}>{item}</li>)}</ul></div></div>

      <section className="section container" id="servicios">
        <SectionHeading label="Servicios" title="Soluciones para cada etapa de tu negocio.">Desde tu primera página web hasta un sistema para organizar toda tu operación.</SectionHeading>
        <div className="service-grid">{services.map(({ id, icon: Icon, title, description, uses, benefit }) => <article className="panel service-card" key={id}>
          <div className="section-icon"><Icon size={22} /></div><h3>{title}</h3><p>{description}</p><p className="uses">{uses}</p><p className="benefit"><Check size={15} /> {benefit}</p>
          <a className="card-link" href="#cotizador" onClick={() => quoteService(id)} aria-label={`Cotizar servicio: ${title}`}>Cotizar servicio <ArrowUpRight size={16} /></a>
        </article>)}</div>
      </section>

      <section className="section tinted" id="proyectos"><div className="container">
        <SectionHeading label="Proyectos" title="Software en acción.">Dos proyectos personales diseñados para resolver tareas reales de venta y operación.</SectionHeading>
        <div className="portfolio-grid">{projects.map(project => <article className="panel project-card" key={project.id}>
          <div className={`project-visual ${project.id}`}><span className="preview-label">Vista ilustrativa</span>{project.id === 'orders' ? <Dashboard /> : <StorePreview />}</div>
          <div className="project-copy"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><ul className="tags">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
          {project.id === 'orders' && <a href={orderPage.path} className="card-link project-product-link">Probar el sistema de pedidos <ArrowRight size={16} /></a>}
          <div className="project-actions"><button type="button" className="card-link" onClick={() => setDialog(project)} aria-label={`Ver detalles de ${project.title}`}>Ver detalles <ArrowUpRight size={16} /></button><a href="#cotizador" className="button secondary" onClick={() => quoteService(project.service)}>Quiero algo similar</a></div></div>
        </article>)}</div>
      </div></section>

      <section className="section container" id="precios">
        <SectionHeading label="Precios" title="Una inversión clara desde el inicio.">Consulta precios de referencia en pesos mexicanos para el proyecto que tienes en mente.</SectionHeading>
        <div className="pricing-grid">{pricing.map(plan => { const Icon = priceIcons[plan.icon]; return <article className={`panel price-card ${plan.type === 'business' ? 'highlight' : ''}`} key={plan.title}>
          <div className="section-icon"><Icon size={21} /></div><h3>{plan.title}</h3><p>{plan.description}</p><div className="plan-price"><span>Desde</span><strong>{mxn(plan.price)}</strong>{'monthly' in plan && <span>al mes</span>}</div>
          <ul>{plan.items.map(item => <li key={item}><Check size={15} /> {item}</li>)}</ul><a href="#cotizador" className={`button ${plan.type === 'business' ? 'primary' : 'secondary'}`} onClick={() => startQuote({ type: plan.type, service: plan.title })} aria-label={`Cotizar ${plan.title}`}>Cotizar <ArrowUpRight size={16} /></a>
        </article> })}</div><p className="pricing-note">{pricingDisclaimer}</p>
      </section>

      <section id="cotizador" className="section quote-section"><div className="container split">
        <div><SectionHeading label="Cotizador" title="Dale forma a tu proyecto.">Elige el tipo de solución y las funciones que necesitas para conocer un rango preliminar.</SectionHeading><ul className="quote-points"><li><Check size={17} /> Precios estimados en MXN</li><li><Check size={17} /> Funcionalidades incluidas sin doble cargo</li><li><Check size={17} /> Comparte el resumen cuando esté listo</li></ul></div>
        <Calculator key={quote.key} preset={quote.preset} />
      </div></section>

      <section className="section container split" id="proceso">
        <SectionHeading label="Proceso" title="De la idea al lanzamiento.">En cada etapa revisamos qué se va a entregar y cómo lo usará tu negocio.</SectionHeading>
        <ol className="timeline">{processSteps.map(([title, text], index) => <li key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </section>

      <section className="section tinted" id="sobre-mi"><div className="container about-grid">
        <div className="about-art"><img src={business.brand.mark} width="170" height="170" alt="Monograma de Ezequiel Dev Studio" /></div>
        <div><SectionHeading label="Sobre mí" title={`Soy ${business.owner}.`}>Soy ingeniero de software y desarrollo soluciones digitales para negocios.</SectionHeading>
          <p className="about-copy">Combino desarrollo de aplicaciones, arquitectura de software, bases de datos e integraciones para transformar problemas cotidianos en herramientas modernas y fáciles de usar.</p>
          <ul className="tags">{['React', 'TypeScript', 'Java', 'Spring Boot', 'Angular', 'SQL Server', 'PostgreSQL', 'Supabase'].map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div></section>

      <section className="section container split" id="preguntas">
        <SectionHeading label="Preguntas frecuentes" title="Antes de empezar.">Respuestas sobre costos, tiempos, publicación y soporte.</SectionHeading>
        <div className="faq">{faq.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="contacto" className="section contact-section"><div className="container split">
        <div><SectionHeading label="Contacto" title="Hagamos realidad tu próximo proyecto.">Cuéntame qué necesitas resolver y en qué etapa está tu negocio.</SectionHeading><div className="contact-location"><MapPin size={17} /> Atención remota en todo México</div></div>
        <Contact />
      </div></section>
    </main>
    <footer><div className="container footer-grid">
      <div><Brand /><p>Desarrollo de páginas web, aplicaciones y software personalizado para negocios en México.</p></div>
      <div><h2>Explora</h2><a href={orderPage.path}>Sistema de pedidos</a>{navigation.slice(1).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
      <div><h2>Servicios</h2>{services.slice(0, 4).map(service => <a key={service.id} href="#cotizador" onClick={() => quoteService(service.id)}>{service.title}</a>)}</div>
      <div><h2>Contacto</h2><a href="#contacto">Formulario de contacto</a>{channels.whatsapp && <a href={channels.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>}{channels.email && <a href={channels.email}>Correo electrónico</a>}{business.github && <a href={business.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>}{business.socials.filter(social => Boolean(social.url)).map(social => <a href={social.url} key={social.url}>{social.label}</a>)}</div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name}</span><button className="text-button" type="button" onClick={() => setDialog('privacy')}>Aviso de privacidad</button></div>
    </div></footer>
    {channels.whatsapp && <a className="floating-whatsapp" href={channels.whatsapp} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp"><MessageCircle size={24} /></a>}
    {dialog === 'privacy' && <Dialog title="Aviso de privacidad" onClose={() => setDialog(null)}><p>{business.name} prepara los resúmenes de cotización y contacto en tu navegador. Los datos permanecen en el formulario durante la sesión de la página.</p><p>Si decides compartir el resumen, WhatsApp o tu servicio de correo procesarán el mensaje según sus políticas. Los datos que compartas se usan para responder a tu consulta y preparar una propuesta.</p><p>Para consultar, corregir o solicitar la eliminación de datos que hayas compartido, utiliza el canal de contacto de tu consulta.</p></Dialog>}
    {dialog && dialog !== 'privacy' && <Dialog title={dialog.title} onClose={() => setDialog(null)}>
      <p><Sparkles size={16} /> Proyecto personal · Vista ilustrativa</p>
      <h3>El problema</h3><p>{dialog.problem}</p><h3>La solución</h3><p>{dialog.solution}</p>
      <h3>Funcionalidades</h3><ul>{dialog.features.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Beneficios</h3><ul>{dialog.benefits.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Tecnologías</h3><ul className="tags">{dialog.stack.map(item => <li key={item}>{item}</li>)}</ul>
      <a className="button primary" href="#cotizador" onClick={() => { quoteService(dialog.service); setDialog(null) }}>Quiero algo similar <ArrowRight size={16} /></a>
    </Dialog>}
  </MotionConfig>
}
