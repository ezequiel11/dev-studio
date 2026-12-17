# Publicación en Vercel

## Repositorio personal

El destino solicitado es `ezequiel11/dev-studio`. La integración disponible no pudo consultar ni crear ese repositorio. El código se preparó en la rama local `feature/dev-studio-v1`. Con acceso personal de escritura al repositorio privado, agrega `https://github.com/ezequiel11/dev-studio.git` como `origin` si falta y publica la rama con `git push -u origin feature/dev-studio-v1`. Si el remoto ya contiene historial, intégralo en una rama basada en la rama principal antes de abrir la solicitud de integración. Para un remoto vacío, establece primero una rama principal según el flujo personal del propietario y conserva la revisión antes de integrar el trabajo.

## Vista previa y producción

1. Confirma nombre comercial, canales de contacto y contenido del aviso de privacidad.
2. En el proyecto personal de Vercel importa el repositorio y selecciona **Vite**. Usa una versión de Node disponible que cumpla `package.json`.
3. Instala con `npm ci`, compila con `npm run build` y publica `dist`. `vercel.json` configura el preset, la salida y las cabeceras.
4. Revisa primero una vista previa de la rama. Comprueba enlaces de contacto con mensajes ficticios, accesibilidad básica y renderizado en celular.
5. Agrega el dominio en **Project Settings → Domains** y aplica los registros DNS que indique Vercel. Cambia `business.domain` al origen HTTPS público y recompila.
6. Con aprobación de producción, integra la rama mediante una solicitud de cambios o promociona el despliegue revisado. Comprueba HTTPS, metadatos, `/robots.txt` y `/sitemap.xml`.

Version 1 funciona sin variables de entorno. `dist` contiene recursos estáticos y puede revisarse localmente con `npm run preview`.
