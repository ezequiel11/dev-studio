# Configuración del negocio

| Ajuste | Archivo | Edición |
| --- | --- | --- |
| Nombre, propietario, ubicación y descripción | `src/config/business.ts` | Actualiza los campos de marca y el texto comercial. El nombre se usa en cabecera, pie y metadatos. |
| WhatsApp | `src/config/business.ts` | Coloca el número comercial completo con código de país. Para México, inicia con `52` seguido de los diez dígitos. Usa solo dígitos. |
| Correo | `src/config/business.ts` | Escribe una dirección comercial válida. El enlace abre el cliente de correo. |
| Dominio | `src/config/business.ts` | Escribe el origen HTTPS completo, por ejemplo `https://tudominio.mx`. Genera URL canónica, vínculos sociales absolutos y sitemap en el siguiente build. |
| Redes y GitHub | `src/config/business.ts` | Agrega enlaces públicos confirmados. Una cadena vacía oculta el enlace de GitHub. |
| Servicios y preguntas | `src/config/services.ts`, `src/config/faq.ts` | Edita beneficios, tipos de proyecto, funciones preseleccionadas y respuestas en español. |
| Tarifas y alcance | `src/config/pricing.ts` | Cambia rangos base, funciones incluidas, cargos adicionales y estimaciones de entrega. |
| Portafolio | `src/config/projects.ts` | Registra proyectos personales con problema, solución, beneficios, funciones y tecnologías. Agrega su vista en la composición del portafolio y marca los datos ilustrativos. |
| Logotipos y recursos | `public/`, `src/config/business.ts` | Sustituye SVG, favicon, ícono Apple y el PNG de redes de 1200 × 630 px. Actualiza el texto de marca de las imágenes al cambiar el nombre. |

`projectRules` define mínimos y máximos en MXN para el alcance base. `features` define rangos adicionales. `null` significa que el costo requiere evaluación. `featureRelations` agrega dependencias y `featureConflicts` describe combinaciones que requieren revisar el alcance. Las funciones del alcance base y sus dependencias quedan incluidas una sola vez. El tiempo orientativo aparece solo cuando se define para la base y la solicitud conserva ese alcance. El precio mensual de mantenimiento se configura en `pricing`.

Después de modificar datos, ejecuta las pruebas y compila. Verifica los enlaces en una vista previa con mensajes de prueba. Configura únicamente canales y perfiles personales dirigidos al negocio. La privacidad debe revisarse con el propietario si cambia la forma de recibir, usar o conservar los datos.
