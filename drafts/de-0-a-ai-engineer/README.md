# De 0 a AI Engineer: primera entrega editorial (borrador)

Preparado el 6 de diciembre de 2026, hora de Chile. Nada de esta carpeta está publicado ni programado.

## 1. Propuesta editorial

*De 0 a AI Engineer* es un calendario de adviento técnico de 24 entregas cortas para desarrolladores que ya usan asistentes de IA y quieren construir los sistemas que los rodean. Cada día trae un concepto, un ejemplo ligado al desarrollo de software, un mini desafío verificable y su aporte a un proyecto acumulativo: **Agent Workflow Lab**, un laboratorio donde un agente trabaja sobre un repositorio de ejemplo dentro de límites, ejecuta pruebas y entrega evidencia para revisión humana.

La serie avanza en cuatro bloques: fundamentos, datos y evaluación, agentes, y operación. Su sello es la honestidad técnica. Separa hechos, hipótesis y simulaciones, cita documentación vigente y no presenta resultados que no se midieron. Justifica la autonomía con trade-offs en vez de darla por buena. El objetivo de marca es mostrar a un ingeniero que experimenta, mide y explica, no a un vendedor de herramientas.

## 2. Calendario

La fuente de verdad de los 24 días es `src/data/adventAiEngineer.ts`: título, objetivo, desafío, entregable y estado. La página `/adviento-ai-engineer` la renderiza. Resumen:

| Día | Título | Entregable |
|---|---|---|
| 1 | ¿Qué hace un AI Engineer? | Diagrama o lista con el problema y sus componentes |
| 2 | Un LLM por dentro, sin matemáticas | Comparación sin causalidad no medida |
| 3 | Elegir modelo: capacidad, latencia y costo | Criterios de selección, sin resultados inventados |
| 4 | Structured outputs | JSON válido y casos de error |
| 5 | Del prompt al contexto | Comparación de información y límites |
| 6 | Embeddings: buscar por significado | Explicación de similitud y límites |
| 7 | RAG: responder con fuentes | Respuesta con referencias y caso sin información |
| 8 | Evals: definir qué es «funciona» | 10 casos con entrada, expectativa y criterio |
| 9 | Evaluar respuestas y agentes | Informe que separa lo medido de lo opinado |
| 10 | Tool calling | Esquema de entrada, salida, error y permisos |
| 11 | MCP | Llamada, respuesta y restricciones |
| 12 | Herramientas que fallan bien | Prueba de entrada inválida |
| 13 | ¿Agente o workflow? | Tabla de trade-offs |
| 14 | El loop del agente y su harness | Estados de éxito, fallo, bloqueo y revisión |
| 15 | Claude Code en un repositorio de ejemplo | Diff y resultados reales, o guía marcada |
| 16 | OpenCode: un revisor que no puede editar | Revisión con evidencia y permisos |
| 17 | Memoria y estado entre sesiones | Archivo de progreso reutilizable |
| 18 | Multiagente | Roles, entradas, salidas y límites |
| 19 | Seguridad de agentes | Comportamiento ante contenido adversarial ficticio |
| 20 | Observabilidad y costos | Traza legible de una ejecución |
| 21 | Modelos locales | Tabla de requisitos; estimaciones marcadas |
| 22 | Hermes Agent | Nota de arquitectura con fuentes |
| 23 | Agentes de trabajo continuo | Encargo y rúbrica, sin simular ejecución |
| 24 | Proyecto final: Agent Workflow Lab | Demo mínima, README y decisiones |

## 3. Organización de archivos

Esta organización sigue las convenciones reales del blog (Astro y Markdown en `src/pages/blog/`).

```text
src/data/adventAiEngineer.ts          # plan editorial (sin fechas) → alimenta la página
src/data/adventAiEngineer.en.ts       # traducción al inglés del calendario
src/components/advent/                # calendario interactivo (ES y EN)
src/pages/adviento-ai-engineer.astro  # página en español
src/pages/en/advent-ai-engineer.astro # página en inglés
drafts/de-0-a-ai-engineer/            # borradores: Astro NO enruta esta carpeta
  README.md                           # este documento
  00-presentacion-serie.md            # página de presentación
  # día 1 publicado en src/pages/blog/2026-12-08-de-0-a-ai-engineer-dia-1-que-hace-un-ai-engineer.md
  dia-02-tokens-contexto-inferencia.md  # días 2 a 8 en borrador
  dia-03-elegir-modelo.md
  dia-04-structured-outputs.md
  dia-05-del-prompt-al-contexto.md
  dia-06-embeddings-buscar-por-significado.md
  dia-07-rag-responder-con-fuentes.md
  dia-08-evals-definir-que-es-funciona.md
  glosario.md
  GUIA-CONTINUACION.md                # cómo redactar los días siguientes
```

