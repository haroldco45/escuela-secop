/* Escuela SECOP · Vibras Positivas HM
   Contenido del curso: lecciones, glosario y banco de preguntas, en español e inglés. */
const FOTO = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f) + '?width=1400';
const FOTOS = {
  plaza: FOTO('Plaza de Bolívar en Bogotá (Colombia).jpg'),
  capitolio: FOTO('Capitolio Nacional de Colombia (Bogotá) 01.JPG'),
  justicia: FOTO('Palacio de Justicia de Colombia - Bogotá - Colombia 2024.jpg'),
  puente: FOTO('Puente en construcción en Atalaya, Cúcuta.jpeg'),
  laptop: FOTO('Man with smartphone and laptop (Unsplash).jpg'),
  celular: FOTO('Smartphone Use.jpg'),
  hospital: FOTO('Complejo Médico - Hospital Internacional de Colombia HIC.jpg'),
  colegio: FOTO('Institución Educativa Efe Gómez sede Marco Fidel Suárez - Fredonia.jpg'),
  via: FOTO('Construction workers examine new road surface.jpg'),
  asfalto: FOTO('Asphalt paver working.jpg'),
  carretera: FOTO('Paz tras la tormenta - Carretera Murillo-Manizales.jpg'),
  caucasia: FOTO('Iglesia de la Sagrada Familia-Caucasia.jpg')
};

const LINKS = {
  busqueda: 'https://community.secop.gov.co/Public/Tendering/ContractNoticeManagement/Index?currentLanguage=es-CO&Page=login&Country=CO&SkinName=CCE',
  registro: 'https://community.secop.gov.co/sts/cce/login.aspx',
  guiaVeedor: 'https://www.colombiacompra.gov.co/wp-content/uploads/2024/09/20200319guiappregistroveedorv1.pdf',
  guiaBusqueda: 'https://colombiacompra.gov.co/wp-content/uploads/2024/09/20190315_bp_guia_busquedapublica_ciudadano_v3.pdf',
  guiaObs: 'https://colombiacompra.gov.co/wp-content/uploads/2024/10/cce-sec-gi-03provpcpresentarobservaciones07-09-2020.pdf',
  datos: 'https://www.datos.gov.co/d/jbjy-vk9h',
  cce: 'https://www.colombiacompra.gov.co/',
  ley850: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=10570',
  veedor: 'https://yo-soy-veedor.netlify.app/'
};

