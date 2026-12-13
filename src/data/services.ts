import type { Locale } from '@i18n/index';

export interface AudienceTrack {
  id: 'business' | 'nonprofit';
  headline: Record<Locale, string>;
  intro: Record<Locale, string>;
  bullets: Record<Locale, { title: string; detail: string }[]>;
  examples: Record<Locale, string[]>;
}

export const audienceTracks: AudienceTrack[] = [
  {
    id: 'business',
    headline: {
      en: 'Stop losing leads to slow websites, scattered texts, and $50/seat SaaS bloat.',
      es: 'Deje de perder clientes por sitios lentos, mensajes perdidos y suscripciones caras.',
    },
    intro: {
      en: 'Ideal for OKC trades, contractors, local shops, restaurants, clinics, and service crews who want software that works on the job site and in the office.',
      es: 'Ideal para contratistas, oficios, comercios, restaurantes y cuadrillas en OKC que quieren software práctico tanto en campo como en oficina.',
    },
    bullets: {
      en: [
        {
          title: 'Bilingual quote & booking portals',
          detail: 'Let English- and Spanish-speaking customers request estimates or schedule work in 60 seconds.',
        },
        {
          title: 'Your own private dashboard & database',
          detail: 'Track every lead, job, and note in a Cloudflare D1 database you own—no monthly per-user software taxes.',
        },
        {
          title: 'Android apps for trucks & field crews',
          detail: 'Job checklists, photo uploads, and instant status updates on affordable Android phones and tablets.',
        },
        {
          title: 'Connect the tools you already pay for',
          detail: 'Custom APIs linking forms, Stripe payments, SMS notifications, calendars, or billing automatically.',
        },
      ],
      es: [
        {
          title: 'Portales bilingües de cotización y citas',
          detail: 'Permita que clientes en inglés y español soliciten presupuestos o agenden en 60 segundos.',
        },
        {
          title: 'Su propio panel y base de datos',
          detail: 'Organice prospectos, trabajos y notas en una base Cloudflare D1 propia—sin rentas por cada usuario.',
        },
        {
          title: 'Apps Android para cuadrillas en campo',
          detail: 'Listas de verificación, fotos de obra y actualizaciones al instante en teléfonos o tabletas Android accesibles.',
        },
        {
          title: 'Conecte las herramientas que ya usa',
          detail: 'APIs a la medida que enlazan formularios, pagos en Stripe, alertas SMS, calendarios o facturación.',
        },
      ],
    },
    examples: {
      en: ['Carpentry & Roofing', 'HVAC & Plumbing', 'Local Retail & Food', 'Property & Logistics'],
      es: ['Carpintería y Techos', 'Clima y Plomería', 'Comercio y Comida', 'Propiedades y Reparto'],
    },
  },
  {
    id: 'nonprofit',
    headline: {
      en: 'Spend your budget on your mission—not expensive agency websites and clunky portals.',
      es: 'Invierta su presupuesto en su misión—no en sitios caros ni sistemas complicados.',
    },
    intro: {
      en: 'Tailored for Oklahoma churches, ministries, food pantries, and community 501(c)(3)s that need warm bilingual communication and simple volunteer tools.',
      es: 'Pensado para iglesias, ministerios, despensas y organizaciones 501(c)(3) en Oklahoma que necesitan comunicación bilingüe cálida y herramientas fáciles para voluntarios.',
    },
    bullets: {
      en: [
        {
          title: 'Welcoming bilingual sites for every family',
          detail: 'Service times, programs, devotionals, resources, and event calendars in English and Spanish.',
        },
        {
          title: 'Prayer walls, RSVPs & volunteer rosters',
          detail: 'Real-time shift signups and community request boards backed by Cloudflare D1 & Durable Objects.',
        },
        {
          title: 'Affordable Android check-in tablets',
          detail: 'Run kids ministry, event door check-in, or pantry intake on budget-friendly Android tablets.',
        },
        {
          title: 'Clean donation & communication integrations',
          detail: 'Connect giving links, Stripe donations, automated email/text reminders, and easy staff updates.',
        },
      ],
      es: [
        {
          title: 'Sitios bilingües cálidos para cada familia',
          detail: 'Horarios, programas, devocionales, recursos y calendario de eventos en inglés y español.',
        },
        {
          title: 'Muros de oración, registros y voluntarios',
          detail: 'Inscripciones de turnos en tiempo real y peticiones comunitarias respaldadas en Cloudflare D1 y Durable Objects.',
        },
        {
          title: 'Tabletas Android accesibles para registro',
          detail: 'Controle registro de niños, entradas a eventos o entrega de despensas en tabletas Android económicas.',
        },
        {
          title: 'Integraciones limpias de donaciones y avisos',
          detail: 'Conecte enlaces de ofrendas/donaciones, Stripe, recordatorios automáticos y cambios sencillos para su equipo.',
        },
      ],
    },
    examples: {
      en: ['Churches & Ministries', 'Food Pantries', 'Youth & Education', 'Community 501(c)(3)s'],
      es: ['Iglesias y Ministerios', 'Despensas Comunitarias', 'Juventud y Educación', 'Organizaciones 501(c)(3)'],
    },
  },
];

