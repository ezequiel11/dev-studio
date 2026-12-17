import { useState } from 'react'
import { CalendarDays, CakeSlice, Check, ChevronRight, CircleDollarSign, ClipboardList, Gift, RotateCcw, Truck } from 'lucide-react'

type Order = {
  id: string
  title: string
  customer: string
  date: string
  total: number
  paid: number
  delivered: boolean
}

const examples = {
  bakery: [
    { id: '101', title: 'Pastel de cumpleaños', customer: 'María R.', date: 'Sáb. 18 · 12:00', total: 950, paid: 400, delivered: false },
    { id: '102', title: 'Caja de 12 cupcakes', customer: 'Ana T.', date: 'Sáb. 18 · 15:00', total: 480, paid: 480, delivered: false },
    { id: '103', title: 'Galletas decoradas', customer: 'Diego M.', date: 'Vie. 17 · 17:00', total: 600, paid: 600, delivered: true },
  ],
  gifts: [
    { id: '201', title: 'Caja de regalo personalizada', customer: 'Sofía G.', date: 'Sáb. 18 · 11:00', total: 760, paid: 300, delivered: false },
    { id: '202', title: 'Ramo de aniversario', customer: 'Elena P.', date: 'Sáb. 18 · 16:00', total: 590, paid: 590, delivered: false },
    { id: '203', title: 'Kit de regalo de cumpleaños', customer: 'Luis V.', date: 'Vie. 17 · 13:00', total: 820, paid: 820, delivered: true },
  ],
} satisfies Record<string, Order[]>

const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })
type Scenario = keyof typeof examples

function status(order: Order) {
  if (order.delivered) return 'Entregado'
  if (order.paid === order.total) return 'Pagado'
  return 'Con anticipo'
}

export function OrderDemo() {
  const [scenario, setScenario] = useState<Scenario>('bakery')
  const [orders, setOrders] = useState<Order[]>(examples.bakery)
  const [selectedId, setSelectedId] = useState(examples.bakery[0].id)
  const [announcement, setAnnouncement] = useState('')
  const selected = orders.find(order => order.id === selectedId) ?? orders[0]
  const balance = selected.total - selected.paid
  const payment = Math.min(balance, 200)
  const pending = orders.filter(order => !order.delivered).length

  function reset(next: Scenario) {
    setScenario(next)
    setOrders(examples[next])
    setSelectedId(examples[next][0].id)
    setAnnouncement('')
  }

  function registerPayment() {
    setOrders(current => current.map(order => order.id === selected.id ? { ...order, paid: Math.min(order.total, order.paid + 200) } : order))
    setAnnouncement(`Abono de ${money.format(payment)} registrado. Saldo pendiente de ${money.format(balance - payment)}.`)
  }

  function markDelivery() {
    setOrders(current => current.map(order => order.id === selected.id ? { ...order, delivered: true } : order))
    setAnnouncement(`Pedido ${selected.id} marcado como entregado.`)
  }

  return <section id="demo" className="order-demo" aria-labelledby="demo-title">
    <div className="order-demo-top">
      <div className="order-demo-heading"><span className="order-demo-icon"><ClipboardList size={19} /></span><div><h2 id="demo-title">Panel de pedidos</h2><p>Demo interactiva</p></div></div>
      <span className="order-demo-badge">Datos ficticios</span>
    </div>
    <div className="order-demo-inner">
      <div className="order-demo-controls">
        <div className="order-demo-scenarios" role="group" aria-label="Tipo de negocio">
          <button type="button" aria-pressed={scenario === 'bakery'} onClick={() => { if (scenario !== 'bakery') reset('bakery') }}><CakeSlice size={15} /> Repostería</button>
          <button type="button" aria-pressed={scenario === 'gifts'} onClick={() => { if (scenario !== 'gifts') reset('gifts') }}><Gift size={15} /> Regalos</button>
        </div>
        <button type="button" className="text-button order-demo-reset" onClick={() => reset(scenario)}><RotateCcw size={15} /> Reiniciar</button>
      </div>
      <div className="order-demo-stats">
        <div><span><ClipboardList size={14} /> Pedidos</span><strong>{orders.length}</strong></div>
        <div><span><CircleDollarSign size={14} /> Por cobrar</span><strong>{money.format(orders.reduce((total, order) => total + order.total - order.paid, 0))}</strong></div>
        <div><span><Truck size={14} /> Por entregar</span><strong>{pending}</strong></div>
      </div>
      <div className="order-demo-workspace">
        <div className="order-demo-list" role="group" aria-label="Pedidos de ejemplo">
          <h3>Pedidos de ejemplo</h3>
          {orders.map(order => <button type="button" key={order.id} aria-pressed={selected.id === order.id} onClick={() => { setSelectedId(order.id); setAnnouncement('') }}>
            <span><strong>{order.title}</strong><small>#{order.id} · {order.customer}</small></span><ChevronRight size={15} />
          </button>)}
        </div>
        <div className="order-demo-detail">
          <div className="order-demo-detail-heading"><span>Pedido #{selected.id}</span><span className={selected.delivered || balance === 0 ? 'paid' : 'pending'}>{status(selected)}</span></div>
          <h3>{selected.title}</h3>
          <p className="order-demo-date"><CalendarDays size={14} /> Entrega {selected.date}</p>
          <dl className="order-demo-amounts">
            <div><dt>Total</dt><dd>{money.format(selected.total)}</dd></div>
            <div><dt>Abonado</dt><dd>{money.format(selected.paid)}</dd></div>
            <div><dt>Saldo</dt><dd data-testid="order-demo-balance">{money.format(balance)}</dd></div>
          </dl>
          <div className="order-demo-actions">
            <button type="button" className="button secondary" disabled={balance === 0} onClick={registerPayment}>{balance ? `Abonar ${money.format(payment)}` : 'Pago completo'}</button>
            <button type="button" className="button secondary" disabled={selected.delivered} onClick={markDelivery}><Check size={14} /> {selected.delivered ? 'Entregado' : 'Marcar entrega'}</button>
          </div>
        </div>
      </div>
      <p className="order-demo-hint">Elige un pedido y prueba registrar un abono o marcar una entrega.</p>
      <div className="sr-only" role="status">{announcement}</div>
    </div>
  </section>
}
