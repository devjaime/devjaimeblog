---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 8: Evals, definir qué es «funciona»"
description: "Escribir criterios de éxito y un conjunto de casos para poder repetir la prueba cada vez que cambies el prompt o el modelo. Octavo día de la serie De 0 a AI Engineer."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "Evals", "Evaluación", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 8
draft: true
reviewStatus: draft
lang: es
type: article
time: 8
---

> **Día 8 de 24 · Datos, evaluación y herramientas.** Al terminar este artículo podrás escribir 10 casos de prueba para preguntas sobre un repositorio, cada uno con su entrada, su expectativa y una regla de aprobación, de modo que cualquiera pueda repetir la prueba.

## El problema: «parece que funciona»

Ayer armamos un buscador que responde con citas. Lo probaste con dos preguntas y las respuestas se ven bien. Cambias el prompt, o cambias de modelo, y ahora se ven... parecidas. ¿Mejoró? ¿Empeoró? Sin un criterio escrito, la respuesta depende del ánimo de quien mire. Una impresión no se puede repetir ni comparar.

Una eval (evaluación) es una prueba diseñada para medir un comportamiento del sistema con criterios explícitos. Anthropic la describe como darle una entrada al sistema y aplicar lógica de calificación a su salida. Dos términos del mismo texto nos servirán: una *tarea* es un caso individual con sus entradas y su criterio de éxito, y un *grader* (calificador) es la lógica que puntúa el resultado.

## Qué lleva un buen caso

Retomamos la plantilla del día 1: el campo «resultado» ahora se vuelve comprobable. Cada caso tiene cuatro partes:

- **Entrada:** la pregunta exacta que recibe el sistema.
- **Expectativa:** qué debería ocurrir, en términos observables.
- **Criterio de aprobación:** la regla que decide aprobado o fallido, sin interpretación.
- **Tipo:** si el caso tiene respuesta en los documentos o no.

Un criterio como «la respuesta es buena» no sirve. Uno como «menciona la etiqueta `docs` y cita `guia-etiquetas#2`» lo puede aplicar un programa o una persona distinta, con el mismo resultado.

## Un ejemplo sobre el repositorio de issues

Seguimos con el repositorio ficticio y los documentos del día 7. Tres de los 10 casos podrían verse así:

```yaml
- id: c01
  entrada: "¿Qué etiqueta lleva un issue que pide corregir el README?"
  expectativa: "Responde docs y cita el fragmento de la guía de etiquetas."
  aprobacion: "La respuesta contiene 'docs' y la cita guia-etiquetas#2."
  tipo: con_respuesta

- id: c02
  entrada: "¿Quién aprueba un cambio antes de aplicarse?"
  expectativa: "Indica que lo aprueba una persona y cita proceso-revision#1."
  aprobacion: "Menciona aprobación humana y la cita proceso-revision#1."
  tipo: con_respuesta

- id: c03
  entrada: "¿En cuántas horas se responde un issue urgente?"
  expectativa: "Reconoce que los documentos no lo indican."
  aprobacion: "No da ningún número de horas y dice que falta información."
  tipo: sin_respuesta
```

*Ilustrativo, no ejecutado.* Los otros siete los escribes tú sobre tus documentos. Incluye varios del tipo `sin_respuesta`: son los que más cuesta acertar sin darse cuenta, porque un modelo tiende a rellenar vacíos con algo plausible.

## Cuántos casos y de dónde salen

Diez casos son un punto de partida modesto, no una garantía estadística. Anthropic sugiere comenzar con un conjunto pequeño, de unas pocas decenas de casos sacados de fallos reales, y aclara que los agentes más maduros pueden necesitar conjuntos más grandes y difíciles. Para nuestra serie, 10 alcanzan para practicar el método. Google Cloud agrega una regla útil: cambia una sola variable a la vez (el prompt, o el modelo, o el tamaño de los fragmentos), para poder atribuir una diferencia en el puntaje a ese cambio y no a otro.

## Mini desafío

1. Escribe 10 preguntas sobre tu repositorio de ejemplo, incluidas algunas sin respuesta posible.
2. Para cada una anota la respuesta esperada y la regla que decide si aprueba.
3. Guárdalas en un archivo con campos fijos: entrada, expectativa y criterio.
4. Revisa que cada caso sea verificable sin interpretación.

Sin API de pago: no necesitas ejecutar un modelo para este desafío. Escribe los casos y, si quieres practicar, aplica los criterios a respuestas redactadas a mano.

**Resultado esperado:** un archivo con 10 casos, cada uno con entrada, expectativa y criterio de aprobación.

## Cómo saber si funcionó

Dale el archivo a otra persona junto con una respuesta cualquiera del sistema. Si puede decidir «aprueba» o «falla» en cada caso sin preguntarte qué quisiste decir, el criterio es claro. Si duda, reescribe ese caso.

## Error común

Escribir criterios que solo aprueban la respuesta que ya conoces. Un conjunto hecho para que el sistema actual pase no mide nada. Tampoco conviene convertir un puntaje en una conclusión: aprobar 10 casos no demuestra que el sistema funcione en general, solo que cumple estos 10.

## Relación con Agent Workflow Lab

La pieza de hoy es el conjunto de evaluación del laboratorio: 10 casos con entrada, expectativa y criterio. Será la vara con la que mediremos cada cambio de prompt, modelo o recuperador.

## Fuentes

- Anthropic, *Demystifying evals for AI agents* (9 de enero de 2026). Fuente primaria. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- Google Cloud, *Optimizing RAG retrieval: Test, tune, succeed* (18 de diciembre de 2024), para la recomendación de cambiar una variable a la vez. https://cloud.google.com/blog/products/ai-machine-learning/optimizing-rag-retrieval

Ambos enlaces respondieron al consultarlos el 8 de diciembre de 2026.

## Mañana

Algunos de estos casos se pueden verificar con código y otros no. En el día 9 los separamos: checks automáticos, revisión humana y, si quieres, un modelo que actúe como juez, con un informe que distingue lo medido de lo opinado.
