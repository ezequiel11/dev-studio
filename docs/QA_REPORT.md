# Verificación de Version 1

## Instalación y build

Se instaló con `npm ci` en Node.js 24 y npm 11. Se verificó también una instalación desde el contenido versionado en un directorio limpio. Pasaron `npm run lint`, `npm run typecheck` y `npm run build`. La salida estática quedó en `dist`. El JavaScript principal pesó aproximadamente 119 kB con gzip y la hoja de estilos 12 kB con gzip.

La compilación con un dominio de prueba, en una copia aislada, generó enlaces sociales absolutos, la etiqueta canónica, `robots.txt` y `sitemap.xml`. La configuración entregada conserva el dominio vacío.

## Pruebas automatizadas

| Prueba | Resultado |
| --- | --- |
| Vitest y Testing Library | 12 aprobadas |
| Playwright con Chromium | 13 aprobadas |
| `npm audit` | 0 vulnerabilidades reportadas por npm al ejecutar la revisión |

Se verificaron los rangos, las funciones incluidas y dependientes, las solicitudes que requieren evaluación, las validaciones, la navegación, el diálogo, el menú móvil, el contacto, la cotización completa y la copia del resumen. Los enlaces de WhatsApp y correo se verificaron con configuración ficticia interceptada en el navegador, sin abrir los servicios ni enviar mensajes.

## Revisión visual

Se capturó y revisó Chromium en anchos de 320, 375, 390, 430, 768, 1024, 1440 y 1920 px. Se corrigió un desbordamiento del portafolio a 320 px y se comprobó que ninguno de los ocho anchos tuviera desplazamiento horizontal. Se generaron capturas de portada para todos los anchos y de página completa, portafolio y cotizador para 390 y 1440 px. Se revisaron indicadores de foco, cierre con Escape, flujo por teclado y reducción de movimiento.

## Lighthouse

Medición de Lighthouse 13.9 en Chromium sobre el build de producción servido localmente. Los valores de laboratorio pueden variar según el equipo y la red.

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| Móvil | 97 | 100 | 100 | 100 |
| Escritorio | 100 | 100 | 100 | 100 |

Se corrigió una discrepancia entre el texto visible y el nombre accesible de los enlaces de cotización de servicios. El LCP fue de 0.8 s en móvil y 0.2 s en escritorio en esta medición. Estas auditorías cubren la página inicial y las comprobaciones automatizadas del navegador. Quedan fuera las pruebas con lectores de pantalla reales, la certificación WCAG y la medición en producción.

## Seguridad y privacidad

Se inspeccionaron el manifiesto, el lockfile, el registro npm, los remotos Git, los archivos incluidos, el código, los recursos de marca y la salida compilada. La búsqueda de patrones de credenciales y referencias corporativas relevantes no encontró coincidencias. Los datos ilustrativos son ficticios. Los formularios mantienen el texto en memoria durante la sesión y requieren una acción explícita para copiar o abrir un canal.

## Pendientes de salida

Configurar WhatsApp comercial, correo y dominio. Revisar el aviso de privacidad antes de recibir solicitudes reales. La integración de GitHub no tuvo permiso de crear el repositorio privado y no se efectuaron el push ni el despliegue en Vercel.
