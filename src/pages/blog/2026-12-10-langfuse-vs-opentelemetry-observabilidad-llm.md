---
filename: "2026-12-10-langfuse-vs-opentelemetry-observabilidad-llm"
layout: "../../layouts/BlogLayout.astro"

timestamp: "2026-12-10T10:00:00-03:00"
publishDate: "2026-12-10T10:00:00-03:00"
modifiedDate: "2026-12-10T10:00:00-03:00"
title: "Langfuse vs OpenTelemetry: comparativa, arquitectura y casos reales de observabilidad para LLMs"
description: "Langfuse y OpenTelemetry no compiten: uno es una plataforma de ingeniería de LLMs y el otro un estándar de telemetría. Comparo qué resuelve cada uno, cómo se conectan vía OTLP, tres arquitecturas de referencia, costos y casos de uso concretos."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags:
  - "Langfuse"
  - "OpenTelemetry"
  - "Observabilidad"
  - "LLMOps"
  - "AI Engineering"
category: "AI Engineering"
draft: false
time: 18
featured: false
lang: es
type: article
source: human
reviewStatus: published
---

## La pregunta está mal planteada (y por eso confunde)

Cada vez que un equipo pone un LLM en producción aparece la misma discusión: *“¿usamos Langfuse o usamos OpenTelemetry?”*. Y la discusión se alarga porque compara dos cosas de categorías distintas.

