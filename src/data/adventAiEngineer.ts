// Editorial plan for the "De 0 a AI Engineer" advent series.
// Days are numbered without calendar dates on purpose: publication dates
// have not been approved yet. Do not add dates or mark a day as published
// without an explicit editorial decision.

export type AdventPhaseId = "fundamentos" | "datos" | "agentes" | "operacion";

export type AdventStatus = "draft" | "planned";

export interface AdventPhase {
  id: AdventPhaseId;
  label: string;
  range: string;
  summary: string;
}

export interface AdventDay {
  day: number;
  phase: AdventPhaseId;
  title: string;
  objective: string;
  challenge: string;
  deliverable: string;
  status: AdventStatus;
}

export const ADVENT_SERIES = {
  title: "De 0 a AI Engineer",
  subtitle: "24 días construyendo con inteligencia artificial",
  project: "Agent Workflow Lab",
  pitch:
    "Un calendario de adviento técnico: 24 entregas cortas y progresivas, cada una con un concepto, un ejemplo y un desafío práctico que se acumulan hasta un laboratorio para diseñar, ejecutar y evaluar un flujo de desarrollo con agentes.",
  flow: [
    "Tarea y criterios",
    "Contexto",
    "Plan",
    "Herramientas",
    "Pruebas",
    "Evidencia",
    "Revisión humana",
  ],
} as const;

export const ADVENT_PHASES: AdventPhase[] = [
  {
    id: "fundamentos",
    label: "Fundamentos",
    range: "Días 1–6",
    summary: "Qué hace un AI Engineer, cómo responde un modelo y cómo darle forma a su salida y a su contexto.",
  },
  {
    id: "datos",
    label: "Datos, evaluación y herramientas",
    range: "Días 7–12",
    summary: "Recuperar información, medir respuestas y conectar el modelo con herramientas de forma segura.",
  },
  {
    id: "agentes",
    label: "Agentes y flujos reales",
    range: "Días 13–18",
    summary: "Loops, harness, agentes de código, memoria y delegación, con límites y verificación.",
  },
  {
    id: "operacion",
    label: "Operación, productos y cierre",
    range: "Días 19–24",
    summary: "Seguridad, observabilidad, modelos locales, agentes de trabajo continuo y el proyecto final.",
  },
];

