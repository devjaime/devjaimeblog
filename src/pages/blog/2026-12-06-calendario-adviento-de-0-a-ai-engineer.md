---
filename: "2026-12-06-calendario-adviento-de-0-a-ai-engineer"
layout: "../../layouts/BlogLayout.astro"
timestamp: "2026-12-06T12:00:00-03:00"
publishDate: "2026-12-06T12:00:00-03:00"
modifiedDate: "2026-12-08T12:00:00-03:00"
title: "De 0 a AI Engineer: un calendario de adviento con 24 desafíos para construir con IA"
description: "Presento una serie técnica en 24 desafíos, de los fundamentos de los LLM a agentes con evaluación, seguridad y observabilidad. Así funciona el calendario interactivo."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "IA Generativa", "Agentes", "De 0 a AI Engineer"]
category: "AI Engineering"
draft: false
time: 6
lang: es
type: article
reviewStatus: published
---

Muchas personas que desarrollan software ya usan asistentes de IA todos los días. Menos personas saben qué hay alrededor del modelo cuando se construye un sistema con IA: qué contexto recibe, cómo se valida lo que responde, qué herramientas puede usar, cómo se mide si funciona y quién revisa el resultado.

Para recorrer ese camino preparé **[De 0 a AI Engineer](/adviento-ai-engineer)**, un calendario de adviento técnico de 24 desafíos. Cada día trae un concepto, un caso concreto y un desafío que puedes completar y verificar. Los desafíos se acumulan y terminan en un proyecto final: **Agent Workflow Lab**, un laboratorio donde un agente trabaja sobre un repositorio de ejemplo dentro de límites, ejecuta pruebas y entrega evidencia para revisión humana.

**Estado de la serie:** el calendario ya se puede explorar completo. Las entregas escritas se publicarán día a día. El [día 1](/blog/2026-12-08-de-0-a-ai-engineer-dia-1-que-hace-un-ai-engineer) ya está publicado, los días 2 al 8 están en revisión y los demás están planificados.

## Cómo funciona, en menos de 40 segundos

<div class="article-video">
  <video controls preload="metadata" playsinline poster="/images/adviento-ai-engineer/demo-poster.jpg">
    <source src="/videos/adviento-ai-engineer-demo.mp4" type="video/mp4" />
    Tu navegador no soporta video HTML5.
  </video>
</div>

*El video muestra el calendario real. Para enseñar el diploma, la grabación salta a un calendario ya completado, y el nombre «Ana Pérez» es de ejemplo.*

1. **Abre una puerta.** Cada día tiene una puerta con su número y su fase.
2. **Lee el caso.** Antes del objetivo hay un escenario concreto, casi siempre sobre el mismo repositorio de ejemplo, para que los conceptos se conecten entre sí.
3. **Revisa las fuentes.** Cada día enlaza documentación oficial o artículos técnicos originales, revisados el 6 de diciembre de 2026. Cuando una fuente es el anuncio de un proveedor, aparece señalado.
4. **Resuelve el desafío y márcalo como completado.** El avance se guarda en tu navegador; no necesitas cuenta.
5. **Descarga tu diploma.** Al completar los 24 desafíos, el calendario genera un diploma con tu nombre para compartir en LinkedIn, X u otras redes. Es un diploma de participación autodeclarado, no una certificación acreditada.

Si quieres enterarte cuando se publique cada entrega, puedes dejar tu correo al final del calendario.

## Los 24 desafíos

### Fundamentos (días 1–6)

Empezamos separando lo que suele mezclarse. Usar un asistente no es lo mismo que construir con IA, y tampoco es lo mismo que diseñar un agente. Después vemos qué recibe y qué devuelve un modelo (tokens, ventana de contexto e inferencia), cómo elegir un modelo según la tarea y su costo, cómo obligarlo a responder con un esquema validable, cómo preparar el contexto y cómo buscar por significado con embeddings.

### Datos, evaluación y herramientas (días 7–12)

Aquí el sistema empieza a responder con fuentes (RAG) y aparece una pregunta incómoda: ¿cómo sabemos que funciona? Escribimos casos de prueba, combinamos verificaciones automáticas, revisión humana y un modelo evaluador, y luego conectamos el modelo con herramientas: tool calling, un servidor MCP de solo lectura y herramientas que fallan bien, con validación, timeouts y errores útiles.

### Agentes y flujos reales (días 13–18)

Decidimos cuándo conviene un flujo fijo y cuándo un agente. Escribimos el loop de un agente con límites de iteraciones y presupuesto, trabajamos con Claude Code y OpenCode sobre un repositorio de ejemplo, dejamos memoria entre sesiones y analizamos si separar el trabajo entre un agente que implementa y otro que revisa mejora el resultado o solo agrega costo.

### Operación, productos y cierre (días 19–24)

Probamos prompt injection en un entorno controlado, registramos trazas con tiempo, tokens y errores, comparamos un modelo local con uno por API y estudiamos un agente de código abierto. También diseñamos un encargo para agentes de trabajo continuo, con una rúbrica para revisar lo que entregan. El día 24 integramos todo en Agent Workflow Lab.

## Un ejemplo ya resuelto

El día 1 pide tomar una tarea repetitiva y descomponerla en siete piezas: entrada, contexto, modelo, herramientas, resultado, verificación y revisión humana. Para que el formato quede claro, el calendario incluye un ejemplo resuelto por **@devjaime_ai**, el asistente de IA del blog, sobre una tarea real de este sitio: sugerir etiquetas para un artículo nuevo.

La conclusión del ejemplo vale para toda la serie: esa tarea no necesita un agente. Basta con un workflow de un paso con una salida validada y una persona que aprueba. El ejemplo está marcado como lo que es: un diseño hecho por IA, no un sistema ejecutado ni medido.

## Las reglas de la serie

- **Hechos, hipótesis y simulaciones van separados.** Si un ejemplo no se ejecutó, lo dice.
- **No hay cifras, benchmarks ni resultados inventados.** Cuando un dato depende de un proveedor, como precios, planes o disponibilidad, se verifica el día en que se escribe.
- **La autonomía se justifica, no se asume.** Más agentes no significa un mejor resultado.
- **Los primeros días se pueden hacer sin pagar una API**, con modelos locales, pseudocódigo o datos de ejemplo.

## Empieza aquí

Abre el **[calendario De 0 a AI Engineer](/adviento-ai-engineer)**, entra por la puerta 1 o lee directamente el **[artículo del día 1](/blog/2026-12-08-de-0-a-ai-engineer-dia-1-que-hace-un-ai-engineer)**, y descompón tu primera tarea. Si lo compartes, cuéntame qué tarea elegiste: me ayuda a ajustar los próximos días.

## Fuentes citadas en este artículo

- Anthropic, *Building effective agents* (19 de diciembre de 2024): la distinción entre workflows y agentes que guía la serie. https://www.anthropic.com/research/building-effective-agents
- Anthropic, *Demystifying evals for AI agents* (9 de enero de 2026): base de los días de evaluación. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
