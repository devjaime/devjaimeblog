---
# BORRADOR — glosario de la serie "De 0 a AI Engineer".
title: "Glosario: De 0 a AI Engineer"
series: "De 0 a AI Engineer"
draft: true
reviewStatus: draft
lang: es
---

- **LLM (Large Language Model):** modelo de lenguaje de gran escala, entrenado para predecir y generar texto.
- **Token:** unidad en la que el tokenizador de un modelo divide el texto. No equivale siempre a una palabra: puede ser una palabra, una parte de ella o un signo.
- **Inferencia:** ejecución de un modelo ya entrenado para obtener un resultado a partir de una entrada.
- **Ventana de contexto:** cantidad máxima de información (medida en tokens) que el modelo puede considerar en una llamada. Sus límites dependen del modelo y del proveedor.
- **Embedding:** representación numérica de un contenido que permite compararlo con otros por similitud.
- **RAG (Retrieval-Augmented Generation):** técnica que recupera información relevante y la incorpora al contexto antes de generar la respuesta.
- **Context engineering:** selección y organización de la información que recibe el modelo: instrucciones, datos, herramientas e historial.
- **Tool calling:** mecanismo por el cual un modelo solicita ejecutar una función o herramienta que la aplicación controla y ejecuta.
- **MCP (Model Context Protocol):** protocolo abierto para conectar aplicaciones de IA con herramientas, recursos y otras fuentes. Es un protocolo, no un modelo.
- **Agente:** sistema que usa un modelo y herramientas para avanzar en una tarea, dentro de un entorno y unos límites definidos.
- **Harness:** infraestructura que rodea al modelo: herramientas, estado, contexto, permisos y mecanismos de ejecución o validación.
- **Eval:** prueba diseñada para medir un comportamiento del sistema con criterios explícitos.
- **Grounding:** fundamentación de una respuesta en información identificable, como un documento o una fuente citada.
- **Prompt injection:** intento de introducir instrucciones no confiables, por ejemplo dentro de un documento o una página, para alterar el comportamiento previsto del sistema.
- **Observabilidad:** capacidad de entender qué hizo un sistema a partir de registros, trazas y métricas.
- **Fine-tuning:** ajuste de un modelo mediante entrenamiento adicional. Es distinto de RAG, que no modifica el modelo sino lo que recibe.
