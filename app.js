/* Escuela SECOP — Vibras Positivas HM
   Curso para volverse veedor ciudadano y aprender a usar el SECOP II.
   Los contratos se consultan en vivo en datos.gov.co (SECOP II – Contratos Electrónicos, jbjy-vk9h). */
(() => {
'use strict';

const CFG = {
  api: 'https://www.datos.gov.co/resource/jbjy-vk9h.json',
  respaldoHoy: 'https://raw.githubusercontent.com/haroldco45/yo-soy-veedor/main/data/hoy.json',
  appUrl: 'https://escuela-secop.netlify.app/',
  tz: 'America/Bogota', page: 12, anios: 2,
  defDepto: 'Antioquia', defMuni: 'Caucasia'
};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem('es:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('es:' + k, JSON.stringify(v)); } catch {} }
};
let lang = store.get('lang', (navigator.language || 'es').startsWith('en') ? 'en' : 'es');

/* ---------- Textos de la interfaz ---------- */
const T = {
  es: {
    brandSub:'Campaña nacional de veedores', kicker:'Curso gratis · SECOP II con datos reales',
    lead:'Todos podemos ser veedores. Aprende en 9 lecciones cortas a buscar y leer los contratos del Estado, practica con los de tu municipio y saca tu certificado de veedor formado.',
    empezar:'Empezar el curso', seguir:'Seguir con la lección {n}', repasar:'Repasar el curso', irLab:'Practicar con contratos reales', refresh:'Actualizar',
    tHoy:'Hoy', tCurso:'Curso', tLab:'Laboratorio', tMis:'Misiones', tGlo:'Glosario', tExa:'Examen', tCam:'Campaña',
    cursoT:'El curso', cursoMeta:'{n} lecciones · unos {m} minutos', leccion:'Lección', min:'min', hecha:'Aprendida', siguiente:'Sigue esta', pendiente:'Pendiente',
    labT:'Laboratorio', labLive:'Contratos reales, en vivo', labIntro:'Escoge tu municipio. Te traemos sus contratos del SECOP II y, al abrir uno, te explicamos campo por campo qué significa y qué mirar.',
    depto:'Departamento', muni:'Municipio', buscar:'Busca por obra, contratista o entidad', verMas:'Ver más contratos',
    misT:'Misiones del veedor', misIntro:'Practica lo aprendido con contratos de verdad. Cada misión se marca sola cuando la cumples en el Laboratorio.', misMeta:'{n} de {t} cumplidas',
    gloT:'Glosario', gloMeta:'{n} palabras', gloQ:'Busca una palabra: adenda, anticipo, CDP…',
    camT:'Reto 1 + 3', camP:'Tú aprendes y le enseñas a tres personas. Ellas le enseñan a otras tres. En diez rondas seríamos más de 50.000 veedores. Comparte la Escuela con tu familia, tu junta de acción comunal, tu iglesia y el grupo del colegio.',
    camN:'personas invitadas desde este celular', compartir:'Compartir la Escuela', wa:'Enviar por WhatsApp',
    recT:'Para seguir aprendiendo', recVeedor:'Sigue en vivo los contratos de tu municipio, adopta uno y manda derechos de petición.',
    recBusqT:'Búsqueda pública del SECOP II', recBusq:'La plataforma oficial, sin registro.', recGuiaT:'Guía oficial para registrarse como veedor', recGuia:'PDF de Colombia Compra Eficiente.',
    recCce:'Capacitaciones gratuitas y mesa de servicio (601) 745 6788.',
    fuente:'Fuente de los contratos: SECOP II – Contratos Electrónicos, datos abiertos de Colombia Compra Eficiente (datos.gov.co). La app no modifica los datos: muestra lo que publican las entidades. Escuela SECOP es una iniciativa ciudadana; no es un canal oficial del Estado.',
    fotos:'Fotos: Wikimedia Commons.',
    tick:['Todos podemos ser veedores','Tus impuestos tienen dueño: tú','Mira, aprende, pregunta','Muestra datos, no acusaciones','Aprende y enséñale a tres','La plata pública es de todos'],
    cargando:'Trayendo datos del SECOP II…', vivo:'En vivo desde el SECOP II · {h}', errorVivo:'El SECOP no respondió. Toca Actualizar en un momento.', respaldo:'Datos del último corte · {h}',
    hoyFirmados:'contratos firmados en Colombia en los últimos 7 días', hoyFirmadosN:'contratos firmados en Colombia en los últimos {d} días', hoyUlt:'contratos en el último día ya publicado ({f})', respaldoCorto:'último corte guardado', hoyLag:'Las entidades cargan sus contratos con uno o dos días de atraso; por eso miramos la última semana.', hoyValor:'en contratos', hoyDirecta:'por contratación directa', hoyEnt:'entidades contratando',
    hoyReto:'Reto de hoy', hoyRetoP:'Abre este contrato real y practica la lectura guiada. ¿Cuántas señales encuentras?', abrirReto:'Leer este contrato',
    hoyProgL:'Tu progreso', hoyProgT0:'Empieza hoy: 4 minutos y ya sabes qué es el SECOP', hoyProgT:'Vas en la lección {n} de {t}', hoyProgFin:'Terminaste el curso: haz el examen y saca tu certificado',
    irExamen:'Ir al examen', hoyTip:'Consejo del día',
    marcar:'Marcar como aprendida', marcada:'Lección aprendida', sigLeccion:'Siguiente lección', practicar:'Practicar en el Laboratorio',
    quizT:'Ponte a prueba', bien:'Correcto.', mal:'Todavía no.', ojoT:'Ojo',
    lnk:{ cce:'Colombia Compra Eficiente', ley850:'Leer la Ley 850', busqueda:'Abrir la búsqueda pública', guiaBusqueda:'Guía oficial de búsqueda (PDF)', datos:'Abrir los datos abiertos', registro:'Abrir el registro del SECOP II', guiaVeedor:'Guía oficial del veedor (PDF)', veedor:'Abrir Yo Soy Veedor', guiaObs:'Guía oficial de observaciones (PDF)' },
    chips:{ todos:'Todos', obras:'Obras', directa:'Directa', alertas:'Con alertas', vencidos:'Vencidos', prorrogas:'Con prórrogas' },
    stN:'contratos en 2 años', stV:'contratados', stD:'por directa',
    cargandoMuni:'Buscando los contratos de {m}…', sinContratos:'No encontramos contratos con ese filtro.', errorMuni:'El SECOP no respondió. Revisa tu conexión y toca Actualizar.',
    aVencido:'Vencido hace {d} días y sigue abierto', aSuspendido:'Suspendido', aSinPagos:'Sin pagos registrados con {t} % del plazo corrido', aTarde:'{t} % del plazo corrido y solo {p} % pagado',
    aPagadoAntes:'{p} % pagado con solo {t} % del plazo', aConcentra:'Este contratista tiene {n} contratos abiertos aquí', aProrroga:'{d} días de prórroga', aProrrogaGrave:'{d} días de prórroga: más de la mitad del plazo original',
    aAnticipo:'Anticipo de {v}', aDirecta:'Directa por {v}',
    lectura:'Lectura guiada', fObjeto:'Objeto', fEntidad:'Entidad', fModalidad:'Modalidad', fTipo:'Tipo de contrato', fProv:'Contratista', fValor:'Valor del contrato', fPagado:'Pagado según el SECOP',
    fPlazo:'Plazo', fDias:'Días adicionados', fAnticipo:'Anticipo', fEstado:'Estado', fOrigen:'Origen de los recursos', fRef:'Referencia', fAlertas:'Señales de alerta', sinAlertas:'Con estos datos no salta ninguna alerta. Igual vale la pena mirar los documentos.',
    hObjeto:'<b>Qué mirar:</b> ¿lo que dice aquí coincide con lo que ves en la calle o en el colegio? Un objeto muy general ("apoyo a la gestión") dice poco.',
    hEntidad:'<b>Qué mirar:</b> es quien contrata y quien debe responder tus preguntas.',
    hProv:'<b>Qué mirar:</b> busca su NIT o cédula en otros contratos. Aquí tiene {n} contrato(s) abiertos en este municipio.',
    hValor:'<b>Qué mirar:</b> compáralo con el valor estimado del proceso y con lo que se ha pagado.',
    hPagado:'<b>Qué mirar:</b> la barra amarilla es lo pagado; la azul, el tiempo que ya pasó. Si van muy separadas, pregunta.',
    hPlazo:'<b>Qué mirar:</b> si ya se venció y el contrato sigue abierto, pregunta si se entregó y por qué no se ha liquidado.',
    hDias:'<b>Qué mirar:</b> cada prórroga debe tener justificación escrita en el SECOP.',
    hAnticipo:'<b>Qué mirar:</b> el anticipo es plata entregada antes de ejecutar; debe verse reflejada en avance.',
    hEstado:'<b>Qué mirar:</b> "En ejecución", "Modificado", "Suspendido", "Terminado", "Cerrado". Compara el estado con las fechas.',
    hOrigen:'<b>Qué mirar:</b> de dónde sale la plata (recursos propios, regalías, SGP…). Define qué Contraloría vigila.',
    mod:{ directa:'Contratación directa: no hubo competencia. Es legal solo en los casos que fija la ley; pregunta cuál causal se usó.', licit:'Licitación pública: convocatoria abierta. Mira cuántos oferentes se presentaron.', abrev:'Selección abreviada: proceso más corto. Revisa los plazos y el número de oferentes.', concurso:'Concurso de méritos: se escoge por calidad y experiencia, típico de consultorías e interventorías.', minima:'Mínima cuantía: compra pequeña; gana el menor precio que cumpla.', especial:'Régimen especial: la entidad contrata con su propio manual. Igual debe publicar en el SECOP.', otra:'Revisa en el SECOP II cómo se escogió al contratista.' },
    preguntar:'Qué preguntar', obsNota:'Texto listo para una observación en el SECOP II o para un derecho de petición. Pregunta con datos, sin acusar.',
    copiar:'Copiar', copiado:'Copiado', verSecop:'Ver en el SECOP II', peticion:'Hacer derecho de petición', compartirC:'Compartir', cerrar:'Cerrar',
    tiempo:'{p} % del tiempo', pagadoP:'{p} % pagado', inicio:'Inicio', fin:'Fin', sinUrl:'Este registro no trae enlace al proceso.',
    mis:[
      ['Lee un contrato de obra','Abre en el Laboratorio un contrato de obra de tu municipio y recorre la lectura guiada.'],
      ['Encuentra una contratación directa','Abre un contrato hecho por contratación directa y mira qué dice la lección sobre las modalidades.'],
      ['Caza una señal de alerta','Abre un contrato que tenga al menos una alerta del semáforo.'],
      ['Ve a la fuente oficial','Desde una lectura guiada, toca "Ver en el SECOP II" y mira el expediente completo.'],
      ['Prepara tu primera pregunta','Copia el texto de "Qué preguntar" de un contrato.'],
      ['Enséñale a tres','Comparte la Escuela con tres personas.']
    ],
    exaT:'Examen final', exaP:'10 preguntas al azar sobre todo el curso. Con 8 o más, sacas tu certificado de veedor formado.', exaFalta:'Te faltan {n} lecciones. Puedes presentar el examen, pero te va mejor si las terminas primero.',
    exaGo:'Presentar el examen', exaPreg:'Pregunta {n} de {t}', exaSig:'Siguiente', exaVer:'Ver resultado',
    exaOk:'¡Aprobaste! Ya eres veedor formado.', exaNo:'Casi. Repasa las lecciones y vuelve a intentarlo.', exaOtra:'Presentar otra vez',
    certNombre:'Escribe tu nombre como quieres que salga en el certificado', certGen:'Generar mi certificado', certDesc:'Descargar', certComp:'Compartir mi certificado',
    certT:'Certificado de veedor formado', certP1:'Escuela SECOP certifica que', certP2:'completó el curso para aprender a usar el SECOP II y ejercer el control ciudadano a la contratación pública', certP3:'con {s} de 10 respuestas correctas.',
    certNota:'Constancia ciudadana de formación. No es un certificado oficial del Estado.', certTxt:'Aprobé el curso de la Escuela SECOP y ya sé vigilar los contratos de mi municipio. Tú también puedes:',
    shareTxt:'Aprende gratis a usar el SECOP II y vigila en qué se gastan tus impuestos. Todos podemos ser veedores:', retoTxt:'Mira este contrato del SECOP II y practica cómo leerlo:',
    narr:'Narrador', escuchar:'Escuchar la lección', escucharC:'Escuchar este contrato', escucharBienv:'Escuchar la bienvenida', pausa:'Pausa', seguirN:'Seguir', detener:'Detener', seguido:'Leer seguido', vel:'Velocidad',
    sinVoz:'Tu celular no tiene voz en español instalada; se usará la que tenga.',
    bienvenida:'Bienvenido a la Escuela SECOP, de Vibras Positivas HM. Todos podemos ser veedores. En nueve lecciones cortas vas a aprender a buscar y leer los contratos del Estado en el SECOP dos, vas a practicar con los contratos reales de tu municipio y, al final, sacas tu certificado de veedor formado. Toca Empezar el curso y escucha cada lección con el narrador.',
    tips:null
  },
  en: {
    brandSub:'National watchdog campaign', kicker:'Free course · SECOP II with real data',
    lead:'We can all be watchdogs. Learn in 9 short lessons to find and read government contracts, practice with your own town\'s and earn your trained-watchdog certificate.',
    empezar:'Start the course', seguir:'Continue with lesson {n}', repasar:'Review the course', irLab:'Practice with real contracts', refresh:'Refresh',
    tHoy:'Today', tCurso:'Course', tLab:'Lab', tMis:'Missions', tGlo:'Glossary', tExa:'Exam', tCam:'Campaign',
    cursoT:'The course', cursoMeta:'{n} lessons · about {m} minutes', leccion:'Lesson', min:'min', hecha:'Learned', siguiente:'Next up', pendiente:'Pending',
    labT:'Lab', labLive:'Real contracts, live', labIntro:'Pick your town. We fetch its SECOP II contracts and, when you open one, explain field by field what it means and what to check.',
    depto:'Department', muni:'Town', buscar:'Search by work, contractor or agency', verMas:'Show more contracts',
    misT:'Watchdog missions', misIntro:'Practice what you learned with real contracts. Each mission ticks itself when you complete it in the Lab.', misMeta:'{n} of {t} done',
    gloT:'Glossary', gloMeta:'{n} words', gloQ:'Search a word: addendum, advance, CDP…',
    camT:'Challenge 1 + 3', camP:'You learn and teach three people. They teach three more each. In ten rounds we would be over 50,000 watchdogs. Share the School with your family, your neighborhood board, your church and your school group.',
    camN:'people invited from this phone', compartir:'Share the School', wa:'Send on WhatsApp',
    recT:'Keep learning', recVeedor:'Follow your town\'s contracts live, adopt one and send petitions.',
    recBusqT:'SECOP II public search', recBusq:'The official platform, no sign-up.', recGuiaT:'Official guide to register as a watchdog', recGuia:'PDF by Colombia Compra Eficiente.',
    recCce:'Free training and help desk (601) 745 6788.',
    fuente:'Contract source: SECOP II – Electronic Contracts, open data from Colombia Compra Eficiente (datos.gov.co). The app does not change the data: it shows what agencies publish. Escuela SECOP is a citizen initiative, not an official government channel.',
    fotos:'Photos: Wikimedia Commons.',
    tick:['We can all be watchdogs','Your taxes have an owner: you','Look, learn, ask','Show data, not accusations','Learn it and teach three','Public money belongs to all'],
    cargando:'Fetching SECOP II data…', vivo:'Live from SECOP II · {h}', errorVivo:'SECOP did not answer. Tap Refresh in a moment.', respaldo:'Data from the last snapshot · {h}',
    hoyFirmados:'contracts signed in Colombia in the last 7 days', hoyFirmadosN:'contracts signed in Colombia in the last {d} days', hoyUlt:'contracts on the latest published day ({f})', respaldoCorto:'last saved snapshot', hoyLag:'Agencies upload their contracts one or two days late, so we look at the last week.', hoyValor:'in contracts', hoyDirecta:'by direct award', hoyEnt:'agencies contracting',
    hoyReto:'Today\'s challenge', hoyRetoP:'Open this real contract and practice the guided reading. How many red flags can you find?', abrirReto:'Read this contract',
    hoyProgL:'Your progress', hoyProgT0:'Start today: 4 minutes and you will know what SECOP is', hoyProgT:'You are on lesson {n} of {t}', hoyProgFin:'You finished the course: take the exam and get your certificate',
    irExamen:'Go to the exam', hoyTip:'Tip of the day',
    marcar:'Mark as learned', marcada:'Lesson learned', sigLeccion:'Next lesson', practicar:'Practice in the Lab',
    quizT:'Test yourself', bien:'Correct.', mal:'Not yet.', ojoT:'Watch out',
    lnk:{ cce:'Colombia Compra Eficiente', ley850:'Read Law 850', busqueda:'Open public search', guiaBusqueda:'Official search guide (PDF)', datos:'Open the open data', registro:'Open SECOP II sign-up', guiaVeedor:'Official watchdog guide (PDF)', veedor:'Open Yo Soy Veedor', guiaObs:'Official comments guide (PDF)' },
    chips:{ todos:'All', obras:'Public works', directa:'Direct award', alertas:'With alerts', vencidos:'Expired', prorrogas:'Extended' },
    stN:'contracts in 2 years', stV:'contracted', stD:'direct award',
    cargandoMuni:'Looking up contracts in {m}…', sinContratos:'No contracts match that filter.', errorMuni:'SECOP did not answer. Check your connection and tap Refresh.',
    aVencido:'Expired {d} days ago and still open', aSuspendido:'Suspended', aSinPagos:'No payments recorded with {t}% of the term gone', aTarde:'{t}% of the term gone and only {p}% paid',
    aPagadoAntes:'{p}% paid with only {t}% of the term', aConcentra:'This contractor has {n} open contracts here', aProrroga:'{d}-day extension', aProrrogaGrave:'{d}-day extension: over half the original term',
    aAnticipo:'Advance of {v}', aDirecta:'Direct award for {v}',
    lectura:'Guided reading', fObjeto:'Purpose', fEntidad:'Agency', fModalidad:'Procurement method', fTipo:'Contract type', fProv:'Contractor', fValor:'Contract value', fPagado:'Paid according to SECOP',
    fPlazo:'Term', fDias:'Days added', fAnticipo:'Advance', fEstado:'Status', fOrigen:'Source of funds', fRef:'Reference', fAlertas:'Red flags', sinAlertas:'No alert fires with this data. The documents are still worth a look.',
    hObjeto:'<b>What to check:</b> does it match what you see on the street or at the school? A vague purpose ("management support") says little.',
    hEntidad:'<b>What to check:</b> this is who contracts and who must answer your questions.',
    hProv:'<b>What to check:</b> look up their tax ID in other contracts. Here they have {n} open contract(s) in this town.',
    hValor:'<b>What to check:</b> compare it with the process\'s estimated value and with what has been paid.',
    hPagado:'<b>What to check:</b> the yellow bar is what was paid; the blue one, the time already gone. If they are far apart, ask.',
    hPlazo:'<b>What to check:</b> if it expired and the contract is still open, ask whether it was delivered and why it has not been settled.',
    hDias:'<b>What to check:</b> every extension must have a written justification in SECOP.',
    hAnticipo:'<b>What to check:</b> an advance is money paid before work; it should show up as progress.',
    hEstado:'<b>What to check:</b> "En ejecución", "Modificado", "Suspendido", "Terminado", "Cerrado". Compare the status with the dates.',
    hOrigen:'<b>What to check:</b> where the money comes from (own funds, royalties, SGP…). It decides which Comptroller oversees it.',
    mod:{ directa:'Direct award: there was no competition. It is legal only in cases set by law; ask which ground was used.', licit:'Public tender: open call. Check how many bidders there were.', abrev:'Abbreviated selection: a shorter process. Check deadlines and number of bidders.', concurso:'Merit-based contest: chosen by quality and experience, typical for consulting and supervision.', minima:'Minimum amount: a small purchase; the lowest compliant price wins.', especial:'Special regime: the agency follows its own manual. It must still publish on SECOP.', otra:'Check in SECOP II how the contractor was chosen.' },
    preguntar:'What to ask', obsNota:'Text ready for a SECOP II comment or a petition. Ask with data, without accusing.',
    copiar:'Copy', copiado:'Copied', verSecop:'View on SECOP II', peticion:'Write a petition', compartirC:'Share', cerrar:'Close',
    tiempo:'{p}% of time', pagadoP:'{p}% paid', inicio:'Start', fin:'End', sinUrl:'This record has no link to the process.',
    mis:[
      ['Read a public works contract','Open a public works contract from your town in the Lab and go through the guided reading.'],
      ['Find a direct award','Open a contract awarded directly and see what the lesson says about procurement methods.'],
      ['Spot a red flag','Open a contract with at least one alert light.'],
      ['Go to the official source','From a guided reading, tap "View on SECOP II" and look at the full file.'],
      ['Draft your first question','Copy the "What to ask" text from a contract.'],
      ['Teach three people','Share the School with three people.']
    ],
    exaT:'Final exam', exaP:'10 random questions about the whole course. With 8 or more you get your trained-watchdog certificate.', exaFalta:'You have {n} lessons left. You can take the exam, but you will do better if you finish them first.',
    exaGo:'Take the exam', exaPreg:'Question {n} of {t}', exaSig:'Next', exaVer:'See result',
    exaOk:'You passed! You are now a trained watchdog.', exaNo:'Almost. Review the lessons and try again.', exaOtra:'Try again',
    certNombre:'Type your name as you want it on the certificate', certGen:'Create my certificate', certDesc:'Download', certComp:'Share my certificate',
    certT:'Trained Watchdog Certificate', certP1:'Escuela SECOP certifies that', certP2:'completed the course on using SECOP II and exercising citizen oversight of public procurement', certP3:'with {s} out of 10 correct answers.',
    certNota:'Citizen training record. Not an official government certificate.', certTxt:'I passed the Escuela SECOP course and now I know how to watch my town\'s contracts. You can too:',
    shareTxt:'Learn for free how to use SECOP II and watch how your taxes are spent. We can all be watchdogs:', retoTxt:'Look at this SECOP II contract and practice reading it:',
    narr:'Narrator', escuchar:'Listen to the lesson', escucharC:'Listen to this contract', escucharBienv:'Listen to the welcome', pausa:'Pause', seguirN:'Resume', detener:'Stop', seguido:'Keep reading', vel:'Speed',
    sinVoz:'Your phone has no English voice installed; it will use what it has.',
    bienvenida:'Welcome to Escuela SECOP, by Vibras Positivas HM. We can all be watchdogs. In nine short lessons you will learn to find and read government contracts in SECOP two, practice with real contracts from your town and, at the end, earn your trained-watchdog certificate. Tap Start the course and listen to each lesson with the narrator.',
    tips:null
  }
};
const t = (k, v = {}) => { let s = (T[lang][k] ?? T.es[k] ?? k); if (typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (m, x) => v[x] ?? m); return s; };
const L = l => l[lang] || l.es;

/* ---------- Utilidades ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => { const n = parseFloat(String(v ?? '').replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : 0; };
const DAY = 864e5;
const bogota = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: CFG.tz }).format(d);
const TODAY = () => new Date(bogota() + 'T00:00:00');
const toDate = s => { if (!s) return null; const d = new Date(String(s).slice(0, 10) + 'T00:00:00'); return isNaN(d) ? null : d; };
const loc = () => lang === 'es' ? 'es-CO' : 'en-US';
const fDate = d => d ? d.toLocaleDateString(loc(), { day:'numeric', month:'short', year:'numeric' }) : '—';
const fNow = (d = new Date()) => d.toLocaleString(loc(), { timeZone: CFG.tz, day:'numeric', month:'short', hour:'numeric', minute:'2-digit' });
const sq = s => String(s).replace(/'/g, "''");
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const clamp = (n, a = 0, b = 100) => Math.max(a, Math.min(b, n));
const titleCase = s => String(s || '').toLowerCase().replace(/(^|[\s(.-])([a-záéíóúñü])/g, (m, a, b) => a + b.toUpperCase());
function money(v) {
  if (!v) return '$0';
  if (v >= 1e12) return '$' + (v / 1e12).toLocaleString('es-CO', { maximumFractionDigits: 1 }) + (lang === 'es' ? ' billones' : ' trillion');
  if (v >= 1e9) return '$' + (v / 1e9).toLocaleString('es-CO', { maximumFractionDigits: 1 }) + (lang === 'es' ? ' mil millones' : ' billion');
  if (v >= 1e6) return '$' + (v / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 1 }) + (lang === 'es' ? ' millones' : ' million');
  return '$' + Math.round(v).toLocaleString('es-CO');
}
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2400); }
async function getJSON(url, ms = 30000) {
  const c = new AbortController(); const tm = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { signal: c.signal, cache: 'no-store' }); if (!r.ok) throw new Error(r.status); return await r.json(); }
  finally { clearTimeout(tm); }
}
async function copy(v) {
  try { await navigator.clipboard.writeText(v); } catch { const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  toast(t('copiado'));
}
function countUp(el, end, fmt) {
  const t0 = performance.now(), d = 1100;
  const step = now => { const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(end * e); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- Estado ---------- */
const S = {
  done: store.get('done', []), mis: store.get('mis', {}), shares: store.get('shares', 0),
  munis: [], depto: CFG.defDepto, muni: CFG.defMuni, all: [], chip: 'todos', q: '', shown: CFG.page,
  hoy: null, reto: null, exam: null
};
const saved = store.get('muni', null); if (saved) [S.depto, S.muni] = saved;
const qm = new URLSearchParams(location.search).get('m'); if (qm && qm.includes('|')) [S.depto, S.muni] = qm.split('|');

/* ---------- Idioma y textos fijos ---------- */
function applyI18n() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $('#btnLang').textContent = lang === 'es' ? 'EN' : 'ES';
  $('#q').placeholder = t('buscar'); $('#gq').placeholder = t('gloQ');
  const tk = t('tick'); $('#ticker').innerHTML = [...tk, ...tk].map(x => `<span>${esc(x)}</span>`).join('');
  $('#lnkVeedor').href = LINKS.veedor; $('#lnkBusq').href = LINKS.busqueda; $('#lnkGuia').href = LINKS.guiaVeedor; $('#lnkCce').href = LINKS.cce;
  $('#btnWa').href = 'https://wa.me/?text=' + encodeURIComponent(t('shareTxt') + ' ' + CFG.appUrl);
}

/* ---------- Portada con fotos ---------- */
function slides() {
  const fotos = [FOTOS.plaza, FOTOS.puente, FOTOS.capitolio, FOTOS.carretera];
  $('#slides').innerHTML = fotos.map((f, i) => `<div class="slide${i ? '' : ' on'}" style="background-image:url('${f}')"></div>`).join('');
  let i = 0; setInterval(() => { const s = $$('.slide'); s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on'); }, 7000);
  $('.cam-photo').style.backgroundImage = `url('${FOTOS.via}')`;
}

/* ---------- Narrador (voz del teléfono, Web Speech API) ---------- */
const N = { ok: 'speechSynthesis' in window, q: [], i: 0, on: false, paused: false, rate: store.get('rate', 1), seguido: store.get('seguido', true), box: null, onEnd: null };
const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
function voz() {
  const vs = speechSynthesis.getVoices(), want = lang === 'es' ? ['es-CO', 'es-US', 'es-MX', 'es-419', 'es-ES', 'es'] : ['en-US', 'en-GB', 'en'];
  for (const w of want) { const v = vs.find(x => x.lang.replace('_', '-').toLowerCase().startsWith(w.toLowerCase())); if (v) return v; }
  return null;
}
function trocear(txt) {  // frases cortas: Chrome corta las lecturas largas
  return plain(txt).replace(/SECOP II/g, lang === 'es' ? 'SECOP dos' : 'SECOP two').replace(/SECOP I\b/g, lang === 'es' ? 'SECOP uno' : 'SECOP one')
    .split(/(?<=[.!?:;])\s+/).flatMap(f => f.length > 220 ? f.split(/,\s+/) : [f]).filter(f => f.trim());
}
function narrar(partes, box, onEnd) {   // partes: [{t:texto, el:elemento a resaltar}]
  if (!N.ok) return;
  speechSynthesis.cancel();
  N.q = partes.flatMap(p => trocear(p.t).map(f => ({ f, el: p.el }))); N.i = 0; N.on = true; N.paused = false; N.box = box; N.onEnd = onEnd;
  if (!voz() && speechSynthesis.getVoices().length) toast(t('sinVoz'));
  decir(); pintarNarr();
}
function decir() {
  if (!N.on) return;
  $$('.reading').forEach(e => e.classList.remove('reading'));
  if (N.i >= N.q.length) { N.on = false; pintarNarr(); const f = N.onEnd; N.onEnd = null; if (f && N.seguido) setTimeout(f, 700); return; }
  const it = N.q[N.i], u = new SpeechSynthesisUtterance(it.f), v = voz();
  if (v) u.voice = v; u.lang = v ? v.lang : (lang === 'es' ? 'es-CO' : 'en-US'); u.rate = N.rate;
  if (it.el) { it.el.classList.add('reading'); it.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  u.onend = () => { if (N.on && !N.paused) { N.i++; decir(); } };
  u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') { N.i++; decir(); } };
  speechSynthesis.speak(u);
}
function pausar() {
  if (!N.on) return;
  if (N.paused) { N.paused = false; decir(); } else { N.paused = true; speechSynthesis.cancel(); }
  pintarNarr();
}
function detener() { N.on = false; N.paused = false; N.onEnd = null; if (N.ok) speechSynthesis.cancel(); $$('.reading').forEach(e => e.classList.remove('reading')); pintarNarr(); }
function narrBar(tipo) {
  if (!N.ok) return '';
  return `<div class="narr" data-tipo="${tipo}"><span class="narr-l">${esc(t('narr'))}</span>
    <button class="btn primary sm" data-narr="play">${esc(tipo === 'c' ? t('escucharC') : tipo === 'w' ? t('escucharBienv') : t('escuchar'))}</button>
    <button class="btn dark sm" data-narr="pause" hidden>${esc(t('pausa'))}</button>
    <button class="btn ghost sm" data-narr="stop" hidden>${esc(t('detener'))}</button>
    <button class="btn ghost sm" data-narr="rate">${esc(t('vel'))} ${N.rate}x</button>
    ${tipo === 'l' ? `<label class="narr-s"><input type="checkbox" data-narr="seg" ${N.seguido ? 'checked' : ''}> ${esc(t('seguido'))}</label>` : ''}
    <span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>`;
}
function pintarNarr() {
  $$('.narr').forEach(b => {
    const mine = N.on && N.box && b.closest('#lessonCard,#sheetCard,.hero') === N.box;
    b.classList.toggle('on', !!(mine && !N.paused));
    b.querySelector('[data-narr="pause"]').hidden = !mine;
    b.querySelector('[data-narr="stop"]').hidden = !mine;
    b.querySelector('[data-narr="pause"]').textContent = N.paused ? t('seguirN') : t('pausa');
    b.querySelector('[data-narr="rate"]').textContent = `${t('vel')} ${N.rate}x`;
  });
}
function leerLeccion() {
  const i = +$('#lessonCard').dataset.i, l = LESSONS[i], c = L(l), card = $('#lessonCard');
  const pt = x => /[.?!:]$/.test(x) ? x : x + '.';
  const partes = [{ t: `${t('leccion')} ${i + 1}. ${pt(c.t)} ${pt(c.sub)}`, el: card.querySelector('.sh-top h2') }];
  card.querySelectorAll('.sh-body > p').forEach(p => partes.push({ t: p.textContent, el: p }));
  card.querySelectorAll('.steps li').forEach(li => partes.push({ t: li.querySelector('b').textContent + '. ' + li.querySelector('p').textContent, el: li }));
  const ex = card.querySelector('.extra'); if (ex) partes.push({ t: ex.textContent, el: ex });
  partes.push({ t: t('ojoT') + ': ' + c.ojo, el: card.querySelector('.ojo') });
  card.querySelectorAll('.qq').forEach(q => partes.push({ t: q.querySelector('p').textContent + ' ' + [...q.querySelectorAll('.opt')].map((o, k) => (lang === 'es' ? 'Opción ' : 'Option ') + (k + 1) + ': ' + o.textContent).join('. '), el: q }));
  narrar(partes, card, () => { if (!$('#lesson').hidden && i < LESSONS.length - 1) { openLesson(i + 1); setTimeout(leerLeccion, 400); } });
}
function leerContrato() {
  const card = $('#sheetCard');
  const partes = [{ t: card.querySelector('.lec-hd h2').textContent, el: card.querySelector('.lec-hd') }];
  card.querySelectorAll('.field').forEach(f => { const k = f.querySelector('.k'), v = f.querySelector('.v'), h = f.querySelector('.h'); if (!v) return;
    partes.push({ t: `${k.textContent}: ${v.textContent}. ${h ? h.textContent : ''}`, el: f }); });
  narrar(partes, card);
}

/* ---------- Curso ---------- */
const nextIdx = () => { const i = LESSONS.findIndex(l => !S.done.includes(l.id)); return i < 0 ? LESSONS.length : i; };
function renderProgress() {
  const n = S.done.length, tot = LESSONS.length;
  $('#pillProg').textContent = `${n}/${tot}`;
  $('#barFill').style.width = (n / tot * 100) + '%';
  $('#cursoMeta').textContent = t('cursoMeta', { n: tot, m: LESSONS.reduce((s, l) => s + l.min, 0) });
  const ni = nextIdx();
  $('#btnStart').textContent = n === 0 ? t('empezar') : ni >= tot ? t('repasar') : t('seguir', { n: ni + 1 });
}
function renderLessons() {
  const ni = nextIdx();
  $('#lessons').innerHTML = LESSONS.map((l, i) => {
    const c = L(l), done = S.done.includes(l.id);
    return `<article class="lesson${done ? ' done' : ''}${i === ni ? ' next' : ''}" data-lec="${i}" style="animation-delay:${i * 50}ms">
      <div class="ph" style="background-image:url('${l.foto}')"></div>
      <span class="tag">${done ? t('hecha') : i === ni ? t('siguiente') : l.min + ' ' + t('min')}</span>
      <span class="num">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(c.t)}</h3><p>${esc(c.sub)}</p></article>`;
  }).join('');
  renderProgress();
}
function openLesson(i) {
  const l = LESSONS[i]; if (!l) return; const c = L(l);
  const done = S.done.includes(l.id);
  const lnks = { 'que-es':['cce'], derecho:['ley850'], buscar:['busqueda','guiaBusqueda'], leer:['busqueda'], datos:['datos'], registro:['registro','guiaVeedor'], actua:['veedor','guiaObs'] }[l.id] || [];
  $('#lessonCard').innerHTML = `
    <div class="sh-top" style="background-image:url('${l.foto}')"><button class="x" data-close aria-label="${esc(t('cerrar'))}">×</button>
      <span class="num">${esc(t('leccion'))} ${i + 1} / ${LESSONS.length} · ${l.min} ${esc(t('min'))}</span><h2>${esc(c.t)}</h2><p>${esc(c.sub)}</p></div>
    <div class="sh-body">
      ${narrBar('l')}
      ${c.body.map(p => `<p>${p}</p>`).join('')}
      <ol class="steps">${c.pasos.map(([b, p], k) => `<li data-n="${k + 1}" style="animation-delay:${k * 70}ms"><b>${esc(b)}</b><p>${esc(p)}</p></li>`).join('')}</ol>
      ${c.extra ? `<div class="extra">${c.extra}</div>` : ''}
      <div class="ojo"><b>${esc(t('ojoT'))}</b>${esc(c.ojo)}</div>
      <div class="links">${lnks.map(k => `<a class="btn dark sm" href="${LINKS[k]}" target="_blank" rel="noopener">${esc(t('lnk')[k])}</a>`).join('')}
        ${l.practica ? `<button class="btn primary sm" data-golab>${esc(t('practicar'))}</button>` : ''}</div>
      <div class="quiz"><h3>${esc(t('quizT'))}</h3>${c.quiz.map((q, qi) => `<div class="qq" data-q="${qi}"><p>${esc(q.q)}</p>
        ${q.op.map((o, oi) => `<button class="opt" data-lq="${qi}" data-o="${oi}">${esc(o)}</button>`).join('')}<div class="exp" hidden></div></div>`).join('')}</div>
      <div class="done-row">
        <button class="btn primary" data-mark="${i}">${esc(done ? t('marcada') : t('marcar'))}</button>
        ${i < LESSONS.length - 1 ? `<button class="btn dark" data-lec="${i + 1}">${esc(t('sigLeccion'))}</button>` : `<button class="btn dark" data-goexam>${esc(t('irExamen'))}</button>`}
      </div>
    </div>`;
  $('#lesson').hidden = false; $('#lessonCard').scrollTop = 0; document.body.style.overflow = 'hidden';
  $('#lessonCard').dataset.i = i;
  history.replaceState(null, '', '#lec=' + l.id);
}
function answerLessonQ(btn) {
  const i = +$('#lessonCard').dataset.i, qi = +btn.dataset.lq, oi = +btn.dataset.o;
  const q = L(LESSONS[i]).quiz[qi], box = btn.closest('.qq');
  box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (k === q.ok) b.classList.add('ok'); });
  if (oi !== q.ok) btn.classList.add('bad');
  const ex = box.querySelector('.exp'); ex.hidden = false; ex.textContent = (oi === q.ok ? t('bien') : t('mal')) + ' ' + q.exp;
  const all = $$('#lessonCard .qq'); if (all.every(b => b.querySelector('.opt:disabled'))) markDone(i, true);
}
function markDone(i, silent) {
  const id = LESSONS[i].id;
  if (!S.done.includes(id)) { S.done.push(id); store.set('done', S.done); if (!silent) toast(t('marcada')); }
  const b = $(`[data-mark="${i}"]`); if (b) b.textContent = t('marcada');
  renderLessons(); renderHoyProg(); renderExam();
}
function closeSheets() {
  detener();
  $('#lesson').hidden = true; $('#sheet').hidden = true; document.body.style.overflow = '';
  if (location.hash.startsWith('#lec=') || location.hash.startsWith('#c=')) history.replaceState(null, '', location.pathname + location.search);
}

/* ---------- Hoy ---------- */
function renderHoyFecha() {
  $('#hoyFecha').textContent = new Date().toLocaleDateString(loc(), { timeZone: CFG.tz, weekday:'long', day:'numeric', month:'long', year:'numeric' });
}
function renderHoyProg() {
  const n = S.done.length, tot = LESSONS.length, ni = nextIdx();
  const title = n === 0 ? t('hoyProgT0') : n >= tot ? t('hoyProgFin') : t('hoyProgT', { n: ni + 1, t: tot });
  $('#hoyProg').innerHTML = `<span class="lbl">${esc(t('hoyProgL'))} · ${n}/${tot}</span><h3>${esc(title)}</h3>
    <div class="bar" style="background:rgba(255,255,255,.15)"><i style="width:${n / tot * 100}%"></i></div>
    ${n >= tot ? `<button class="btn primary sm" data-goexam>${esc(t('irExamen'))}</button>` : `<button class="btn primary sm" data-lec="${ni}">${esc(n ? t('seguir', { n: ni + 1 }) : t('empezar'))}</button>`}`;
}
function renderHoyTip() {
  const doy = Math.floor((TODAY() - new Date(TODAY().getFullYear(), 0, 1)) / DAY);
  const l = LESSONS[doy % LESSONS.length];
  $('#hoyTip').style.backgroundImage = `url('${l.foto}')`;
  $('#hoyTip').innerHTML = `<span class="lbl">${esc(t('hoyTip'))}</span><p>${esc(L(l).ojo)}</p>`;
}
function renderHoyNum() {
  const h = S.hoy;
  if (!h) { $('#hoyNum').innerHTML = `<small>${esc(t('cargando'))}</small><div class="n">…</div>`; return; }
  const lbl = h.fuente === 'vivo' ? t('hoyFirmados') : t('hoyFirmadosN', { d: h.dias || 3 });
  $('#hoyNum').innerHTML = `<div class="n" id="hN">0</div><small>${esc(lbl)}</small>
    <div class="row"><div><b id="hV">$0</b><span>${esc(t('hoyValor'))}</span></div><div><b id="hD">0 %</b><span>${esc(t('hoyDirecta'))}</span></div>
    ${h.fuente === 'vivo' ? `<div style="grid-column:1/-1"><b id="hU">0</b><span>${esc(t('hoyUlt', { f: h.ultD ? h.ultD.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }) : '' }))}</span></div>`
      : `<div style="grid-column:1/-1"><b>${esc(h.nota)}</b><span>${esc(t('respaldoCorto'))}</span></div>`}</div>
    <p class="lag">${esc(t('hoyLag'))}</p>`;
  countUp($('#hN'), h.total, x => Math.round(x).toLocaleString('es-CO'));
  countUp($('#hV'), h.valor, money);
  countUp($('#hD'), h.pct, x => Math.round(x) + ' %');
  if ($('#hU')) countUp($('#hU'), h.ultN, x => Math.round(x).toLocaleString('es-CO'));
}
function renderHoyReto() {
  const c = S.reto;
  if (!c) { $('#hoyReto').innerHTML = `<span class="lbl">${esc(t('hoyReto'))}</span><h3>${esc(t('cargando'))}</h3>`; return; }
  $('#hoyReto').dataset.reto = '1';
  $('#hoyReto').innerHTML = `<span class="lbl">${esc(t('hoyReto'))} · ${esc(titleCase(c.muni))}, ${esc(titleCase(c.depto))}</span>
    <h3>${esc(c.objeto.slice(0, 160))}${c.objeto.length > 160 ? '…' : ''}</h3>
    <p class="date">${esc(c.entidad)} · <b style="color:var(--ink)">${money(c.valor)}</b></p>
    <p style="margin:8px 0;font-size:.9rem">${esc(t('hoyRetoP'))}</p>
    <button class="btn dark sm">${esc(t('abrirReto'))}</button>`;
}
async function loadHoy() {
  renderHoyFecha(); renderHoyProg(); renderHoyTip(); renderHoyNum(); renderHoyReto();
  // Los datos abiertos del SECOP llegan con 1 o 2 días de atraso: se muestran los últimos 7 días y el último día ya publicado.
  const desde = bogota(new Date(Date.now() - 7 * DAY)) + 'T00:00:00';
  const campos = ['id_contrato','referencia_del_contrato','nombre_entidad','departamento','ciudad','estado_contrato','objeto_del_contrato','tipo_de_contrato','modalidad_de_contratacion',
    'fecha_de_firma','fecha_de_inicio_del_contrato','fecha_de_fin_del_contrato','proveedor_adjudicado','documento_proveedor','valor_del_contrato','valor_pagado','valor_de_pago_adelantado','dias_adicionados','origen_de_los_recursos','urlproceso'];
  const Q = o => CFG.api + '?' + new URLSearchParams(o);
  try {
    const [dias, dir, top] = await Promise.all([
      getJSON(Q({ '$select': 'date_trunc_ymd(fecha_de_firma) as d,count(id_contrato) as n,sum(valor_del_contrato) as v', '$where': `fecha_de_firma >= '${desde}'`, '$group': 'd', '$order': 'd' }), 30000),
      getJSON(Q({ '$select': 'count(id_contrato) as n', '$where': `fecha_de_firma >= '${desde}' AND upper(modalidad_de_contratacion) like '%DIRECTA%'` }), 30000),
      getJSON(Q({ '$select': campos.join(','), '$where': `fecha_de_firma >= '${desde}' AND valor_del_contrato < 50000000000000 AND ciudad != 'No Definido'`, '$order': 'valor_del_contrato DESC', '$limit': '60' }), 30000)
    ]);
    const total = dias.reduce((a, r) => a + num(r.n), 0);
    if (!total) throw new Error('sin datos');
    const ult = [...dias].reverse().find(r => num(r.n) >= 300) || dias[dias.length - 1];
    S.hoy = { total, valor: dias.reduce((a, r) => a + num(r.v), 0), pct: Math.round(num(dir[0] && dir[0].n) / total * 100),
      ultN: num(ult.n), ultD: toDate(ult.d), fuente: 'vivo' };
    pickReto(top);
    setStatus(true);
  } catch (e) {
    console.warn('Hoy en vivo no disponible', e);
    try {
      const h = await getJSON(CFG.respaldoHoy + '?v=' + Date.now(), 15000);
      S.hoy = { total: h.total, valor: h.valor, pct: h.pctDirecta, dias: h.dias, fuente: 'respaldo', nota: fNow(new Date(h.actualizado)) };
      pickReto(h.top || []);
      setStatus(false, t('respaldo', { h: fNow(new Date(h.actualizado)) }));
    } catch { setStatus(false, t('errorVivo')); }
  }
  renderHoyNum(); renderHoyReto(); renderTicker();
}
function pickReto(rows) {
  const cand = rows.map(normalize).filter(c => c.valor > 5e7 && c.valor < 5e13 && c.objeto.length > 20)
    .sort((a, b) => b.valor - a.valor).slice(0, 40);
  if (!cand.length) return;
  const doy = Math.floor((TODAY() - new Date(TODAY().getFullYear(), 0, 1)) / DAY);
  const obras = cand.filter(c => c.obra);
  const pool = obras.length >= 3 ? obras : cand;
  S.reto = analyze([pool[doy % pool.length]], true)[0];
}
function renderTicker() {
  const tk = [...t('tick')];
  if (S.hoy) tk.splice(1, 0, `${S.hoy.total.toLocaleString('es-CO')} ${t('hoyFirmados')}`, `${S.hoy.pct} % ${t('hoyDirecta')}`);
  $('#ticker').innerHTML = [...tk, ...tk].map(x => `<span>${esc(x)}</span>`).join('');
}
function setStatus(ok, msg) {
  S.liveOk = ok;
  $('#status').innerHTML = ok ? `<span class="live"></span>${esc(t('vivo', { h: fNow() }))}` : esc(msg || '');
}

