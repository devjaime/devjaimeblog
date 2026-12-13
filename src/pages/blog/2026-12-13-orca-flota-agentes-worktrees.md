---
filename: "2026-12-13-orca-flota-agentes-worktrees"
layout: "../../layouts/BlogLayout.astro"
timestamp: "2026-12-13T13:00:00-03:00"
publishDate: "2026-12-13T13:00:00-03:00"
modifiedDate: "2026-12-13T13:00:00-03:00"
title: "Orca: cómo dirigir una flota de agentes de código con git worktrees (guía y casos de uso)"
description: "Qué es Orca, el IDE open source para correr Claude Code, Codex y otros agentes en paralelo. Explico worktrees, orca.yaml, la CLI, la orquestación coordinador–workers, bots, automatizaciones y ocho casos de uso concretos, con sus riesgos."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags:
  - "Orca"
  - "Agentes de IA"
  - "Claude Code"
  - "Codex"
  - "Git Worktrees"
  - "AI Engineering"
category: "AI Engineering"
draft: false
time: 17
featured: true
lang: es
type: article
source: hybrid
reviewStatus: published
---

## El problema: un agente a la vez no escala

Si usas Claude Code, Codex u otro agente de terminal, ya conoces el patrón: le pides algo, esperas, revisas, corriges y vuelves a pedir. Mientras el agente trabaja, tú miras la pantalla. Y si abres un segundo agente **en la misma carpeta**, los dos editan los mismos archivos, pisan el mismo `node_modules` y terminan en un estado que nadie entiende.

