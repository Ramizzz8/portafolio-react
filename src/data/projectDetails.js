// Información ampliada de los proyectos destacados, mostrada en la ventana de detalle.
// Las claves coinciden con el `id` de featuredProjects (src/data/projects.js).
// Cada idioma tiene: resumen (párrafos), funciones (lista) y tecnico (lista).
// `galeria` son imágenes extra además de la portada.

export const projectDetails = {
  1: {
    video: 'videos/novacapital.mp4',
    previa: 'videos/novacapital-previa.mp4',
    poster: 'images/novacapital-cover.webp',
    galeria: [],
    es: {
      resumen: [
        'Plataforma web desarrollada para Novacapital SAS, una empresa de créditos por libranza dirigidos a pensionados y empleados públicos. Digitaliza todo el ciclo de originación del crédito: desde que el cliente simula su cuota hasta que el préstamo se aprueba y se hace seguimiento.',
        'La aplicación tiene tres tipos de usuario con su propio panel: el cliente, que solicita y consulta sus créditos; el asesor, que acompaña a sus clientes asignados; y el administrador, que gestiona toda la operación.',
      ],
      funciones: [
        'Simulador de cuotas en la página de inicio',
        'Registro de clientes y solicitud de préstamo en 4 pasos: datos personales, laborales, del préstamo y documentos',
        'Paneles independientes para cliente, asesor y administrador',
        'Panel de administración con indicadores, clientes, solicitudes, préstamos y asesores',
        'Asignación de asesores a clientes y notificaciones internas',
        'Cambio de estado de cada solicitud: solicitado, en revisión, aprobado…',
        'Reportes con exportación a CSV de clientes, préstamos y cartera',
        'Recuperación de contraseña con enlace temporal',
      ],
      tecnico: [
        'Contraseñas cifradas con bcrypt y control de acceso por rol mediante decoradores de Flask',
        'Consultas parametrizadas a MySQL para evitar la inyección SQL',
        'Subida de documentos con validación de extensión, servidos solo a través de rutas autenticadas',
        'Registro de auditoría en formato JSONL (inicios de sesión, acciones de administración y préstamos) consultable desde el panel',
        'Configuración separada del código mediante variables de entorno',
      ],
    },
    en: {
      resumen: [
        'Web platform built for Novacapital SAS, a company that offers payroll-deduction loans to retirees and public employees. It digitalises the whole loan origination cycle: from the moment the client simulates their payment until the loan is approved and followed up.',
        'The app has three user types, each with its own panel: the client, who applies for and checks their loans; the advisor, who supports their assigned clients; and the administrator, who manages the whole operation.',
      ],
      funciones: [
        'Payment simulator on the home page',
        'Client sign-up and a 4-step loan application: personal, employment, loan and document details',
        'Separate panels for clients, advisors and administrators',
        'Admin panel with KPIs, clients, applications, loans and advisors',
        'Advisor assignment and internal notifications',
        'Status changes for each application: requested, under review, approved…',
        'Reports with CSV export of clients, loans and portfolio',
        'Password recovery with a time-limited link',
      ],
      tecnico: [
        'Passwords hashed with bcrypt and role-based access control with Flask decorators',
        'Parameterised MySQL queries to prevent SQL injection',
        'Document uploads with extension validation, served only through authenticated routes',
        'JSONL audit log (logins, admin actions and loans) viewable from the admin panel',
        'Configuration kept out of the code through environment variables',
      ],
    },
  },

  2: {
    video: 'videos/moves.mp4',
    previa: 'videos/moves-previa.mp4',
    poster: 'images/moves-location.webp',
    galeria: [],
    es: {
      resumen: [
        'Plataforma web para Moves Location, una empresa de gestiones migratorias en España. Centraliza la relación con cada cliente: el cliente se registra, sube su documentación y sigue el estado de su trámite, mientras el equipo gestiona los casos desde un panel interno.',
        'Cada cliente tiene asignado un asesor con el que puede comunicarse desde la propia plataforma, y toda su documentación queda en un único sitio.',
      ],
      funciones: [
        'Registro e inicio de sesión de clientes',
        'Panel del cliente con el estado de su trámite y sus documentos',
        'Subida de documentos con validación de formato',
        'Panel de administración: alta de asesores y asignación de un asesor a cada cliente',
        'Cambio de estado de cada trámite y de cada documento',
        'Mensajería interna entre el cliente y su asesor',
        'Formulario de contacto que envía un correo al equipo',
      ],
      tecnico: [
        'Flask con SQLAlchemy (ORM) sobre MySQL, y SQLite para desarrollo local',
        'Modelos relacionados de usuarios, asesores y mensajes con claves ajenas',
        'Envío de correos con Flask-Mail y configuración por variables de entorno (.env)',
        'Batería de 21 tests automáticos con pytest: autenticación, modelos, administración, subidas y validaciones',
        'Preparado para producción con Gunicorn',
      ],
    },
    en: {
      resumen: [
        'Web platform for Moves Location, an immigration services company in Spain. It centralises the relationship with each client: the client signs up, uploads their documents and follows the status of their case, while the team manages cases from an internal panel.',
        'Each client has an assigned advisor they can talk to from within the platform, and all their documents are kept in one place.',
      ],
      funciones: [
        'Client sign-up and login',
        'Client panel with the status of their case and documents',
        'Document uploads with format validation',
        'Admin panel: create advisors and assign one to each client',
        'Status changes for each case and each document',
        'Internal messaging between the client and their advisor',
        'Contact form that emails the team',
      ],
      tecnico: [
        'Flask with SQLAlchemy (ORM) on MySQL, and SQLite for local development',
        'Related models for users, advisors and messages with foreign keys',
        'Emails sent with Flask-Mail and configuration through environment variables (.env)',
        'Suite of 21 automated tests with pytest: authentication, models, admin, uploads and validation',
        'Production-ready with Gunicorn',
      ],
    },
  },

  11: {
    video: 'videos/geofora.mp4',
    previa: 'videos/geofora-previa.mp4',
    poster: 'images/proyectos/geofora.webp',
    galeria: [],
    es: {
      resumen: [
        'GEOFORA presenta el mundo como un globo 3D interactivo que funciona como mapa de calor: cada país se tiñe según el número de noticias que ha generado en las últimas 24 horas, así que se ve de un vistazo dónde está pasando algo.',
        'Al pulsar cualquier país se abre un panel con sus datos básicos, sus últimas noticias con fotografía, la música que se escucha allí, un resumen de su cultura y una galería de fotos. Todo en español y con una dirección propia que se puede compartir (/pais/japon).',
        'Es mi Proyecto Intermodular de 2.º de DAW: reúne cliente, servidor, bases de datos, diseño de interfaces y despliegue en una aplicación publicada y funcionando.',
      ],
      funciones: [
        'Globo 3D con textura real de la NASA y países que se pueden pulsar',
        'Mapa de calor con las noticias de las últimas 24 horas',
        'Ficha del país: bandera, capital, idiomas, moneda, población y hora local',
        'Noticias de medios de todo el mundo en más de 60 idiomas, con traducción al español',
        'Música del país con fragmentos de 30 segundos',
        'Resumen de su cultura y galería de fotos con autor y licencia',
        'Buscador de países sin tildes ni mayúsculas, manejable con el teclado',
      ],
      tecnico: [
        'API REST con Python y FastAPI que hace de intermediario con todas las fuentes y protege las claves',
        'Tarea de fondo que cada 15 minutos procesa unas 4.800 noticias de GDELT en memoria y guarda solo las más relevantes de cada país',
        'SQLite como base de datos y caché, con borrado automático de lo que tiene más de 7 días',
        'Cada apartado falla por separado: si una fuente cae, se sirve la última copia guardada',
        '104 pruebas automáticas: 76 de backend con pytest y 28 de frontend con Vitest',
        'Un solo contenedor Docker tras Caddy (HTTPS automático) en mi servidor Linux',
      ],
    },
    en: {
      resumen: [
        'GEOFORA shows the world as an interactive 3D globe that doubles as a heat map: each country is shaded by the number of news stories it produced in the last 24 hours, so you can see at a glance where something is happening.',
        'Clicking any country opens a panel with its key facts, its latest news with photos, the music people listen to there, a summary of its culture and a photo gallery. Everything in Spanish, with its own shareable address (/pais/japon).',
        'It is my final-year project (Proyecto Intermodular) for the second year of the Web Application Development degree: client, server, databases, interface design and deployment in a live, working application.',
      ],
      funciones: [
        '3D globe with a real NASA texture and clickable countries',
        'Heat map of news from the last 24 hours',
        'Country facts: flag, capital, languages, currency, population and local time',
        'News from media worldwide in more than 60 languages, translated into Spanish',
        'Music from the country with 30-second previews',
        'Culture summary and photo gallery with author and licence',
        'Accent- and case-insensitive country search, usable with the keyboard',
      ],
      tecnico: [
        'REST API with Python and FastAPI that sits between the app and every source and keeps the keys private',
        'Background job that processes about 4,800 GDELT news items in memory every 15 minutes and keeps only the most relevant for each country',
        'SQLite as database and cache, automatically deleting anything older than 7 days',
        'Each section fails on its own: if a source is down, the last saved copy is served',
        '104 automated tests: 76 backend tests with pytest and 28 frontend tests with Vitest',
        'A single Docker container behind Caddy (automatic HTTPS) on my Linux server',
      ],
    },
  },

  12: {
    video: 'videos/attent.mp4',
    previa: 'videos/attent-previa.mp4',
    poster: 'images/proyectos/attent.webp',
    galeria: ['images/proyectos/attent-panel.webp', 'images/proyectos/attent-portal.webp', 'images/proyectos/attent-estadisticas.webp'],
    es: {
      resumen: [
        'ATTENT es una plataforma de incidencias para varias empresas a la vez, en la que cada empresa pertenece a un sector y el sector decide cómo funciona: qué pide el formulario, qué estados existen, qué cambios están permitidos y cómo se calculan la prioridad y los plazos.',
        'Los clientes abren y siguen sus incidencias desde un portal con la marca de la empresa, sin crear contraseña: confirman con un enlace firmado que caduca. El equipo trabaja desde un panel con bandeja, plazos de resolución, notas internas y avisos en tiempo real. La demo pública incluye tres empresas de ejemplo con datos que se reinician cada noche.',
      ],
      funciones: [
        'Taller mecánico: vehículos por matrícula con historial, presupuestos por versiones con IVA que el cliente aprueba o rechaza, y PDF del presupuesto',
        'Administrador de fincas: varios edificios con sus zonas comunes, aviso de "ya hay una incidencia igual" y prioridad que sube con los vecinos afectados',
        'Proveedores externos que programan la visita y cierran la incidencia con un enlace firmado, sin cuenta',
        'Soporte informático: inventario de equipos, prioridad por matriz impacto × urgencia y plazo de primera respuesta',
        'Plazos de resolución que se pausan mientras se espera al cliente o a las piezas',
        'Conversación con notas internas, adjuntos, historial de cambios, valoración y reapertura en 7 días',
        'Estadísticas por empresa: plazo cumplido, tiempo medio, carga por empleado y satisfacción',
      ],
      tecnico: [
        'Aislamiento entre empresas con un filtro global de Eloquent que se aplica antes de resolver los modelos de la URL',
        'Máquina de estados por sector en código, con bloqueo de fila para cambios simultáneos y vuelta atrás con motivo',
        'Más de 260 tests con Pest: reglas de cada sector, enlaces caducados o manipulados, adjuntos peligrosos y permisos',
        'Tiempo real con Laravel Reverb (WebSockets) en un canal privado por empresa',
        'Emails en cola, enlaces mágicos firmados y protección frente a archivos ejecutables o SVG',
        'Desplegado con Docker (FrankenPHP) detrás de Caddy, con la web, la cola, Reverb y el programador en contenedores separados',
      ],
    },
    en: {
      resumen: [
        'ATTENT is a ticketing platform for many companies at once, where each company belongs to an industry and the industry decides how it works: what the form asks for, which states exist, which changes are allowed and how priority and deadlines are calculated.',
        'Customers open and follow their tickets from a portal branded with the company, without creating a password: they confirm through a signed link that expires. The team works from a panel with an inbox, resolution deadlines, internal notes and real-time updates. The public demo includes three sample companies whose data resets every night.',
      ],
      funciones: [
        'Garage: vehicles by number plate with history, versioned quotes with VAT that the customer approves or rejects, and a PDF of the quote',
        'Property manager: several buildings with their common areas, "this issue is already reported" warning and priority that rises with affected neighbours',
        'External suppliers who schedule the visit and close the ticket through a signed link, without an account',
        'IT support: equipment inventory, priority from an impact × urgency matrix and a first-response deadline',
        'Resolution deadlines that pause while waiting for the customer or for parts',
        'Conversation with internal notes, attachments, change history, ratings and reopening within 7 days',
        'Per-company statistics: deadlines met, average time, workload per employee and satisfaction',
      ],
      tecnico: [
        'Tenant isolation with a global Eloquent scope applied before URL models are resolved',
        'Per-industry state machine in code, with row locking for simultaneous changes and going back with a reason',
        'Over 260 Pest tests: industry rules, expired or tampered links, dangerous attachments and permissions',
        'Real-time updates with Laravel Reverb (WebSockets) on a private channel per company',
        'Queued emails, signed magic links and protection against executable or SVG uploads',
        'Deployed with Docker (FrankenPHP) behind Caddy, with the web app, queue, Reverb and scheduler in separate containers',
      ],
    },
  },

  13: {
    video: 'videos/foodit.mp4',
    previa: 'videos/foodit-previa.mp4',
    poster: 'images/proyectos/foodit.webp',
    galeria: ['images/proyectos/foodit-bienvenida.webp', 'images/proyectos/foodit-plan.webp', 'images/proyectos/foodit-lista.webp'],
    es: {
      resumen: [
        'Foodit responde a tres preguntas antes de ir al súper: cuánto va a costar la semana, si estás comiendo lo que necesitas y qué tienes que comprar exactamente. Cada noche copia el catálogo de alimentación de la tienda online de Mercadona (unos 2.800 productos con su envase y su precio) y con él calcula el coste y las calorías de cada receta.',
        'Al crear la cuenta te hace cuatro preguntas: tus datos para calcular tus calorías, lo que no comes (los 14 alérgenos de la UE, tu dieta y los alimentos que no te gustan), tu presupuesto y tu tiempo para cocinar. Con eso te propone una semana completa que puedes cambiar comida a comida.',
      ],
      funciones: [
        'Recetario con 42 recetas de cocina española y las tuyas propias, con coste y calorías por ración',
        'Plan semanal con arrastrar y soltar, coste de la semana frente al presupuesto y calorías de cada día frente a tu objetivo',
        'Lista de la compra en envases reales, agrupada por pasillos, con lo que te sobra de cada paquete y la marca que prefieras',
        'Alta guiada: calorías con la fórmula de Mifflin-St Jeor, alergias, dieta, presupuesto y tiempo entre semana',
        'Semana propuesta sin IA: respeta alergias y dieta, ajusta las raciones a tus calorías, no repite platos y busca entrar en tu presupuesto',
        'Portada interactiva: el tique de la semana se imprime y, al cambiar una cena, el plato gira y entra el nuevo',
        'Cuenta de ejemplo de un clic para verlo sin registrarse',
      ],
      tecnico: [
        'Sincronización nocturna con la API pública de la tienda online de Mercadona, con historial de precios y sin tocar el catálogo si falla',
        'Cálculo por gramos de cada ingrediente (cucharadas, unidades, mililitros) con los datos nutricionales del USDA y envases redondeados hacia arriba',
        'Generador de semanas determinista con semilla y ajuste al presupuesto, cubierto con tests de alergias, repeticiones y casos sin recetas suficientes',
        'Datos de salud solo con consentimiento explícito, página de privacidad y límite de altas por conexión',
        'Más de 140 tests con Pest',
        'Desplegado con Docker (FrankenPHP) y SQLite detrás de Caddy en mi servidor, con fotos con licencia libre y sus créditos',
      ],
    },
    en: {
      resumen: [
        'Foodit answers three questions before you go shopping: how much the week will cost, whether you are eating what you need and exactly what you have to buy. Every night it copies the food catalogue of the Mercadona online shop (about 2,800 products with their package and price) and uses it to work out the cost and calories of every recipe.',
        'When you create your account it asks you four questions: your details to calculate your calories, what you do not eat (the 14 EU allergens, your diet and foods you dislike), your budget and your time to cook. With that it proposes a full week you can change meal by meal.',
      ],
      funciones: [
        'Recipe book with 42 Spanish recipes plus your own, with cost and calories per serving',
        'Weekly plan with drag and drop, the week’s cost against your budget and each day’s calories against your goal',
        'Shopping list in real packages, grouped by aisle, with what is left over from each pack and the brand you prefer',
        'Guided sign-up: calories with the Mifflin-St Jeor formula, allergies, diet, budget and weekday cooking time',
        'Proposed week without AI: it respects allergies and diet, adjusts servings to your calories, avoids repeats and tries to fit your budget',
        'Interactive home page: the week’s receipt prints itself and, when you change a dinner, the plate spins and the new one comes in',
        'One-click sample account to try it without signing up',
      ],
      tecnico: [
        'Nightly sync with the public API of the Mercadona online shop, with price history and the catalogue left untouched if it fails',
        'Per-gram calculation of every ingredient (spoons, units, millilitres) with USDA nutrition data and packages rounded up',
        'Deterministic, seeded week generator with budget fitting, covered by tests for allergies, repeats and cases with too few recipes',
        'Health data only with explicit consent, a privacy page and a sign-up limit per connection',
        'Over 140 Pest tests',
        'Deployed with Docker (FrankenPHP) and SQLite behind Caddy on my server, with openly licensed photos and their credits',
      ],
    },
  },

  14: {
    video: 'videos/countit.mp4',
    previa: 'videos/countit-previa.mp4',
    poster: 'images/proyectos/countit.webp',
    galeria: ['images/proyectos/countit-resumen.webp', 'images/proyectos/countit-gastos.webp', 'images/proyectos/countit-inversiones.webp'],
    es: {
      resumen: [
        'Countit ayuda a entender a dónde va el dinero sin dar acceso a tu banco: descargas el extracto de la web de tu banco en CSV o Excel, lo subes y Countit reconoce las columnas, categoriza cada movimiento y cuadra el saldo con el del banco.',
        'Sobre esos movimientos monta un panel financiero oscuro: el flujo del dinero de la nómina a cada categoría, el patrimonio neto día a día, el gasto de cada día del año y tus inversiones con velas japonesas. Además calcula tu inflación real: el IPC oficial de cada grupo ponderado por lo que tú gastas en él.',
      ],
      funciones: [
        'Importación de extractos de cualquier banco español en CSV o Excel, con vista previa y columnas que se recuerdan por banco',
        'Sin duplicados al subir dos veces el mismo periodo, y aviso cuando entre dos extractos faltan movimientos',
        'Categorización automática con más de cien reglas de comercios españoles que aprende de tus correcciones, sin IA',
        'Panel con flujo del dinero (Sankey), patrimonio con zoom, treemap de categorías, calendario de gasto y barras por mes',
        'Tu inflación real frente al IPC general con los índices del INE (ECOICOP v2)',
        'Inversiones valoradas con precios diarios y el cambio de referencia del BCE, con velas japonesas',
        'Portada con el año de ejemplo como una ciudad en 3D: la altura de cada columna es lo gastado y la franja verde lo ahorrado',
        'Cuenta de ejemplo de un clic con un año de movimientos inventados pero creíbles',
      ],
      tecnico: [
        'Dinero en céntimos enteros y lógica financiera en clases pequeñas probadas con Pest (más de 190 tests)',
        'Lector de importes y fechas de banco («1.234,56-», «(45,00)», números de serie de Excel) y huella por movimiento para no duplicar',
        'Datos públicos del INE, el BCE y los precios descargados una vez al día; si una fuente falla se conserva lo guardado con su fecha',
        'Gráficas con Apache ECharts importado por piezas y tema propio; paleta categórica validada para daltonismo sobre fondo oscuro',
        'Escena 3D con Three.js cargada aparte, con versión plana en móvil o sin WebGL',
        'Desplegado con Docker (FrankenPHP) y SQLite detrás de Caddy en mi servidor, con registro real y correo con Resend',
      ],
    },
    en: {
      resumen: [
        'Countit helps you understand where your money goes without giving anyone access to your bank: you download the statement from your bank’s website as CSV or Excel, upload it, and Countit recognises the columns, categorises every transaction and matches the balance with the bank’s.',
        'On top of those transactions it builds a dark financial dashboard: money flowing from your salary to each category, net worth day by day, the spending of every day of the year and your investments as candlesticks. It also works out your real inflation: the official CPI of each group weighted by what you spend on it.',
      ],
      funciones: [
        'Statement import from any Spanish bank in CSV or Excel, with a preview and column mappings remembered per bank',
        'No duplicates when you upload the same period twice, and a warning when transactions are missing between two statements',
        'Automatic categorisation with over a hundred rules for Spanish merchants that learns from your corrections, no AI',
        'Dashboard with money flow (Sankey), zoomable net worth, category treemap, spending calendar and monthly bars',
        'Your real inflation against the overall CPI using Spain’s official indices (ECOICOP v2)',
        'Investments valued with daily prices and ECB reference rates, shown as candlesticks',
        'Home page with the sample year as a 3D city: each column’s height is the money spent and the green band what was saved',
        'One-click sample account with a year of invented but believable transactions',
      ],
      tecnico: [
        'Money stored as integer cents and financial logic in small classes tested with Pest (over 190 tests)',
        'Parser for bank amounts and dates («1.234,56-», «(45,00)», Excel serial numbers) and a fingerprint per transaction to avoid duplicates',
        'Public data from the INE, the ECB and market prices downloaded once a day; if a source fails, the stored data is kept with its date',
        'Charts with Apache ECharts imported piece by piece and a custom theme; categorical palette checked for colour blindness on a dark background',
        '3D scene with Three.js loaded separately, with a flat version on phones or without WebGL',
        'Deployed with Docker (FrankenPHP) and SQLite behind Caddy on my server, with real sign-up and email through Resend',
      ],
    },
  },

  3: {
    video: 'videos/inmoit.mp4',
    previa: 'videos/inmoit-previa.mp4',
    poster: 'images/proyectos/inmoit.webp',
    galeria: ['images/proyectos/inmoit-catalogo.webp', 'images/proyectos/inmoit-ficha.webp', 'images/proyectos/inmoit-panel.webp'],
    es: {
      resumen: [
        'INMOIT es la web de una inmobiliaria pequeña de Valencia con un agente por barrio. Quien busca casa recorre el catálogo con el mapa al lado, abre una ficha tipo revista y pide visita eligiendo un hueco libre en la agenda real del agente.',
        'Quien vende responde tres preguntas y recibe al momento un rango de precio calculado con lo que hay a la venta en su barrio. Los agentes lo gestionan todo desde un panel privado, que se puede probar con una cuenta de ejemplo de un clic.',
      ],
      funciones: [
        'Catálogo con filtros en la URL y mapa sincronizado: pasar por una tarjeta enciende su marca y elegir un barrio hace volar el mapa',
        'Fichas con galería a pantalla completa, zona aproximada en el mapa y cuota de hipoteca con el Euríbor a 12 meses del BCE',
        'Visitas reservadas en huecos reales de la agenda del agente: si dos personas piden la misma hora, solo una la consigue',
        'Tasador por pasos con el precio por metro de las viviendas del barrio y el detalle del cálculo',
        'Panel de agentes: visitas, vendedores, alta y edición de viviendas con fotos que se convierten a WebP',
        'Portada animada: persiana de la foto, titular por líneas, barrios en horizontal al hacer scroll y cinta de vendidas',
      ],
      tecnico: [
        'Next.js 16 con App Router, Server Actions y componentes de servidor; transición de la foto de la tarjeta a la ficha con View Transitions',
        'Prisma con MySQL: un índice único impide reservar dos veces el mismo hueco, incluso con peticiones simultáneas',
        'Auth.js con sesiones JWT, contraseñas con bcrypt y límite de intentos por IP también en los formularios públicos',
        'Fotos comprobadas por su contenido real con sharp, reescaladas y guardadas con nombre aleatorio',
        'Mapas con MapLibre y teselas de OpenStreetMap sin clave, cargados solo cuando aparecen en pantalla',
        'Más de 70 tests con Vitest y 25 recorridos con Playwright; desplegado con Docker detrás de Caddy en mi servidor, con los datos de ejemplo restaurados cada noche',
      ],
    },
    en: {
      resumen: [
        'INMOIT is the website of a small Valencia estate agency with one agent per neighbourhood. Home hunters browse the catalogue with the map alongside, open a magazine-style listing and book a viewing by picking a free slot in the agent’s real calendar.',
        'Sellers answer three questions and instantly get a price range based on what is for sale in their neighbourhood. Agents manage everything from a private panel, which you can try with a one-click sample account.',
      ],
      funciones: [
        'Catalogue with filters in the URL and a synced map: hovering a card highlights its marker and choosing a neighbourhood flies the map there',
        'Listings with a full-screen gallery, approximate area on the map and a mortgage payment based on the ECB 12-month Euribor',
        'Viewings booked into real slots in the agent’s calendar: if two people ask for the same time, only one gets it',
        'Step-by-step valuation tool using the price per square metre of homes in the neighbourhood, with the calculation shown',
        'Agent panel: viewings, sellers, creating and editing listings with photos converted to WebP',
        'Animated home page: photo shutter reveal, headline line by line, horizontal neighbourhoods on scroll and a sold-homes ticker',
      ],
      tecnico: [
        'Next.js 16 with the App Router, Server Actions and server components; the card photo grows into the listing with View Transitions',
        'Prisma with MySQL: a unique index prevents double-booking a slot, even with simultaneous requests',
        'Auth.js with JWT sessions, bcrypt passwords and per-IP rate limiting on the public forms too',
        'Photos checked by their real content with sharp, resized and saved with random names',
        'Maps with MapLibre and key-free OpenStreetMap tiles, loaded only when they scroll into view',
        'Over 70 Vitest tests and 25 Playwright journeys; deployed with Docker behind Caddy on my server, with the sample data restored every night',
      ],
    },
  },

  15: {
    // Vídeo de presentación hecho con Remotion; el repositorio es privado
    video: 'videos/loomit.mp4',
    previa: 'videos/loomit-previa.mp4',
    poster: 'images/proyectos/loomit.webp',
    es: {
      resumen: [
        'Loomit es un asistente de IA para clínicas privadas. La clínica se da de alta sola, sube su web, sus PDF, horarios y precios, lo prueba y lo activa pegando una línea en su web. A partir de ahí responde a los pacientes a cualquier hora, solo con los datos de esa clínica.',
        'Cuando alguien quiere cita, le pide sus datos y avisa a la clínica al momento. Cada clínica ve sus conversaciones, contactos y uso en su panel, y el equipo de Loomit tiene un panel de superadmin con el coste de IA de cada una.',
      ],
      funciones: [
        'Widget que se añade a cualquier web con una línea de código y responde en streaming',
        'Aprende de la web, los PDF y las preguntas frecuentes de la clínica y responde solo con esa información',
        'Detecta cuándo alguien quiere cita, le pide sus datos con consentimiento y avisa a la clínica',
        'Deriva las urgencias al 112 y no se deja manipular con instrucciones escondidas en los mensajes',
        'Panel de la clínica: alta guiada, vista previa con el widget real, conversaciones, contactos exportables a CSV y uso',
        'Panel de superadmin con coste por clínica, errores, auditoría y acceso de soporte registrado',
      ],
      tecnico: [
        'API en FastAPI con respuestas por SSE; búsqueda semántica (RAG) con embeddings e5 en ONNX y PostgreSQL con pgvector',
        'Multiclínica con el filtro por clínica en el código y, además, Row Level Security en PostgreSQL',
        'Modelos de Mistral con servidores en la UE; las conversaciones se tratan como posibles datos de salud y se borran solas a los 90 días',
        'Panel en React con TypeScript y landing en Three.js con escenas que avanzan con el scroll',
        '194 tests y una evaluación con 20 preguntas de respuesta conocida (20 de 20)',
        'Desplegado con Docker detrás de Caddy, con entornos de staging y producción separados y copias diarias cifradas',
      ],
    },
    en: {
      resumen: [
        'Loomit is an AI assistant for private clinics. A clinic signs up on its own, uploads its website, PDFs, opening hours and prices, tests it and switches it on by pasting one line into its website. From then on it answers patients at any hour, using only that clinic’s information.',
        'When someone wants an appointment, it asks for their details and alerts the clinic straight away. Each clinic sees its conversations, contacts and usage in its own panel, and the Loomit team has a superadmin panel with the AI cost of each one.',
      ],
      funciones: [
        'Widget added to any website with one line of code, answering in streaming',
        'Learns from the clinic’s website, PDFs and FAQs and answers using only that information',
        'Detects when someone wants an appointment, asks for their details with consent and alerts the clinic',
        'Directs emergencies to 112 and resists manipulation through instructions hidden in messages',
        'Clinic panel: guided sign-up, preview with the real widget, conversations, CSV-exportable contacts and usage',
        'Superadmin panel with cost per clinic, errors, audit log and recorded support access',
      ],
      tecnico: [
        'FastAPI API streaming over SSE; semantic search (RAG) with e5 embeddings in ONNX and PostgreSQL with pgvector',
        'Multi-tenant, with the clinic filter in the code plus Row Level Security in PostgreSQL',
        'Mistral models on EU servers; conversations are treated as possible health data and deleted automatically after 90 days',
        'Panel in React with TypeScript and a Three.js landing page with scenes that advance on scroll',
        '194 tests and an evaluation with 20 questions with known answers (20 out of 20)',
        'Deployed with Docker behind Caddy, with separate staging and production environments and encrypted daily backups',
      ],
    },
  },

  4: {
    // Sin demo en vivo (el modelo de IA necesita más memoria de la que tiene el servidor):
    // se muestra un vídeo grabado con las tres herramientas funcionando en local
    video: 'videos/laboratorio-ia.mp4',
    poster: 'videos/laboratorio-ia.webp',
    previa: 'videos/laboratorio-ia-previa.mp4',
    galeria: ['images/proyectos/laboratorio-ia-chat.webp', 'images/proyectos/laboratorio-ia-saneador.webp'],
    es: {
      resumen: [
        'Aplicación con tres herramientas de inteligencia artificial que se ejecutan por completo en el propio equipo: ningún dato sale a servicios externos.',
        'Combina un modelo de lenguaje local servido con Ollama y una base de datos vectorial para buscar información por significado y responder con fuentes (RAG).',
      ],
      funciones: [
        'Chat con un modelo de lenguaje local con respuestas en streaming y memoria de la conversación',
        'Buscador semántico sobre una colección de apuntes: encuentra resultados por significado, no por palabras exactas',
        'Respuestas generadas a partir de los resultados, citando las fuentes [1], [2]…',
        'Saneador de transcripciones: añade puntuación, separa párrafos y resalta las ideas clave',
      ],
      tecnico: [
        'Fragmentado de documentos con solapamiento, cortando en finales de frase',
        'Embeddings multilingües con sentence-transformers guardados en ChromaDB y búsqueda por similitud coseno',
        'Streaming de la respuesta del modelo de Flask al navegador con la Fetch API',
        'Renderizado de Markdown propio y seguro: se escapa todo el texto antes de aplicar formato',
      ],
    },
    en: {
      resumen: [
        'App with three artificial intelligence tools that run entirely on your own machine: no data is sent to external services.',
        'It combines a local language model served with Ollama and a vector database to search information by meaning and answer with sources (RAG).',
      ],
      funciones: [
        'Chat with a local language model, with streaming answers and conversation memory',
        'Semantic search over a collection of notes: finds results by meaning, not exact words',
        'Answers generated from the results, citing the sources [1], [2]…',
        'Transcript cleaner: adds punctuation, splits paragraphs and highlights key ideas',
      ],
      tecnico: [
        'Document chunking with overlap, cutting at sentence ends',
        'Multilingual embeddings with sentence-transformers stored in ChromaDB and cosine-similarity search',
        "Streaming of the model's answer from Flask to the browser with the Fetch API",
        'Custom, safe Markdown rendering: all text is escaped before formatting is applied',
      ],
    },
  },

  10: {
    video: 'videos/brujula.mp4',
    previa: 'videos/brujula-previa.mp4',
    poster: 'images/proyectos/brujula-temas.webp',
    galeria: [],
    es: {
      resumen: [
        'Proyecto del módulo de Desarrollo web en entorno servidor (DAW). Parte de un ejemplo de clase que dibujaba los 768 valores de un embedding como puntos en un círculo; lo transformé en una visualización que responde a la pregunta que de verdad interesa: ¿de qué se está hablando?',
        'Cada tema se define con una lista de palabras clave. Lo que dices se convierte en un vector y se compara con los vectores de cada tema; la aguja apunta hacia el más parecido y los sectores crecen según el peso de cada uno.',
        'La versión original funciona con PHP y Ollama en local. Para la demo pública, el mismo modelo multilingüe se ejecuta en el navegador con Transformers.js, así que no hace falta servidor y nada de lo que dices sale del equipo.',
      ],
      funciones: [
        'Dictado por voz en tiempo real o entrada escrita',
        'Brújula que apunta al tema dominante, con la estela de las últimas frases',
        'Gráfica temporal que marca los cambios de tema y la palabra donde ocurrieron',
        'Temas editables: añade los tuyos con sus palabras clave',
        'Ajustes para analizar 1, 5 o 10 palabras y para afinar la sensibilidad',
      ],
      tecnico: [
        'Similitud coseno entre embeddings y softmax con temperatura para repartir el peso entre los temas',
        'Cada tema combina la palabra clave más parecida con el centroide de todas, más robusto que un único vector',
        'Detección de cambio de tema comparando cada consulta con la media de las cinco anteriores',
        'Dibujo en Canvas con animación suavizada y soporte de pantallas de alta densidad',
        'Versión servidor: PHP con cURL que pide los embeddings a Ollama en lote y devuelve errores en JSON',
        'Diagnóstico de un fallo real: nomic-embed-text, entrenado en inglés, confundía «hamburguesa» con viajes; se resolvió con un modelo multilingüe',
      ],
    },
    en: {
      resumen: [
        'Project for the Server-side Web Development module (DAW). It starts from a class example that drew the 768 values of an embedding as dots in a circle; I turned it into a visualisation that answers the question that actually matters: what is being talked about?',
        'Each topic is defined by a list of keywords. What you say is turned into a vector and compared with the vectors of each topic; the needle points to the closest one and the sectors grow with the weight of each.',
        'The original version runs on PHP and Ollama locally. For the public demo, the same multilingual model runs in the browser with Transformers.js, so no server is needed and nothing you say leaves your device.',
      ],
      funciones: [
        'Real-time voice dictation or typed input',
        'Compass that points to the dominant topic, with a trail of the latest phrases',
        'Timeline chart that marks topic changes and the word where they happened',
        'Editable topics: add your own with their keywords',
        'Settings to analyse 1, 5 or 10 words and tune the sensitivity',
      ],
      tecnico: [
        'Cosine similarity between embeddings and a temperature softmax to share the weight among topics',
        'Each topic mixes its closest keyword with the centroid of all of them, sturdier than a single vector',
        'Topic-change detection by comparing each query with the average of the previous five',
        'Canvas drawing with smoothed animation and high-density screen support',
        'Server version: PHP with cURL that requests embeddings from Ollama in batches and returns errors as JSON',
        "Real bug diagnosis: nomic-embed-text, trained in English, mistook «hamburguesa» (burger) for travel; fixed with a multilingual model",
      ],
    },
  },
}
