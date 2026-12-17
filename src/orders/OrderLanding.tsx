import { ArrowDown, ArrowLeft, Banknote, CakeSlice, CalendarDays, ClipboardList, Gift, MessageCircle } from 'lucide-react'
import { Brand } from '../components/Navigation'
import { business } from '../config/business'
import { contactLinks } from '../quote'
import { OrderDemo } from './OrderDemo'

const request = contactLinks(
  'Hola, me interesa una demostración del sistema de pedidos. Quiero ver cómo organizar los pedidos, anticipos y entregas de mi negocio.',
  'Demostración del sistema de pedidos',
)

function DemoRequest() {
  return <a className="button order-whatsapp" href={request.whatsapp ?? request.email ?? '/#contacto'} target={request.whatsapp ? '_blank' : undefined} rel={request.whatsapp ? 'noreferrer' : undefined}>
    <MessageCircle size={19} /> Pedir una demostración{request.whatsapp ? ' por WhatsApp' : ''}
  </a>
}

const workflow = [
  { icon: ClipboardList, title: 'Registra cada encargo', description: 'Anota quién lo pidió, qué hay que preparar y cuándo debe estar listo.' },
  { icon: Banknote, title: 'Controla anticipos y saldos', description: 'Registra abonos o pagos completos y consulta cuánto falta por cobrar.' },
  { icon: CalendarDays, title: 'Organiza tus entregas', description: 'Revisa fechas y marca cada pedido como entregado cuando llegue a tu cliente.' },
]

export function OrderLanding() {
  return <div className="order-landing">
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header">
      <div className="container nav-container">
        <Brand href="/#inicio" />
        <a className="order-home-link" href="/#proyectos"><ArrowLeft size={16} /> Ver proyectos</a>
      </div>
    </header>
    <main id="contenido" tabIndex={-1}>
      <div className="hero order-hero">
        <div className="container order-hero-grid">
          <div className="hero-copy order-hero-copy">
            <p className="eyebrow">Sistema de pedidos por encargo</p>
            <h1>Pedidos, anticipos y&nbsp;entregas <span>en un solo lugar.</span></h1>
            <p>Para reposterías y negocios de regalos que reciben pedidos por WhatsApp y quieren saber qué hay que preparar, cuánto falta por cobrar y qué toca entregar.</p>
            <div className="hero-actions"><DemoRequest /><a className="button secondary" href="#demo">Probar demo <ArrowDown size={16} /></a></div>
          </div>
          <OrderDemo />
        </div>
      </div>

      <section className="container section order-workflow" aria-labelledby="order-workflow-title">
        <div className="section-heading"><h2 id="order-workflow-title">Del encargo a la entrega.</h2><p>Consulta el estado de cada pedido en cualquier momento desde tu celular o computadora.</p></div>
        <div className="order-workflow-grid">{workflow.map(({ icon: Icon, title, description }) => <article className="panel order-workflow-item" key={title}>
          <div className="section-icon"><Icon size={22} /></div><h3>{title}</h3><p>{description}</p>
        </article>)}</div>
      </section>

      <section className="section order-audiences" aria-labelledby="order-audiences-title"><div className="container">
        <div className="section-heading"><h2 id="order-audiences-title">Hecho para pedidos personalizados.</h2></div>
        <div className="order-audience-grid">
          <article className="panel order-audience"><span className="order-audience-icon"><CakeSlice size={24} /></span><div><h3>Reposterías</h3><p>Confirma tamaño, sabor y decoración del pastel. Consulta qué pedidos debes preparar para el fin de semana y cuánto te falta por cobrar.</p></div></article>
          <article className="panel order-audience"><span className="order-audience-icon"><Gift size={24} /></span><div><h3>Negocios de regalos</h3><p>Organiza cajas, ramos y detalles personalizados. Registra el anticipo y consulta la fecha de entrega acordada con cada cliente.</p></div></article>
        </div>
      </div></section>

      <section className="section container order-sales" aria-labelledby="order-sales-title">
        <div className="order-sales-card"><div className="section-heading"><h2 id="order-sales-title">Veamos cómo encaja con tu negocio.</h2><p>Cuéntame cómo recibes tus pedidos y te muestro cómo podrías organizar un encargo, desde el primer abono hasta la entrega.</p></div><DemoRequest /></div>
      </section>
    </main>
    <footer className="order-footer"><div className="container"><Brand href="/#inicio" /><p>© {new Date().getFullYear()} {business.name}</p><a href="/#contacto">Contacto</a></div></footer>
  </div>
}
