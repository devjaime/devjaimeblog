---
filename: "2026-12-20-revisar-codigo-ia-tla-rattle"
layout: "../../layouts/BlogLayout.astro"
timestamp: "2026-12-20T12:00:00-03:00"
publishDate: "2026-12-20T12:00:00-03:00"
modifiedDate: "2026-12-20T12:00:00-03:00"
title: "Nadie puede leer 11.000 pull requests: cómo revisar código de IA con evidencia, TLA+ y Rattle"
description: "Dos charlas recientes responden distinto a la misma pregunta: qué hacer cuando la IA produce más código del que un equipo puede leer. Analizo ambos flujos, qué aporta TLA+, qué es Rattle, el lenguaje verificado de Anthropic, y qué parte del review sigue siendo humana."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags:
  - "Code Review"
  - "Agentes de IA"
  - "TLA+"
  - "Rattle"
  - "Verificación formal"
  - "AI Engineering"
category: "AI Engineering"
draft: false
time: 15
featured: true
lang: es
type: article
source: hybrid
reviewStatus: published
---

## La cuenta que no cierra

Lauren Tan, del equipo de Grok Bot en SpaceXSI, cuenta que en un mes envió 3.000 pull requests a producción. Repartidos en 22 días hábiles son unos 136 diarios: uno cada tres minutos y medio, sin almuerzo ni reuniones. Su equipo completo llegó a 11.000 en el mismo período.

YK Sugi, en el canal de Google Cloud, parte desde el otro extremo: un solo pull request de 200.000 líneas. Si alguien leyera 500 líneas por hora, un ritmo optimista para entender código ajeno, tardaría 400 horas. Diez semanas de trabajo para un PR.

Con esos volúmenes, pedir que alguien "revise con más cuidado" no resuelve nada. El code review nació con un supuesto escondido: que escribir código era más lento que leerlo. Los agentes rompieron ese supuesto, y ahora hay que decidir qué revisamos cuando ya no podemos revisar todo.

Las dos charlas responden esa pregunta de manera distinta. Entre ambas aparece una tercera idea, la verificación formal, que hace pocos años era casi exclusiva de la aviación, los sistemas operativos críticos y la academia. Vamos por partes.

## Primera respuesta: cortar la sandía

<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;margin:1.5rem 0;">
<iframe src="https://www.youtube-nocookie.com/embed/otF2zoef_b4" title="How to review AI-generated code (6-Step Guide) - Google Cloud Tech" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Sugi compara el review con comerse una sandía. Antes cada PR era lo bastante chico para comérselo entero. Con uno gigante, lo mejor que puedes hacer es cortarlo desde varios ángulos.

Antes de cortar, eso sí, hace la pregunta correcta: ¿este PR tiene que ser así de grande? Quizás son diez PR de 20.000 líneas, o el mismo resultado cabe en 50.000. Mantenerlos pequeños era la buena práctica antes de la IA y lo sigue siendo.

Cuando no queda otra, propone seis pasos:

1. **Una pasada automática** que deje comentarios en el PR. Sirve, pero rara vez alcanza por sí sola.
2. **Una conversación con el agente**: un resumen de una frase por archivo y luego preguntas sobre los que importan, hasta entenderlos.
3. **Un mapa de las pruebas**, por ejemplo un `TESTING.md` que diga qué verifica cada suite y cómo ejecutarla.
4. **Un recorrido visual** del cambio, por capas de arquitectura, en un sitio interactivo o un video.
5. **QA visual automatizado**, con un modelo que mira grabaciones de la interfaz en distintos tamaños de pantalla y reporta lo que se rompe.
6. **Una versión en audio** del PR, para quien entiende mejor escuchando.

El cierre es sensato: la forma de probar depende del proyecto. Una interfaz pide pruebas en el navegador, una CLI se puede ejercitar con tmux y un sistema de datos necesita distintos tipos y volúmenes de entrada.

El límite de este flujo es que casi todos los pasos producen **explicaciones**. Un resumen, un diagrama y un podcast hechos por un modelo son interpretaciones del código. Te ayudan a entender, pero si el modelo no vio el bug, lo más probable es que el resumen tampoco lo mencione. Los pasos que entregan evidencia independiente son el 3 y el 5, porque ahí algo se ejecuta y puede fallar.

