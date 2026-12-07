# Presentación: de la IA a los agentes

Presentación web para una charla de 90 minutos. Este repositorio es **público**: incluye únicamente contenidos destinados a compartirse.

## Estructura

- `index.md`: contenido de la diapositiva de prueba, escrito en Markdown y propiedades YAML.
- `_layouts/diapositiva.html`: estructura HTML compartida.
- `_includes/portada.html`: plantilla de portada.
- `_includes/contenido.html`: plantilla base para futuras diapositivas de contenido.
- `assets/css/presentacion.css` y `assets/js/presentacion.js`: estilos y controles.

GitHub Pages procesa Markdown y plantillas con Jekyll. Los cambios se publican desde la raíz de la rama `main`. La presentación es todavía una prueba de una sola diapositiva, sin navegación entre diapositivas.

Los botones anterior y siguiente se muestran desactivados cuando no existe destino. Para habilitarlos, indicar en las propiedades YAML de cada página `anterior` o `siguiente` con la ruta correspondiente, por ejemplo `siguiente: /02/`. Las rutas se ajustan a la dirección base de GitHub Pages.

## Material 3 y funcionamiento sin conexión

Se usan tokens de color de Material 3 y el botón de Material Web `@material/web` 2.3.0, cargado desde jsDelivr (`esm.run`). El resto del diseño es CSS propio, no un tema completo proporcionado por la biblioteca. Material Web está en modo de mantenimiento.

El contenido y los estilos principales son locales. Si falla la carga de Material Web, se conserva un botón HTML nativo para pantalla completa; esta función depende también de la compatibilidad del navegador. La impresión desde el navegador proporciona una opción de respaldo, aunque el PDF resultante debe revisarse.

## Vista previa

Para procesar las plantillas en local se necesita Jekyll. Desde la raíz del repositorio, con Jekyll ya instalado, ejecutar `jekyll serve` y abrir la dirección indicada. No basta con abrir `index.md` directamente en el navegador.

Referencia: [Material Web](https://github.com/material-components/material-web).
