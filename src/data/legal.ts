import type { Locale } from '@i18n/index';

export type LegalSlug = 'terms' | 'privacy' | 'refunds' | 'accessibility';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDoc {
  slug: LegalSlug;
  title: string;
  description: string;
  updated: string;
  courtesyNote?: string;
  intro: string;
  sections: LegalSection[];
}

const CONTACT_EMAIL = 'domingueztechsolutions@gmail.com';
const CONTACT_PHONE = '(405) 984-7036';

export const legalDocs: Record<Locale, Record<LegalSlug, LegalDoc>> = {
  en: {
    terms: {
      slug: 'terms',
      title: 'Terms & Conditions',
      description: 'Terms of use for pedromdominguez.dev and client project agreements.',
      updated: 'December 12, 2026',
      intro:
        'These terms apply to your use of pedromdominguez.dev and to the quotes and services I provide. By using this site or hiring me, you agree to them. “I”, “me” and “my” mean Pedro M. Dominguez, a software developer based in Oklahoma City, Oklahoma, USA.',
      sections: [
        {
          heading: 'Using this site',
          paragraphs: ['You may browse this site and contact me for any lawful purpose. Please do not:'],
          bullets: [
            'send spam, automated messages, or false information through the contact form;',
            'try to access any private API, database, or non-public area of the site;',
            'interfere with the site, overload it, or probe it for vulnerabilities without written permission;',
            'copy the site’s design, text, or code and present it as your own.',
          ],
        },
        {
          heading: 'Information and starting prices on this site',
          paragraphs: [
            'Descriptions of services, starting price ranges, timelines, and technology on this site are general information, not a binding offer. The exact price, schedule, and scope of your project are set only in a written quote.',
          ],
        },
        {
          heading: 'Quotes and project agreements',
          bullets: [
            'The first consultation is free and does not commit you to anything.',
            'A quote becomes a project agreement when we both accept it in writing (an email or text is enough). It sets out the deliverables, price, timeline, and payment milestones.',
            'If your written project agreement differs from these general terms, the written agreement controls for that project.',
            'Work outside the agreed scope is quoted clearly before I begin it.',
          ],
        },
        {
          heading: 'Your responsibilities as a client',
          bullets: [
            'Provide content (text, photos, logos, and business or organization details) and feedback within a reasonable time. Delays on your side may adjust the schedule.',
            'Make sure you have the right to use all materials you supply and that your business or nonprofit details are accurate.',
            'Keep your own third-party accounts (such as domain registrar, email, payment processor, or Cloudflare account) in good standing.',
          ],
        },
        {
          heading: 'Ownership',
          bullets: [
            'The content, design, and code of pedromdominguez.dev belong to me.',
            'Once a project is paid in full, you own the custom content, data, and design created for your organization, and receive a permanent license to use, modify, and host the project code written for you. I retain ownership of general tools, templates, and techniques used across projects.',
            'Unless you ask me not to, I may showcase the finished project, organization name, and screenshots in my portfolio.',
          ],
        },
        {
          heading: 'Third-party services',
          paragraphs: [
            'Projects may rely on third-party infrastructure and tools such as Cloudflare (Workers, Static Assets, D1, Durable Objects), domain registrars, Google Fonts, Google Play / Android distribution, and payment processors. Those services have their own terms and pricing, and I am not responsible for their outages or policy changes.',
          ],
        },
        {
          heading: 'Payments, refunds & governing law',
          paragraphs: [
            'Payment amounts and milestones are stated in your project agreement, and refunds follow the Refund Policy on this site. These terms are governed by the laws of the State of Oklahoma, USA.',
          ],
        },
        {
          heading: 'Disclaimer & limitation of liability',
          paragraphs: [
            'To the fullest extent permitted by law, this site is provided “as is” without warranties of any kind, and I am not liable for indirect, incidental, or consequential damages such as lost profits or lost data. Any specific warranty for client work is defined in your written project agreement.',
          ],
        },
        {
          heading: 'Contact',
          bullets: [
            `Email: ${CONTACT_EMAIL}`,
            `Text: ${CONTACT_PHONE} (I reply within one business day)`,
          ],
        },
      ],
    },
    privacy: {
      slug: 'privacy',
      title: 'Privacy Policy',
      description: 'How pedromdominguez.dev collects and uses contact information.',
      updated: 'December 12, 2026',
      intro:
        'This policy explains what information pedromdominguez.dev collects, how I use it, and the choices you have. “I”, “me” and “my” mean Pedro M. Dominguez, based in Oklahoma City, Oklahoma, USA.',
      sections: [
        {
          heading: 'Information you give me',
          bullets: [
            'When you submit the contact form, you share your name, email address, project type, and message, plus optional phone number and business or organization name. The form also records the language version you used.',
            'When you email or text me directly, I receive your contact information and whatever you write.',
          ],
          paragraphs: [
            'Please do not send passwords, payment card numbers, or other sensitive personal records through the form, email, or text.',
          ],
        },
        {
          heading: 'Information collected automatically',
          bullets: [
            'Hosting & security. This site is hosted on Cloudflare. Like most web hosts, Cloudflare processes standard request metadata (such as IP address, browser type, and requested path) to serve pages quickly and protect against abuse and DDoS attacks.',
            'Spam protection. When the contact API is active, request rate limits or one-way hashes may be used briefly to block automated spam without storing raw visitor IP addresses alongside your message.',
            'No ad tracking. I do not sell your personal information or run third-party advertising trackers on this site.',
          ],
        },
        {
          heading: 'How I use your information',
          bullets: [
            'To answer your inquiry, prepare your free quote, and communicate about your project.',
            'To deliver and support agreed websites, APIs, or Android apps.',
            'To keep basic business records as required for accounting and legal compliance.',
          ],
        },
        {
          heading: 'Your choices & deletion requests',
          paragraphs: [
            'You can ask to review, correct, or delete the contact messages you have sent me at any time by emailing or texting the contact details below.',
          ],
        },
        {
          heading: 'Contact',
          bullets: [
            `Email: ${CONTACT_EMAIL}`,
            `Text: ${CONTACT_PHONE} (I reply within one business day)`,
          ],
        },
      ],
    },
    refunds: {
      slug: 'refunds',
      title: 'Refund Policy',
      description: 'Clear, fair refund terms for quotes and custom development projects.',
      updated: 'December 12, 2026',
      intro:
        'I want every local business and nonprofit client to feel their project was well worth it. This policy explains when refunds apply. If your written project agreement states specific refund terms, those written terms apply.',
      sections: [
        {
          heading: 'Free consultation & quote',
          paragraphs: [
            'Your first consultation and written quote are completely free, so there is never anything to refund.',
          ],
        },
        {
          heading: 'Canceling before work begins',
          paragraphs: [
            'If you cancel before I begin work on your project, I refund 100% of any deposit paid.',
          ],
        },
        {
          heading: 'Canceling after work begins',
          paragraphs: [
            'You may cancel at any time by notifying me in writing (email or text). I will stop work, deliver everything completed so far, and refund any amount you have paid above the value of completed work based on your quote. If completed work exceeds what has been paid, the remaining balance is due.',
          ],
        },
        {
          heading: 'Completed projects & third-party fees',
          paragraphs: [
            'Once a project is completed, approved, and delivered, fees for that completed work are non-refundable, though I am always happy to fix bugs covered by your agreement quickly. Third-party charges paid directly to domain registrars, app stores, or hosting providers follow those providers’ policies.',
          ],
        },
        {
          heading: 'Contact',
          bullets: [
            `Email: ${CONTACT_EMAIL}`,
            `Text: ${CONTACT_PHONE} (I reply within one business day)`,
          ],
        },
      ],
    },
    accessibility: {
      slug: 'accessibility',
      title: 'Accessibility Statement',
      description: 'Accessibility commitments and WCAG 2.2 AA goals for pedromdominguez.dev.',
      updated: 'December 12, 2026',
      intro:
        'I want everyone to be able to use pedromdominguez.dev—including people using screen readers, keyboard navigation, zoom, or other assistive technologies. I aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.',
      sections: [
        {
          heading: 'What I have built in',
          bullets: [
            'Clear semantic structure: Landmarks, heading hierarchy, and lists let screen readers navigate each page efficiently.',
            'Full keyboard access: Links, tabs, modals, drawers, and form fields work with a keyboard, focus outlines remain visible, and a “Skip to main content” link jumps past navigation.',
            'High-contrast editorial design: Warm light surfaces paired with deep slate text for comfortable reading across phones and desktops.',
            'Reduced motion: Animations and transitions automatically tone down when your device requests reduced motion.',
            'Accessible forms & live status: Every input has a visible label, validation marks invalid fields, and status messages announce cleanly.',
            'True bilingual HTML: English (/) and Spanish (/es/) pages each declare the proper page language so screen readers pronounce content accurately.',
          ],
        },
        {
          heading: 'Known limitations',
          bullets: [
            'External client websites linked in the Work section belong to their respective owners and may change independently over time.',
          ],
        },
        {
          heading: 'How this was checked',
          paragraphs: [
            'This statement reflects my own code, keyboard, and contrast review in December 2026. The site has not been audited by an outside firm.',
          ],
        },
        {
          heading: 'Feedback and help',
          paragraphs: [
            'If anything on this site is hard to use or you need information in another format, email or text me. I reply within one business day and will gladly provide the information directly while fixing the issue.',
          ],
          bullets: [
            `Email: ${CONTACT_EMAIL}`,
            `Text: ${CONTACT_PHONE} (I reply within one business day)`,
          ],
        },
      ],
    },
  },
  es: {
    terms: {
      slug: 'terms',
      title: 'Términos y Condiciones',
      description: 'Términos de uso de pedromdominguez.dev y acuerdos de proyectos.',
      updated: '12 de diciembre de 2026',
      courtesyNote: 'Traducción de cortesía: si existe alguna diferencia, prevalece la versión en inglés.',
      intro:
        'Estos términos aplican al uso de pedromdominguez.dev y a las cotizaciones y servicios que ofrezco. Al usar este sitio o contratarme, usted los acepta. “Yo” y “mi” se refieren a Pedro M. Dominguez, desarrollador de software en Oklahoma City, Oklahoma, EE. UU.',
      sections: [
        {
          heading: 'Uso de este sitio',
          paragraphs: ['Puede navegar por este sitio y contactarme para cualquier fin lícito. Por favor no:'],
          bullets: [
            'envíe spam, mensajes automatizados o información falsa en el formulario;',
            'intente acceder a APIs privadas, bases de datos o áreas no públicas del sitio;',
            'interfiera con el sitio, lo sobrecargue o busque vulnerabilidades sin permiso escrito;',
            'copie el diseño, texto o código del sitio presentándolo como propio.',
          ],
        },
        {
          heading: 'Información y rangos iniciales en este sitio',
          paragraphs: [
            'Las descripciones de servicios, rangos iniciales de precio, tiempos y tecnología son información general y no una oferta vinculante. El precio exacto, calendario y alcance se establecen únicamente en una cotización por escrito.',
          ],
        },
        {
          heading: 'Cotizaciones y acuerdos de proyecto',
          bullets: [
            'La primera consulta es gratuita y no lo compromete a nada.',
            'Una cotización se convierte en acuerdo cuando ambos la aceptamos por escrito (correo electrónico o mensaje de texto es suficiente).',
            'Si su acuerdo por escrito indica algo distinto a estos términos generales, prevalece su acuerdo por escrito.',
            'Todo trabajo fuera del alcance acordado se cotiza con claridad antes de realizarlo.',
          ],
        },
        {
          heading: 'Sus responsabilidades como cliente',
          bullets: [
            'Entregar textos, fotos, logotipos, datos del negocio u organización y comentarios en un tiempo razonable.',
            'Asegurarse de contar con derechos para usar el material proporcionado y de que la información sea precisa.',
            'Mantener al corriente sus cuentas externas (dominio, correo, procesador de pagos o cuenta de Cloudflare).',
          ],
        },
        {
          heading: 'Propiedad',
          bullets: [
            'El contenido, diseño y código de pedromdominguez.dev me pertenecen.',
            'Una vez liquidado el proyecto en su totalidad, usted es dueño del contenido, datos y diseño hechos para su organización, y recibe licencia permanente para usar, modificar y alojar el código escrito para su proyecto. Conservo la propiedad de herramientas generales y técnicas reutilizadas entre proyectos.',
            'Salvo que me pida lo contrario, puedo mostrar el proyecto terminado, el nombre de su organización y capturas en mi portafolio.',
          ],
        },
        {
          heading: 'Servicios de terceros',
          paragraphs: [
            'Los proyectos pueden depender de terceros como Cloudflare (Workers, Static Assets, D1, Durable Objects), registradores de dominio, Google Fonts, Google Play / Android y procesadores de pago. Cada servicio tiene sus propios términos y tarifas.',
          ],
        },
        {
          heading: 'Pagos, reembolsos y ley aplicable',
          paragraphs: [
            'Los montos y fechas de pago se indican en su acuerdo de proyecto, y los reembolsos siguen la Política de Reembolsos de este sitio. Estos términos se rigen por las leyes del Estado de Oklahoma, EE. UU.',
          ],
        },
        {
          heading: 'Contacto',
          bullets: [
            `Correo: ${CONTACT_EMAIL}`,
            `Texto: ${CONTACT_PHONE} (respondo en un día hábil)`,
          ],
        },
      ],
    },
    privacy: {
      slug: 'privacy',
      title: 'Política de Privacidad',
      description: 'Cómo pedromdominguez.dev recopila y utiliza su información de contacto.',
      updated: '12 de diciembre de 2026',
      courtesyNote: 'Traducción de cortesía: si existe alguna diferencia, prevalece la versión en inglés.',
      intro:
        'Esta política explica qué información recopila pedromdominguez.dev, cómo la uso y sus opciones. “Yo” y “mi” se refieren a Pedro M. Dominguez, en Oklahoma City, Oklahoma, EE. UU.',
      sections: [
        {
          heading: 'Información que usted comparte',
          bullets: [
            'Al usar el formulario de contacto, envía su nombre, correo, tipo de proyecto y mensaje, además de teléfono y nombre del negocio u organización (opcionales), junto con el idioma del sitio.',
            'Al enviarme un correo o mensaje de texto, recibo su medio de contacto y lo que decida escribir.',
          ],
          paragraphs: [
            'Por favor no envíe contraseñas, números de tarjeta ni datos bancarios sensibles por formulario, correo o texto.',
          ],
        },
        {
          heading: 'Información técnica automática',
          bullets: [
            'Alojamiento y seguridad: Este sitio se aloja en Cloudflare, que procesa datos estándar de red (como dirección IP y navegador) para entregar páginas rápido y proteger contra abuso o ataques.',
            'Protección antispam: Cuando el API de contacto está activo, se pueden usar límites temporales de envío sin guardar su IP junto con su mensaje.',
            'Sin rastreadores publicitarios: No vendo su información personal ni instalo rastreadores de anuncios.',
          ],
        },
        {
          heading: 'Cómo uso su información',
          bullets: [
            'Para responder su consulta, preparar su cotización gratuita y coordinar su proyecto.',
            'Para entregar y dar soporte a sitios web, APIs o apps Android acordados.',
            'Para registros administrativos y contables básicos.',
          ],
        },
        {
          heading: 'Sus opciones y eliminación de datos',
          paragraphs: [
            'Puede solicitar ver, corregir o eliminar los mensajes de contacto que me haya enviado escribiéndome a los medios de abajo.',
          ],
        },
        {
          heading: 'Contacto',
          bullets: [
            `Correo: ${CONTACT_EMAIL}`,
            `Texto: ${CONTACT_PHONE} (respondo en un día hábil)`,
          ],
        },
      ],
    },
    refunds: {
      slug: 'refunds',
      title: 'Política de Reembolsos',
      description: 'Condiciones claras y justas de reembolso para proyectos a medida.',
      updated: '12 de diciembre de 2026',
      courtesyNote: 'Traducción de cortesía: si existe alguna diferencia, prevalece la versión en inglés.',
      intro:
        'Quiero que cada negocio local u organización sienta que su proyecto valió totalmente la pena. Esta política explica cuándo aplican los reembolsos. Si su acuerdo por escrito indica condiciones distintas, aplican las de su acuerdo.',
      sections: [
        {
          heading: 'Consulta y cotización gratuita',
          paragraphs: [
            'La primera consulta y la cotización por escrito son gratuitas, así que no hay ningún cargo que reembolsar.',
          ],
        },
        {
          heading: 'Cancelación antes de empezar',
          paragraphs: [
            'Si cancela antes de que comience a trabajar en su proyecto, le reembolso el 100% de cualquier anticipo pagado.',
          ],
        },
        {
          heading: 'Cancelación después de empezar',
          paragraphs: [
            'Puede cancelar en cualquier momento avisándome por escrito (correo o texto). Detengo el trabajo, le entrego lo avanzado hasta ese punto y le reembolso lo pagado por encima del valor del trabajo realizado según su cotización. Si el trabajo realizado supera lo pagado, queda pendiente la diferencia.',
          ],
        },
        {
          heading: 'Proyectos terminados y cargos de terceros',
          paragraphs: [
            'Una vez terminado, aprobado y entregado el proyecto, los pagos por trabajo completado no son reembolsables, aunque siempre atiendo rápido correcciones cubiertas por su acuerdo. Cargos pagados directamente a registradores de dominio, tiendas de apps o proveedores externos siguen sus propias políticas.',
          ],
        },
        {
          heading: 'Contacto',
          bullets: [
            `Correo: ${CONTACT_EMAIL}`,
            `Texto: ${CONTACT_PHONE} (respondo en un día hábil)`,
          ],
        },
      ],
    },
    accessibility: {
      slug: 'accessibility',
      title: 'Declaración de Accesibilidad',
      description: 'Compromiso de accesibilidad WCAG 2.2 nivel AA en pedromdominguez.dev.',
      updated: '12 de diciembre de 2026',
      courtesyNote: 'Traducción de cortesía: si existe alguna diferencia, prevalece la versión en inglés.',
      intro:
        'Quiero que todas las personas puedan usar pedromdominguez.dev, incluidas quienes usan lectores de pantalla, teclado, ampliación u otras tecnologías de apoyo. Mi objetivo es cumplir con las Pautas WCAG 2.2 nivel AA.',
      sections: [
        {
          heading: 'Lo que he implementado',
          bullets: [
            'Estructura semántica clara: Encabezados, regiones y listas ordenadas para lectores de pantalla.',
            'Acceso total con teclado: Enlaces, pestañas, modales y formularios funcionan con teclado, con foco visible y enlace “Saltar al contenido principal”.',
            'Diseño editorial de alto contraste: Fondo claro cálido y texto oscuro de lectura cómoda en celulares y computadoras.',
            'Movimiento reducido: Las transiciones y animaciones se reducen automáticamente si su dispositivo lo solicita.',
            'Formularios accesibles: Cada campo cuenta con etiqueta visible, marcado de errores y avisos anunciados.',
            'HTML verdaderamente bilingüe: Las páginas en inglés (/) y español (/es/) declaran su idioma correctamente para lectores de pantalla.',
          ],
        },
        {
          heading: 'Limitaciones conocidas',
          bullets: [
            'Los sitios de clientes enlazados en la sección de Proyectos pertenecen a sus dueños y pueden cambiar con el tiempo.',
          ],
        },
        {
          heading: 'Comentarios y ayuda',
          paragraphs: [
            'Si algo en este sitio le resulta difícil de usar o necesita la información en otro formato, escríbame. Respondo en un día hábil para ayudarle mientras corrijo el problema.',
          ],
          bullets: [
            `Correo: ${CONTACT_EMAIL}`,
            `Texto: ${CONTACT_PHONE} (respondo en un día hábil)`,
          ],
        },
      ],
    },
  },
};
