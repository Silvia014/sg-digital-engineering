export type Language = "en" | "es";

export const serviceDefinitions = [
  { id: "websites", icon: "globe" },
  { id: "ecommerce", icon: "commerce" },
  { id: "apps", icon: "apps" },
  { id: "automation", icon: "automation" },
  { id: "analytics", icon: "analytics" },
  { id: "revenue", icon: "revenue" },
] as const;

export type ServiceDefinition = (typeof serviceDefinitions)[number];
export type ServiceId = ServiceDefinition["id"];
export type ServiceIcon = ServiceDefinition["icon"];

export const caseStudyIds = [
  "brasaland", "veneno", "threeDesign", "hospitality", "twilio", "priceChecker",
] as const;

export type CaseStudyId = (typeof caseStudyIds)[number];

export type SiteCopy = {
  languageLabel: string;
  nav: {
    services: string;
    work: string;
    estimator: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    scroll: string;
    orbitalLabel: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: Record<ServiceId, { title: string; description: string }>;
  };
  estimator: {
    eyebrow: string;
    title: string;
    description: string;
    selectHint: string;
    clear: string;
    useEstimate: string;
    messageIntro: string;
  };
  work: {
    eyebrow: string;
    title: string;
    description: string;
    scopeLabel: string;
    items: Record<
      CaseStudyId,
      { title: string; category: string; description: string; tags: string[] }
    >;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    training: string;
    principles: { title: string; description: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { number: string; title: string; description: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    backendNotice: string;
    name: string;
    email: string;
    company: string;
    message: string;
    optional: string;
    prepare: string;
    readyTitle: string;
    readyDescription: string;
    copy: string;
    copied: string;
    copyFailed: string;
    clear: string;
    privacy: string;
    inquiryIntro: string;
    errors: Record<"nameLength" | "emailInvalid" | "companyLength" | "messageLength", string>;
  };
  footer: {
    tagline: string;
    privacy: string;
    paragraphs: string[];
    backToTop: string;
  };
};

export const siteCopy: Record<Language, SiteCopy> = {
  en: {
    languageLabel: "Choose language",
    nav: {
      services: "Services",
      work: "Selected work",
      estimator: "Request a quote",
      about: "About",
      contact: "Contact",
      menu: "Open navigation",
      close: "Close navigation",
    },
    hero: {
      eyebrow: "Independent digital engineering",
      title: "Websites, products & AI",
      titleAccent: "engineered for what’s next.",
      description:
        "SG Digital Engineering turns ambitious ideas into clear, capable digital experiences — with business context, thoughtful design and precise technology.",
      primaryCta: "Start a project",
      secondaryCta: "Explore services",
      note: "Every project is individually scoped",
      scroll: "Scroll to explore",
      orbitalLabel: "Abstract orbital digital engineering artwork",
    },
    services: {
      eyebrow: "Capabilities",
      title: "A focused toolkit for digital momentum.",
      description:
        "From a sharp first website to connected products and intelligent operations, each engagement is shaped around the problem that actually needs solving.",
      items: {
        websites: {
          title: "Websites",
          description: "Editorial, high-performing websites with a clear story and a purposeful next step.",
        },
        ecommerce: {
          title: "Ecommerce",
          description: "Considered storefronts and commerce journeys that make buying feel effortless.",
        },
        apps: {
          title: "Tailored apps",
          description: "Focused web applications built around your workflows, users and business logic.",
        },
        automation: {
          title: "Automation, AI & API integrations",
          description: "I connect your tools through APIs and use AI to sort enquiries, extract data and automate repetitive tasks.",
        },
        analytics: {
          title: "Web analytics",
          description: "See how visitors find your site, which pages they use and where they leave a purchase or booking unfinished.",
        },
        revenue: {
          title: "Data analysis & revenue management",
          description: "I analyse demand, booking pace and channel profitability to guide pricing and availability decisions.",
        },
      },
    },
    estimator: {
      eyebrow: "Personalised proposal",
      title: "Tell me what you need.",
      description:
        "Choose the services you need and share the context. Every proposal is personalised to your objectives and requirements.",
      selectHint: "Select one or more services",
      clear: "Clear selection",
      useEstimate: "Request a personalised proposal",
      messageIntro: "Hello, I would like to request a personalised proposal for these services:",
    },
    work: {
      eyebrow: "Selected work",
      title: "Different contexts. Same care for the details.",
      description:
        "From restaurant reservations to automated calls and price comparisons, these projects show how I build software around everyday tasks.",
      scopeLabel: "Scope overview",
      items: {
        twilio: {
          title: "Twilio Call Connect",
          category: "Voice · Call automation",
          description:
            "I built an app that uses Twilio to dial the recipient first. Once they answer, the app rings the caller’s phone and connects the two calls. The caller skips the wait while the other phone rings.",
          tags: ["Twilio", "Outbound calls", "Call bridging"],
        },
        priceChecker: {
          title: "Price Checker",
          category: "Shopping · Workflow automation",
          description:
            "I built a price comparison app with n8n. I enter a product once, and the app searches across a wide range of websites, compares the offers and sends me the lowest price it finds.",
          tags: ["n8n", "Product search", "Price comparison"],
        },
        brasaland: {
          title: "Brasaland",
          category: "Restaurant chain · Web application & ERP",
          description:
            "The team ran its restaurants by hand in Excel and had no online presence. I built a website where guests can join the loyalty club, order online and book a table. Applicants can apply through Work with us. I also built a full ERP that keeps data consistent across locations.",
          tags: ["Web application", "Loyalty club", "Online orders", "Reservations", "Recruitment", "ERP"],
        },
        veneno: {
          title: "Veneno Tattoo The Gallery",
          category: "Website · Search marketing & ecommerce",
          description:
            "I built the gallery’s website and online shop, with a fast portfolio that lets visitors explore the artists’ work. I handled technical SEO and ran paid search campaigns through Google Ads.",
          tags: ["Web application", "Creative portfolio", "Performance", "Technical SEO", "SEM", "Google Ads", "Ecommerce"],
        },
        threeDesign: {
          title: "3Design Agency",
          category: "Website development · Brand experience",
          description:
            "I built the agency’s website, added ecommerce features and connected external services through APIs. I also worked on SEO and carried the same brand identity across the website and social media.",
          tags: ["Web application", "SEO", "Ecommerce", "API integrations", "Social media"],
        },
        hospitality: {
          title: "Hospitality systems",
          category: "Hotel operations · Distribution & revenue",
          description:
            "I work with hotel teams to connect their PMS, channel manager and central reservation system (CRS). I use business intelligence and rate shopper data to compare demand, rates and distribution across channels.",
          tags: ["PMS", "Channel manager", "Business intelligence", "CRS", "CMS", "CRM", "Marketing tools", "Rate shopper", "Data analytics", "Custom systems"],
        },
      },
    },
    about: {
      eyebrow: "About SG",
      title: "Business awareness. Technical curiosity. One point of view.",
      description:
        "I start by learning how your team works. Together we identify where information gets lost, which tasks take too long and what a better system should do.",
      training: "AI engineering training near completion",
      principles: [
        {
          title: "Start with the business",
          description: "The best technical decision is the one that makes the underlying goal clearer.",
        },
        {
          title: "Make complexity legible",
          description: "Thoughtful structure and calm interfaces keep sophisticated systems usable.",
        },
        {
          title: "Use AI with intent",
          description: "AI engineering training informs a measured, practical approach to intelligent features.",
        },
      ],
    },
    process: {
      eyebrow: "How we can work",
      title: "A clear path from idea to useful.",
      steps: [
        {
          number: "01",
          title: "Listen",
          description: "We define the real need, the people involved and the constraints that matter.",
        },
        {
          number: "02",
          title: "Shape",
          description: "We turn the brief into a focused scope, a sensible architecture and a clear next step.",
        },
        {
          number: "03",
          title: "Build",
          description: "We create, connect and refine the experience with transparent decisions along the way.",
        },
      ],
    },
    contact: {
      eyebrow: "Start a conversation",
      title: "Have a useful idea? Let’s give it a shape.",
      description:
        "Tell me what you are building, improving or trying to connect. A few honest details are enough to start.",
      backendNotice:
        "Preview mode: inquiry delivery is not configured. This form prepares your message locally; it does not send or store anything.",
      name: "Name",
      email: "Email",
      company: "Company or project",
      message: "Tell me about the project",
      optional: "Optional",
      prepare: "Prepare inquiry",
      readyTitle: "Inquiry prepared — not sent",
      readyDescription:
        "Your message is ready to copy. Nothing has been sent or stored; connect a secure form backend before launch to enable delivery.",
      copy: "Copy inquiry",
      copied: "Copied to clipboard",
      copyFailed: "Copy was unavailable. Select the text manually.",
      clear: "Edit inquiry",
      privacy: "How we handle your data",
      inquiryIntro: "New project inquiry for SG Digital Engineering",
      errors: {
        nameLength: "Please enter a name between 2 and 100 characters.",
        emailInvalid: "Please enter a valid email address.",
        companyLength: "Please keep this under 120 characters.",
        messageLength: "Please share between 20 and 2,000 characters.",
      },
    },
    footer: {
      tagline: "Digital engineering for ideas with somewhere to go.",
      privacy: "Privacy notice",
      paragraphs: [
        "SG Digital Engineering uses your name, email and message to answer your enquiry and prepare a proposal at your request. These details are required for the form. Your company or project name is optional. Please leave out sensitive information.",
        "When you select Prepare inquiry, the draft stays in this tab. Copying it places the text on your clipboard. When Send enquiry is available, submitting the form sends your details through our hosting provider and Resend to our business inbox and a private Gmail backup inbox. The website has no enquiry database.",
        "We process proposal requests to take steps before entering a contract at your request. For general questions, our legitimate interest is to respond to correspondence. We keep correspondence while handling the request and as needed to meet legal obligations or resolve claims.",
        "Your language choice stays in this browser until you clear site data. The site does not set advertising cookies. The hosting provider may process IP addresses and request logs for security. External websites apply their own privacy policies.",
        "You can request access, correction, erasure, restriction or portability of your data and object to processing where applicable. Reply to our correspondence or use the contact form when delivery is enabled. You can also lodge a complaint with Spain’s data protection authority (AEPD).",
      ],
      backToTop: "Back to top",
    },
  },
  es: {
    languageLabel: "Elige el idioma",
    nav: {
      services: "Servicios",
      work: "Proyectos",
      estimator: "Solicitar presupuesto",
      about: "Sobre mí",
      contact: "Contacto",
      menu: "Abrir navegación",
      close: "Cerrar navegación",
    },
    hero: {
      eyebrow: "Ingeniería digital independiente",
      title: "Websites, productos e IA",
      titleAccent: "desarrollados para lo que viene.",
      description:
        "SG Digital Engineering convierte ideas ambiciosas en experiencias digitales claras y capaces, con contexto de negocio, diseño cuidado y tecnología precisa.",
      primaryCta: "Iniciar un proyecto",
      secondaryCta: "Explorar servicios",
      note: "Cada proyecto se presupuesta a medida",
      scroll: "Desplázate para explorar",
      orbitalLabel: "Ilustración orbital abstracta de ingeniería digital",
    },
    services: {
      eyebrow: "Capacidades",
      title: "Un conjunto de herramientas para avanzar.",
      description:
        "Desde una primera web con carácter hasta productos conectados y operaciones inteligentes, cada proyecto se adapta al problema que realmente hay que resolver.",
      items: {
        websites: {
          title: "Websites",
          description: "Webs editoriales y rápidas, con una historia clara y un siguiente paso bien definido.",
        },
        ecommerce: {
          title: "Ecommerce",
          description: "Tiendas y recorridos de compra cuidados para que comprar resulte sencillo.",
        },
        apps: {
          title: "Apps a medida",
          description: "Aplicaciones web centradas en tus procesos, tus usuarios y la lógica de tu negocio.",
        },
        automation: {
          title: "Automatización, IA e integraciones API",
          description: "Conecto tus herramientas mediante APIs y uso IA para clasificar solicitudes, extraer datos y automatizar tareas repetitivas.",
        },
        analytics: {
          title: "Analítica web",
          description: "Mido cómo llegan los visitantes, qué páginas consultan y en qué paso abandonan una compra o una reserva.",
        },
        revenue: {
          title: "Análisis de datos y revenue management",
          description: "Analizo la demanda, el ritmo de reservas y la rentabilidad por canal para orientar las decisiones de precio y disponibilidad.",
        },
      },
    },
    estimator: {
      eyebrow: "Propuesta personalizada",
      title: "Cuéntame qué necesitas.",
      description:
        "Selecciona los servicios que necesitas y cuéntame tu proyecto. Cada propuesta se adapta a tus objetivos y requisitos.",
      selectHint: "Selecciona uno o varios servicios",
      clear: "Borrar selección",
      useEstimate: "Solicitar propuesta personalizada",
      messageIntro: "Hola, me gustaría solicitar una propuesta personalizada para estos servicios:",
    },
    work: {
      eyebrow: "Proyectos seleccionados",
      title: "Contextos distintos. El mismo cuidado por los detalles.",
      description:
        "Desde las reservas de mesa hasta las llamadas automáticas y la comparación de precios, estos proyectos muestran cómo desarrollo aplicaciones para resolver tareas cotidianas.",
      scopeLabel: "Resumen del alcance",
      items: {
        twilio: {
          title: "Twilio Call Connect",
          category: "Voz · Automatización de llamadas",
          description:
            "Desarrollé una aplicación con Twilio que llama primero al destinatario. Cuando contesta, la aplicación hace sonar el teléfono de quien inició la llamada y conecta a ambos. Así, quien llama se ahorra la espera mientras suena el otro teléfono.",
          tags: ["Twilio", "Llamadas salientes", "Conexión de llamadas"],
        },
        priceChecker: {
          title: "Price Checker",
          category: "Compras · Automatización de procesos",
          description:
            "Creé un comparador de precios con n8n. Introduzco el producto una sola vez y la aplicación busca en numerosas webs, compara las ofertas y me envía el precio más bajo que encuentra.",
          tags: ["n8n", "Búsqueda de productos", "Comparación de precios"],
        },
        brasaland: {
          title: "Brasaland",
          category: "Cadena de restaurantes · Aplicación web y ERP",
          description:
            "El equipo gestionaba los restaurantes a mano con Excel y carecía de presencia digital. Desarrollé una web con club de fidelización, pedidos en línea, reservas de mesa y una sección Trabaja con nosotros. También creé un ERP completo que mantiene los datos coherentes entre locales.",
          tags: ["Aplicación web", "Club de fidelización", "Pedidos online", "Reservas", "Empleo", "ERP"],
        },
        veneno: {
          title: "Veneno Tattoo The Gallery",
          category: "Desarrollo web · Marketing en buscadores y ecommerce",
          description:
            "Creé la web y la tienda online de la galería con un portfolio de carga rápida para explorar el trabajo de los artistas. Me encargué del SEO técnico y de las campañas de búsqueda de pago en Google Ads.",
          tags: ["Aplicación web", "Portfolio creativo", "Rendimiento", "SEO técnico", "SEM", "Google Ads", "Ecommerce"],
        },
        threeDesign: {
          title: "3Design Agency",
          category: "Desarrollo web · Experiencia de marca",
          description:
            "Desarrollé la web de la agencia, incorporé funciones de comercio electrónico y conecté servicios externos mediante APIs. Trabajé el SEO y mantuve una identidad de marca coherente entre la web y las redes sociales.",
          tags: ["Aplicación web", "SEO", "Ecommerce", "Integración de APIs", "Redes sociales"],
        },
        hospitality: {
          title: "Sistemas hoteleros",
          category: "Operativa hotelera · Distribución e ingresos",
          description:
            "Trabajo con equipos hoteleros para conectar el PMS, el channel manager y la central de reservas (CRS). Utilizo herramientas de inteligencia de negocio y datos del rate shopper para comparar demanda, tarifas y distribución por canal.",
          tags: ["PMS", "Channel manager", "Business intelligence", "CRS", "CMS", "CRM", "Herramientas de marketing", "Rate shopper", "Analítica de datos", "Sistemas a medida"],
        },
      },
    },
    about: {
      eyebrow: "Sobre SG",
      title: "Visión de negocio. Curiosidad técnica. Una mirada propia.",
      description:
        "Empiezo por conocer cómo trabaja tu equipo. Juntos identificamos dónde se pierde información, qué tareas llevan demasiado tiempo y qué debería resolver el nuevo sistema.",
      training: "Formación en ingeniería de IA próxima a finalizar",
      principles: [
        {
          title: "Empezar por el negocio",
          description: "La mejor decisión técnica es la que hace más claro el objetivo de fondo.",
        },
        {
          title: "Hacer legible la complejidad",
          description: "Una estructura cuidada e interfaces serenas hacen que los sistemas sofisticados sean fáciles de usar.",
        },
        {
          title: "Usar la IA con intención",
          description: "La formación en ingeniería de IA inspira un enfoque medido y práctico para las funciones inteligentes.",
        },
      ],
    },
    process: {
      eyebrow: "Cómo podemos trabajar",
      title: "Un camino claro de la idea a lo útil.",
      steps: [
        {
          number: "01",
          title: "Escuchar",
          description: "Definimos la necesidad real, las personas implicadas y las limitaciones importantes.",
        },
        {
          number: "02",
          title: "Dar forma",
          description: "Convertimos el brief en un alcance concreto, una arquitectura sensata y un siguiente paso claro.",
        },
        {
          number: "03",
          title: "Construir",
          description: "Creamos, conectamos y refinamos la experiencia con decisiones transparentes durante el proceso.",
        },
      ],
    },
    contact: {
      eyebrow: "Inicia una conversación",
      title: "¿Tienes una idea útil? Demosle forma.",
      description:
        "Cuéntame qué estás construyendo, mejorando o intentando conectar. Unos pocos detalles honestos son suficientes para empezar.",
      backendNotice:
        "Modo vista previa: el envío de consultas no está configurado. Este formulario prepara tu mensaje localmente; no envía ni guarda nada.",
      name: "Nombre",
      email: "Email",
      company: "Empresa o proyecto",
      message: "Cuéntame el proyecto",
      optional: "Opcional",
      prepare: "Preparar consulta",
      readyTitle: "Consulta preparada — no enviada",
      readyDescription:
        "Tu mensaje está listo para copiar. No se ha enviado ni guardado nada; conecta un backend de formularios seguro antes del lanzamiento para habilitar el envío.",
      copy: "Copiar consulta",
      copied: "Copiado al portapapeles",
      copyFailed: "No se pudo copiar. Selecciona el texto manualmente.",
      clear: "Editar consulta",
      privacy: "Cómo tratamos tus datos",
      inquiryIntro: "Nueva consulta de proyecto para SG Digital Engineering",
      errors: {
        nameLength: "Introduce un nombre de entre 2 y 100 caracteres.",
        emailInvalid: "Introduce una dirección de email válida.",
        companyLength: "Este campo debe tener menos de 120 caracteres.",
        messageLength: "Comparte entre 20 y 2.000 caracteres.",
      },
    },
    footer: {
      tagline: "Ingeniería digital para ideas que quieren llegar más lejos.",
      privacy: "Política de privacidad",
      paragraphs: [
        "SG Digital Engineering utiliza tu nombre, correo y mensaje para responder a tu consulta y preparar la propuesta que solicites. Estos datos son obligatorios en el formulario. La empresa o el proyecto son opcionales. Evita incluir datos sensibles.",
        "Al seleccionar Preparar consulta, el borrador permanece en esta pestaña. Si lo copias, pasa al portapapeles. Cuando está disponible Enviar consulta, el formulario envía tus datos a nuestro buzón profesional y a un buzón privado de respaldo de Gmail a través del proveedor de alojamiento y Resend. La web no guarda las consultas en una base de datos.",
        "La base jurídica para preparar una propuesta es la aplicación de medidas precontractuales a petición tuya. Para otras consultas, es nuestro interés legítimo en responder a los mensajes. Conservamos la correspondencia mientras atendemos la solicitud y el tiempo necesario para cumplir obligaciones legales o resolver reclamaciones.",
        "Tu idioma se guarda en este navegador hasta que borres los datos del sitio. La web no instala cookies publicitarias. El proveedor de alojamiento puede tratar direcciones IP y registros de acceso por seguridad. Las páginas externas aplican sus propias políticas.",
        "Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición cuando proceda. Responde a nuestros correos o utiliza el formulario cuando el envío esté habilitado. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).",
      ],
      backToTop: "Volver arriba",
    },
  },
};