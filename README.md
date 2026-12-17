# Ezequiel Dev Studio

Sitio comercial en español de México para presentar servicios de desarrollo, mostrar proyectos y preparar cotizaciones. Los importes se muestran en MXN. El sitio funciona como aplicación estática.

## Requisitos y comandos

Usa Node.js 22.12 o posterior y npm.

| Tarea | Comando |
| --- | --- |
| Instalar dependencias | `npm ci` |
| Desarrollo | `npm run dev` |
| Estilo y errores comunes | `npm run lint` |
| Tipos | `npm run typecheck` |
| Pruebas unitarias y de componentes | `npm run test` |
| Instalar Chromium de Playwright | `npx playwright install chromium` |
| Pruebas de navegador | `npm run test:e2e` |
| Compilar | `npm run build` |
| Revisar el build | `npm run preview` |

Para usar un Chromium compatible ya instalado, ejecuta `CHROMIUM_PATH=/ruta/a/chromium npm run test:e2e`.

## Arquitectura

React y TypeScript estricto construyen la interfaz. Vite compila el sitio, Tailwind CSS aporta sus utilidades y `src/styles.css` concentra el sistema visual. Lucide proporciona iconos y Motion anima la entrada de la demostración respetando la preferencia de movimiento reducido. Inter y Manrope se sirven localmente con licencia OFL a través de Fontsource.

- `src/App.tsx` integra las secciones y coordina la selección de servicios y los detalles de proyectos.
- `src/components/` contiene navegación, formularios, diálogo y demostraciones.
- `src/quote.ts` contiene la estimación, validaciones y generación de mensajes y enlaces.
- `src/config/` contiene la información editable del negocio.
- `vite.config.ts` genera metadatos y archivos SEO a partir de la configuración.
- `public/` contiene los recursos de marca. `tests/` cubre reglas, componentes y flujos de navegador.

## Personalización y publicación

Edita los datos de identidad, el WhatsApp, el correo y el dominio en `src/config/business.ts`. Ajusta los importes y alcances en `src/config/pricing.ts` y los ejemplos en `src/config/projects.ts`. Las rutas de marca se configuran en `business.brand`. [Guía de configuración](docs/BUSINESS_CONFIGURATION.md).

Para publicar en Vercel, importa el repositorio personal y usa el preset **Vite**, el comando `npm run build` y el directorio `dist`. Configura tu dominio en Vercel y vuelve a compilar con el origen final en `business.domain`. [Guía de publicación](docs/DEPLOYMENT.md).

## Seguridad y límites

Los formularios preparan texto en memoria. La persona decide cuándo copiarlo o abrir un canal externo. Los enlaces de WhatsApp y correo pueden incluir el texto en su URL y el servicio que abre el enlace lo procesa. El código fuente de una aplicación estática es público para el visitante. Usa únicamente datos comerciales que quieras publicar y evita añadir credenciales o datos de clientes.

El cotizador calcula rangos orientativos para funciones configuradas. Integraciones, pasarelas y otros requisitos variables pueden requerir evaluación. Las demostraciones usan datos ficticios. El correo y WhatsApp quedan disponibles al configurar los datos comerciales. Mientras tanto, ambos formularios permiten copiar el resumen. La confirmación del alcance, el seguimiento comercial y el envío del mensaje ocurren fuera del sitio.

- [Decisión de diseño](docs/DESIGN_DECISIONS.md)
- [Resultados de QA](docs/QA_REPORT.md)
- [Evolución del producto](docs/ROADMAP.md)
