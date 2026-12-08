---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 5: Del prompt al contexto, qué información necesita el modelo"
description: "Separar instrucciones, contexto y evidencia cambia lo que el modelo puede hacer bien. Quinto día de la serie De 0 a AI Engineer."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "Context Engineering", "Prompts", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 5
draft: true
reviewStatus: draft
lang: es
type: article
time: 7
---

> **Día 5 de 24 · Fundamentos.** Al terminar este artículo podrás separar lo que le dices al modelo (instrucciones), lo que le entregas para trabajar (contexto) y lo que debe sostener su respuesta (evidencia). También tendrás una plantilla de contexto para consultar un repositorio de ejemplo.

## El problema: más información no es mejor información

En el día 4 le dimos al modelo un contrato para su salida. Ahora miramos la otra mitad: qué entra. Imagina que preguntas, sobre el repositorio de ejemplo de issues: «¿dónde se valida el login?». Tienes dos tentaciones opuestas. Una es pegar todo el repositorio y confiar en que el modelo encuentre la respuesta. La otra es pegar solo la pregunta y esperar que adivine.

Ambas fallan por razones distintas. Sin información, el modelo rellena huecos con suposiciones. Con demasiada, la información relevante compite con la irrelevante dentro de una ventana de contexto limitada (el máximo de tokens que el modelo considera en una llamada, como vimos en el día 2).

## Tres cosas que suelen mezclarse

- **Instrucciones:** qué debe hacer y cómo. «Responde indicando archivo y función. Si no lo encuentras, dilo.»
- **Contexto:** el material de trabajo que el modelo no puede conocer por sí solo: los archivos, la estructura de carpetas, las convenciones del proyecto.
- **Evidencia:** los fragmentos concretos que respaldan la respuesta. Lo ideal es que la respuesta pueda señalarlos, para que una persona los compruebe.

Anthropic llama *context engineering* a la práctica de decidir qué información entra al modelo en cada paso, más allá de redactar bien el prompt. Su artículo lo presenta como un trabajo iterativo, porque en un agente el contexto se vuelve a armar cada vez que se genera información nueva. También describe el *context rot*: a medida que la ventana se llena, la capacidad del modelo para recuperar con precisión datos de ella tiende a bajar. Eso sugiere tratar el contexto como un recurso escaso. No implica que un contexto corto sea siempre mejor: depende de la tarea.

## Un ejemplo

Pregunta: «¿dónde se valida el login?», sobre el repositorio ficticio de issues. Preparamos dos contextos.

```text
Contexto A (amplio)
  Instrucciones: responde indicando archivo y función.
  Contexto:      árbol de carpetas completo + contenido de todos los archivos.
  Evidencia:     (la deberá encontrar el modelo)

Contexto B (acotado)
  Instrucciones: responde indicando archivo y función; si falta información, dilo.
  Contexto:      árbol de carpetas + 3 archivos elegidos por ti (rutas, auth, tests de auth).
  Evidencia:     esos 3 archivos, con número de línea.
```

*Esquema ilustrativo, no ejecutado.*

Ningún contexto es «el correcto» de antemano. En el A no se pierde información, pero introduce ruido y consume espacio. El B es más claro, pero depende de que tú hayas elegido bien: si el login se valida en un cuarto archivo, el modelo no tiene forma de saberlo y podría responder con seguridad algo incompleto. Esa es la diferencia que queremos observar, no suponer.

## Mini desafío

1. Elige una pregunta sobre un repositorio de ejemplo, como dónde se valida el login. Si no tienes uno, usa un repositorio pequeño público o escribe 4 o 5 archivos cortos inventados.
2. Arma un contexto amplio con muchos archivos y otro acotado con solo los relevantes.
3. En cada uno, separa con títulos las instrucciones, el contexto y la evidencia.
4. Compara qué información aporta cada contexto, cuál distrae y qué límites tiene. Guarda la comparación.

**Camino sin API de pago:** no necesitas ejecutar el modelo. Puedes hacer el ejercicio en papel, o probarlo con un modelo local o un plan gratuito. Si no ejecutas nada, la comparación describe qué información contiene cada contexto, no qué respondería el modelo.

**Resultado esperado:** un documento con los dos contextos armados y una tabla que indique, por contexto, qué información entrega, qué le falta y qué ruido agrega.

## Cómo saber si funcionó

Otra persona, leyendo tu comparación, debería poder responder: ¿qué archivos incluía cada contexto?, ¿qué información útil faltaba en cada uno? y ¿qué parte de cada contexto era instrucción, contexto o evidencia? Si hiciste una prueba real, anota qué respondió cada versión sin atribuir la diferencia a una sola causa: cambiaron varias cosas a la vez.

## Error común

Concluir que «el contexto acotado funciona mejor» a partir de un solo caso. Una sola pregunta no demuestra una regla general, y dos contextos que difieren en varios aspectos a la vez no permiten saber cuál diferencia importó. Tampoco conviene suponer que la información que entregaste fue usada: el modelo puede ignorarla. Medir esto de forma repetible es el tema de los días 8 y 9.

## Relación con Agent Workflow Lab

La pieza de hoy es una plantilla de contexto que separa instrucciones, contexto y evidencia sobre el repositorio de ejemplo. El laboratorio la usará para armar lo que el agente ve en cada ejecución, de modo que cada tarea declare qué recibió.

## Fuentes

- Anthropic, *Effective context engineering for AI agents* (29 de septiembre de 2025; verificado con WebFetch el 8 de diciembre de 2026: responde). https://www.anthropic.com/research/effective-context-engineering-for-ai-agents

## Mañana

Hoy elegimos el contexto a mano. Cuando hay muchos documentos, hace falta una forma de encontrar los relevantes por su significado y no solo por palabras. En el día 6 veremos embeddings.
