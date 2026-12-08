---
# BORRADOR — no mover a src/pages/blog/ hasta aprobar fecha y revisión.
# Al publicarlo: agregar filename, layout, timestamp y publishDate según las
# convenciones del blog. Fecha pendiente de aprobación.
title: "Día 7: RAG, responder con fuentes"
description: "Recuperar fragmentos relevantes, citar de dónde sale cada dato y reconocer cuándo no hay información suficiente. Séptimo día de la serie De 0 a AI Engineer."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["AI Engineering", "RAG", "Recuperación de información", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 7
draft: true
reviewStatus: draft
lang: es
type: article
time: 8
---

> **Día 7 de 24 · Datos, evaluación y herramientas.** Al terminar este artículo podrás bosquejar un buscador sobre 3 a 5 documentos que responda citando el fragmento de donde sacó cada dato, y que reconozca cuándo los documentos no contienen la respuesta.

## El problema: un modelo que responde con seguridad, pero sin respaldo

En el día 6 vimos que los embeddings permiten encontrar contenido por significado. Falta usar esa búsqueda para algo: responder preguntas. Si le preguntas a un modelo cómo se clasifican los issues de un repositorio, y el modelo nunca vio las reglas de ese repositorio, puede contestar con algo plausible y falso. Peor aún, nadie puede comprobarlo, porque la respuesta no dice de dónde sale.

La técnica que ataca esto se llama RAG (*Retrieval-Augmented Generation*, generación aumentada por recuperación): antes de generar, el sistema recupera información relevante y la incorpora al contexto. Eso es *grounding*: fundamentar la respuesta en algo identificable. No modifica el modelo, solo cambia lo que recibe.

## Las piezas, en orden

1. **Fragmentar.** Cada documento se divide en trozos pequeños (*chunks*) y cada uno recibe un identificador, por ejemplo `guia-etiquetas#2`. El identificador es lo que permitirá citar.
2. **Recuperar.** Dada la pregunta, se buscan los fragmentos más cercanos, con embeddings (día 6) o con una búsqueda simple por palabras.
3. **Generar con citas.** El modelo recibe la pregunta y solo esos fragmentos, y se le pide responder usando únicamente ese material e indicando el identificador de cada dato.
4. **Admitir el vacío.** Si ningún fragmento responde la pregunta, la respuesta correcta es decir que no hay información suficiente.

Fragmentar tiene un costo: un trozo aislado puede perder el contexto que lo hacía comprensible. Anthropic describe este problema y propone que cada fragmento lleve una breve nota que lo sitúe dentro de su documento; reporta mejoras en la recuperación, que debes tomar como cifras del autor y no como resultado tuyo. Google Cloud, por su parte, advierte que un sistema RAG que no se evalúa a fondo produce fallos silenciosos. Esa idea nos lleva al día 8.

## Un ejemplo sobre el repositorio de issues

Recuperamos el repositorio ficticio de issues del día 1. Supón estos tres documentos de ejemplo, inventados para este artículo:

```text
guia-etiquetas#1  Los issues se etiquetan como bug, feature o docs.
guia-etiquetas#2  Un issue que solo pide cambios en la documentación lleva la etiqueta docs.
proceso-revision#1  Todo cambio necesita la aprobación de una persona antes de aplicarse.
```

Pregunta 1: «¿Qué etiqueta lleva un issue que pide corregir el README?». El recuperador devuelve `guia-etiquetas#2` y la respuesta esperada es: «docs [guia-etiquetas#2]».

Pregunta 2: «¿En cuántas horas se responde un issue urgente?». Ningún fragmento lo menciona. La respuesta correcta es: «Los documentos disponibles no indican ese plazo». Responder con un número aquí sería inventar.

```python
# Ilustrativo, no ejecutado.
def responder(pregunta, fragmentos):
    candidatos = buscar(pregunta, fragmentos, k=2)   # por palabras o por embeddings
    if not candidatos or max(c.puntaje for c in candidatos) < UMBRAL:
        return "No hay información suficiente en los documentos."
    return generar(pregunta, contexto=candidatos)    # debe citar c.id
```

`UMBRAL` es un valor que tendrías que calibrar con tus propios casos; aquí no se propone ninguno.

## Mini desafío

1. Escribe de 3 a 5 documentos cortos sobre tu repositorio de ejemplo y divídelos en fragmentos con identificador.
2. Implementa o bosqueja una búsqueda que devuelva los fragmentos más relevantes. Sin API de pago: basta contar palabras en común, o usar un modelo de embeddings local si ya tienes uno.
3. Haz que la respuesta cite el identificador de cada fragmento usado. Si no usas un modelo, escribe a mano la respuesta que el sistema debería dar.
4. Prueba una pregunta que los documentos no responden y comprueba que el sistema lo diga.

**Resultado esperado:** los documentos fragmentados, dos preguntas con su respuesta citada y el caso sin información suficiente.

## Cómo saber si funcionó

Otra persona puede tomar cada cita, abrir el fragmento y confirmar que respalda lo afirmado. Además, la pregunta sin respuesta produce una negativa explícita y no un dato plausible.

## Error común

Creer que recuperar un fragmento garantiza una respuesta correcta. La búsqueda puede traer el fragmento equivocado, el modelo puede ignorarlo, y una cita puede apuntar a un texto que no dice lo que se afirma. Citar da trazabilidad, no verdad: hay que verificarla. Tampoco es lo mismo RAG que *fine-tuning*: el primero cambia lo que el modelo recibe, el segundo cambia el modelo.

## Relación con Agent Workflow Lab

La pieza de hoy es el recuperador con citas. Cuando el agente del laboratorio necesite contexto sobre el repositorio, lo obtendrá de fragmentos identificables y dirá cuando no encuentre información, en lugar de rellenar el vacío.

## Fuentes

- Anthropic, *Introducing Contextual Retrieval* (19 de septiembre de 2024). Fuente primaria. https://www.anthropic.com/news/contextual-retrieval
- Google Cloud, *Optimizing RAG retrieval: Test, tune, succeed* (18 de diciembre de 2024). https://cloud.google.com/blog/products/ai-machine-learning/optimizing-rag-retrieval

Ambos enlaces respondieron al consultarlos el 8 de diciembre de 2026.

## Mañana

Dijimos que un sistema sin pruebas falla en silencio. En el día 8 escribimos esas pruebas: 10 casos con entrada, expectativa y criterio de aprobación para preguntas sobre el repositorio.
