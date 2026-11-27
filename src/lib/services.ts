export type ServiceIconName =
  | "globe"
  | "shoppingBag"
  | "messageCircle"
  | "workflow"
  | "code"
  | "plug"
  | "search";

export type ServiceItem = {
  slug: string;
  title: string;
  kicker: string;
  shortDescription: string;
  heroHeadline: string;
  heroSubtitle: string;
  image: string;
  objectPosition?: string;
  icon: ServiceIconName;
  tone: "panel" | "panel-soft" | "panel-sky";
  whatsappText: string;
  highlights: {
    title: string;
    text: string;
  }[];
  deliverables: string[];
};

export const servicesList: ServiceItem[] = [
  {
    slug: "tu-sitio-web-en-3-dias",
    title: "Tu sitio web en 3 días",
    kicker: "Presencia express",
    shortDescription:
      "Lanza la carta de presentación perfecta para tu negocio en tiempo récord: diseño único, móvil, veloz y listo para vender.",
    heroHeadline: "Crea la página web perfecta para tu negocio en 3 días",
    heroSubtitle:
      "Diseñamos y publicamos un sitio profesional, rápido y optimizado para celulares que refleja la identidad de tu marca y convierte visitas en clientes reales.",
    image: "/images/gen-web-design.jpg",
    objectPosition: "object-center",
    icon: "globe",
    tone: "panel",
    whatsappText:
      "Hola Apiyam, me interesa el servicio de Tu sitio web en 3 días.",
    highlights: [
      {
        title: "Diseño personalizado",
        text: "Un diseño único que refleja la identidad de tu negocio y atrae a tus clientes ideales desde el primer vistazo.",
      },
      {
        title: "Optimización para móviles",
        text: "Tu sitio se adapta de forma impecable a celulares, tablets y escritorio para que nadie se quede fuera.",
      },
      {
        title: "Velocidad y rendimiento",
        text: "Arquitectura moderna de carga ultrarrápida que mejora la experiencia del usuario y tus métricas en Google.",
      },
      {
        title: "Enfoque en conversión",
        text: "Botones directos a WhatsApp, formularios conectados y llamadas a la acción claras para captar prospectos.",
      },
    ],
    deliverables: [
      "Diseño visual alineado a tu logotipo e identidad de marca",
      "Secciones estratégicas: Inicio, Nosotros, Servicios y Contacto",
      "Integración directa con WhatsApp y formulario de prospectos",
      "Certificado SSL, configuración de dominio y optimización móvil",
      "Base SEO técnica lista para indexarse en Google",
    ],
  },
  {
    slug: "tiendas-online",
    title: "Tiendas Online",
    kicker: "E-commerce",
    shortDescription:
      "Digitaliza tu catálogo y vende 24/7 en todo México y el mundo con pagos seguros, inventario y experiencia de compra ágil.",
    heroHeadline: "Vende tus productos todos los días con una tienda online profesional",
    heroSubtitle:
      "Construimos comercios electrónicos rápidos, confiables y pensados para cerrar ventas desde cualquier dispositivo sin fricciones.",
    image: "/images/gen-ecommerce.jpg",
    objectPosition: "object-center",
    icon: "shoppingBag",
    tone: "panel-soft",
    whatsappText:
      "Hola Apiyam, me interesa cotizar una Tienda Online para mi negocio.",
    highlights: [
      {
        title: "Catálogo autogestionable",
        text: "Sube productos, variantes, precios, promociones e inventario de manera sencilla y ordenada.",
      },
      {
        title: "Pasarelas de pago seguras",
        text: "Acepta tarjetas, transferencias, pagos en efectivo y billeteras digitales con total confianza.",
      },
      {
        title: "Compra rápida en móvil",
        text: "Carrito y checkout optimizados para reducir abandonos y aumentar el ticket promedio.",
      },
      {
        title: "Notificaciones y seguimiento",
        text: "Confirmaciones automáticas de pedido y soporte directo por WhatsApp para tus compradores.",
      },
    ],
    deliverables: [
      "Tienda online completa con catálogo, categorías y buscador",
      "Integración de pasarela de pagos (Stripe, Mercado Pago o PayPal)",
      "Configuración de reglas de envío, cupones y descuentos",
      "Panel administrativo fácil de operar para tu equipo",
      "Capacitación para gestionar pedidos y productos",
    ],
  },
  {
    slug: "bots-de-whatsapp",
    title: "Bots de WhatsApp",
    kicker: "Atención 24/7 con IA",
    shortDescription:
      "Tu negocio no duerme y tu bot tampoco: responde al instante, califica prospectos y convierte mensajes en ventas.",
    heroHeadline: "Convierte mensajes en ventas, incluso mientras duermes",
    heroSubtitle:
      "Automatiza tu atención en WhatsApp, Facebook, Instagram o Web con asistentes conversacionales entrenados con la información real de tu negocio.",
    image: "/images/gen-whatsapp-bot.jpg",
    objectPosition: "object-center",
    icon: "messageCircle",
    tone: "panel-sky",
    whatsappText:
      "Hola Apiyam, quiero implementar un Bot de WhatsApp para mi empresa.",
    highlights: [
      {
        title: "Atención 24/7 sin esfuerzo",
        text: "Responde consultas automáticamente incluso fuera de horario laboral, manteniendo a tus clientes atendidos.",
      },
      {
        title: "Captación de leads en automático",
        text: "Captura nombre, teléfono y necesidades clave en segundos, listos para que tu equipo cierre la venta.",
      },
      {
        title: "Incremento de conversiones",
        text: "Flujos conversacionales diseñados para guiar al usuario a comprar, agendar cita o solicitar cotización.",
      },
      {
        title: "Lenguaje adaptado a tu marca",
        text: "Respuestas naturales, profesionales y alineadas al tono de tu empresa, con escalamiento a humano cuando se requiere.",
      },
    ],
    deliverables: [
      "Diseño de flujo conversacional y entrenamiento con IA a medida",
      "Conexión oficial con WhatsApp Business API y canales sociales",
      "Captura automática de datos de prospectos en base de datos o CRM",
      "Agendamiento de citas o envío automático de catálogos/cotizaciones",
      "Panel o alertas para intervención de asesores humanos",
    ],
  },
  {
    slug: "automatizaciones-de-tareas",
    title: "Automatizaciones de tareas",
    kicker: "Productividad e IA",
    shortDescription:
      "Elimina el trabajo repetitivo de tu operación conectando procesos, documentos, notificaciones e inteligencia artificial.",
    heroHeadline: "Automatiza hoy, conquista el mañana",
    heroSubtitle:
      "Transformamos procesos manuales y lentos en flujos automáticos que ahorran horas de trabajo, reducen errores y escalan contigo.",
    image: "/images/gen-ai-automation.jpg",
    objectPosition: "object-center",
    icon: "workflow",
    tone: "panel",
    whatsappText:
      "Hola Apiyam, tengo tareas repetitivas que quiero automatizar en mi negocio.",
    highlights: [
      {
        title: "Cero tareas repetitivas",
        text: "Deja que la tecnología copie datos, genere reportes, envíe correos y actualice estatus por ti.",
      },
      {
        title: "Inteligencia artificial aplicada",
        text: "Clasificación de mensajes, resúmenes, extracción de datos de documentos y respuestas asistidas con IA.",
      },
      {
        title: "Operación sin errores humanos",
        text: "Reglas claras y ejecuciones exactas las 24 horas para que nada importante se olvide.",
      },
      {
        title: "Ahorro inmediato de tiempo y costos",
        text: "Tu equipo se enfoca en vender y atender mejor, en lugar de operar hojas de cálculo manualmente.",
      },
    ],
    deliverables: [
      "Diagnóstico de cuellos de botella y mapeo de procesos actuales",
      "Desarrollo de flujos automatizados (n8n, APIs propias, webhooks e IA)",
      "Alertas automáticas por WhatsApp, correo o Slack",
      "Generación automática de cotizaciones, contratos o reportes",
      "Monitoreo, manejo de errores y documentación del flujo",
    ],
  },
  {
    slug: "desarrollo-de-aplicaciones",
    title: "Desarrollo de aplicaciones",
    kicker: "Software a medida",
    shortDescription:
      "Convertimos sueños en software de alto impacto: aplicaciones web y empresariales diseñadas para tus procesos más complejos.",
    heroHeadline: "En Apiyam convertimos sueños en software de alto impacto",
    heroSubtitle:
      "¿Necesitas una plataforma interna, un portal de clientes o un SaaS a medida? Construimos aplicaciones robustas, escalables y fáciles de usar.",
    image: "/images/gen-custom-app.jpg",
    objectPosition: "object-center",
    icon: "code",
    tone: "panel-soft",
    whatsappText:
      "Hola Apiyam, quiero cotizar el Desarrollo de una Aplicación a medida.",
    highlights: [
      {
        title: "100% adaptado a tus reglas",
        text: "Sin límites de plantillas: el software se adapta exactamente a cómo opera y crece tu empresa.",
      },
      {
        title: "Arquitectura moderna y escalable",
        text: "Bases de datos en la nube, paneles rápidos, roles de usuario y seguridad desde el diseño.",
      },
      {
        title: "Experiencia impecable (UX/UI)",
        text: "Interfaces claras e intuitivas para que tanto tu equipo como tus clientes adopten la plataforma rápido.",
      },
      {
        title: "Acompañamiento de principio a fin",
        text: "Conexión, análisis, diseño, programación y entrega con calidad garantizada.",
      },
    ],
    deliverables: [
      "Levantamiento técnico, arquitectura de software y prototipo funcional",
      "Desarrollo fullstack web o móvil con tecnologías modernas (Next.js, Postgres, APIs)",
      "Sistema de autenticación, roles, permisos y paneles de control",
      "Despliegue en la nube, respaldos y entorno productivo listo",
      "Soporte post-lanzamiento y evolución continua",
    ],
  },
  {
    slug: "integracion-de-crm",
    title: "Integración de CRM",
    kicker: "Ecosistema conectado",
    shortDescription:
      "Conecta tu sitio web, WhatsApp, calendarios y campañas con tu CRM para no volver a perder el seguimiento de ningún prospecto.",
    heroHeadline: "Todas tus ventas y contactos sincronizados en un solo lugar",
    heroSubtitle:
      "Integramos tu CRM con WhatsApp Business API, formularios web, correo y herramientas internas para que tu embudo comercial fluya sin fricciones.",
    image: "/images/gen-crm-seo.jpg",
    objectPosition: "object-center",
    icon: "plug",
    tone: "panel-sky",
    whatsappText:
      "Hola Apiyam, me interesa el servicio de Integración de CRM.",
    highlights: [
      {
        title: "Centralización de prospectos",
        text: "Cada mensaje de WhatsApp, formulario o anuncio entra directo a tu pipeline con origen y contexto.",
      },
      {
        title: "Seguimiento comercial puntual",
        text: "Recordatorios, etapas de venta, asignación de vendedores y tareas automáticas para cerrar más tratos.",
      },
      {
        title: "Sincronización bidireccional",
        text: "Conectamos HubSpot, Pipedrive, Kommo, Zoho o tu propio sistema mediante APIs confiables.",
      },
      {
        title: "Visibilidad real de resultados",
        text: "Métricas claras de conversión, tiempos de respuesta y rendimiento de tus canales digitales.",
      },
    ],
    deliverables: [
      "Auditoría de tu proceso comercial y configuración de etapas del embudo",
      "Integración de formularios web y WhatsApp directo hacia tu CRM",
      "Automatización de asignación de leads y seguimientos iniciales",
      "Sincronización con calendarios, correo electrónico y herramientas de pago",
      "Capacitación práctica para tu equipo de ventas",
    ],
  },
  {
    slug: "herramientas-seo",
    title: "Herramientas SEO",
    kicker: "Posicionamiento en Google",
    shortDescription:
      "Haz que tus clientes ideales te encuentren primero en Google con optimización técnica, velocidad y estructura orientada a búsquedas.",
    heroHeadline: "Haz que tu negocio aparezca cuando tus clientes te están buscando",
    heroSubtitle:
      "Optimizamos la estructura técnica, el contenido y la velocidad de tu sitio web para escalar posiciones en buscadores y atraer tráfico calificado.",
    image: "/images/hero-tech.jpg",
    objectPosition: "object-[center_center]",
    icon: "search",
    tone: "panel",
    whatsappText:
      "Hola Apiyam, me interesa mejorar el posicionamiento con Herramientas SEO.",
    highlights: [
      {
        title: "SEO técnico y Core Web Vitals",
        text: "Optimización de tiempos de carga, indexación, sitemaps, datos estructurados y metadatos.",
      },
      {
        title: "Arquitectura por intención de búsqueda",
        text: "Páginas de servicio bien estructuradas para posicionar las palabras clave que generan negocio.",
      },
      {
        title: "SEO local y presencia regional",
        text: "Estrategia para destacar en búsquedas locales y captar clientes listos para contratar en tu zona.",
      },
      {
        title: "Medición continua",
        text: "Configuración de Search Console y analítica para tomar decisiones basadas en datos reales.",
      },
    ],
    deliverables: [
      "Auditoría SEO técnica y de velocidad del sitio actual",
      "Investigación de palabras clave comerciales para tu sector",
      "Optimización on-page de títulos, encabezados, enlaces internos y schema.org",
      "Configuración de Google Search Console, sitemap XML y analítica",
      "Plan de contenidos y mejoras continuas de posicionamiento",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesList.find((s) => s.slug === slug);
}