## Segunda respuesta: necesitar menos review

<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;margin:1.5rem 0;">
<iframe src="https://www.youtube-nocookie.com/embed/O_zcc6Xl12g" title="All Code Is Slop (Except Mine) - Lauren Tan, SpaceXSI" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Tan no busca leer mejor. Busca que haya menos cosas que leer. Su argumento es que el código existente es una de las mayores entradas que recibe un agente: si tiene atajos y patrones viejos, el próximo agente los copia porque parecen la convención de la casa. Ella lo compara con un jardín donde la maleza se propaga sola.

De ahí sale una regla que me parece lo más valioso de la charla: **cada vez que corriges a un agente, intenta convertir esa corrección en un chequeo determinista**, no en otra línea del `AGENTS.md`. Sus ejemplos son concretos:

- `useEffect` requiere demasiado matiz para usarlo bien, así que está prohibido en el código de producto y solo se permite dentro de algunas APIs de su framework interno, Dune. Esa clase de problema ya no aparece en el review.
- El código del proceso principal de Electron y el del renderer viven en carpetas separadas. Los imports entre ambas los bloquean un analizador de dependencias y reglas de lint.
- Prohibieron casi todos los comentarios. Los agentes los usaban para justificar por qué no arreglaban el problema de fondo, y nadie puede hacer cumplir un comentario. En su lugar, el error de lint explica cómo corregir la causa raíz.

Sobre esa base ponen verificación en ejecución: los agentes abren la aplicación, la usan y entregan videos, capturas y diagramas. El review humano se movió hacia esos artefactos. Encima agregan verificación formal, con TLA+ para flujos como las notificaciones entre dispositivos y Lean para ciertos algoritmos. Tan dice que ya encontraron varios bugs así, y también que no es una bala de plata y que siguen experimentando.

### Qué prueba el 0,5 % y qué no

El dato que todos van a citar es que solo cerca del 0,5 % de esos PR se revierte. Sobre 11.000 son unos 55 al mes. Es un buen número, pero conviene leerlo con cuidado.

