import { pricing } from './pricing'

export const faq = [
  ['¿Cuánto cuesta una página web?', `Una landing page parte de $${pricing[0].price.toLocaleString('en-US')} MXN y una página empresarial de $${pricing[1].price.toLocaleString('en-US')} MXN. El monto final depende de las secciones, las integraciones y el contenido que necesites.`],
  ['¿Cuánto tiempo tarda el desarrollo?', 'El tiempo depende del alcance y de cuándo se tenga listo el contenido. La propuesta incluye una estimación con las etapas y dependencias del proyecto.'],
  ['¿Necesito contratar un dominio?', 'Si quieres que tu sitio tenga una dirección propia, necesitas un dominio. Si ya tienes uno, podemos revisar cómo conectarlo. Su costo se cotiza por separado cuando corresponde.'],
  ['¿Mi página funcionará en celulares?', 'Sí. El diseño se adapta a celulares, tabletas y pantallas de escritorio.'],
  ['¿Puedo solicitar cambios después de la entrega?', 'Sí. Podemos evaluar los cambios y acordar su alcance o incorporarlos a un plan de mantenimiento.'],
  ['¿Puedo administrar mis productos?', 'Sí. Si necesitas actualizar productos por tu cuenta, podemos incluir una herramienta de administración en el alcance.'],
  ['¿Puedes desarrollar un sistema para mi negocio?', 'Sí. Revisamos cómo trabajas y qué necesitas controlar para proponer un sistema a tu medida.'],
  ['¿Puedo integrar WhatsApp?', 'Sí. Podemos agregar acceso directo, mensajes preparados para cotizaciones o pedidos desde un catálogo. Las automatizaciones se revisan según el alcance.'],
  ['¿Ofreces mantenimiento?', 'Sí. Podemos acordar un plan de soporte, actualizaciones y ajustes menores según las necesidades del proyecto.'],
  ['¿Cómo se realizan los pagos?', 'La propuesta especifica el importe, los métodos y el calendario de pagos que podemos acordar para tu proyecto.'],
  ['¿Trabajas con clientes de todo México?', 'Sí. Podemos realizar las reuniones, revisiones y entregas a distancia en todo México.'],
  ['¿Puedo solicitar una cotización sin compromiso?', 'Sí. Puedes usar el cotizador para una primera estimación y compartir tus requisitos cuando tengas listos los detalles.'],
] as const
