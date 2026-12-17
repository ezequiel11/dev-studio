import { useId, useState } from 'react'
import { ArrowUpRight, Bell, CalendarDays, ChartNoAxesCombined, ChevronDown, CircleDollarSign, Command, LayoutGrid, Package, PanelTop, ShoppingBag, Users } from 'lucide-react'

const data = {
  '7 días': { total: '$24,680', orders: '48', paid: '$18,920', chart: 'M0 89 C23 94 35 81 52 78 S74 85 91 77 S120 45 139 56 S161 67 179 48 S205 41 225 47 S247 14 270 25 S294 37 311 30 S335 10 360 14' },
  '30 días': { total: '$92,410', orders: '176', paid: '$77,850', chart: 'M0 93 C22 91 34 63 52 68 S78 78 96 65 S121 70 141 56 S158 37 180 49 S206 58 224 42 S248 41 268 26 S292 18 310 24 S338 28 360 9' },
}
const orders = [['#1048', 'Ana Pérez', 'Pagado', '$1,280'], ['#1047', 'Diego Ruiz', 'Pendiente', '$840'], ['#1046', 'Sofía Luna', 'Pagado', '$2,350']]

export function Dashboard({ interactive = false }: { interactive?: boolean }) {
  const [period, setPeriod] = useState<keyof typeof data>('7 días')
  const gradient = useId()
  const metrics = data[period]
  const figures = [
    { icon: CircleDollarSign, label: 'Ventas totales', value: metrics.total },
    { icon: ShoppingBag, label: 'Pedidos', value: metrics.orders },
    { icon: PanelTop, label: 'Pagos recibidos', value: metrics.paid },
  ]
  return <div className="dashboard" role={interactive ? 'region' : undefined} aria-label={interactive ? 'Panel de pedidos con datos de ejemplo' : undefined} aria-hidden={!interactive || undefined}>
    <div className="dash-top"><div className="dash-brand"><span><Command size={13} /></span> Órbita<span className="dash-divider" /> Panel de gestión</div><span className="dash-demo"><i /> Datos de ejemplo</span></div>
    <div className="dash-layout">
      <div className="dash-rail" aria-hidden="true"><span className="rail-active"><LayoutGrid size={15} /></span><span><ShoppingBag size={15} /></span><span><Users size={15} /></span><span><ChartNoAxesCombined size={15} /></span><span><Package size={15} /></span></div>
      <div className="dash-main">
        <div className="dash-heading">
          <div><strong>Resumen de operación</strong><p>Ventas, pedidos y pagos en un solo lugar.</p></div>
          {interactive ? <label className="dash-select"><CalendarDays size={12} /><span className="sr-only">Periodo de la demostración</span><select value={period} onChange={event => setPeriod(event.target.value as keyof typeof data)}><option>7 días</option><option>30 días</option></select><ChevronDown size={11} /></label> : <span className="dash-select">7 días</span>}
        </div>
        <div className="dash-metrics" aria-live={interactive ? 'polite' : undefined}>{figures.map(({ icon: Icon, label, value }) =>
          <div className="dash-metric" key={label}><span><Icon size={13} /> {label}</span><strong>{value}</strong></div>
        )}</div>
        <div className="dash-chart">
          <div className="dash-chart-title"><strong>Actividad de ventas</strong><span><i /> Ventas</span></div>
          <div className="chart-body"><div className="chart-axis" aria-hidden="true"><span>$8k</span><span>$6k</span><span>$4k</span><span>$2k</span></div>
            <svg viewBox="0 0 360 110" preserveAspectRatio="none" role="img" aria-label={`Gráfica de ventas ilustrativas de ${period}`}>
              <defs><linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#3c7bff" stopOpacity=".42"/><stop offset="1" stopColor="#3c7bff" stopOpacity="0"/></linearGradient></defs>
              {[8, 39, 70, 101].map(y => <path key={y} d={`M0 ${y}H360`} stroke="#263552" strokeDasharray="4 4" />)}
              <path d={`${metrics.chart} L360 110 H0 Z`} fill={`url(#${gradient})`}/>
              <path d={metrics.chart} fill="none" stroke="#679bff" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
            </svg>
          </div>
          <div className="chart-labels" aria-hidden="true">{(period === '7 días' ? ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] : ['Día 1', 'Día 5', 'Día 10', 'Día 15', 'Día 20', 'Día 25', 'Día 30']).map(label => <span key={label}>{label}</span>)}</div>
        </div>
        <div className="dash-orders"><strong>Pedidos recientes</strong><span><Bell size={11} /> Últimos movimientos</span>{orders.slice(0, 2).map(([id, name, status, amount]) => <div className="dash-order" key={id}><span>{id}</span><span>{name}</span><span className={status === 'Pagado' ? 'paid' : 'pending'}>{status}</span><span>{amount}</span></div>)}</div>
      </div>
    </div>
  </div>
}

export function PhonePreview() {
  return <div className="phone" aria-hidden="true">
    <div className="phone-island" /><div className="phone-head"><span><Command size={10} /> Órbita</span><Bell size={10} /></div>
    <strong>Mis pedidos</strong><p>Consulta el estado de tus pedidos.</p>
    {orders.map(([id, , status, amount]) => <div className="phone-order" key={id}><span className="phone-icon"><Package size={12} /></span><div><b>Pedido {id}</b><small className={status === 'Pagado' ? 'paid' : 'pending'}>{status}</small></div><b>{amount}</b></div>)}
  </div>
}

export function StorePreview() {
  return <div className="store-preview" aria-hidden="true">
    <div className="store-top"><strong>FORMA / OBJETOS</strong><span>Catálogo &nbsp; Entregas</span></div>
    <div className="store-inner"><div><span>COLECCIÓN PARA CASA</span><strong>Diseño para<br />el día a día.</strong><span className="store-cta">Ver colección <ArrowUpRight size={10} /></span></div><div className="store-art"><div className="vase" /><div className="vase small" /></div></div>
  </div>
}
