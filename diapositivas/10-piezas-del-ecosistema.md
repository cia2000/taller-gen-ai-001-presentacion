---
layout: diapositiva
id: piezas-del-ecosistema
permalink: /diapositivas/10-piezas-del-ecosistema/
title: Las piezas no son lo mismo
eyebrow: 03 · MODELOS DE LENGUAJE
---
{% capture cuerpo %}
Cuando usamos un asistente de IA intervienen distintas piezas:

- **Aplicación:** la interfaz con la que conversamos.
- **Modelo:** el sistema que procesa el contexto y genera una respuesta.
- **Servicio de acceso:** proporciona acceso al modelo y procesa las peticiones.
- **Herramientas y entorno:** aportan información o permiten realizar acciones, si están disponibles.
{% endcapture %}
{% assign cuerpo_html = cuerpo | markdownify %}
{% include ecosistema.html body=cuerpo_html %}
