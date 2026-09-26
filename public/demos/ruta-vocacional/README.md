# Ruta: orientación vocacional ES / EN

Demo pública estática. Abrir index.html mediante un servidor HTTP; `?lang=en` selecciona inglés y `?career=nursing` permite compartir una carrera.

Catálogo de ocho carreras de la Pontificia Universidad Católica de Chile. Fuente: https://www.uc.cl/transparencia/ (consulta: 2026-09-26). Ingresos observados en 2020–2022, pesos chilenos ajustados a septiembre de 2023. Empleabilidad al primer año: titulados 2019–2021 con información de ingresos, proporción con ingresos iguales o superiores al salario mínimo. Ingresos al cuarto año: cohortes 2016–2018; banda que contiene el promedio mensual bruto, no distribución de salarios individuales. La metodología de ingresos considera titulados de hasta 30 años e ingresos superiores al mínimo. Computación carece de dato salarial y se conserva como null.

Los datos no representan todo Chile ni el mercado de 2026. No hay estimación de probabilidad personal, conversión a USD, test psicométrico ni API Jev. El texto se relaciona con carreras por coincidencias de palabras y el usuario confirma la selección. No se envía ni persiste el texto. La interfaz expone fuente, períodos, definición y ausencia de datos; exporta un JSON trazable. Las sugerencias de exploración son editoriales.

Verificación: `node --test tests/ruta-vocacional.test.mjs` desde la raíz del repositorio.
