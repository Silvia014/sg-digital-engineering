export type Language = "en" | "es";

export type ServiceId =
  | "websites"
  | "ecommerce"
  | "apps"
  | "ai"
  | "automation"
  | "apis"
  | "analytics"
  | "hospitality"
  | "maintenance";

export type ServiceIcon =
  | "globe"
  | "commerce"
  | "apps"
  | "ai"
  | "automation"
  | "apis"
  | "analytics"
  | "hospitality"
  | "maintenance";

export type ServicePriceKind = "from" | "monthly" | "custom";

export type ServiceDefinition = {
  id: ServiceId;
  price: number;
  priceKind: ServicePriceKind;
  icon: ServiceIcon;
};

export const serviceDefinitions: ServiceDefinition[] = [
  { id: "websites", price: 450, priceKind: "from", icon: "globe" },
  { id: "ecommerce", price: 850, priceKind: "from", icon: "commerce" },
  { id: "apps", price: 1200, priceKind: "from", icon: "apps" },
  { id: "ai", price: 750, priceKind: "from", icon: "ai" },
  { id: "automation", price: 350, priceKind: "from", icon: "automation" },
  { id: "apis", price: 400, priceKind: "from", icon: "apis" },
  { id: "analytics", price: 350, priceKind: "from", icon: "analytics" },
  { id: "hospitality", price: 0, priceKind: "custom", icon: "hospitality" },
  { id: "maintenance", price: 59, priceKind: "monthly", icon: "maintenance" },
];

export type CaseStudyId = "brasaland" | "veneno" | "threeDesign" | "hospitality";

export const caseStudyIds: CaseStudyId[] = ["brasaland", "veneno", "threeDesign", "hospitality"];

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
    from: string;
    month: string;
    custom: string;
    items: Record<ServiceId, { title: string; description: string }>;
  };
  estimator: {
    eyebrow: string;
    title: string;
    description: string;
    selectHint: string;
    selected: string;
    startingTotal: string;
    monthly: string;
    customNote: string;
    empty: string;
    clear: string;
    useEstimate: string;
    disclaimer: string;
    messageIntro: string;
    messageTotal: string;
    messageMonthly: string;
    messageCustom: string;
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
    founderRole: string;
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
    domainLabel: string;
    privacy: string;
    backToTop: string;
  };
};

