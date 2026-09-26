# Lupa: evidencia y calidad editorial

PoC estática, sin dependencias de JavaScript ni backend. URL pública: `/demos/lupa-articulos/index.html`.

## Ejecutar y verificar

Desde la raíz del repositorio:

```sh
python3 -m http.server 4322 --bind 127.0.0.1 --directory public
node --test tests/lupa-articulos.test.mjs
```

Abrir `http://127.0.0.1:4322/demos/lupa-articulos/index.html`.

## Qué funciona

- Análisis local de repetición y catálogo explícito de frases en español.
- Muestreo heurístico de hasta 12 candidatos y hasta 20 afirmaciones editables.
- Registro humano de fuentes, fragmentos y conclusiones; sin evidencia válida la conclusión efectiva sigue pendiente.
- Invalidación de revisión al editar texto o evidencia.
- Exportación JSON del informe y de un body para `POST https://api.typesafe.ai/v1/systemone`.
- Ejemplo preparado con procedencia identificada; no contiene inferencias reales de Jev.

No se realizan peticiones de análisis ni se persiste el contenido. La hoja de estilos descarga fuentes de Google Fonts; el texto del artículo no forma parte de esas solicitudes. El informe descargado sí incluye el texto aportado.

## Límites

No calcula verdad universal, autoría por IA ni un porcentaje de AI slop. La evidencia es aportada por quien revisa y puede ser falsa o incompleta. La aplicación no abre las URLs. Coincidencia literal no implica soporte semántico. Las reglas tienen falsos positivos y falsos negativos; el muestreo no es exhaustivo. Las conclusiones humanas y las preparadas están identificadas en el informe. No es apta como prueba de fraude o atribución de autoría.

## Siguiente experimento con Jev

El JSON exportado fija `jev-1.13.0` y pregunta por soporte, contradicción o insuficiencia de evidencia. Requiere un backend autenticado con clave en el servidor, límites de carga y presupuesto, plazos máximos y validación de respuesta. No introducir claves en el navegador. Revisar tamaño en tokens antes del envío; el límite local de caracteres no reemplaza el límite de contexto del proveedor.

Construir un corpus con etiquetas de dos revisores, separar ajuste y prueba y medir precisión/recall por etiqueta, abstención, calibración, latencia y costo. Evaluar contenido adversarial, afirmaciones compuestas, negaciones, cambios de fecha y fuentes que solo repiten la afirmación. No heredar los umbrales de un cookbook sin evaluación propia.

Fuentes: [TypeSafe citation check](https://docs.typesafe.ai/cookbooks/citation_check), [API](https://docs.typesafe.ai/api), [NIST AI 100-4](https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content).
