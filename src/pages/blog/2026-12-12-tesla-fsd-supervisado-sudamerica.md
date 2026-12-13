---
filename: "2026-12-12-tesla-fsd-supervisado-sudamerica"
layout: "../../layouts/BlogLayout.astro"
timestamp: "2026-12-12T20:00:00-03:00"
publishDate: "2026-12-12T20:00:00-03:00"
modifiedDate: "2026-12-12T20:00:00-03:00"
title: "Tesla FSD Supervisado llega a Sudamérica: cómo funciona por dentro"
description: "Tesla anunció FSD (Supervised) para Chile, Colombia, Uruguay y Argentina. Una mirada técnica y visual: cámaras del Model 3 y Model Y, red neuronal end-to-end, lo que ve el auto y dónde queda en los niveles SAE."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["Inteligencia Artificial", "Tesla", "FSD", "Conducción autónoma", "Visión por computador", "Chile"]
category: "AI Engineering"
draft: false
time: 12
featured: true
lang: es
type: article
---

<link rel="stylesheet" href="/styles/tesla-fsd.css?v=1" />

Tesla anunció a través de su cuenta oficial para Latinoamérica que **Full Self-Driving (Supervised)** comenzará a desplegarse "pronto" en **Chile, Colombia, Uruguay y Argentina**. Es la primera vez que Sudamérica entra al mapa oficial de FSD.

Más allá del titular, me interesa explicar **qué hay dentro**: qué sensores usa el auto, cómo pasó Tesla de un stack de reglas a una red neuronal de punta a punta, qué "ve" realmente el sistema y por qué la palabra *Supervised* no es un detalle de marketing.

## Lo confirmado y lo pendiente

**Confirmado:**

- Los cuatro países son Chile, Colombia, Uruguay y Argentina.
- El sistema es **supervisado**: el conductor debe mantener la atención y estar listo para tomar el control en todo momento.
- A mediados de 2026, el VP de IA de Tesla, Ashok Elluswamy, ya mencionaba a Chile y Colombia entre los mercados en espera de aprobación. Según medios especializados, empleados en la región tuvieron acceso previo a FSD v14.

**Pendiente:**

- **Fecha de activación**: no hay fecha oficial.
- **Vehículos y hardware compatibles**: no se han detallado.
- **Precio regional**: no se ha anunciado.

Ojo con una confusión frecuente: en Argentina y Uruguay el configurador ya muestra una suscripción de *Full Self-Driving Capability* (unos US$119 al mes según Tesla North), y Colombia vende un paquete orientado a autopista. **Eso no es FSD (Supervised)**: son paquetes previos, no el lanzamiento anunciado.

## 1. Los sensores: visión pura, ocho ojos

Tesla apostó por **solo cámaras**: sin LiDAR y, en los modelos actuales, sin radar. El argumento es que las calles están diseñadas para ojos humanos, así que una red neuronal con suficientes cámaras y datos debería poder conducir con la misma información.

La figura muestra la cobertura del layout clásico de ocho cámaras, con los alcances que Tesla publicó para su hardware de Autopilot. Cambia entre Model 3 y Model Y, y pasa el cursor por la leyenda para aislar cada grupo.

