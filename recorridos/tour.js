(() => {
  const tour = new URLSearchParams(location.search).get('tour');
  const change = (selector, value) => { const el = document.querySelector(selector); if (!el) return; el.value = value; el.dispatchEvent(new Event('change', {bubbles:true})); el.classList.add('tour-highlight'); };
  const tours = {
    becas: {id:'becas-demo', steps:[
      {label:'Panel de indicadores', run:()=>showView('becas','indicadores')},
      {label:'Evaluación: información académica', run:()=>showView('becas','evaluacion')},
      {label:'Evaluación: ficha socioeconómica', run:()=>showEvaluationTab('ficha')},
      {label:'Evaluación: hogar e ingresos', run:()=>showEvaluationTab('hogar')},
      {label:'Evaluación: documentos y gastos', run:()=>showEvaluationTab('documentos')},
      {label:'Catálogo de becas', run:()=>showView('becas','beneficios')},
      {label:'Consulta de pagos', run:()=>showView('becas','pagos')}]},
    carga: {id:'carga-demo', steps:[
      {label:'Selección de carreras', run:()=>showView('carga','carreras')},
      {label:'Planificación de asignaturas', run:()=>showView('carga','planificacion')},
      {label:'Revisión de asignaturas equivalentes', run:()=>{showView('carga','planificacion');showLoadSubject('equivalente');}},
      {label:'Aprobación de asignaturas', run:()=>showView('carga','aprobacion')},
      {label:'Resumen administrativo', run:()=>showView('carga','administracion')},
      {label:'Resumen filtrado por semestre y docente', run:()=>{change('#filter-semestre','2025-1');change('#filter-docente','María González');}}]},
    actividades: {id:'actividades-demo', steps:[
      {label:'Portada de actividades', run:()=>showView('actividades','presentacion')},
      {label:'Detalle e inscripción', run:()=>showView('actividades','curso')},
      {label:'Administración de actividades', run:()=>showView('actividades','administracion')},
      {label:'Listado de personas inscritas', run:()=>showView('actividades','inscritos')},
      {label:'Filtro por actividad', run:()=>change('#attendee-course','Innovación y formación profesional')}]},
    hitos: {id:'hitos-demo', steps:[
      {label:'Resumen y gráficos', run:()=>renderMilestones('resumen')},
      {label:'Resumen filtrado por componente', run:()=>change('#milestone-filter-component','0')},
      {label:'Componentes y responsables', run:()=>renderMilestones('componentes')},
      {label:'Hitos y sus informes', run:()=>renderMilestones('hitos')},
      {label:'Actividades y responsables', run:()=>renderMilestones('actividades')}]},
    marketing: {id:'marketing-demo', steps:[
      {label:'Empresa, productos y servicios', run:()=>renderMarketing('empresa')},
      {label:'Equipo de marketing y roles', run:()=>renderMarketing('equipo')},
      {label:'Canales de comunicación', run:()=>renderMarketing('canales')},
      {label:'Preparación de una campaña', run:()=>renderMarketing('campanas')}]}
  };
  const config=tours[tour]; if(!config) return;
  const project=document.getElementById(config.id); if(!project) return;
  document.body.classList.add('tour-mode'); project.classList.add('tour-selected');
  let index=0, timer=null, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show=()=>{ try { config.steps[index].run(); window.scrollTo({top:0,behavior:'auto'}); parent.postMessage({type:'portfolio-tour-status',label:`${index+1} / ${config.steps.length} · ${config.steps[index].label}`},'*'); } catch(error) { console.error('No se pudo mostrar la pantalla del recorrido',error); parent.postMessage({type:'portfolio-tour-status',label:'No se pudo cargar esta pantalla. Prueba con la siguiente.'},'*'); } };
  const start=()=>{clearInterval(timer);if(playing)timer=setInterval(()=>{index=(index+1)%config.steps.length;show();},5000);};
  window.addEventListener('message',event=>{if(event.source!==parent || event.data?.type!=='portfolio-tour-control')return;const action=event.data.action;if(action==='explore'){playing=false;clearInterval(timer);document.body.classList.add('tour-interactive');parent.postMessage({type:'portfolio-tour-status',label:'Modo interactivo: puedes explorar la aplicación de ejemplo. Los cambios no se guardan.'},'*');}if(action==='view'){document.body.classList.remove('tour-interactive');parent.postMessage({type:'portfolio-tour-status',label:'Recorrido pausado. Pulsa Reproducir para continuar.'},'*');}if(action==='pause'){playing=false;clearInterval(timer);}if(action==='play'){document.body.classList.remove('tour-interactive');playing=true;show();start();}if(action==='next'||action==='previous'){document.body.classList.remove('tour-interactive');index=(index+(action==='next'?1:-1)+config.steps.length)%config.steps.length;show();start();}});
  show();start();
})();
