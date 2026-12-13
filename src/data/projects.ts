import type { Locale } from '@i18n/index';

export interface ProjectItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: Record<Locale, string>;
  cardImage: string;
  heroScroll480: string;
  heroScroll720: string;
  heroHeader480?: string;
  summary: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  problem: Record<Locale, string>;
  outcome: Record<Locale, string>;
  spotlightNote: Record<Locale, string>;
}

export const projects: ProjectItem[] = [
  {
    id: 'jctl',
    name: "Jimmy's Carpentry & Trim LLC",
    domain: 'jimmyscarpentry.com',
    url: 'https://jimmyscarpentry.com',
    category: {
      en: 'OKC Trades & Contracting',
      es: 'Oficios y Construcción · OKC',
    },
    cardImage: '/img/work/jctl.webp',
    heroScroll480: '/img/hero/jctl-scroll-480.webp',
    heroScroll720: '/img/hero/jctl-scroll-720.webp',
    summary: {
      en: 'Finish carpentry, custom staircases, and custom cabinets across the Oklahoma City metro—paired with a bilingual estimate form and owner dashboard.',
      es: 'Carpintería de acabado, escaleras y gabinetes a la medida en el área metro de Oklahoma City—con formulario bilingüe de cotizaciones y panel para el dueño.',
    },
    deliverables: {
      en: ['Bilingual Web App (EN/ES)', 'Estimate Request Workflow', 'Owner Lead Dashboard'],
      es: ['App Web Bilingüe (EN/ES)', 'Flujo de Cotizaciones', 'Panel de Prospectos'],
    },
    problem: {
      en: 'Homeowners needed an easy way to inspect craftsmanship and request estimates in English or Spanish without playing phone tag while the crew was on job sites.',
      es: 'Los clientes necesitaban ver el trabajo y pedir cotizaciones en inglés o español sin depender de llamadas perdidas mientras la cuadrilla estaba en obra.',
    },
    outcome: {
      en: 'Customers submit detailed project requests in under a minute from any phone, and every lead lands neatly in one organized dashboard.',
      es: 'Los clientes envían solicitudes detalladas en menos de un minuto desde cualquier celular, y cada prospecto llega ordenado a un solo panel.',
    },
    spotlightNote: {
      en: 'Shows how a local trades business can combine a fast bilingual storefront with practical back-office lead tracking.',
      es: 'Muestra cómo un negocio local de oficios puede combinar un sitio bilingüe rápido con seguimiento organizado de cotizaciones.',
    },
  },
  {
    id: 'msmokc',
    name: 'Mercy Seat Ministries',
    domain: 'msmokc.org',
    url: 'https://msmokc.org',
    category: {
      en: 'Church & Nonprofit · Newcastle, OK',
      es: 'Iglesia / Nonprofit · Newcastle, OK',
    },
    cardImage: '/img/work/msmokc.webp',
    heroScroll480: '/img/hero/msmokc-scroll-480.webp',
    heroScroll720: '/img/hero/msmokc-scroll-720.webp',
    heroHeader480: '/img/hero/msmokc-header-480.webp',
    summary: {
      en: 'Welcoming church web app in Newcastle, Oklahoma featuring service times, ministries, devotionals, and an interactive community prayer wall.',
      es: 'Aplicación web para iglesia en Newcastle, Oklahoma con horarios de servicio, ministerios, devocionales y un muro interactivo de oración.',
    },
    deliverables: {
      en: ['Mobile-First Church Site', 'Prayer Wall & Devotionals', 'Service & Ministry Directory'],
      es: ['Sitio Móvil para Iglesia', 'Muro de Oración y Devocionales', 'Directorio de Ministerios'],
    },
    problem: {
      en: 'First-time visitors and congregation members needed instant mobile access to service times, ministries, and prayer requests without slow, cluttered church templates.',
      es: 'Los visitantes nuevos y miembros necesitaban acceso inmediato desde su celular a horarios, ministerios y peticiones de oración sin plantillas lentas o confusas.',
    },
    outcome: {
      en: 'A warm, lightweight church home online that loads fast on any phone and encourages mid-week engagement through devotionals and prayer.',
      es: 'Un hogar digital cálido y ligero que carga al instante en cualquier celular y fomenta la conexión comunitaria durante toda la semana.',
    },
    spotlightNote: {
      en: 'Built with nonprofit budgets and volunteer ease-of-use in mind—fast, clear, and easy for families to navigate.',
      es: 'Diseñado pensando en el presupuesto de iglesias y organizaciones sin fines de lucro—rápido, claro y fácil de navegar para las familias.',
    },
  },
  {
    id: 'heavenly-roofing',
    name: 'Heavenly Roofing LLC',
    domain: 'heavenlyroofingllc.com',
    url: 'https://heavenlyroofingllc.com',
    category: {
      en: 'B2B Contractor Services · OKC',
      es: 'Servicios B2B para Contratistas · OKC',
    },
    cardImage: '/img/work/heavenly-roofing.webp',
    heroScroll480: '/img/hero/heavenly-roofing-scroll-480.webp',
    heroScroll720: '/img/hero/heavenly-roofing-scroll-720.webp',
    summary: {
      en: 'Focused Oklahoma City business site for Xactimate estimating and insurance supplement support built specifically for roofing contractors.',
      es: 'Sitio de negocios en Oklahoma City enfocado en estimaciones Xactimate y soporte de suplementos de seguros para contratistas de techos.',
    },
    deliverables: {
      en: ['B2B Service Positioning', 'Fast Mobile Inquiry Flow', 'Local OKC SEO Structure'],
      es: ['Posicionamiento B2B', 'Contacto Rápido en Móvil', 'Estructura SEO Local OKC'],
    },
    problem: {
      en: 'Busy roofing contractors checking referrals from their trucks needed to understand Xactimate estimating & supplement services immediately and reach out with zero friction.',
      es: 'Los contratistas de techos que revisan referencias desde su camioneta necesitaban entender los servicios de Xactimate al instante y contactar sin trabas.',
    },
    outcome: {
      en: 'Clear, credible B2B presentation that explains specialized supplement workflows concisely and turns contractor visits into direct inquiries.',
      es: 'Una presentación B2B clara y confiable que explica el servicio especializado con precisión y convierte visitas en solicitudes directas.',
    },
    spotlightNote: {
      en: 'Demonstrates specialized B2B clarity for Oklahoma’s roofing and storm-restoration industry.',
      es: 'Demuestra claridad B2B especializada para la industria de techos y restauración en Oklahoma.',
    },
  },
];
