# Guía para continuar la serie

Úsala al redactar cada día del 2 al 24, para que todas las entregas mantengan la misma forma y el mismo nivel de rigor.

## Antes de escribir

1. Lee la fila del día en `src/data/adventAiEngineer.ts` y el artículo del día anterior. El puente del día anterior es una promesa: cúmplela.
2. Verifica las fuentes en la fecha de redacción: que el enlace responda, la fecha de publicación y si la página advierte desactualización. Para herramientas (Claude Code, OpenCode, MCP, Hermes, Grok Bot, dot), usa la documentación oficial vigente y anota la fecha de consulta.
3. Decide qué será real y qué ilustrativo. Si no vas a ejecutar el código, márcalo como *ilustrativo, no ejecutado* o como pseudocódigo con sus supuestos.

## Estructura fija

Copia el frontmatter de `dia-02-tokens-contexto-inferencia.md` y cambia `title`, `description`, `tags`, `series_day` y `time`. Mantén `draft: true` y `reviewStatus: draft`.

1. Bloque inicial: «Día N de 24 · Bloque». Qué podrá hacer el lector al terminar.
2. `## El problema` — por qué importa, con un caso de desarrollo de software.
3. Explicación progresiva. Define cada sigla la primera vez que aparece.
4. `## Un ejemplo` — preferentemente sobre el repositorio de ejemplo de issues del día 1, o el de Agent Workflow Lab.
5. `## Mini desafío` — pasos numerados y **Resultado esperado**.
6. `## Cómo saber si funcionó` — un criterio comprobable por otra persona.
7. `## Error común` — un límite o supuesto que no se debe dar por hecho.
8. `## Relación con Agent Workflow Lab` — qué pieza aporta este día.
9. `## Fuentes` — enlaces completos con fecha, al menos una fuente primaria.
10. `## Mañana` — una o dos frases hacia el día siguiente.

Extensión: 500–900 palabras. Prioriza la comprensión antes que la longitud.

## Hilo conductor

- **Repositorio de ejemplo:** el repositorio ficticio de issues del día 1. Se reutiliza en los días 5, 7, 8, 10, 11, 15 y 24.
- **Plantilla de tarea del día 1:** entrada, contexto, modelo, herramientas, resultado, verificación y revisión. Cada día añade detalle a una de sus filas. Los días 4 y 8 desarrollan «resultado», los días 10 a 12 «herramientas», el día 14 «verificación» y el día 19 «revisión».
- **Alternativa gratuita:** en los días 2 a 9 ofrece siempre un camino sin API de pago, como un modelo local, pseudocódigo o datos de ejemplo.

## Reglas que no se negocian

- No inventes cifras, benchmarks, precios, planes, disponibilidad ni experiencias personales.
- No uses datos, nombres ni arquitectura de proyectos privados o del empleador.
- No afirmes que una herramienta es superior sin una comparación con metodología.
- Una cita textual por artículo como máximo, de menos de 15 palabras y con atribución. Lo demás va en tus palabras y con enlace.
- No pongas fechas ni marques nada como publicado sin aprobación explícita.

## Checklist de calidad

- [ ] No asume conceptos que aún no se introdujeron.
- [ ] El ejemplo y el desafío corresponden al tema.
- [ ] El lector puede comprobar el resultado.
- [ ] Separa hechos, hipótesis y simulaciones.
- [ ] Los enlaces existen o están marcados como pendientes de verificar.
- [ ] No hay cifras, experiencias ni benchmarks inventados.
- [ ] No expone datos privados ni corporativos.
- [ ] El tono es técnico, cercano y sin exageraciones.
- [ ] Explica cómo se conecta con Agent Workflow Lab.
- [ ] Sigue siendo un borrador.

## Al terminar un día

1. Cambia `status` del día en `src/data/adventAiEngineer.ts` de `planned` a `draft`. El progreso de la página se actualiza solo.
2. Agrega sus fuentes a la sección 6 del `README.md` de esta carpeta.
3. Ejecuta `npm run check` y `npm run build`.

## Al publicar un día

1. Vuelve a comprobar que sus fuentes respondan.
2. Mueve el archivo a `src/pages/blog/AAAA-MM-DD-de-0-a-ai-engineer-dia-N-<slug>.md` con el frontmatter de un artículo publicado (`filename`, `layout`, `timestamp`, `publishDate`, `modifiedDate`, `draft: false`, `reviewStatus: published`) y una línea que enlace al calendario.
3. En `src/data/adventAiEngineer.ts`, cambia `status` a `published` y agrega `articleUrl` con la ruta del artículo. La puerta mostrará el enlace al artículo.