export interface ServiceTier {
  id: string;
  projectTypeValue: string;
  badge: Record<Locale, string>;
  title: Record<Locale, string>;
  priceRange: Record<Locale, string>;
  priceNote: Record<Locale, string>;
  summary: Record<Locale, string>;
  features: Record<Locale, string[]>;
  featured?: boolean;
}

export const serviceTiers: ServiceTier[] = [
  {
    id: 'websites',
    projectTypeValue: 'website',
    badge: { en: 'Fast Launch', es: 'Lanzamiento Rápido' },
    title: { en: 'Bilingual Websites', es: 'Sitios Web Bilingües' },
    priceRange: { en: '$175 – $300', es: '$175 – $300' },
    priceNote: { en: 'Typical starting range', es: 'Rango inicial típico' },
    summary: {
      en: 'Clean, mobile-first English & Spanish websites hosted on Cloudflare so local customers and families find you fast.',
      es: 'Sitios móviles rápidos en inglés y español alojados en Cloudflare para que clientes y familias lo encuentren de inmediato.',
    },
    features: {
      en: [
        'English & Spanish pages built for local OKC SEO',
        'Contact / quote forms + tap-to-call & text buttons',
        'Service pages, galleries, prayer walls, or event info',
        'Fast HTTPS hosting on Cloudflare with custom domain',
      ],
      es: [
        'Páginas en inglés y español listas para SEO local en OKC',
        'Formularios de contacto/cotización + botones de llamada y texto',
        'Servicios, galerías, muro de oración o información de eventos',
        'Alojamiento HTTPS veloz en Cloudflare con su propio dominio',
      ],
    },
  },
  {
    id: 'apis',
    projectTypeValue: 'api-webapp',
    badge: { en: 'Most Versatile', es: 'Más Versátil' },
    title: { en: 'Custom APIs & Web Apps', es: 'APIs y Apps Web a Medida' },
    priceRange: { en: 'Starting at $300', es: 'Desde $300' },
    priceNote: { en: 'Scoped by workflow & integrations', es: 'Cotizado según flujo e integraciones' },
    summary: {
      en: 'Real business and nonprofit software—dashboards, databases, automations, and live tools powered by Cloudflare Workers, D1, and Durable Objects.',
      es: 'Software real para su operación—paneles de control, bases de datos, automatizaciones y herramientas en vivo sobre Cloudflare Workers, D1 y Durable Objects.',
    },
    features: {
      en: [
        'Private D1 database for quotes, leads, members, or RSVPs',
        'Real-time dispatch, booking, or check-in via Durable Objects',
        'Custom APIs connecting Stripe, SMS/email alerts, or CRMs',
        'Clean owner or staff dashboard accessible from any device',
      ],
      es: [
        'Base de datos privada D1 para cotizaciones, clientes o registros',
        'Despacho, citas o asistencia en tiempo real con Durable Objects',
        'APIs a la medida conectando Stripe, alertas SMS/correo o CRMs',
        'Panel de administración limpio accesible desde cualquier dispositivo',
      ],
    },
    featured: true,
  },
  {
    id: 'android',
    projectTypeValue: 'android',
    badge: { en: 'Field & Check-In', es: 'Campo y Registro' },
    title: { en: 'Connected Android Apps', es: 'Apps Android Conectadas' },
    priceRange: { en: 'Starting at $300', es: 'Desde $300' },
    priceNote: { en: 'Built for phones & budget tablets', es: 'Para teléfonos y tabletas accesibles' },
    summary: {
      en: 'Purpose-built Android tools for field crews, estimators, delivery drivers, or nonprofit door check-in desks—synced directly to your Cloudflare API.',
      es: 'Apps Android diseñadas para cuadrillas, estimadores, repartidores o mesas de registro—sincronizadas en vivo con su API en Cloudflare.',
    },
    features: {
      en: [
        'Works great on affordable rugged Android phones & tablets',
        'Job checklists, photo capture, and instant status updates',
        'Live sync to your web dashboard via Cloudflare APIs',
        'Bilingual interface for mixed-language crews & volunteers',
      ],
      es: [
        'Funciona excelente en teléfonos y tabletas Android económicos',
        'Listas de trabajo, captura de fotos y cambios de estado al instante',
        'Sincronización en vivo con su panel web vía APIs en Cloudflare',
        'Interfaz bilingüe para cuadrillas y voluntarios',
      ],
    },
  },
];
