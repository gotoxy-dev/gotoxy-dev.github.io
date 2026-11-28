/**
 * SITE CONTENT — Spanish (Argentina, voseo as on gotoxy.dev).
 * Same shape as `site.ts`; media paths and links are shared.
 */
import { brand as brandEn, caseMedia, projects as projectsEn, type Project, type SiteContent } from './site'

export const brand: SiteContent['brand'] = {
  ...brandEn,
  tagline: 'Software e IA',
  description:
    'Diseñamos e implementamos software, integraciones y automatizaciones con IA alrededor de cómo trabaja tu empresa. Conectamos lo que ya usás, construimos lo que falta y dejamos la solución funcionando.',
  shortDescription: 'Software a medida, integraciones y automatización con IA. Rosario, Argentina.',
  services: ['Software a medida', 'Integraciones', 'Automatización', 'Agentes de IA'],
  knowsAbout: ['Desarrollo de software a medida', 'Integración de sistemas', 'Automatización de procesos de negocio', 'Agentes de IA', 'WhatsApp Business API', 'Cloudflare Workers', 'E-commerce'],
  copyright: `${new Date().getFullYear()} GOTOXY. ROSARIO, ARGENTINA. TODOS LOS DERECHOS RESERVADOS`,
}

export const nav: SiteContent['nav'] = {
  links: [
    { label: 'Casos', href: '/#projects' },
    { label: 'Cómo trabajamos', href: '/#process' },
    { label: 'Qué hacemos', href: '/#services' },
    { label: 'En números', href: '/#numbers' },
  ],
  cta: { label: 'Hablemos', href: brand.bookingUrl },
}

export const hero: SiteContent['hero'] = {
  lines: [
    { text: 'Conectamos lo que', align: 'left' },
    { text: 'ya usás.', align: 'left', trailing: 'Construimos' },
    { text: 'lo que falta.', align: 'right' },
  ],
  caption: ['Software · Integraciones · Automatización · IA', 'Rosario, Argentina'],
}

const tagsEs: Record<string, string[]> = {
  japon: ['Gastronomía', 'E-commerce', 'Pagos'],
  cam: ['Educación', 'API de WhatsApp', 'Automatización'],
}

const featuresEs: Record<string, NonNullable<Project['feature']>> = {
  cam: {
    title: 'Gestión académica, WhatsApp y pagos en una sola plataforma',
    text: 'Instituto CAM acompaña a estudiantes brasileños que cursan en universidades de Paraguay. Gestionaba miles de alumnos con planillas, mensajes uno por uno y cargas manuales en el campus virtual. Desarrollamos una plataforma web a medida que centraliza toda la operación.',
    cta: 'Ver caso',
  },
}

export const projects: SiteContent['projects'] = projectsEn.map((p) => ({
  ...p,
  tags: tagsEs[p.id] ?? p.tags,
  ...(p.feature ? { feature: featuresEs[p.id] ?? p.feature } : {}),
}))

export const clients: SiteContent['clients'] = {
  title: ['Cómo', 'Trabajamos'],
  seeMoreLabel: 'Agendar una charla',
  seeMoreHref: brand.bookingUrl,
  seeMoreLogo: '/assets/logos/review-platform.svg',
  readLabel: 'Leer',
  closeLabel: 'Cerrar',
  testimonials: [
    {
      id: 'understand',
      author: '01 / Entender',
      role: 'La primera charla',
      company: 'Mapear el proceso real',
      scope: 'Tareas · datos · decisiones /\nexcepciones · controles',
      quote:
        'Trabajamos con quien hace la tarea. Mapeamos datos, decisiones, excepciones y controles.\n\nNo hace falta llegar con una solución definida: mostranos cómo trabajan hoy y dónde aparece la dificultad.',
    },
    {
      id: 'build',
      author: '02 / Construir e integrar',
      role: 'Solo lo que el proceso necesita',
      company: 'Conectar y construir',
      scope: 'Herramientas existentes · APIs /\nsoftware a medida · IA',
      quote:
        'Conectamos las herramientas existentes y desarrollamos únicamente lo que el proceso necesita.\n\nUsamos IA durante el análisis, el desarrollo y las pruebas para avanzar más rápido. La arquitectura, la seguridad y las decisiones críticas siguen a cargo del equipo.',
    },
    {
      id: 'implement',
      author: '03 / Implementar',
      role: 'Funcionando con tu equipo',
      company: 'Instalar y ajustar',
      scope: 'Pruebas con el equipo /\najustes sobre el uso diario · entrega',
      quote:
        'Probamos con el equipo, ajustamos sobre el uso diario y dejamos el sistema instalado y funcionando.\n\nCada proyecto empezó igual: alguien nos mostró cómo trabajaba. A partir de ahí conectamos herramientas, desarrollamos software e implementamos una solución a medida.',
    },
  ],
  logos: [
    { id: 'l1', name: 'Japón in Box', src: '/assets/logos/client-japon-in-box.svg' },
    { id: 'l2', name: 'Instituto CAM', src: '/assets/logos/client-instituto-cam.png', label: 'INSTITUTO', font: 'institutoCam' },
    { id: 'l4', name: 'WhatsApp Business API', src: '/assets/logos/stack-whatsapp.svg', label: 'WhatsApp Business API', labelAfter: true },
    { id: 'l9', name: 'Meta', src: '/assets/logos/stack-meta.svg', label: 'Meta', labelAfter: true },
    { id: 'l5', name: 'Cloudflare Workers', src: '/assets/logos/stack-cloudflare.svg' },
    { id: 'l7', name: 'Moodle', src: '/assets/logos/stack-moodle.svg', label: 'Moodle', labelAfter: true },
    { id: 'l8', name: 'Mercado Pago', src: '/assets/logos/stack-mercado-pago.svg' },
  ],
}