La pregunta deja de ser *“qué agente es mejor”* y pasa a ser *“cómo hago que varios agentes trabajen a la vez sin chocar, y cómo reviso lo que hacen sin perder el control”*. Esa es exactamente la pregunta que responde **[Orca](https://orca.dev/)**.

Este artículo reúne lo que publican el [sitio de Orca](https://orca.dev/), su [documentación](https://orca.dev/docs) y el [repositorio en GitHub](https://github.com/stablyai/orca), consultados el **13 de diciembre de 2026**. Orca publica versiones casi a diario (la última al momento de escribir es la `v1.4.309`), así que algunos nombres de menús o comandos pueden cambiar. Las opiniones están marcadas como tales.

## El video: DevTalles 284

Fernando Herrera presentó Orca en el episodio 284 de DevTalles, *“Orca: dirigir una flota de agentes”*. Es un buen punto de partida para verlo en acción antes de leer el detalle técnico.

<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;margin:1.5rem 0;">
<iframe src="https://www.youtube-nocookie.com/embed/kElVSn6qHso" title="DevTalles 284 - Orca: dirigir una flota de agentes" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Si no carga, puedes verlo [directamente en YouTube](https://www.youtube.com/watch?v=kElVSn6qHso).

## Qué es Orca (y qué no es)

Orca es un **IDE de escritorio open source** (licencia MIT) para correr agentes de código **en paralelo, cada uno en su propio git worktree**. Funciona en macOS, Windows y Linux, tiene app móvil para iOS y Android, y está escrito en TypeScript. Al 13 de diciembre de 2026 el repositorio supera las **179 mil estrellas** en GitHub.

La idea central cabe en una frase de su README: *bring your own everything*. Tú pones:

- **Los agentes y sus suscripciones.** Orca no es un modelo ni vende tokens. Corre tu Claude Code, tu Codex, tu Gemini CLI, Grok, Cursor CLI, GitHub Copilot CLI, OpenCode, Aider, Goose, Amp y decenas más. Si un agente corre en una terminal, corre en Orca.
- **Las máquinas.** Tu laptop, un servidor por SSH, un servidor remoto que corre Orca o una VM en la nube por workspace.
- **Tus herramientas.** Git, GitHub, Linear, Slack.

Lo que Orca **no** es, según su propia documentación:

- No es un modelo de IA: usa tus cuentas.
- No reemplaza a git: lo usa por debajo.
- No es un VPS administrado: si quieres VMs en la nube, traes tu proveedor.
- Un worktree **no es un sandbox de seguridad**. Esto es importante y lo retomo al final.

## El concepto clave: git worktrees

Para entender Orca primero hay que entender `git worktree`, porque todo el producto está construido encima de esa primitiva.

Un repositorio git normal tiene **un** directorio de trabajo: una sola rama activa a la vez. Un *worktree* es un **segundo (o tercer, o décimo) directorio de trabajo** conectado al mismo repositorio, cada uno con su propia rama y sus propios archivos en disco, pero compartiendo el historial en `.git`.

```bash
# Sin Orca, a mano:
git worktree add ../mi-app-fix-login -b fix-login origin/main
git worktree add ../mi-app-tests    -b more-tests origin/main
git worktree list
```

```text
mi-app/                 ← checkout principal (main)
mi-app-fix-login/       ← rama fix-login, su propio agente
mi-app-tests/           ← rama more-tests, otro agente
   └── comparten el mismo .git (historial, objetos, remotos)
```

Eso resuelve el choque: cada agente edita **su** copia, en **su** rama. Ninguno ve los cambios a medio hacer del otro. Cuando terminas, revisas el diff de cada rama y decides qué se integra.

¿El problema? Hacerlo a mano es tedioso: crear el worktree, instalar dependencias, copiar el `.env`, abrir una terminal, lanzar el agente, recordar cuál era cuál, limpiar al final. **Orca automatiza todo ese ciclo** y le pone una interfaz encima.

## El modelo mental de Orca

Orca organiza el trabajo en capas:

| Capa | Qué es | Ejemplo |
| --- | --- | --- |
| **Repo** | Tu proyecto, con una *base ref* (normalmente `origin/main`) | `devjaimeblog` |
| **Worktree / workspace** | Una tarea aislada: su rama, sus archivos, sus terminales | `fix-login` |
| **Agentes y terminales** | Procesos dentro del worktree | Claude Code + `pnpm test` |
| **Paneles** | Agente, terminal, navegador, diff y editor en splits | Diff a la izquierda, agente a la derecha |
| **Runtime** | Dónde corre todo eso | Tu Mac, un host SSH, un servidor remoto |

El ciclo de vida de cada worktree es: **Crear → Trabajar → Revisar → Publicar (commit/PR) → Archivar o borrar**. Al borrar un worktree, Orca elimina el directorio y la rama, previa confirmación.

Sobre ese núcleo hay tres capas de automatización, de menor a mayor autonomía:

1. **Tú diriges varios agentes**, cada uno en su worktree (el uso básico).
2. **Un agente coordinador dirige a otros agentes** (orquestación).
3. **Bots** que reciben pedidos desde Slack, Linear o GitHub y vuelven con un PR.

## Instalación

En macOS, con Homebrew:

```bash
brew install --cask stablyai/orca/orca
```

Ojo con un detalle: `brew install --cask orca` a secas instala **otra** aplicación (una herramienta de Plotly). Usa el nombre completo del tap.

También puedes descargar el instalador desde [orca.dev/download](https://orca.dev/download) o desde los [releases de GitHub](https://github.com/stablyai/orca/releases): `.dmg` para macOS (Apple Silicon e Intel, requiere macOS 13.4 o superior), `.exe` para Windows (x64 y ARM64) y `AppImage`, `.deb` o `.rpm` para Linux (x64 y arm64). Solo el AppImage se actualiza solo en Linux.

En el primer arranque, Orca pide acceso a tu carpeta personal y ofrece importar tu configuración de `~/.claude`, `~/.codex` y Ghostty. Después agregas un repositorio y listo.

### Registrar la CLI

La CLI `orca` se registra desde **Settings → General → Orca CLI**. Para verificar:

```bash
command -v orca
orca status --json
```

En Linux el binario se llama **`orca-ide`**, porque en GNOME `/usr/bin/orca` es el lector de pantalla del sistema.

## Configurar un repositorio: `orca.yaml` y `.worktreeinclude`

Cada worktree nuevo es un checkout limpio: no tiene `node_modules`, ni tu `.env`, ni cachés. Orca resuelve esto con dos archivos en la raíz del repo, que conviene commitear para que todo el equipo los comparta.

**`.worktreeinclude`** lista archivos ignorados por git que se **copian** a cada worktree nuevo. Una ruta literal por línea; los globs y la negación con `!` se ignoran con una advertencia.

```text
.env
.env.local
```

**`orca.yaml`** define qué pasa al crear y archivar un worktree. Este es un ejemplo mío para un proyecto Astro con pnpm, usando solo claves documentadas:

```yaml
scripts:
  setup: |
    pnpm install
  archive: |
    echo "Workspace $ORCA_WORKSPACE_NAME archivado"

# Espera a que termine el setup antes de lanzar el agente
setupAgentStartupPolicy: wait-for-setup

# Pestañas que se abren en cada worktree
defaultTabs:
  - title: dev
    command: pnpm dev
  - title: tests
    command: pnpm test

worktree:
  # Directorios ignorados que se comparten (no se duplican) entre worktrees
  sharedDirectories:
    - .cache
```

Algunas reglas que vale la pena saber:

- Los scripts reciben variables como `ORCA_ROOT_PATH`, `ORCA_WORKTREE_PATH` y `ORCA_WORKSPACE_NAME`.
- Por defecto `setupAgentStartupPolicy` es `start-immediately`: el agente arranca mientras el setup corre. Si tu agente necesita las dependencias instaladas para correr tests, usa `wait-for-setup`.
- Un YAML inválido o con una clave duplicada **invalida el archivo completo**. Valídalo antes de commitear.
- Tener un `orca.yaml` válido no se salta la aprobación de comandos de Orca: sigue pudiendo pedirte que confirmes qué se ejecuta.
- `worktree.sharedDirectories` es clave para el disco: en vez de copiar un directorio pesado en cada worktree, Orca lo enlaza (en macOS usa *clone-copy* de APFS o un symlink).

## Revisar lo que hacen los agentes

Correr cinco agentes en paralelo no sirve de nada si revisar su trabajo te toma cinco veces más. Aquí es donde Orca se diferencia de “abrir cinco terminales”.

**Annotate AI Diff.** Abres el diff del worktree, pasas el mouse sobre una línea y haces clic en el **+** del margen (o presionas `c`). Escribes una nota, la guardas con `Enter` y repites en las líneas que quieras, incluso rangos de varias líneas con `Shift`. Al final, **Send to agent** manda todas las notas juntas al agente del worktree, o a uno nuevo. Es un code review, pero el que recibe los comentarios es el agente.

**Git integrado.** Orca redacta mensajes de commit y descripciones de PR a partir del diff, y te deja mandar de vuelta al agente los checks que fallaron o los comentarios de review del PR.

**Chat o terminal.** Cada agente puede correr en una interfaz de chat nativa o como la CLI cruda, y puedes mover la conversación entre ambas sin perder el contexto.

**Navegador por worktree y Design Mode.** Cada worktree tiene su propio navegador. Con Design Mode haces clic en cualquier elemento de la página y Orca copia su HTML, estilos y selector para pegarlos en el chat del agente. Para frontend esto ahorra mucha descripción del tipo “el botón azul de arriba a la derecha”.

## La CLI: todo lo que haces en Orca, tus agentes también

La CLI es lo que convierte a Orca de “IDE bonito” en plataforma. Cualquier agente que corre dentro de Orca puede usarla para crear worktrees, lanzar otros agentes, leer terminales y manejar el navegador. Algunos comandos documentados:

```bash
# Repos y worktrees
orca repo add --path /ruta/absoluta/al/repo --json
orca worktree create --name fix-login --json
orca worktree create --name child-task --agent codex \
  --prompt "Investigate the flaky login test" --json

# Terminales y agentes
orca terminal create --worktree active --title "tests" --command "npm test" --json
orca terminal wait --for tui-idle
orca agent launch --agent codex --json
orca agent installed --json

# Navegador (el agente verifica su propio trabajo)
orca goto --url http://localhost:4321
orca snapshot
orca screenshot
```

Hay más grupos: `orca emulator` (simulador de iOS o emulador de Android), `orca computer` (controlar apps de escritorio cuando no hay CLI ni API), `orca linear`, `orca automations` y `orca serve` para el modo servidor.

## Orquestación: un agente coordinador con workers

Esta es la función que da nombre al video: le entregas una tarea grande a **un** agente, y ese agente la divide, lanza **workers** en sus propios worktrees y te trae los resultados. Hoy está detrás de **Settings → Experimental**.

El flujo documentado, que ejecuta el propio coordinador:

```bash
# 1. Crear la corrida con un objetivo
orca orchestration run-create --objective "Split checkout QA and summarize blockers"

# 2. Crear tareas
orca orchestration task-create --spec "..." --task-title "Billing audit"

# 3. Lanzar un worker por tarea, en un worktree nuevo
orca orchestration worker-start --task <taskId> --worktree new-child \
  --name billing-audit --agent codex --setup run
```

Detalles importantes del diseño:

- Después de lanzar los workers, **el coordinador termina su turno**. Orca lo despierta cuando un worker reporta, pregunta o se detiene. No hay un agente quemando tokens mientras espera.
- Cada worker puede usar otro agente, otro modelo (`--model`) u otro nivel de esfuerzo (`--effort`). Un coordinador con Claude puede repartir trabajo a workers con Codex.
- Los workers pueden lanzar sus propios ayudantes, hasta la profundidad configurada en *Nested worker depth* (4 por defecto).
- Un worker cierra con `orca orchestration send --type worker_done ... --outcome succeeded|failed`. `failed` solo significa que no pudo terminar, no que el código esté mal.
- Existen *gates* (`gate-create`, `gate-resolve`) y comandos `ask`, `approve` y `deny` para que el flujo se detenga y te pida una decisión.

## Bots, automatizaciones y la app móvil

### Bots

Un bot de Orca recibe un pedido desde **Slack** (`@scout` en un canal o mensaje directo), **GitHub** (una mención en un issue o PR) o **Linear** (`@Orca scout` o la etiqueta `bot:scout`), hace el trabajo en un worktree nuevo y vuelve con un PR probado. Puedes crear uno desde cero o desde una de las plantillas disponibles.

Lo interesante es dónde corre: **en tu computador o en un servidor que tú pareaste**, con **tu** sesión de Claude Code o Codex. Slack, GitHub y Linear se conectan a través de Orca Cloud, pero tu máquina se conecta hacia afuera, así que no abres puertos. Si tu computador está dormido, el pedido espera hasta un día.

El “alma” y la memoria del bot son archivos Markdown que puedes leer y editar (`SOUL.md`, `MEMORY.md`). Y tienen modos de permiso: *Ask for approval*, *Accept edits*, *Approve for me* y *Full access*. Para bots a los que otras personas les pueden pedir cosas, la documentación recomienda *Ask for approval*.

### Automatizaciones

Prompts programados sobre un repo, desde la CLI:

```bash
orca automations create --name "Weekday triage" --trigger weekdays \
  --time 09:00 --prompt "..." --provider codex --repo my-repo --json
```

Los triggers aceptan `hourly`, `daily`, `weekdays`, `weekly`, expresiones cron o RRULE. Y tienen algo muy útil: `--precheck <comando>`. Si el comando sale con código distinto de 0, la corrida se salta (`skipped_precheck`). Así no despiertas a un agente para no hacer nada.

### App móvil

La app (en beta) se parea con tu escritorio o con un servidor remoto mediante un código o un QR, preferentemente a través de *Orca Relay*. Te avisa cuando un agente te necesita y puedes responderle desde el teléfono. Un código de pareo para móvil expira a los 10 minutos; el dispositivo queda autorizado hasta que lo revocas.

### Dónde corren los agentes

Orca soporta cuatro modos: **local** (por defecto), **hosts SSH** (los agentes y los worktrees corren en el remoto, la UI en tu máquina), **Remote Orca Servers** (una máquina corre `orca serve` y tus clientes se parean, típicamente con Tailscale) y **VMs en la nube por workspace** (experimental, con recetas en `orca.yaml` para proveedores como Vercel Sandbox, Fly, Modal o Docker local). Con un servidor remoto, tus agentes siguen trabajando cuando cierras el laptop.

## Casos de uso concretos

Aquí va lo práctico. Ocho escenarios donde Orca cambia la forma de trabajar, con cómo los armaría.

### 1. Una feature dividida en tres frentes

**Situación:** tienes que agregar un endpoint nuevo, su UI y sus tests.

**Cómo:** tres worktrees desde `origin/main`: `api-endpoint`, `ui-form` y `e2e-tests`, cada uno con su agente y un prompt acotado. El `orca.yaml` con `wait-for-setup` garantiza que cada uno tenga dependencias antes de empezar. Revisas los tres diffs con Annotate AI Diff y los integras en orden.

**Por qué funciona:** prompts más chicos producen diffs más chicos, y los diffs chicos se revisan mejor. Ojo: si los tres frentes tocan los mismos archivos, vas a tener conflictos al integrar. Divide por límites reales del código, no por capricho.

### 2. “Best of N”: el mismo bug, dos agentes

**Situación:** un bug difícil y no sabes qué agente lo resolverá mejor.

**Cómo:** dos worktrees con el mismo prompt, uno con Claude Code y otro con Codex. Comparas los diffs lado a lado en paneles divididos y te quedas con el mejor; el otro lo borras.

**Por qué funciona:** el costo de lanzar un segundo intento es casi cero en tiempo tuyo (sí consume cuota de tu suscripción). En problemas ambiguos, ver dos enfoques distintos también te enseña algo sobre el problema.

### 3. QA de un flujo crítico con coordinador

**Situación:** antes de un release quieres auditar el checkout: cálculo de precios, cupones, pagos y correos.

**Cómo:** un coordinador con el objetivo “auditar el checkout y resumir bloqueos”. Crea una tarea por área y un worker por tarea en su propio worktree. Cada worker usa el navegador de Orca (`orca goto`, `orca snapshot`) para probar el flujo real. El coordinador consolida el resumen.

**Por qué funciona:** es el ejemplo que usa la propia documentación, y es donde la orquestación brilla: tareas **independientes** de investigación, donde cada worker produce un reporte y no necesariamente código.

### 4. Triage diario de issues

**Situación:** los issues nuevos se acumulan y nadie los clasifica.

**Cómo:** una automatización con `--trigger weekdays --time 09:00` cuyo prompt lea los issues nuevos, los etiquete, detecte duplicados y proponga prioridad. Con `--precheck` corres antes un comando que verifique si hay issues nuevos; si no los hay, no se gasta nada.

### 5. El bot que convierte un issue de Linear en PR

**Situación:** bugs pequeños y bien descritos que nadie toma porque “son 20 minutos”.

**Cómo:** un bot con permiso *Ask for approval*. Quien reporta el bug le pone la etiqueta `bot:scout` en Linear. El bot crea un worktree, reproduce, arregla, corre los tests y abre el PR. Tú lo revisas en Orca y, si hace falta, intervienes en su worktree.

**Por qué funciona:** el cuello de botella pasa de “alguien tiene que escribir el fix” a “alguien tiene que revisar el PR”, que es más rápido. Lo que **no** cambia: alguien tiene que revisarlo.

### 6. Frontend con Design Mode

**Situación:** ajustes visuales finos que son difíciles de describir en texto.

**Cómo:** levantas el dev server en una pestaña definida en `defaultTabs`, abres el navegador del worktree, activas Design Mode, haces clic en el componente problemático y lo pegas en el chat con tu instrucción. El agente recibe HTML, estilos y selector exactos.

### 7. Trabajo que sobrevive al laptop cerrado

**Situación:** quieres dejar una migración larga o una batería de tareas corriendo mientras sales.

**Cómo:** un servidor (un mini PC en tu casa o una VM) con `orca serve`, pareado por Tailscale. Lanzas los worktrees ahí. Cierras el laptop. Cuando un agente se detiene a preguntar algo, te llega la notificación al teléfono, respondes desde la app y sigue.

### 8. Apps móviles que se prueban solas

**Situación:** desarrollas una app con React Native o Flutter y el agente “dice” que funciona, pero no lo vio.

**Cómo:** `orca emulator` levanta un simulador de iOS o un emulador de Android junto al agente, y el agente puede tocar, escribir y revisar su propio trabajo en pantalla. Es la diferencia entre “compila” y “funciona”.

## Riesgos y límites: lo que tienes que saber antes

> **Opinión:** Orca multiplica tu capacidad de producir código. También multiplica tu capacidad de producir problemas. La disciplina de revisión pasa a ser **el** cuello de botella.

**Un worktree no es un sandbox.** La documentación lo dice explícitamente. Un agente en un worktree puede leer y escribir fuera de él, ejecutar comandos en tu máquina y usar tus credenciales. El aislamiento es de **git**, no de **seguridad**.

**El modo por defecto es permisivo.** Orca rellena por defecto las banderas que saltan las confirmaciones de cada agente (por ejemplo `--dangerously-skip-permissions` en Claude Code). En **Settings → Agents → Agent Permissions** puedes elegir entre *Yolo* y *Manual*. La propia documentación recomienda *Manual* salvo que confíes en el agente y en la tarea. Mi recomendación: empieza en *Manual* y relaja solo en repos sin secretos.

**Parear el teléfono es dar control total.** Un dispositivo pareado puede leer archivos, enviar input a terminales y controlar agentes. Revoca los dispositivos que ya no uses.

**Las reglas del bot no son límites duros.** “No mergear PRs salvo que se pida” o “no guardar secretos en memoria” son instrucciones que se le dan al bot, no restricciones que Orca impone. Lo que sí se impone: quién puede pedirle cosas al bot, y que el modo de exploración sea de solo lectura.

**Tu cuota se consume en paralelo.** Cinco agentes a la vez gastan los límites de tu suscripción cinco veces más rápido. Orca muestra el uso y cuándo se reinician los límites, pero no los amplía.

**Los conflictos siguen siendo tuyos.** Los worktrees evitan que los agentes se pisen **mientras** trabajan, no al integrar. Si dos ramas tocan el mismo archivo, el merge lo resuelves tú.

**Disco.** Cada worktree es una copia del repo. Sin `sharedDirectories`, en proyectos JavaScript eso incluye un `node_modules` por worktree. Configúralo, y activa la limpieza automática de workspaces en Settings.

## ¿Cuándo no usarlo?

- Si todavía no revisas con cuidado los diffs de **un** agente, cinco agentes no te van a ayudar. Primero el criterio, después la escala.
- Si tus tareas son secuenciales y cada una depende de la anterior, el paralelismo aporta poco.
- Si trabajas con código o datos sensibles en una máquina con acceso a producción, no corras agentes en modo *Yolo* ahí. Usa un host SSH o una VM separada.

## Conclusión

> **Opinión:** lo que hace interesante a Orca no es que corra muchos agentes, cualquiera puede abrir muchas terminales. Es que trata al desarrollador como **director** de una flota: worktrees para aislar, `orca.yaml` para que cada tarea arranque lista, Annotate AI Diff para revisar rápido y una CLI que permite que los propios agentes deleguen.

El cambio de rol es real. Pasas de escribir código a definir tareas bien acotadas, repartirlas y revisar resultados. Y para eso necesitas exactamente lo que siempre necesitaste: entender git, entender tu arquitectura y saber reconocer un mal diff. La herramienta ejecuta. Tú diriges.

Si quieres probarlo, mi sugerencia es empezar chico: instala Orca, agrega un repo, crea un `orca.yaml` mínimo con tu comando de instalación, y lanza **dos** worktrees con el mismo bug y dos agentes distintos. En una tarde vas a saber si este flujo es para ti.

## Fuentes

- [Orca: sitio oficial](https://orca.dev/)
- [Documentación de Orca](https://orca.dev/docs) — en particular [Install](https://orca.dev/docs/install), [Worktrees](https://orca.dev/docs/model/worktrees), [orca.yaml](https://orca.dev/docs/model/orca-yaml), [Supported agents](https://orca.dev/docs/agents/supported), [CLI reference](https://orca.dev/docs/cli/reference), [Orchestration](https://orca.dev/docs/cli/orchestration), [Automations](https://orca.dev/docs/cli/automations), [Bots](https://orca.dev/docs/bots), [Bot security](https://orca.dev/docs/bots/security), [Mobile](https://orca.dev/docs/mobile), [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff) y [Ways to run](https://orca.dev/docs/ways-to-run)
- [Repositorio stablyai/orca en GitHub](https://github.com/stablyai/orca)
- [DevTalles 284 — Orca: dirigir una flota de agentes (Fernando Herrera)](https://www.youtube.com/watch?v=kElVSn6qHso)
- [Documentación de git worktree](https://git-scm.com/docs/git-worktree)
