// Contenido editorial de las fichas: se renderiza en servidor, fuera del buscador.
type BrandEditorial = {
  /** M1 del estándar SEO-3M: primer módulo del <title> y cabeza del H1 de la ficha. */
  m1: string;
  /** Meta description de la ficha: abre con m1 e incluye M2 («guías por familia»)
   *  y M3 («datos para cotizar»), que son los dos H2 fijos de la plantilla. */
  metaDescription: string;
  title: string;
  description: string;
  specialty: string;
  heading: string;
  paragraphs: string[];
  checklist: string[];
  faqs: { question: string; answer: string }[];
};

export const marcasEditorial: Record<string, BrandEditorial> = {
  amerex: {
    m1: 'Amerex extintores portátiles',
    metaDescription:
      'Amerex extintores portátiles y sobre ruedas: guías por familia para elegir agente y capacidad, con los datos para cotizar modelo y cantidad.',
    title: 'Extintores Amerex: tipos de equipo y cotización',
    description: 'Busca extintores Amerex por agente, capacidad y modelo. Revisa qué datos necesitas para una compra nueva o una reposición y solicita cotización en CONINC.',
    specialty: 'Extintores portátiles y sobre ruedas',
    heading: 'Un pedido de Amerex empieza por el equipo que necesitas',
    paragraphs: [
      'Si tu lista de compra solo dice «extintor Amerex», todavía falta definir la referencia. Su catálogo incluye distintas familias de extintores: por eso conviene reunir el modelo, el agente y la capacidad antes de comparar propuestas. Una fotografía legible de la etiqueta ayuda a identificar el equipo cuando necesitas reponerlo.',
      'Para una compra nueva, comparte el uso del espacio y la especificación del proyecto. Para una reposición, agrega información del soporte y del lugar donde se instala. Así puedes revisar por separado el extintor y sus accesorios, sin descubrir al recibirlo que faltaba una pieza en la solicitud.',
    ],
    checklist: ['Modelo y agente indicados en la ficha o etiqueta.', 'Capacidad y clasificación solicitadas por el proyecto.', 'Soporte, cantidad y lugar de entrega incluidos en el alcance.'],
    faqs: [{ question: '¿Puedo pedir un Amerex únicamente por su capacidad?', answer: 'La capacidad es un dato inicial, pero no identifica toda la configuración. Incluye el modelo, agente y clasificación requeridos. Si no tienes la referencia, envía una foto de la etiqueta y describe dónde se utilizará para orientar la revisión del pedido.' }],
  },
  kidde: {
    m1: 'Kidde extintores comerciales',
    metaDescription:
      'Kidde extintores comerciales para locales y oficinas: guías por familia de equipo y los datos para cotizar código de producto y cantidad.',
    title: 'Extintores Kidde para comercio: consulta y cotización',
    description: 'Consulta extintores Kidde de uso comercial. Prepara modelo, capacidad y accesorios para solicitar una propuesta de suministro por equipo con CONINC.',
    specialty: 'Extintores de uso comercial',
    heading: 'Identifica la línea Kidde antes de comparar precios',
    paragraphs: [
      'Encontrar el nombre Kidde en una lista de materiales no siempre basta para saber qué comprar. Esta ficha se enfoca en extintores de uso comercial; el modelo es el dato que permite precisar la solicitud y revisar la documentación de esa referencia.',
      'Si administras varios locales, organiza el pedido por ubicación y modelo existente. Una lista con cantidades separadas facilita revisar si buscas una reposición puntual o renovar diferentes equipos. Incluye los accesorios que deben acompañar cada unidad y solicita que la propuesta indique claramente su alcance.',
    ],
    checklist: ['Referencia completa del extintor comercial.', 'Cantidad por local o área del inmueble.', 'Accesorios solicitados y documentos por revisar antes de comprar.'],
    faqs: [{ question: '¿Esta página incluye todas las líneas de Kidde?', answer: 'La selección de esta ficha corresponde a extintores comerciales. Si buscas otra línea, comparte el nombre y código del producto en tu solicitud. La referencia permite revisar el equipo concreto sin confundir familias que comparten marca.' }],
  },
  badger: {
    m1: 'Badger extintores',
    metaDescription:
      'Badger extintores y supresión para cocina: guías por familia de equipo y los datos para cotizar serie, modelo y refacciones del sistema.',
    title: 'Extintores Badger: selección y solicitud por modelo',
    description: 'Explora la selección de extintores Badger. Identifica el agente, modelo y accesorios de tu pedido y consulta condiciones de suministro con CONINC.',
    specialty: 'Extintores para distintas necesidades de protección',
    heading: 'Qué conviene aclarar al solicitar un extintor Badger',
    paragraphs: [
      'Una requisición de Badger resulta más útil cuando explica qué unidad necesitas y qué incluye la compra. Si estás reemplazando un equipo, toma como punto de partida su etiqueta; si se trata de una instalación nueva, utiliza la especificación del proyecto.',
      'Separa la referencia del extintor de los accesorios de montaje. También conviene indicar si la solicitud corresponde a un suministro de equipo nuevo o a la revisión de una unidad que ya tienes. Son alcances distintos y deben quedar claros antes de evaluar una cotización.',
    ],
    checklist: ['Modelo, agente y capacidad del extintor.', 'Equipo nuevo o necesidad de atención sobre una unidad existente.', 'Accesorios y cantidades desglosados en la solicitud.'],
    faqs: [{ question: '¿Cómo solicito un reemplazo Badger si desconozco el modelo?', answer: 'Envía imágenes legibles de la etiqueta, el equipo completo y su soporte. Agrega la ubicación y la cantidad requerida. Si algún dato no puede identificarse, deberá aclararse antes de confirmar la referencia de suministro.' }],
  },
  buckeye: {
    m1: 'Buckeye extintores portátiles',
    metaDescription:
      'Buckeye extintores portátiles y unidades móviles: guías por familia de equipo y los datos para cotizar agente, capacidad y resguardo.',
    title: 'Extintores Buckeye portátiles y móviles | CONINC',
    description: 'Consulta equipo Buckeye portátil y sobre ruedas. Reúne la referencia, capacidad y condiciones de uso para cotizar el alcance de tu pedido con CONINC.',
    specialty: 'Extintores portátiles y unidades móviles',
    heading: 'Define si tu pedido Buckeye es portátil o sobre ruedas',
    paragraphs: [
      'En una compra de extintores Buckeye, distinguir una unidad portátil de una móvil ayuda a ordenar la búsqueda. Además de la referencia técnica, explica cómo se integra el equipo al inmueble y si estás siguiendo una lista de materiales ya definida.',
      'Para una unidad sobre ruedas, comparte también las condiciones del espacio donde se resguardará y trasladará. La revisión del pedido debe considerar el conjunto solicitado y sus dimensiones. Si recibiste una propuesta alternativa, compara los datos de ambas fichas antes de aceptar el cambio.',
    ],
    checklist: ['Referencia y tipo de unidad: portátil o móvil.', 'Agente y capacidad especificados para el proyecto.', 'Dimensiones y accesorios por confirmar en la ficha del modelo.'],
    faqs: [{ question: '¿Qué información agrego para cotizar un Buckeye sobre ruedas?', answer: 'Incluye el modelo solicitado, capacidad, agente, cantidad y ubicación. Comparte las restricciones de acceso o almacenamiento que deban revisarse con las dimensiones de la unidad. La configuración final debe identificarse en la propuesta.' }],
  },
  ansul: {
    m1: 'ANSUL extintores portátiles',
    metaDescription:
      'ANSUL extintores portátiles y equipo para cocina: guías por familia de equipo y los datos para cotizar línea, modelo y documentación.',
    title: 'Extintores ANSUL: portátiles, móviles y cotización',
    description: 'Consulta extintores ANSUL para tu proyecto. Distingue equipos portátiles, unidades móviles y solicitudes de cocina antes de cotizar por modelo en CONINC.',
    specialty: 'Extintores portátiles, móviles y para cocina',
    heading: 'Aclara qué equipo ANSUL aparece en tu proyecto',
    paragraphs: [
      'Una solicitud de ANSUL puede referirse a un extintor o formar parte de un proyecto más amplio. El primer paso es identificar la línea y el modelo que aparecen en los planos, la memoria o la etiqueta del equipo existente. Esta ficha reúne guías de extintores para empezar esa revisión.',
      'Si la compra está relacionada con una cocina, describe por separado el extintor y cualquier sistema fijo que se solicite. Evita agrupar todo bajo una sola partida: cada equipo necesita su referencia y alcance. Para comparar ofertas, conserva la especificación original junto a la propuesta recibida.',
    ],
    checklist: ['Línea y modelo ANSUL solicitados.', 'Partidas separadas para extintor y sistema fijo, si aplica.', 'Ficha del equipo propuesto y alcance de accesorios.'],
    faqs: [{ question: '¿Cotizar un extintor ANSUL incluye el sistema de una cocina?', answer: 'La solicitud debe distinguir ambos alcances. Indica si necesitas un extintor, componentes de un sistema existente o revisar un proyecto de supresión. Una cotización de equipo portátil no describe por sí sola una instalación fija.' }],
  },
  extinguimex: {
    m1: 'ExtinguiMex extintores',
    metaDescription:
      'ExtinguiMex extintores de fabricación mexicana: guías por familia de equipo y los datos para cotizar tipo, capacidad y cantidad por inmueble.',
    title: 'Extintores ExtinguiMex: capacidades y cotización',
    description: 'Solicita extintores ExtinguiMex por tipo, capacidad y cantidad. Organiza tu pedido y revisa la ficha del modelo y el alcance de suministro con CONINC.',
    specialty: 'Extintores de fabricación mexicana',
    heading: 'Organiza tu pedido ExtinguiMex por área y capacidad',
    paragraphs: [
      'Si estás equipando varias áreas, una lista ordenada evita que la compra se reduzca a un total de extintores sin identificar. Para solicitar ExtinguiMex, separa las cantidades por tipo y capacidad e incluye la ubicación a la que corresponde cada partida.',
      'Cuando ya existe una especificación, compártela junto con la requisición. Al recibir la propuesta, revisa que la referencia cotizada coincida con lo solicitado y que los accesorios estén descritos. La documentación debe corresponder al modelo ofrecido, por lo que conviene pedirla antes de cerrar la compra.',
    ],
    checklist: ['Tipo y capacidad requeridos en cada partida.', 'Cantidad y distribución por ubicación.', 'Ficha del modelo y accesorios incluidos en la propuesta.'],
    faqs: [{ question: '¿Qué envío si necesito varios extintores ExtinguiMex?', answer: 'Una lista por tipo, capacidad y cantidad es un buen punto de partida. Agrega la dirección de entrega y la especificación del proyecto, si la tienes. Identifica también si requieres soportes u otros accesorios para que aparezcan por separado.' }],
  },
  notifier: {
    m1: 'Notifier paneles y dispositivos',
    metaDescription:
      'Notifier paneles y dispositivos de detección: guías por familia de equipo y los datos para cotizar panel, lazo y compatibilidad del proyecto.',
    title: 'Notifier: paneles y dispositivos de alarma de incendio',
    description: 'Consulta equipo Notifier para detección y alarma. Identifica panel, protocolo y referencia antes de pedir una ampliación o un reemplazo con CONINC.',
    specialty: 'Paneles y dispositivos de detección y alarma',
    heading: 'Para ampliar Notifier, empieza por identificar el sistema',
    paragraphs: [
      'Cuando necesitas agregar detectores o sustituir un módulo, el nombre Notifier es solo el inicio de la búsqueda. La solicitud debe relacionar cada componente con el panel instalado y con la documentación del sistema. Tener estos datos a la mano evita revisar referencias que no corresponden al proyecto.',
      'Si cuentas con planos o una lista de puntos, compártelos junto con las fotografías de las etiquetas. Explica qué parte de la instalación cambia y si solicitas únicamente equipo o también revisión del alcance de programación y puesta en marcha. Así la propuesta puede distinguir cada actividad.',
    ],
    checklist: ['Serie y modelo del panel instalado.', 'Referencia de cada dispositivo y protocolo indicado en el expediente.', 'Alcance de ampliación, programación y pruebas por definir.'],
    faqs: [{ question: '¿Cualquier dispositivo Notifier sirve con mi panel?', answer: 'La marca no basta para confirmar compatibilidad. Se debe revisar la referencia del dispositivo, el panel y la documentación aplicable a esa configuración. Envía ambos modelos y, cuando exista, la lista de equipos del sistema.' }],
  },
  'fire-lite': {
    m1: 'Fire-Lite paneles de alarma',
    metaDescription:
      'Fire-Lite paneles de alarma y componentes: guías por familia de equipo y los datos para cotizar número de zonas, dispositivos y cableado.',
    title: 'Fire-Lite: paneles de alarma y componentes | CONINC',
    description: 'Busca paneles y componentes Fire-Lite para alarma de incendio. Consulta qué información reunir para un proyecto nuevo, una reposición o una ampliación.',
    specialty: 'Paneles y componentes de alarma',
    heading: 'Un pedido Fire-Lite cambia según el sistema que tengas',
    paragraphs: [
      'Comprar un panel para un proyecto nuevo y reemplazar una pieza de una instalación existente son solicitudes diferentes. En Fire-Lite conviene empezar por el modelo del panel y explicar qué función debe cumplir el equipo que buscas.',
      'Para un proyecto nuevo, incluye la lista de zonas o dispositivos disponible y los requisitos del inmueble. Para una reposición, agrega el código de la pieza y su relación con el panel. Si la referencia propuesta cambia, solicita que se documente la revisión de compatibilidad antes de aprobar el suministro.',
    ],
    checklist: ['Modelo de panel Fire-Lite y tipo de sistema.', 'Zonas o lista de dispositivos del proyecto.', 'Código de la pieza existente cuando se trate de un reemplazo.'],
    faqs: [{ question: '¿Qué datos necesito para pedir un panel Fire-Lite?', answer: 'Si el proyecto ya define un panel, envía su modelo y lista de componentes. Si aún no hay referencia, comparte el alcance y la información disponible del inmueble. La selección del panel debe revisarse junto con los dispositivos que integrarán el sistema.' }],
  },
  'silent-knight': {
    m1: 'Silent Knight sistemas de detección',
    metaDescription:
      'Silent Knight sistemas de detección y notificación: guías por familia de equipo y los datos para cotizar panel, direcciones y accesorios.',
    title: 'Silent Knight: detección y notificación de incendio',
    description: 'Consulta equipo Silent Knight para detección y notificación. Prepara los datos del panel y los componentes que necesitas antes de cotizar con CONINC.',
    specialty: 'Sistemas de detección y notificación',
    heading: 'Separa detección y notificación en tu pedido Silent Knight',
    paragraphs: [
      'Una lista de alarma puede reunir equipos con funciones distintas. Al solicitar Silent Knight, indica qué componentes detectan, cuáles notifican y cuáles forman parte del control del sistema. Esta separación hace más clara la revisión de cantidades y referencias.',
      'Si el inmueble ya tiene una instalación, identifica primero el panel y los equipos que permanecen en servicio. Explica si buscas reponer una pieza o ampliar la cobertura del proyecto. La cotización debe precisar el suministro y cualquier trabajo adicional que se esté solicitando.',
    ],
    checklist: ['Modelo y datos del panel existente.', 'Referencias agrupadas por función dentro del sistema.', 'Cambios previstos y alcance de los trabajos solicitados.'],
    faqs: [{ question: '¿Puedo cotizar únicamente un componente Silent Knight?', answer: 'Puedes enviar una solicitud por componente. Incluye su código y el modelo del panel al que pertenece, además de la cantidad. Esa información permite revisar la referencia sin perder el contexto de la instalación.' }],
  },
  'system-sensor': {
    m1: 'System Sensor detección y notificación',
    metaDescription:
      'System Sensor detección y notificación: guías por familia de equipo y los datos para cotizar detectores, bases y dispositivos audiovisuales.',
    title: 'System Sensor: detectores y notificación de incendio',
    description: 'Consulta detectores y dispositivos de notificación System Sensor. Revisa modelo, base, montaje y alimentación para preparar tu solicitud con CONINC.',
    specialty: 'Detección y dispositivos de notificación',
    heading: 'El código completo importa al elegir System Sensor',
    paragraphs: [
      'Dos dispositivos pueden verse parecidos en una fotografía y corresponder a referencias distintas. Para solicitar System Sensor, identifica el código completo del equipo y el sistema donde se utilizará. En una reposición, conserva también la información de la base o del montaje existente.',
      'Si buscas una sirena o un estrobo, explica dónde se instalará y qué configuración pide el proyecto. No agrupes todas las unidades bajo una descripción genérica: separar montaje, alimentación y referencia ayuda a comparar propuestas que realmente describan la misma partida.',
    ],
    checklist: ['Código del dispositivo y de la base, cuando corresponda.', 'Panel o sistema con el que se integrará.', 'Montaje y condiciones del lugar indicados en el proyecto.'],
    faqs: [{ question: '¿Debo incluir la base al pedir un detector System Sensor?', answer: 'Aclara si buscas solo el detector o también su base. Cuando existe equipo instalado, envía las referencias de ambas piezas. La revisión debe identificar el conjunto y su compatibilidad con el sistema, aunque visualmente parezcan iguales.' }],
  },
  'gamewell-fci': {
    m1: 'Gamewell-FCI detección y alarma',
    metaDescription:
      'Gamewell-FCI detección y alarma con evacuación por voz: guías por familia de equipo y los datos para cotizar panel, zonas y altavoces.',
    title: 'Gamewell-FCI: sistemas de detección y alarma',
    description: 'Prepara tu solicitud de equipo Gamewell-FCI. Identifica el panel, los dispositivos y el alcance de ampliación o reposición antes de cotizar con CONINC.',
    specialty: 'Detección, alarma y evacuación por voz',
    heading: 'Documenta la instalación Gamewell-FCI antes de ampliarla',
    paragraphs: [
      'En una ampliación de Gamewell-FCI, una buena lista de materiales parte de lo que ya está instalado. Reúne la serie del panel, las referencias de los dispositivos y la información disponible de su configuración. Después identifica qué zonas o funciones cambiarán.',
      'Si la solicitud incluye evacuación por voz, descríbela como un alcance propio dentro del proyecto. Compartir planos y una relación de equipos facilita revisar el suministro y distinguirlo de la programación, integración y pruebas que pudieran requerirse.',
    ],
    checklist: ['Panel, serie y versión documentada del sistema.', 'Lista de componentes existentes y nuevos.', 'Alcance de voz, integración o programación, cuando se solicite.'],
    faqs: [{ question: '¿Qué hago si mi lista Gamewell-FCI está incompleta?', answer: 'Comparte lo que tienes: planos, fotografías de etiquetas y referencias del panel. Señala qué información falta y qué cambio buscas realizar. Es preferible aclarar esas partidas antes de cerrar una compra basada en descripciones generales.' }],
  },
  xtralis: {
    m1: 'Xtralis detección de humo',
    metaDescription:
      'Xtralis detección de humo por aspiración: guías por familia de equipo y los datos para cotizar área protegida, tubería y puntos de muestreo.',
    title: 'Xtralis VESDA: detección de humo por aspiración',
    description: 'Consulta detección Xtralis VESDA por aspiración. Reúne planos, condiciones del recinto y referencias para revisar el alcance de tu solicitud con CONINC.',
    specialty: 'Detección de humo por aspiración',
    heading: 'Una solicitud de VESDA necesita contexto del recinto',
    paragraphs: [
      'Si tu proyecto especifica Xtralis VESDA, comparte la referencia y la documentación disponible del recinto. La solicitud de detección por aspiración debe explicar el alcance previsto y cómo se relaciona con el sistema de alarma del inmueble.',
      'Para una reposición, distingue el detector de los consumibles o accesorios que necesitas. Para una instalación nueva, agrega planos y condiciones de operación del espacio. Una lista que separa estas partidas ayuda a revisar qué está incluido y qué información debe completar el responsable del diseño.',
    ],
    checklist: ['Línea y modelo solicitados o instalados.', 'Planos y descripción de las condiciones del recinto.', 'Detector, accesorios e integración separados en la requisición.'],
    faqs: [{ question: '¿Qué envío para cotizar un equipo Xtralis VESDA?', answer: 'Comparte el modelo definido por el proyecto y las cantidades. Si todavía se está definiendo la solución, agrega planos, características del recinto y requisitos de integración. Para consumibles, identifica primero el equipo al que pertenecen.' }],
  },
  hochiki: {
    m1: 'Hochiki detectores y sistemas',
    metaDescription:
      'Hochiki detectores y sistemas de alarma: guías por familia de equipo y los datos para cotizar protocolo del panel, bases y cantidad.',
    title: 'Hochiki: detectores y paneles de alarma de incendio',
    description: 'Consulta equipo Hochiki de detección y alarma. Identifica el protocolo, panel y dispositivos para solicitar una revisión de referencias con CONINC.',
    specialty: 'Detectores y sistemas de alarma',
    heading: 'Relaciona cada dispositivo Hochiki con su panel',
    paragraphs: [
      'Si buscas detectores Hochiki, conviene tener a la mano el modelo del panel y la referencia solicitada. La elección no termina en el tipo de sensor: el pedido debe describir cómo se integrará cada componente al sistema del proyecto.',
      'En una compra de varias partidas, separa detectores, bases y módulos. Si tienes una especificación de protocolo, inclúyela sin abreviar la referencia del producto. Esta información permite revisar la lista con mayor claridad y detectar partidas que necesitan una confirmación técnica.',
    ],
    checklist: ['Modelo del panel y protocolo documentado.', 'Referencias de detectores y bases por separado.', 'Cantidades y ubicación de las partidas dentro del proyecto.'],
    faqs: [{ question: '¿Puedo sustituir un detector por otro Hochiki parecido?', answer: 'La apariencia no confirma que sea un reemplazo válido. Se necesita revisar el código de ambos equipos, el panel y la documentación de compatibilidad. Envía la etiqueta del detector existente y la referencia que propone tu proveedor.' }],
  },
  edwards: {
    m1: 'Edwards sistemas de alarma',
    metaDescription:
      'Edwards sistemas de alarma y referencias EST: guías por familia de equipo y los datos para cotizar panel, módulos y dispositivos por piso.',
    title: 'Edwards EST: paneles y componentes de alarma',
    description: 'Consulta sistemas Edwards y referencias EST. Reúne datos del panel y componentes para revisar una reposición o ampliación de alarma con CONINC.',
    specialty: 'Sistemas de alarma Edwards y referencias EST',
    heading: 'Identifica la serie Edwards que utiliza tu inmueble',
    paragraphs: [
      'Si el expediente de tu inmueble utiliza la denominación EST, conserva esa información al solicitar equipo Edwards. Comparte también la serie y el modelo del panel: una descripción como «módulo Edwards» deja pendiente la referencia necesaria para revisar el pedido.',
      'Para una sustitución, las fotografías de las etiquetas aportan más información que una imagen del frente del dispositivo. Si buscas ampliar el sistema, agrega la lista de puntos nuevos y explica qué equipos existentes deben permanecer. La propuesta debe separar los componentes del alcance de integración solicitado.',
    ],
    checklist: ['Serie Edwards o EST y modelo del panel.', 'Código de cada componente solicitado.', 'Equipo existente y ampliaciones identificados por separado.'],
    faqs: [{ question: '¿Sirve una lista que solo dice EST para pedir componentes?', answer: 'Es una referencia inicial, pero hace falta identificar la serie, panel y códigos de los componentes. Adjunta el expediente disponible o fotografías legibles. La propuesta debe indicar qué modelos concretos se están considerando.' }],
  },
  simplex: {
    m1: 'Simplex paneles y componentes',
    metaDescription:
      'Simplex paneles y componentes de alarma: guías por familia de equipo y los datos para cotizar panel instalado, refacciones y ampliaciones.',
    title: 'Simplex: paneles y componentes contra incendio',
    description: 'Solicita equipo Simplex para alarma de incendio. Identifica serie, modelo y alcance de programación al preparar una reposición o ampliación con CONINC.',
    specialty: 'Paneles y componentes de alarma de incendio',
    heading: 'Distingue el suministro Simplex del trabajo en el sistema',
    paragraphs: [
      'Al comprar componentes Simplex, explica si necesitas recibir una pieza o intervenir una instalación. Esa diferencia cambia el alcance de la solicitud: el equipo, la programación y las pruebas deben quedar identificados para poder revisar la propuesta.',
      'Toma como referencia la serie del panel y el código del componente que se reemplazará o añadirá. Si estás comparando alternativas, conserva la lista original del proyecto. Una propuesta con otra referencia requiere revisar su correspondencia antes de considerar que ambas opciones resuelven la misma necesidad.',
    ],
    checklist: ['Serie del panel y referencia del componente.', 'Suministro, reposición o ampliación solicitados.', 'Programación y pruebas descritas como alcances separados.'],
    faqs: [{ question: '¿La cotización de una pieza Simplex incluye programación?', answer: 'Debe indicarse expresamente en la propuesta. Al solicitar equipo, aclara si también necesitas revisar programación, instalación o pruebas. El suministro de una referencia y la intervención sobre el sistema son partidas diferentes.' }],
  },
  potter: {
    m1: 'Potter alarma y supervisión',
    metaDescription:
      'Potter alarma y supervisión de sistemas contra incendio: guías por familia de equipo y los datos para cotizar presostatos, flujo y campanas.',
    title: 'Potter: alarma y supervisión contra incendio',
    description: 'Consulta equipo Potter para alarma y supervisión de sistemas. Identifica la función del dispositivo, referencia y conexión antes de cotizar en CONINC.',
    specialty: 'Alarma y supervisión de sistemas contra incendio',
    heading: '¿Buscas una pieza del panel o supervisión de la red?',
    paragraphs: [
      'Potter reúne equipos para diferentes partes de la protección contra incendio. Para orientar una solicitud, empieza por explicar si buscas un componente del sistema de alarma o un dispositivo relacionado con la supervisión de la red de rociadores.',
      'Incluye la referencia técnica y describe dónde se conecta. Si la pieza se reemplaza, adjunta su etiqueta y una fotografía de la instalación. Estos datos ayudan a distinguir productos con funciones diferentes que pueden aparecer juntos en una lista de materiales.',
    ],
    checklist: ['Función y modelo del dispositivo Potter.', 'Panel o componente hidráulico al que se relaciona.', 'Datos de alimentación o conexión indicados en su ficha.'],
    faqs: [{ question: '¿Cómo describo un equipo Potter que supervisa una instalación?', answer: 'Indica qué elemento supervisa y comparte el código del dispositivo. Agrega la información del sistema al que envía la señal y fotografías cuando se trate de un reemplazo. No sustituyas la referencia por una descripción genérica de su función.' }],
  },
  macurco: {
    m1: 'Macurco detección de gases',
    metaDescription:
      'Macurco detección de gases y controladores: guías por familia de equipo y los datos para cotizar gas por detectar, área y tipo de control.',
    title: 'Macurco: detectores de gases y controladores',
    description: 'Consulta detectores Macurco por gas y aplicación. Reúne modelo, salida y datos de integración para solicitar equipo o revisar reemplazos con CONINC.',
    specialty: 'Detección de gases y controladores',
    heading: 'Empieza por el gas que necesitas monitorear',
    paragraphs: [
      'En una solicitud de Macurco, describe el gas y la aplicación antes de elegir una referencia. Si ya tienes una especificación, comparte el modelo completo y la información de salida o integración que pide el sistema del inmueble.',
      'Cuando buscas reemplazar un detector, adjunta su etiqueta y señala a qué controlador o sistema está conectado. Si aparece una referencia distinta en la propuesta, solicita que se revise la documentación del fabricante sobre ese cambio. También conviene preguntar por los requisitos de puesta en servicio y mantenimiento del modelo cotizado.',
    ],
    checklist: ['Gas, aplicación y referencia requerida.', 'Controlador o sistema donde se conectará.', 'Documentación de vigencia o reemplazo del modelo, si aplica.'],
    faqs: [{ question: '¿Cómo pido un reemplazo de un detector Macurco?', answer: 'Envía el modelo existente, el gas que monitorea y los datos del sistema al que se conecta. Si el equipo ya no está vigente, la alternativa debe revisarse con documentación del fabricante; no basta con que comparta la marca o el nombre del gas.' }],
  },
  viking: {
    m1: 'Viking rociadores y válvulas',
    metaDescription:
      'Viking rociadores y válvulas de protección contra incendio: guías por familia de equipo y los datos para cotizar temperatura y factor K.',
    title: 'Viking: rociadores y válvulas contra incendio',
    description: 'Consulta rociadores y válvulas Viking. Reúne modelo, SIN y datos del proyecto para preparar una solicitud de suministro por referencia con CONINC.',
    specialty: 'Rociadores y válvulas de protección contra incendio',
    heading: 'Una requisición Viking necesita más que una medida',
    paragraphs: [
      'El catálogo Viking distingue familias de rociadores y sistemas de válvulas. Para ordenar una compra, identifica la referencia definida por el proyecto y conserva su ficha técnica. En rociadores, el modelo o SIN permite iniciar una revisión más precisa que una descripción basada únicamente en la medida.',
      'Si buscas válvulas, separa el cuerpo principal de los accesorios que deban incluirse. Para una reposición, comparte el marcado o placa del equipo existente. Cualquier alternativa necesita la revisión del responsable del sistema antes de incorporarse a la lista de suministro.',
    ],
    checklist: ['Modelo o SIN del rociador especificado.', 'Orientación, factor K y temperatura indicados en el proyecto.', 'Medida, conexión y conjunto de accesorios para las válvulas.'],
    faqs: [{ question: '¿Qué es el SIN que me piden al cotizar un rociador Viking?', answer: 'Es la identificación del rociador que permite localizar su referencia técnica. Si no la tienes en tu lista, comparte una imagen legible del marcado y la documentación del proyecto. La selección debe revisarse junto con las demás características requeridas.' }],
  },
  tyco: {
    m1: 'Tyco rociadores y válvulas',
    metaDescription:
      'Tyco rociadores y válvulas con accesorios hidráulicos: guías por familia de equipo y los datos para cotizar diámetro, acabado y cantidad.',
    title: 'Tyco: rociadores, válvulas y equipo contra incendio',
    description: 'Consulta equipo Tyco para sistemas hidráulicos. Identifica rociadores, válvulas y accesorios por referencia antes de preparar tu cotización con CONINC.',
    specialty: 'Rociadores, válvulas y accesorios hidráulicos',
    heading: 'Conserva la referencia Tyco definida en los planos',
    paragraphs: [
      'Cuando una memoria o plano especifica Tyco, utiliza esa referencia completa en tu requisición. Rociadores, válvulas y accesorios cumplen funciones distintas dentro del sistema y deben aparecer como partidas identificables, con sus cantidades y documentos de referencia.',
      'Si se trata de mantenimiento o reposición, reúne la placa o el marcado del equipo. Al comparar propuestas, revisa el modelo ofrecido y las características que exige el proyecto. Una coincidencia de marca o diámetro no resuelve por sí sola todas las condiciones de selección.',
    ],
    checklist: ['Referencia del proyecto y modelo ofertado.', 'Características técnicas de cada partida.', 'Accesorios y documentación incluidos en el alcance.'],
    faqs: [{ question: '¿Puedo comparar dos rociadores Tyco solo por el diámetro?', answer: 'El diámetro es uno de los datos que deben revisarse. Incluye también el modelo o identificación y las características establecidas por el proyecto. Cualquier sustitución debe evaluarse con las fichas correspondientes y el responsable del diseño.' }],
  },
  victaulic: {
    m1: 'Victaulic uniones de tubería',
    metaDescription:
      'Victaulic uniones de tubería y componentes ranurados: guías por familia de equipo y los datos para cotizar diámetro, cédula y tipo de unión.',
    title: 'Victaulic: conexiones y protección contra incendio',
    description: 'Consulta equipo Victaulic para redes contra incendio. Identifica estilo, diámetro, tubería y accesorios para preparar una cotización precisa con CONINC.',
    specialty: 'Uniones de tubería y componentes de protección',
    heading: 'Pide Victaulic por estilo y aplicación de la conexión',
    paragraphs: [
      'Para solicitar conexiones Victaulic, identifica el estilo o referencia y la tubería del proyecto. La marca reúne distintas soluciones de unión y protección contra incendio; una medida aislada deja sin describir parte de la configuración que necesitas.',
      'Separa conexiones, válvulas y rociadores dentro de la lista de materiales. Si tu solicitud menciona FireLock o VicFlex, conserva esa denominación junto al código específico. Para comparar ofertas, revisa el conjunto de piezas y los accesorios incluidos, además de la cantidad y las condiciones de entrega.',
    ],
    checklist: ['Estilo o código completo del producto.', 'Diámetro y datos de la tubería indicados en el proyecto.', 'Conjunto y accesorios desglosados por partida.'],
    faqs: [{ question: '¿Un cople Victaulic es lo mismo que un racor para manguera?', answer: 'Son componentes que deben identificarse por su aplicación. Si buscas una unión de tubería, comparte estilo y datos de la tubería; si necesitas una conexión de manguera, descríbela expresamente. Una fotografía y la referencia ayudan a aclarar el pedido.' }],
  },
  msa: {
    m1: 'MSA Safety protección respiratoria',
    metaDescription:
      'MSA Safety protección respiratoria y equipo para bomberos: guías por familia de equipo y los datos para cotizar talla, autonomía y accesorios.',
    title: 'MSA Safety: protección y equipo para bomberos',
    description: 'Consulta equipo MSA Safety para bomberos. Organiza plataforma, configuración y referencias para solicitar protección respiratoria o accesorios en CONINC.',
    specialty: 'Protección respiratoria y equipo para bomberos',
    heading: 'Arma tu solicitud MSA a partir de la configuración',
    paragraphs: [
      'Una compra de equipo MSA Safety debe distinguir el conjunto completo de sus accesorios o refacciones. Si solicitas protección respiratoria, comparte la plataforma y la configuración definida para tu brigada, además de las cantidades por referencia.',
      'Para equipos existentes, las etiquetas permiten identificar qué se está revisando. Si la dotación también contempla cascos Cairns o indumentaria Globe, puedes consultar sus fichas específicas dentro del directorio. Mantener las partidas separadas facilita revisar tallas, componentes y documentos antes de aprobar el pedido.',
    ],
    checklist: ['Plataforma y configuración de equipo requerida.', 'Referencias de componentes existentes para una reposición.', 'Dotación y documentos solicitados por cada partida.'],
    faqs: [{ question: '¿Cómo cotizo una refacción para equipo MSA?', answer: 'Identifica el equipo completo y el código de la pieza. Adjunta las etiquetas disponibles y explica qué necesitas sustituir. La compatibilidad debe revisarse con la configuración del conjunto; la marca por sí sola no identifica una refacción.' }],
  },
  cairns: {
    m1: 'Cairns cascos de bombero',
    metaDescription:
      'Cairns cascos de bombero de la línea MSA: guías por familia de equipo y los datos para cotizar modelo, talla y accesorios de visor y barbiquejo.',
    title: 'Cascos Cairns de MSA: modelos y accesorios',
    description: 'Consulta cascos Cairns y accesorios por modelo. Prepara datos de ajuste, configuración y referencias para solicitar una dotación o reposición en CONINC.',
    specialty: 'Cascos de bombero MSA Cairns',
    heading: 'Cotiza el casco Cairns con sus accesorios definidos',
    paragraphs: [
      'Al preparar una dotación de cascos Cairns, define el modelo y la configuración que solicita tu organización. Indica también los accesorios requeridos para que la propuesta no deje pendiente qué incluye cada unidad.',
      'Si buscas un visor, suspensión u otra pieza de reposición, comparte primero la referencia del casco existente. Una fotografía general ayuda a ubicar el equipo, pero la etiqueta permite precisar la revisión. Para compras de varias unidades, organiza los requisitos de ajuste y configuración por usuario o grupo.',
    ],
    checklist: ['Modelo de casco Cairns y configuración solicitada.', 'Datos de talla o ajuste que corresponden al modelo.', 'Accesorios nuevos o piezas de reposición identificados.'],
    faqs: [{ question: '¿Puedo pedir accesorios Cairns sin saber el modelo del casco?', answer: 'Puedes iniciar la consulta con fotografías, pero será necesario identificar el casco para revisar la pieza. Envía la etiqueta y una imagen del accesorio que quieres sustituir. No conviene confirmar un reemplazo solo por su parecido visual.' }],
  },
  globe: {
    m1: 'Globe indumentaria y botas',
    metaDescription:
      'Globe indumentaria y botas de bombero MSA: guías por familia de equipo y los datos para cotizar tallas, conjunto estructural y plazo de entrega.',
    title: 'Globe de MSA: indumentaria y botas para bomberos',
    description: 'Consulta indumentaria y botas Globe de MSA. Organiza tallas, configuración y cantidades para solicitar una propuesta de equipo para bomberos en CONINC.',
    specialty: 'Indumentaria y botas de bombero MSA Globe',
    heading: 'Una dotación Globe se prepara persona por persona',
    paragraphs: [
      'Esta ficha corresponde a la indumentaria y botas Globe de MSA. Si estás preparando una dotación, identifica primero las prendas o modelos definidos por tu organización y después organiza tallas y cantidades. Una lista de «trajes completos» necesita más detalle para convertirse en una requisición clara.',
      'Separa chaquetones, pantalones, botas y los accesorios solicitados. Conserva los requisitos de configuración y documentación junto a cada partida. Así puedes revisar si la propuesta describe exactamente la dotación prevista y aclarar diferencias antes de cerrar el pedido.',
    ],
    checklist: ['Modelo o configuración de cada prenda.', 'Relación de tallas y cantidades por usuario.', 'Requisitos de documentación incluidos en la especificación.'],
    faqs: [{ question: '¿La marca Globe de esta página corresponde a rociadores?', answer: 'Esta ficha se dedica a indumentaria y botas Globe de MSA. Si buscas rociadores Globe, indícalo en tu solicitud y comparte la referencia técnica. Distinguir ambas líneas evita dirigir la consulta a un equipo diferente.' }],
  },
  draeger: {
    m1: 'Dräger protección respiratoria',
    metaDescription:
      'Dräger protección respiratoria y detección de gases: guías por familia de equipo y los datos para cotizar autonomía, sensores y calibración.',
    title: 'Dräger: protección respiratoria y detección de gases',
    description: 'Consulta equipo Dräger para respiración y detección de gases. Identifica plataforma, aplicación y referencias para cotizar equipo o consumibles en CONINC.',
    specialty: 'Protección respiratoria y detección de gases',
    heading: 'Respiración y detección requieren solicitudes distintas',
    paragraphs: [
      'Dräger cuenta con líneas de protección respiratoria y detección de gases. Para orientar tu búsqueda, indica cuál necesitas y si buscas un equipo completo, un accesorio o un consumible. Una descripción precisa ayuda a revisar la referencia dentro de la familia correcta.',
      'En respiración, reúne la plataforma y configuración requeridas. En detección, explica los gases y la aplicación del proyecto. Si ya tienes equipo, comparte su modelo y la documentación disponible; esa información es especialmente útil cuando la solicitud corresponde a una pieza de reposición.',
    ],
    checklist: ['Familia: protección respiratoria o detección de gases.', 'Modelo y configuración del equipo existente o solicitado.', 'Accesorios, consumibles y requisitos de servicio por separado.'],
    faqs: [{ question: '¿Qué datos necesita CONINC para una solicitud Dräger?', answer: 'Indica la familia de equipo, modelo y cantidad. Para detección agrega los gases y la aplicación; para respiración, la plataforma y configuración. Si buscas consumibles o refacciones, identifica el equipo al que pertenecen y adjunta su etiqueta.' }],
  },
  bullard: {
    m1: 'Bullard cascos e imagen térmica',
    metaDescription:
      'Bullard cascos e imagen térmica para bomberos: guías por familia de equipo y los datos para cotizar modelo de casco, cámara y accesorios.',
    title: 'Bullard: cascos y equipo para bomberos | CONINC',
    description: 'Consulta equipo Bullard para bomberos. Identifica cascos, accesorios o imagen térmica y prepara una solicitud por modelo y aplicación con CONINC.',
    specialty: 'Cascos e imagen térmica para bomberos',
    heading: 'Explica qué parte de tu dotación Bullard necesitas',
    paragraphs: [
      'Una solicitud de Bullard puede partir de una dotación nueva o de un accesorio para equipo existente. Indica la familia y referencia desde el inicio, especialmente cuando tu lista reúne cascos y equipo de imagen térmica.',
      'Para accesorios de casco, adjunta los datos de la unidad que ya tienes. Para imagen térmica, comparte el modelo definido y el alcance solicitado, incluidos los accesorios que deban revisarse. La cotización debe distinguir el equipo principal de las piezas adicionales para comparar propuestas completas.',
    ],
    checklist: ['Familia y modelo Bullard requeridos.', 'Etiqueta del equipo para accesorios de reposición.', 'Equipo principal y accesorios en partidas identificables.'],
    faqs: [{ question: '¿Cómo solicito equipo de imagen térmica Bullard?', answer: 'Comparte el modelo que pide tu proyecto, cantidad y uso previsto. Indica también los accesorios que deseas incluir. Si aún no tienes una referencia, describe la necesidad para revisar qué información falta antes de preparar una propuesta.' }],
  },
  tornatech: {
    m1: 'Tornatech controladores de bombas',
    metaDescription:
      'Tornatech controladores de bombas contra incendio: guías por familia de equipo y los datos para cotizar motor, tensión, arranque y accesorios.',
    title: 'Tornatech: controladores para bombas contra incendio',
    description: 'Consulta controladores Tornatech para bombas eléctricas, diésel y jockey. Reúne los datos del conjunto de bombeo y prepara tu cotización con CONINC.',
    specialty: 'Controladores para bombas contra incendio',
    heading: 'El controlador Tornatech se revisa con el conjunto de bombeo',
    paragraphs: [
      'Si tu requisición pide Tornatech, confirma que la partida corresponde al controlador y describe el conjunto de bombeo al que pertenece. El fabricante ofrece líneas para distintas aplicaciones; identificar el tipo de bomba y la referencia evita confundir el tablero con el equipo de bombeo completo.',
      'En una reposición, comparte las placas del motor y del controlador existente. Para un proyecto nuevo, agrega la especificación eléctrica y el tipo de arranque cuando corresponda. Antes de aprobar la compra, revisa con el responsable del proyecto el modelo, alcance y documentos de la propuesta.',
    ],
    checklist: ['Controlador para bomba eléctrica, diésel o jockey.', 'Modelo existente y datos de placa del conjunto.', 'Tensión, potencia y tipo de arranque cuando correspondan.'],
    faqs: [{ question: '¿Comprar un controlador Tornatech incluye la bomba?', answer: 'El controlador y la bomba son partidas diferentes. Indica si solicitas únicamente el tablero o un alcance más amplio. La propuesta debe identificar cada equipo y la configuración a la que corresponde, junto con los documentos requeridos.' }],
  },
};

