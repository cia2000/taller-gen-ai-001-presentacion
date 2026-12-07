const botonesPantallaCompleta = document.querySelectorAll('.pantalla-completa');
const navegacion = document.querySelectorAll('.navegacion');
const botonesMaterialPantallaCompleta = [];

const iconos = {
  entrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
  salir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h5V4M15 4v5h5M20 15h-5v5M9 20v-5H4"/></svg>',
};

function actualizarControl(control) {
  const activa = Boolean(document.fullscreenElement);
  const etiqueta = activa ? 'Salir de pantalla completa' : 'Pantalla completa';
  control.setAttribute('aria-label', etiqueta);
  control.setAttribute('title', etiqueta);
  control.innerHTML = activa ? iconos.salir : iconos.entrar;
}

if (botonesPantallaCompleta.length && document.documentElement.requestFullscreen) {
  for (const boton of botonesPantallaCompleta) {
    actualizarControl(boton);
    boton.hidden = false;
    boton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.warn('No se pudo cambiar el modo de pantalla completa.', error);
    }
    });
  }
  document.addEventListener('fullscreenchange', () => {
    for (const boton of botonesPantallaCompleta) actualizarControl(boton);
    for (const boton of botonesMaterialPantallaCompleta) actualizarControl(boton);
  });
}

for (const control of navegacion) {
  control.addEventListener('click', () => {
    if (control.dataset.destino) window.location.assign(control.dataset.destino);
  });
}

const simulacion = document.querySelector('[data-simulacion-contexto]');
if (simulacion) {
  const turnos = [
    {
      titulo: 'Turno 1 · Planteamos la tarea',
      mensajes: [
        ['Contexto inicial', 'Información sobre una reunión, sus participantes y las notas tomadas.'],
        ['Petición', '«Resume la reunión en cinco puntos».'],
        ['Respuesta', 'Resumen con las ideas principales.'],
      ],
      segmentos: [['inicial', 320], ['peticion', 80], ['respuesta', 120]],
      estado: 'El primer intercambio ocupa parte de la ventana.',
    },
    {
      titulo: 'Turno 2 · Pedimos más detalle',
      mensajes: [
        ['Petición', '«¿Qué decisiones se tomaron y quién es responsable?».'],
        ['Respuesta', 'Lista de decisiones y responsables identificados.'],
      ],
      segmentos: [['inicial', 320], ['peticion', 80], ['respuesta', 120], ['peticion', 110], ['respuesta', 130]],
      estado: 'Para continuar, la aplicación puede volver a enviar parte o toda la conversación anterior.',
    },
    {
      titulo: 'Turno 3 · El contexto supera el límite',
      mensajes: [
        ['Petición', '«Organiza las tareas pendientes y sus plazos en una tabla».'],
        ['Respuesta', 'Propuesta de tabla con tareas, responsables y plazos.'],
      ],
      segmentos: [['inicial', 320], ['peticion', 80], ['respuesta', 120], ['peticion', 110], ['respuesta', 130], ['peticion', 120], ['respuesta', 150]],
      estado: 'Se supera el límite en 30 tokens. Según la aplicación, puede recortarse o resumirse el historial, limitarse la respuesta o producirse un error.',
    },
  ];
  const capacidad = 1000;
  const anterior = simulacion.querySelector('[data-paso-anterior]');
  const siguiente = simulacion.querySelector('[data-paso-siguiente]');
  let paso = 0;

  function mostrarTurno() {
    const turno = turnos[paso];
    const total = turno.segmentos.reduce((suma, segmento) => suma + segmento[1], 0);
    simulacion.querySelector('[data-turno-titulo]').textContent = turno.titulo;
    simulacion.querySelector('[data-turno-paso]').textContent = `0${paso + 1} / 0${turnos.length}`;
    const mensajes = simulacion.querySelector('[data-turno-mensajes]');
    mensajes.replaceChildren(...turno.mensajes.map(([etiqueta, texto]) => {
      const p = document.createElement('p');
      const nombre = document.createElement('strong');
      nombre.textContent = `${etiqueta}: `;
      p.append(nombre, document.createTextNode(texto));
      return p;
    }));
    simulacion.querySelector('[data-tokens]').textContent = `${total.toLocaleString('es-ES')} / ${capacidad.toLocaleString('es-ES')}`;
    const barra = simulacion.querySelector('[data-barra]');
    barra.setAttribute('aria-label', `${total} de ${capacidad} tokens; ${Math.max(0, total - capacidad)} por encima del límite`);
    let disponible = capacidad;
    barra.replaceChildren(...turno.segmentos.map(([tipo, cantidad]) => {
      const segmento = document.createElement('span');
      segmento.className = `segmento segmento--${tipo}`;
      segmento.style.width = `${Math.min(cantidad, disponible) / capacidad * 100}%`;
      disponible = Math.max(0, disponible - cantidad);
      return segmento;
    }));
    const estado = simulacion.querySelector('[data-estado]');
    estado.textContent = turno.estado;
    estado.classList.toggle('simulacion__estado--exceso', total > capacidad);
    anterior.disabled = paso === 0;
    siguiente.disabled = paso === turnos.length - 1;
  }

  anterior.addEventListener('click', () => { if (paso > 0) { paso--; mostrarTurno(); } });
  siguiente.addEventListener('click', () => { if (paso < turnos.length - 1) { paso++; mostrarTurno(); } });
  mostrarTurno();
  simulacion.querySelector('.simulacion__botones').hidden = false;
}

// Material Web mejora el control cuando está disponible; el botón nativo sigue
// funcionando si falla la red o el navegador no admite el componente.
try {
  await import('https://esm.run/@material/web@2.3.0/button/outlined-button.js');
  for (const boton of botonesPantallaCompleta) {
    if (boton.hidden) continue;
    const material = document.createElement('md-outlined-button');
    material.classList.add('control-material');
    actualizarControl(material);
    material.addEventListener('click', () => boton.click());
    botonesMaterialPantallaCompleta.push(material);
    boton.hidden = true;
    boton.after(material);
  }
  for (const control of navegacion) {
    const mejora = document.createElement('md-outlined-button');
    mejora.classList.add('control-material');
    mejora.setAttribute('aria-label', control.getAttribute('aria-label'));
    mejora.title = control.title;
    mejora.innerHTML = control.innerHTML;
    mejora.disabled = control.disabled;
    mejora.addEventListener('click', () => control.click());
    control.hidden = true;
    control.after(mejora);
  }
} catch (error) {
  console.warn('Material Web no está disponible; se utiliza el control nativo.', error);
}
