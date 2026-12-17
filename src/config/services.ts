import { PanelsTopLeft, Layers, ShoppingBag, LayoutDashboard, Workflow, Cable, Sparkles, LifeBuoy } from 'lucide-react'

export const services = [
  { id: 'web', icon: PanelsTopLeft, title: 'Páginas web', description: 'Una presencia en línea profesional que explica lo que haces y facilita que tus clientes te encuentren.', uses: 'Landing pages · Sitios empresariales', benefit: 'Convierte visitas en solicitudes de información.', type: 'business' },
  { id: 'apps', icon: Layers, title: 'Aplicaciones web', description: 'Herramientas a medida que funcionan desde el navegador y se adaptan a cómo trabaja tu equipo.', uses: 'Portales · Aplicaciones internas', benefit: 'Centraliza tu operación en una sola herramienta.', type: 'custom' },
  { id: 'catalog', icon: ShoppingBag, title: 'Tiendas y catálogos digitales', description: 'Muestra tus productos, organiza tus categorías y recibe pedidos directamente por WhatsApp.', uses: 'Catálogos · Tiendas · Pedidos por WhatsApp', benefit: 'Facilita la compra desde cualquier celular.', type: 'catalog' },
  { id: 'systems', icon: LayoutDashboard, title: 'Sistemas administrativos', description: 'Administra pedidos, pagos e inventario desde un solo lugar y consulta el estado de cada operación.', uses: 'Pedidos · Clientes · Inventario · Entregas', benefit: 'Da seguimiento a saldos y pedidos sin hojas dispersas.', type: 'admin' },
  { id: 'automation', icon: Workflow, title: 'Automatización de procesos', description: 'Digitaliza tareas repetitivas y reduce la captura manual en los momentos clave de tu operación.', uses: 'Avisos · Flujos de aprobación · Reportes', benefit: 'Recupera tiempo para atender el negocio.', type: 'automation' },
  { id: 'integrations', icon: Cable, title: 'Integraciones y APIs', description: 'Conecta tus plataformas para que compartan la información necesaria en cada paso.', uses: 'Sincronización · Conexión entre plataformas', benefit: 'Reduce los registros duplicados y errores de captura.', type: 'integration' },
  { id: 'ai', icon: Sparkles, title: 'Inteligencia artificial', description: 'Explora flujos asistidos por IA según la viabilidad, los datos y las necesidades de tu negocio.', uses: 'Clasificación · Búsqueda · Asistentes internos', benefit: 'Agiliza tareas que requieren revisar mucha información.', type: 'custom', features: ['ai'] },
  { id: 'support', icon: LifeBuoy, title: 'Mantenimiento y soporte', description: 'Mantén tu sitio o aplicación al día con mejoras, actualizaciones y corrección de errores.', uses: 'Actualizaciones · Ajustes · Soporte técnico', benefit: 'Mantén tu herramienta lista para el trabajo diario.', type: 'other' },
] as const

export type ServiceId = typeof services[number]['id']
