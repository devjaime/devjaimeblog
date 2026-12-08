---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 6: Embeddings, buscar por significado"
description: "Un embedding representa un texto como números para compararlo con otros por similitud. Sexto día de la serie De 0 a AI Engineer."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "Embeddings", "Búsqueda semántica", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 6
draft: true
reviewStatus: draft
lang: es
type: article
time: 7
---

> **Día 6 de 24 · Fundamentos.** Al terminar este artículo podrás explicar qué es un embedding, cómo se usa para ordenar documentos por cercanía de significado y por qué esa cercanía a veces engaña. También tendrás un índice semántico mínimo, o su pseudocódigo.

## El problema: la búsqueda por palabras no entiende sinónimos

Ayer elegimos a mano los archivos que entraban al contexto. Con un repositorio grande eso no escala, y buscar por palabras tiene un límite. Imagina que alguien busca «error al iniciar sesión» en la documentación del repositorio de ejemplo, pero el documento relevante dice «falla de autenticación». No comparten palabras clave, así que una búsqueda textual simple no lo encuentra, aunque hable de lo mismo.

## Qué es un embedding

Un embedding es una representación numérica de un texto: una lista de números (un vector) que un modelo de embeddings produce a partir del contenido. La idea es que textos con significado cercano terminen con vectores cercanos. La guía de Anthropic lo resume como una forma de medir similitud semántica, y aclara algo útil: Anthropic no ofrece un modelo de embeddings propio, y su guía usa como ejemplo a un proveedor externo, Voyage AI. Es decir, los embeddings los produce un modelo distinto del que genera texto, y puedes elegir entre varios proveedores.

## Cómo se compara la cercanía

Para comparar dos vectores se usa una medida de similitud. Una común es la similitud del coseno, que mide el ángulo entre ellos. La misma guía indica que, con los vectores de ese proveedor, normalizados a longitud 1, el coseno y el producto punto dan el mismo resultado. Eso es una propiedad de ese proveedor, no una regla universal.

El flujo es simple:

1. Conviertes cada documento en un vector y lo guardas.
2. Conviertes la consulta en un vector con el mismo modelo.
3. Calculas la similitud entre la consulta y cada documento y ordenas de mayor a menor.

## Un ejemplo

Sobre el repositorio ficticio de issues, tenemos tres documentos cortos y una consulta.

```text
doc1: "Falla de autenticación al ingresar con credenciales válidas."
doc2: "Cómo configurar las etiquetas de los issues."
doc3: "El botón de iniciar sesión no responde en móvil."

consulta: "error al iniciar sesión"

vectores = embed([doc1, doc2, doc3, consulta])     # mismo modelo para todos
puntajes = [similitud(vectores[3], vectores[i]) for i in 0..2]
ranking  = ordenar documentos por puntaje, de mayor a menor
```

*Ilustrativo, no ejecutado.* No mostramos puntajes porque no ejecutamos el modelo; cualquier número aquí sería inventado. Lo que se espera, como hipótesis, es que doc1 y doc3 queden por encima de doc2, y que doc1 aparezca aunque no comparta palabras con la consulta. Comprobarlo requiere ejecutar un modelo.

## Mini desafío

1. Escribe de 5 a 10 documentos cortos sobre tu repositorio de ejemplo, incluido uno que diga lo mismo que otro con otras palabras.
2. Redacta una consulta y descríbela en pseudocódigo, o ejecútala con un modelo de embeddings local.
3. Compara la similitud de la consulta con cada documento y ordena los resultados.
4. Anota un caso donde la similitud engaña y guarda documentos, consulta y explicación.

**Camino sin API de pago:** el pseudocódigo del ejemplo es suficiente. Si quieres ejecutarlo, usa un modelo de embeddings local o abierto. No hace falta una cuenta de pago para entender el flujo.

**Resultado esperado:** los documentos, la consulta, el ranking esperado o real (indicando cuál de los dos es) y un párrafo que explique la similitud y sus límites.

## Cómo saber si funcionó

Otra persona puede revisar tu ranking contra su propia lectura: ¿el documento que dice lo mismo con otras palabras aparece entre los primeros? Si ejecutaste un modelo, anota cuál usaste y las puntuaciones reales. Si no, marca el ranking como esperado. Y el caso donde la similitud engaña debe estar explicado con evidencia, no solo afirmado.

## Error común

Creer que cercano en el espacio vectorial significa «correcto». La similitud mide cercanía según lo que aprendió el modelo, no verdad ni relevancia para tu tarea. Dos textos con significado opuesto pueden quedar cerca si tratan del mismo tema, como «el login funciona» y «el login no funciona». Además, el modelo importa: uno general puede rendir distinto en código que uno especializado, y no hay un ganador universal. Antes de confiar en una búsqueda semántica, pruébala con consultas reales.

## Relación con Agent Workflow Lab

La pieza de hoy es un índice semántico mínimo, o su pseudocódigo, sobre los documentos del repositorio de ejemplo. El laboratorio lo usará para encontrar el contexto relevante de una tarea, en lugar de depender de que alguien elija los archivos a mano.

## Fuentes

- Claude Docs, *Embeddings* (la página no muestra fecha de publicación; verificado con WebFetch el 8 de diciembre de 2026: responde). https://platform.claude.com/docs/en/build-with-claude/embeddings

## Mañana

Ya sabemos encontrar fragmentos por significado. En el día 7 los usaremos para responder con fuentes, y veremos qué debe hacer el sistema cuando los documentos no contienen la respuesta: ese es el uso de RAG (*Retrieval-Augmented Generation*).
