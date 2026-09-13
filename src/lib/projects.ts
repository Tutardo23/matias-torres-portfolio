export type Localized = { es: string; en: string };
export type Project = {
  slug: string;
  liveUrl?: string;
  eyebrow: Localized;
  title: Localized;
  description: Localized;
  proof: Localized;
  problem: Localized;
  contribution: Localized;
  decisions: Localized;
  result: Localized;
  synthetic: Localized;
  stack: string[];
  year: string;
  source: string;
};

export const projects: Project[] = [
{
  "slug": "hay-pique",
  "liveUrl": "https://www.haypique.org/",
  "eyebrow": {
    "es": "Web institucional / Sitio publicado",
    "en": "Institutional website / Live site"
  },
  "title": {
    "es": "Fundación Hay Pique",
    "en": "Fundación Hay Pique"
  },
  "description": {
    "es": "Diseñé y desarrollé el sitio de Fundación Hay Pique, en Tucumán: su historia, programas y formas de sumarse, con accesos a contacto, voluntariado y colaboración.",
    "en": "I designed and built Fundación Hay Pique’s website in Tucumán, presenting its story, programs and ways to get involved, with links for contact, volunteering and contributions."
  },
  "proof": {
    "es": "Sitio público de la fundación, con diseño y desarrollo firmado por TORR.",
    "en": "The foundation’s public website, with design and development credited to TORR."
  },
  "problem": {
    "es": "Presentar el trabajo de la fundación y facilitar que las personas encuentren cómo participar.",
    "en": "Present the foundation’s work and help people find ways to participate."
  },
  "contribution": {
    "es": "Diseño y desarrollo del sitio institucional, organización de contenidos y accesos de contacto.",
    "en": "Website design and development, content organization and contact links."
  },
  "decisions": {
    "es": "Organicé la navegación alrededor de la historia, los programas y las formas de sumarse.",
    "en": "I organized navigation around the story, programs and ways to get involved."
  },
  "result": {
    "es": "Una web publicada que reúne la información de la fundación y sus canales de participación.",
    "en": "A live website bringing together the foundation’s information and participation channels."
  },
  "synthetic": {
    "es": "Este enlace abre el sitio público de la fundación.",
    "en": "This link opens the foundation’s public website."
  },
  "stack": [
    "Diseño web / Web design",
    "WhatsApp",
    "Sitio institucional / Institutional site"
  ],
  "year": "2026",
  "source": "Fundación Hay Pique"
},
  {
    slug: "network-insights",
    eyebrow: { es: "Datos / Analytics", en: "Data / Analytics" },
    title: { es: "Audire · Plataforma de análisis de red", en: "Audire · Network Insights Platform" },
    description: {
      es: "Armé una plataforma para reunir en un solo lugar encuestas, participación, NPS, comparaciones, comentarios, familias e informes de distintas instituciones.",
      en: "System to centralize projects, participation, NPS, comparisons, feedback, families, reports and advanced analytics across multiple institutions in one environment."
    },
    proof: {
      es: "Esta demo parte del sistema real que hice para Audire. Mantiene la forma de navegar y analizar la información, pero usa instituciones, personas, respuestas y métricas inventadas.",
      en: "Based on the real Audire system. The public version preserves the product experience while replacing institutions, people, responses and metrics with synthetic data."
    },
    problem: {
      es: "Había mucha información repartida entre bases, encuestas y reportes. La idea era que alguien pudiera entrar y entender qué estaba pasando sin tener que juntar todo a mano.",
      en: "Survey, participation and feedback data was fragmented and needed a common view for different management levels."
    },
    contribution: {
      es: "Yo me ocupé de construir y seguir mejorando el dashboard: filtros, comparaciones históricas, vistas según el tipo de usuario, procesamiento de bases, informes y recorridos de análisis.",
      en: "I worked on building and evolving the dashboard, filters, historical comparisons, role-based views, data processing, reports and analysis workflows."
    },
    decisions: {
      es: "Separé lo que podía ver cada usuario, puse primero los indicadores que realmente ayudan a tomar decisiones y dejé la posibilidad de bajar desde un número general hasta comentarios y casos concretos.",
      en: "I separated views by permission and scope, prioritized executive metrics over raw tables, and designed flows from aggregate indicators to qualitative evidence."
    },
    result: {
      es: "Quedó un solo lugar para mirar participación, NPS, comparaciones, comentarios e informes sin repetir la misma consolidación manual cada vez.",
      en: "A single environment to review participation, NPS, comparisons, comments and reports without repeated manual consolidation."
    },
    synthetic: {
      es: "Para mostrarlo públicamente cambié nombres, personas, respuestas, métricas y cualquier dato identificable por información ficticia.",
      en: "The demo replaces institution names, people, responses, metrics and any identifiable information with synthetic data."
    },
    stack: ["Next.js", "React", "PostgreSQL", "Recharts", "CSV/XLSX", "Auth", "AI"],
    year: "2026",
    source: "Audire / APDES"
  },
  {
    slug: "tournament-platform",
    eyebrow: { es: "Full-stack / Tiempo real", en: "Full-stack / Real-time" },
    title: { es: "Plataforma de gestión de torneo", en: "Tournament Management Platform" },
    description: {
      es: "Hice una plataforma completa para manejar un torneo: fixture, resultados, tablas, llaves, estadísticas y una mesa de control para cargar lo que pasa en cada partido.",
      en: "Public and administrative system to manage fixtures, scores, standings, brackets, statistics and a live match control desk with clock and events."
    },
    proof: {
      es: "La demo usa la misma lógica y experiencia de la Copa APDES 2026 que construí, pero con equipos, escudos, jugadoras y resultados inventados.",
      en: "Demo based on Copa APDES 2026. It preserves the original product experience and rules while using synthetic teams, crests, players and results."
    },
    problem: {
      es: "No alcanzaba con publicar un fixture. También hacía falta que desde una mesa de control se pudiera cargar un gol, una tarjeta o terminar un partido y que eso se reflejara en todo el torneo.",
      en: "The tournament needed to publish fixtures and results while also providing a simple control desk for live match operations."
    },
    contribution: {
      es: "Yo hice tanto la parte pública como la mesa de control. También armé el modelo de partidos y eventos, la API, la persistencia en PostgreSQL y la lógica que hace avanzar el torneo.",
      en: "I built the public experience, control desk, match/event model, API, PostgreSQL persistence and tournament progression engine."
    },
    decisions: {
      es: "Guardé los eventos del partido por separado del marcador, usé transacciones para no dejar datos inconsistentes y calculé tablas y cruces con reglas reales en vez de escribir resultados a mano.",
      en: "I separated match events from score state, used transactions for consistency, and derived standings/brackets from business rules instead of hardcoding them."
    },
    result: {
      es: "Lo que se carga desde control alimenta la vista pública, las estadísticas y la fase final. Es el mismo sistema de punta a punta.",
      en: "A platform connecting operations and audience: control-desk updates feed scores, statistics and final-stage progression."
    },
    synthetic: {
      es: "Para esta demo reemplacé equipos, escudos, jugadoras, fixture y resultados. No hay conexión con la base real del torneo.",
      en: "The demo uses synthetic teams, crests, players, fixtures and results and does not connect to the real tournament database."
    },
    stack: ["Next.js", "TypeScript", "Neon", "PostgreSQL", "API", "Polling", "Business rules"],
    year: "2026",
    source: "Copa APDES 2026"
  },
  {
    slug: "organization",
    eyebrow: { es: "Herramientas internas / Organización", en: "Internal tools / Organization" },
    title: { es: "Plataforma de gestión organizacional", en: "Organization Management Platform" },
    description: {
      es: "Construí un organigrama interactivo para entender no sólo quién depende de quién, sino también qué hace cada área, quiénes participan y cómo se relacionan entre sí.",
      en: "Interactive system to visualize structure, responsibilities, teams and working relationships through a navigable and editable organization chart."
    },
    proof: {
      es: "La demo sale del sistema real que hice. Conserva la navegación, las tarjetas y las relaciones, pero todas las personas y estructuras son ficticias.",
      en: "Demo built from the real organization-chart system. It preserves the visual and functional experience while using fully synthetic people and structures."
    },
    problem: {
      es: "Un organigrama estático se quedaba corto: hacía falta mostrar jerarquías, funciones, equipos y relaciones entre áreas sin que se volviera imposible de leer.",
      en: "Institutional structures needed a clear visual representation without losing hierarchy, cross-area relationships and concrete responsibilities."
    },
    contribution: {
      es: "Yo trabajé en la forma de navegar el grafo, las tarjetas de cada función, la expansión de ramas, las relaciones Integra/Colabora y las herramientas para editar la estructura.",
      en: "I worked on the visual model, graph navigation, role cards, branch expansion, Integrates/Collaborates relationships and editing tools."
    },
    decisions: {
      es: "Usé React Flow y layouts automáticos para que el organigrama se acomodara solo, y separé la jerarquía de las relaciones laterales para que siguiera siendo entendible.",
      en: "I used React Flow and automatic layouts to avoid rigid diagrams and separated hierarchy from lateral relationships to preserve readability."
    },
    result: {
      es: "El resultado es una herramienta que se puede recorrer, abrir y explorar en vez de depender de una imagen o PDF estático.",
      en: "A navigable tool that makes structure and responsibilities understandable without relying on a static org chart."
    },
    synthetic: {
      es: "Para publicarla cambié la organización, las personas, los cargos y las relaciones. No contiene datos reales de colaboradores.",
      en: "The demo uses a synthetic organization, people, roles and relationships and contains no real staff data."
    },
    stack: ["Next.js", "TypeScript", "React", "Prisma", "PostgreSQL", "Clerk", "React Flow"],
    year: "2026",
    source: "Organigramas APDES"
  },
  {
    slug: "survey-platform",
    eyebrow: { es: "Producto full-stack", en: "Full-stack product" },
    title: { es: "Plataforma de gestión de encuestas", en: "Survey Management Platform" },
    description: {
      es: "Hice una aplicación para crear encuestas, cargar destinatarios, generar enlaces únicos, seguir respuestas y ver resultados desde el mismo lugar.",
      en: "Application to create surveys, manage recipients, issue unique links, collect responses and analyze results without manual consolidation."
    },
    proof: {
      es: "La demo conserva el flujo completo, pero usa destinatarios, organizaciones y respuestas ficticias. No comparte credenciales ni información del sistema original.",
      en: "Full-stack demo with synthetic recipients, organizations and responses. No credentials or original-system information are exposed."
    },
    problem: {
      es: "El problema no era sólo hacer preguntas: había que saber a quién se enviaba cada encuesta, generar un enlace propio, seguir quién respondió y después analizar todo.",
      en: "Personalized survey delivery required recipient management, unique links, tracking and analysis in one workflow."
    },
    contribution: {
      es: "Yo armé el flujo completo: creación, destinatarios, respuestas, estados y panel administrativo, además de autenticación, validaciones y auditoría.",
      en: "I built the creation flow, recipients, responses, statuses, admin dashboard and technical foundation with authentication, validation and auditing."
    },
    decisions: {
      es: "Separé claramente la parte de administración de la respuesta pública y usé enlaces individuales para que responder fuera simple sin perder seguimiento.",
      en: "I designed individual links, input validation and separation between administration and public response flows to reduce friction without losing control."
    },
    result: {
      es: "Quedó un flujo completo, desde crear la encuesta hasta saber quién respondió y leer los resultados sin pasar por varias herramientas.",
      en: "A complete workflow from survey creation to participation tracking and result analysis."
    },
    synthetic: {
      es: "Para esta demo generé destinatarios, correos, organizaciones y respuestas completamente ficticias.",
      en: "The demo uses portfolio-generated recipients, emails, organizations and responses."
    },
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Zod", "Email", "Redis"],
    year: "2026",
    source: "TORR Survey"
  },
  {
    slug: "ai-assistant",
    eyebrow: { es: "IA / Sistemas de soporte", en: "AI / Support systems" },
    title: { es: "Asistente de soporte con IA", en: "AI Support Assistant" },
    description: {
      es: "Armé un asistente con IA que puede mantener el contexto de una conversación, consultar una base de conocimiento y saber cuándo conviene dejar de responder automáticamente y derivar a una persona.",
      en: "Contextual assistant combining a controlled knowledge base, session memory, operational rules and human handoff when needed."
    },
    proof: {
      es: "La demo sigue la arquitectura del bot que implementé, pero usa conversaciones y contenido completamente ficticios.",
      en: "Interactive simulation based on the implemented architecture of the original assistant. No real conversations or institutional data are used."
    },
    problem: {
      es: "Había consultas repetitivas que se podían resolver automáticamente, pero sin perder contexto ni dejar que la IA inventara información o manejara sola casos sensibles.",
      en: "Handling repetitive questions required preserving context, controlling assistant knowledge and escalating sensitive cases to a person."
    },
    contribution: {
      es: "Yo implementé las sesiones, la memoria, la base de conocimiento, los estados de conversación y la lógica de derivación a una persona.",
      en: "I implemented sessions, memory, knowledge base, conversation-state rules and human handoff."
    },
    decisions: {
      es: "Preferí trabajar con conocimiento controlado y reglas claras en lugar de darle libertad total al modelo, para reducir respuestas inventadas y mantener un comportamiento predecible.",
      en: "I prioritized controlled knowledge and operational rules over fully open-ended responses to improve consistency and reduce hallucinations."
    },
    result: {
      es: "El asistente puede resolver consultas frecuentes, mantener el hilo de la conversación y detectar cuándo necesita pasar el caso a una persona.",
      en: "An assistant able to resolve frequent questions and recognize when automation should stop and a person should take over."
    },
    synthetic: {
      es: "Para mostrarlo cambié conversaciones, usuarios, base de conocimiento y cualquier dato institucional por contenido ficticio.",
      en: "The demo replaces conversations, users, knowledge base content and institutional data with synthetic content."
    },
    stack: ["Node.js", "Gemini", "Redis", "Sessions", "Knowledge base", "Human handoff"],
    year: "2026",
    source: "Asistente IA"
  }
];
