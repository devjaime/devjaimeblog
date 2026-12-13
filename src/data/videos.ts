export type Video = {
  title: string;
  description: string;
  date: string;
  youtubeId: string;
  tags: string[];
  githubUrl?: string;
  featured?: boolean;
  lang?: "es" | "en";
};

const videoCatalog = [
  {
    title: "Agent FSM Simulator: From One Coding Agent to a Fleet of 1,000",
    description: "What breaks first when you scale from one coding agent to 1,000? Agent FSM Simulator models agents and subagents as finite state machines to make those tradeoffs visible.",
    date: "2026-12-07",
    youtubeId: "FV3qV70ijzw",
    tags: ["AI Agents", "Coding Agents", "State Machines", "Simulation"],
    featured: true,
    lang: "en",
  },
  {
    title: "LLMs frente a repositorios gigantes: ASTs, grafos y agentes de código | PyCon Chile 2026",
    description: "Charla en PyCon Chile 2026 sobre cómo ayudar a los agentes de IA a entender repositorios grandes usando ASTs, grafos de código y contexto estructurado.",
    date: "2026-12-07",
    youtubeId: "A9-yRS7_S-s",
    tags: ["PyCon Chile", "LLMs", "AST", "Code Graphs", "AI Agents"],
    featured: true,
    lang: "es",
  },
  {
    title: "Pudu Task Telemetry: ¿Vale la Pena Usar Modelos Locales con Ollama? | Latencia, Tokens y Benchmarks",
    description: "Prueba de Pudu Task Telemetry, una skill para medir de forma reproducible latencia, tokens y resultados de tareas de IA ejecutadas con modelos locales en Ollama.",
    date: "2026-09-26",
    youtubeId: "vpI_33TjtEg",
    tags: ["Pudu-AI", "Ollama", "Local LLMs", "Benchmarks"],
    featured: true,
    lang: "es",
  },
  {
    title: "Pudu-AI: ¿Qué modelos de IA puede correr tu Mac? Benchmark de LLMs locales",
    description: "Pudu-AI es una herramienta open source para descubrir, medir y comparar modelos de IA que se ejecutan localmente en tu computador.",
    date: "2026-09-06",
    youtubeId: "YGtFMfp_bGc",
    tags: ["Pudu-AI", "Local LLMs", "Benchmarks", "Open Source"],
    featured: true,
    lang: "es",
  },
  {
    title: "Estoy creando una IA local que aprenda a trabajar como yo",
    description: "Primera etapa de un sistema de IA local que aprende de mis proyectos, decisiones técnicas y patrones de arquitectura directamente en mi computador personal.",
    date: "2026-09-05",
    youtubeId: "NPuSazKvug4",
    tags: ["Local AI", "AI Agents", "Personal Knowledge"],
    featured: true,
    lang: "es",
  },
  {
    title: "Control Propiedades + Hermes Agents: gestión inmobiliaria con IA, alertas y automatización",
    description: "Plataforma PropTech para centralizar propiedades, contratos, arrendatarios, pagos, documentos, mantenciones y alertas. Su arquitectura con Next.js, Go, PostgreSQL, MinIO, Docker y PWA prepara datos y APIs para que Hermes Agents detecte atrasos, vencimientos y reajustes, revise documentos y genere resúmenes y recomendaciones.",
    date: "2026-07-25",
    youtubeId: "AITdNAwfPSc",
    tags: ["Hermes Agents", "PropTech", "Full Stack", "Next.js", "React", "Go", "PostgreSQL", "Docker", "PWA", "AI Agents"],
    githubUrl: "https://github.com/devjaime/control-propiedades",
    featured: true,
    lang: "es",
  },
  {
    title: "Futuro laboral 2030: nuevas funciones de Vocari con IA",
    description: "Presentación de las nuevas funciones de Vocari para analizar los cambios del mercado laboral, identificar habilidades y construir rutas de desarrollo profesional con apoyo de IA.",
    date: "2026-07-19",
    youtubeId: "PWyWNcWXePU",
    tags: ["Vocari", "Future of Work", "AI"],
    featured: true,
    lang: "es",
  },
  {
    title: "Mi stack de agentes de IA: Hermes Agent + OpenClaw como sistema operativo personal",
    description: "Recorrido por un sistema personal de agentes con Hermes Agent y OpenClaw para automatizar proyectos, monitoreo, tareas del hogar y flujos de trabajo desde un Mac Mini.",
    date: "2026-07-16",
    youtubeId: "3cGb6i2yrcM",
    tags: ["Hermes Agent", "OpenClaw", "AI Agents"],
    featured: true,
    lang: "es",
  },
  {
    title: "Google ADK en acción — Lo que aprendí construyendo agentes de IA con Python",
    description: "Exploración práctica de Google ADK para construir agentes IA con Python y aprendizajes de implementación.",
    date: "2026-04-06",
    youtubeId: "gYGO_CTVCg8",
    tags: ["Google ADK", "Python", "AI Agents"],
    featured: true,
    lang: "es",
  },
  {
    title: "Reconversión laboral con IA: descubre tu próximo camino profesional | Vocari",
    description: "Demo y contexto de Vocari como plataforma de reconversión laboral y orientación con inteligencia artificial.",
    date: "2026-04-03",
    youtubeId: "i8aHXES2KQQ",
    tags: ["Vocari", "AI", "Career"],
    featured: true,
    lang: "es",
  },
  {
    title: "AnclaIA — Diagnóstico de equipos marítimos con IA | Portfolio Demo",
    description: "Demo de diagnóstico técnico con IA aplicado a equipamiento marítimo y flujos de soporte especializado.",
    date: "2026-03-30",
    youtubeId: "nmWwldc5VHY",
    tags: ["RAG", "Diagnostics", "Portfolio"],
    featured: true,
    lang: "es",
  },
  {
    title: "Implementación personalizada de OpenClaw",
    description: "Implementación y análisis de OpenClaw como pieza de automatización e integración para sistemas personales.",
    date: "2026-03-22",
    youtubeId: "ulnlxVE5jxY",
    tags: ["OpenClaw", "Automation", "AI"],
    featured: true,
    lang: "es",
  },
  {
    title: "Vocari: Construí una Plataforma de IA para Orientación Vocacional en 4 Semanas — Demo Completo",
    description: "Recorrido completo por Vocari, desde la idea hasta una plataforma IA funcional para orientación vocacional.",
    date: "2026-03-22",
    youtubeId: "88If8b_icwI",
    tags: ["Vocari", "Product", "AI"],
    featured: true,
    lang: "es",
  },
  {
    title: "Construí una App Experimental de Salud con IA en menos de 2 horas (con Claude Code)",
    description: "Experimento rápido de construcción de producto con asistencia de IA aplicada a una app de salud.",
    date: "2026-01-22",
    youtubeId: "OLgVLgZT27c",
    tags: ["Claude Code", "Prototype", "AI"],
    featured: true,
    lang: "es",
  },
  {
    title: "Bienvenido a este video donde te presento JSON AI Inspector",
    description: "Demo de JSON AI Inspector, una herramienta developer para analizar y trabajar con estructuras JSON usando IA.",
    date: "2025-04-19",
    youtubeId: "oVpF1bNhj1s",
    tags: ["Developer Tools", "JSON", "AI"],
    lang: "es",
  },
  {
    title: "Agentes Copilot: La IA que Planifica y Colabora Contigo | Descubre Cómo Funciona en LangGraph",
    description: "Introducción práctica a agentes tipo Copilot, planificación y colaboración usando LangGraph.",
    date: "2025-01-19",
    youtubeId: "CHNAl6_7SGM",
    tags: ["LangGraph", "AI Agents", "Copilot"],
    lang: "es",
  },
  {
    title: "Talleres de Python e Inteligencia Artificial generativa para pycon Chile",
    description: "Contenido de talleres sobre Python e IA generativa preparado para comunidad técnica en Chile.",
    date: "2025-01-18",
    youtubeId: "6d1KYMZYFt8",
    tags: ["Python", "GenAI", "Workshop"],
    lang: "es",
  },
  {
    title: "Roadmap 2025 para IA Generativa y AI Engineering: Introducción Español",
    description: "Mapa inicial para orientar aprendizaje y práctica profesional en IA generativa y AI Engineering.",
    date: "2025-01-03",
    youtubeId: "3fSlG5eFs90",
    tags: ["Roadmap", "AI Engineering", "GenAI"],
    lang: "es",
  },
] satisfies Video[];

export const videos: Video[] = videoCatalog.toSorted(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const featuredVideos = videos.filter((video) => video.featured).slice(0, 6);
