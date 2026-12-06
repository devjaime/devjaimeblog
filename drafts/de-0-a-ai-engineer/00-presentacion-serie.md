---
# BORRADOR de la página de presentación de la serie. Fecha pendiente de aprobación.
title: "De 0 a AI Engineer: 24 días construyendo con inteligencia artificial"
description: "Una serie técnica en 24 entregas: de los fundamentos de los LLM a agentes con contexto, herramientas, evaluación, seguridad y observabilidad."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
tags: ["AI Engineering", "IA Generativa", "Agentes", "De 0 a AI Engineer"]
category: "AI Engineering"
series: "De 0 a AI Engineer"
series_day: 0
draft: true
reviewStatus: draft
lang: es
---

Esta serie es un calendario de adviento técnico: 24 entregas cortas, cada una con un concepto, un ejemplo y un desafío que puedes completar y verificar. Las entregas se acumulan. Lo que construyas en una sirve a la siguiente, y al final todas se juntan en un proyecto: **Agent Workflow Lab**.

## Para quién es

Para desarrolladores y perfiles técnicos que ya usan asistentes de IA y quieren entender, y construir, los sistemas que los rodean. No necesitas saber de machine learning. Sí conviene manejar lo básico de programación, APIs, Git y la terminal.

## Qué vas a construir

Agent Workflow Lab es un laboratorio pequeño. Recibe una tarea sobre un repositorio de ejemplo, junto con sus criterios de aceptación. Un agente planifica y trabaja con permisos limitados. Después se ejecutan pruebas y queda un informe con evidencia, que una persona revisa antes de cualquier acción externa.

```text
Tarea y criterios → Contexto → Plan → Herramientas → Pruebas → Evidencia → Revisión humana
```

## El recorrido

| Bloque | Días | Qué cubre |
|---|---|---|
| Fundamentos | 1–6 | Qué hace un AI Engineer, tokens y contexto, elección de modelo, salidas estructuradas, context engineering y embeddings |
| Datos, evaluación y herramientas | 7–12 | RAG, evals, modelo juez, tool calling, MCP y diseño de herramientas |
| Agentes y flujos reales | 13–18 | Agentes frente a workflows, loop y harness, Claude Code, OpenCode, memoria y multiagente |
| Operación, productos y cierre | 19–24 | Seguridad, observabilidad y costos, modelos locales, Hermes Agent, agentes de trabajo continuo y proyecto final |

## Cómo leer la serie

- **Hechos, hipótesis y simulaciones van separados.** Si un ejemplo no se ejecutó, lo dirá. Si un dato es hipotético, estará marcado.
- **Las capacidades de cada herramienta se citan desde su documentación.** Las herramientas cambian rápido; cada artículo indica qué fuente consultó y cuándo.
- **Los primeros días se pueden hacer gratis.** Para los primeros días hay una alternativa sin una API de pago. Cuando una actividad tenga costo, lo diré antes.
- **La autonomía se justifica, no se asume.** Más agentes no significa un mejor resultado. Lo veremos con trade-offs concretos.

## Entregas

<!-- Enlazar cada día solo cuando esté publicado. No agregar fechas sin aprobación. -->

1. ¿Qué hace un AI Engineer? *(borrador)*
2. Un LLM por dentro, sin matemáticas: tokens, contexto e inferencia *(planificado)*
3. Elegir modelo: capacidad, latencia y costo *(planificado)*
4. Structured outputs: que el modelo responda con un contrato *(planificado)*
5. Del prompt al contexto: qué información necesita el modelo *(planificado)*
6. Embeddings: buscar por significado *(planificado)*
7. RAG: responder con fuentes *(planificado)*
8. Evals: definir qué es «funciona» *(planificado)*
9. Evaluar respuestas y agentes: código, personas y modelo juez *(planificado)*
10. Tool calling: cuando el modelo pide ayuda *(planificado)*
11. MCP: un protocolo para conectar herramientas *(planificado)*
12. Herramientas que fallan bien *(planificado)*
13. ¿Agente o workflow? *(planificado)*
14. El loop del agente y su harness *(planificado)*
15. Claude Code en un repositorio de ejemplo *(planificado)*
16. OpenCode: un revisor que no puede editar *(planificado)*
17. Memoria y estado entre sesiones *(planificado)*
18. Multiagente: cuándo sumar especialistas *(planificado)*
19. Seguridad de agentes: prompt injection, permisos y secretos *(planificado)*
20. Observabilidad y costos *(planificado)*
21. Modelos locales: memoria, cuantización y compromisos *(planificado)*
22. Hermes Agent: estudiar un agente de código abierto *(planificado)*
23. Agentes de trabajo continuo: encargar y revisar *(planificado)*
24. Proyecto final: Agent Workflow Lab *(planificado)*

## Glosario

Cada término se define la primera vez que aparece, y el glosario de la serie reúne todas las definiciones. <!-- Enlazar a glosario.md cuando se publique. -->
