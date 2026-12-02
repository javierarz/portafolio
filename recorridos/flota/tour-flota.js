(() => {
  const steps = [
    ['registrar', 'Registro de materiales'],
    ['turno', 'Gestión del turno'],
    ['stock', 'Consulta de stock y faltantes'],
    ['historial', 'Historial de movimientos'],
    ['solicitudes', 'Solicitudes de materiales'],
    ['prueba', 'Prueba del dispositivo']
  ];
  let index = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, timer;
  const status = label => parent.postMessage({type:'portfolio-tour-status', label}, '*');
  const show = () => {
    location.hash = steps[index][0];
    window.scrollTo(0, 0);
    status(`${index + 1} / ${steps.length} · ${steps[index][1]}`);
  };
  const start = () => { clearInterval(timer); if (playing) timer = setInterval(() => { index = (index + 1) % steps.length; show(); }, 5000); };
  addEventListener('message', event => {
    if (event.source !== parent || event.data?.type !== 'portfolio-tour-control') return;
    const action = event.data.action;
    if (action === 'explore') { playing = false; clearInterval(timer); status('Modo interactivo: explora la aplicación con datos de ejemplo.'); }
    if (action === 'view' || action === 'pause') { playing = false; clearInterval(timer); status('Recorrido pausado. Pulsa Reproducir para continuar.'); }
    if (action === 'play') { playing = true; show(); start(); }
    if (action === 'next' || action === 'previous') { index = (index + (action === 'next' ? 1 : -1) + steps.length) % steps.length; show(); start(); }
  });
  show(); start();
})();