const LESSONS = [
{
  id: 'que-es', foto: FOTOS.laptop, min: 4,
  es: {
    t: '¿Qué es el SECOP?', sub: 'La vitrina donde el Estado muestra en qué gasta tu plata',
    body: [
      'El <b>SECOP</b> es el Sistema Electrónico de Contratación Pública. Ahí las alcaldías, gobernaciones, hospitales, colegios oficiales y ministerios publican lo que van a comprar o construir, quién se lo lleva, por cuánto y cómo va la ejecución.',
      'Lo administra la Agencia Nacional de Contratación Pública <b>Colombia Compra Eficiente</b>. Tiene tres plataformas, y conviene saber cuál es cuál:'
    ],
    pasos: [
      ['SECOP I', 'Es de publicidad: la entidad hace el proceso por fuera y sube los documentos. Todavía se usa, pero cada vez menos.'],
      ['SECOP II', 'Es transaccional: todo el proceso pasa en línea, desde los estudios previos hasta el contrato, los pagos y las modificaciones. Es la que más vas a usar.'],
      ['Tienda Virtual del Estado', 'Es donde las entidades compran con acuerdos marco: papelería, aseo, combustible, computadores, a precios ya negociados.'],
      ['Datos abiertos', 'Todo lo del SECOP también sale en datos.gov.co, en tablas que se pueden filtrar y descargar. Esta app los usa para enseñarte con contratos reales.']
    ],
    ojo: 'Para mirar contratos no necesitas usuario ni contraseña. La cuenta solo hace falta para opinar dentro de los procesos.',
    quiz: [
      { q: '¿Cuál plataforma del SECOP hace todo el proceso de contratación en línea?', op: ['SECOP I', 'SECOP II', 'La Tienda Virtual del Estado'], ok: 1, exp: 'En el SECOP II el proceso completo ocurre dentro de la plataforma; el SECOP I solo publica documentos.' },
      { q: '¿Necesitas registrarte para ver los contratos de tu municipio?', op: ['Sí, siempre', 'No, la búsqueda es pública', 'Solo si eres abogado'], ok: 1, exp: 'Cualquier persona puede consultar el SECOP sin cuenta.' }
    ]
  },
  en: {
    t: 'What is SECOP?', sub: 'The window where the State shows how it spends your money',
    body: [
      '<b>SECOP</b> is Colombia\'s Electronic Public Procurement System. Town halls, governorships, hospitals, public schools and ministries publish there what they will buy or build, who gets the contract, for how much and how it is going.',
      'It is run by the National Public Procurement Agency, <b>Colombia Compra Eficiente</b>. It has three platforms, and it helps to know which is which:'
    ],
    pasos: [
      ['SECOP I', 'Publication only: the agency runs the process outside and uploads the documents. Still used, but less and less.'],
      ['SECOP II', 'Transactional: the whole process happens online, from the preliminary studies to the contract, payments and changes. This is the one you will use most.'],
      ['State Virtual Store', 'Where agencies buy through framework agreements: stationery, cleaning, fuel, computers, at prices already negotiated.'],
      ['Open data', 'Everything in SECOP is also published on datos.gov.co as tables you can filter and download. This app uses them to teach you with real contracts.']
    ],
    ojo: 'You need no username or password to look at contracts. An account is only needed to comment inside the processes.',
    quiz: [
      { q: 'Which SECOP platform runs the whole procurement process online?', op: ['SECOP I', 'SECOP II', 'The State Virtual Store'], ok: 1, exp: 'In SECOP II the full process happens inside the platform; SECOP I only publishes documents.' },
      { q: 'Do you need to register to see your town\'s contracts?', op: ['Yes, always', 'No, search is public', 'Only if you are a lawyer'], ok: 1, exp: 'Anyone can search SECOP without an account.' }
    ]
  }
},
{
  id: 'derecho', foto: FOTOS.capitolio, min: 4,
  es: {
    t: 'Tu derecho a vigilar', sub: 'La ley está de tu lado',
    body: [
      'Vigilar los contratos no es un favor que te hacen: es un derecho. La <b>Constitución (artículo 270)</b> le da a la ciudadanía la vigilancia de la gestión pública, y varias leyes te respaldan:'
    ],
    pasos: [
      ['Ley 850 de 2003', 'Reglamenta las veedurías ciudadanas: qué pueden vigilar, sus funciones y cómo se forman.'],
      ['Ley 1757 de 2015', 'Es la ley de participación ciudadana; refuerza el control social a lo público.'],
      ['Ley 1712 de 2014', 'Ley de transparencia: la información pública debe estar disponible para todos.'],
      ['Artículo 23 y Ley 1755 de 2015', 'El derecho de petición: puedes preguntarle a cualquier entidad y debe responderte dentro de los plazos de ley.']
    ],
    extra: 'Puedes vigilar solo, como ciudadano, o formar una veeduría con otras personas. Las veedurías se inscriben ante la <b>Personería</b> municipal o distrital o ante la <b>Cámara de Comercio</b> (Ley 850, artículo 3), con un documento que diga quiénes la integran, qué van a vigilar, el nivel territorial y la duración. En comunidades indígenas, ante sus propias autoridades.',
    ojo: 'No necesitas permiso de nadie para mirar el SECOP ni para hacer una pregunta con un derecho de petición.',
    quiz: [
      { q: '¿Qué ley reglamenta las veedurías ciudadanas?', op: ['Ley 850 de 2003', 'Ley 100 de 1993', 'Ley 30 de 1992'], ok: 0, exp: 'La Ley 850 de 2003 reglamenta las veedurías ciudadanas.' },
      { q: '¿Dónde se inscribe una veeduría ciudadana?', op: ['En la Registraduría', 'En la Personería o en la Cámara de Comercio', 'En la Policía'], ok: 1, exp: 'Según el artículo 3 de la Ley 850, ante las personerías o las cámaras de comercio.' }
    ]
  },
  en: {
    t: 'Your right to watch', sub: 'The law is on your side',
    body: [
      'Watching contracts is not a favor: it is a right. The <b>Constitution (article 270)</b> gives citizens oversight of public management, and several laws back you up:'
    ],
    pasos: [
      ['Law 850 of 2003', 'Regulates citizen oversight groups (veedurías): what they can watch, their duties and how they are formed.'],
      ['Law 1757 of 2015', 'The citizen participation law; it strengthens social control over public affairs.'],
      ['Law 1712 of 2014', 'Transparency law: public information must be available to everyone.'],
      ['Article 23 and Law 1755 of 2015', 'The right of petition: you can ask any agency a question and it must answer within the legal deadlines.']
    ],
    extra: 'You can watch on your own, as a citizen, or form an oversight group with others. Groups register with the municipal or district <b>Personería</b> (ombudsman) or the <b>Chamber of Commerce</b> (Law 850, article 3), with a document stating its members, what they will watch, the territorial level and duration. Indigenous communities register with their own authorities.',
    ojo: 'You need nobody\'s permission to look at SECOP or to ask a question through a petition.',
    quiz: [
      { q: 'Which law regulates citizen oversight groups?', op: ['Law 850 of 2003', 'Law 100 of 1993', 'Law 30 of 1992'], ok: 0, exp: 'Law 850 of 2003 regulates citizen oversight groups.' },
      { q: 'Where is a citizen oversight group registered?', op: ['At the National Registry', 'At the Personería or the Chamber of Commerce', 'At the Police'], ok: 1, exp: 'Under article 3 of Law 850, with the personerías or chambers of commerce.' }
    ]
  }
},
{
  id: 'buscar', foto: FOTOS.celular, min: 5, practica: true,
  es: {
    t: 'Busca un contrato sin registrarte', sub: 'La búsqueda pública del SECOP II, paso a paso',
    body: ['Con el celular o el computador y cinco minutos puedes encontrar cualquier proceso publicado en el SECOP II.'],
    pasos: [
      ['Abre la búsqueda pública', 'Entra a colombiacompra.gov.co, menú SECOP, SECOP II, "Búsqueda de procesos", o usa el botón de abajo. Si sale en otro idioma, escoge "Español (Colombia)" abajo de la pantalla.'],
      ['Resuelve el captcha', 'La plataforma te pide una verificación para habilitar el buscador. Es normal.'],
      ['Escribe la entidad', 'En "Entidad Estatal" pon el nombre, por ejemplo ALCALDÍA DE CAUCASIA. No importa si usas mayúsculas o tildes.'],
      ['Afina con filtros', 'Puedes buscar por número de proceso, por palabras del objeto ("pavimentación", "PAE", "parque"), por código UNSPSC, por modalidad, por estado y por fechas.'],
      ['Toca "Buscar" y luego "Ver más"', 'Primero salen los más recientes. Con "Ver más" bajas a los anteriores.'],
      ['Abre el "Detalle"', 'Ahí está todo el expediente: documentos, cronograma, ofertas, evaluación y contrato. En la siguiente lección aprendes a leerlo.']
    ],
    ojo: 'Truco: si ya sabes el número del proceso (por ejemplo CO1.NTC.1234567 o el que sale en el aviso de la obra), búscalo directo y te ahorras filtros.',
    quiz: [
      { q: '¿Qué debes hacer antes de que el buscador público del SECOP II te deje buscar?', op: ['Pagar una suscripción', 'Resolver el captcha', 'Llamar a la mesa de ayuda'], ok: 1, exp: 'La búsqueda pública pide una verificación de captcha para habilitar el buscador.' },
      { q: 'Quieres ver los contratos de pavimentación de tu alcaldía. ¿Qué combinación sirve?', op: ['Entidad: tu alcaldía y descripción: pavimentación', 'Solo la fecha de hoy', 'El nombre del alcalde'], ok: 0, exp: 'El filtro por entidad y por palabras del objeto es la forma más rápida.' }
    ]
  },
  en: {
    t: 'Find a contract without signing up', sub: 'SECOP II public search, step by step',
    body: ['With a phone or a computer and five minutes you can find any process published in SECOP II.'],
    pasos: [
      ['Open the public search', 'Go to colombiacompra.gov.co, SECOP menu, SECOP II, "Búsqueda de procesos", or use the button below. If it shows another language, pick "Español (Colombia)" at the bottom of the screen.'],
      ['Solve the captcha', 'The platform asks for a check before enabling the search. That is normal.'],
      ['Type the agency', 'In "Entidad Estatal" type the name, for example ALCALDÍA DE CAUCASIA. Capitals and accents do not matter.'],
      ['Narrow it down', 'You can search by process number, by words in the purpose ("pavimentación", "PAE", "parque"), by UNSPSC code, by procurement method, by status and by dates.'],
      ['Tap "Buscar", then "Ver más"', 'The newest come first. "Ver más" takes you to older ones.'],
      ['Open "Detalle"', 'That is the full file: documents, schedule, bids, evaluation and contract. Next lesson teaches you to read it.']
    ],
    ojo: 'Tip: if you already know the process number (such as CO1.NTC.1234567, or the one on the construction sign), search it directly and skip the filters.',
    quiz: [
      { q: 'What must you do before the SECOP II public search lets you search?', op: ['Pay a subscription', 'Solve the captcha', 'Call the help desk'], ok: 1, exp: 'Public search asks for a captcha check before enabling the search box.' },
      { q: 'You want your town hall\'s paving contracts. Which combination works?', op: ['Agency: your town hall, and description: pavimentación', 'Only today\'s date', 'The mayor\'s name'], ok: 0, exp: 'Filtering by agency and by words in the purpose is the fastest way.' }
    ]
  }
},
{
  id: 'leer', foto: FOTOS.puente, min: 6, practica: true,
  es: {
    t: 'Cómo leer un proceso y un contrato', sub: 'Qué mirar en cada parte del expediente',
    body: ['Un proceso del SECOP II cuenta una historia completa. Estas son las partes que más dicen:'],
    pasos: [
      ['Información general', 'Objeto (qué se compra o construye), valor estimado, modalidad y entidad. Lee el objeto despacio: ¿coincide con lo que ves en la calle?'],
      ['Cronograma', 'Fechas para observar los pliegos, presentar ofertas y adjudicar. Plazos muy cortos dejan pocos competidores.'],
      ['Documentos del proceso', 'Estudios previos (por qué se necesita y cuánto cuesta), pliego de condiciones y adendas (cambios al pliego). Las adendas de última hora merecen atención.'],
      ['Observaciones y respuestas', 'Lo que preguntaron los interesados y lo que contestó la entidad. Aquí también puedes opinar tú si tienes cuenta.'],
      ['Ofertas y evaluación', '¿Cuántos se presentaron? ¿Por qué descalificaron a los demás? Un solo oferente en una obra grande es para mirar con lupa.'],
      ['El contrato', 'Contratista, valor, plazo, garantías, anticipo, información presupuestal, plan de pagos, facturas, informes de supervisión e interventoría y modificaciones (adiciones, prórrogas, suspensiones).']
    ],
    ojo: 'Compara siempre tres números: el valor estimado, el valor adjudicado y lo que se ha pagado. Y compara el plazo pactado con la fecha de hoy.',
    quiz: [
      { q: '¿En qué parte del expediente ves por qué la entidad necesita la compra y cómo calculó el precio?', op: ['En los estudios previos', 'En la lista de ofertas', 'En el cronograma'], ok: 0, exp: 'Los estudios previos justifican la necesidad y el valor.' },
      { q: 'Una adenda es…', op: ['Una multa al contratista', 'Un cambio al pliego de condiciones', 'Un pago anticipado'], ok: 1, exp: 'Las adendas modifican el pliego durante el proceso.' }
    ]
  },
  en: {
    t: 'How to read a process and a contract', sub: 'What to check in each part of the file',
    body: ['A SECOP II process tells a whole story. These are the parts that say the most:'],
    pasos: [
      ['General information', 'Purpose (what is bought or built), estimated value, procurement method and agency. Read the purpose slowly: does it match what you see on the street?'],
      ['Schedule', 'Dates to comment on the terms, submit bids and award. Very short deadlines leave few competitors.'],
      ['Process documents', 'Preliminary studies (why it is needed and what it costs), terms of reference and addenda (changes to the terms). Last-minute addenda deserve attention.'],
      ['Comments and answers', 'What bidders asked and what the agency answered. You can comment here too if you have an account.'],
      ['Bids and evaluation', 'How many bid? Why were the others disqualified? A single bidder on a big public work deserves a close look.'],
      ['The contract', 'Contractor, value, term, guarantees, advance payment, budget information, payment plan, invoices, supervision reports and changes (additions, extensions, suspensions).']
    ],
    ojo: 'Always compare three numbers: the estimated value, the awarded value and what has been paid. And compare the agreed term with today\'s date.',
    quiz: [
      { q: 'Where in the file do you see why the agency needs the purchase and how it set the price?', op: ['In the preliminary studies', 'In the bid list', 'In the schedule'], ok: 0, exp: 'Preliminary studies justify the need and the value.' },
      { q: 'An addendum is…', op: ['A fine on the contractor', 'A change to the terms of reference', 'An advance payment'], ok: 1, exp: 'Addenda change the terms during the process.' }
    ]
  }
},
{
  id: 'modalidades', foto: FOTOS.colegio, min: 5,
  es: {
    t: 'Las modalidades de contratación', sub: 'Cómo escoge el Estado a quién contratar',
    body: ['La modalidad dice cómo se escogió al contratista. Cada una tiene sus reglas (Ley 80 de 1993 y Ley 1150 de 2007):'],
    pasos: [
      ['Licitación pública', 'Es la regla general para los contratos grandes: convocatoria abierta, pliegos, audiencias y evaluación.'],
      ['Selección abreviada', 'Para menor cuantía y para bienes de características uniformes (con subasta inversa), entre otros casos. Es más corta.'],
      ['Concurso de méritos', 'Para consultorías e interventorías: se escoge por calidad y experiencia, no por precio.'],
      ['Mínima cuantía', 'Para compras pequeñas; gana la oferta de menor precio que cumpla.'],
      ['Contratación directa', 'Solo en los casos que dice la ley: prestación de servicios profesionales y de apoyo a la gestión, urgencia manifiesta, convenios entre entidades, entre otros. No hay competencia.'],
      ['Régimen especial', 'Algunas entidades (hospitales públicos, empresas de servicios públicos, universidades, entre otras) contratan con sus propios manuales.']
    ],
    ojo: 'La contratación directa es legal, pero cuando se usa para contratos muy grandes o se repite con el mismo contratista, vale la pena preguntar por qué no hubo competencia.',
    quiz: [
      { q: '¿Cuál es la regla general para escoger contratistas en contratos grandes?', op: ['La contratación directa', 'La licitación pública', 'La mínima cuantía'], ok: 1, exp: 'La licitación pública es la regla general.' },
      { q: 'Una interventoría normalmente se contrata por…', op: ['Concurso de méritos', 'Subasta inversa', 'Tienda virtual'], ok: 0, exp: 'Consultorías e interventorías van por concurso de méritos.' }
    ]
  },
  en: {
    t: 'Procurement methods', sub: 'How the State picks a contractor',
    body: ['The method tells how the contractor was chosen. Each has its own rules (Law 80 of 1993 and Law 1150 of 2007):'],
    pasos: [
      ['Public tender (licitación pública)', 'The general rule for large contracts: open call, terms, hearings and evaluation.'],
      ['Abbreviated selection', 'For smaller amounts and standard goods (with reverse auction), among other cases. It is shorter.'],
      ['Merit-based contest', 'For consulting and project supervision: chosen by quality and experience, not price.'],
      ['Minimum amount', 'For small purchases; the cheapest compliant bid wins.'],
      ['Direct award', 'Only in the cases set by law: professional and support services, declared emergencies, agreements between agencies, among others. There is no competition.'],
      ['Special regime', 'Some entities (public hospitals, utilities, universities, among others) contract under their own manuals.']
    ],
    ojo: 'Direct award is legal, but when it is used for very large contracts or repeated with the same contractor, it is worth asking why there was no competition.',
    quiz: [
      { q: 'What is the general rule for choosing contractors in large contracts?', op: ['Direct award', 'Public tender', 'Minimum amount'], ok: 1, exp: 'Public tender is the general rule.' },
      { q: 'Project supervision (interventoría) is usually hired through…', op: ['A merit-based contest', 'A reverse auction', 'The virtual store'], ok: 0, exp: 'Consulting and supervision go through merit-based contests.' }
    ]
  }
},
{
  id: 'alertas', foto: FOTOS.asfalto, min: 6, practica: true,
  es: {
    t: 'Las señales de alerta', sub: 'Lo que un veedor mira primero',
    body: ['Ninguna de estas señales prueba un delito por sí sola, pero todas merecen una pregunta:'],
    pasos: [
      ['Un solo oferente', 'Si en una obra grande solo se presentó uno, revisa si los requisitos del pliego eran tan específicos que solo uno podía cumplirlos ("pliego sastre").'],
      ['Plazos muy cortos', 'Pocos días para ofertar alejan a la competencia.'],
      ['Adiciones y prórrogas', 'Por regla general, un contrato no puede adicionarse en más del 50 % de su valor inicial (Ley 80, artículo 40). Prórrogas una tras otra también son señal.'],
      ['Contrato vencido y sin cerrar', 'Pasó la fecha de terminación y el contrato sigue abierto: ¿se entregó la obra?'],
      ['Pagado pero sin terminar', 'Casi todo pagado cuando el plazo apenas empieza, o un anticipo alto sin avance visible.'],
      ['Contratos partidos', 'Varios contratos pequeños con el mismo objeto y fechas cercanas pueden esconder un fraccionamiento para evitar una licitación.'],
      ['El mismo contratista siempre', 'Una persona o empresa que se lleva muchos contratos de la misma entidad.'],
      ['Documentos que faltan', 'Sin informes de supervisión, sin facturas o sin soportes de pago publicados.']
    ],
    extra: 'La regla de oro del veedor: <b>muestra datos, no acusaciones</b>. Pregunta con los números en la mano ("este contrato lleva tres prórrogas, ¿por qué?") y deja que los entes de control investiguen. Así te proteges de demandas por calumnia y tu veeduría gana credibilidad.',
    ojo: 'En el Laboratorio de esta app, cada contrato real trae su semáforo de alertas calculado con estas reglas.',
    quiz: [
      { q: 'Por regla general, ¿cuánto puede adicionarse un contrato sobre su valor inicial?', op: ['Hasta 10 %', 'Hasta 50 %', 'Sin límite'], ok: 1, exp: 'La Ley 80 (artículo 40, parágrafo) fija ese tope del 50 %.' },
      { q: 'Encuentras un contrato con tres prórrogas. ¿Qué hace un buen veedor?', op: ['Publica que el alcalde robó', 'Pregunta con los datos por qué hubo prórrogas', 'No hace nada'], ok: 1, exp: 'Una alerta no prueba un delito: se pregunta con datos.' }
    ]
  },
  en: {
    t: 'Red flags', sub: 'What a citizen watchdog checks first',
    body: ['None of these signs proves a crime on its own, but all of them deserve a question:'],
    pasos: [
      ['A single bidder', 'If only one firm bid on a big public work, check whether the terms were so specific that only one could meet them (a "tailor-made" tender).'],
      ['Very short deadlines', 'A few days to bid keeps competitors away.'],
      ['Additions and extensions', 'As a rule, a contract cannot be increased by more than 50% of its initial value (Law 80, article 40). Back-to-back extensions are also a sign.'],
      ['Expired and still open', 'The end date passed and the contract is still open: was the work delivered?'],
      ['Paid but unfinished', 'Almost fully paid when the term has barely started, or a big advance with no visible progress.'],
      ['Split contracts', 'Several small contracts with the same purpose and close dates may hide splitting to avoid a public tender.'],
      ['Always the same contractor', 'One person or company winning many contracts from the same agency.'],
      ['Missing documents', 'No supervision reports, invoices or payment records published.']
    ],
    extra: 'The watchdog\'s golden rule: <b>show data, not accusations</b>. Ask with the numbers in hand ("this contract has three extensions, why?") and let the oversight bodies investigate. That protects you from defamation suits and gives your group credibility.',
    ojo: 'In this app\'s Lab, every real contract comes with its alert lights, computed with these rules.',
    quiz: [
      { q: 'As a rule, by how much can a contract be increased over its initial value?', op: ['Up to 10%', 'Up to 50%', 'No limit'], ok: 1, exp: 'Law 80 (article 40) sets that 50% cap.' },
      { q: 'You find a contract with three extensions. What does a good watchdog do?', op: ['Posts that the mayor stole', 'Asks, with the data, why there were extensions', 'Nothing'], ok: 1, exp: 'An alert does not prove a crime: you ask with data.' }
    ]
  }
},
{
  id: 'datos', foto: FOTOS.plaza, min: 4, practica: true,
  es: {
    t: 'Los datos abiertos', sub: 'Miles de contratos en una tabla',
    body: ['Además de la búsqueda proceso por proceso, Colombia Compra publica todo el SECOP en el portal de datos abiertos <b>datos.gov.co</b>. Así puedes ver el panorama completo de tu municipio.'],
    pasos: [
      ['Abre el conjunto "SECOP II - Contratos Electrónicos"', 'Usa el botón de abajo. Es la misma fuente que usa el Laboratorio de esta app.'],
      ['Filtra por tu municipio', 'Usa los filtros por departamento y ciudad, o por el nombre de la entidad.'],
      ['Ordena por valor o por fecha', 'Así ves rápido los contratos más grandes o los más recientes.'],
      ['Descarga en Excel o CSV', 'Con la tabla en el computador puedes contar cuántos contratos tiene cada contratista o sumar lo pagado.'],
      ['Vuelve al SECOP II para el detalle', 'Cada fila trae el enlace al proceso; allá están los documentos.']
    ],
    ojo: 'Los datos dependen de lo que publique cada entidad. Si algo no aparece o parece raro, esa también es una pregunta válida para la entidad.',
    quiz: [
      { q: '¿En qué portal se publican los datos abiertos del SECOP?', op: ['datos.gov.co', 'registraduria.gov.co', 'dian.gov.co'], ok: 0, exp: 'El SECOP se publica en el portal de datos abiertos datos.gov.co.' }
    ]
  },
  en: {
    t: 'Open data', sub: 'Thousands of contracts in one table',
    body: ['Besides searching process by process, Colombia Compra publishes all of SECOP on the open data portal <b>datos.gov.co</b>. That shows you the full picture of your town.'],
    pasos: [
      ['Open the "SECOP II - Contratos Electrónicos" dataset', 'Use the button below. It is the same source this app\'s Lab uses.'],
      ['Filter by your town', 'Use the department and city filters, or the agency name.'],
      ['Sort by value or date', 'You quickly see the largest or the newest contracts.'],
      ['Download as Excel or CSV', 'With the table on your computer you can count contracts per contractor or add up payments.'],
      ['Go back to SECOP II for details', 'Each row links to its process, where the documents are.']
    ],
    ojo: 'The data depends on what each agency publishes. If something is missing or looks odd, that is also a fair question for the agency.',
    quiz: [
      { q: 'On which portal is SECOP open data published?', op: ['datos.gov.co', 'registraduria.gov.co', 'dian.gov.co'], ok: 0, exp: 'SECOP is published on the open data portal datos.gov.co.' }
    ]
  }
},
{
  id: 'registro', foto: FOTOS.hospital, min: 6,
  es: {
    t: 'Regístrate como veedor en el SECOP II', sub: 'Con cuenta puedes seguir procesos y opinar',
    body: ['El registro es gratis. Se hace como cuenta de tipo Proveedor, escogiendo la organización "Veeduría Ciudadana". Estos son los pasos de la guía oficial de Colombia Compra:'],
    pasos: [
      ['Ten a mano tu cédula', 'Como veedor individual, tu cédula reemplaza los documentos financieros. También debes llenar y firmar el formato "Constancia Veedor/Veeduría Ciudadana" de la sección de Formatos de colombiacompra.gov.co. Si es una veeduría, se usa el acta de creación.'],
      ['Entra al SECOP II y toca "Registro"', 'Llena tus datos básicos con un correo que revises de verdad y una contraseña de al menos 8 caracteres con letras, números y un signo.'],
      ['Zona horaria y nombre', 'Escoge la zona horaria Bogotá, Lima, Quito (UTC-05:00). Donde dice "Nombre de la Entidad", escribe tu nombre completo.'],
      ['Activa la cuenta desde tu correo', 'Abre el correo que te llega, toca el enlace de activación y entra con tu usuario y contraseña.'],
      ['Crea la cuenta de tipo Proveedor', 'En "Crear o solicitar acceso a una Entidad" pon tu nombre y tu cédula sin dígito de verificación, toca "Validar" y "Registrar Entidad". Tipo: Proveedor; Área de negocio: Público; Tipo de organización: Veeduría Ciudadana. Toca "Generar formulario".'],
      ['Llena el formulario y anexa', 'Nombre en mayúsculas, sin tildes ni signos. Pon el correo donde quieres recibir los avisos. Anexa la cédula y la constancia firmada, revisa que la barra quede verde y toca "Finalizar".'],
      ['Sigue procesos y opina', 'Ya con cuenta, entra a "Búsqueda", "Procesos SECOP", abre el proceso que te interesa y envía tus observaciones a los pliegos, a la evaluación o a la ejecución.']
    ],
    ojo: '¿Te trabaste? Mesa de servicio del SECOP II: (601) 745 6788. Tu usuario es personal: no lo prestes.',
    quiz: [
      { q: 'En el registro, ¿qué tipo de organización escoge un veedor?', op: ['Entidad Estatal', 'Veeduría Ciudadana', 'Consorcio'], ok: 1, exp: 'Se crea una cuenta tipo Proveedor con organización "Veeduría Ciudadana".' },
      { q: '¿Qué zona horaria se escoge?', op: ['Bogotá, Lima, Quito (UTC-05:00)', 'Madrid (UTC+01:00)', 'Da igual'], ok: 0, exp: 'Colombia usa UTC-05:00.' }
    ]
  },
  en: {
    t: 'Register as a watchdog in SECOP II', sub: 'With an account you can follow processes and comment',
    body: ['Registration is free. It is done as a Supplier-type account, choosing the organization type "Veeduría Ciudadana". These are the steps from Colombia Compra\'s official guide:'],
    pasos: [
      ['Have your ID card ready', 'As an individual watchdog, your ID replaces the financial documents. You must also fill in and sign the "Constancia Veedor/Veeduría Ciudadana" form from the Formats section of colombiacompra.gov.co. A group uses its founding minutes.'],
      ['Open SECOP II and tap "Registro"', 'Enter your basic details with an email you really check and a password of at least 8 characters with letters, numbers and a symbol.'],
      ['Time zone and name', 'Choose Bogotá, Lima, Quito (UTC-05:00). Where it says "Nombre de la Entidad", type your full name.'],
      ['Activate from your email', 'Open the email you receive, tap the activation link and log in with your username and password.'],
      ['Create the Supplier account', 'In "Crear o solicitar acceso a una Entidad" enter your name and ID number without check digit, tap "Validar" and "Registrar Entidad". Type: Proveedor; Business area: Público; Organization type: Veeduría Ciudadana. Tap "Generar formulario".'],
      ['Fill in the form and attach', 'Name in capitals, no accents or symbols. Enter the email for notices. Attach your ID and the signed form, check the bar turns green and tap "Finalizar".'],
      ['Follow processes and comment', 'With your account, go to "Búsqueda", "Procesos SECOP", open the process you care about and send your comments on the terms, the evaluation or the execution.']
    ],
    ojo: 'Stuck? SECOP II help desk: (601) 745 6788. Your user is personal: do not lend it.',
    quiz: [
      { q: 'During registration, which organization type does a watchdog pick?', op: ['State Agency', 'Veeduría Ciudadana', 'Consortium'], ok: 1, exp: 'A Supplier-type account with organization "Veeduría Ciudadana".' },
      { q: 'Which time zone do you choose?', op: ['Bogotá, Lima, Quito (UTC-05:00)', 'Madrid (UTC+01:00)', 'It does not matter'], ok: 0, exp: 'Colombia uses UTC-05:00.' }
    ]
  }
},
{
  id: 'actua', foto: FOTOS.justicia, min: 5,
  es: {
    t: 'Actúa: de la duda a la respuesta', sub: 'La escalera del veedor',
    body: ['Cuando algo no cuadra, sube un escalón a la vez y guarda copia de todo:'],
    pasos: [
      ['1. Pregunta en el SECOP II', 'Si el proceso está abierto, haz tu observación ahí. Queda pública y la entidad debe responder.'],
      ['2. Derecho de petición a la entidad', 'Pide el avance, los pagos, los informes de supervisión y las modificaciones. Por regla general responden en 15 días hábiles, y en 10 si pides documentos (Ley 1755 de 2015).'],
      ['3. Personería municipal', 'Defiende los derechos de la comunidad y vigila la conducta de los servidores del municipio. Te orienta y te ayuda a inscribir la veeduría.'],
      ['4. Contraloría', 'Revisa cómo se gasta la plata pública (control fiscal). La territorial vigila el municipio o el departamento; la General, los recursos de la Nación.'],
      ['5. Procuraduría', 'Investiga disciplinariamente a los funcionarios que no cumplen sus deberes.'],
      ['6. Fiscalía', 'Solo si tienes pruebas de un posible delito. Ahí se investiga penalmente.']
    ],
    extra: 'En la app hermana <b>Yo Soy Veedor</b> armas el derecho de petición con los datos del contrato y lo mandas de una sola vez a la entidad, la Personería, la Contraloría territorial, la Contraloría General y la Procuraduría.',
    ojo: 'Cuídate: trabaja en grupo, no acuses sin pruebas y, si recibes amenazas, acude a la Personería y a la Defensoría del Pueblo.',
    quiz: [
      { q: '¿Qué ente revisa cómo se gasta la plata pública (control fiscal)?', op: ['La Contraloría', 'La Registraduría', 'El Concejo'], ok: 0, exp: 'La Contraloría ejerce el control fiscal.' },
      { q: 'Si pides documentos con un derecho de petición, ¿en cuánto deben responderte por regla general?', op: ['10 días hábiles', '6 meses', 'Cuando quieran'], ok: 0, exp: 'La Ley 1755 de 2015 fija 10 días para peticiones de documentos.' }
    ]
  },
  en: {
    t: 'Act: from doubt to an answer', sub: 'The watchdog\'s ladder',
    body: ['When something does not add up, go one step at a time and keep a copy of everything:'],
    pasos: [
      ['1. Ask in SECOP II', 'If the process is open, post your comment there. It is public and the agency must answer.'],
      ['2. Petition to the agency', 'Ask for progress, payments, supervision reports and changes. As a rule they answer within 15 working days, and 10 if you ask for documents (Law 1755 of 2015).'],
      ['3. Municipal Personería', 'Defends community rights and watches municipal officials\' conduct. It guides you and helps register your group.'],
      ['4. Comptroller (Contraloría)', 'Reviews how public money is spent (fiscal control). The territorial one covers the town or department; the General one covers national funds.'],
      ['5. Inspector General (Procuraduría)', 'Runs disciplinary investigations of officials who fail their duties.'],
      ['6. Attorney General (Fiscalía)', 'Only if you have evidence of a possible crime. That is the criminal route.']
    ],
    extra: 'In the sister app <b>Yo Soy Veedor</b> you build the petition with the contract data and send it at once to the agency, the Personería, the territorial Comptroller, the Comptroller General and the Inspector General.',
    ojo: 'Stay safe: work as a group, do not accuse without evidence and, if you are threatened, go to the Personería and the Ombudsman\'s Office (Defensoría del Pueblo).',
    quiz: [
      { q: 'Which body reviews how public money is spent (fiscal control)?', op: ['The Comptroller', 'The National Registry', 'The Town Council'], ok: 0, exp: 'The Contraloría exercises fiscal control.' },
      { q: 'If you request documents by petition, how long do they have to answer as a rule?', op: ['10 working days', '6 months', 'Whenever they like'], ok: 0, exp: 'Law 1755 of 2015 sets 10 days for document requests.' }
    ]
  }
}
];

