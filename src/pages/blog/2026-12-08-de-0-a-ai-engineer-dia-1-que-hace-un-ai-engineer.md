---
filename: "2026-12-08-de-0-a-ai-engineer-dia-1-que-hace-un-ai-engineer"
layout: "../../layouts/BlogLayout.astro"
timestamp: "2026-12-08T12:00:00-03:00"
publishDate: "2026-12-08T12:00:00-03:00"
modifiedDate: "2026-12-08T12:00:00-03:00"
title: "Día 1: ¿Qué hace un AI Engineer?"
description: "Usar un asistente, construir con IA y diseñar sistemas agénticos son trabajos distintos. Primer día de la serie De 0 a AI Engineer."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "IA Generativa", "Agentes", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 1
draft: false
time: 7
lang: es
type: article
reviewStatus: published
---

*Este artículo es la puerta 1 del calendario [De 0 a AI Engineer](/adviento-ai-engineer): 24 desafíos para construir con IA, de los fundamentos a un agente con evidencia para revisión humana.*

> **Día 1 de 24 · Fundamentos.** Al terminar este artículo podrás distinguir tres trabajos que suelen mezclarse: usar un asistente de IA, hacer ingeniería con IA y diseñar un sistema agéntico. También tendrás un caso de uso descompuesto en sus piezas, que usaremos durante toda la serie.

## El problema: «hago cosas con IA» no describe un trabajo

Pedirle a un chat que explique un error, conectar una API de un modelo a un formulario y construir un sistema que abre pull requests sin intervención son actividades muy diferentes. Las tres se describen igual: «trabajo con IA». Esa ambigüedad tiene un costo práctico. Si no sabes qué parte del sistema estás diseñando, tampoco sabes qué medir, qué puede fallar ni quién debe revisar el resultado.

Esta serie parte separando esas capas, porque cada una exige habilidades distintas.

## Tres niveles de trabajo

**1. Usar un asistente.** Una persona conversa con un modelo, por ejemplo para resumir un documento o generar un borrador. La persona decide qué contexto entrega, interpreta la respuesta y asume la verificación. Es útil y es el punto de partida de casi todos, pero el «sistema» es la conversación.

**2. Ingeniería con IA (AI Engineering).** Se construye software en el que un modelo de lenguaje de gran escala (LLM, por *Large Language Model*) es un componente más. Aparecen preguntas de ingeniería: qué datos recibe el modelo, en qué formato debe responder, cómo se valida la salida, cuánto cuesta cada llamada, qué pasa si el proveedor no responde y cómo saber si una versión nueva es mejor que la anterior. La guía de Google Cloud para desarrollar aplicaciones generativas describe este ciclo: elegir un modelo, diseñar instrucciones, personalizar con herramientas o datos, evaluar y desplegar.

**3. Diseñar sistemas agénticos.** El modelo recibe herramientas y cierto margen para decidir los pasos. Anthropic separa dos variantes: los *workflows*, donde el código define el recorrido, y los agentes, donde el modelo dirige dinámicamente su proceso y el uso de herramientas. Su recomendación es empezar por la solución más simple que funcione y agregar autonomía solo cuando el problema la necesita. Ese criterio será recurrente en la serie.

Un AI Engineer trabaja sobre todo en los niveles 2 y 3. No entrena modelos desde cero; diseña el sistema que rodea al modelo: contexto, herramientas, permisos, evaluación, costos y revisión humana.

## Un ejemplo con piezas visibles

Imagina un repositorio de ejemplo con decenas de *issues* abiertos sin clasificar. Queremos un asistente que, para cada issue nuevo, proponga una etiqueta (`bug`, `feature` o `docs`) y un resumen de una línea.

Descompuesto, el caso se ve así:

```text
Entrada      → título y cuerpo del issue
Contexto     → lista de etiquetas permitidas y 3 ejemplos ya clasificados
Modelo       → un LLM accesible por API o local
Herramientas → ninguna en la versión 1; lectura del repositorio en una versión 2
Resultado    → { "label": "bug", "summary": "..." }
Verificación → ¿la etiqueta pertenece a la lista? ¿coincide con lo que haría una persona?
Revisión     → una persona aprueba antes de aplicar la etiqueta
```

*Esquema ilustrativo, no ejecutado.*

Al separarlo aparecen decisiones que en una conversación quedan implícitas. ¿Qué pasa si el modelo inventa una etiqueta que no existe? ¿Cómo sabemos si acierta más de lo que falla? ¿Necesita leer el código, o le basta el texto del issue? La primera versión no requiere herramientas ni autonomía: es un *workflow* de un paso con una salida validada. Agregar un agente sería complejidad sin un beneficio demostrado.

## Mini desafío

1. Elige una tarea repetitiva de tu trabajo o de un proyecto personal que no contenga datos sensibles.
2. Escribe en una línea qué problema resuelve y para quién.
3. Completa la plantilla del ejemplo: entrada, contexto, modelo, herramientas, resultado, verificación y revisión.
4. Clasifícala: ¿basta con un asistente, conviene un workflow o requiere un agente? Justifícalo en dos frases.

**Resultado esperado:** una lista o diagrama de una página con las siete piezas y la clasificación justificada.

## Cómo saber si funcionó

Tu descomposición está completa si otra persona puede responder, solo leyéndola, tres preguntas: qué recibe el sistema, cómo se comprueba que la salida es correcta y en qué punto interviene un humano. Si la fila de verificación dice «revisarlo», todavía falta: escribe qué se revisa y con qué criterio.

## Error común

Pensar que más autonomía equivale a un sistema mejor. Un agente puede encadenar errores, consumir más tokens y ser más difícil de depurar que un flujo fijo. La autonomía tiene que justificarse con un problema que el flujo fijo no resuelve, y esa justificación debería poder medirse. Tampoco existe un único perfil oficial de «AI Engineer»: el término se usa de maneras distintas según la empresa. Aquí lo usamos para describir el trabajo de construir sistemas confiables alrededor de modelos.

## Relación con Agent Workflow Lab

El proyecto final de la serie es un laboratorio que recibe una tarea pequeña sobre un repositorio de ejemplo, deja que un agente planifique y trabaje dentro de límites, ejecuta verificaciones y entrega un informe con evidencia. La plantilla de hoy es su primera pieza: cada tarea del laboratorio empezará declarando entrada, contexto, herramientas, resultado esperado y criterio de verificación.

## Fuentes

- Anthropic, *Building effective agents* (19 de diciembre de 2024). La propia página advierte que parte del panorama de herramientas cambió desde su publicación; la distinción entre workflows y agentes sigue siendo útil. https://www.anthropic.com/research/building-effective-agents
- Anthropic, *Effective context engineering for AI agents* (29 de septiembre de 2025). https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- Anthropic, *Demystifying evals for AI agents* (9 de enero de 2026). https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- Google Cloud, *Develop a generative AI application*. https://docs.cloud.google.com/docs/ai-ml/generative-ai/develop-generative-ai-application

## Mañana

Si el modelo es una pieza del sistema, conviene entender qué recibe y qué devuelve. En el día 2 veremos tokens, ventana de contexto e inferencia, y compararemos dos instrucciones sobre el mismo problema sin sacar conclusiones que no hayamos medido.