**Por qué fuera de `src/pages/blog/`:** el blog no filtra `draft: true`. Cualquier `.md` en esa carpeta se construye, es accesible por URL y aparece en el índice y en el sitemap. En esta rama también se agregó un filtro de borradores al cargador de artículos como defensa adicional.

**Al publicar un día:** copiar el archivo a `src/pages/blog/AAAA-MM-DD-slug.md`, agregar `filename`, `layout`, `timestamp` y `publishDate`, y cambiar `draft: false` y `reviewStatus: published`. Después, en `src/data/adventAiEngineer.ts`, agregar el enlace y el estado del día. Hoy el modelo de datos solo admite `draft` y `planned`; habría que extenderlo con un estado `published` y un campo `href`.

## 4. Fechas: decisión pendiente

Los días 1 a 5 de diciembre de 2026 ya pasaron. No se fijó ninguna fecha. Hay tres opciones:

1. **Numeración sin fecha.** Es el valor por defecto aplicado en estos borradores y en la página. Se publica a tu ritmo.
2. **Introducción que agrupe los días 1 a 5**, y luego un día por fecha real desde una fecha que apruebes.
3. **Fechas futuras aprobadas por ti**, por ejemplo una entrega diaria o tres por semana.

## 5. Supuestos

- Tono neutro y técnico, alineado con los artículos recientes del blog.
- No se mencionó MascotasShop en el día 1 porque no aportaba al concepto.
- No se atribuyeron experiencias ni resultados personales; la primera persona solo expresa intención.
- Se ajustaron algunos títulos y se conservaron el objetivo, el ejercicio y el vínculo con el proyecto.

## 6. Fuentes consultadas

Verificación de acceso realizada el 6 de diciembre de 2026: todas respondieron.

- https://www.anthropic.com/research/building-effective-agents. Publicada el 19 de diciembre de 2024. La página advierte que parte del panorama de herramientas cambió.
- https://www.anthropic.com/research/effective-context-engineering-for-ai-agents. Publicada el 29 de septiembre de 2025.
- https://www.anthropic.com/research/demystifying-evals-for-ai-agents. Publicada el 9 de enero de 2026.
- https://www.anthropic.com/research/effective-harnesses-for-long-running-agents. Publicada el 26 de noviembre de 2025.
- https://docs.cloud.google.com/docs/ai-ml/generative-ai/develop-generative-ai-application. Sin fecha visible.
- https://code.claude.com/docs/en/overview. Sin fecha visible.
- https://opencode.ai/docs/agents. Sin fecha visible.
- https://modelcontextprotocol.io/docs/getting-started/intro y https://py.sdk.modelcontextprotocol.io/es/get-started/first-steps/. La versión en español es una traducción automática; conviene preferir la inglesa.
- https://github.com/NousResearch/hermes-agent. Licencia MIT; su descripción proviene del propio proyecto.

Fuentes de los días 2 a 8, verificadas el 8 de diciembre de 2026 (todas respondieron):

- https://platform.claude.com/docs/en/build-with-claude/context-windows. Sin fecha visible.
- https://platform.claude.com/docs/en/about-claude/models/overview. Sin fecha visible; redirige a /docs/en/models/overview.
- https://platform.claude.com/docs/en/about-claude/pricing. Sin fecha visible.
- https://platform.claude.com/docs/en/build-with-claude/structured-outputs. Sin fecha visible.
- https://json-schema.org/learn/getting-started-step-by-step. Sin fecha visible.
- https://platform.claude.com/docs/en/build-with-claude/embeddings. Sin fecha visible.
- https://www.anthropic.com/news/contextual-retrieval. Publicada el 19 de septiembre de 2024.
- https://cloud.google.com/blog/products/ai-machine-learning/optimizing-rag-retrieval. Publicada el 18 de diciembre de 2024.
- https://x.ai/news/introducing-grok-bot. Redirige a https://grok.com/news/introducing-grok-bot, anuncio del 11 de agosto de 2026 en beta. Es material del proveedor.
- https://help.openai.com/es-419/articles/20001530-getting-started-with-your-dot. Artículo de ayuda traducido automáticamente. Es material del proveedor.

## 7. Limitaciones de verificación

- No se verificaron https://x.ai/news/grok-bot-1-0 ni las dos fuentes de Google Cloud sobre evaluación de agentes y RAG. Hay que revisarlas al redactar los días 9 y 23.
- Las páginas de producto (Grok Bot y dot) describen capacidades declaradas por el proveedor, no verificadas.
- Ningún código de esta carpeta se ejecutó. El esquema del día 1 está marcado como ilustrativo.
- No se revisaron precios ni planes. El día 3 debe consultarlos en su fecha de redacción.
