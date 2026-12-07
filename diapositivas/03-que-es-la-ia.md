---
layout: diapositiva
id: inteligencia-artificial
permalink: /diapositivas/03-que-es-la-ia/
title: ¿Qué entendemos por inteligencia artificial?
eyebrow: 01 · INTELIGENCIA ARTIFICIAL
---
{% capture cuerpo %}
Sistemas capaces de realizar tareas como:

- **Percibir:** reconocer voz o imágenes.
- **Predecir y clasificar:** detectar correo no deseado o anticipar una demanda.
- **Recomendar o decidir:** proponer contenidos o apoyar una decisión.

**No toda la inteligencia artificial genera contenido.**
{% endcapture %}
{% assign cuerpo_html = cuerpo | markdownify %}
{% include contenido.html body=cuerpo_html %}
