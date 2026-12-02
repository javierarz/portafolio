let activeTourFrame = null;
let isTourPlaying = true;
const names = { flota:'Inventario de flota', carga:'Carga académica', becas:'Becas y beneficios', marketing:'Contenido y campañas', hitos:'Seguimiento de hitos', actividades:'Actividades e inscripciones' };
const dialog = document.createElement('dialog');
dialog.className = 'tour-dialog';
dialog.innerHTML = `<div class="tour-modal"><header class="tour-toolbar"><div><strong id="tour-modal-title">Recorrido</strong><small>Recorrido visual con datos de ejemplo</small></div><div class="tour-controls"><button type="button" data-tour-control="previous" aria-label="Pantalla anterior">‹</button><button type="button" data-tour-control="toggle">Pausar</button><button type="button" data-tour-control="explore" aria-pressed="false">Explorar la aplicación</button><button type="button" data-tour-control="next" aria-label="Pantalla siguiente">›</button><button type="button" data-tour-control="close">Cerrar</button></div></header><div class="tour-frame-container"></div><footer class="tour-modal-footer"><span id="tour-status" aria-live="polite">Preparando recorrido…</span></footer></div>`;
document.body.append(dialog);
function tourCommand(action) { activeTourFrame?.contentWindow?.postMessage({type:'portfolio-tour-control', action}, '*'); }
document.addEventListener('click', event => {
  const button = event.target.closest('[data-tour]');
  if (button) {
    const key = button.dataset.tour;
    const frame = document.createElement('iframe');
    frame.title = `Recorrido animado: ${names[key]}`;
    frame.src = key === 'flota' ? 'recorridos/flota/index.html' : `recorridos/index.html?tour=${encodeURIComponent(key)}`;
    dialog.querySelector('.tour-frame-container').replaceChildren(frame);
    dialog.querySelector('#tour-modal-title').textContent = names[key];
    dialog.querySelector('#tour-status').textContent = 'Preparando recorrido…';
    activeTourFrame = frame;
    dialog.querySelector('[data-tour-control="explore"]').setAttribute('aria-pressed', 'false');
    dialog.querySelector('[data-tour-control="explore"]').textContent = 'Explorar la aplicación';
    isTourPlaying = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    dialog.querySelector('[data-tour-control="toggle"]').textContent = isTourPlaying ? 'Pausar' : 'Reproducir';
    dialog.showModal();
  }
  const control = event.target.closest('[data-tour-control]');
  if (!control) return;
  const action = control.dataset.tourControl;
  if (action === 'close') dialog.close();
  else if (action === 'explore') { const exploring = control.getAttribute('aria-pressed') !== 'true'; control.setAttribute('aria-pressed', String(exploring)); control.textContent = exploring ? 'Salir de exploración' : 'Explorar la aplicación'; if (exploring) { isTourPlaying = false; dialog.querySelector('[data-tour-control="toggle"]').textContent = 'Reproducir'; } tourCommand(exploring ? 'explore' : 'view'); }
  else if (action === 'toggle') { isTourPlaying = !isTourPlaying; control.textContent = isTourPlaying ? 'Pausar' : 'Reproducir'; if (isTourPlaying) { const explore=dialog.querySelector('[data-tour-control="explore"]'); explore.setAttribute('aria-pressed','false'); explore.textContent='Explorar la aplicación'; } tourCommand(isTourPlaying ? 'play' : 'pause'); }
  else { const explore=dialog.querySelector('[data-tour-control="explore"]'); explore.setAttribute('aria-pressed','false'); explore.textContent='Explorar la aplicación'; tourCommand(action); }
});
dialog.addEventListener('close', () => { dialog.querySelector('.tour-frame-container').replaceChildren(); activeTourFrame = null; });
window.addEventListener('message', event => { if (event.source === activeTourFrame?.contentWindow && event.data?.type === 'portfolio-tour-status') dialog.querySelector('#tour-status').textContent = event.data.label; });
