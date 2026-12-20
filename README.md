# RY Creative

Web de un estudio boutique de software e identidad visual. La interfaz activa está en español y
está construida con React, Vite y Tailwind CSS.

## Desarrollo

```sh
npm install
npm run dev
npm run lint
npm run build
```

El build genera HTML estático de la página principal con React Server Rendering y después
lo hidrata en el navegador para conservar la interactividad. Publica el contenido de `dist/`;
el servidor de desarrollo (`npm run dev`) sigue usando renderizado del lado del cliente.

## Antes de publicar

- Busca los marcadores de datos pendientes en `src/`, `public/` e `index.html`.
- Completa y revisa los textos legales con un profesional.
- El formulario utiliza el formato de Netlify Forms y un honeypot. En desarrollo local no envía
  mensajes; comprueba el envío después de desplegarlo en un proveedor compatible.
- El selector muestra inglés como “Pronto”; ahora mismo no existe una traducción activa.
- El favicon ya está en `public/favicon.svg`. [TODO: preparar una imagen Open Graph real y añadir
  su URL a los metadatos]