<div class="tf" aria-label="Figura interactiva: cobertura de cámaras de Tesla">
<p class="tf-kicker">Figura 1 · Percepción</p>
<p class="tf-title">Qué cubre cada cámara</p>
<div class="tf-cover" data-tf-cover data-model="3">
<svg viewBox="40 -60 520 580" role="img" aria-label="Vista superior de un Tesla con los conos de visión de sus cámaras">
<g>
<path class="tf-cone tf-cone--front" d="M300 185L226.9 -54.1A250 250 0 0 1 373.1 -54.1Z"/>
<path class="tf-cone tf-cone--front" d="M300 185L228.2 30.9A170 170 0 0 1 371.8 30.9Z"/>
<path class="tf-cone tf-cone--front" d="M300 185L217.7 137.5A95 95 0 0 1 382.3 137.5Z"/>
<path class="tf-cone tf-cone--side" d="M238 290L128.0 323.6A115 115 0 0 1 204.4 180.0Z"/>
<path class="tf-cone tf-cone--side" d="M362 290L395.6 180.0A115 115 0 0 1 472.0 323.6Z"/>
<path class="tf-cone tf-cone--side" d="M240 215L216.6 347.9A135 135 0 0 1 105.3 224.4Z"/>
<path class="tf-cone tf-cone--side" d="M360 215L494.7 224.4A135 135 0 0 1 383.4 347.9Z"/>
<path class="tf-cone tf-cone--rear" d="M300 442L368.0 473.7A75 75 0 0 1 232.0 473.7Z"/>
</g>
<g class="tf-car--3">
<path class="tf-car-body" d="M300 150C345 150 365 175 365 215V395C365 430 345 450 300 450C255 450 235 430 235 395V215C235 175 255 150 300 150Z"/>
<rect class="tf-car-glass" x="252" y="212" width="96" height="178" rx="34"/>
<ellipse class="tf-car-body" cx="229" cy="236" rx="8" ry="5"/>
<ellipse class="tf-car-body" cx="371" cy="236" rx="8" ry="5"/>
</g>
<g class="tf-car--y">
<path class="tf-car-body" d="M300 148C350 148 371 172 371 212V402C371 434 350 452 300 452C250 452 229 434 229 402V212C229 172 250 148 300 148Z"/>
<rect class="tf-car-glass" x="247" y="204" width="106" height="200" rx="26"/>
<ellipse class="tf-car-body" cx="222" cy="232" rx="9" ry="5"/>
<ellipse class="tf-car-body" cx="378" cy="232" rx="9" ry="5"/>
<circle class="tf-cam" cx="300" cy="152" r="3.5"/>
</g>
<g>
<circle class="tf-cam" cx="300" cy="185" r="4"/>
<circle class="tf-cam" cx="238" cy="290" r="3.5"/>
<circle class="tf-cam" cx="362" cy="290" r="3.5"/>
<circle class="tf-cam" cx="240" cy="215" r="3.5"/>
<circle class="tf-cam" cx="360" cy="215" r="3.5"/>
<circle class="tf-cam" cx="300" cy="442" r="3.5"/>
</g>
<g fill="#94a1ae" font-size="11" font-family="Inter, system-ui, sans-serif">
<text x="382" y="-30">~250 m</text>
<text x="380" y="45">~150 m</text>
<text x="388" y="140">~60 m</text>
<text x="70" y="214">~100 m</text>
<text x="96" y="330">~80 m</text>
<text x="322" y="512">~50 m</text>
</g>
</svg>
<div class="tf-specs">
<div class="tf-btns" role="group" aria-label="Modelo">
<button class="tf-btn" type="button" data-model-btn="3" aria-pressed="true">Model 3</button>
<button class="tf-btn" type="button" data-model-btn="y" aria-pressed="false">Model Y</button>
</div>
<div data-spec="3" class="is-active">
<h4>Model 3 · sedán</h4>
<ul class="tf-spec">
<li><span>Sensores</span><span>Solo cámaras (Tesla Vision)</span></li>
<li><span>Computador</span><span>HW3 o AI4 según año</span></li>
<li><span>Altura de cámaras</span><span>Más baja: mejor detalle del asfalto</span></li>
<li><span>Perfil de uso</span><span>Ciudad y autopista</span></li>
</ul>
</div>
<div data-spec="y">
<h4>Model Y · SUV</h4>
<ul class="tf-spec">
<li><span>Sensores</span><span>Solo cámaras (Tesla Vision)</span></li>
<li><span>Computador</span><span>HW3 o AI4 según año</span></li>
<li><span>Extra en la versión 2025</span><span>Cámara en el parachoques delantero</span></li>
<li><span>Altura de cámaras</span><span>Más alta: ve por sobre otros autos</span></li>
</ul>
</div>
<div class="tf-legend" aria-label="Grupos de cámaras">
<button type="button" data-focus-btn="front"><span class="tf-dot" style="background:#3e9bff"></span>Frontales: estrecha, principal y gran angular</button>
<button type="button" data-focus-btn="side"><span class="tf-dot" style="background:#22d3a6"></span>Laterales: pilares B y repetidores</button>
<button type="button" data-focus-btn="rear"><span class="tf-dot" style="background:#ffb547"></span>Trasera</button>
</div>
</div>
</div>
<p class="tf-caption">Diagrama ilustrativo, no a escala. Los alcances corresponden a las cifras publicadas por Tesla para el layout clásico de ocho cámaras; en AI4 la configuración exacta varía según modelo y año.</p>
</div>

