---
layout: diapositiva
id: que-es-codex
permalink: /diapositivas/20-que-es-codex/
title: ¿Qué es Codex?
eyebrow: 06 · CODEX
---
{% capture cuerpo %}
**Codex** es una familia de experiencias y componentes de OpenAI para delegar tareas a un agente, especialmente en desarrollo de software.

Según el entorno y los permisos disponibles, puede ayudar a:

- Explorar archivos y comprender un proyecto.
- Proponer o realizar cambios.
- Ejecutar comprobaciones y presentar los resultados.

No es solo un modelo ni una interfaz: combina un agente, herramientas y un entorno de trabajo.
{% endcapture %}
{% assign cuerpo_html = cuerpo | markdownify %}
{% include codex.html body=cuerpo_html %}
