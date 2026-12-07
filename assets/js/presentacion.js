const boton = document.querySelector('.pantalla-completa');
const navegacion = document.querySelectorAll('.navegacion');
let material;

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

if (boton && document.documentElement.requestFullscreen) {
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
  document.addEventListener('fullscreenchange', () => {
    actualizarControl(boton);
    if (material) actualizarControl(material);
  });
}

for (const control of navegacion) {
  control.addEventListener('click', () => {
    if (control.dataset.destino) window.location.assign(control.dataset.destino);
  });
}

// Material Web mejora el control cuando está disponible; el botón nativo sigue
// funcionando si falla la red o el navegador no admite el componente.
try {
  await import('https://esm.run/@material/web@2.3.0/button/outlined-button.js');
  if (boton && !boton.hidden) {
    material = document.createElement('md-outlined-button');
    material.classList.add('control-material');
    actualizarControl(material);
    material.addEventListener('click', () => boton.click());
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