Lo importante: **no hay un sensor que mida distancias directamente**. La profundidad, la velocidad de otros autos y la forma del espacio libre las **infiere la red** a partir de video de varias cámaras en el tiempo. Ese es el núcleo de la apuesta de Tesla, y también su mayor riesgo técnico.

## 2. De reglas escritas a mano a una red de punta a punta

Hasta 2023, el software de Tesla se parecía al de casi toda la industria: una red de percepción (las famosas *HydraNets*, con varias "cabezas" para carriles, objetos y semáforos) y, encima, **cientos de miles de líneas de C++** que decidían qué hacer.

Con **FSD v12** Tesla cambió el enfoque: una red neuronal entrenada de punta a punta con video de la flota, que recibe imágenes y entrega directamente trayectoria y comandos. Tesla lo resumió como *photons in, controls out*. La v14, según la propia Tesla y análisis posteriores, escala ese modelo unas diez veces en parámetros.

<div class="tf" aria-label="Figura: stack modular versus red end-to-end">
<p class="tf-kicker">Figura 2 · Arquitectura</p>
<p class="tf-title">Dos formas de construir un conductor</p>
<div class="tf-stack">
<div class="tf-lane">
<h4>Stack modular (hasta v11)</h4>
<div class="tf-flow">
<div class="tf-node"><strong>Cámaras</strong><span>8 flujos de video</span></div>
<div class="tf-wire"></div>
<div class="tf-node tf-node--net"><strong>Percepción</strong><span>Red: carriles, objetos, semáforos</span></div>
<div class="tf-wire"></div>
<div class="tf-node tf-node--net"><strong>Predicción</strong><span>Qué harán los demás</span></div>
<div class="tf-wire"></div>
<div class="tf-node tf-node--rule"><strong>Planificación</strong><span>Reglas en C++</span></div>
<div class="tf-wire"></div>
<div class="tf-node tf-node--rule"><strong>Control</strong><span>Volante, acelerador, freno</span></div>
</div>
</div>
<div class="tf-lane">
<h4>End-to-end (v12 en adelante)</h4>
<div class="tf-flow">
<div class="tf-node"><strong>Cámaras</strong><span>Video crudo + contexto de ruta</span></div>
<div class="tf-wire"></div>
<div class="tf-node tf-node--big"><strong>Una red neuronal</strong><span>Aprende percepción, predicción y planificación juntas, a partir de millones de clips de conductores humanos</span></div>
<div class="tf-wire"></div>
<div class="tf-node"><strong>Trayectoria</strong><span>Volante, acelerador, freno</span></div>
</div>
</div>
</div>
<p class="tf-caption">Naranja: lógica escrita a mano. Azul: comportamiento aprendido.</p>
</div>

¿Por qué importa este cambio? Porque **el problema pasa de programación a datos**. En el stack modular, un caso raro (una rotonda mal señalizada, un carretón en la vía) se arreglaba escribiendo una regla. En el modelo end-to-end se arregla **mostrándole a la red suficientes ejemplos** de cómo lo resuelve un buen conductor.

Eso trae una consecuencia directa para Sudamérica, que retomo más abajo.

## 3. Lo que "ve" el auto

Esta es la parte que más cuesta imaginar. Un humano ve una calle. La red construye una **representación del espacio**: qué celdas están ocupadas, qué objetos hay, hacia dónde se mueven y qué trayectoria es segura. Cambia de vista para comparar.

