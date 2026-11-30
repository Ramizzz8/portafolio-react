// Los textos traducibles van como { es, en }; Projects.jsx elige según el idioma activo.
// `cover`: portada diseñada (opcional). Si no hay, se genera una a partir de `image`.

export const featuredProjects = [
  {
    id: 1,
    title: 'Novacapital SAS',
    tagline: {
      es: 'Créditos por libranza',
      en: 'Payroll-deduction loans',
    },
    description: {
      es: 'Plataforma web de créditos por libranza para pensionados y empleados públicos. Incluye simulador de cuotas, gestión de solicitudes y clientes, reportes y un panel de administración con autenticación por roles.',
      en: 'Web platform for payroll-deduction loans aimed at retirees and public employees. Includes a payment simulator, application and client management, reports and an admin panel with role-based authentication.',
    },
    technologies: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image: 'images/novacapital-cover.webp',
    cover: true,
    imagePosition: 'left center',
    github: 'https://github.com/Ramizzz8/Novacapital-SAS',
    live: 'https://novacapital.andresrami.com',
    color: '#e63946',
  },
  {
    id: 2,
    title: 'Moves Location',
    tagline: {
      es: 'Gestión migratoria digital',
      en: 'Digital immigration management',
    },
    description: {
      es: 'Plataforma web para la gestión de procesos migratorios. Permite a usuarios subir y administrar sus documentos, con un panel de administración para seguimiento de casos y validación documental.',
      en: 'Web platform for managing immigration processes. Users can upload and manage their documents, with an admin panel for case tracking and document validation.',
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask'],
    image: 'images/moves-location.webp',
    github: 'https://github.com/Ramizzz8/Moves-Location',
    live: 'https://moves.andresrami.com',
    color: '#3a86ff',
  },
  {
    id: 11,
    title: 'GEOFORA',
    tagline: {
      es: 'El mundo, país a país · Proyecto Intermodular',
      en: 'The world, country by country · Final-year project',
    },
    description: {
      es: 'Globo terráqueo 3D interactivo en el que cada país se tiñe según sus noticias de las últimas 24 horas. Al pulsar un país se abre su ficha: datos básicos, noticias de sus medios traducidas al español, su música, su cultura y una galería de fotos.',
      en: 'Interactive 3D globe where each country is shaded by its news from the last 24 hours. Clicking a country opens its page: key facts, news from its own media translated into Spanish, its music, its culture and a photo gallery.',
    },
    technologies: ['React', 'Three.js', 'Python', 'FastAPI', 'SQLite', 'Docker'],
    image: 'images/proyectos/geofora.webp',
    github: 'https://github.com/Ramizzz8/geofora',
    live: 'https://geofora.andresrami.com',
    color: '#f59e0b',
  },
  {
    id: 12,
    title: 'ATTENT',
    tagline: {
      es: 'Incidencias que se adaptan a cada sector',
      en: 'Ticketing that adapts to each industry',
    },
    description: {
      es: 'Plataforma multiempresa de incidencias en la que el sector cambia las reglas: un taller envía presupuestos que el cliente aprueba, un administrador de fincas detecta avisos repetidos entre vecinos y un equipo de soporte prioriza por impacto y urgencia. Los clientes entran sin contraseña y el panel se actualiza en tiempo real.',
      en: 'Multi-tenant ticketing platform where the industry changes the rules: a garage sends quotes the customer approves, a property manager detects duplicate reports from neighbours and an IT team prioritises by impact and urgency. Customers sign in without a password and the panel updates in real time.',
    },
    technologies: ['Laravel', 'PHP', 'React', 'TypeScript', 'Inertia', 'WebSockets', 'Docker'],
    image: 'images/proyectos/attent.webp',
    github: 'https://github.com/Ramizzz8/attent',
    live: 'https://attent.andresrami.com',
    color: '#4f46e5',
  },
  {
    id: 13,
    title: 'Foodit',
    tagline: {
      es: 'De la receta al tique',
      en: 'From recipe to receipt',
    },
    description: {
      es: 'Planificador de comidas para una persona con precios reales de Mercadona: cada receta sabe lo que cuesta por ración y sus calorías, la semana se cuadra con tu objetivo y tu presupuesto, y la lista de la compra sale en envases reales ordenados por pasillos. Al registrarte responde cuatro preguntas y te propone tu primera semana.',
      en: 'Meal planner for one person with real Mercadona prices: every recipe knows its cost and calories per serving, the week is balanced against your goal and budget, and the shopping list comes out in real packages sorted by aisle. When you sign up it asks four questions and proposes your first week.',
    },
    technologies: ['Laravel', 'PHP', 'React', 'TypeScript', 'Inertia', 'SQLite', 'Docker'],
    image: 'images/proyectos/foodit.webp',
    github: 'https://github.com/Ramizzz8/foodit',
    live: 'https://foodit.andresrami.com',
    color: '#7d0c14',
  },
  {
    id: 14,
    title: 'Countit',
    tagline: {
      es: 'Tu dinero, por fin legible',
      en: 'Your money, finally readable',
    },
    description: {
      es: 'Finanzas personales sin conectar el banco: subes el extracto en CSV o Excel y Countit lo categoriza solo, cuadra los saldos con los del banco y te enseña a dónde va tu dinero en un panel financiero. Calcula tu inflación real con el IPC del INE y valora tus inversiones con precios de mercado y el cambio del BCE. La portada muestra el año de ejemplo como una ciudad en 3D.',
      en: 'Personal finance without connecting your bank: you upload your statement as CSV or Excel and Countit categorises it, matches the balances with the bank’s and shows where your money goes on a financial dashboard. It works out your real inflation with Spain’s official CPI and values your investments with market prices and ECB exchange rates. The home page shows the sample year as a 3D city.',
    },
    technologies: ['Laravel', 'PHP', 'React', 'TypeScript', 'ECharts', 'Three.js', 'Docker'],
    image: 'images/proyectos/countit.webp',
    github: 'https://github.com/Ramizzz8/countit',
    live: 'https://countit.andresrami.com',
    color: '#4a8ad6',
  },
  {
    id: 3,
    title: 'INMOIT',
    tagline: {
      es: 'Inmobiliaria de barrio en Valencia, con mapa y panel de agentes',
      en: 'Neighbourhood estate agency in Valencia, with map and agent panel',
    },
    description: {
      es: 'Web de una inmobiliaria ficticia de Valencia: catálogo con mapa sincronizado, fichas con la cuota de hipoteca calculada con el Euríbor del BCE, visitas reservadas en la agenda real de cada agente, tasador por pasos con los precios del barrio y un panel privado para gestionar visitas, vendedores y viviendas.',
      en: 'Website for a fictional Valencia estate agency: catalogue with a synced map, listings with the mortgage payment worked out from the ECB Euribor, viewings booked straight into each agent’s real calendar, a step-by-step valuation tool using local prices and a private panel to manage viewings, sellers and listings.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MySQL', 'Tailwind CSS', 'Motion', 'MapLibre'],
    image: 'images/proyectos/inmoit.webp',
    github: 'https://github.com/Ramizzz8/inmoit',
    live: 'https://inmoit.andresrami.com',
    color: '#1e4b8f',
  },
  {
    id: 4,
    title: 'Laboratorio de IA local',
    tagline: {
      es: 'Chat, búsqueda semántica y RAG en local',
      en: 'Local chat, semantic search and RAG',
    },
    description: {
      es: 'Aplicación con tres herramientas de IA que se ejecutan en el propio equipo: chat con un modelo de lenguaje en streaming, buscador semántico sobre apuntes con embeddings y ChromaDB que responde citando fuentes (RAG) y un saneador de transcripciones.',
      en: 'App with three AI tools running entirely on your own machine: a streaming chat with a language model, a semantic search engine over notes using embeddings and ChromaDB that answers with cited sources (RAG), and a transcript cleaner.',
    },
    technologies: ['Python', 'Flask', 'Ollama', 'ChromaDB', 'JavaScript'],
    image: 'images/proyectos/laboratorio-ia.webp',
    github: 'https://github.com/Ramizzz8/laboratorio-ia-local',
    live: null,
    color: '#8b5cf6',
  },
]

export const otherProjects = [
  {
    id: 10,
    title: 'Brújula de temas',
    tagline: {
      es: 'Detección de temas por voz con embeddings',
      en: 'Voice topic detection with embeddings',
    },
    description: {
      es: 'Escucha lo que dices (o lo que escribes) y una aguja apunta en tiempo real al tema del que estás hablando. Una gráfica marca cada cambio de tema a lo largo de la conversación. El modelo de lenguaje se ejecuta en el propio navegador.',
      en: 'It listens to what you say (or type) and a needle points in real time to the topic you are talking about. A chart marks every change of topic along the conversation. The language model runs right in the browser.',
    },
    technologies: ['JavaScript', 'Canvas', 'Transformers.js', 'Web Speech API', 'PHP', 'Ollama'],
    image: 'images/proyectos/brujula-temas.webp',
    github: 'https://github.com/Ramizzz8/portafolio-react/tree/main/public/demos/brujula-temas',
    live: '/demos/brujula-temas/',
    color: '#4a90d9',
  },
  {
    id: 5,
    title: 'Intérprete Python web',
    description: {
      es: 'Editor y terminal de Python en el navegador. Ejecuta cada programa en un proceso aislado con límite de tiempo y simula las entradas de input().',
      en: 'Python editor and terminal in the browser. Runs each program in an isolated process with a time limit and simulates input() entries.',
    },
    technologies: ['Python', 'Flask', 'JavaScript'],
    image: 'images/proyectos/interprete-python.webp',
    github: 'https://github.com/Ramizzz8/interprete-python-web',
    live: null,
    color: '#22c55e',
  },
  {
    id: 6,
    title: 'Simulación de personajes',
    description: {
      es: 'Agentes autónomos con movimiento trigonométrico, rebotes y colisiones. La física está escrita en Python (API Flask) y en JavaScript con Canvas.',
      en: 'Autonomous agents with trigonometric movement, bounces and collisions. The physics is written in Python (Flask API) and in JavaScript with Canvas.',
    },
    technologies: ['Python', 'Flask', 'JavaScript', 'Canvas'],
    image: 'images/proyectos/simulacion-npcs.webp',
    github: 'https://github.com/Ramizzz8/simulacion-npcs',
    live: 'https://ramizzz8.github.io/simulacion-npcs/',
    color: '#2dd4bf',
  },
  {
    id: 7,
    title: 'Sudoku · Backtracking',
    description: {
      es: 'Sudoku jugable con generador propio por backtracking que garantiza solución única. Tres niveles, notas a lápiz, pistas y deshacer.',
      en: 'Playable sudoku with a custom backtracking generator that guarantees a unique solution. Three levels, pencil notes, hints and undo.',
    },
    technologies: ['Python', 'Flask', 'JavaScript'],
    image: 'images/proyectos/sudoku.webp',
    github: 'https://github.com/Ramizzz8/sudoku-backtracking',
    live: 'https://ramizzz8.github.io/sudoku-backtracking/',
    color: '#6d5df6',
  },
  {
    id: 8,
    title: 'PhotoStudio Lite',
    description: {
      es: 'Editor de dibujo en el navegador: pinceles, formas, bote de pintura, cuentagotas, texto, filtros y deshacer. Hecho con la API de Canvas, sin librerías.',
      en: 'In-browser drawing editor: brushes, shapes, paint bucket, eyedropper, text, filters and undo. Built with the Canvas API, no libraries.',
    },
    technologies: ['JavaScript', 'Canvas', 'CSS'],
    image: 'images/proyectos/photostudio.webp',
    github: 'https://github.com/Ramizzz8/photostudio-lite',
    live: 'https://ramizzz8.github.io/photostudio-lite/',
    color: '#a78bfa',
  },
  {
    id: 9,
    title: 'Microtienda',
    description: {
      es: 'Tienda online de estilo cartoon con catálogo desde MySQL, carrito persistente y pedidos guardados en una transacción con precios validados en el servidor.',
      en: 'Cartoon-style online shop with a MySQL catalogue, persistent cart and orders saved in a transaction with server-validated prices.',
    },
    technologies: ['PHP', 'MySQL', 'JavaScript'],
    image: 'images/proyectos/microtienda.webp',
    github: 'https://github.com/Ramizzz8/microtienda',
    live: null,
    color: '#ff914d',
  },
]