export const siteCopy: Record<Language, SiteCopy> = {
  en: {
    languageLabel: "Choose language",
    nav: {
      services: "Services",
      work: "Selected work",
      estimator: "Estimator",
      about: "About",
      contact: "Contact",
      menu: "Open navigation",
      close: "Close navigation",
    },
    hero: {
      eyebrow: "Independent digital engineering · Silvia Guerra",
      title: "Websites, products & AI",
      titleAccent: "engineered for what’s next.",
      description:
        "SG Digital Engineering turns ambitious ideas into clear, capable digital experiences — with business context, thoughtful design and precise technology.",
      primaryCta: "Start a project",
      secondaryCta: "Explore services",
      note: "Indicative pricing · No binding quotes",
      scroll: "Scroll to explore",
      orbitalLabel: "Abstract orbital digital engineering artwork",
    },
    services: {
      eyebrow: "Capabilities",
      title: "A focused toolkit for digital momentum.",
      description:
        "From a sharp first website to connected products and intelligent operations, each engagement is shaped around the problem that actually needs solving.",
      from: "From",
      month: "month",
      custom: "Custom scope",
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
        ai: {
          title: "AI experiences",
          description: "Practical AI features and prototypes with a defined role, not technology for its own sake.",
        },
        automation: {
          title: "Automation",
          description: "Connected processes that reduce repetitive work and keep the right information moving.",
        },
        apis: {
          title: "API integrations",
          description: "Reliable connections between the tools, platforms and data your business depends on.",
        },
        analytics: {
          title: "Analytics",
          description: "Useful measurement and data views that turn activity into better decisions.",
        },
        hospitality: {
          title: "Hospitality",
          description: "PMS, operational tooling and data analytics shaped around hospitality teams.",
        },
        maintenance: {
          title: "Maintenance",
          description: "Ongoing care for your digital foundation, with a simple monthly starting point.",
        },
      },
    },
    estimator: {
      eyebrow: "Interactive estimate",
      title: "Start with a transparent range.",
      description:
        "Choose the building blocks you have in mind. The estimate uses the published starting prices and keeps custom hospitality work separate.",
      selectHint: "Select one or more services",
      selected: "Selected services",
      startingTotal: "Indicative starting total",
      monthly: "Monthly care",
      customNote: "Hospitality is scoped individually and is not included in the numeric total.",
      empty: "Select a service to see an indicative starting point.",
      clear: "Clear selection",
      useEstimate: "Use this estimate in an inquiry",
      disclaimer:
        "This is an indicative starting point, not a binding quote. Final pricing depends on scope, content, integrations and technical requirements.",
      messageIntro: "Hello Silvia, I would like to discuss a project with this indicative scope:",
      messageTotal: "Indicative starting total",
      messageMonthly: "Monthly maintenance",
      messageCustom: "Custom hospitality scope included",
    },
    work: {
      eyebrow: "Selected work",
      title: "Different contexts. Same care for the details.",
      description:
        "A selection of project scopes across hospitality, culture and commerce. These are scope summaries, not invented performance claims.",
      scopeLabel: "Scope overview",
      items: {
        brasaland: {
          title: "Brasaland",
          category: "Restaurant management · Full stack",
          description:
            "A full-stack restaurant management concept covering the operational workflows that sit behind a hospitality business.",
          tags: ["Full stack", "Operations", "Web application"],
        },
        veneno: {
          title: "Veneno Tattoo Gallery",
          category: "SEO · Performance",
          description:
            "An SEO and performance-focused digital foundation for a tattoo gallery, where discovery and a fast experience matter.",
          tags: ["Technical SEO", "Performance", "Creative portfolio"],
        },
        threeDesign: {
          title: "3Design Agency",
          category: "Ecommerce · Integration",
          description:
            "An ecommerce integration scope for a design agency, connecting a polished brand experience with the mechanics of selling.",
          tags: ["Ecommerce", "Integration", "Brand experience"],
        },
        hospitality: {
          title: "Hospitality systems",
          category: "PMS · Data analytics",
          description:
            "Custom hospitality work spanning PMS workflows and data analytics, shaped around the realities of daily operations.",
          tags: ["PMS", "Data analytics", "Custom systems"],
        },
      },
    },
    about: {
      eyebrow: "The founder",
      title: "Business awareness. Technical curiosity. One point of view.",
      description:
        "Silvia Guerra founded SG Digital Engineering at the intersection of business and technology. Her background in both worlds informs a practical approach: understand the goal, make the system clear, and build only what adds value.",
      founderRole: "Founder · SG Digital Engineering",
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
      privacy: "No analytics, advertising pixels or tracking cookies are used in this preview.",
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
      domainLabel: "Intended domain",
      privacy: "Privacy-conscious by default · No tracking scripts",
      backToTop: "Back to top",
    },
  },
  es: {
    languageLabel: "Elige el idioma",
    nav: {
      services: "Servicios",
      work: "Proyectos",
      estimator: "Estimador",
      about: "Sobre mí",
      contact: "Contacto",
      menu: "Abrir navegación",
      close: "Cerrar navegación",
    },
    hero: {
      eyebrow: "Ingeniería digital independiente · Silvia Guerra",
      title: "Websites, productos e IA",
      titleAccent: "desarrollados para lo que viene.",
      description:
        "SG Digital Engineering convierte ideas ambiciosas en experiencias digitales claras y capaces, con contexto de negocio, diseño cuidado y tecnología precisa.",
      primaryCta: "Iniciar un proyecto",
      secondaryCta: "Explorar servicios",
      note: "Precios orientativos · Sin presupuestos vinculantes",
      scroll: "Desplázate para explorar",
      orbitalLabel: "Ilustración orbital abstracta de ingeniería digital",
    },
    services: {
      eyebrow: "Capacidades",
      title: "Un conjunto de herramientas para avanzar.",
      description:
        "Desde una primera web con carácter hasta productos conectados y operaciones inteligentes, cada proyecto se adapta al problema que realmente hay que resolver.",
      from: "Desde",
      month: "mes",
      custom: "Alcance a medida",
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
        ai: {
          title: "Experiencias con IA",
          description: "Funciones y prototipos de IA con un propósito concreto, no tecnología por la tecnología.",
        },
        automation: {
          title: "Automatización",
          description: "Procesos conectados que reducen el trabajo repetitivo y hacen llegar la información adecuada.",
        },
        apis: {
          title: "Integraciones API",
          description: "Conexiones fiables entre las herramientas, plataformas y datos de los que depende tu negocio.",
        },
        analytics: {
          title: "Analítica",
          description: "Mediciones y visualizaciones útiles para convertir la actividad en mejores decisiones.",
        },
        hospitality: {
          title: "Hospitality",
          description: "PMS, herramientas operativas y analítica de datos adaptadas a los equipos de hospitality.",
        },
        maintenance: {
          title: "Mantenimiento",
          description: "Cuidado continuo de tu base digital, con un punto de partida mensual sencillo.",
        },
      },
    },
    estimator: {
      eyebrow: "Estimación interactiva",
      title: "Empieza con un rango transparente.",
      description:
        "Elige las piezas que tienes en mente. La estimación utiliza los precios de partida publicados y mantiene el trabajo de hospitality a medida por separado.",
      selectHint: "Selecciona uno o varios servicios",
      selected: "Servicios seleccionados",
      startingTotal: "Total de partida orientativo",
      monthly: "Mantenimiento mensual",
      customNote: "Hospitality se define individualmente y no se incluye en el total numérico.",
      empty: "Selecciona un servicio para ver un punto de partida orientativo.",
      clear: "Borrar selección",
      useEstimate: "Usar esta estimación en una consulta",
      disclaimer:
        "Es un punto de partida orientativo, no un presupuesto vinculante. El precio final depende del alcance, el contenido, las integraciones y los requisitos técnicos.",
      messageIntro: "Hola Silvia, me gustaría hablar sobre un proyecto con este alcance orientativo:",
      messageTotal: "Total de partida orientativo",
      messageMonthly: "Mantenimiento mensual",
      messageCustom: "Incluye alcance de hospitality a medida",
    },
    work: {
      eyebrow: "Proyectos seleccionados",
      title: "Contextos distintos. El mismo cuidado por los detalles.",
      description:
        "Una selección de alcances de proyecto en hospitality, cultura y comercio. Son resúmenes de alcance, no métricas de rendimiento inventadas.",
      scopeLabel: "Resumen del alcance",
      items: {
        brasaland: {
          title: "Brasaland",
          category: "Gestión de restaurante · Full stack",
          description:
            "Un concepto full stack de gestión de restaurante que cubre los procesos operativos detrás de un negocio de hospitality.",
          tags: ["Full stack", "Operaciones", "Aplicación web"],
        },
        veneno: {
          title: "Veneno Tattoo Gallery",
          category: "SEO · Rendimiento",
          description:
            "Una base digital centrada en SEO y rendimiento para una galería de tatuajes, donde el descubrimiento y la velocidad importan.",
          tags: ["SEO técnico", "Rendimiento", "Portfolio creativo"],
        },
        threeDesign: {
          title: "3Design Agency",
          category: "Ecommerce · Integración",
          description:
            "Un alcance de integración ecommerce para una agencia de diseño, conectando una experiencia de marca cuidada con la mecánica de vender.",
          tags: ["Ecommerce", "Integración", "Experiencia de marca"],
        },
        hospitality: {
          title: "Sistemas de hospitality",
          category: "PMS · Analítica de datos",
          description:
            "Trabajo a medida en hospitality que abarca procesos PMS y analítica de datos, adaptado a la realidad de las operaciones diarias.",
          tags: ["PMS", "Analítica de datos", "Sistemas a medida"],
        },
      },
    },
    about: {
      eyebrow: "La fundadora",
      title: "Visión de negocio. Curiosidad técnica. Una mirada propia.",
      description:
        "Silvia Guerra fundó SG Digital Engineering en la intersección entre negocio y tecnología. Su experiencia en ambos ámbitos inspira un enfoque práctico: entender el objetivo, hacer que el sistema sea claro y construir solo lo que aporta valor.",
      founderRole: "Fundadora · SG Digital Engineering",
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
      privacy: "Esta vista previa no utiliza analítica, píxeles publicitarios ni cookies de seguimiento.",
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
      domainLabel: "Dominio previsto",
      privacy: "Privacidad desde el diseño · Sin scripts de seguimiento",
      backToTop: "Volver arriba",
    },
  },
};