export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    phase: "fundamentos",
    title: "¿Qué hace un AI Engineer?",
    objective: "Diferenciar usar un asistente, hacer ingeniería de IA y diseñar sistemas agénticos.",
    challenge: "Describir un caso de uso y separar entradas, modelo, datos, herramientas y resultado.",
    deliverable: "Un diagrama o lista con el problema y sus componentes.",
    status: "draft",
  },
  {
    day: 2,
    phase: "fundamentos",
    title: "Un LLM por dentro, sin matemáticas: tokens, contexto e inferencia",
    objective: "Entender qué recibe y qué devuelve un modelo, y por qué el contexto tiene límites.",
    challenge: "Comparar dos instrucciones sobre el mismo problema y registrar las diferencias.",
    deliverable: "Una comparación que no atribuye causas que no se midieron.",
    status: "planned",
  },
  {
    day: 3,
    phase: "fundamentos",
    title: "Elegir modelo: capacidad, latencia y costo",
    objective: "Seleccionar un modelo según la tarea y no según la moda.",
    challenge: "Armar una tabla de dos modelos con documentación y precios vigentes, o con datos hipotéticos marcados.",
    deliverable: "Criterios de selección, sin resultados inventados.",
    status: "planned",
  },
  {
    day: 4,
    phase: "fundamentos",
    title: "Structured outputs: que el modelo responda con un contrato",
    objective: "Definir esquemas y validar la salida de un modelo.",
    challenge: "Diseñar un JSON Schema para una tarea con título, criterios y prioridad, y validarlo.",
    deliverable: "JSON válido y casos de error documentados.",
    status: "planned",
  },
  {
    day: 5,
    phase: "fundamentos",
    title: "Del prompt al contexto: qué información necesita el modelo",
    objective: "Separar instrucciones, contexto y evidencia.",
    challenge: "Preparar dos contextos distintos para analizar un repositorio de ejemplo.",
    deliverable: "Comparación de la información entregada y sus límites.",
    status: "planned",
  },
  {
    day: 6,
    phase: "fundamentos",
    title: "Embeddings: buscar por significado",
    objective: "Representar contenido para encontrar información relacionada.",
    challenge: "Crear un conjunto pequeño de documentos y diseñar una consulta semántica (pseudocódigo si no hay modelo).",
    deliverable: "Explicación de la similitud y de sus límites.",
    status: "planned",
  },
  {
    day: 7,
    phase: "datos",
    title: "RAG: responder con fuentes",
    objective: "Recuperar fragmentos relevantes y fundamentar una respuesta.",
    challenge: "Construir o bosquejar un buscador sobre 3–5 documentos de ejemplo.",
    deliverable: "Respuesta con referencias y un caso sin información suficiente.",
    status: "planned",
  },
  {
    day: 8,
    phase: "datos",
    title: "Evals: definir qué es «funciona»",
    objective: "Escribir criterios de éxito y un dataset de prueba.",
    challenge: "Crear 10 casos para evaluar preguntas sobre el repositorio.",
    deliverable: "Archivo de casos con entrada, expectativa y criterio de aprobación.",
    status: "planned",
  },
  {
    day: 9,
    phase: "datos",
    title: "Evaluar respuestas y agentes: código, personas y modelo juez",
    objective: "Combinar checks determinísticos, revisión humana y un modelo evaluador.",
    challenge: "Validar automáticamente algunos casos y revisar otros a mano.",
    deliverable: "Informe que separa lo medido de lo opinado.",
    status: "planned",
  },
  {
    day: 10,
    phase: "datos",
    title: "Tool calling: cuando el modelo pide ayuda",
    objective: "Entender cómo un modelo solicita funciones que ejecuta la aplicación.",
    challenge: "Diseñar una herramienta de solo lectura que devuelva el estado de un repositorio.",
    deliverable: "Esquema de entrada, salida, error y permisos.",
    status: "planned",
  },
  {
    day: 11,
    phase: "datos",
    title: "MCP: un protocolo para conectar herramientas",
    objective: "Conocer herramientas, recursos y la relación entre clientes y servidores.",
    challenge: "Crear o bosquejar un servidor MCP mínimo de lectura con la documentación vigente.",
    deliverable: "Ejemplo de llamada, respuesta y restricciones.",
    status: "planned",
  },
  {
    day: 12,
    phase: "datos",
    title: "Herramientas que fallan bien",
    objective: "Diseñar interfaces claras, errores útiles, timeouts e idempotencia.",
    challenge: "Mejorar la herramienta del día 10 u 11 con validación y manejo de fallos.",
    deliverable: "Prueba con entrada inválida y explicación del comportamiento.",
    status: "planned",
  },
  {
    day: 13,
    phase: "agentes",
    title: "¿Agente o workflow?",
    objective: "Decidir cuándo conviene un flujo fijo y cuándo dejar decisiones al modelo.",
    challenge: "Diseñar un flujo fijo y una alternativa con decisiones del modelo para el mismo problema.",
    deliverable: "Tabla de trade-offs.",
    status: "planned",
  },
  {
    day: 14,
    phase: "agentes",
    title: "El loop del agente y su harness",
    objective: "Planificar, actuar, observar, verificar y saber cuándo detenerse.",
    challenge: "Escribir pseudocódigo de un loop con límite de iteraciones y presupuesto.",
    deliverable: "Estados de éxito, fallo, bloqueo y revisión.",
    status: "planned",
  },
  {
    day: 15,
    phase: "agentes",
    title: "Claude Code en un repositorio de ejemplo",
    objective: "Usar instrucciones de proyecto, skills y verificación.",
    challenge: "Agregar una funcionalidad pequeña a un repositorio de ejemplo y ejecutar sus pruebas.",
    deliverable: "Diff y resultados reales; si no se ejecuta, queda marcado como guía.",
    status: "planned",
  },
  {
    day: 16,
    phase: "agentes",
    title: "OpenCode: un revisor que no puede editar",
    objective: "Configurar agentes y permisos.",
    challenge: "Definir un revisor que inspeccione cambios sin modificarlos, con la sintaxis vigente.",
    deliverable: "Revisión con evidencia y permisos descritos.",
    status: "planned",
  },
  {
    day: 17,
    phase: "agentes",
    title: "Memoria y estado entre sesiones",
    objective: "Dar continuidad al trabajo y decidir qué información caduca.",
    challenge: "Crear un archivo de progreso con objetivo, decisiones, pruebas y pendientes.",
    deliverable: "Una sesión posterior entiende el siguiente paso.",
    status: "planned",
  },
  {
    day: 18,
    phase: "agentes",
    title: "Multiagente: cuándo sumar especialistas",
    objective: "Comparar delegación con un único agente.",
    challenge: "Diseñar un agente implementador y uno revisor, y justificar la separación.",
    deliverable: "Roles, entradas, salidas y límites, sin asumir que mejora el resultado.",
    status: "planned",
  },
  {
    day: 19,
    phase: "operacion",
    title: "Seguridad de agentes: prompt injection, permisos y secretos",
    objective: "Tratar el contenido externo como dato no confiable.",
    challenge: "Agregar un documento con una instrucción adversarial ficticia en un entorno de prueba.",
    deliverable: "Comportamiento observado y límites de la prueba documentados.",
    status: "planned",
  },
  {
    day: 20,
    phase: "operacion",
    title: "Observabilidad y costos",
    objective: "Registrar trazas, tiempo, tokens y fallos.",
    challenge: "Registrar una ejecución de ejemplo con datos reales o simulados identificados.",
    deliverable: "Una traza legible que permite investigar un fallo.",
    status: "planned",
  },
  {
    day: 21,
    phase: "operacion",
    title: "Modelos locales: memoria, cuantización y compromisos",
    objective: "Evaluar cuándo un modelo local es viable frente a una API.",
    challenge: "Comparar un modelo local y uno por API para una tarea concreta.",
    deliverable: "Tabla de requisitos y resultados; si no se probó, se indica como estimación.",
    status: "planned",
  },
  {
    day: 22,
    phase: "operacion",
    title: "Hermes Agent: estudiar un agente de código abierto",
    objective: "Leer la arquitectura de un agente real: memoria, herramientas y skills.",
    challenge: "Inspeccionar su documentación y probar una tarea simple si es viable.",
    deliverable: "Nota de arquitectura con fuentes y limitaciones.",
    status: "planned",
  },
  {
    day: 23,
    phase: "operacion",
    title: "Agentes de trabajo continuo: encargar y revisar",
    objective: "Especificar un encargo para agentes como Grok Bot o dot y revisar lo que entregan.",
    challenge: "Diseñar un encargo de investigación técnica con fuentes y entregable en borrador.",
    deliverable: "Especificación del encargo y rúbrica de revisión, sin simular una ejecución.",
    status: "planned",
  },
  {
    day: 24,
    phase: "operacion",
    title: "Proyecto final: Agent Workflow Lab",
    objective: "Integrar tarea, contexto, herramientas, ejecución controlada, pruebas y evidencia.",
    challenge: "Preparar una demo mínima, un README y una lista de decisiones.",
    deliverable: "Flujo reproducible o diseño marcado como no ejecutado, con límites y siguientes pasos.",
    status: "planned",
  },
];
