---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 4: Structured outputs: que el modelo responda con un contrato"
description: "Define un esquema JSON para la salida de un modelo, valídalo con ejemplos válidos e inválidos y documenta qué pasa cuando la respuesta no cumple el contrato."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "Structured Outputs", "JSON Schema", "Validación", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 4
draft: true
reviewStatus: draft
lang: es
type: article
time: 9
---

> **Día 4 de 24 · Fundamentos.** Al terminar este artículo podrás escribir un esquema JSON para la salida de una tarea, validar ejemplos correctos e incorrectos y documentar qué hace tu sistema cuando la respuesta del modelo no cumple el contrato. Esta es la fila «resultado» de la plantilla del día 1.

## El problema: a veces texto, a veces JSON

El clasificador de issues devuelve la etiqueta unas veces como una frase («yo diría que es un bug») y otras como JSON. El código que consume esa respuesta se rompe sin aviso. Si la salida de un modelo alimenta a otro programa, necesita un formato acordado de antemano: un contrato.

## JSON Schema en cuatro palabras clave

JSON Schema es un vocabulario para describir qué forma debe tener un documento JSON. La guía introductoria del proyecto usa, entre otras, estas palabras clave:

- `type`: el tipo de dato (objeto, texto, entero, arreglo).
- `properties`: los campos de un objeto y el esquema de cada uno.
- `required`: la lista de campos obligatorios.
- `minimum`, `exclusiveMinimum` y similares: límites para valores numéricos (la guía usa `exclusiveMinimum` para exigir que un precio sea mayor que cero).

Con eso basta para nuestra tarea. Un esquema para «tarea» con título, criterios y prioridad:

```json
{
  "type": "object",
  "properties": {
    "title": { "type": "string" },
    "criteria": { "type": "array", "items": { "type": "string" } },
    "priority": { "type": "string", "enum": ["low", "medium", "high"] }
  },
  "required": ["title", "criteria", "priority"],
  "additionalProperties": false
}
```

*Ilustrativo, no ejecutado.* El esquema es un diseño tuyo: qué campos existen, cuáles son obligatorios y qué valores se aceptan.

## Dos formas de hacer cumplir el contrato

**1. El proveedor restringe la salida.** La documentación de *structured outputs* de Anthropic describe que, con un esquema JSON indicado en la solicitud, la respuesta sigue ese esquema mediante decodificación restringida. También lista qué partes de JSON Schema admite y cuáles no, por ejemplo: no se admiten esquemas recursivos ni `oneOf` (se sugiere `anyOf`), y restricciones como `minimum` o `maxLength` no se aplican en la generación: los SDK las quitan del esquema y pueden trasladarlas a la descripción del campo, así que igual debes validarlas en tu código. La primera vez que usas un esquema hay además una latencia adicional de compilación. Como esa lista cambia, revísala en la documentación vigente antes de diseñar.

**2. Tu código valida.** Tengas o no esa función, valida siempre en tu lado con un validador de JSON Schema. La validación en tu código es la que funciona con cualquier modelo, incluido uno local, y la que decide qué hacer cuando falla. Esta es la ruta sin API de pago: puedes validar respuestas de ejemplo escritas a mano o generadas por un modelo local.

## Un ejemplo: casos de error documentados

Con el esquema anterior preparas un ejemplo válido y tres inválidos:

| Caso | Salida | Resultado esperado de la validación |
| --- | --- | --- |
| Válido | título, dos criterios, prioridad `high` | acepta |
| Campo faltante | sin `priority` | rechaza: falta un campo obligatorio |
| Tipo incorrecto | `criteria` como texto, no arreglo | rechaza: tipo incorrecto |
| Prioridad desconocida | `priority: "urgente"` | rechaza: valor fuera de la lista |

El mensaje exacto de cada rechazo depende del validador que uses; cópialo de tu ejecución real, no de este cuadro. Y decide la política para el rechazo: reintentar una vez, descartar o enviar a revisión humana. Documentarla es parte del contrato.

## Mini desafío

1. Escribe un JSON Schema con título, criterios y prioridad, e indica cuáles campos son obligatorios.
2. Prepara un ejemplo válido y varios inválidos: campo faltante, tipo incorrecto, prioridad desconocida.
3. Valida todos los ejemplos con un validador de JSON Schema y revisa que los inválidos fallen.
4. Documenta cada caso de error con su mensaje y guarda esquema, ejemplos y resultados.

**Resultado esperado:** una carpeta con `schema.json`, los ejemplos y un archivo de resultados con el mensaje real de cada validación.

## Cómo saber si funcionó

Otra persona ejecuta tu validador sobre tus ejemplos y obtiene lo mismo: el válido pasa y cada inválido falla por la razón documentada. Si algún inválido pasa, el esquema es demasiado permisivo.

## Error común

Creer que una salida con forma válida es una salida correcta. El esquema garantiza estructura, no verdad: una prioridad `high` bien formada puede ser la prioridad equivocada. Tampoco des por hecho que todas las palabras clave de JSON Schema funcionan en todos los proveedores o validadores. Comprueba qué soporta el tuyo y cubre el resto con validación propia.

## Relación con Agent Workflow Lab

El esquema con su validador es el contrato con el que el laboratorio recibe y verifica la tarea: ninguna ejecución empieza con una tarea que no cumpla el esquema, y los casos de error documentados dicen qué ocurre cuando no lo cumple.

## Fuentes

- Claude Docs, *Structured outputs*. Consultado el 8 de diciembre de 2026; la página no muestra fecha de publicación. https://platform.claude.com/docs/en/build-with-claude/structured-outputs
- JSON Schema, *Creating your first schema*. Consultado el 8 de diciembre de 2026; la página no muestra fecha de publicación. https://json-schema.org/learn/getting-started-step-by-step

## Mañana

Ya sabemos qué sale del modelo; falta decidir qué entra. En el día 5 separaremos instrucciones, contexto y evidencia, y compararemos dos contextos distintos sobre el mismo repositorio de ejemplo.