<div class="tf" aria-label="Figura interactiva: vista humana versus vista de la red">
<p class="tf-kicker">Figura 3 · Representación</p>
<p class="tf-title">Una intersección, dos miradas</p>
<div class="tf-scene" data-tf-scene data-view="human">
<div class="tf-btns" role="group" aria-label="Vista">
<button class="tf-btn" type="button" data-view-btn="human" aria-pressed="true">Vista humana</button>
<button class="tf-btn" type="button" data-view-btn="net" aria-pressed="false">Vista de la red</button>
</div>
<svg viewBox="0 0 800 420" role="img" aria-label="Intersección vista desde arriba con autos, un peatón y un semáforo">
<defs>
<pattern id="tf-grid" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="rgba(255,93,108,.16)" stroke="rgba(255,93,108,.5)" stroke-width=".6"/></pattern>
<clipPath id="tf-clip"><rect width="800" height="420"/></clipPath>
</defs>
<g clip-path="url(#tf-clip)">
<g class="tf-photo">
<rect width="800" height="420" fill="#16201a"/>
<rect x="300" y="0" width="200" height="420" fill="#2a2f36"/>
<rect x="0" y="150" width="800" height="100" fill="#2a2f36"/>
<path d="M400 0V150M400 250V420" stroke="#e7c25a" stroke-width="3"/>
<path d="M350 0V150M450 0V150M350 250V420M450 250V420M0 200H300M500 200H800" stroke="#cfd6de" stroke-width="2" stroke-dasharray="16 14" opacity=".6"/>
<g fill="#e9eef3" opacity=".75"><rect x="306" y="252" width="10" height="26"/><rect x="326" y="252" width="10" height="26"/><rect x="346" y="252" width="10" height="26"/><rect x="366" y="252" width="10" height="26"/><rect x="386" y="252" width="10" height="26"/><rect x="406" y="252" width="10" height="26"/><rect x="426" y="252" width="10" height="26"/><rect x="446" y="252" width="10" height="26"/><rect x="466" y="252" width="10" height="26"/><rect x="486" y="252" width="10" height="26"/></g>
<rect x="510" y="112" width="18" height="40" rx="4" fill="#111"/>
</g>
<circle class="tf-light-r" cx="519" cy="124" r="5" fill="#ff5d6c"/>
<circle class="tf-light-g" cx="519" cy="140" r="5" fill="#3ddc84"/>
<g class="tf-net">
<rect x="284" y="0" width="16" height="150" fill="url(#tf-grid)"/>
<rect x="500" y="0" width="16" height="150" fill="url(#tf-grid)"/>
<rect x="284" y="250" width="16" height="170" fill="url(#tf-grid)"/>
<rect x="500" y="250" width="16" height="170" fill="url(#tf-grid)"/>
<rect x="0" y="134" width="300" height="16" fill="url(#tf-grid)"/>
<rect x="500" y="134" width="300" height="16" fill="url(#tf-grid)"/>
<rect x="0" y="250" width="300" height="16" fill="url(#tf-grid)"/>
<rect x="500" y="250" width="300" height="16" fill="url(#tf-grid)"/>
<rect x="506" y="106" width="26" height="52" fill="none" stroke="#ffb547" stroke-dasharray="4 3"/>
<text x="538" y="120" fill="#ffb547" font-size="11" font-family="Inter, system-ui, sans-serif">semáforo · estado</text>
<path class="tf-path" d="M425 330C425 280 425 240 425 160C425 110 425 60 425 0" fill="none" stroke="#22d3a6" stroke-width="3"/>
<text x="436" y="300" fill="#22d3a6" font-size="11" font-family="Inter, system-ui, sans-serif">trayectoria planificada</text>
</g>
<g class="tf-mover-a">
<rect class="tf-photo" x="311" y="0" width="28" height="52" rx="8" fill="#c9d2dc"/>
<g class="tf-net">
<rect x="305" y="-6" width="40" height="64" fill="none" stroke="#3e9bff" stroke-width="1.5"/>
<path d="M325 60V150" stroke="#3e9bff" stroke-dasharray="3 4"/>
<text x="232" y="20" fill="#3e9bff" font-size="11" font-family="Inter, system-ui, sans-serif">auto · 0.98</text>
</g>
</g>
<g class="tf-mover-b">
<rect class="tf-photo" x="461" y="180" width="28" height="52" rx="8" fill="#6d8fb5"/>
<g class="tf-net">
<rect x="455" y="174" width="40" height="64" fill="none" stroke="#3e9bff" stroke-width="1.5"/>
<path d="M475 172V110" stroke="#3e9bff" stroke-dasharray="3 4"/>
<text x="500" y="200" fill="#3e9bff" font-size="11" font-family="Inter, system-ui, sans-serif">auto · 0.96</text>
</g>
</g>
<g class="tf-walker">
<circle class="tf-photo" cx="520" cy="265" r="7" fill="#f0b48a"/>
<g class="tf-net">
<rect x="508" y="253" width="24" height="24" fill="none" stroke="#ff5d6c" stroke-width="1.5"/>
<text x="540" y="282" fill="#ff5d6c" font-size="11" font-family="Inter, system-ui, sans-serif">peatón · 0.93</text>
</g>
</g>
<g>
<rect x="411" y="330" width="28" height="54" rx="8" fill="#e6e9ed" stroke="#3e9bff" stroke-width="2"/>
<text x="448" y="372" fill="#eef2f6" font-size="11" font-family="Inter, system-ui, sans-serif">ego</text>
</g>
</g>
</svg>
</div>
<div class="tf-tags">
<div><b>Ocupación</b>Celdas del espacio libre u ocupado, aunque el objeto no tenga etiqueta</div>
<div><b>Detección</b>Autos, peatones y señales con un nivel de confianza</div>
<div><b>Predicción</b>Hacia dónde se moverá cada agente en los próximos segundos</div>
<div><b>Planificación</b>La trayectoria del propio auto que respeta todo lo anterior</div>
</div>
<p class="tf-caption">Representación didáctica. En el modelo end-to-end estas capas no siempre existen como salidas separadas: la red las aprende de forma implícita, y Tesla las visualiza en pantalla como una aproximación.</p>
</div>

