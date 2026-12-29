// Projects of the portfolio, in the order they are shown. Each one is a card on the home page and,
// unless it has `href`, a page at /projects/<slug>/.
//
// Optional fields:
//   href       the card opens this address and the project has no page of its own
//   iframe     live preview of the site; without it, `image` is shown
//   sandbox    permissions of that iframe, when they are not the usual ones
//   cardTags   tags of the card, when they differ from the ones on the page
//   cover      figures for the top of the card, when there is neither site nor picture to show
//   costImage  picture for the "Impact" section of the page
//   gallery    phone screenshots shown on the page, each with its caption
export const projects = [
  {
    slug: 'geoda',
    title: { es: 'GEODA: Plataforma Académica UC', en: 'GEODA: UC Academic Operations Platform' },
    color: 'from-blue-600 to-indigo-500',
    cover: [
      { value: '25+', label: { es: 'apps internas', en: 'internal apps' } },
      { value: '7', label: { es: 'semanas', en: 'weeks' } },
      { value: '751', label: { es: 'commits', en: 'commits' } },
    ],
    tags: ['TypeScript', 'Alpine.js', 'Cloudflare Workers', 'D1', 'ExcelJS', 'Vitest', 'Playwright', 'Stryker', 'GitHub Actions'],
    cardTags: ['TypeScript', 'Cloudflare Workers', 'D1', 'Alpine.js', 'Vitest', 'Stryker'],
    summary: {
      es: 'Plataforma interna de la Vicerrectoría Académica UC construida en 7 semanas: más de 25 apps que reemplazan procesos manuales en Word, Excel y correo. Generador de resoluciones, planes de mejora, motor de procesos BPMN y creador de formularios, con permisos por rol en el servidor.',
      en: 'Internal platform for the UC Academic Vice-Rectorate, built in 7 weeks: 25+ apps replacing manual Word, Excel and email processes. Resolution generator, improvement plans, BPMN process engine and a form builder, with server-side role permissions.',
    },
    description: {
      es: 'Entre septiembre y octubre de 2026 construí GEODA (Gestión Operacional de la Dirección Académica), la plataforma web que digitaliza los procesos de la Vicerrectoría Académica de la UC. Partió con un solo problema, generar resoluciones de planes de estudio que se hacían a mano en Word y Excel, y creció a un ecosistema de más de 25 aplicaciones con control de acceso por rol, backend serverless en Cloudflare Workers + D1, motor de procesos y despliegue continuo. Usé IA como acelerador de desarrollo y mantuve las decisiones de producto y arquitectura.',
      en: 'Between September and October 2026 I built GEODA (Gestión Operacional de la Dirección Académica), the web platform that digitizes the processes of the UC Academic Vice-Rectorate. It started with a single problem, generating study-plan resolutions that were produced by hand in Word and Excel, and grew into an ecosystem of 25+ applications with role-based access control, a serverless Cloudflare Workers + D1 backend, a process engine and continuous deployment. I used AI as a development accelerator and kept the product and architecture decisions.',
    },
    metrics: [
      { value: '25+', label: { es: 'Apps en una plataforma', en: 'Apps in one platform' } },
      { value: '751', label: { es: 'Commits en 7 semanas', en: 'Commits in 7 weeks' } },
      { value: '113', label: { es: 'Pull requests', en: 'Pull requests' } },
    ],
    features: [
      {
        es: 'Generador de resoluciones: un formulario produce la resolución en Word y los 4 anexos en Excel desde las plantillas oficiales, 100% en el navegador',
        en: 'Resolution generator: one form produces the Word resolution and the 4 Excel annexes from the official templates, 100% in the browser',
      },
      {
        es: 'Explorador de resoluciones: grafo dirigido de correlatos con búsqueda, historial y propuesta del siguiente número',
        en: 'Resolution explorer: directed graph of correlates with search, history and next-number suggestion',
      },
      {
        es: 'Planes de mejora: KPIs, semáforo de estado, matriz de seguimiento, evidencias, importación desde Word y carta de cierre',
        en: 'Improvement plans: KPIs, status traffic light, tracking matrix, evidence, Word import and closing letter',
      },
      {
        es: 'Motor de procesos BPMN con editor visual de nodos (temporizador, decisión, paralelo), roles validados y guardado concurrente seguro',
        en: 'BPMN process engine with a visual node editor (timer, decision, parallel), validated roles and safe concurrent saves',
      },
      {
        es: 'Plataforma de formularios: creador con vista previa, publicación al backend con registro automático de app y permisos, y asistente de IA por pregunta',
        en: 'Form platform: builder with preview, backend publishing with automatic app and permission registration, and a per-question AI assistant',
      },
      {
        es: 'Herramientas de datos: Programas a TXT, carta de calendarización, catálogo Data y VIZ, Migra y backup, ApiDocs y calendario general',
        en: 'Data tools: Programs to TXT, scheduling letter, Data and VIZ catalog, Migrate and backup, ApiDocs and a general calendar',
      },
      {
        es: 'Registro único de apps anidables y permisos por rol y capacidad (ver, editar, responder, aprobar) aplicados en el servidor (401/403)',
        en: 'Single app registry with nestable apps and role/capability permissions (view, edit, respond, approve) enforced server-side (401/403)',
      },
      {
        es: 'Mutation testing con Stryker en módulos críticos, CI/CD por área, auditoría de dependencias y accesibilidad (skip link, foco visible, ARIA)',
        en: 'Stryker mutation testing on critical modules, per-area CI/CD, dependency audits and accessibility (skip link, focus-visible, ARIA)',
      },
    ],
  },
  {
    slug: 'neuralworks',
    title: { es: 'NeuralWorks — Fullstack POS', en: 'NeuralWorks — Fullstack POS' },
    color: 'from-pink-500 to-rose-500',
    tags: ['React Native', 'TypeScript', 'AWS', 'Tamagui', 'Docker', 'Expo'],
    cardTags: ['React Native', 'TypeScript', 'AWS', 'Tamagui'],
    image: '/projects/neural-app.png',
    costImage: '/projects/neural-costs.png',
    summary: {
      es: 'Fullstack engineer en NeuralWorks. Migré UI a Tamagui, construí módulo de inventario POS, optimicé infraestructura AWS/Docker y reduje costos de IA de >$200/mes a $0 con Cursor Rules.',
      en: 'Fullstack engineer at NeuralWorks. Migrated the UI to Tamagui, built the POS inventory module, optimized AWS/Docker infrastructure and cut AI costs from >$200/month to $0 with Cursor Rules.',
    },
    description: {
      es: 'Trabajé como Fullstack Software Engineer en el proyecto HOP de NeuralWorks, un Point of Sale (POS) para Tablets. Lideré la migración de la UI legacy de React Native Paper a Tamagui, diseñé e implementé el módulo completo de inventario (cliente + servidor), y optimicé la infraestructura cloud con AWS, SST y Docker. También implementé Cursor Rules que redujeron los costos de IA de >$200/mes a $0, y establecí flujos de Atomic PRs para eliminar cuellos de botella en el equipo.',
      en: 'Worked as a Fullstack Software Engineer on NeuralWorks internal HOP project, a Point of Sale (POS) for Tablets. Led the UI migration from legacy React Native Paper to Tamagui, designed and implemented the complete inventory module (client + server), and optimized cloud infrastructure with AWS, SST and Docker. Also implemented Cursor Rules that reduced AI costs from >$200/mo to $0, and established Atomic PR workflows to eliminate team bottlenecks.',
    },
    metrics: [
      { value: '$200→$0', label: { es: 'Costos IA/mes', en: 'AI costs/mo' } },
      { value: '500+', label: { es: 'Usuarios concurrentes', en: 'Concurrent users' } },
      { value: '7.2→5.9GB', label: { es: 'Swap de memoria', en: 'Memory swap' } },
    ],
    features: [
      {
        es: 'Migración UI de React Native Paper a Tamagui con Design Tokens',
        en: 'UI migration from React Native Paper to Tamagui with Design Tokens',
      },
      {
        es: 'Módulo Fullstack de control y edición de inventario (POS)',
        en: 'Fullstack inventory control and editing module (POS)',
      },
      {
        es: 'Infraestructura cloud con AWS, SST, Pulumi, Hono y Drizzle ORM',
        en: 'Cloud infrastructure with AWS, SST, Pulumi, Hono, and Drizzle ORM',
      },
      {
        es: 'Reducción de Swap de memoria de 7.28GB a 5.9GB con Docker',
        en: 'Memory Swap reduction from 7.28GB to 5.9GB with Docker',
      },
      {
        es: 'Implementación de Cursor Rules: costos IA de >$200/mes a $0',
        en: 'Cursor Rules implementation: AI costs from >$200/mo to $0',
      },
      {
        es: 'Transición a Atomic PRs para eliminar merge conflicts',
        en: 'Atomic PRs transition to eliminate merge conflicts',
      },
      {
        es: 'Componentes reutilizables, Custom Hooks y Zustand stores',
        en: 'Reusable components, Custom Hooks, and Zustand stores',
      },
      {
        es: 'Sistema de puntos, historial de compras y filtrado por email',
        en: 'Points system, purchase history, and email filtering',
      },
    ],
    testimonials: [
      {
        author: 'Sofía Schwarzenberg',
        role: 'Technical Product Manager @ NeuralWorks',
        text: {
          es: '"Emmanuel ha demostrado un muy buen desempeño durante su práctica. Trabaja con autonomía, entrega código de alta calidad y logra abordar tareas complejas. No se limita a implementar lo asignado: toma iniciativa para mejorar el código existente y crear componentes reutilizables que benefician a todo el equipo."',
          en: '"Emmanuel demonstrated very good performance during his internship. He works autonomously, delivers high-quality code, and tackles complex tasks. He does not limit himself to implementing what is assigned: he takes initiative to improve existing code and create reusable components that benefit the entire team."',
        },
      },
    ],
  },
  {
    slug: 'smartlokus',
    title: { es: 'Smartlokus: GIS para Minería', en: 'Smartlokus: GIS App for Mining' },
    color: 'from-orange-500 to-red-500',
    tags: ['React', 'TypeScript', 'GIS', 'Vite'],
    image: '/projects/smartlokus.png',
    imageAspect: '1599/728',
    summary: {
      es: 'App GIS para minería construida para Acofuz. Frontend desde cero con arquitectura extensible. Integración vía API con backend Python.',
      en: 'GIS app for mining built for Acofuz. Frontend scaffolded from scratch with extensible architecture. Python backend integration via API.',
    },
    description: {
      es: 'Aplicación GIS de visualización de datos geoespaciales construida para Acofuz, utilizada por Procel y Antofagasta Minerals. Frontend desarrollado desde cero con React, TypeScript y Vite, con arquitectura escalable y mantenible. Integración vía API con backend Python para procesamiento de datos geoespaciales.',
      en: 'GIS visualization app built for Acofuz, used by Procel and Antofagasta Minerals. Frontend built from scratch with React, TypeScript, and Vite, with scalable and maintainable architecture. API integration with Python backend for geospatial data processing.',
    },
    metrics: [
      { value: '100%', label: { es: 'Frontend desde cero', en: 'Scaffolded from scratch' } },
      { value: 'GIS', label: { es: 'Visualización minera', en: 'Mining visualization' } },
    ],
    features: [
      {
        es: 'Frontend scaffolded desde cero, escalable y mantenible',
        en: 'Frontend scaffolded from scratch, scalable and maintainable',
      },
      { es: 'Integración vía API con backend Python', en: 'API integration with Python backend' },
      {
        es: 'Comunicación constante con equipo backend para integraciones',
        en: 'Constant collaboration with backend team',
      },
      {
        es: 'Visualización de datos geoespaciales con mapas interactivos',
        en: 'Geospatial data visualization with interactive maps',
      },
      {
        es: 'Arquitectura extensible para nuevas funcionalidades',
        en: 'Extensible architecture for future features',
      },
    ],
    testimonials: [
      {
        author: 'Jorge Araneda',
        role: 'Tech Lead @ Gosocket / Co-Founder Acofuz',
        text: {
          es: '"Emma es de las personas que cuando conversas con él te das cuenta que vale la pena. Tiene un gran conocimiento pero comparte su conocimiento con el resto del equipo, enseñando de una manera agradable y clara. Es de las personas que dice que hará algo y realmente lo cumple."',
          en: '"Emma is one of those people that when you talk to him, you realize he is worth it. He has great knowledge but shares it with the rest of the team, teaching in a pleasant and clear way. He is the kind of person who says he will do something and actually does it."',
        },
      },
      {
        author: 'Compañero de equipo',
        role: 'Acofuz',
        text: {
          es: '"Trabajar en el frontend de Smartlokus fue muy fácil gracias a lo extensible y ordenado del código base, gracias a Emma."',
          en: '"Working on the Smartlokus frontend was very easy thanks to how extensible and clean the codebase was, thanks to Emma."',
        },
      },
    ],
  },
  {
    slug: 'loopaas',
    title: { es: 'Loopaas: Coevaluaciones Universitarias', en: 'Loopaas: Peer Evaluation Platform' },
    color: 'from-green-500 to-teal-500',
    tags: ['Next.js', 'React', 'PostgreSQL', 'Supabase', 'Auth0'],
    iframe: 'https://idsapp.vercel.app/',
    summary: {
      es: 'Plataforma de coevaluaciones con asistencia QR, SSO, evaluaciones anónimas entre pares e informes de notas. Reemplazó Google Forms + GScript que saturaba PCs con 16GB RAM.',
      en: 'Peer evaluation platform with QR attendance, SSO, anonymous peer reviews, and grade reports. Replaced Google Forms + GScript that saturated PCs with 16GB RAM.',
    },
    description: {
      es: 'Plataforma de coevaluaciones universitarias. Los estudiantes se evalúan entre sí de forma anónima con criterios personalizables. Incluye control de asistencia por QR, SSO con Supabase y Auth0, informes de notas descargables y SEO optimizado. Originalmente era un Google Form cuyo procesamiento con GScript saturaba cualquier PC, incluso con 16 GB de RAM. Construido con Next.js, React, PostgreSQL, Supabase y Auth0.',
      en: 'Peer evaluation platform. Students evaluate each other anonymously with customizable criteria. Includes QR attendance tracking, SSO with Supabase and Auth0, downloadable grade reports, and SEO optimization. Originally a Google Form whose GScript processing saturated any PC, even with 16 GB of RAM. Built with Next.js, React, PostgreSQL, Supabase, and Auth0.',
    },
    metrics: [
      { value: '1,500+', label: { es: 'Estudiantes', en: 'Students' } },
      { value: '60%', label: { es: 'Menos tiempo corrección', en: 'Less grading time' } },
      { value: '16GB', label: { es: 'RAM ya no satura', en: 'RAM no longer saturated' } },
    ],
    features: [
      { es: 'Evaluaciones peer-to-peer anónimas', en: 'Anonymous peer-to-peer evaluations' },
      {
        es: 'Crear, editar y eliminar criterios y sus porcentajes',
        en: 'Create, edit, and delete criteria with custom percentages',
      },
      { es: 'Control de asistencia por escaneo QR', en: 'QR code attendance tracking' },
      { es: 'SSO con Supabase y Auth0', en: 'SSO with Supabase and Auth0' },
      { es: 'Generación de informes de notas descargables', en: 'Grade report generation' },
      { es: 'SEO optimizado', en: 'SEO optimized' },
      { es: 'Dashboard en tiempo real para profesores', en: 'Real-time dashboard for professors' },
      {
        es: 'Reemplazo de Google Forms + GScript que saturaba PCs con 16 GB RAM',
        en: 'Replaced Google Forms + GScript that saturated PCs with 16 GB RAM',
      },
    ],
    links: [
      { label: { es: 'Web →', en: 'Web →' }, url: 'https://idsapp.vercel.app/' },
    ],
  },
  {
    slug: 'score-mobile',
    title: { es: 'Score Mobile: Encuestas en Terreno', en: 'Score Mobile: Field Surveys' },
    color: 'from-yellow-400 to-amber-500',
    tags: ['Expo', 'React Native', 'TypeScript', 'Tamagui', 'SQLite', 'Jest', 'Playwright'],
    cardTags: ['Expo', 'React Native', 'TypeScript', 'Tamagui', 'SQLite'],
    image: '/projects/score-mobile/cover.jpg',
    summary: {
      es: 'App para levantar datos en locales que venden Score Energy Drink: encuestas, fotos y puntos, también sin conexión. Proyecto de título en equipo; fui el arquitecto de software.',
      en: 'App to collect data in stores that sell Score Energy Drink: surveys, photos and points, offline too. Capstone project built as a team; I was the software architect.',
    },
    description: {
      es: 'App para quienes visitan almacenes y minimarkets y registran el stock, el precio y la exhibición de Score Energy Drink. Cada visita suma puntos. Si no hay señal, las respuestas quedan guardadas en el teléfono y se envían solas cuando vuelve la conexión. La hicimos en equipo como proyecto de título en la Pontificia Universidad Católica de Chile, donde fui el arquitecto de software.',
      en: 'App for people who visit grocery stores and minimarkets and record the stock, price and display of Score Energy Drink. Every visit earns points. With no signal, the answers stay saved on the phone and are sent on their own once the connection is back. We built it as a team as our capstone project at Pontificia Universidad Católica de Chile, where I was the software architect.',
    },
    gallery: [
      {
        image: '/projects/score-mobile/home.webp',
        caption: { es: 'Encuestas asignadas y puntos', en: 'Assigned surveys and points' },
      },
      {
        image: '/projects/score-mobile/question.webp',
        caption: { es: 'Una pregunta a la vez', en: 'One question at a time' },
      },
      {
        image: '/projects/score-mobile/offline.webp',
        caption: { es: 'Sin señal, todo queda guardado', en: 'With no signal, everything is saved' },
      },
      {
        image: '/projects/score-mobile/points.webp',
        caption: { es: 'Puntos por cada visita', en: 'Points for every visit' },
      },
    ],
    features: [
      {
        es: 'Funciona sin conexión: guarda las respuestas en el teléfono y las envía al volver la señal, sin duplicarlas',
        en: 'Works offline: it saves the answers on the phone and sends them when the signal is back, with no duplicates',
      },
      {
        es: 'Diez tipos de pregunta, entre ellos precio, foto, escala y catálogo, con preguntas que dependen de otra respuesta',
        en: 'Ten question types, such as price, photo, scale and catalog, with questions that depend on another answer',
      },
      {
        es: 'Registro del local con su ubicación y resumen para revisar antes de enviar',
        en: 'Store details with its location, and a summary to review before sending',
      },
      {
        es: 'Puntos por cada levantamiento e historial de lo enviado',
        en: 'Points for every survey sent and a history of past ones',
      },
      {
        es: 'Sistema de diseño propio con Tamagui y los colores de la marca',
        en: 'Its own design system with Tamagui and the brand colors',
      },
      {
        es: 'Pruebas primero: unitarias con Jest y del flujo completo con Playwright',
        en: 'Tests first: unit tests with Jest and full-flow tests with Playwright',
      },
    ],
  },
  {
    slug: 'kalmate',
    title: { es: 'Kalmate: Terminal Financiera', en: 'Kalmate: Financial Terminal' },
    color: 'from-blue-500 to-cyan-500',
    tags: ['Nuxt 3', 'Vue', 'TypeScript', 'Yahoo Finance', 'TradingView'],
    cardTags: ['Nuxt 3', 'Vue', 'TypeScript', 'Yahoo Finance'],
    iframe: 'https://kalmate.pages.dev',
    summary: {
      es: 'Terminal financiera estilo Bloomberg con datos de mercado en tiempo real vía Yahoo Finance API, construido con Nuxt 3 y TradingView charts.',
      en: 'Bloomberg-style financial terminal with real-time market data via Yahoo Finance API, built with Nuxt 3 and TradingView charts.',
    },
    description: {
      es: 'Terminal financiera estilo Bloomberg con datos de mercado en tiempo real vía Yahoo Finance API. Construido con Nuxt 3, Vue 3, TypeScript y TradingView charts. Dashboard categorizado (Equities, Forex, Bonds, Commodities, Crypto), portafolio con P&L, alertas inteligentes con notificaciones del navegador, screener con filtros y presets, noticias financieras, y pipeline visual de nodos para análisis de datos (Filtro de Kalman, SMA, RSI, EMA, Forecast). Cacheo inteligente del servidor y atajos de teclado para navegación eficiente. Sin necesidad de API keys.',
      en: 'Bloomberg-style financial terminal with real-time market data via Yahoo Finance API. Built with Nuxt 3, Vue 3, TypeScript, and TradingView charts. Categorized dashboard (Equities, Forex, Bonds, Commodities, Crypto), portfolio with P&L tracking, smart alerts with browser notifications, screener with filters and presets, financial news, and a visual node pipeline for data analysis (Kalman Filter, SMA, RSI, EMA, Forecast). Intelligent server caching and keyboard shortcuts for efficient navigation. No API keys required.',
    },
    metrics: [
      { value: '6', label: { es: 'Mercados en vivo', en: 'Live markets' } },
      { value: '30s', label: { es: 'Cache de quotes', en: 'Quote cache' } },
      { value: '0', label: { es: 'API keys necesarias', en: 'API keys needed' } },
    ],
    features: [
      {
        es: 'Datos de mercado en tiempo real vía Yahoo Finance API',
        en: 'Real-time market data via Yahoo Finance API',
      },
      {
        es: 'Dashboard categorizado: Equities, Forex, Bonds, Commodities, Crypto',
        en: 'Categorized dashboard: Equities, Forex, Bonds, Commodities, Crypto',
      },
      { es: 'Portafolio con seguimiento de P&L', en: 'Portfolio with P&L tracking' },
      {
        es: 'Alertas inteligentes con notificaciones del navegador',
        en: 'Smart alerts with browser notifications',
      },
      {
        es: 'Screener con filtros, presets y ordenamiento',
        en: 'Screener with filters, presets, and sorting',
      },
      { es: 'Noticias financieras integradas', en: 'Integrated financial news' },
      {
        es: 'Cacheo inteligente del servidor (30s quotes, 5min history)',
        en: 'Intelligent server caching (30s quotes, 5min history)',
      },
      {
        es: 'Atajos de teclado para navegación eficiente',
        en: 'Keyboard shortcuts for efficient navigation',
      },
      {
        es: 'Pipeline visual de nodos: conecta inputs (Symbol, Currency, Price Feed) con procesadores (Kalman Filter, SMA, RSI, EMA, Forecast) y outputs (Chart, Alert, Telegram, Email)',
        en: 'Automated visual data pipeline: connect inputs (Symbol, Currency, Price Feed) with processors (Kalman Filter, SMA, RSI, EMA, Forecast) and outputs (Chart, Alert, Telegram, Email)',
      },
      {
        es: 'Ejecución DAG con orden topológico y caché inteligente por nodo',
        en: 'DAG execution engine with topological ordering and per-node caching',
      },
    ],
    links: [
      { label: { es: 'Web →', en: 'Web →' }, url: 'https://kalmate.pages.dev' },
    ],
  },
  {
    slug: 'arby',
    title: { es: 'Arby: Agente IA Autónomo', en: 'Arby: Autonomous AI Agent' },
    color: 'from-purple-500 to-pink-500',
    tags: ['OpenCode', 'Python', 'LLM', 'Gemini', 'Whisper', 'Telegram Bot', 'Oracle Cloud', 'Multi-Tenant', 'Sandboxing'],
    cardTags: ['OpenCode', 'Python', 'LLM', 'Gemini', 'Whisper', 'Telegram', 'Oracle Cloud', 'Multi-Tenant', 'Sandboxing'],
    iframe: 'https://arbybot.pages.dev',
    summary: {
      es: 'Tu propio Jarvis en el celular: habla mientras conduces o viajas y construye productos reales. Voz, visión, Telegram. Potenciado por OpenCode, Gemini, Whisper.',
      en: 'Your own Jarvis in your phone: talk while driving or traveling and it builds real products. Voice, vision, Telegram. Powered by OpenCode, Gemini, Whisper.',
    },
    description: {
      es: 'Tu propio Jarvis en el celular. Háblale mientras conduces o viajas y te construye productos reales: páginas web, automatizaciones, APIs, bots. Arby escucha por voz (Whisper), ve imágenes (Gemini) y ejecuta código (OpenCode) en entornos aislados por usuario. Multi-tenant con sandboxing en Oracle Cloud. Diseñado para escalar con modelo freemium.',
      en: 'Your own Jarvis in your phone. Talk while driving or traveling and it builds real products: websites, automations, APIs, bots. Arby listens by voice (Whisper), sees images (Gemini), and executes code (OpenCode) in per-user sandboxed environments. Multi-tenant with sandboxing on Oracle Cloud. Designed to scale with a freemium model.',
    },
    metrics: [
      { value: '10+', label: { es: 'Usuarios activos', en: 'Active users' } },
      {
        value: '4',
        label: { es: 'Canales (web/telegram/voz/img)', en: 'Channels (web/telegram/voice/img)' },
      },
      { value: '$0', label: { es: 'Costo operacional', en: 'Operating cost' } },
    ],
    features: [
      {
        es: 'Agente IA autónomo con interfaz web, Telegram, voz y visión',
        en: 'Autonomous AI agent with web, Telegram, voice, and vision interfaces',
      },
      {
        es: 'Arquitectura multi-tenant en Oracle Cloud con aislamiento de código',
        en: 'Multi-tenant architecture on Oracle Cloud with code isolation',
      },
      {
        es: 'Generación y modificación de código por usuario mediante OpenCode',
        en: 'Per-user code generation and modification via OpenCode',
      },
      { es: 'Procesamiento de imágenes con Gemini API', en: 'Image processing with Gemini API' },
      {
        es: 'Transcripción de voz con Whisper para entrada manos libres',
        en: 'Voice transcription with Whisper for hands-free input',
      },
      {
        es: 'Ejecución autónoma de tareas: crear, modificar y desplegar código',
        en: 'Autonomous task execution: create, modify, and deploy code',
      },
      {
        es: 'Base de datos y sesiones aisladas por tenant',
        en: 'Isolated databases and sessions per tenant',
      },
      {
        es: 'Límite de mensajes inteligente para escalar a modelo de pago',
        en: 'Smart message limits for paid tier scalability',
      },
    ],
    links: [
      { label: { es: 'Web →', en: 'Web →' }, url: 'https://arbybot.pages.dev' },
    ],
  },
  {
    slug: 'buscacursos-uc',
    title: { es: 'Buscacursos UC: Extensión para Claude', en: 'Buscacursos UC: Extension for Claude' },
    color: 'from-teal-600 to-emerald-500',
    tags: ['Python', 'MCP', 'Claude', 'Web scraping', 'SQL', 'GitHub Actions'],
    iframe: 'https://norambuena.org/get-buscacursos-uc/',
    // Same domain as the portfolio: without allow-same-origin it stays isolated.
    sandbox: 'allow-scripts',
    // Only for sharing the page: the header shows the live site.
    image: '/buscacursos-dl/tutorial/paso-0.png',
    summary: {
      es: 'Extensión para preguntarle a Claude por los ramos de la UC: secciones, horarios, vacantes, requisitos y programas. Trae una copia de más de 43 mil ramos del catálogo.',
      en: 'Extension to ask Claude about UC courses: sections, schedules, seats, requirements and syllabi. It ships with a copy of 43,000+ courses from the catalog.',
    },
    description: {
      es: 'Extensión de código abierto para preguntarle a Claude, en lenguaje natural, por los ramos de la UC: qué secciones hay, a qué hora, con cuántas vacantes y qué requisitos piden. Consulta Buscacursos y Catálogo UC en vivo, y trae una copia de más de 43 mil ramos para responder al instante preguntas sobre todo el catálogo, como qué ramos piden Cálculo I. Se construye sobre buscacursos-dl, el scraper creado por Martín Andrighetti.',
      en: 'Open source extension to ask Claude, in plain language, about UC courses: which sections there are, at what time, how many seats are left and what they require. It queries Buscacursos and Catálogo UC live, and ships with a copy of 43,000+ courses to instantly answer questions about the whole catalog, such as which courses require Calculus I. It is built on buscacursos-dl, the scraper created by Martín Andrighetti.',
    },
    metrics: [
      { value: '43K+', label: { es: 'Ramos del catálogo', en: 'Courses in the catalog' } },
      { value: '14K+', label: { es: 'Programas de curso', en: 'Course syllabi' } },
      { value: '3', label: { es: 'Sistemas operativos', en: 'Operating systems' } },
    ],
    features: [
      {
        es: 'Servidor MCP propio que conecta a Claude con Buscacursos y Catálogo UC',
        en: 'Custom MCP server that connects Claude to Buscacursos and Catálogo UC',
      },
      {
        es: 'Secciones, profesores, horarios, salas y vacantes, leídos en vivo',
        en: 'Sections, professors, schedules, rooms and seats, read live',
      },
      {
        es: 'Preguntas sobre todo el catálogo con SQL de solo lectura, por ejemplo qué ramos abre un curso',
        en: 'Questions about the whole catalog with read-only SQL, such as which courses a class opens',
      },
      {
        es: 'Se instala en Claude Desktop con un archivo que ya trae Python y sus dependencias',
        en: 'Installs in Claude Desktop from one file that already includes Python and its dependencies',
      },
      {
        es: 'Instalación probada de forma automática en Windows, macOS y Linux',
        en: 'Installation tested automatically on Windows, macOS and Linux',
      },
      {
        es: 'Revisa una vez al día si hay una versión nueva y se actualiza sola',
        en: 'Checks for a new version once a day and updates itself',
      },
    ],
    links: [
      { label: { es: 'Descargar →', en: 'Download →' }, url: 'https://norambuena.org/get-buscacursos-uc/' },
      { label: { es: 'Código →', en: 'Code →' }, url: 'https://github.com/eanorambuena/buscacursos-dl' },
    ],
  },
  {
    slug: 'safe-and-found',
    title: { es: 'Safe & Found: Ubicación Familiar', en: 'Safe & Found: Family Location' },
    color: 'from-red-500 to-orange-500',
    tags: ['Expo', 'TypeScript', 'Kotlin', 'MapLibre', 'Cloudflare Workers'],
    iframe: 'https://norambuena.org/safeAndFound/',
    // Same domain as the portfolio: without allow-same-origin it stays isolated.
    sandbox: 'allow-scripts',
    href: 'https://norambuena.org/safeAndFound/',
    summary: {
      es: 'App Android para que una familia vea dónde está cada uno y pida ayuda con un toque. Ubicación cifrada de extremo a extremo.',
      en: 'Android app for a family to see where everyone is and ask for help with one tap. End-to-end encrypted location.',
    },
  },
]
