---
layout: diapositiva
id: que-es-un-agente
permalink: /diapositivas/13-que-es-un-agente/
title: ¿Qué es un agente?
eyebrow: 04 · AGENTES
---
{% capture cuerpo %}
Un sistema que, para alcanzar un **objetivo**, puede:

- Interpretar la tarea y elegir o proponer pasos.
- Utilizar las herramientas que tiene disponibles.
- Observar los resultados y decidir cómo continuar.
- Preguntar, detenerse o presentar el resultado para revisión.

Por ejemplo: consultar varios documentos y preparar un informe con sus puntos comunes.
{% endcapture %}
{% assign cuerpo_html = cuerpo | markdownify %}
{% include contenido.html body=cuerpo_html %}
