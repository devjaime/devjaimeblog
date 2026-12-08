---
filename: "2026-12-06-starmind-despegue-ia-orbita"
layout: "../../layouts/BlogLayout.astro"
timestamp: "2026-12-06T13:00:00-03:00"
publishDate: "2026-12-06T13:00:00-03:00"
modifiedDate: "2026-12-06T13:00:00-03:00"
title: "Starmind: el nuevo despegue de la IA ocurre en órbita"
description: "Qué propone SpaceX con Starmind y Terafab, por qué el cuello de botella de la IA pasó a ser la energía, qué roles de ingeniería está contratando y qué significa para la humanidad."
author:
  name: "Jaime Hernández"
  url: "https://jaimehernandez.dev"
authorHandle: "devjaime"
tags: ["Inteligencia Artificial", "SpaceX", "Starmind", "Terafab", "Infraestructura", "Carrera"]
category: "AI Engineering"
draft: false
time: 14
featured: true
lang: es
type: article
source: hybrid
reviewStatus: published
---

<link rel="stylesheet" href="/styles/starmind-despegue.css?v=3" />

La conversación sobre inteligencia artificial pasó años hablando de modelos, después de chips y ahora habla de **energía**. Entrenar e inferir a gran escala requiere gigawatts, terrenos, permisos, agua y refrigeración. SpaceX y Tesla propusieron trasladar parte de ese problema fuera del planeta: satélites con cómputo de IA alimentados por el Sol y una fábrica de chips para abastecerlos.

