---
layout: diapositiva
id: que-es-un-llm
permalink: /diapositivas/07-que-es-un-llm/
title: ¿Qué es un LLM?
eyebrow: 03 · MODELOS DE LENGUAJE
---
{% capture texto %}
**LLM** (*Large Language Model*): modelo de lenguaje de gran tamaño.

- Procesa y genera secuencias de texto.
- Genera sucesivos fragmentos de texto —**tokens**— a partir del contexto disponible.
- Puede ayudar a explicar, resumir, transformar información o generar código.
{% endcapture %}
{% capture cuerpo %}
{{ texto | markdownify }}
<div class="flujo" aria-label="Contexto, modelo de lenguaje, respuesta">
  <span>Contexto</span><span class="flujo__flecha" aria-hidden="true">→</span>
  <span>Modelo de lenguaje</span><span class="flujo__flecha" aria-hidden="true">→</span>
  <span>Respuesta</span>
</div>
{% endcapture %}
{% include contenido.html body=cuerpo %}
