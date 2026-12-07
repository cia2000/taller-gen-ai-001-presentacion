# Presentación: de la IA a los agentes

Presentación web para una charla de 90 minutos. Este repositorio es **público**: incluye únicamente contenidos destinados a compartirse.

La audiencia está formada por profesionales de distintas áreas, no necesariamente desarrolladores. Se priorizan ejemplos comprensibles y relevantes para diferentes profesiones; los conceptos técnicos se explican sin presuponer experiencia en programación.

## Estructura

- `index.md`: contenido de la diapositiva de prueba, escrito en Markdown y propiedades YAML.
- `_layouts/diapositiva.html`: estructura HTML compartida.
- `_includes/portada.html`: plantilla de portada.
- `_includes/idea-central.html`: plantilla para una pregunta o idea destacada.
- `_includes/contenido.html`: plantilla base para futuras diapositivas de contenido.
- `_includes/video.html`: plantilla para contenido acompañado de un vídeo de YouTube.
- `_includes/comparacion.html`: plantilla para comparar dos ideas.
- `_includes/contexto-interactivo.html`: simulación ilustrativa de los turnos y la ventana de contexto.
- `_includes/ecosistema.html`: explicación y figura de las piezas de un asistente.
- `_includes/bucle-agentico.html`: esquema del ciclo de un agente.
- `_includes/harness.html`: introducción visual al harness agéntico.
- `_includes/harness-en-accion.html`: ejemplo de colaboración de las piezas del harness.
- `_includes/demo-pdf-obsidian.html`: guion visual de la demostración con PDF y Obsidian.
- `_includes/recorrido-completo.html` y `_includes/preguntas.html`: resumen y cierre de la charla.
- `_includes/codex.html`: contenido de Codex con el símbolo de OpenAI.
- `_includes/alternativas-codex.html`: ejemplos de otras herramientas con capacidades agénticas.
- `_includes/alternativas-economicas.html`: opciones de modelos, agentes y servicios del ecosistema chino.
- `_includes/alternativas-gratuitas.html`: opciones con acceso o modelos gratuitos sujetos a condiciones.
- `_data/diapositivas.yml`: orden, identificadores y rutas de las diapositivas.
- `diapositivas/`: contenido de las diapositivas posteriores a la portada.
- `assets/css/presentacion.css` y `assets/js/presentacion.js`: estilos y controles.

GitHub Pages procesa Markdown y plantillas con Jekyll. Los cambios se publican desde la raíz de la rama `main`. La presentación contiene veintinueve diapositivas y permite navegar entre ellas.

Para añadir una diapositiva, definir un `id` y un `permalink` en su archivo y añadir ese identificador y ruta a `_data/diapositivas.yml` en la posición deseada. El contador y los destinos anterior y siguiente se calculan a partir de esa lista; los botones sin destino se muestran desactivados. Las rutas se ajustan a la dirección base de GitHub Pages.

## Material 3 y funcionamiento sin conexión

Se usan tokens de color de Material 3 y el botón de Material Web `@material/web` 2.3.0, cargado desde jsDelivr (`esm.run`). El resto del diseño es CSS propio, no un tema completo proporcionado por la biblioteca. Material Web está en modo de mantenimiento.

El contenido y los estilos principales son locales. Si falla la carga de Material Web, se conserva un botón HTML nativo para pantalla completa; esta función depende también de la compatibilidad del navegador. La impresión desde el navegador proporciona una opción de respaldo, aunque el PDF resultante debe revisarse.

Los vídeos incrustados requieren conexión y cargan contenido de YouTube mediante `youtube-nocookie.com`. Un vídeo oculto no aparece en búsquedas normalmente, pero cualquier persona con su enlace puede verlo y compartirlo; su identificador queda visible en el código público de la presentación. La reproducción también depende de que el propietario permita la inserción.

El archivo `assets/imagenes/openai-blossom-blanco.svg` procede del [paquete oficial de logos de OpenAI](https://cdn.openai.com/brand/openai-logos.zip). El símbolo pertenece a OpenAI y su uso está sujeto a sus [directrices de marca](https://openai.com/brand/); su presencia identifica al proveedor y no implica patrocinio ni colaboración.

Alternativas de la diapositiva 21: documentación oficial de [Claude Code](https://code.claude.com/docs/en/overview), [GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent), [OpenCode](https://opencode.ai/docs/) y [Gemini CLI](https://geminicli.com/docs/), consultada el 7 de diciembre de 2026. La disponibilidad de Gemini CLI depende de la cuenta; su documentación indica que las cuentas sin pago y Google One pasaron a Antigravity CLI.

Opciones de la diapositiva 22, documentación oficial consultada el 7 de diciembre de 2026: [modelos y precios de DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [Kimi Code](https://www.kimi.com/code/docs/en/), [Qwen Code](https://www.alibabacloud.com/help/en/model-studio/qwen-code) y [GLM Coding Plan](https://docs.z.ai/devpack/overview). No son productos equivalentes: se distinguen modelos, agentes y servicios. Las cuotas y el acceso pueden cambiar; no se ha realizado una comparación de costes por tarea ni se ha probado cada opción.

Acceso gratuito de la diapositiva 23, consultado el 7 de diciembre de 2026: [planes de GitHub Copilot](https://github.com/features/copilot/plans), [modelos de OpenCode](https://opencode.ai/docs/console/models/), [modelos gratuitos de Cline](https://docs.cline.bot/getting-started/free-models) y [planes de Google Antigravity](https://antigravity.google/pricing/). Las cuotas y el acceso pueden cambiar; no se han probado estas opciones para la charla.

## Vista previa

Para procesar las plantillas en local se necesita Jekyll. Desde la raíz del repositorio, con Jekyll ya instalado, ejecutar `jekyll serve` y abrir la dirección indicada. No basta con abrir `index.md` directamente en el navegador.

Referencia: [Material Web](https://github.com/material-components/material-web).