Este artículo reúne lo que publicaron [SpaceX sobre Starmind](https://www.spacex.com/spacexsi/starmind), el sitio de [Terafab](https://terafab.ai/) y las [vacantes abiertas de Starmind](https://www.spacex.com/careers/jobs?keyword=starmind&disciplines=Aerospace%20%26%20Mechanical%7CElectrical), consultados el **6 de diciembre de 2026**. Las cifras son anuncios de las empresas, no resultados medidos ni un calendario garantizado. Las opiniones están marcadas como tales.

<div class="sm" aria-label="Introducción animada: el despegue de la IA">
<section class="sm-hero">
<canvas data-sm-stars aria-hidden="true"></canvas>
<div class="sm-horizon" aria-hidden="true"></div>
<div class="sm-sun" aria-hidden="true"></div>
<div class="sm-sat" aria-hidden="true">
<svg viewBox="0 0 600 200" fill="none">
<g stroke="rgba(190,220,240,.55)" stroke-width="1">
<rect x="10" y="70" width="240" height="60" fill="rgba(30,60,95,.55)"/>
<rect x="350" y="70" width="240" height="60" fill="rgba(30,60,95,.55)"/>
<path d="M40 70v60M70 70v60M100 70v60M130 70v60M160 70v60M190 70v60M220 70v60M380 70v60M410 70v60M440 70v60M470 70v60M500 70v60M530 70v60M560 70v60M10 100h240M350 100h240"/>
<path d="M250 100h40M310 100h40" stroke="rgba(220,230,240,.8)"/>
<rect x="290" y="60" width="20" height="80" fill="#cfd8e0"/>
<rect x="294" y="140" width="12" height="56" fill="rgba(220,230,240,.35)"/>
<rect x="294" y="4" width="12" height="56" fill="rgba(220,230,240,.35)"/>
<circle cx="300" cy="100" r="3" fill="#8bd8ff" stroke="none"/>
</g>
</svg>
</div>
<div class="sm-inner">
<div class="sm-hero-copy">
<span class="sm-eyebrow" data-sm-reveal>Starmind · Terafab · 2026</span>
<h2 class="sm-title" data-sm-reveal style="--sm-delay:120ms">El nuevo despegue de la IA</h2>
<p data-sm-reveal style="--sm-delay:240ms">Energía solar capturada en órbita para alimentar cómputo de IA que vuelve a la Tierra por láser.</p>
</div>
</div>
<span class="sm-scroll-cue" aria-hidden="true">Scroll</span>
</section>
<section class="sm-statement">
<div class="sm-inner">
<p class="sm-words" data-sm-words>El límite de la inteligencia artificial ya no es solo cuántos chips podemos fabricar. Es cuánta energía podemos entregarles y cuánto calor podemos sacarles.</p>
</div>
</section>
<section class="sm-scene" data-sm-scene style="--sm-scene-h:330vh">
<div class="sm-sticky">
<div class="sm-inner sm-scene-grid">
<div>
<span class="sm-eyebrow">La escala de Kardashev</span>
<h2 class="sm-h2" style="margin-top:.8rem">Una civilización se mide por la energía que aprovecha</h2>
<ol class="sm-steps">
<li data-sm-step class="is-active"><small>Tipo I</small><div>Toda la energía de un planeta<p>El punto de partida que plantea Terafab: usar mejor la energía solar que ya llega a la Tierra.</p></div></li>
<li data-sm-step><small>Tipo II</small><div>Toda la energía de una estrella<p>Colectar energía directamente en el espacio, sin noche, clima ni atmósfera. Starmind es un primer paso muy pequeño en esa dirección.</p></div></li>
<li data-sm-step><small>Tipo III</small><div>Toda la energía de una galaxia<p>La aspiración declarada: una civilización galáctica. Hoy es visión, no ingeniería.</p></div></li>
</ol>
</div>
<div class="sm-stage" data-sm-stage data-active="0" aria-hidden="true">
<div class="sm-k-layer" data-k="0"><div class="sm-planet"></div></div>
<div class="sm-k-layer" data-k="1"><div class="sm-swarm"></div><div class="sm-star"></div></div>
<div class="sm-k-layer" data-k="2"><div class="sm-galaxy"></div></div>
</div>
</div>
</div>
</section>
</div>

## Qué es Starmind

Starmind es la constelación de satélites de IA que SpaceX presentó en 2026. Su vehículo, **AI1**, es un satélite con cómputo local: genera energía con alas solares muy grandes, disipa el calor con radiadores hacia el vacío y envía los resultados por enlaces láser a la red Starlink. La idea central de la página oficial es directa: en una órbita heliosíncrona el Sol casi siempre está disponible, y el espacio ofrece un sumidero de calor sin torres de enfriamiento.

SpaceX afirma que su arquitectura es **agnóstica al proveedor de chips** y que fabricará estos satélites en la **Gigasat Factory** de Bastrop, Texas, con producción y despliegue de miles de unidades "tan pronto como a fines de 2027". La palabra importante es *tan pronto como*: es un objetivo, no una fecha comprometida.

<div class="sm" aria-label="Ficha técnica animada de Starmind AI1">
<section class="sm-spec">
<div class="sm-inner">
<span class="sm-eyebrow" data-sm-reveal>Vehículo AI1</span>
<h2 class="sm-h2" data-sm-reveal style="margin-top:.8rem;max-width:16ch">Un centro de datos que se despliega en órbita</h2>
<div data-sm-tabs>
<div class="sm-tabs" role="tablist" aria-label="Aspectos de Starmind AI1">
<button type="button" role="tab" id="sm-tab-overview" aria-controls="sm-panel-overview" aria-selected="true">Visión general</button>
<button type="button" role="tab" id="sm-tab-thermal" aria-controls="sm-panel-thermal" aria-selected="false">Térmica</button>
<button type="button" role="tab" id="sm-tab-solar" aria-controls="sm-panel-solar" aria-selected="false">Solar</button>
</div>
<div class="sm-panel" role="tabpanel" id="sm-panel-overview" aria-labelledby="sm-tab-overview"><p>Satélite orbital con cómputo local. Aprovecha la energía y la refrigeración disponibles en el espacio, y devuelve datos mediante láseres de alto ancho de banda hacia la constelación Starlink.</p></div>
<div class="sm-panel" role="tabpanel" id="sm-panel-thermal" aria-labelledby="sm-tab-thermal"><p>El calor se irradia al vacío. Según SpaceX, al eliminar enfriadores, torres, ventiladores y dry coolers, el consumo energético dedicado a refrigeración baja en un orden de magnitud. El reto real: mover cientos de kilowatts de calor desde los chips hasta radiadores desplegables gigantes.</p></div>
<div class="sm-panel" role="tabpanel" id="sm-panel-solar" aria-labelledby="sm-tab-solar"><p>En órbita heliosíncrona, AI1 recibe energía solar casi continua, sin clima ni pérdidas atmosféricas, y sin depender de la red eléctrica, el terreno ni el agua de un centro de datos terrestre.</p></div>
</div>
<div class="sm-stats">
<div class="sm-stat" data-sm-reveal><b><span data-sm-count="75">75</span><span>m</span></b><small>Envergadura</small></div>
<div class="sm-stat" data-sm-reveal style="--sm-delay:100ms"><b><span data-sm-count="30">30</span><span>m</span></b><small>Altura desplegada</small></div>
<div class="sm-stat" data-sm-reveal style="--sm-delay:200ms"><b><span data-sm-count="250">250</span><span>kW</span></b><small>Cómputo pico · 175 kW promedio</small></div>
<div class="sm-stat" data-sm-reveal style="--sm-delay:300ms"><b><span data-sm-count="75">75</span><span>kW/t</span></b><small>Eficiencia del vehículo</small></div>
</div>
</div>
</section>
<section class="sm-scene" data-sm-scene style="--sm-scene-h:320vh">
<div class="sm-sticky">
<div class="sm-inner sm-scene-grid">
<div>
<span class="sm-eyebrow">Factores limitantes</span>
<h2 class="sm-h2" style="margin-top:.8rem">Tres restricciones para llegar al gigawatt en órbita</h2>
<ol class="sm-steps">
<li data-sm-step class="is-active"><small>01</small><div>Masa a órbita<p>Starship, completamente reutilizable, es la pieza que hace razonable lanzar satélites grandes y pesados.</p></div></li>
<li data-sm-step><small>02</small><div>Generación de energía<p>"Siempre hay sol en el espacio": la órbita heliosíncrona evita la noche, el clima y la red eléctrica.</p></div></li>
<li data-sm-step><small>03</small><div>Chips de IA<p>Terafab, el proyecto conjunto con Tesla, busca producir chips avanzados a escala con una arquitectura modular.</p></div></li>
</ol>
</div>
<div class="sm-stage sm-factors-stage" data-sm-stage data-active="0" aria-hidden="true">
<div class="sm-factor-visual" data-k="0">
<svg viewBox="0 0 200 200" fill="none" stroke="#cfd8e0" stroke-width="1">
<circle cx="100" cy="100" r="88" stroke="rgba(255,255,255,.12)"/>
<g class="sm-rocket"><path d="M100 70c10 12 12 30 10 52h-20c-2-22 0-40 10-52z" fill="#0b141d"/><path d="M90 122l-8 12h12M110 122l8 12h-12"/><path d="M96 136c2 10 6 18 4 26M104 136c-2 10-6 18-4 26" stroke="#ffb46a"/></g>
</svg>
</div>
<div class="sm-factor-visual" data-k="1">
<svg viewBox="0 0 200 200" fill="none" stroke-width="1.2">
<circle cx="52" cy="58" r="20" fill="#ffd9a0" stroke="none"/>
<path class="sm-ray" d="M70 70l60 40M64 80l58 46M76 62l64 36" stroke="#ffd9a0"/>
<rect x="110" y="104" width="70" height="40" transform="rotate(-18 145 124)" fill="rgba(30,60,95,.7)" stroke="#8bd8ff"/>
</svg>
</div>
<div class="sm-factor-visual" data-k="2">
<svg viewBox="0 0 200 200" fill="none" stroke="#8bd8ff" stroke-width="1">
<rect x="50" y="50" width="100" height="100" fill="#071019"/>
<g class="sm-chip-grid" fill="#16293a" stroke="none">
<rect style="--i:0" x="62" y="62" width="20" height="20"/><rect style="--i:1" x="90" y="62" width="20" height="20"/><rect style="--i:2" x="118" y="62" width="20" height="20"/>
<rect style="--i:3" x="62" y="90" width="20" height="20"/><rect style="--i:4" x="90" y="90" width="20" height="20"/><rect style="--i:5" x="118" y="90" width="20" height="20"/>
<rect style="--i:6" x="62" y="118" width="20" height="20"/><rect style="--i:7" x="90" y="118" width="20" height="20"/><rect style="--i:8" x="118" y="118" width="20" height="20"/>
</g>
<path d="M60 50v-14M80 50v-14M100 50v-14M120 50v-14M140 50v-14M60 150v14M80 150v14M100 150v14M120 150v14M140 150v14M50 60h-14M50 80h-14M50 100h-14M50 120h-14M50 140h-14M150 60h14M150 80h14M150 100h14M150 120h14M150 140h14"/>
</svg>
</div>
</div>
</div>
</div>
</section>
<section class="sm-compare">
<div class="sm-inner">
<span class="sm-eyebrow" data-sm-reveal>Cómputo orbital</span>
<h2 class="sm-h2" data-sm-reveal style="margin-top:.8rem;max-width:18ch">Qué costos desaparecen y cuáles aparecen</h2>
<div class="sm-compare-grid">
<div class="sm-cost">
<h3>En la Tierra</h3>
<ul>
<li style="--i:0">Construcción de generación eléctrica</li>
<li style="--i:1">Permisos</li>
<li style="--i:2">Costos operativos</li>
<li style="--i:3">Terreno</li>
<li style="--i:4">Costo de la energía</li>
<li style="--i:5">Infraestructura</li>
<li style="--i:6">Refrigeración</li>
</ul>
</div>
<div class="sm-cost sm-cost--space">
<h3>En el espacio</h3>
<ul>
<li style="--i:0">Costo de lanzamiento</li>
<li style="--i:1">Costos operativos</li>
<li style="--i:2">Fabricación del satélite</li>
<li style="--i:3">Infraestructura</li>
</ul>
</div>
</div>
<p class="sm-note">Las listas reproducen las categorías que muestra Terafab. Las barras solo animan la lista; no representan montos. Ninguna de las dos empresas publicó un costo por unidad de cómputo comparable.</p>
</div>
</section>
</div>

## Terafab: la fábrica que alimenta la idea

[Terafab](https://terafab.ai/) es la otra mitad del plan. Tesla y SpaceX la presentan como "el esfuerzo de fabricación de chips más épico" y describen una planta que combina lógica, memoria y empaquetado avanzado bajo un mismo techo. Sus cifras son de otra escala: **100 millones de pies cuadrados** frente a los 10 millones de la Gigafactory de Texas, y una producción objetivo de chips equivalente a **1 TW por año**, comparada con unos 0,5 TW de consumo anual de Estados Unidos.

Terafab nombra tres familias: **AI5** para la conducción autónoma y Optimus, **AI6** para Optimus y **D3**, destinada al espacio. El encuadre de la página es la escala de Kardashev. Mi lectura: el discurso civilizatorio sirve como relato, pero la tesis concreta es más terrenal. Si la energía y la refrigeración son el cuello de botella de la IA, quien controle lanzamiento, satélites, red y chips controla una cadena completa que hoy nadie más tiene.

## Lo que construí para entender el plan

Para entender Starmind dibujé una figura interactiva: la anatomía del satélite AI1 con sus alas solares, el módulo de cómputo, el radiador y los enlaces ópticos, más un globo 3D con las seis familias de órbita de la solicitud ante la FCC. Puedes seleccionar cada parte, cambiar el escenario de escala y filtrar órbitas. Se abre en otra pestaña para aprovechar la pantalla completa; funciona sin conexión e incluye Three.js.

<div class="sm" aria-label="Figura interactiva de Starmind AI1">
<section class="sm-figure">
<div class="sm-inner">
<span class="sm-eyebrow" data-sm-reveal>Anatomía · Starmind AI1</span>
<h2 class="sm-h2" data-sm-reveal style="margin-top:.8rem;max-width:20ch">Energía, cómputo, calor y un cinturón de órbitas</h2>
<a class="sm-launch" data-sm-reveal href="/demos/starmind-ai1/index.html" target="_blank" rel="noopener">
<div class="sm-launch-visual" aria-hidden="true">
<span class="sm-launch-ring" style="--s:62%;--t:26s"></span>
<span class="sm-launch-ring" style="--s:82%;--t:38s;rotate:60deg"></span>
<span class="sm-launch-ring" style="--s:100%;--t:52s;rotate:150deg"></span>
<span class="sm-launch-globe"></span>
<svg class="sm-launch-sat" viewBox="0 0 600 200" fill="none">
<g stroke="rgba(190,220,240,.6)" stroke-width="2">
<rect x="10" y="70" width="240" height="60" fill="rgba(30,60,95,.8)"/>
<rect x="350" y="70" width="240" height="60" fill="rgba(30,60,95,.8)"/>
<path d="M70 70v60M130 70v60M190 70v60M410 70v60M470 70v60M530 70v60M10 100h240M350 100h240"/>
<path d="M250 100h40M310 100h40" stroke="rgba(220,230,240,.85)"/>
<rect x="290" y="60" width="20" height="80" fill="#cfd8e0"/>
<rect x="294" y="140" width="12" height="56" fill="rgba(220,230,240,.4)"/>
</g>
</svg>
</div>
<div class="sm-launch-copy">
<span class="sm-eyebrow">Figura interactiva · modelo educativo</span>
<strong>Explora Starmind AI1 y su cinturón orbital</strong>
<ul>
<li>Selecciona alas solares, módulo de cómputo, radiador y enlaces ópticos.</li>
<li>Gira un globo 3D con las seis familias de órbita de la solicitud ante la FCC.</li>
<li>Compara escenarios de 10 mil, 1 millón y 3 millones de satélites.</li>
</ul>
<span class="sm-launch-cta">Abrir la figura en otra pestaña ↗</span>
</div>
</a>
</div>
</section>
<section class="sm-orbit" aria-hidden="true">
<div class="sm-orbit-ring" style="width:70vmax;height:70vmax;--t:38s"></div>
<div class="sm-orbit-ring" style="width:88vmax;height:88vmax;--t:52s;rotate:40deg"></div>
<div class="sm-orbit-ring" style="width:106vmax;height:106vmax;--t:70s;rotate:120deg"></div>
<div class="sm-orbit-ring" style="width:124vmax;height:124vmax;--t:90s;rotate:220deg"></div>
<p class="sm-orbit-label">Seis familias de órbita · 550 a 1.002 km</p>
</section>
</div>

Tres advertencias que la figura deja explícitas. Primero, es una representación conceptual basada en características publicadas, no un plano CAD. Segundo, según la orden [DA 26-1273 de la FCC](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf) del 25 de noviembre de 2026, lo concedido con condiciones fue una autorización parcial de radio de respaldo para telemetría, seguimiento y control; otros asuntos se aplazaron. **Eso no significa que la constelación esté aprobada ni desplegada.** Tercero, el escenario de un millón de satélites corresponde al caso analizado ante la FCC, no a una flota existente. Para el cómputo, NVIDIA anunció una [plataforma Vera Rubin NVL72 para computación espacial](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex) en alianza con SpaceX.

## Los trabajos más interesantes en Starmind

Las vacantes dicen más sobre un proyecto que cualquier video de lanzamiento. Muestran qué problemas existen hoy y dónde está la dificultad. Filtré la búsqueda de SpaceX por *Starmind* en las disciplinas **Aerospace & Mechanical** y **Electrical**, y agrupé los roles por subsistema.

<div class="sm" aria-label="Vacantes de Starmind agrupadas por subsistema">
<section class="sm-jobs">
<div class="sm-inner">
<span class="sm-eyebrow" data-sm-reveal>Carreras · Bastrop, Texas</span>
<div class="sm-big-number" data-sm-reveal>
<b data-sm-count="34">34</b>
<span>roles abiertos de Starmind en mecánica, aeroespacial y electricidad al 6 de diciembre de 2026. Todos presenciales en Bastrop.</span>
</div>
<div class="sm-chips" role="group" aria-label="Filtrar roles por subsistema">
<button type="button" class="sm-chip" data-sm-filter="all" aria-pressed="true">Todos<i>34</i></button>
<button type="button" class="sm-chip" data-sm-filter="compute" aria-pressed="false">Cómputo y empaquetado<i>6</i></button>
<button type="button" class="sm-chip" data-sm-filter="thermal" aria-pressed="false">Térmica<i>3</i></button>
<button type="button" class="sm-chip" data-sm-filter="structures" aria-pressed="false">Estructuras y mecanismos<i>7</i></button>
<button type="button" class="sm-chip" data-sm-filter="avionics" aria-pressed="false">Aviónica y GNC<i>3</i></button>
<button type="button" class="sm-chip" data-sm-filter="optics" aria-pressed="false">Óptica y láser<i>3</i></button>
<button type="button" class="sm-chip" data-sm-filter="power" aria-pressed="false">Potencia y electrónica<i>6</i></button>
<button type="button" class="sm-chip" data-sm-filter="test" aria-pressed="false">Integración y pruebas<i>3</i></button>
<button type="button" class="sm-chip" data-sm-filter="manufacturing" aria-pressed="false">Manufactura<i>3</i></button>
</div>
<p class="sm-note" data-sm-job-status aria-live="polite" style="margin:0 0 1rem">34 roles visibles</p>
<div class="sm-job-grid">
<a class="sm-job" data-sm-job="compute" href="https://job-boards.greenhouse.io/spacex/jobs/8905802002" target="_blank" rel="noopener"><strong>Principal Test Engineer, Compute Payload</strong><span><i>Cómputo</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="compute" href="https://job-boards.greenhouse.io/spacex/jobs/8966138002" target="_blank" rel="noopener"><strong>Mechanical Engineer, Compute &amp; Packaging</strong><span><i>Cómputo</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="compute" href="https://job-boards.greenhouse.io/spacex/jobs/8966392002" target="_blank" rel="noopener"><strong>Sr. Mechanical Engineer, Compute &amp; Packaging</strong><span><i>Cómputo</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="compute" href="https://job-boards.greenhouse.io/spacex/jobs/8895441002" target="_blank" rel="noopener"><strong>Rack Design Engineer</strong><span><i>Cómputo</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="compute" href="https://job-boards.greenhouse.io/spacex/jobs/8851669002" target="_blank" rel="noopener"><strong>Test Engineer, Compute Payload</strong><span><i>Cómputo</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="compute" href="https://job-boards.greenhouse.io/spacex/jobs/8943546002" target="_blank" rel="noopener"><strong>Test Specialist, Compute Payload</strong><span><i>Cómputo</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="thermal" href="https://job-boards.greenhouse.io/spacex/jobs/8647020002" target="_blank" rel="noopener"><strong>Sr. Thermal Engineer - Fluids Analysis, AI Satellites</strong><span><i>Térmica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="thermal" href="https://job-boards.greenhouse.io/spacex/jobs/8647000002" target="_blank" rel="noopener"><strong>Sr. Thermal Engineer - Spacecraft Analysis, AI Satellites</strong><span><i>Térmica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="thermal" href="https://job-boards.greenhouse.io/spacex/jobs/8728358002" target="_blank" rel="noopener"><strong>Thermal Engineer, AI Satellites</strong><span><i>Térmica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8642529002" target="_blank" rel="noopener"><strong>Mechanical Engineer, AI Satellites</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8966394002" target="_blank" rel="noopener"><strong>Mechanical Engineer, Dynamics &amp; Satellite Structures</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8966753002" target="_blank" rel="noopener"><strong>Sr. Mechanical Engineer, Dynamics &amp; Satellite Structures</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8966771002" target="_blank" rel="noopener"><strong>Mechanical Engineer, Mechanisms</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8966782002" target="_blank" rel="noopener"><strong>Sr. Mechanical Engineer, Mechanisms</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8966047002" target="_blank" rel="noopener"><strong>Mechanical Engineer, Battery</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="structures" href="https://job-boards.greenhouse.io/spacex/jobs/8930094002" target="_blank" rel="noopener"><strong>New Graduate Engineer, Mechanical - '26/'27 (Starlink/Starmind)</strong><span><i>Estructuras</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="avionics" href="https://job-boards.greenhouse.io/spacex/jobs/8966759002" target="_blank" rel="noopener"><strong>Mechanical Engineer, Harnessing &amp; Avionics</strong><span><i>Aviónica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="avionics" href="https://job-boards.greenhouse.io/spacex/jobs/8966766002" target="_blank" rel="noopener"><strong>Sr. Mechanical Engineer, Harnessing &amp; Avionics</strong><span><i>Aviónica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="avionics" href="https://job-boards.greenhouse.io/spacex/jobs/8677846002" target="_blank" rel="noopener"><strong>GNC Engineer - Embedded Controls, AI Satellites</strong><span><i>GNC</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="optics" href="https://job-boards.greenhouse.io/spacex/jobs/8923484002" target="_blank" rel="noopener"><strong>Lead Manufacturing Engineer, Mesh Optical</strong><span><i>Óptica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="optics" href="https://job-boards.greenhouse.io/spacex/jobs/8932728002" target="_blank" rel="noopener"><strong>Network Connectivity Engineer, Fiber Optic Layout</strong><span><i>Óptica</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="optics" href="https://job-boards.greenhouse.io/spacex/jobs/8931042002" target="_blank" rel="noopener"><strong>Optical Test Engineer, AI Satellites</strong><span><i>Óptica</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="power" href="https://job-boards.greenhouse.io/spacex/jobs/8930403002" target="_blank" rel="noopener"><strong>Electrical Hardware Engineer, AI Satellites</strong><span><i>Potencia</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="power" href="https://job-boards.greenhouse.io/spacex/jobs/8931127002" target="_blank" rel="noopener"><strong>Sr. Electrical Hardware Engineer, AI Satellites</strong><span><i>Potencia</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="power" href="https://job-boards.greenhouse.io/spacex/jobs/8931110002" target="_blank" rel="noopener"><strong>Power Electronics Engineer, AI Satellites</strong><span><i>Potencia</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="power" href="https://job-boards.greenhouse.io/spacex/jobs/8930478002" target="_blank" rel="noopener"><strong>Sr. Power Electronics Engineer, AI Satellites</strong><span><i>Potencia</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="power" href="https://job-boards.greenhouse.io/spacex/jobs/8816454002" target="_blank" rel="noopener"><strong>Principal Electrical Engineer, AI Satellites</strong><span><i>Potencia</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="power" href="https://job-boards.greenhouse.io/spacex/jobs/8888740002" target="_blank" rel="noopener"><strong>PCB Designer</strong><span><i>Electrónica</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="test" href="https://job-boards.greenhouse.io/spacex/jobs/8727656002" target="_blank" rel="noopener"><strong>Integration &amp; Test Engineer, AI Satellites</strong><span><i>Pruebas</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="test" href="https://job-boards.greenhouse.io/spacex/jobs/8857314002" target="_blank" rel="noopener"><strong>Electrical Test Engineer, AI Satellites</strong><span><i>Pruebas</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="test" href="https://job-boards.greenhouse.io/spacex/jobs/8930991002" target="_blank" rel="noopener"><strong>Sr. Electrical Test Engineer, AI Satellites</strong><span><i>Pruebas</i><i>Eléctrica</i></span></a>
<a class="sm-job" data-sm-job="manufacturing" href="https://job-boards.greenhouse.io/spacex/jobs/8697063002" target="_blank" rel="noopener"><strong>Manufacturing Engineer, AI Satellites</strong><span><i>Manufactura</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="manufacturing" href="https://job-boards.greenhouse.io/spacex/jobs/8727903002" target="_blank" rel="noopener"><strong>Tooling Engineer, AI Satellites</strong><span><i>Manufactura</i><i>Mec. y aero</i></span></a>
<a class="sm-job" data-sm-job="manufacturing" href="https://job-boards.greenhouse.io/spacex/jobs/8943580002" target="_blank" rel="noopener"><strong>Maintenance Engineer, PCB (Starlink/Starmind)</strong><span><i>Manufactura</i><i>Mec. y aero</i></span></a>
</div>
<div class="sm-picks">
<article class="sm-pick" data-sm-reveal>
<b>01</b>
<div><h3><a href="https://job-boards.greenhouse.io/spacex/jobs/8647020002" target="_blank" rel="noopener">Sr. Thermal Engineer, Fluids Analysis</a></h3><small>El problema central</small></div>
<div><p>SpaceX lo dice sin rodeos: escalar IA en el espacio es tanto un problema térmico como de energía y cómputo. Este rol diseña el circuito que lleva cientos de kilowatts de calor desde las placas frías hasta los radiadores, con análisis de transferencia conjugada y redes térmico-fluidas 0-D/1-D.</p><p>La vacante reconoce que no se ha volado una arquitectura de refrigeración capaz a esta escala. Pide más de 5 años en fluidos, CFD o análisis térmico.</p></div>
</article>
<article class="sm-pick" data-sm-reveal>
<b>02</b>
<div><h3><a href="https://job-boards.greenhouse.io/spacex/jobs/8966138002" target="_blank" rel="noopener">Mechanical Engineer, Compute &amp; Packaging</a></h3><small>Un rack que vuela</small></div>
<div><p>Diseñar las bandejas de cómputo: chasis, soporte de placas, conectores e interfaces térmicas para electrónica de alta potencia, pensadas para producción a volumen extremo y operación en órbita.</p><p>Es de los más accesibles: pide 1 año de experiencia en diseño mecánico, y cuentan prácticas, laboratorio o equipos universitarios.</p></div>
</article>
<article class="sm-pick" data-sm-reveal>
<b>03</b>
<div><h3><a href="https://job-boards.greenhouse.io/spacex/jobs/8931110002" target="_blank" rel="noopener">Power Electronics Engineer</a></h3><small>De 1 W a muchos kW</small></div>
<div><p>Convertidores DC-DC para ambientes extremos, desde baja tensión hasta el rango de los kilovolts: entrega de potencia a los chips, baterías, actuadores, propulsión y los láseres ópticos.</p><p>Mínimo 1 año desarrollando convertidores de potencia; también cuentan prácticas.</p></div>
</article>
<article class="sm-pick" data-sm-reveal>
<b>04</b>
<div><h3><a href="https://job-boards.greenhouse.io/spacex/jobs/8677846002" target="_blank" rel="noopener">GNC Engineer, Embedded Controls</a></h3><small>Apuntar alas de 75 metros</small></div>
<div><p>Control de actitud, gestión de momento, actuadores de los paneles solares, gimbals de antena y óptica activa de alto ancho de banda. Incluye control de fluidos y potencia para los propulsores Hall.</p><p>No es solo análisis: el rol escribe C++ de vuelo y despliega y opera esas funciones en el espacio.</p></div>
</article>
<article class="sm-pick" data-sm-reveal>
<b>05</b>
<div><h3><a href="https://job-boards.greenhouse.io/spacex/jobs/8923484002" target="_blank" rel="noopener">Lead Manufacturing Engineer, Mesh Optical</a></h3><small>La red láser a escala</small></div>
<div><p>Escalar la producción de transceptores ópticos: celdas automatizadas, alineación óptica a escala de micrones, MES, rendimiento y trazabilidad. Es el puente entre los láseres y la fábrica.</p><p>Pide más de 5 años en líneas automatizadas o electrónica de alto volumen, además de liderazgo de equipos.</p></div>
</article>
<article class="sm-pick" data-sm-reveal>
<b>06</b>
<div><h3><a href="https://job-boards.greenhouse.io/spacex/jobs/8930094002" target="_blank" rel="noopener">New Graduate Engineer, Mechanical '26/'27</a></h3><small>La puerta de entrada</small></div>
<div><p>Programa para recién egresados en equipos de Starlink y Starmind, incluido diseño de satélites. Bastrop, según la propia vacante, es el sitio de SpaceX que más rápido crece.</p><p>Es el camino realista si estás terminando ingeniería y tienes proyectos de hardware que mostrar.</p></div>
</article>
</div>
<p class="sm-note">Requisitos comunes en las vacantes revisadas: trabajo 100 % presencial en el área de Austin-Bastrop y cumplimiento de ITAR, que exige ser ciudadano o residente permanente de Estados Unidos, una de las categorías protegidas, o poder obtener autorización del Departamento de Estado. Si postulas desde Latinoamérica, revisa este punto antes que cualquier otro.</p>
</div>
</section>
</div>

El patrón es claro cuando miras los 34 roles juntos. No hay vacantes de "investigador de IA" en este filtro. **El despegue de la IA en órbita es, por ahora, un problema de ingeniería física**: calor, potencia, estructuras desplegables, ópticas, pruebas y manufactura a volumen. Si vienes del software, la intersección más cercana está en GNC, firmware y automatización de análisis y pruebas.

## Qué significa para la humanidad

Esta sección es opinión. Intento separar lo que el plan permitiría de lo que todavía es incierto.

**Lo que podría salir bien.** Si el cómputo puede crecer sin competir por redes eléctricas, terrenos y agua, la expansión de la IA deja de presionar directamente a comunidades cercanas a centros de datos. Starlink ya demostró que una constelación puede llevar conectividad a lugares sin infraestructura; un modelo parecido podría repartir capacidad de inferencia sin construir un centro de datos en cada país. La industria también ganaría tecnología útil: radiadores, electrónica de potencia y ópticas pensadas para producción masiva.

**Lo que preocupa.** Una constelación de esta escala aumenta la congestión orbital y el riesgo de colisiones y escombros, y su brillo afecta a la astronomía. Concentrar lanzamiento, red, satélites y chips en un mismo grupo empresarial convierte una infraestructura crítica en dependencia de un solo actor. Además quedan preguntas abiertas sobre jurisdicción y soberanía de datos procesados fuera de cualquier territorio, sobre las emisiones de los lanzamientos y sobre la fiabilidad de chips expuestos a radiación.

**Lo que todavía no sabemos.** No hay un costo por unidad de cómputo publicado que permita comparar con un centro de datos terrestre. La autorización regulatoria es parcial. La fecha "tan pronto como a fines de 2027" depende de Starship, de Terafab y de una cadena de suministro que todavía no existe a esa escala.

<div class="sm" aria-label="Cierre">
<section class="sm-outro">
<div class="sm-inner">
<h2 class="sm-h2" data-sm-reveal>La próxima frontera de la IA se resuelve con física</h2>
<p data-sm-reveal style="--sm-delay:150ms">Energía, calor y masa. Quien domine esas tres variables decidirá cuánta inteligencia artificial puede existir y quién puede usarla.</p>
</div>
</section>
</div>

## Fuentes

- SpaceX, [Starmind: satélite de IA AI1](https://www.spacex.com/spacexsi/starmind): especificaciones, órbita heliosíncrona, refrigeración, enlaces láser, Gigasat Factory y factores limitantes.
- Terafab, [sitio oficial](https://terafab.ai/): escala de Kardashev, capacidad de la fábrica, familias de chips AI5, AI6 y D3, y comparación de costos.
- SpaceX Careers, [búsqueda "starmind" en Aerospace & Mechanical y Electrical](https://www.spacex.com/careers/jobs?keyword=starmind&disciplines=Aerospace%20%26%20Mechanical%7CElectrical), y las vacantes enlazadas en Greenhouse, consultadas el 6 de diciembre de 2026. Las vacantes cambian; el conteo puede no coincidir cuando leas esto.
- FCC, [DA 26-1273, orden sobre la constelación Starmind](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf), 25 de noviembre de 2026.
- NVIDIA, [Vera Rubin NVL72 para computación espacial con SpaceX](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex).
- Figura propia: [Starmind AI1, centro de cómputo orbital](/demos/starmind-ai1/index.html). Modelo educativo, no plano de ingeniería.

Las animaciones de este artículo se inspiran en el lenguaje visual de terafab.ai y de la página de Starmind: fondo negro, tipografía ligera, escenas fijas que avanzan con el scroll y cifras que cuentan. Respetan la preferencia de movimiento reducido del sistema y el contenido se puede leer sin JavaScript.

<script type="module" src="/scripts/starmind-despegue.js"></script>
