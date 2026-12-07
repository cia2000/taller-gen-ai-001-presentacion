---
layout: diapositiva
id: autonomia-con-limites
permalink: /diapositivas/19-autonomia-con-limites/
title: Autonomía con límites
eyebrow: 05 · HARNESS AGÉNTICO
---
{% capture cuerpo %}
Antes de delegar una tarea, conviene definir:

- **Alcance:** qué información puede consultar y qué puede modificar.
- **Permisos:** qué herramientas y servicios puede utilizar.
- **Aprobaciones:** qué acciones necesitan autorización.
- **Comprobaciones:** cómo evaluaremos el resultado.
- **Parada:** cuándo debe preguntar o detenerse.

Una instrucción orienta al agente, pero no sustituye un control técnico ni la revisión humana.
{% endcapture %}
{% assign cuerpo_html = cuerpo | markdownify %}
{% include contenido.html body=cuerpo_html %}