La pantalla del auto muestra una versión simplificada de esta vista. Por eso cuando un Tesla "duda" en una intersección, lo que estás viendo es una red con poca confianza en su propia lectura del mundo.

## 4. El hardware que corre todo esto

Una red así tiene que correr **en el auto**, en tiempo real, varias decenas de veces por segundo, sin depender de la conexión. Ese es el límite físico de la conducción autónoma: no es solo el modelo, es cuánto modelo cabe en el computador del vehículo.

| Generación | Desde | Qué sabemos |
|---|---|---|
| **HW3** | 2019 | Chip propio de Tesla. Corre versiones de FSD, pero los modelos más grandes ya no caben; Tesla ha trabajado en una variante reducida de v14 para este hardware |
| **AI4 (HW4)** | 2023 | Cámaras de mayor resolución y más cómputo. Es la plataforma principal de FSD v14 |
| **AI5** | Anunciado | Próxima generación. Los plazos públicos han cambiado varias veces; no hay fecha confirmada para autos |

Para Sudamérica esto importa: **no todo Tesla que circula hoy en la región recibirá la misma experiencia**. Antes de asumir que tu auto tendrá FSD v14 completo, hay que esperar la lista oficial de compatibilidad.

## 5. Dónde queda FSD en los niveles de autonomía

La escala SAE J3016 define seis niveles. La pregunta clave en cada uno no es "qué tan inteligente es el auto", sino **quién es responsable de vigilar el entorno**. Toca cada nivel.

<div class="tf" aria-label="Figura interactiva: niveles SAE de automatización">
<p class="tf-kicker">Figura 4 · Responsabilidad</p>
<p class="tf-title">Niveles SAE J3016</p>
<div data-tf-sae>
<div class="tf-levels" role="tablist" aria-label="Niveles SAE">
<button class="tf-level" role="tab" type="button" data-level="0" data-human="true" aria-selected="false"><b>0</b>Sin automatización</button>
<button class="tf-level" role="tab" type="button" data-level="1" data-human="true" aria-selected="false"><b>1</b>Asistencia</button>
<button class="tf-level tf-level--here" role="tab" type="button" data-level="2" data-human="true" aria-selected="true"><b>2</b>Parcial</button>
<button class="tf-level" role="tab" type="button" data-level="3" data-human="false" aria-selected="false"><b>3</b>Condicional</button>
<button class="tf-level" role="tab" type="button" data-level="4" data-human="false" aria-selected="false"><b>4</b>Alta</button>
<button class="tf-level" role="tab" type="button" data-level="5" data-human="false" aria-selected="false"><b>5</b>Total</button>
</div>
<div class="tf-level-panel" data-level-panel="0"><h4>Nivel 0 · Sin automatización</h4><p>El humano hace todo. El auto puede alertar (por ejemplo, de punto ciego), pero no conduce.</p></div>
<div class="tf-level-panel" data-level-panel="1"><h4>Nivel 1 · Asistencia</h4><p>El auto controla una cosa a la vez: velocidad (control crucero adaptativo) o dirección (mantenimiento de carril).</p></div>
<div class="tf-level-panel is-active" data-level-panel="2"><h4>Nivel 2 · Automatización parcial ← FSD (Supervised)</h4><p>El auto controla dirección y velocidad al mismo tiempo, incluso en ciudad. Pero el humano <strong>sigue vigilando todo el tiempo</strong> y es legalmente responsable. FSD hace mucho más que un nivel 2 típico, y aun así está aquí.</p></div>
<div class="tf-level-panel" data-level-panel="3"><h4>Nivel 3 · Condicional</h4><p>En condiciones definidas, el sistema vigila el entorno y el humano puede desatenderse, pero debe retomar cuando el auto lo pida.</p></div>
<div class="tf-level-panel" data-level-panel="4"><h4>Nivel 4 · Alta</h4><p>Sin conductor dentro de un dominio operativo acotado (una ciudad, una zona mapeada). Es el terreno de los robotaxis.</p></div>
<div class="tf-level-panel" data-level-panel="5"><h4>Nivel 5 · Total</h4><p>Conduce en cualquier lugar y condición donde lo haría un humano. Nadie lo ha logrado.</p></div>
<p class="tf-who"><span class="h">El humano vigila el entorno</span><span class="m">El sistema vigila el entorno</span></p>
</div>
</div>