- **OpenTelemetry (OTel)** es un **estándar abierto** de la CNCF: una especificación, un protocolo (OTLP), SDKs para casi todos los lenguajes y un Collector. Define *cómo* se generan y transportan trazas, métricas y logs. **No guarda ni muestra nada**: necesita un backend.
- **[Langfuse](https://langfuse.com/)** es una **plataforma open source de ingeniería de LLMs**: tracing, gestión de prompts, evaluaciones, datasets, anotación humana, costos. **Es un backend** (y bastante más que eso). Y, detalle clave, **habla OpenTelemetry**: sus SDKs están construidos sobre OTel y expone un endpoint OTLP.

O sea: la pregunta real no es *“¿cuál de los dos?”*, sino **“¿qué parte de mi telemetría de IA va a un estándar portable, y qué parte necesita una herramienta especializada en LLMs encima?”**. Este post intenta responder eso con datos, código y casos concretos.

> Fuentes: uso la documentación oficial de Langfuse (integración OTel, pricing, self-hosting) consultada en diciembre de 2026, y las convenciones semánticas GenAI de OpenTelemetry. Donde una cifra o un detalle viene de una fuente secundaria, lo marco.

## TL;DR

| Si necesitas… | Usa |
| --- | --- |
| Un formato de telemetría portable, sin vendor lock-in, que ya usa tu equipo de plataforma | **OpenTelemetry** (SDK + Collector) |
| Ver prompts, respuestas, tokens, costo por usuario y árbol de llamadas de un agente | **Langfuse** (o cualquier backend LLM que lea OTLP) |
| Versionar prompts, correr evals LLM-as-a-judge, datasets y experimentos | **Langfuse** — OTel no tiene nada de esto, ni lo pretende |
| Correlacionar una respuesta mala del LLM con la latencia de Postgres y el pod que la sirvió | **OTel** hacia tu APM, idealmente **también** hacia Langfuse |
| Empezar mañana con un equipo chico | **SDK de Langfuse** (que por debajo ya es OTel) |

La arquitectura que más recomiendo para equipos medianos: **instrumentar con OTel, fan-out en el Collector**: todo a tu APM, lo de IA también a Langfuse.

## Qué es OpenTelemetry (lo justo para este post)

OpenTelemetry nació de la fusión de OpenTracing y OpenCensus y hoy es el segundo proyecto más activo de la CNCF después de Kubernetes. Sus piezas:

1. **Señales**: *traces* (spans anidados con contexto), *metrics* (contadores, histogramas) y *logs*.
2. **API + SDK** por lenguaje: creas spans, les pones atributos, y un `SpanProcessor` los exporta.
3. **Instrumentaciones automáticas**: librerías que parchean HTTP, gRPC, bases de datos… y SDKs de LLM (OpenAI, Anthropic, Bedrock, LangChain, etc.).
4. **OTLP**: el protocolo de transporte (gRPC o HTTP, protobuf o JSON).
5. **Collector**: un proceso intermedio que recibe, transforma, filtra, muestrea y reenvía telemetría a uno o varios backends.
6. **Convenciones semánticas**: los nombres “oficiales” de atributos (`http.request.method`, `db.system`, …). Para IA existen las **GenAI semantic conventions** (`gen_ai.*`).

### El estado real de las convenciones GenAI

Aquí hay que ser honesto, porque circula mucha desinformación:

- **Siguen en estado `Development`, no `Stable`.** Ningún atributo `gen_ai.*` está marcado como estable a la fecha.
- En **junio de 2026** (semantic-conventions v1.42.0) se movieron a un repo dedicado: [`open-telemetry/semantic-conventions-genai`](https://github.com/open-telemetry/semantic-conventions-genai). La página vieja en opentelemetry.io hoy muestra un aviso de *“Moved”* ([fuente secundaria con el detalle de versiones](https://dev.to/azena-ai/opentelemetrys-genai-semantic-conventions-are-not-stable-yet-heres-what-actually-shipped-in-2026-3mke)).
- Hubo renombres relevantes: `gen_ai.system` → **`gen_ai.provider.name`**; `gen_ai.usage.prompt_tokens`/`completion_tokens` → **`gen_ai.usage.input_tokens`/`output_tokens`**; y `gen_ai.prompt`/`gen_ai.completion` fueron reemplazados por **`gen_ai.input.messages`/`gen_ai.output.messages`**.

Los atributos que vas a ver en casi cualquier span de inferencia:

| Atributo | Para qué |
| --- | --- |
| `gen_ai.operation.name` | `chat`, `embeddings`, `execute_tool`, `invoke_agent`, `create_agent`, … |
| `gen_ai.provider.name` | `openai`, `anthropic`, `aws.bedrock`, `gcp.vertex_ai`, … |
| `gen_ai.request.model` / `gen_ai.response.model` | Modelo pedido vs modelo que respondió |
| `gen_ai.usage.input_tokens` / `output_tokens` | Tokens consumidos |
| `gen_ai.response.finish_reasons` | `stop`, `length`, `tool_calls`… |
| `gen_ai.conversation.id` | Agrupar turnos de una conversación |
| `gen_ai.input.messages` / `gen_ai.output.messages` | Contenido — **opt-in, no se captura por defecto** |

Y las métricas: `gen_ai.client.token.usage` y `gen_ai.client.operation.duration` (histogramas), más las de streaming como *time to first chunk*.

**Lo que esto significa en la práctica:** OTel te da un *idioma común* para decir “esto fue una llamada a un modelo, con estos tokens”. Pero ese idioma todavía cambia entre versiones, y deliberadamente **no captura el contenido** de los prompts por defecto (por privacidad). Guarda ese segundo punto, porque es justo donde Langfuse se diferencia.

## Qué es Langfuse

Langfuse es una plataforma open source (licencia **MIT** para el producto; un puñado de features de administración son *enterprise*) para observar, evaluar y mejorar aplicaciones con LLMs. En **enero de 2026 fue [adquirida por ClickHouse](https://langfuse.com/blog/joining-clickhouse)**; el equipo confirmó que el proyecto sigue siendo open source y self-hosteable, sin cambios de licencia planeados. Su homepage reporta más de 35.000 estrellas en GitHub.

### Sus áreas funcionales

| Área | Qué hace |
| --- | --- |
| **Tracing** | Árbol jerárquico de trazas: llamadas a LLMs, tools, retrieval, agentes. Filtros por usuario, sesión, costo, latencia, metadata. |
| **Costos y tokens** | Calcula costo por generación, usuario, sesión y modelo. |
| **Prompt management** | Versionado, *labels* (`production`, `staging`), rollback, caché en cliente, webhooks. El prompt usado queda **linkeado** a cada traza. |
| **Evaluaciones** | LLM-as-a-judge, funciones heurísticas, evaluaciones externas, sobre producción o experimentos. |
| **Datasets y experimentos** | Casos de prueba, corridas comparadas lado a lado desde SDK o UI. |
| **Anotación humana** | Colas de revisión para *human-in-the-loop* y armar *golden datasets*. |
| **Scores y feedback** | Puntajes custom vía SDK y feedback de usuarios (👍/👎). |
| **Playground** | Probar un prompt con inputs reales de producción y comparar modelos. |
| **Dashboards y alertas** | Métricas custom de costo, latencia y calidad. |
| **AI Gateway** (nuevo, beta en self-host) | Proxy para llamadas a OpenAI/Anthropic con costo por usuario y por key. |

Ninguna de esas filas, salvo la primera, existe en OpenTelemetry. **No es una crítica a OTel: no es su trabajo.** OTel transporta datos; Langfuse los convierte en un ciclo de mejora (traza → score → dataset → experimento → nuevo prompt → deploy).

### Arquitectura self-hosted

Si lo hosteas tú, Langfuse v3 no es “un contenedor y listo”:

```text
            ┌───────────────┐        ┌──────────────┐
 SDK/OTLP ─►│ langfuse/web  │──────► │  S3 / Blob   │  eventos crudos, adjuntos
            │ (UI + APIs)   │        └──────┬───────┘
            └──────┬────────┘               │
                   │ referencia             ▼
                   ▼               ┌────────────────┐     ┌────────────┐
            ┌─────────────┐        │ langfuse/worker│───► │ ClickHouse │ trazas,
            │Redis/Valkey │──────► │  (async)       │     │  (OLAP)    │ observaciones,
            │ cola + caché│        └────────────────┘     └────────────┘ scores
            └─────────────┘
            ┌─────────────┐
            │ PostgreSQL  │  datos transaccionales (proyectos, prompts, usuarios)
            └─────────────┘
```

El web recibe el lote, lo escribe en S3 y encola solo una referencia en Redis; el worker lo levanta y lo inserta en ClickHouse. Docker Compose sirve para probar (una VM, sin HA); para producción hay Helm y templates de Terraform para AWS, GCP y Azure.

**Esto importa para la comparación:** operar Langfuse self-hosted es operar cinco componentes, uno de ellos una base OLAP. Si ya tienes un equipo que opera ClickHouse, perfecto. Si no, la nube de Langfuse probablemente te salga más barata que el tiempo de tu equipo.

### Pricing de la nube (diciembre 2026)

| Plan | Precio | Incluye | Extra | Retención |
| --- | --- | --- | --- | --- |
| Hobby | Gratis | 50k unidades/mes | — | 30 días |
| Core | US$29/mes | 100k unidades/mes | desde US$8 / 100k | 90 días |
| Pro | US$199/mes | 100k unidades/mes | desde US$8 / 100k | 3 años |
| Enterprise | US$2.499/mes | 100k unidades/mes | desde US$8 / 100k | 3 años |

La **unidad** es cada traza, cada observación (span) y cada score. El precio por 100k baja por tramos: US$8 hasta 1M, US$7 hasta 10M, US$6,50 hasta 50M, US$6 sobre eso.

Hagamos la cuenta que nadie hace antes de instrumentar: un agente que por request genera **1 traza + 12 observaciones + 2 scores = 15 unidades**. Con 10.000 requests diarios son 150k unidades/día, **4,5M al mes**. En Core:

- US$29 base (incluye 100k)
- 900k × US$8/100k = US$72
- 3,5M × US$7/100k = US$245
- **Total ≈ US$346/mes**

No es caro para lo que da, pero **escala lineal con lo verboso de tu instrumentación**. Si cada parseo de JSON es un span, lo vas a pagar. Volvemos a esto en las trampas.

## La comparativa, dimensión por dimensión

| Dimensión | OpenTelemetry | Langfuse |
| --- | --- | --- |
| **Qué es** | Estándar + SDKs + Collector | Plataforma/backend de LLM engineering |
| **Almacena datos** | No | Sí (Postgres + ClickHouse + S3) |
| **UI** | No (depende del backend) | Sí, pensada para LLMs |
| **Señales** | Traces, metrics, logs | Solo traces vía OTLP (métricas OTLP se aceptan y se descartan; logs no) |
| **Alcance** | Todo el sistema: HTTP, DB, colas, infra, IA | Capa de IA: LLMs, tools, retrieval, agentes |
| **Contenido de prompts** | Opt-in, desactivado por defecto | Es el centro del producto |
| **Costo por usuario/sesión** | Lo armas tú con métricas y atributos | Nativo |
| **Prompt management** | No existe | Sí |
| **Evals / datasets / anotación** | No existe | Sí |
| **Lock-in** | Ninguno (es el estándar) | Bajo: ingesta OTLP, MIT, self-hosteable |
| **Madurez semántica GenAI** | `Development`, cambia entre versiones | Lee varias convenciones (GenAI, OpenInference, OpenLLMetry, MLflow) y las normaliza |
| **Sampling** | Head/tail sampling flexible en SDK y Collector | Quieres el 100% para evals y costos (o muestreo por sesión completa) |
| **Correlación con infra** | Excelente: el mismo trace cruza servicios | Ve solo lo que le mandas; *span links* se ignoran |
| **Costo** | Gratis el estándar; pagas el backend | Hobby gratis; desde US$29/mes o self-host |

La fila que define todo es **“Alcance”**. OTel ve el sistema completo pero no entiende de calidad de respuestas. Langfuse entiende de calidad de respuestas pero no le interesa tu pool de conexiones. Por eso, en sistemas medianos, **se usan juntos**.

## Cómo se conectan: Langfuse como backend OTLP

Langfuse recibe trazas en:

- **Endpoint base:** `/api/public/otel` (traces en `/api/public/otel/v1/traces`)
- **Cloud:** `https://cloud.langfuse.com` (EU), `https://us.cloud.langfuse.com`, `https://jp.cloud.langfuse.com`, `https://hipaa.cloud.langfuse.com`
- **Self-hosted (v3.22.0+):** `http://localhost:3000/api/public/otel`
- **Protocolo:** OTLP sobre **HTTP** (protobuf o JSON). **gRPC no está soportado**: si tu SDK o Collector usa gRPC por defecto, fuerza `http/protobuf`.

Los headers que muestra la doc actual:

```bash
export OTEL_EXPORTER_OTLP_ENDPOINT="https://cloud.langfuse.com/api/public/otel"
export OTEL_EXPORTER_OTLP_PROTOCOL="http/protobuf"
export OTEL_EXPORTER_OTLP_HEADERS="Authorization=Bearer sk-lf-...,langfuse-project-id=<project-id>,x-langfuse-ingestion-version=4"
```

`x-langfuse-ingestion-version=4` activa la ingesta en tiempo real; sin él, la doc advierte que las trazas pueden tardar hasta ~10 minutos en aparecer. Ojo: versiones anteriores de la doc (y muchos tutoriales) usan `Authorization: Basic base64(pk-lf:sk-lf)`. Si tienes una instancia self-hosted vieja, revisa la doc de **tu** versión.

### Cómo Langfuse traduce un span OTel

Langfuse convierte cada span en una **observación** y decide su tipo así:

1. Si el span trae `langfuse.observation.type` con un valor válido (`span`, `generation`, `event`, `embedding`, `agent`, `tool`, `chain`, `retriever`, `guardrail`, `evaluator`), gana ese.
2. Si no, infiere desde otras convenciones, como `gen_ai.operation.name`.
3. Si hay un atributo de modelo, cae como `generation`.
4. Si nada aplica, es un `span` genérico.

Además de `gen_ai.*`, entiende atributos de **OpenInference** (`input.value`, `output.value`), **OpenLLMetry** (`llm.model_name`, `llm.token_count.*`) y **MLflow**. Y los atributos `langfuse.*` tienen precedencia sobre todo lo demás:

| Nivel | Atributos útiles |
| --- | --- |
| Traza | `langfuse.trace.name`, `langfuse.user.id` (o `user.id`), `langfuse.session.id` (o `session.id` / `gen_ai.conversation.id`), `langfuse.trace.tags`, `langfuse.release`, `langfuse.trace.metadata.*` |
| Observación | `langfuse.observation.type`, `langfuse.observation.input` / `.output`, `langfuse.observation.model.name`, `langfuse.observation.usage_details`, `langfuse.observation.cost_details`, `langfuse.observation.level`, `langfuse.observation.prompt.name` / `.version` |

Dos detalles que te ahorran horas:

- **Los atributos de traza tienen que estar en todos los spans** si quieres filtrar por ellos de forma confiable. La doc recomienda propagarlos con *OTel Baggage* + `BaggageSpanProcessor` (y nunca meter secretos en baggage).
- La doc de mapeo menciona `gen_ai.prompt` / `gen_ai.completion`, que son la forma **antigua** de las convenciones. Si tu instrumentación ya emite `gen_ai.input.messages`, verifica en la UI que el input aparezca; si no, defínelo explícitamente en `langfuse.observation.input`.

## Tres arquitecturas de referencia

### A) Solo el SDK de Langfuse

```text
app (Python/TS) ──[SDK Langfuse = OTel por debajo]──► Langfuse
```

El SDK de Langfuse para Python y JS/TS es, según su propia doc, una capa delgada sobre el cliente oficial de OpenTelemetry. Por defecto exporta **solo spans relevantes para LLMs** (los del SDK, los que traen `gen_ai.*` y los de instrumentaciones LLM conocidas).

```python
# pip install langfuse openai
# LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY y LANGFUSE_HOST en el entorno
from langfuse import observe, get_client, propagate_attributes
from langfuse.openai import openai  # drop-in: cada llamada queda como generation

langfuse = get_client()


@observe()  # crea un span por llamada a la función
def buscar_contexto(pregunta: str) -> list[str]:
    return ["Política de devoluciones: 30 días con boleta."]


@observe()
def responder(pregunta: str, user_id: str, session_id: str) -> str:
    with propagate_attributes(user_id=user_id, session_id=session_id):
        docs = buscar_contexto(pregunta)
        prompt = langfuse.get_prompt("soporte-rag", label="production")
        completion = openai.chat.completions.create(
            model="gpt-5-mini",
            messages=prompt.compile(contexto="\n".join(docs), pregunta=pregunta),
            langfuse_prompt=prompt,  # linkea la versión del prompt a la traza
        )
        return completion.choices[0].message.content


respuesta = responder("¿Puedo devolver un producto?", "user-42", "sess-7")
langfuse.flush()  # en scripts cortos o serverless, antes de terminar
```

> La API exacta cambió entre versiones mayores del SDK (v2 → v3 fue la migración a OTel). Antes de copiar, revisa la doc de la versión que instales.

**Cuándo:** equipo chico, producto centrado en IA, sin un APM ya montado. Es la forma más rápida de tener valor.
**Límite:** tu traza de Langfuse termina donde termina tu servicio. Si la lentitud está en otro microservicio, no la ves.

### B) OpenTelemetry puro, Langfuse como un backend más

Instrumentas con OTel estándar (incluida una instrumentación GenAI para tu proveedor) y exportas por OTLP. Un span manual con atributos de ambos mundos:

```python
# pip install opentelemetry-sdk opentelemetry-exporter-otlp-proto-http
from opentelemetry import trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter

provider = TracerProvider(resource=Resource.create({"service.name": "soporte-api"}))
# Toma endpoint, protocolo y headers de las variables OTEL_EXPORTER_OTLP_*
provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter()))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("soporte-api")

with tracer.start_as_current_span("chat gpt-5-mini") as span:
    span.set_attribute("gen_ai.operation.name", "chat")
    span.set_attribute("gen_ai.provider.name", "openai")
    span.set_attribute("gen_ai.request.model", "gpt-5-mini")
    # ... llamada al modelo ...
    span.set_attribute("gen_ai.usage.input_tokens", 812)
    span.set_attribute("gen_ai.usage.output_tokens", 96)
    # Atributos específicos de Langfuse (los demás backends los ignoran)
    span.set_attribute("langfuse.user.id", "user-42")
    span.set_attribute("langfuse.session.id", "sess-7")
```

**Cuándo:** tu organización ya estandarizó OTel, usas varios lenguajes (Go, Java, .NET y Ruby no tienen SDK de Langfuse, pero sí exportador OTLP), o quieres poder cambiar de backend sin reinstrumentar.
**Límite:** pierdes la ergonomía del SDK (decoradores, prompt linking automático, scores cómodos). Las features de evaluación las sigues usando desde la UI o la API de Langfuse.

### C) Collector con fan-out (mi recomendada para equipos medianos)

```text
                                    ┌──► Tempo / Jaeger / Datadog  (todo, con sampling)
servicios ──OTLP──► OTel Collector ─┤
                                    └──► Langfuse                   (solo spans de IA, 100%)
```

```yaml
receivers:
  otlp:
    protocols:
      grpc: { endpoint: 0.0.0.0:4317 }
      http: { endpoint: 0.0.0.0:4318 }

processors:
  batch: {}
  # Descarta lo que no es IA antes de mandarlo a Langfuse
  filter/solo-ia:
    error_mode: ignore
    traces:
      span:
        - 'attributes["gen_ai.operation.name"] == nil and attributes["langfuse.observation.type"] == nil'

exporters:
  otlp/tempo:
    endpoint: tempo:4317
    tls: { insecure: true }
  otlphttp/langfuse:
    endpoint: https://cloud.langfuse.com/api/public/otel
    headers:
      Authorization: "Bearer ${env:LANGFUSE_SECRET_KEY}"
      langfuse-project-id: "${env:LANGFUSE_PROJECT_ID}"
      x-langfuse-ingestion-version: "4"

service:
  pipelines:
    traces/apm:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlp/tempo]
    traces/ia:
      receivers: [otlp]
      processors: [filter/solo-ia, batch]
      exporters: [otlphttp/langfuse]
```

Las ventajas son concretas:

- **Una sola instrumentación**, dos destinos. Los servicios no saben que Langfuse existe.
- **El APM ve el sistema completo**; Langfuse ve solo lo que le importa y no te cobra unidades por spans de Redis.
- **Redacción centralizada**: puedes agregar un `transform` o `redaction` processor para limpiar PII antes de que el contenido salga de tu red.
- **Sampling distinto por destino**: muestreas agresivo hacia el APM y mandas el 100% de lo de IA a Langfuse.

**Advertencia de la propia doc de Langfuse:** filtrar a nivel de span puede dejar trazas incompletas, y Langfuse necesita recibir un **root span**. Si el span raíz es un `POST /chat` sin atributos de IA, el filtro de arriba lo descarta. La solución práctica: marca el span raíz de tus endpoints de IA con un atributo (por ejemplo `langfuse.trace.name`) y agrégalo a la condición del filtro.

## Casos de uso concretos

### 1. Chatbot de soporte con RAG en una startup

Un servicio en Python, un vector store, un modelo. Nadie en el equipo opera Grafana.
**Recomendación:** arquitectura **A**. SDK de Langfuse, prompts en Langfuse con label `production`, botón 👍/👎 que manda un score. Con el plan Hobby o Core alcanza para validar.
**Qué ganas de verdad:** cuando un cliente se queja, buscas su `user_id`, ves el contexto que recuperó el retriever y descubres que el problema no era el modelo sino el chunking. Eso no lo ves en un dashboard de latencia.

### 2. Agente con tools sobre microservicios

Un agente que llama a una API de inventario (Go), una de pagos (Java) y un servicio de búsqueda. Los usuarios reportan “el agente tarda 40 segundos a veces”.
**Recomendación:** arquitectura **C**. La propagación de contexto W3C de OTel hace que el trace del agente cruce los servicios en Go y Java.
**Qué ganas:** en el APM ves que el 90% del tiempo es una query sin índice en inventario; en Langfuse ves que el agente llama a esa tool tres veces por un prompt ambiguo. Son **dos causas raíz distintas en la misma traza**, y cada herramienta te muestra una.

### 3. Empresa con plataforma de observabilidad ya estandarizada

Tienen Datadog, Grafana o Elastic, contratos firmados y un equipo de plataforma que no quiere “otra herramienta más”.
**Recomendación:** empezar con **B** hacia el backend existente (varios APMs ya ingieren spans `gen_ai.*`), y sumar Langfuse **solo cuando el equipo de IA necesite evals, datasets y gestión de prompts**. Con el Collector ya montado, sumarlo es un exporter más.
**Argumento para el equipo de plataforma:** no cambia ninguna instrumentación; es un pipeline nuevo en el Collector que ellos controlan.

### 4. Sector regulado (salud, banca, gobierno)

Prompts con datos personales, auditorías, residencia de datos.
**Recomendación:** Langfuse **self-hosted** en tu cuenta cloud (o la región/plan HIPAA de la nube si aplica a tu caso), con el Collector como punto único de salida y un processor de redacción. Usa también la función de *masking* del SDK si instrumentas con él.
**Tensión a gestionar:** OTel no captura contenido por defecto *por privacidad*; Langfuse es útil *porque* captura contenido. Decide explícitamente qué campos se enmascaran, dónde, y documéntalo. Esa decisión es de arquitectura, no de configuración.

### 5. Regresiones de prompts en CI

Cambias un prompt y quieres saber si empeoró antes de llegar a producción.
**Recomendación:** esto es **100% Langfuse**: dataset curado desde trazas reales (vía colas de anotación), experimento por cada cambio de prompt, evaluador LLM-as-a-judge más checks heurísticos, y comparación lado a lado. OpenTelemetry no participa salvo como transporte.
**Patrón:** la traza de producción alimenta el dataset; el dataset frena el PR malo. Ese loop es lo que justifica la herramienta.

### 6. Control de costos multi-tenant

SaaS B2B donde cada cliente consume tokens y quieres facturarlo o al menos ponerle tope.
**Recomendación:** atributos `langfuse.user.id` y `langfuse.trace.metadata.tenant_id` en todos los spans (vía baggage), dashboards de costo por tenant en Langfuse. Si además necesitas alertas operacionales de consumo en tu stack existente, emite la métrica `gen_ai.client.token.usage` hacia tu backend de métricas, porque **Langfuse descarta las métricas OTLP**.

## Trampas que vi (o que vas a ver)

1. **Sampling que rompe evals.** El reflejo de un SRE es muestrear al 10%. Si muestreas trazas de IA, tus costos por usuario son ficción y tus datasets tienen sesgo. Muestrea hacia el APM; hacia Langfuse manda todo, o muestrea por **sesión completa**, nunca por span.
2. **Sobre-instrumentar.** En Langfuse cada observación es una unidad facturable. Un span por parseo de JSON multiplica la factura y ensucia el árbol. Instrumenta decisiones (retrieval, llamada al modelo, tool call), no cada función.
3. **gRPC por defecto.** Muchos exportadores y el agente Java usan gRPC. Langfuse solo acepta OTLP/HTTP. El síntoma es “no llega nada y no hay errores visibles”.
4. **Atributos de traza solo en el span raíz.** Después no puedes filtrar por usuario las generaciones hijas. Propaga con baggage o con `propagate_attributes`.
5. **Span links.** Si tu arquitectura es asíncrona (colas, workers) y depende de *span links* para conectar productor y consumidor, Langfuse los ignora. Para esos flujos, propaga el contexto como parent o agrupa por `session.id`.
6. **Convenciones en movimiento.** Fija la versión de tus instrumentaciones GenAI y revisa los changelogs al actualizar: un renombre de atributo puede vaciar silenciosamente un dashboard.
7. **Self-hosting subestimado.** ClickHouse + Postgres + Redis + S3 + dos servicios. Incluye backups, upgrades y monitoreo del propio Langfuse. Haz la cuenta de horas-persona antes de descartar la nube por precio.
8. **PII en el contenido.** El día que alguien pega un RUT o una tarjeta en el chat, ese texto vive en tu backend de trazas. Decide la política de redacción **antes** del primer deploy.

## Matriz de decisión rápida

| Tu situación | Arquitectura |
| --- | --- |
| Un servicio, equipo chico, producto centrado en IA | **A** — SDK de Langfuse |
| Multi-lenguaje o sin SDK de Langfuse para tu stack | **B** — OTel puro → Langfuse |
| Ya tienes APM y Collector | **C** — fan-out |
| Necesitas evals, datasets, versionado de prompts | Langfuse sí o sí (A, B o C) |
| Solo latencia/errores de llamadas a LLM, sin análisis de calidad | OTel → tu APM actual alcanza |
| Datos sensibles + auditoría | C + Langfuse self-hosted + redacción en el Collector |

## Cierre

OpenTelemetry es la **cañería**: define cómo viaja la telemetría y evita que quedes amarrado a un proveedor. Langfuse es una de las mejores **plantas de tratamiento** para la parte de esa agua que viene de tus LLMs: la convierte en costos, scores, datasets y prompts versionados.

Elegir “uno u otro” es como elegir entre la norma eléctrica y el tablero: necesitas la norma para que todo encaje, y el tablero para saber qué está pasando en tu casa. Lo que sí te pido es que **instrumentes pensando en la pregunta que vas a querer responder** cuando un usuario diga “el bot me respondió cualquier cosa”. Si tu telemetría no puede responder *qué contexto recuperó, qué versión del prompt usó y cuánto costó*, no tienes observabilidad de IA: tienes logs caros.

### Referencias

- [Langfuse — sitio oficial](https://langfuse.com/)
- [Langfuse — integración OpenTelemetry](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse — FAQ: logs, métricas y span links en OTel](https://langfuse.com/faq/all/opentelemetry-logs-metrics-span-links)
- [Langfuse — pricing](https://langfuse.com/pricing)
- [Langfuse — self-hosting](https://langfuse.com/self-hosting)
- [Langfuse se une a ClickHouse (enero 2026)](https://langfuse.com/blog/joining-clickhouse)
- [OpenTelemetry — repositorio de convenciones semánticas GenAI](https://github.com/open-telemetry/semantic-conventions-genai)
- [OpenTelemetry GenAI semantic conventions are not stable yet (dev.to, julio 2026, fuente secundaria)](https://dev.to/azena-ai/opentelemetrys-genai-semantic-conventions-are-not-stable-yet-heres-what-actually-shipped-in-2026-3mke)
