---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 2: Un LLM por dentro, sin matemáticas: tokens, contexto e inferencia"
description: "Qué recibe y qué devuelve un modelo de lenguaje, por qué el contexto tiene límites y cómo comparar dos instrucciones sin atribuir causas que no mediste."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "LLM", "Tokens", "Contexto", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 2
draft: true
reviewStatus: draft
lang: es
type: article
time: 8
---

> **Día 2 de 24 · Fundamentos.** Al terminar este artículo podrás explicar qué entra y qué sale de un modelo de lenguaje, qué es un token, por qué la ventana de contexto es un límite real y cómo registrar la comparación de dos instrucciones sin sacar conclusiones que no mediste.

## El problema: la respuesta cambió y no sabes por qué

Imagina que le pides a un modelo el resumen de un issue largo. Con una instrucción, el resumen es preciso; con otra, omite un detalle importante. Es tentador concluir «la segunda instrucción es mejor». Pero entre una prueba y otra pudo cambiar el largo del texto que recibió el modelo, qué quedó fuera del contexto o simplemente la variación natural de la generación. Para depurar un sistema con IA necesitas saber, primero, qué recibió exactamente el modelo.

## Tokens: la unidad con la que trabaja el modelo

Un modelo de lenguaje de gran escala (LLM, por *Large Language Model*) no lee palabras: lee **tokens**, las piezas en que un tokenizador divide el texto. Un token puede ser una palabra, un fragmento o un signo de puntuación. Por eso «cuántas palabras» no equivale a «cuántos tokens».

Un hecho útil de la documentación de precios de Anthropic: el número de tokens para un mismo texto depende del tokenizador de cada modelo, del idioma y del tipo de contenido. La página indica que algunos modelos recientes usan un tokenizador nuevo que produce aproximadamente un 30 % más de tokens para el mismo texto que los modelos anteriores. Conclusión práctica: no extrapoles el conteo de un modelo a otro; mídelo con el modelo que vas a usar.

## Inferencia y ventana de contexto

**Inferencia** es ejecutar un modelo ya entrenado para obtener un resultado a partir de una entrada. En cada llamada, el modelo recibe una secuencia de tokens y genera la continuación.

La **ventana de contexto** es todo lo que el modelo puede considerar en una llamada, y la documentación aclara que incluye también la respuesta que genera. Cuenta todo: instrucciones del sistema, mensajes anteriores, resultados de herramientas, documentos y la salida. En una conversación, cada turno se acumula, así que el historial ocupa espacio en cada llamada nueva.

Dos consecuencias para el diseño:

- **El límite es real.** Si la entrada sola excede la ventana, la API rechaza la solicitud. Los tamaños dependen del modelo; consúltalos en la documentación vigente.
- **Más contexto no es siempre mejor.** La documentación señala que, a medida que crece el número de tokens, pueden degradarse la precisión y la recuperación de información, y lo llama *context rot*. Elegir qué incluir importa tanto como cuánto cabe.

## Un ejemplo con el repositorio de issues

Tomamos un issue largo del repositorio ficticio del día 1 y probamos dos instrucciones:

```text
Instrucción A: "Resume este issue."
Instrucción B: "Resume este issue en una línea e indica qué pasos permiten reproducirlo."
```

*Ilustrativo, no ejecutado.* Suponiendo que la respuesta B sale más precisa, lo que puedes afirmar es lo observado: «con B, el resumen incluyó los pasos de reproducción». Lo que **no** puedes afirmar sin otra medición es que B sea mejor en general ni por qué lo fue. Para eso harían falta más issues y varias repeticiones.

Para obtener respuestas puedes usar un modelo local o gratuito, o preparar respuestas de ejemplo marcadas como tales. No necesitas una API de pago.

## Mini desafío

1. Elige un problema y escribe dos instrucciones distintas para resolverlo.
2. Ejecútalas con un modelo local o gratuito, o con respuestas de ejemplo que marques como tales.
3. Anota para cada una qué recibió el modelo, su largo aproximado y qué devolvió. Si no tienes un contador de tokens, anota caracteres o palabras y di que es una aproximación.
4. Describe solo las diferencias observadas, sin explicar causas que no mediste, y guarda el registro como `prompt-log.md`.

**Resultado esperado:** un `prompt-log.md` con una fila por prueba: instrucción, tamaño del contexto, salida y diferencias observadas.

## Cómo saber si funcionó

Otra persona puede leer tu registro y reconstruir qué recibió el modelo en cada prueba. Además, cada diferencia que describes aparece en las salidas guardadas, y ninguna frase del tipo «porque el modelo entendió mejor» queda sin una medición que la respalde.

## Error común

Atribuir causas. Una diferencia entre dos respuestas no prueba que la instrucción fue la causa: pudo cambiar el contexto, el modelo o el azar de la generación. Otro supuesto frecuente es creer que «si cabe en la ventana, el modelo lo aprovecha bien»: caber y ser usado con precisión no son lo mismo.

## Relación con Agent Workflow Lab

Tu `prompt-log.md` es la primera pieza de depuración del laboratorio: cuando una ejecución del agente cambie de resultado, el registro permitirá comparar qué instrucción y qué tamaño de contexto tuvo cada intento antes de buscar explicaciones.

## Fuentes

- Claude Docs, *Context windows*. Consultado el 8 de diciembre de 2026; la página no muestra fecha de publicación. https://platform.claude.com/docs/en/build-with-claude/context-windows
- Claude Docs, *Pricing* (para la nota sobre el tokenizador). Consultado el 8 de diciembre de 2026; la página no muestra fecha de publicación y sus precios cambian. https://platform.claude.com/docs/en/about-claude/pricing

## Mañana

Si el tamaño del contexto y el precio dependen del modelo, queda una decisión: cuál usar. En el día 3 armaremos una tabla de criterios para elegir modelo según la tarea, con datos de la documentación o con datos hipotéticos marcados como tales.
