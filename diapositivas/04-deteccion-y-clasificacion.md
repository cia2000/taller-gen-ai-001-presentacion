---
layout: diapositiva
id: ejemplo-deteccion-clasificacion
permalink: /diapositivas/04-deteccion-y-clasificacion/
title: IA que detecta y clasifica
eyebrow: EJEMPLO · VISIÓN POR COMPUTADOR
video_id: SYSVqG1Kt2I
video_titulo: Detección y selección de productos en una estantería
---
{% capture cuerpo %}
1. **YOLO 11** detecta los productos de la estantería.
2. **ResNet-18** clasifica las detecciones para seleccionar los ejemplares del producto buscado.

El sistema analiza imágenes y selecciona productos: **no genera contenido**.
{% endcapture %}
{% assign cuerpo_html = cuerpo | markdownify %}
{% include video.html body=cuerpo_html %}