export const awards: SiteContent['awards'] = {
  intro:
    'Ingenieros con experiencia en software, automatización e IA. Conectamos tus sistemas, reducimos trabajo manual y dejamos la solución funcionando con tu equipo. Desarrollo acelerado por IA; la arquitectura, la seguridad y las decisiones críticas siguen en manos de personas.',
  moreLabel: ['Todos los sistemas de arriba', 'están hoy en producción'],
  groups: [
    {
      id: 'cam',
      name: 'Instituto CAM',
      image: '/assets/cases/instituto-cam/page-1.jpg',
      entries: [
        { title: '2.300+ alumnos registrados y cotejados', year: '2025' },
        { title: '11 días desde la firma hasta el primer WhatsApp enviado', year: '2025' },
        { title: '100% automatizado, de punta a punta, disponible 24/7', year: '2025' },
        { title: '3 semanas, 97 pull requests, más de 2.000 pruebas automáticas', year: '2025' },
        { title: '14 pantallas en el panel propio del instituto', year: '2025' },
      ],
    },
    {
      id: 'japon',
      name: 'Japón in Box',
      image: '/assets/cases/japon-in-box/website.webp',
      entries: [
        { title: '3 sucursales en Rosario y Funes en una sola plataforma', year: '2025' },
        { title: '10 semanas desde el inicio hasta producción', year: '2025' },
        { title: '0 comisiones de apps de delivery en su canal propio', year: '2025' },
      ],
    },
  ],
}

export const cta: SiteContent['cta'] = {
  eyebrow: ['Mostranos cómo', 'trabajan hoy'],
  headline: ['La primera charla', 'es para entender el proceso.', 'Después definimos', 'si conviene integrar,', 'automatizar o construir.'],
  button: { label: 'Hablemos', href: brand.bookingUrl },
}

export const insights: SiteContent['insights'] = {
  title: 'Qué hacemos',
  moreLabel: 'Agendar una charla',
  moreHref: brand.bookingUrl,
  items: [
    {
      id: 'integrations',
      title: 'Integraciones: conectamos las herramientas que tu equipo ya usa.',
      category: 'Integraciones',
      icon: 'integrations',
      href: brand.bookingUrl,
    },
    {
      id: 'software',
      title: 'Software a medida construido alrededor de una operación concreta.',
      category: 'Software a medida',
      icon: 'software',
      href: brand.bookingUrl,
    },
    {
      id: 'automation',
      title: 'Automatización que saca el trabajo manual de las tareas diarias.',
      category: 'Automatización',
      icon: 'automation',
      href: brand.bookingUrl,
    },
    {
      id: 'ai',
      title: 'Agentes de IA conectados a tus datos, reglas y permisos, con aprobación humana.',
      category: 'Agentes de IA',
      icon: 'ai',
      href: brand.bookingUrl,
    },
  ],
}

