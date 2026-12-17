export const features = {
  whatsapp: { title: 'Integración con WhatsApp', range: [450, 900] },
  contact: { title: 'Formulario de contacto', range: [600, 1300] },
  catalog: { title: 'Catálogo de productos', range: [1800, 3400] },
  dashboard: { title: 'Panel administrativo', range: [2500, 5200] },
  auth: { title: 'Inicio de sesión y autenticación', range: [1700, 3600] },
  database: { title: 'Base de datos', range: [1800, 3500] },
  payments: { title: 'Pasarela de pago', range: null },
  inventory: { title: 'Inventario', range: [2100, 4400] },
  customers: { title: 'Gestión de clientes', range: [1200, 2700] },
  reports: { title: 'Reportes', range: [1100, 2500] },
  api: { title: 'Integración con API externa', range: null },
  ai: { title: 'Inteligencia artificial', range: null },
  languages: { title: 'Varios idiomas', range: [1100, 2300] },
} satisfies Record<string, { title: string; range: [number, number] | null }>

export type FeatureId = keyof typeof features
type ProjectRule = { title: string; range: [number, number] | null; included: FeatureId[]; delivery?: string; scope: string }
export const projectRules = {
  landing: { title: 'Landing page', range: [2500, 3900], included: ['whatsapp'], delivery: '1 a 2 semanas', scope: 'Una página adaptable con presentación de tu oferta y contacto.' },
  business: { title: 'Página empresarial', range: [4500, 7200], included: ['contact'], delivery: '2 a 4 semanas', scope: 'Sitio adaptable con hasta cinco secciones o un alcance equivalente.' },
  catalog: { title: 'Catálogo digital', range: [5000, 8300], included: ['catalog', 'whatsapp'], delivery: '2 a 5 semanas', scope: 'Catálogo con categorías, búsqueda y pedidos por WhatsApp.' },
  admin: { title: 'Sistema administrativo', range: [8000, 14300], included: ['dashboard', 'customers', 'reports', 'database'], scope: 'Panel personalizado con clientes, pedidos y reportes básicos.' },
  custom: { title: 'Aplicación personalizada', range: [12000, 20000], included: ['database', 'auth'], scope: 'Aplicación a medida para los flujos acordados, con base de datos y acceso si corresponde.' },
  automation: { title: 'Automatización', range: null, included: [], scope: 'Revisión de tareas repetitivas, herramientas actuales y reglas del flujo.' },
  integration: { title: 'Integración de sistemas', range: null, included: ['api'], scope: 'Revisión de sistemas, accesos y datos que deben intercambiar.' },
  other: { title: 'Otro', range: null, included: [], scope: 'Revisión de la necesidad, prioridades y alcance inicial.' },
} satisfies Record<string, ProjectRule>
export type ProjectType = keyof typeof projectRules
export function projectRule(type: ProjectType): ProjectRule { return projectRules[type] }

export const featureRelations: Partial<Record<FeatureId, FeatureId[]>> = {
  dashboard: ['auth', 'database'],
  auth: ['database'],
  inventory: ['database'],
  customers: ['database'],
}
export const featureConflicts: Partial<Record<ProjectType, Partial<Record<FeatureId, string>>>> = {
  landing: { payments: 'Una pasarela de pago suele requerir un catálogo o una aplicación. Se revisará el alcance.' },
}
export const pricing = [
  { title: 'Landing Page', price: projectRules.landing.range[0], type: 'landing', description: 'Una página enfocada en generar contactos.', icon: 'Globe', items: ['Una landing profesional', 'Diseño adaptable', 'Integración con WhatsApp', 'Sección de contacto', 'SEO básico', 'Configuración de publicación'] },
  { title: 'Página Empresarial', price: projectRules.business.range[0], type: 'business', description: 'Dale a tu negocio una presencia profesional.', icon: 'Building2', items: ['Hasta cinco secciones o equivalente', 'Diseño personalizado y adaptable', 'Presentación de servicios', 'Formulario de contacto', 'SEO básico', 'Configuración de publicación'] },
  { title: 'Catálogo Digital', price: projectRules.catalog.range[0], type: 'catalog', description: 'Organiza tus productos y recibe pedidos.', icon: 'ShoppingBag', items: ['Presentación de productos', 'Categorías', 'Búsqueda y filtros', 'Pedidos por WhatsApp', 'Optimización para celular'] },
  { title: 'Sistema de Gestión', price: projectRules.admin.range[0], type: 'admin', description: 'Organiza el trabajo diario en un solo lugar.', icon: 'LayoutDashboard', items: ['Panel administrativo a medida', 'Gestión de clientes y pedidos', 'Reportes básicos', 'Base de datos según el alcance'] },
  { title: 'Aplicación Personalizada', price: projectRules.custom.range[0], type: 'custom', description: 'Resuelve necesidades específicas de tu operación.', icon: 'Layers', items: ['Desarrollo para tu negocio', 'Funcionalidades a medida', 'Base de datos', 'Autenticación cuando se requiera', 'Integración de APIs según alcance'] },
  { title: 'Mantenimiento', price: 500, type: 'other', description: 'Mantén tu sitio o aplicación al día.', icon: 'LifeBuoy', items: ['Actualizaciones menores', 'Soporte técnico', 'Correcciones dentro del alcance acordado'], monthly: true },
] as const
export const pricingDisclaimer = 'Precios iniciales en MXN. La cotización final depende del alcance, funcionalidades y características de cada proyecto. Dominio, hosting, licencias y servicios externos se cotizan por separado cuando corresponda.'