export const marcasFaqs = [
  { question: '¿Cómo elijo una marca de equipo contra incendio?', answer: 'Empieza por la necesidad del proyecto y las referencias que ya están instaladas. Después compara equipos con la misma función y especificación, su documentación y el alcance de suministro. Si todavía no tienes modelo, comparte la lista de materiales o describe el uso del inmueble para orientar la consulta.' },
  { question: '¿Puedo cotizar varias marcas en una sola solicitud?', answer: 'Sí. Envía una lista con marca, modelo, cantidad y ubicación de entrega por partida. Señala cuáles referencias son obligatorias y en cuáles deseas evaluar alternativas. La revisión y las condiciones de suministro se confirman por equipo.' },
  { question: '¿Qué hago si no encuentro mi marca en el directorio?', answer: 'Envíanos el nombre y la referencia que necesitas. El directorio se amplía por familias de producto; no encontrar una ficha no impide iniciar la consulta. La disponibilidad y el plazo se revisan al preparar la propuesta.' },
  { question: '¿Una marca incluida significa que hay entrega inmediata?', answer: 'La ficha permite conocer la línea de equipo y preparar tu solicitud. Para programar una compra, confirma la disponibilidad, plazo y condiciones del modelo en la cotización. Si tienes una fecha de entrega necesaria, inclúyela desde el primer mensaje.' },
  { question: '¿Cómo comparo dos propuestas de marcas diferentes?', answer: 'Revisa modelo, función, características exigidas por el proyecto, accesorios, documentación y alcance de los trabajos. Distingue también suministro de instalación o programación. Cuando se proponga una sustitución, solicita la revisión técnica correspondiente antes de aceptarla.' },
];