export const footer: SiteContent['footer'] = {
  backToTop: 'Volver arriba',
  socials: [
    { label: 'Instagram', href: brand.instagram },
    { label: 'Agendar una charla', href: brand.bookingUrl },
    { label: 'gotoxy.dev', href: brand.domain },
  ],
  headline: 'Hablemos',
  headlineHref: brand.bookingUrl,
  contact: 'Mostranos cómo trabajan hoy',
  contactHref: brand.bookingUrl,
  copyright: brand.copyright,
}

export const ui: SiteContent['ui'] = {
  homeLabel: 'Inicio',
  primaryNavLabel: 'Principal',
  languageLabel: 'Idioma',
  menuToggleLabel: 'Abrir o cerrar el menú',
  menuOpen: 'Menú',
  menuClose: 'Cerrar',
  closeCase: 'Cerrar caso',
  nextProject: 'Siguiente proyecto',
  replay: 'Ver de nuevo',
  caseStudies: 'Casos',
  caseStudy: 'Caso',
  notFoundTitle: 'Caso no encontrado',
  notFoundText: 'Caso no encontrado.',
  backHome: 'Volver al inicio',
}

export const caseStudies: SiteContent['caseStudies'] = [
  {
    slug: 'japon-in-box',
    projectId: 'japon',
    title: 'Su propio canal de ventas, del menú al pago',
    summary:
      'Plataforma de pedidos online para Japón in Box: catálogo, carrito, pedidos y pagos integrados para tres sucursales en Rosario y Funes, desarrollada de punta a punta en diez semanas.',
    table: [
      { label: 'Cliente', value: 'Japón in Box · Sushi boutique y cocina de autor, nueve años en Rosario · Tres sucursales: Norte, Centro y Funes' },
      { label: 'Participación', value: 'Diseño de producto, desarrollo de punta a punta, pagos, puesta en producción' },
      { label: 'Alcance', value: 'Plataforma de pedidos online: catálogo, carrito, pedidos, pagos, tres sucursales' },
      {
        label: 'Resultados',
        value:
          'El cliente elige sucursal, arma su pedido y paga con tarjeta sin salir de la página; después sigue a su cadete en el mapa. Sin comisiones de apps de delivery. Diez semanas, tres sucursales, funcionando en producción.',
      },
    ],
    link: { label: 'Visitar japoninbox.com', href: 'https://japoninbox.com/' },
    pages: [
      {
        label: 'Objetivo',
        heading: 'Un canal de ventas propio, con la identidad del restaurante en cada paso.',
        paragraphs: [
          'Diseñamos y desarrollamos de punta a punta la plataforma de venta online de Japón in Box: catálogo, carrito de compras, pedidos y pagos integrados para sus tres sucursales en Rosario y Funes.',
          'Desde el celular, el cliente elige una sucursal, arma su pedido y paga online. Resolvimos el recorrido completo de compra, con la identidad del restaurante y el sistema funcionando en producción.',
        ],
      },
      {
        label: 'Resultados',
        heading: 'Pedidos, pagos y envíos en un solo panel',
        paragraphs: [
          'El restaurante gestiona cada pedido desde su propio panel: estado del pago, estado del envío y asignación de cadete, mientras el cliente sigue la entrega en el mapa.',
          'El pago con tarjeta ocurre sin salir de la página y el canal no paga comisiones a apps de delivery. Diez semanas desde el inicio hasta producción, tres sucursales en una sola plataforma.',
        ],
      },
    ],
    journey: {
      label: 'El pedido, paso a paso',
      steps: [
        {
          title: 'Entra al sitio',
          text: 'La página de inicio presenta el restaurante y deja «Realizar un pedido» a un toque.',
          screen: '/assets/cases/japon-in-box/screens-mobile/japon-mob-01.jpg',
          height: 845,
          taps: [[327, 43]],
        },
        {
          title: 'Elige la sucursal',
          text: 'Norte, Centro o Funes. El menú que ve es el de esa sucursal.',
          screen: '/assets/cases/japon-in-box/journey/02-location.jpg',
          app: '/assets/cases/japon-in-box/journey/app/02-location.html',
          height: 900,
          taps: [[195, 622]],
        },
        {
          title: 'Arma el pedido',
          text: 'Recorre el menú por categoría y suma boxes al carrito.',
          screen: '/assets/cases/japon-in-box/journey/03-menu.jpg',
          app: '/assets/cases/japon-in-box/journey/app/03-menu.html',
          height: 2400,
          taps: [[182, 1134], [195, 2375]],
        },
        {
          title: 'Retiro o envío',
          text: 'No necesita crear una cuenta. Si es envío, la dirección se valida contra la zona de cobertura de la sucursal.',
          screen: '/assets/cases/japon-in-box/journey/04-delivery.jpg',
          app: '/assets/cases/japon-in-box/journey/app/04-delivery.html',
          height: 1900,
          taps: [[195, 1733]],
        },
        {
          title: 'Suma extras',
          text: 'Antes de finalizar, le sugiere los extras disponibles en esa sucursal.',
          screen: '/assets/cases/japon-in-box/journey/05-extras.jpg',
          app: '/assets/cases/japon-in-box/journey/app/05-extras.html',
          height: 1300,
          taps: [[302, 412], [247, 1076]],
        },
        {
          title: 'Paga',
          text: 'Efectivo, transferencia o tarjeta. Los datos de la tarjeta van directo a Payway, sin salir de la página.',
          screen: '/assets/cases/japon-in-box/journey/06-payment.jpg',
          app: '/assets/cases/japon-in-box/journey/app/06-payment.html',
          height: 2290,
          taps: [[195, 2123]],
        },
        {
          title: 'Pedido recibido',
          text: 'Ve la confirmación con el detalle, y el pedido entra al panel del restaurante.',
          screen: '/assets/cases/japon-in-box/journey/07-confirmation.jpg',
          app: '/assets/cases/japon-in-box/journey/app/07-confirmation.html',
          height: 1140,
          taps: [[190, 941]],
        },
        {
          title: 'Sigue al cadete',
          text: 'Sigue la entrega en el mapa hasta que llega a la puerta.',
          screen: '/assets/cases/japon-in-box/journey/08-tracking.jpg',
          app: '/assets/cases/japon-in-box/journey/app/08-tracking.html',
          height: 955,
          taps: [],
        },
        {
          title: 'El cadete llega',
          text: 'La app le avisa que el cadete está en su domicilio, con el monto a tener listo.',
          screen: '/assets/cases/japon-in-box/journey/09-arrival.jpg',
          app: '/assets/cases/japon-in-box/journey/app/09-arrival.html',
          height: 930,
          taps: [],
        },
        {
          title: 'Pedido entregado',
          text: 'Una notificación confirma la entrega y cierra el pedido con una calificación.',
          screen: '/assets/cases/japon-in-box/journey/10-delivered.jpg',
          app: '/assets/cases/japon-in-box/journey/app/10-delivered.html',
          height: 790,
          taps: [],
        },
      ],
    },
    media: caseMedia('japon-in-box', {
      background: '/assets/cases/japon-in-box/website.webp',
      device: undefined,
      closing: '/assets/cases/japon-in-box/locations.webp',
      screenshot: true,
      // opens on the Japón Centro card
      closingZoom: { scale: 2.8, origin: '49% 60%' },
    }),
    next: 'instituto-cam',
  },
  {
    slug: 'instituto-cam',
    projectId: 'cam',
    title: 'De la firma al primer WhatsApp en once días',
    summary:
      'Registro y mensajería para Instituto CAM: inscripción presencial validada contra la universidad, mail reemplazado por WhatsApp con la API oficial de Meta y un panel propio que el instituto maneja solo.',
    table: [
      { label: 'Cliente', value: 'Instituto CAM · Educación · 15+ años, 100+ programas, sedes en Rosario y Ciudad del Este · 3.000+ alumnos' },
      { label: 'Participación', value: 'Mapeo del proceso, software a medida, WhatsApp Business API, integración con Moodle' },
      { label: 'Alcance', value: 'Registro, validación de documentos, mensajería, campañas, auditoría, panel de control' },
      {
        label: 'Resultados',
        value:
          '2.300+ alumnos registrados y cotejados, 100% automatizado, disponible 24/7. Once días desde la firma hasta el primer WhatsApp enviado; tres semanas, 97 pull requests y más de 2.000 pruebas automáticas para el panel completo.',
      },
    ],
    link: { label: 'Visitar caminstituto.com', href: 'https://www.caminstituto.com/' },
    pages: [
      {
        label: 'Objetivo',
        heading: 'Una plataforma que centraliza toda la operación',
        paragraphs: [
          'Instituto CAM necesitaba registrar y avisar a más de 3.000 alumnos antes de empezar clases. Por mail, nunca llegaban a tiempo.',
          'Armamos todo el proceso de punta a punta: registro presencial con validación de documentos y cotejo automático contra la lista de la universidad, y el mail reemplazado por completo por WhatsApp, con usuario, contraseña y enlace de Zoom enviados por la API oficial de Meta.',
        ],
      },
      {
        label: 'Resultados',
        heading: 'Construido para bancar el volumen real, no una demo',
        paragraphs: [
          'Infraestructura en Cloudflare Workers y D1, sin servidores que mantener y sin un número personal que se banee. Cotejo automático contra la lista de la universidad, con revisión manual solo para las diferencias.',
          'Después lo ampliamos hasta el panel propio del instituto: alta automática en Moodle, campañas, reenvíos, pagos en tres monedas con varias cajeras, roles e historial de cambios. El instituto controla todo sin depender de nosotros.',
        ],
      },
    ],
    media: caseMedia('instituto-cam'),
    showcase: {
      id: 'cam',
      boardLabel: 'Panel de Instituto CAM: alumnos, campaña de WhatsApp, informe de envíos, pagos, y el formulario de inscripción y los mensajes de WhatsApp del alumno',
      story: {
        label: 'La historia, paso a paso',
        scenes: [
          {
            label: 'El problema',
            title: 'Miles de alumnos, planillas y mensajes uno por uno',
            text: 'Datos cargados a mano, duplicados y celulares sin formato. Cada acceso al campus y cada horario salía de a un mensaje.',
          },
          {
            label: 'La solución',
            title: 'Una plataforma que centraliza toda la operación',
            text: 'Inscripción online, cotejo con la universidad, alta automática en Moodle, campañas de WhatsApp y pagos, en un solo panel.',
          },
          {
            label: 'Resultados',
            title: 'De tareas manuales a una operación diaria',
            text: 'El equipo trabaja desde un solo panel. En el primer día de campaña salieron cerca de 2.000 mensajes.',
          },
        ],
        steps: [
          'Los alumnos se registran solos, desde el módulo de inscripción',
          'Los operadores de CAM auditan los registros y cotejan a cada alumno, comisión por comisión',
          'Con los alumnos cotejados, eligen las plantillas de WhatsApp, cargan los enlaces de Moodle y Zoom y envían la campaña a cada comisión',
          'También gestionan los pagos, en guaraníes, dólares y reales',
          'En los informes ven las estadísticas, los errores de las campañas y cada tipo de problema',
        ],
        words: ['Registro', 'Cotejo', 'Campañas', 'Pagos', 'Informes'],
        problemBeats: [
          'Planillas cargadas a mano: duplicados y celulares sin formato',
          'Cada acceso y cada horario de clase, un WhatsApp a la vez',
          'Altas en Moodle a mano, de a un alumno',
          'Cobros anotados en planillas de Excel, en guaraníes, dólares y reales',
          'Copias de la lista y nadie sabe quién cambió qué',
        ],
        stats: [
          { value: '3.000+', label: 'alumnos en un solo panel' },
          { value: '≈2.000', label: 'mensajes el primer día de campaña' },
          { value: '3', label: 'monedas, varias cajeras' },
        ],
        replay: 'Ver de nuevo',
        pause: 'Pausar',
        play: 'Reproducir',
      },
      outcomes: {
        before: 'Antes',
        after: 'Ahora',
        items: [
          {
            icon: 'signup',
            title: 'Inscripción',
            before: 'Planillas cargadas a mano, con duplicados y datos faltantes',
            after: 'Formulario online en portugués y español, con el celular validado según el país',
          },
          {
            icon: 'campus',
            title: 'Campus virtual',
            before: 'Altas y comisiones cargadas una por una en Moodle',
            after: 'Alta automática por comisión y control de diferencias entre el campus y el sistema',
          },
          {
            icon: 'messages',
            title: 'Comunicación',
            before: 'Accesos y horarios enviados de a un mensaje',
            after: 'Campañas a más de 3.000 alumnos con seguimiento de entrega, reenvíos y respuestas automáticas',
          },
          {
            icon: 'payments',
            title: 'Cobros',
            before: 'Recibos en papel y cuentas separadas por moneda',
            after: 'Guaraníes, dólares y reales, varias cajeras y el comprobante al alumno por WhatsApp',
          },
          {
            icon: 'control',
            title: 'Control',
            before: 'Sin registro de quién cambió qué',
            after: 'Usuarios, roles e historial de cambios; informes en PDF y Excel',
          },
        ],
      },
    },
    next: 'japon-in-box',
  },
]

export const siteEs: SiteContent = { brand, nav, hero, projects, clients, awards, cta, insights, footer, ui, caseStudies }
export default siteEs