const GLOSARIO = [
  ['Adenda', 'Cambio al pliego de condiciones durante el proceso.', 'Addendum', 'A change to the terms of reference during the process.'],
  ['Adición', 'Aumento del valor de un contrato ya firmado. Por regla general no puede pasar del 50 % del valor inicial.', 'Addition', 'An increase in the value of a signed contract. As a rule it cannot exceed 50% of the initial value.'],
  ['Adjudicación', 'Decisión de la entidad que escoge al ganador del proceso.', 'Award', 'The agency\'s decision choosing the winner.'],
  ['Anticipo', 'Plata que se entrega al contratista antes de ejecutar, para iniciar la obra. Debe manejarse con cuidado y quedar soportada.', 'Advance payment', 'Money given to the contractor before work starts. It must be handled carefully and documented.'],
  ['CDP', 'Certificado de disponibilidad presupuestal: prueba que hay plata para el contrato.', 'CDP', 'Budget availability certificate: proof there is money for the contract.'],
  ['Cláusula penal', 'Suma que paga el contratista si incumple.', 'Penalty clause', 'Amount the contractor pays in case of breach.'],
  ['Consorcio', 'Unión de dos o más personas o empresas para presentar una sola oferta.', 'Consortium', 'Two or more people or companies joining to submit one bid.'],
  ['Contratación directa', 'Modalidad sin competencia, permitida solo en los casos que fija la ley.', 'Direct award', 'A method with no competition, allowed only in cases set by law.'],
  ['Contraloría', 'Ente de control fiscal: revisa el uso de los recursos públicos.', 'Comptroller', 'Fiscal oversight body: reviews the use of public funds.'],
  ['Cronograma', 'Calendario del proceso: observaciones, ofertas, evaluación y adjudicación.', 'Schedule', 'The process calendar: comments, bids, evaluation and award.'],
  ['Derecho de petición', 'Solicitud respetuosa a una autoridad, que debe responder en los plazos de la Ley 1755 de 2015.', 'Right of petition', 'A request to an authority, which must answer within the deadlines of Law 1755 of 2015.'],
  ['Estudios previos', 'Documento que explica la necesidad, el objeto, el valor y los riesgos del contrato.', 'Preliminary studies', 'Document explaining the need, purpose, value and risks of the contract.'],
  ['Fraccionamiento', 'Partir un contrato en varios pequeños para evitar la modalidad que correspondía. Está prohibido.', 'Contract splitting', 'Breaking a contract into small ones to avoid the proper method. It is prohibited.'],
  ['Garantía', 'Póliza que respalda el cumplimiento del contrato.', 'Guarantee', 'Insurance policy backing contract performance.'],
  ['Interventoría', 'Seguimiento técnico, administrativo y financiero que hace un tercero contratado, sobre todo en obras grandes.', 'Project supervision', 'Technical, administrative and financial follow-up by a hired third party, mainly in large works.'],
  ['Liquidación', 'Cierre de cuentas del contrato: qué se hizo, qué se pagó y qué queda pendiente.', 'Settlement', 'Closing the contract\'s accounts: what was done, paid and pending.'],
  ['Licitación pública', 'Modalidad de convocatoria abierta, regla general para contratos grandes.', 'Public tender', 'Open-call method, the general rule for large contracts.'],
  ['Mínima cuantía', 'Modalidad para compras pequeñas; gana el menor precio que cumpla.', 'Minimum amount', 'Method for small purchases; the lowest compliant price wins.'],
  ['Objeto', 'Lo que se va a comprar, construir o contratar.', 'Purpose', 'What will be bought, built or hired.'],
  ['Observación', 'Comentario o pregunta que se hace dentro del proceso en el SECOP II.', 'Comment', 'A comment or question posted inside the SECOP II process.'],
  ['Oferente', 'Quien presenta una oferta en el proceso.', 'Bidder', 'Whoever submits a bid.'],
  ['Personería', 'Ministerio público del municipio: defiende derechos y vigila a los servidores locales. Inscribe veedurías.', 'Personería', 'Municipal ombudsman: defends rights and oversees local officials. Registers oversight groups.'],
  ['Pliego de condiciones', 'Reglas del proceso: requisitos, criterios de evaluación y condiciones del contrato.', 'Terms of reference', 'The process rules: requirements, evaluation criteria and contract conditions.'],
  ['Procuraduría', 'Investiga disciplinariamente a los servidores públicos.', 'Inspector General', 'Runs disciplinary investigations of public officials.'],
  ['Prórroga', 'Ampliación del plazo del contrato.', 'Extension', 'Lengthening of the contract term.'],
  ['RP', 'Registro presupuestal: compromete la plata para ese contrato.', 'RP', 'Budget registration: commits the money to that contract.'],
  ['Selección abreviada', 'Modalidad más corta para menor cuantía y bienes uniformes, entre otros.', 'Abbreviated selection', 'Shorter method for smaller amounts and standard goods, among others.'],
  ['Supervisor', 'Funcionario de la entidad que vigila que el contrato se cumpla.', 'Supervisor', 'Agency official who checks the contract is fulfilled.'],
  ['Suspensión', 'Pausa en la ejecución del contrato, que debe estar justificada.', 'Suspension', 'A pause in contract execution, which must be justified.'],
  ['UNSPSC', 'Código de las Naciones Unidas que clasifica bienes y servicios; sirve para buscar procesos.', 'UNSPSC', 'United Nations code classifying goods and services; useful to search processes.'],
  ['Veeduría ciudadana', 'Mecanismo democrático para que la ciudadanía vigile la gestión pública (Ley 850 de 2003).', 'Citizen oversight group', 'Democratic mechanism for citizens to watch public management (Law 850 of 2003).']
];

