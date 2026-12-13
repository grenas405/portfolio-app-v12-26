import type { Copy } from './en.ts';

export const es: Copy = {
  meta: {
    siteName: 'Pedro M. Dominguez',
    title: 'Pedro M. Dominguez — Apps Web, APIs y Android para Negocios y Organizaciones en OKC',
    description:
      'Desarrollador de software en Oklahoma City: sitios bilingües ($175–$300), APIs y apps web (desde $300) y apps Android (desde $300) en Cloudflare.',
  },
  a11y: {
    skip: 'Saltar al contenido principal',
    homeAria: 'Pedro M. Dominguez — Inicio',
    navAria: 'Navegación principal',
    langAria: 'Cambiar idioma',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    legalNavAria: 'Enlaces legales',
  },
  nav: {
    brandTag: 'Web, APIs y Android en OKC',
    who: 'A Quién Ayudo',
    services: 'Servicios',
    work: 'Proyectos',
    demo: 'Demo en Vivo',
    pricing: 'Precios',
    contact: 'Contacto',
    cta: 'Cotización Gratis',
  },
  hero: {
    badge: 'Área Metro de Oklahoma City · Bilingüe EN / ES',
    hello: 'Hola, soy Pedro M. Dominguez',
    role: 'Desarrollador local de software para negocios y organizaciones en OKC',
    title: 'Apps web, APIs y herramientas Android hechas rápido para negocios y organizaciones de OKC.',
    lead:
      'Olvídese de agencias costosas y hojas de cálculo complicadas. Creo sitios bilingües, paneles de control y apps Android en Cloudflare—rápidos, seguros y a precios accesibles para equipos locales.',
    ctaPrimary: 'Pedir Cotización Gratis',
    ctaSecondary: 'Ver Proyectos en OKC',
    facts: [
      { title: 'Web, APIs y Android', text: 'Un solo aliado local desde su sitio hasta su app de campo' },
      { title: 'Bilingüe EN / ES', text: 'Atienda a vecinos en inglés y español en todo Oklahoma' },
      { title: 'Infraestructura Cloudflare', text: 'Rápido y seguro sin facturas de $300/mes en la nube' },
    ],
    showcaseLive: 'Cliente en Vivo · OKC',
    showcaseVisit: 'Visitar sitio',
    showcaseControls: 'Elegir vista previa de cliente',
  },
  audience: {
    eyebrow: 'A Quién Ayudo',
    title: 'Software práctico para el día a día—sin jerga técnica innecesaria',
    lead:
      'Ya sea que coordine cuadrillas en todo OKC o voluntarios para una iglesia u organización sin fines de lucro, su tecnología debe ahorrarle horas cada semana.',
    tabs: {
      business: 'Para Negocios Locales',
      nonprofit: 'Para Iglesias y Nonprofits',
    },
    cta: 'Platiquemos sobre su operación',
  },
  services: {
    eyebrow: 'Lo Que Construyo',
    title: 'Empiece sencillo o conecte toda su operación',
    lead:
      'Cada proyecto se construye para cargar al instante en cualquier celular, costar muy poco en Cloudflare y crecer junto con su equipo.',
    careTitle: 'Alojamiento en Cloudflare y Soporte Local (405)',
    careText:
      'Su sitio o app corre en la red global de Cloudflare para ofrecer velocidad móvil, seguridad HTTPS y costos mínimos—con alguien aquí en Oklahoma City a quien puede mandarle un mensaje cuando necesite un cambio.',
  },
  work: {
    eyebrow: 'Proyectos en Vivo en OKC',
    title: 'Sitios reales sirviendo a comunidades de Oklahoma',
    lead:
      'Abra cualquier proyecto para ver qué reto resolvimos, qué se construyó o visite el sitio en vivo directamente.',
    builtLabel: 'Lo que construimos',
    problemLabel: 'Reto',
    resultLabel: 'Resultado',
    readCase: 'Ver Detalles',
    visitLive: 'Visitar Sitio',
    closeModal: 'Cerrar detalles',
    quotePlaceholderLabel: 'Enfoque del cliente',
  },
  demo: {
    eyebrow: 'Vista Previa Interactiva',
    title: 'Vea cómo su app de campo y su panel de oficina se sincronizan al instante',
    lead:
      'Toque un botón en el dispositivo de la izquierda y observe cómo el panel de oficina cambia de inmediato. Esto es lo que las APIs de Cloudflare, D1 y Durable Objects hacen accesible para equipos locales.',
    modeTrades: 'Cuadrilla de Campo',
    modeNonprofit: 'Registro de Iglesia / Nonprofit',
    deviceTitleTrades: 'App Android de Cuadrilla',
    deviceTitleNonprofit: 'Tableta de Registro en Puerta',
    dashboardTitleTrades: 'Panel de Despacho en Oficina',
    dashboardTitleNonprofit: 'Panel de Ministerio / Dirección',
    statusConnected: 'Vista previa en tiempo real · Listo para Durable Objects',
    resetBtn: 'Reiniciar demo',
    metricLabel1Trades: 'Trabajos Activos',
    metricLabel2Trades: 'Cotizaciones',
    metricLabel3Trades: 'Completados Hoy',
    metricLabel1Nonprofit: 'Registrados',
    metricLabel2Nonprofit: 'Voluntarios Activos',
    metricLabel3Nonprofit: 'Peticiones',
    feedTitle: 'Actividad en Vivo',
    emptyFeed: 'Toque una acción a la izquierda para ver cómo aparece al instante aquí.',
    actionsTrades: [
      { id: 'arrive', label: 'Cuadrilla Llegó al Sitio', detail: 'Instalación en Edmond · Cuadrilla #2 registró llegada en Android' },
      { id: 'quote', label: 'Enviar Cotización Bilingüe', detail: 'Cotización en el sur de OKC guardada en D1 y enviada por correo' },
      { id: 'complete', label: 'Marcar Terminado + Foto', detail: 'Fotos de avance sincronizadas con el panel de oficina' },
    ],
    actionsNonprofit: [
      { id: 'checkin', label: 'Registrar Familia (+3)', detail: 'La tableta de bienvenida actualizó la asistencia en vivo' },
      { id: 'volunteer', label: 'Turno de Voluntario Activo', detail: 'Líder de despensa comunitaria inició turno (mesa en español)' },
      { id: 'prayer', label: 'Registrar Petición / Apoyo', detail: 'Nueva solicitud comunitaria agregada a la lista pastoral' },
    ],
    footnote:
      'Aquí corre de forma local en su navegador—diseñado para conectarse directo a Cloudflare Durable Objects (WebSockets) y D1 en producción.',
  },
  process: {
    eyebrow: 'Cómo Funciona',
    title: 'Entrega rápida sin sacrificar calidad',
    lead:
      'Combino flujos modernos asistidos por IA con arquitectura y pruebas hechas a mano—así recibe software a la medida en días o semanas en lugar de meses.',
    steps: [
      {
        num: '01',
        title: 'Llamada, mensaje o café gratis en OKC',
        text: 'Me cuenta qué frena a su equipo o qué necesitan sus clientes. En español o inglés, sin tecnicismos.',
      },
      {
        num: '02',
        title: 'Desarrollo rápido y vistas en su celular',
        text: 'Avanzo rápido y le comparto enlaces reales para que pruebe el progreso en su propio teléfono, sin sorpresas.',
      },
      {
        num: '03',
        title: 'Lanzamiento en Cloudflare y soporte local',
        text: 'Su sitio, API o app Android sale en vivo con su dominio y sus datos—y sigo a un mensaje de distancia para cambios.',
      },
    ],
    trustCards: [
      {
        title: 'Acelerado con IA, verificado por un humano',
        text: 'La IA agiliza el trabajo repetitivo para mantener precios accesibles; yo diseño la arquitectura, reviso la seguridad y pruebo cada función.',
      },
      {
        title: 'Costos mensuales mínimos en la nube',
        text: 'La red global de Cloudflare mantiene sus sitios y APIs veloces sin rentas mensuales de $300 dólares.',
      },
      {
        title: 'Usted es dueño de su marca y datos',
        text: 'Sin candados de plataformas. Su dominio, contenido y base de datos pertenecen 100% a su negocio u organización.',
      },
    ],
    techSummary: 'Bajo el capó — detalles técnicos',
    techIntro:
      '¿Prefiere revisar la tecnología detrás de cada proyecto? Este es el stack con el que trabajo:',
    techItems: [
      { name: 'Cloudflare Workers y Static Assets', desc: 'Cómputo en el borde y alojamiento estático ultrarrápido con HTTPS automático.' },
      { name: 'Cloudflare D1 (SQLite)', desc: 'Bases de datos relacionales propias para cotizaciones, paneles y directorios.' },
      { name: 'Cloudflare Durable Objects', desc: 'Estado en tiempo real y WebSockets para despacho en vivo y reservas sin duplicados.' },
      { name: 'APIs REST y Webhooks', desc: 'APIs en TypeScript que conectan formularios, pagos/donaciones, alertas SMS y herramientas internas.' },
      { name: 'Desarrollo de Apps Android', desc: 'Apps Android hechas a medida para cuadrillas de campo, estimadores y tabletas de registro.' },
      { name: 'Ingeniería Agéntica con IA', desc: 'Flujos agénticos estructurados junto con TypeScript estricto, pruebas automatizadas y revisión manual.' },
    ],
  },
  pricing: {
    eyebrow: 'Rangos Iniciales Transparentes',
    title: 'Precios locales honestos—sin mensualidades escondidas',
    lead:
      'Cada proyecto comienza con una consulta gratuita y una cotización clara por escrito antes de gastar un solo dólar:',
    nonprofitBadge: 'Apoyo a Iglesias y Nonprofits',
    nonprofitTitle: '¿Representa a una iglesia u organización 501(c)(3) en OKC?',
    nonprofitText:
      'Ofrezco tarifas accesibles y pagos por etapas flexibles para ministerios, despensas y organizaciones comunitarias para que su presupuesto siga ayudando a las personas.',
    hostingNote:
      'El alojamiento y mantenimiento en Cloudflare es muy económico—o puedo desplegar todo directamente en su propia cuenta de Cloudflare.',
    cardCta: 'Preguntar por Esta Opción',
  },
  contact: {
    eyebrow: 'Hablemos',
    title: '¿Listo para mejorar su sitio web, app o sistema?',
    lead:
      'Cuénteme un poco sobre su negocio, iglesia u organización. Respondo en menos de un día hábil con ideas prácticas y una cotización gratuita.',
    serviceAreaLabel: 'Sirviendo al Área Metro de OKC',
    serviceAreaValue: 'Oklahoma City · Edmond · Norman · Moore · Newcastle · Yukon',
    emailLabel: 'Correo electrónico',
    textLabel: 'Mensaje de texto (respuesta más rápida)',
    textNote: 'Escríbame cuando guste—podemos platicar por texto, llamada o un café en OKC.',
    githubLabel: 'GitHub',
    form: {
      projectTypeLabel: '¿Qué está buscando?',
      projectTypes: [
        { value: 'website', label: 'Sitio Web ($175–$300)' },
        { value: 'api-webapp', label: 'API / App Web ($300+)' },
        { value: 'android', label: 'App Android ($300+)' },
        { value: 'nonprofit', label: 'Iglesia / Nonprofit' },
        { value: 'unsure', label: 'Aún no estoy seguro' },
      ],
      name: 'Su nombre',
      email: 'Correo electrónico',
      phone: 'Teléfono (opcional)',
      org: 'Nombre del negocio u organización (opcional)',
      message: 'Cuénteme sobre su proyecto o necesidad',
      messagePlaceholder:
        'Ejemplo: Necesitamos un formulario de cotización bilingüe para nuestro negocio en OKC, o una herramienta de registro para nuestra iglesia...',
      submit: 'Enviar Solicitud de Cotización',
      sending: 'Enviando su mensaje...',
      invalid: 'Por favor revise los campos marcados e intente de nuevo.',
      success: '¡Gracias! Su mensaje fue enviado—le responderé en un día hábil.',
      fallback:
        'Esta vista previa estática aún no está conectada al API en vivo. ¡Escríbame por texto al (405) 984-7036 o a domingueztechsolutions@gmail.com!',
      error:
        'Hubo un problema al enviar el formulario. Por favor mande un texto al (405) 984-7036 o escriba a domingueztechsolutions@gmail.com.',
    },
  },
  footer: {
    rights: 'Pedro M. Dominguez · Oklahoma City, OK',
    terms: 'Términos y Condiciones',
    privacy: 'Política de Privacidad',
    refunds: 'Política de Reembolsos',
    accessibility: 'Accesibilidad',
    hostedBy: 'Alojado en',
    cloudflare: 'Cloudflare',
  },
  legalUi: {
    eyebrow: 'Legal',
    backHome: 'Volver al inicio',
    lastUpdatedPrefix: 'Última actualización:',
  },
};