/* ---------- Laboratorio: contratos reales ---------- */
const CLOSED = /terminad|cerrad|cancelad|liquidad|cedid|borrador/i;
function normalize(r) {
  const url = (r.urlproceso && (r.urlproceso.url || r.urlproceso)) || '';
  return {
    id: r.id_contrato || r.referencia_del_contrato || Math.random().toString(36).slice(2),
    ref: r.referencia_del_contrato || '', entidad: (r.nombre_entidad || '').trim(), estado: r.estado_contrato || '',
    objeto: (r.objeto_del_contrato || '').replace(/\s+/g, ' ').trim(), tipo: r.tipo_de_contrato || '', modalidad: r.modalidad_de_contratacion || '',
    firma: toDate(r.fecha_de_firma), inicio: toDate(r.fecha_de_inicio_del_contrato), fin: toDate(r.fecha_de_fin_del_contrato),
    proveedor: (r.proveedor_adjudicado || '').trim(), nit: r.documento_proveedor || '',
    valor: num(r.valor_del_contrato), pagado: num(r.valor_pagado), anticipo: num(r.valor_de_pago_adelantado), dias: num(r.dias_adicionados),
    origen: r.origen_de_los_recursos || '', url: typeof url === 'string' ? url : '',
    depto: r.departamento || S.depto, muni: r.ciudad || S.muni
  };
}
function analyze(list, suelto) {
  const hoy = TODAY(), byNit = {};
  list.forEach(c => { c.abierto = !CLOSED.test(c.estado); if (c.abierto && c.nit && !/no definido/i.test(c.nit)) byNit[c.nit] = (byNit[c.nit] || 0) + 1; });
  list.forEach(c => {
    const A = [], ini = c.inicio || c.firma, dur = c.fin && ini ? Math.max(1, (c.fin - ini) / DAY) : 0;
    c.tiempoPct = dur ? clamp(Math.round((hoy - ini) / DAY / dur * 100)) : 0;
    c.pagPct = c.valor ? clamp(Math.round(c.pagado / c.valor * 100)) : 0;
    c.vencido = !!(c.abierto && c.fin && c.fin < hoy); c.diasVencido = c.vencido ? Math.round((hoy - c.fin) / DAY) : 0;
    c.directa = /directa/i.test(c.modalidad);
    c.obra = /obra/i.test(c.tipo) || /^\s*(construcci|mejoramiento|adecuaci|pavimenta|rehabilita|mantenimiento)/i.test(c.objeto);
    c.repetido = c.abierto && !suelto ? (byNit[c.nit] || 0) : 0;
    if (c.abierto) {
      if (c.vencido) A.push({ s:3, x:t('aVencido', { d: c.diasVencido }) });
      if (/suspend/i.test(c.estado)) A.push({ s:3, x:t('aSuspendido') });
      if (!c.vencido && c.valor > 0) {
        if (c.pagado === 0 && c.tiempoPct >= 50) A.push({ s:1, x:t('aSinPagos', { t: c.tiempoPct }) });
        else if (c.tiempoPct >= 80 && c.pagPct < 30) A.push({ s:2, x:t('aTarde', { t: c.tiempoPct, p: c.pagPct }) });
      }
      if (c.pagPct >= 90 && c.tiempoPct < 50) A.push({ s:2, x:t('aPagadoAntes', { p: c.pagPct, t: c.tiempoPct }) });
      if (c.repetido >= 3) A.push({ s: c.repetido >= 6 ? 2 : 1, x:t('aConcentra', { n: c.repetido }) });
    }
    if (c.dias > 0) { const orig = dur - c.dias, grave = orig > 0 && c.dias / orig >= .5; A.push({ s: grave ? 3 : 2, x: t(grave ? 'aProrrogaGrave' : 'aProrroga', { d: Math.round(c.dias) }) }); }
    if (c.anticipo > 0) A.push({ s: c.valor && c.anticipo / c.valor >= .3 ? 2 : 1, x:t('aAnticipo', { v: money(c.anticipo) }) });
    if (c.directa && c.valor >= 2e8) A.push({ s:2, x:t('aDirecta', { v: money(c.valor) }) });
    c.alertas = A.sort((a, b) => b.s - a.s); c.sev = A.length ? A[0].s : 0;
  });
  return list;
}
async function loadMunicipios() {
  try { S.munis = await getJSON('data/municipios.json', 15000); } catch { S.munis = []; }
  renderMuniSelects();
}
function renderMuniSelects() {
  const deps = [...new Set(S.munis.map(m => m.d))].sort((a, b) => a.localeCompare(b, 'es'));
  if (!deps.some(d => norm(d) === norm(S.depto))) deps.unshift(S.depto);
  $('#fDepto').innerHTML = deps.map(d => `<option value="${esc(d)}">${esc(titleCase(d))}</option>`).join('');
  $('#fDepto').value = deps.find(d => norm(d) === norm(S.depto)); S.depto = $('#fDepto').value;
  renderMuniOptions();
}
function renderMuniOptions() {
  let ms = [...new Set(S.munis.filter(m => norm(m.d) === norm(S.depto)).map(m => m.c))].sort((a, b) => a.localeCompare(b, 'es'));
  if (!ms.some(m => norm(m) === norm(S.muni))) ms.unshift(S.muni);
  $('#fMuni').innerHTML = ms.map(m => `<option value="${esc(m)}">${esc(titleCase(m))}</option>`).join('');
  $('#fMuni').value = ms.find(m => norm(m) === norm(S.muni)); S.muni = $('#fMuni').value;
}
let reqN = 0;
async function loadMuni() {
  const my = ++reqN, m = titleCase(S.muni);
  $('#cards').innerHTML = `<div class="empty">${esc(t('cargandoMuni', { m }))}</div>`; $('#labStats').innerHTML = ''; $('#btnMore').hidden = true;
  const desde = bogota(new Date(Date.now() - CFG.anios * 365 * DAY));
  const p = new URLSearchParams({ '$where': `upper(departamento)='${sq(S.depto.toUpperCase())}' AND upper(ciudad)='${sq(S.muni.toUpperCase())}' AND fecha_de_firma >= '${desde}'`, '$order': 'fecha_de_firma DESC', '$limit': '3000' });
  let rows = null;
  try { rows = await getJSON(CFG.api + '?' + p, 40000); } catch (e) { console.warn('Laboratorio sin datos', e); }
  if (my !== reqN) return;
  if (!rows) { S.all = []; $('#cards').innerHTML = `<div class="empty">${esc(t('errorMuni'))}</div>`; renderChips(); return; }
  S.all = analyze(rows.map(normalize)); S.shown = CFG.page;
  renderChips(); renderLabStats(); renderCards();
  const h = location.hash.match(/^#c=(.+)/); if (h) openContract(decodeURIComponent(h[1]));
}
const FILTROS = {
  todos: () => true, obras: c => c.obra, directa: c => c.directa, alertas: c => c.sev > 0, vencidos: c => c.vencido, prorrogas: c => c.dias > 0
};
function renderChips() {
  const ch = t('chips');
  $('#chips').innerHTML = Object.keys(FILTROS).map(k => `<button class="chip${S.chip === k ? ' on' : ''}" data-chip="${k}">${esc(ch[k])}<b>${S.all.filter(FILTROS[k]).length}</b></button>`).join('');
}
function renderLabStats() {
  const n = S.all.length, v = S.all.reduce((s, c) => s + (c.valor < 5e13 ? c.valor : 0), 0), d = n ? Math.round(S.all.filter(c => c.directa).length / n * 100) : 0;
  $('#labStats').innerHTML = `<div><b id="lN">0</b><span>${esc(t('stN'))}</span></div><div><b id="lV">$0</b><span>${esc(t('stV'))}</span></div><div><b id="lD">0 %</b><span>${esc(t('stD'))}</span></div>`;
  countUp($('#lN'), n, x => Math.round(x).toLocaleString('es-CO')); countUp($('#lV'), v, money); countUp($('#lD'), d, x => Math.round(x) + ' %');
}
function viewList() {
  const q = norm(S.q);
  return S.all.filter(FILTROS[S.chip]).filter(c => !q || norm(c.objeto + ' ' + c.proveedor + ' ' + c.entidad + ' ' + c.nit + ' ' + c.ref).includes(q))
    .sort((a, b) => S.chip === 'alertas' ? b.sev - a.sev || b.valor - a.valor : 0);
}
function card(c, i) {
  return `<article class="card s${c.sev}" data-id="${esc(c.id)}" style="animation-delay:${(i % CFG.page) * 40}ms">
    <div class="top"><span>${esc(c.entidad.slice(0, 48))}</span><span>${fDate(c.firma)}</span></div>
    <h4>${esc(c.objeto)}</h4><div class="val">${money(c.valor)}</div><div class="prov">${esc(c.proveedor)}</div>
    ${c.alertas.slice(0, 2).map(a => `<span class="al s${a.s}">${esc(a.x)}</span>`).join('')}</article>`;
}
function renderCards() {
  const v = viewList();
  $('#cards').innerHTML = v.length ? v.slice(0, S.shown).map(card).join('') : `<div class="empty">${esc(t('sinContratos'))}</div>`;
  $('#btnMore').hidden = v.length <= S.shown;
}

/* ---------- Lectura guiada de un contrato ---------- */
function modTxt(m) {
  const md = t('mod'), x = norm(m);
  if (/directa/.test(x)) return md.directa; if (/licitaci/.test(x)) return md.licit; if (/abreviada|subasta/.test(x)) return md.abrev;
  if (/concurso/.test(x)) return md.concurso; if (/minima/.test(x)) return md.minima; if (/especial/.test(x)) return md.especial; return md.otra;
}
function preguntaTxt(c) {
  const ref = c.ref || c.id;
  const pts = [];
  if (lang === 'es') {
    pts.push(`el porcentaje de avance físico y financiero del contrato ${ref}`);
    pts.push('los informes de supervisión o interventoría y los soportes de pago');
    if (c.dias > 0) pts.push(`la justificación de los ${Math.round(c.dias)} días de prórroga registrados`);
    if (c.vencido) pts.push(`por qué el contrato sigue abierto si su fecha de terminación fue el ${fDate(c.fin)}, y si ya se recibió y se liquidó`);
    if (c.anticipo > 0) pts.push(`el plan de inversión y la amortización del anticipo de ${money(c.anticipo)}`);
    if (c.directa) pts.push('la causal legal que permitió la contratación directa y los estudios previos que la soportan');
    return `Como ciudadano(a) y en ejercicio del control social (Ley 850 de 2003), solicito respetuosamente a ${c.entidad || 'la entidad'} informar y publicar en el SECOP II: ${pts.join('; ')}. Gracias.`;
  }
  pts.push(`the physical and financial progress of contract ${ref}`);
  pts.push('the supervision reports and payment records');
  if (c.dias > 0) pts.push(`the justification for the ${Math.round(c.dias)} days of extension recorded`);
  if (c.vencido) pts.push(`why the contract is still open when it was due to end on ${fDate(c.fin)}, and whether it was received and settled`);
  if (c.anticipo > 0) pts.push(`the investment plan and repayment of the ${money(c.anticipo)} advance`);
  if (c.directa) pts.push('the legal ground that allowed the direct award and the preliminary studies supporting it');
  return `As a citizen exercising social oversight (Law 850 of 2003), I respectfully ask ${c.entidad || 'the agency'} to report and publish on SECOP II: ${pts.join('; ')}. Thank you.`;
}
const field = (k, v, h, d = 0, extra = '') => `<div class="field" style="animation-delay:${d * 45}ms"><div class="k">${esc(k)}</div><div class="v">${v}</div>${extra}${h ? `<div class="h">${h}</div>` : ''}</div>`;
function findC(id) { return S.all.find(x => x.id === id) || (S.reto && S.reto.id === id ? S.reto : null); }
function openContract(id) {
  const c = findC(id); if (!c) return;
  const nProv = S.all.filter(x => x.nit && x.nit === c.nit && x.abierto).length || (c.abierto ? 1 : 0);
  const meter = `<div class="meter"><i style="width:${c.pagPct}%;background:var(--yel)"></i></div><div class="date">${esc(t('pagadoP', { p: c.pagPct }))}</div>
    <div class="meter"><i style="width:${c.tiempoPct}%;background:var(--blue)"></i></div><div class="date">${esc(t('tiempo', { p: c.tiempoPct }))}</div>`;
  let k = 0;
  $('#sheetCard').innerHTML = `<div class="lec-hd"><button class="x" data-close aria-label="${esc(t('cerrar'))}">×</button>
      <span class="num">${esc(t('lectura'))} · ${esc(titleCase(c.muni))}</span><h2>${esc(c.objeto.slice(0, 220))}${c.objeto.length > 220 ? '…' : ''}</h2></div>
    <div class="sh-body">
      ${narrBar('c')}
      ${field(t('fAlertas'), c.alertas.length ? c.alertas.map(a => `<span class="al s${a.s}">${esc(a.x)}</span>`).join(' ') : `<span style="font-weight:500">${esc(t('sinAlertas'))}</span>`, '', k++)}
      ${field(t('fObjeto'), esc(c.objeto), t('hObjeto'), k++)}
      ${field(t('fEntidad'), esc(c.entidad), t('hEntidad'), k++)}
      ${field(t('fModalidad'), esc(c.modalidad || '—'), esc(modTxt(c.modalidad)), k++)}
      ${field(t('fTipo'), esc(c.tipo || '—'), '', k++)}
      ${field(t('fProv'), `${esc(c.proveedor || '—')} <span class="date">· ${esc(c.nit)}</span>`, t('hProv', { n: nProv }), k++)}
      ${field(t('fValor'), money(c.valor), t('hValor'), k++)}
      ${field(t('fPagado'), money(c.pagado), t('hPagado'), k++, meter)}
      ${field(t('fPlazo'), `${esc(t('inicio'))}: ${fDate(c.inicio || c.firma)} · ${esc(t('fin'))}: ${fDate(c.fin)}`, t('hPlazo'), k++)}
      ${c.dias > 0 ? field(t('fDias'), Math.round(c.dias) + ' ' + (lang === 'es' ? 'días' : 'days'), t('hDias'), k++) : ''}
      ${c.anticipo > 0 ? field(t('fAnticipo'), money(c.anticipo), t('hAnticipo'), k++) : ''}
      ${field(t('fEstado'), esc(c.estado || '—'), t('hEstado'), k++)}
      ${c.origen ? field(t('fOrigen'), esc(c.origen), t('hOrigen'), k++) : ''}
      ${field(t('fRef'), esc(c.ref || '—') + ` <span class="date">· ${esc(c.id)}</span>`, '', k++)}
      <div class="field"><div class="k">${esc(t('preguntar'))}</div><p class="date" style="margin:4px 0">${esc(t('obsNota'))}</p>
        <textarea class="obs" id="obsTxt">${esc(preguntaTxt(c))}</textarea>
        <div class="links" style="margin:0"><button class="btn dark sm" data-copyobs>${esc(t('copiar'))}</button></div></div>
      <div class="links">
        ${c.url ? `<a class="btn primary" href="${esc(c.url)}" target="_blank" rel="noopener" data-secop>${esc(t('verSecop'))}</a>` : `<span class="date">${esc(t('sinUrl'))}</span>`}
        <a class="btn dark" href="${LINKS.veedor}?m=${encodeURIComponent(c.depto + '|' + c.muni)}#c=${encodeURIComponent(c.id)}" target="_blank" rel="noopener">${esc(t('peticion'))}</a>
        <button class="btn wa" data-sharec="${esc(c.id)}">${esc(t('compartirC'))}</button>
      </div>
    </div>`;
  $('#sheet').hidden = false; $('#sheetCard').scrollTop = 0; document.body.style.overflow = 'hidden';
  $('#sheetCard').dataset.id = c.id;
  history.replaceState(null, '', '#c=' + encodeURIComponent(c.id));
  if (c.obra) mision(0); if (c.directa) mision(1); if (c.sev > 0) mision(2);
}

/* ---------- Misiones ---------- */
function mision(i) {
  if (S.mis[i]) return;
  S.mis[i] = new Date().toISOString(); store.set('mis', S.mis);
  toast((lang === 'es' ? 'Misión cumplida: ' : 'Mission complete: ') + t('mis')[i][0]);
  renderMisiones();
}
function renderMisiones() {
  const m = t('mis'), n = m.filter((_, i) => S.mis[i]).length;
  $('#misMeta').textContent = t('misMeta', { n, t: m.length });
  $('#mis').innerHTML = m.map(([b, s], i) => `<li class="${S.mis[i] ? 'ok' : ''}" data-n="${i + 1}" style="animation-delay:${i * 50}ms"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('');
}

/* ---------- Glosario ---------- */
function renderGlosario() {
  const q = norm($('#gq').value);
  const items = GLOSARIO.map(g => lang === 'es' ? [g[0], g[1]] : [g[2], g[3]]).filter(([a, b]) => !q || norm(a + ' ' + b).includes(q))
    .sort((a, b) => a[0].localeCompare(b[0], lang));
  $('#gloMeta').textContent = t('gloMeta', { n: GLOSARIO.length });
  $('#glo').innerHTML = items.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
}

/* ---------- Examen y certificado ---------- */
function bank() { return [...LESSONS.flatMap(l => L(l).quiz), ...EXTRA_QUIZ[lang]]; }
function renderExam() {
  const E = S.exam, box = $('#exam');
  if (!E) {
    const falta = LESSONS.length - S.done.length, best = store.get('best', null);
    box.innerHTML = `<span class="lbl">${esc(t('tExa'))}</span><h2>${esc(t('exaT'))}</h2><p>${esc(t('exaP'))}</p>
      ${falta > 0 ? `<p style="opacity:.8;margin-top:8px">${esc(t('exaFalta', { n: falta }))}</p>` : ''}
      <div class="hero-actions"><button class="btn primary" data-exam="go">${esc(t('exaGo'))}</button>
      ${best && best.s >= 8 ? `<button class="btn ghost" data-exam="cert">${esc(t('certGen'))}</button>` : ''}</div>`;
    return;
  }
  if (E.i < E.qs.length) {
    const q = E.qs[E.i];
    box.innerHTML = `<span class="lbl">${esc(t('exaPreg', { n: E.i + 1, t: E.qs.length }))}</span>
      <div class="exam-prog"><i style="width:${E.i / E.qs.length * 100}%"></i></div>
      <div class="qq"><p style="font-size:1.1rem">${esc(q.q)}</p>${q.op.map((o, oi) => `<button class="opt" data-eo="${oi}">${esc(o)}</button>`).join('')}<div class="exp" hidden></div></div>
      <button class="btn primary" data-exam="next" hidden>${esc(E.i === E.qs.length - 1 ? t('exaVer') : t('exaSig'))}</button>`;
    return;
  }
  const ok = E.s >= 8;
  box.innerHTML = `<span class="lbl">${esc(t('exaT'))}</span><div class="score">${E.s}/10</div><h2 style="margin-top:8px">${esc(ok ? t('exaOk') : t('exaNo'))}</h2>
    ${ok ? `<label style="display:block;margin-top:10px">${esc(t('certNombre'))}<input class="f-in" id="certName" value="${esc(store.get('nombre', ''))}" autocomplete="name"></label>
      <div class="hero-actions"><button class="btn primary" data-exam="gen">${esc(t('certGen'))}</button></div><div id="certOut"></div>`
    : `<div class="hero-actions"><button class="btn primary" data-exam="go">${esc(t('exaOtra'))}</button><a class="btn ghost" href="#curso">${esc(t('repasar'))}</a></div>`}`;
}
function startExam() {
  const qs = bank().map(q => ({ q, r: Math.random() })).sort((a, b) => a.r - b.r).slice(0, 10).map(x => x.q);
  S.exam = { qs, i: 0, s: 0 }; renderExam(); $('#examen').scrollIntoView({ behavior: 'smooth' });
}
function answerExam(btn) {
  const E = S.exam, q = E.qs[E.i], oi = +btn.dataset.eo, box = btn.closest('.qq');
  box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (k === q.ok) b.classList.add('ok'); });
  if (oi === q.ok) E.s++; else btn.classList.add('bad');
  const ex = box.querySelector('.exp'); ex.hidden = false; ex.textContent = (oi === q.ok ? t('bien') : t('mal')) + ' ' + q.exp;
  $('[data-exam="next"]').hidden = false;
}
function nextExam() {
  const E = S.exam; E.i++;
  if (E.i >= E.qs.length) { const best = store.get('best', { s: 0 }); if (E.s >= best.s) store.set('best', { s: E.s, f: new Date().toISOString() }); }
  renderExam();
}
function certCode() {
  let c = store.get('code', ''); if (!c) { c = 'ES-' + Date.now().toString(36).toUpperCase().slice(-6) + '-' + Math.random().toString(36).slice(2, 5).toUpperCase(); store.set('code', c); }
  return c;
}
function wrap(ctx, text, x, y, maxW, lh) {
  const words = text.split(' '); let line = '', yy = y;
  for (const w of words) { const test = line ? line + ' ' + w : w; if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; } else line = test; }
  if (line) ctx.fillText(line, x, yy); return yy;
}
async function makeCert(nombre, score) {
  const W = 1600, H = 1130, cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.id = 'certCanvas';
  const x = cv.getContext('2d');
  await document.fonts.ready;
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b1a33'); g.addColorStop(1, '#132a52');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,200,61,.10)'; x.beginPath(); x.arc(W - 120, H - 80, 330, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#ffc83d'; x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80);
  x.lineWidth = 2; x.strokeRect(58, 58, W - 116, H - 116);
  x.fillStyle = '#ffc83d'; x.fillRect(W / 2 - 140, 112, 280, 8);
  x.textAlign = 'center';
  x.fillStyle = '#ffc83d'; x.font = '800 30px Inter, sans-serif'; x.fillText('ESCUELA SECOP · VIBRAS POSITIVAS HM', W / 2, 180);
  x.fillStyle = '#fff'; x.font = '68px "Archivo Black", Inter, sans-serif'; x.fillText(t('certT').toUpperCase(), W / 2, 290);
  x.font = '500 34px Inter, sans-serif'; x.fillStyle = '#cdd6e6'; x.fillText(t('certP1'), W / 2, 380);
  x.fillStyle = '#ffc83d'; let fs = 92; x.font = `${fs}px "Archivo Black", Inter, sans-serif`;
  while (x.measureText(nombre).width > W - 260 && fs > 40) { fs -= 4; x.font = `${fs}px "Archivo Black", Inter, sans-serif`; }
  x.fillText(nombre, W / 2, 500);
  x.fillStyle = '#fff'; x.font = '500 36px Inter, sans-serif';
  const y2 = wrap(x, t('certP2'), W / 2, 590, W - 360, 50);
  x.font = '800 36px Inter, sans-serif'; x.fillText(t('certP3', { s: score }), W / 2, y2 + 64);
  const fecha = new Date().toLocaleDateString(loc(), { timeZone: CFG.tz, day: 'numeric', month: 'long', year: 'numeric' });
  x.font = '600 28px Inter, sans-serif'; x.fillStyle = '#cdd6e6';
  x.textAlign = 'left'; x.fillText(fecha, 120, H - 170); x.fillText((lang === 'es' ? 'Código ' : 'Code ') + certCode(), 120, H - 128);
  x.textAlign = 'right'; x.fillStyle = '#fff'; x.fillText('escuela-secop.netlify.app', W - 120, H - 170); x.fillStyle = '#cdd6e6'; x.fillText('Vibras Positivas HM · 311 770 0431', W - 120, H - 128);
  x.textAlign = 'center'; x.font = '500 22px Inter, sans-serif'; x.fillStyle = 'rgba(255,255,255,.6)'; x.fillText(t('certNota'), W / 2, H - 80);
  return cv;
}
async function genCert() {
  const nombre = ($('#certName') ? $('#certName').value : store.get('nombre', '')).trim().replace(/\s+/g, ' ');
  if (!nombre) { $('#certName') && $('#certName').focus(); return; }
  store.set('nombre', nombre);
  const best = store.get('best', { s: S.exam ? S.exam.s : 8 });
  const cv = await makeCert(nombre, Math.max(best.s, S.exam ? S.exam.s : 0));
  const out = $('#certOut'); out.innerHTML = ''; out.appendChild(cv);
  const url = cv.toDataURL('image/png'), fname = 'certificado-escuela-secop.png';
  const row = document.createElement('div'); row.className = 'hero-actions';
  row.innerHTML = `<a class="btn primary" download="${fname}" href="${url}">${esc(t('certDesc'))}</a><button class="btn wa" data-sharecert>${esc(t('certComp'))}</button>`;
  out.appendChild(row);
  cv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
async function shareCert() {
  const cv = $('#certCanvas'); if (!cv) return;
  const txt = t('certTxt') + ' ' + CFG.appUrl;
  try {
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const file = new File([blob], 'certificado-escuela-secop.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: txt }); addShare(); return; }
  } catch {}
  window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); addShare();
}

/* ---------- Compartir ---------- */
function addShare() { S.shares++; store.set('shares', S.shares); $('#camN').textContent = S.shares; if (S.shares >= 3) mision(5); }
async function share(text, url) {
  addShare();
  if (navigator.share) { try { await navigator.share({ title: 'Escuela SECOP', text, url }); return; } catch {} }
  window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank');
}

/* ---------- Pestañas y animaciones ---------- */
function observe() {
  const tabs = $$('#tabs a');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { tabs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); const on = $('#tabs a.on'); on && on.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['hoy','curso','lab','misiones','glosario','examen','campana'].forEach(id => io.observe(document.getElementById(id)));
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
  $$('section').forEach(s => { s.classList.add('reveal'); rv.observe(s); });
}

/* ---------- Eventos ---------- */
document.addEventListener('click', e => {
  const nb = e.target.closest('[data-narr]');
  if (nb) {
    const a = nb.dataset.narr, tipo = nb.closest('.narr').dataset.tipo;
    if (a === 'seg') { N.seguido = nb.checked; store.set('seguido', N.seguido); return; }
    if (a === 'play') { if (tipo === 'l') leerLeccion(); else if (tipo === 'c') leerContrato(); else narrar([{ t: t('bienvenida'), el: null }], nb.closest('.hero')); return; }
    if (a === 'pause') return pausar();
    if (a === 'stop') return detener();
    if (a === 'rate') { const rs = [0.85, 1, 1.15, 1.3]; N.rate = rs[(rs.indexOf(N.rate) + 1) % rs.length]; store.set('rate', N.rate); pintarNarr();
      if (N.on && !N.paused) { speechSynthesis.cancel(); setTimeout(decir, 60); } return; }
  }
  const el = e.target.closest('[data-lec],[data-lq],[data-mark],[data-close],[data-golab],[data-goexam],[data-chip],[data-id],[data-exam],[data-eo],[data-copyobs],[data-secop],[data-sharec],[data-sharecert],#hoyReto[data-reto]');
  if (!el) { if (e.target.classList.contains('sheet')) closeSheets(); return; }
  if (el.dataset.close !== undefined) return closeSheets();
  if (el.dataset.lq !== undefined) return answerLessonQ(el);
  if (el.dataset.mark !== undefined) return markDone(+el.dataset.mark);
  if (el.dataset.lec !== undefined) return openLesson(+el.dataset.lec);
  if (el.dataset.golab !== undefined) { closeSheets(); $('#lab').scrollIntoView({ behavior: 'smooth' }); return; }
  if (el.dataset.goexam !== undefined) { closeSheets(); $('#examen').scrollIntoView({ behavior: 'smooth' }); return; }
  if (el.dataset.chip) { S.chip = el.dataset.chip; S.shown = CFG.page; renderChips(); renderCards(); return; }
  if (el.dataset.id) return openContract(el.dataset.id);
  if (el.dataset.reto) return S.reto && openContract(S.reto.id);
  if (el.dataset.eo !== undefined) return answerExam(el);
  if (el.dataset.exam === 'go') return startExam();
  if (el.dataset.exam === 'next') return nextExam();
  if (el.dataset.exam === 'gen') return genCert();
  if (el.dataset.exam === 'cert') { S.exam = { qs: [], i: 0, s: store.get('best', { s: 8 }).s }; renderExam(); return; }
  if (el.dataset.copyobs !== undefined) { copy($('#obsTxt').value); mision(4); return; }
  if (el.dataset.secop !== undefined) { mision(3); return; }
  if (el.dataset.sharec) { const c = findC(el.dataset.sharec); return share(`${t('retoTxt')} ${c.objeto.slice(0, 110)} — ${money(c.valor)}`, CFG.appUrl + '?m=' + encodeURIComponent(c.depto + '|' + c.muni) + '#c=' + encodeURIComponent(c.id)); }
  if (el.dataset.sharecert !== undefined) return shareCert();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheets(); });
$('#btnLang').onclick = () => {
  detener();
  lang = lang === 'es' ? 'en' : 'es'; store.set('lang', lang);
  $('#narrHero').innerHTML = narrBar('w');
  applyI18n(); renderLessons(); renderHoyFecha(); renderHoyProg(); renderHoyTip(); renderHoyNum(); renderHoyReto(); renderTicker();
  S.all = analyze(S.all); renderChips(); renderCards(); if (S.all.length) renderLabStats(); renderMisiones(); renderGlosario();
  if (S.exam && S.exam.i < S.exam.qs.length) S.exam = null; renderExam();
  if (S.liveOk) setStatus(true);
  if (!$('#lesson').hidden) openLesson(+$('#lessonCard').dataset.i);
  if (!$('#sheet').hidden) openContract($('#sheetCard').dataset.id);
};
$('#btnRefresh').onclick = async () => {
  const b = $('#btnRefresh'); b.classList.add('loading'); b.disabled = true;
  $('#status').textContent = t('cargando');
  await Promise.all([loadHoy(), loadMuni()]);
  b.classList.remove('loading'); b.disabled = false;
};
$('#fDepto').onchange = e => { S.depto = e.target.value; S.muni = ''; renderMuniOptions(); store.set('muni', [S.depto, S.muni]); S.chip = 'todos'; loadMuni(); };
$('#fMuni').onchange = e => { S.muni = e.target.value; store.set('muni', [S.depto, S.muni]); S.chip = 'todos'; loadMuni(); };
let qT; $('#q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { S.q = e.target.value; S.shown = CFG.page; renderCards(); }, 180); });
$('#gq').addEventListener('input', renderGlosario);
$('#btnMore').onclick = () => { S.shown += CFG.page; renderCards(); };
$('#btnShare').onclick = () => share(t('shareTxt'), CFG.appUrl);
$('#btnWa').addEventListener('click', addShare);
let lastLoad = Date.now();
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastLoad > 5 * 60e3) { lastLoad = Date.now(); loadHoy(); } });

/* ---------- Arranque ---------- */
if (N.ok) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; }
$('#narrHero').innerHTML = narrBar('w');
applyI18n(); slides(); renderLessons(); renderMisiones(); renderGlosario(); renderExam(); observe();
$('#camN').textContent = S.shares;
$('#status').textContent = t('cargando');
loadHoy();
loadMunicipios().then(loadMuni);
const hl = location.hash.match(/^#lec=(.+)/); if (hl) { const i = LESSONS.findIndex(l => l.id === hl[1]); if (i >= 0) openLesson(i); }
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
