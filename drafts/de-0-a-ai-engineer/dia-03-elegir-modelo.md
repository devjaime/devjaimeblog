---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 3: Elegir modelo: capacidad, latencia y costo"
description: "Cómo elegir un modelo según la tarea y no según la moda: criterios, una tabla comparativa con fuente y fecha, y datos hipotéticos claramente marcados."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "Modelos", "Costos", "Latencia", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 3
draft: true
reviewStatus: draft
lang: es
type: article
time: 8
---

> **Día 3 de 24 · Fundamentos.** Al terminar este artículo podrás definir criterios para elegir un modelo según una tarea concreta, armar una tabla comparativa donde cada dato tiene fuente y fecha, y decidir sin inventar resultados.

## El problema: «usa el más potente» no es un criterio

El clasificador de issues del día 1 funciona. Ahora aparece la pregunta: ¿necesita el modelo más capaz o basta uno más rápido y barato? Elegir el modelo más grande «por si acaso» puede costar más y responder más lento de lo necesario; elegir el más barato sin comprobar puede fallar en lo que la tarea exige. La decisión depende de la tarea, no de la moda.

## Cuatro criterios para empezar

1. **Capacidad.** ¿Qué tan difícil es la tarea? Clasificar un issue en tres etiquetas es distinto de razonar sobre un repositorio entero. La capacidad se comprueba con tus propios ejemplos, no con una descripción de marketing.
2. **Contexto.** ¿Cuántos tokens necesitas enviar y recibir? Recuerda del día 2 que la ventana incluye la respuesta, y que los tokens de un mismo texto varían según el modelo.
3. **Latencia.** ¿Cuánto puede esperar quien usa el sistema? La documentación de Anthropic ofrece una comparación relativa entre modelos (por ejemplo, «rápido» frente a «moderado») y advierte que la latencia real depende del largo del prompt, del largo de la salida y del esfuerzo de razonamiento (cuánto «piensa» el modelo antes de responder, algo que algunos modelos permiten ajustar). Es una orientación, no una medición de tu caso.
4. **Costo.** Los precios se expresan por millón de tokens, con tarifas distintas para entrada y salida. El costo de una tarea es aproximadamente tokens × tarifa, multiplicado por cuántas veces la ejecutas. La propia página de precios recomienda tareas simples en modelos más pequeños y avisa que los precios cambian.

## De dónde sacar los datos

Los datos de un modelo (ventana de contexto, tarifas, latencia comparativa) están en su documentación oficial, que cambia con el tiempo. Por eso cada celda de tu tabla necesita **fuente y fecha de consulta**. Si no puedes consultar la documentación o no quieres usar una API de pago, usa **datos hipotéticos** y márcalos con claridad en la tabla.

## Un ejemplo con el clasificador de issues

Tabla con datos hipotéticos, para mostrar la forma y no los valores:

| Criterio | Modelo A (dato hipotético) | Modelo B (dato hipotético) |
| --- | --- | --- |
| Contexto | 200 mil tokens (hipotético) | 1 millón de tokens (hipotético) |
| Latencia | más rápida (hipotético) | moderada (hipotético) |
| Costo por millón de tokens de entrada | X (placeholder) | Y (placeholder) |
| Fuente y fecha | no aplica, es hipotético | no aplica, es hipotético |

*Ilustrativo, no ejecutado.* Una decisión razonable sería: «el issue promedio cabe de sobra en ambas ventanas, la tarea es simple y se ejecuta muchas veces; pruebo primero con A y subo a B solo si falla en mis ejemplos». Observa que la decisión se apoya en criterios de la tarea y deja una condición verificable, no una afirmación de superioridad.

## Mini desafío

1. Define la tarea y qué necesita del modelo: capacidad, contexto, latencia y costo.
2. Elige dos modelos y copia sus datos de la documentación vigente, con fecha; si no, usa datos hipotéticos marcados.
3. Compara ambos con tus criterios y decide cuál usarías para esta tarea.
4. Guarda la tabla con la fuente de cada dato y verifica que no hay cifras sin respaldo.

**Resultado esperado:** una ficha con la tabla, la decisión en dos frases y la condición bajo la cual cambiarías de modelo.

## Cómo saber si funcionó

Cada cifra de tu tabla tiene una fuente y una fecha de consulta, o está marcada como hipotética. Otra persona puede seguir el enlace y comprobar el dato, y puede entender por qué elegiste ese modelo sin preguntarte.

## Error común

Dar por hecho que un modelo «mejor» o «más caro» rinde más en tu tarea, o que la tabla de la documentación sustituye una prueba con tus propios issues. Tampoco asumas que los datos siguen vigentes: modelos y precios cambian, y algunos modelos tienen disponibilidad limitada o fechas de retiro. Una comparación sin medir tu caso es una hipótesis.

## Relación con Agent Workflow Lab

La ficha de criterios es la pieza de hoy: el laboratorio declarará qué modelo usa su agente y por qué, con la tabla y su condición de cambio, en lugar de dejar el modelo como una configuración sin explicación.

## Fuentes

- Claude Docs, *Models overview*. Consultado el 8 de diciembre de 2026; la página no muestra fecha de publicación y su contenido cambia con cada versión. https://platform.claude.com/docs/en/about-claude/models/overview
- Claude Docs, *Pricing*. Consultado el 8 de diciembre de 2026; la página no muestra fecha de publicación y advierte que los precios vigentes están en claude.com/pricing. https://platform.claude.com/docs/en/about-claude/pricing

## Mañana

Elegido el modelo, falta controlar lo que devuelve. En el día 4 definiremos un esquema para que la respuesta llegue como un contrato que se pueda validar, y no como texto libre.