/* Preguntas extra para el examen final (además de las de cada lección) */
const EXTRA_QUIZ = {
  es: [
    { q: '¿Quién administra el SECOP?', op: ['Colombia Compra Eficiente', 'La DIAN', 'El Banco de la República'], ok: 0, exp: 'La Agencia Nacional de Contratación Pública Colombia Compra Eficiente.' },
    { q: 'Un contrato terminó hace 8 meses y sigue "en ejecución" en el SECOP. ¿Qué preguntas?', op: ['Si la obra se entregó y por qué no se ha cerrado o liquidado', 'Nada, es normal', 'El salario del contratista'], ok: 0, exp: 'Vencido y abierto es una alerta: se pregunta por la entrega y la liquidación.' },
    { q: 'Varios contratos pequeños con el mismo objeto, el mismo mes y la misma entidad pueden indicar…', op: ['Fraccionamiento', 'Buena planeación', 'Una subasta'], ok: 0, exp: 'Partir contratos para evitar la modalidad correcta está prohibido.' },
    { q: '¿Qué documento prueba que hay plata para un contrato?', op: ['El CDP', 'La adenda', 'La garantía'], ok: 0, exp: 'El certificado de disponibilidad presupuestal.' }
  ],
  en: [
    { q: 'Who runs SECOP?', op: ['Colombia Compra Eficiente', 'The tax office (DIAN)', 'The Central Bank'], ok: 0, exp: 'The National Public Procurement Agency, Colombia Compra Eficiente.' },
    { q: 'A contract ended 8 months ago and is still "in execution" in SECOP. What do you ask?', op: ['Whether the work was delivered and why it has not been closed or settled', 'Nothing, it is normal', 'The contractor\'s salary'], ok: 0, exp: 'Expired and open is an alert: ask about delivery and settlement.' },
    { q: 'Several small contracts with the same purpose, month and agency may indicate…', op: ['Contract splitting', 'Good planning', 'An auction'], ok: 0, exp: 'Splitting contracts to avoid the proper method is prohibited.' },
    { q: 'Which document proves there is money for a contract?', op: ['The CDP', 'The addendum', 'The guarantee'], ok: 0, exp: 'The budget availability certificate.' }
  ]
};