Un revert cuenta los errores que alguien **detectó** y decidió **deshacer**. No cuenta los que se corrigieron con otro PR, algo muy natural cuando un arreglo cuesta minutos, ni los que siguen ahí sin que nadie los haya visto. La [ficha de la charla](https://ai.engineer/talks/O_zcc6Xl12g) hace la misma advertencia. Además, es un dato que el equipo informa sobre sí mismo, en un producto que controla de punta a punta.

Tampoco es una receta instantánea. A Tan le tomó seis meses preparar el entorno y dice que la mayor parte de sus tokens se va en verificar, no en escribir. Si copias los merges automáticos sin copiar esa inversión, te quedas solo con el riesgo.

## Donde las pruebas no llegan: TLA+

Hay bugs que ninguno de los dos flujos ve con facilidad, porque el código se lee bien línea por línea. El ejemplo clásico es el orden en que ocurren las cosas. Piensa en dos workers que procesan el mismo cobro:

```text
si el pedido no está pagado:
    cobrar
    marcar como pagado
```

Se ve correcto, y las pruebas pasan. El problema aparece cuando ambos leen "no está pagado" antes de que cualquiera cobre.

TLA+ es un lenguaje para describir ese comportamiento como un conjunto de estados y pasos posibles. Luego TLC, su model checker, recorre **todas** las combinaciones dentro de los límites que le pongas. No prueba el código, prueba un modelo del diseño:

```text
---- MODULE Cobro ----
EXTENDS Naturals
CONSTANT Workers
VARIABLES pagado, cobros, pc
vars == <<pagado, cobros, pc>>

Init == /\ pagado = FALSE
        /\ cobros = 0
        /\ pc = [w \in Workers |-> "leer"]

Leer(w) ==
    /\ pc[w] = "leer"
    /\ pc' = [pc EXCEPT ![w] = IF pagado THEN "fin" ELSE "cobrar"]
    /\ UNCHANGED <<pagado, cobros>>

Cobrar(w) ==
    /\ pc[w] = "cobrar"
    /\ cobros' = cobros + 1
    /\ pagado' = TRUE
    /\ pc' = [pc EXCEPT ![w] = "fin"]

Next == \E w \in Workers : Leer(w) \/ Cobrar(w)
Spec == Init /\ [][Next]_vars

CobroUnico == cobros <= 1
====
```

La última definición es la que importa: nunca debe haber más de un cobro. Con dos workers, este modelo tiene apenas 10 estados alcanzables y la propiedad se rompe en cuatro pasos: lee el primero, lee el segundo, cobra el primero, cobra el segundo. Si lectura y reclamo pasan a ser un solo paso atómico, quedan 4 estados y ninguno la viola. (Obtuve esas cifras recorriendo todos los estados del modelo con un script en Python, no con TLC.)

Para el review, esto cambia el objeto de la conversación. En lugar de discutir si 300 líneas de reintentos "se ven bien", discutes una frase: *un pedido se cobra como máximo una vez*. Eso lo puede validar alguien de producto.

### ¿Anthropic usa TLA+?

Aquí hay que ser preciso, porque se está repitiendo una versión simplificada. Lo que pude confirmar es esto:

- **Boris Cherny**, creador de Claude Code, [contó](https://x.com/bcherny/status/2102543349102338309) que usó Opus 5.5 para verificar el Claude Agent SDK **con Lean**. De unos pocos prompts salieron 16 PR que corregían bugs y condiciones de carrera. Agregó que TLA+ también funciona bien y que a veces combina ambos.
- La **investigación oficial** de Anthropic, [publicada en octubre](https://www.anthropic.com/research/formal-verification) junto a Theorem, usó **Rocq**. Claude demostró que 239 puntos de entrada de 123 bibliotecas open source no se caen, bajo supuestos explícitos, y en el camino aparecieron cientos de bugs.
- La documentación de [Code Review en Claude Code](https://code.claude.com/docs/en/code-review) describe varios agentes que revisan en paralelo y un paso que filtra falsos positivos. No menciona TLA+ ni verificación formal.

Es decir, hay gente de Anthropic que usa TLA+, pero no encontré un producto ni un flujo oficial de la empresa basado en él. Quien lo describe como parte de su proceso es el equipo de Tan. De hecho, el plugin [pstack](https://github.com/cursor/plugins/tree/main/harness/pstack) trae una skill que ayuda a elegir qué verificar y propone TLA+ por defecto cuando la duda es si las cosas pueden ocurrir en mal orden.

### El riesgo: verificar un sistema que no es el tuyo

Un modelo puede pasar todos los chequeos y no describir tu código. En [SysMoBench](https://www.sigops.org/2026/can-llms-model-real-world-systems-in-tla/), un benchmark académico, le pidieron a Claude una especificación de la implementación de Raft en etcd. Devolvió una que compilaba y pasaba TLC, pero que era en esencia la del paper original de Raft y no la de etcd. En promedio, los mejores modelos rozaban el 100 % en sintaxis y bajaban a cerca del 46 % en conformidad con el sistema real.

Por eso me gusta una exigencia de la skill de pstack: una verificación que nunca viste fallar no prueba nada. Rompe el código a propósito, quita el lock o invierte dos pasos, y confirma que el chequeo lo detecta. Si sigue en verde, estás verificando otra cosa.

## Rattle: que el código llegue con su demostración

TLA+ deja una distancia entre el modelo y el código. Rattle intenta cerrarla.

Anthropic [lo publicó el 17 de diciembre](https://github.com/anthropics/rattle) como *research preview*, con licencia Apache 2.0. Es un lenguaje parecido a Rust en el que cada función puede declarar un contrato y el compilador exige una demostración de que se cumple. El ejemplo del README es el acceso a un elemento de un vector:

```rust
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

`requires` es lo que debe garantizar quien llama: que el índice esté dentro del vector. `ensures` es lo que la función promete devolver. El cuerpo usa `unsafe` y no revisa límites en ejecución, algo que en un review normal encendería todas las alarmas. Aquí no hace falta, porque cada llamada tiene que demostrar que su índice es válido. Si no puede, el build verificado falla.

Las demostraciones se escriben en AnTT, un asistente propio, y el backend verificado las lleva hasta los bytes del ejecutable. Para mostrar que no es un juguete, el repositorio incluye un zlib verificado que, según sus mediciones preliminares, descomprime cerca de 1,5 veces más rápido que libdeflate.

¿Es un lenguaje "para IA"? Lo puede escribir una persona, pero está pensado para un mundo donde los modelos escriben la mayor parte del código, y así lo dice el README. Las demostraciones formales siempre fueron carísimas de escribir. Si un modelo absorbe ese costo y un verificador mecánico revisa el resultado, la ecuación cambia. El repositorio incluso trae dos skills para que un agente aprenda a usarlo.

### Lo que cambia en el review

El [modelo de amenazas](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md) de Rattle lo plantea sin rodeos: la meta es que puedas confiar en un programa sin leer sus demostraciones, aunque su autor sea descuidado o busque un atajo. Esa es una descripción bastante exacta de un agente apurado.

Lo que sí debes leer son los contratos y las especificaciones. El zlib es un buen caso: tres implementaciones distintas, una con ensamblador AVX-512 escrito a mano, cumplen la misma especificación de unas 500 líneas. Revisas la especificación una vez y puedes cambiar la implementación cuantas veces quieras.

### Por qué no lo usaría hoy en producción

No es una opinión mía, lo advierte el propio proyecto:

- No está auditado, no tiene mantenimiento y no acepta contribuciones.
- Solo funciona en Linux x86-64, y compilar el toolchain desde cero toma entre cuatro y seis horas.
- El frontend, la parte que traduce el código fuente a la representación que se demuestra, no está verificado y tiene errores conocidos por los que algunos programas se compilan mal sin aviso.
- Un contrato puede decir menos de lo que aparenta. Un programa puede cumplirlo al pie de la letra y aun así no hacer lo que querías.
- Las garantías no cubren rendimiento, uso de memoria ni canales laterales, y por ahora alcanzan a un solo proceso, no a un sistema distribuido.

El último punto explica por qué Rattle no reemplaza a TLA+. Uno demuestra que un programa cumple su contrato; el otro explora si el diseño de varios componentes aguanta cualquier orden de eventos.

## Qué responde cada capa

Puestas juntas, estas herramientas no compiten. Cada una contesta una pregunta distinta y deja algo sin contestar:

| Capa | Pregunta que responde | Lo que no ve |
| --- | --- | --- |
| Tipos, lint y arquitectura | ¿Respeta las reglas de la casa? | Si la regla era la correcta |
| Pruebas | ¿Funciona en estos casos? | Los casos que nadie pensó |
| Verificación en ejecución | ¿Se comporta bien al usarlo? | Lo que no se ejercitó |
| Review con IA | ¿Hay algo sospechoso? | Sus propios puntos ciegos |
| TLA+ | ¿El diseño aguanta cualquier orden? | Si el código sigue al modelo |
| Rattle | ¿El programa cumple su contrato? | Si el contrato es lo que querías |
| Persona | ¿Es esto lo que había que construir? | Casi todo, si le pides leer 11.000 PR |

La columna derecha tiene un patrón. A medida que bajas, lo que queda fuera deja de ser un error de código y pasa a ser un error de **intención**. Ninguna herramienta puede decirte que especificaste con total rigor la función equivocada.

## El flujo que yo armaría

Para un equipo común, sin 11.000 PR ni un laboratorio de métodos formales, lo ordenaría así:

1. **Antes de escribir código, la intención.** Dos o tres frases verificables en el ticket: qué debe pasar siempre y qué no debe pasar nunca. Si nadie puede escribirlas, el agente tampoco puede acertar.
2. **PR pequeños por defecto.** Uno de 20.000 líneas necesita una justificación, no seis técnicas para digerirlo.
3. **Lo determinista primero.** Tipos, lint, límites de arquitectura y pruebas corren antes que cualquier modelo. Son baratos y no cambian de opinión.
4. **Evidencia adjunta.** El agente entrega la salida de las pruebas y, si hay interfaz, un video o capturas. "Funciona" sin evidencia no entra a review.
5. **Review con IA en un contexto separado** del agente que escribió el código, para que no herede sus justificaciones. Ya escribí sobre dos opciones: [CodeRabbit](/blog/2026-09-18-coderabbit-code-review-con-ia) y [cubic](/blog/2026-09-18-cubic-dev-code-review-con-ia).
6. **La persona según el riesgo, no según el tamaño.** Un cambio de textos puede pasar con evidencia. Diez líneas en pagos, permisos, migraciones o concurrencia se leen completas, siempre.
7. **Un modelo en TLA+ solo donde el orden importa:** reintentos, colas, sincronización, pagos. Uno pequeño, con una propiedad que se entienda en una frase y una prueba de que sabe fallar.
8. **Cada corrección repetida se convierte en regla.** Si comentas lo mismo dos veces, el tercer comentario debería ser un lint.

Rattle no está en la lista a propósito. Hoy es para aprender y experimentar. Lo que sí puedes adoptar desde mañana es su idea central, escribir el contrato antes que la implementación, en el lenguaje que ya usas.

## Conclusiones

**El diff deja de ser la unidad del review.** La reemplaza un paquete: intención, evidencia y riesgo. El diff sigue disponible y en las zonas críticas se lee entero, pero ya no es la puerta por la que pasa todo.

**Un resumen no es evidencia.** Es mi principal reparo al flujo de los seis pasos. Los resúmenes, diagramas y audios sirven para comprender; para aprobar necesitas algo que se haya ejecutado y que pudiera fallar.

**La autonomía se gana por zonas.** El equipo de Tan no llegó al merge automático porque confiara más en el modelo, sino porque eliminó clases completas de errores antes. Yo mediría los reverts y también los arreglos posteriores, por módulo, y abriría el merge automático solo donde ambos números lo justifiquen.

**La verificación formal bajó de precio, pero no se volvió gratis.** El costo se trasladó de escribir la demostración a escribir la especificación correcta. TLA+ ya es útil para un problema acotado de concurrencia. Rattle todavía es una apuesta, aunque muy reveladora de hacia dónde mira Anthropic.

**Lo escaso ahora es saber qué debe ser cierto.** Cuando un modelo escribe el código, otro lo revisa y un verificador comprueba la demostración, alguien tiene que haber decidido que un pedido se cobra una sola vez. Esa frase no sale del diff. Sale de entender el negocio, el sistema y a quién perjudica cuando falla. A eso le dedicaría el tiempo que antes gastábamos leyendo líneas.

Si quieres empezar esta semana, toma el último bug de concurrencia o de estado que llegó a producción y escribe en una frase la propiedad que se rompió. Después pídele a tu agente un modelo pequeño que reproduzca la falla. Si encuentra el bug que ya conoces, tienes un chequeo en el que vale la pena confiar para el próximo.

## Fuentes

Consultadas el 20 de diciembre de 2026. Los cálculos de tiempo por PR y por líneas son míos, a partir de las cifras de cada charla.

- [All Code Is Slop (Except Mine), Lauren Tan, AI Engineer](https://www.youtube.com/watch?v=O_zcc6Xl12g) y su [ficha con transcripción](https://ai.engineer/talks/O_zcc6Xl12g)
- [How to review AI-generated code (6-Step Guide), YK Sugi, Google Cloud Tech](https://www.youtube.com/watch?v=otF2zoef_b4)
- [pstack, plugin de Lauren Tan](https://github.com/cursor/plugins/tree/main/harness/pstack)
- [Repositorio de Rattle](https://github.com/anthropics/rattle) y su [modelo de amenazas](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)
- [LLMs are making formal software verification feasible at a much larger scale, Anthropic](https://www.anthropic.com/research/formal-verification)
- [Publicación de Boris Cherny sobre Lean y TLA+](https://x.com/bcherny/status/2102543349102338309)
- [Can LLMs model real-world systems in TLA+?, ACM SIGOPS](https://www.sigops.org/2026/can-llms-model-real-world-systems-in-tla/)
- [The proof is in the spec, Runtime Verification](https://runtimeverification.com/blog/the-proof-is-in-the-spec)
- [Documentación de Code Review en Claude Code](https://code.claude.com/docs/en/code-review)
