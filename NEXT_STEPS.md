# Próximos pasos / pendientes

Mantén este archivo actualizado al final de cada sesión. Úsalo como checklist para el siguiente bloque de trabajo.

## Sesión 2026-12-29

- [x] Prototipo local sin animación inicial. Comprobados 320, 390, 768 y 1440 px en ES y EN, lint y exportación.
- [ ] Validar las ilustraciones conceptuales de Chill-n-Go y EKA, el orden de los proyectos y el diseño de las páginas de detalle antes de publicar.
- [ ] Incorporar el CV cuando esté disponible en public/cv.pdf. Mientras tanto la portada enlaza a proyectos.

- [x] Cambiar la rama predeterminada a `main`, actualizar About y README, validar Next.js 16.5.3 con Node 24, npm ci, lint, exportación y auditoría local.
- [x] Mantener el contenido actual por decisión del autor. Las ideas de contenido de abajo quedan para consideración futura.
- [x] Despliegue de Pages verificado (HTTP 200 en inglés). Dependabot pasó de 70 alertas abiertas a 0.
- [ ] Mantener rutas en `app` y UI compartida en `components/ui`. Probar que cambiar idioma conserve el slug del caso.
- [ ] Agrupar proyectos, casos y diagramas en un módulo cuando se rediseñe esa sección. Validar correspondencia de slugs y traducciones durante el build.
- [x] Prototipar la portada personal de Graham McDonnell y los casos modulares de S25 Studio, elegidos por los cuatro modelos de entre cinco referencias de [Inspora](https://www.inspora.design/websites). Revisar móvil y escritorio en ambos idiomas antes de implementar.
- [ ] Revisar ESLint 10 cuando eslint-plugin-react declare compatibilidad.

## Contenido y data

- Completar métricas/impacto reales en `lib/data/case-studies.ts` (EKA, Chill-n-Go, Glooko, CMS & Search, Pluriza, IDI).
- Evaluar si `domain` y `type` en proyectos/casos deben traducirse o quedarse en ES; ajustar a `{ es, en }` si se requieren en inglés.
- Redactar contenido inicial para `app/blog` (al menos un post o placeholder descriptivo).
- Revisar la nueva entrada `CMS & Search APIs` (Fullstack Labs) en projects/case-studies y ajustar copy si hace falta.

## Tooling y build

- Probar `components/lang-redirect` con `navigator.language` variado (es-419, en-US, locales desconocidos) en export estático para asegurar que la redirección funciona sin loops ni 404.

## UX/UI

- Revisar fondo actual (blobs + grid) y ajustar opacidad/densidad si es necesario.
- Verificar imagen `public/me.png` en About: tamaño, blur y ring en dispositivos móviles.
- Evaluar si conviene agregar sección “Playground” en home consumiendo `lib/data/playground.ts` para mayor visibilidad.
- Definir paleta/typography finales y mapeo de componentes -> shadcn/Tailwind antes del rediseño.

## Monetización

- Validar que el script de AdSense cargue correctamente en `app/layout.tsx` tras `next export` y que no genere CLS ni bloqueos de render en la build estática.

## Deploy

- Verificar redirección `/ -> /es`/`/en` en GitHub Pages (static export).

- [x] Prototipo servido en http://127.0.0.1:3000/es con respuesta HTTP 200. El símbolo y el nudo son SVG estáticos.
- [x] Logo ://, nudo con rotación por cursor, arrastre y teclado, y triángulo de Penrose estático en el pie. Verificados cursor, arrastre y reinicio en Chromium.
- [ ] Validar el gesto de arrastre en un teléfono físico y revisar el isotipo antes de publicar.

- [x] Restaurado el triángulo original en `components/penrose.tsx`. Seguimiento continuo del cursor con recorrido de 1.2 radianes en `components/knot.tsx`.

- [x] Penrose con solapamiento cíclico, extremos ocultos y luz periódica por cara. Revisar contraste del interior en móvil.

- [x] Sustituir los anillos del Penrose por el rayado uniforme del boceto. Añadido sombreado por cara sin cambiar el rayado.

- [x] Nudo con radio 42 y visibilidad por arco. Revisadas cuatro orientaciones, arrastre y reinicio en Chromium.
- [ ] Comprobar fluidez del nudo en dispositivos móviles.

- [x] Ajustado el radio del nudo a 52 y separadas las ramas. Revisadas cuatro orientaciones con el nuevo grosor.

- [x] Añadida Matr a Playground con enlace externo a /PlanEstudios/.