Aquí está la trampa técnica de los sistemas supervisados: **mientras mejor funcionan, más difícil es supervisarlos**. Si el auto acierta 999 veces de 1.000, el cerebro humano deja de prestar atención justo antes del error número mil. Por eso Tesla usa una cámara de cabina para verificar que el conductor mire la vía.

## 6. El desafío real para Sudamérica: distribución de datos

Si el comportamiento sale de los datos, la pregunta obvia es: **¿de qué calles vienen esos datos?** Mayoritariamente de Norteamérica, Europa y China. Santiago, Bogotá, Montevideo y Buenos Aires tienen cosas que una red entrenada en otro lado ve poco:

- Señalética distinta y a veces inexistente o contradictoria.
- Motos y bicicletas que avanzan entre carriles.
- Peatones que cruzan fuera de la esquina, perros en la calzada, ferias en la vía.
- Calles de tierra, baches y demarcación borrada.
- Estilos de conducción locales: el "pase nomás" en una rotonda no aparece en ningún manual.

En machine learning esto se llama ***distribution shift***: el modelo funciona bien con datos parecidos a los de entrenamiento y se degrada fuera de esa distribución. Que empleados en la región tuvieran acceso previo a v14 sugiere que Tesla está midiendo justamente eso antes del despliegue masivo.

## Lo que me llevo como desarrollador

Pasamos años hablando de agentes de IA que escriben código o responden correos. FSD es un **agente en el mundo físico**: toma decisiones en milisegundos, con consecuencias que no se arreglan con un `git revert`.

El patrón, sin embargo, es el mismo que aplico todos los días: **la IA ejecuta, el humano dirige y responde**. Supervisar bien un agente exige entender qué hace por dentro. Por eso vale la pena ir más allá del titular.

Imagina un Santiago–Coquimbo donde la red maneja la mayor parte del trayecto y tú supervisas. Está cerca. Pero va a llegar primero como nivel 2, con tus manos cerca del volante y tus ojos en la vía.

Información oficial: [Tesla FSD Chile](https://www.tesla.com/es_cl/fsd).

## Fuentes

- [Somos Eléctricos: Tesla anuncia la llegada del FSD a Sudamérica](https://www.somoselectricos.com/noticias-tesla/tesla-anuncia-llegada-fsd-sudamerica-son-cuatro-paises-elegidos/20261212061551066071.html)
- [Tesla North: Tesla FSD Is Coming to Four South American Countries](https://teslanorth.com/2026/12/12/tesla-fsd-supervised-south-america-four-countries/)
- [EVXL: Tesla FSD Coming to Chile, Colombia, Uruguay, Argentina: No Date Yet](https://evxl.co/2026/12/12/tesla-fsd-south-america-chile-colombia-uruguay-argentina/)
- [Valora Analitik: Tesla alista llegada de FSD a Colombia y otros tres países](https://www.valoraanalitik.com/tesla-alista-llegada-de-su-sistema-de-conduccion-asistida-fsd-a-colombia-y-otros-tres-paises-de-sudamerica/)
- [The Era of End-to-End Autonomy (arXiv, 2026)](https://arxiv.org/html/2603.16050)
- [Not a Tesla App: How Tesla's FSD Hardware Has Changed Over the Years](https://www.notateslaapp.com/news/3521/how-teslas-fsd-hardware-has-changed-over-the-years)
- [SAE J3016: Levels of Driving Automation](https://www.sae.org/standards/content/j3016_202104/)

<script type="module" src="/scripts/tesla-fsd.js"></script>
