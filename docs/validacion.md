# Validación de Portafolio · 13 de diciembre de 2026

## Alcance y decisión

Se conservaron la identidad visual, los CV públicos, la fuente local, los temas y el carrusel. Las antiguas ventanas de proyecto ahora tienen páginas propias para compartirlas, recargarlas y enlazarlas desde una postulación. La compilación crea 12 rutas en dos idiomas y un documento de error. El contenido se puede leer sin depender de una consulta a un servidor.

El diseño separa la lectura rápida del análisis detallado. El modo reclutador resume el perfil y muestra enlaces a las evidencias. La portada reúne cuatro casos, 14 fichas de conocimiento filtrables en diez áreas y cuatro credenciales. Academy y Analytics quedan para otra etapa. Los identificadores de temas y proyectos permiten relacionarlas sin mostrar opciones vacías.

## Fuentes y criterio editorial

Se contrastaron el [perfil público de Notion](https://flower-jasmine-a3b.notion.site/Max-Huaman-Tocto-Data-Analyst-3bf711ab61248075a6bec2a8087d1862), los [CV públicos](../assets/Max-Huaman-CV.pdf), la información curricular disponible y los cuatro repositorios. Solo se conservaron datos de contacto ya publicados en el portafolio.

| Caso | Comprobación |
| --- | --- |
| [NexaMart](https://github.com/Maxi-ING/Project-Nexamart/blob/main/data/resultados/mezcla_categorias.csv) | Con 37 compras por tienda en Sports & Fitness, la diferencia neta es 8.993,50 − 3.304,51 = 5.688,99. Al dividir por la [brecha total](https://github.com/Maxi-ING/Project-Nexamart/blob/main/data/resultados/comparacion_tiendas.csv) de 8.690,55 se obtiene 65,46 %. |
| [Dashboard comercial](https://github.com/Maxi-ING/Dashboard-comercial) | Se contrastaron el esquema de MySQL, los 240 pedidos, las 518 unidades y el peso de la tarjeta en el importe. El corte de agosto es parcial y la moneda no está especificada. |
| [Calidad de ventas](https://github.com/Maxi-ING/Proyect-ETL-VENTAS/tree/main/datos) | Se comparó TXN_7482416 en los archivos original y validado. El precio se obtiene de 200 ÷ 10. El artículo es una inferencia registrada. Los 609 precios recuperados y los 1.213 artículos inferidos pueden coincidir en filas. |
| [Segmentación](https://github.com/Maxi-ING/ClasificacionClientes/tree/main/reports) | Los dos segmentos suman 4.335 compradores. El 82,1 % corresponde a ventas brutas. Los 90 días de recompra son posteriores a la segmentación. Los resultados no prueban que una promoción haya causado la diferencia. |

Se abrieron los tres documentos de Udemy y la insignia de Cisco enlazados desde Notion y se revisó el titular. Se usó el título de Excel que muestra la credencial, que incluye Copilot. Los temarios actuales orientan la descripción de la formación, sin certificar experiencia laboral. Referencias de [Excel](https://www.udemy.com/course/microsoft-excel-analisis-de-datos-con-tablas-dinamicas/), [SQL](https://www.udemy.com/course/aprende-sql-desde-cero-curso-con-mas-de-100-ejercicios/), [Excel y Power BI](https://www.udemy.com/course/analisis-de-datos-con-microsoft-excel-y-power-bi/) y [Cisco](https://www.credly.com/badges/1475d7a8-2d72-4bed-ab79-5bed317604d4/public_url).

Para priorizar competencias se revisaron ejemplos de [análisis comercial en Lima](https://pe.linkedin.com/jobs/view/practicante-de-analista-comercial-%E2%80%93-data-bi-e-ia-at-bodegas-don-luis-s-a-c-4495876660), [bases de datos en Lima](https://pe.linkedin.com/jobs/view/practicante-profesional-de-base-de-datos-sql-at-caja-metropolitana-de-lima-4496554977) y [O*NET para BI en EE. UU.](https://www.onetonline.org/link/demand/15-2051.01). La muestra orienta el énfasis en consultas, limpieza, informes y comunicación de hallazgos. No permite estimar porcentajes de demanda en Perú.

## Hallazgos y correcciones

| Prioridad | Hallazgo | Cambio y comprobación |
| --- | --- | --- |
| Alta | Los casos dependían de un diálogo y el despliegue anterior copiaba archivos sin generar las nuevas rutas. | HTML por ruta y compilación a `dist`. Pruebas de acceso directo y recarga en ambos idiomas. |
| Alta | La lista original de cursos carecía de evidencia enlazada. | Se contrastaron las cuatro credenciales y se usaron enlaces HTTPS directos al emisor. |
| Media | El encabezado se dividía a 1121 px. | Ajuste de espacios y controles. Se repitió la prueba con el modo reclutador y las demás vistas. |
| Media | El contraste de dos etiquetas claras era 4,49 a 1 y el selector de idioma omitía la abreviatura visible en su nombre accesible. | Color más oscuro y etiquetas ES y EN. Se repitió axe con los paneles expandidos. |
| Media | La primera imagen de 176.006 bytes alargaba la carga móvil. | Se añadió una variante de 38.884 bytes y selección automática por resolución. Se repitió Lighthouse. |
| Baja | Algunos navegadores mostraban un carácter vacío en lugar de la flecha. | Se usaron los iconos SVG locales del sitio. |

## Pruebas ejecutadas

- Instalación limpia con npm, Node.js 24.24.0, compilación Sass y `npm test`. Se comprobaron 814 referencias locales, incluidas repeticiones, archivos, anclas y símbolos. El script comprueba además variantes de imagen, idioma, títulos principales, sitemap, enlaces alternativos, CV y estructura de las fichas.
- Chromium 158 mediante Playwright. Se recorrieron las 12 páginas en anchos de 320, 390, 768, 810, 1024, 1121, 1366 y 1920 px. Las 96 combinaciones pasaron los controles de ancho y altura del encabezado tras la corrección. Se revisaron capturas de portada, reclutador, explorador y ficha.
- Se probaron menú móvil, cierre con Escape, salto al contenido con Tab, carrusel con controles y flechas, búsqueda sin tildes, filtros combinados, restablecimiento sin resultados, apertura directa de temas, diccionario, navegación a cursos, tema e idioma persistentes, descargas de los dos PDF, imágenes y copia del correo. Sin excepciones de JavaScript en el recorrido automatizado.
- axe-core 4.14.1 sobre las 12 rutas en ambos temas. No detectó infracciones de las reglas automáticas A y AA seleccionadas. Quedan pendientes las pruebas con lectores de pantalla reales, Safari y Firefox. La vista 404 se abrió directamente y se comprobó el enlace de recuperación. La respuesta HTTP de una ruta inexistente depende del alojamiento.
- `npm audit` informó cero vulnerabilidades conocidas en el árbol instalado. Se revisaron los archivos versionados y las coincidencias de formatos habituales de secretos. El sitio usa recursos propios, enlaces externos HTTPS y almacenamiento local de preferencias. La auditoría no garantiza ausencia absoluta de errores o vulnerabilidades.

## Rendimiento de la portada

Lighthouse 13.8.0 en servidor local y Chromium sin interfaz. Se ejecutó una medición por perfil antes y después de optimizar. Los valores fluctúan entre ejecuciones y no representan tráfico real.

| Perfil | Rendimiento inicial → final | Accesibilidad | Prácticas recomendadas | SEO | LCP inicial → final | CLS final | TBT final |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Móvil | 91 → 99 | 100 | 100 | 100 | 3,5 → 2,0 s | 0 | 0 ms |
| Escritorio | 100 → 100 | 100 | 100 | 100 | 0,7 → 0,5 s | 0 | 0 ms |

LCP indica cuándo aparece el contenido principal. CLS mide desplazamientos inesperados. TBT mide tiempo de bloqueo durante la carga. INP mide la respuesta a interacciones y queda sin dato de campo. Se mantienen oportunidades para revisar caché y recursos que bloquean el renderizado una vez publicado.

## Compatibilidad y límites

La salida ocupa cerca de 1,69 MB en 37 archivos, con 9.392 bytes de JavaScript y 18.013 de CSS sin compresión de transporte. La aplicación no requiere funciones ni base de datos. Se ensayó la generación de metadatos con un dominio de prueba. No se guarda el dominio de prueba en el código publicado.

La cuenta consultada indica Hobby. El portafolio tiene finalidad personal. Se revisaron [condiciones de Hobby](https://vercel.com/docs/plans/hobby), [límites](https://vercel.com/docs/limits), [compilación](https://vercel.com/docs/builds/configure-a-build), [versiones de Node](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) y [variables del sistema](https://vercel.com/docs/environment-variables/system-environment-variables). El límite publicado de Hobby es de 100 despliegues diarios. Conviene revisar transferencia, frecuencia de despliegue y permisos antes de publicar conjuntos de datos o imágenes de gran tamaño. No se modificaron planes ni se solicitaron servicios de pago.

### Verificación de producción

La primera solicitud de creación devolvió HTTP 403. La importación de la rama `main` desde la interfaz de Vercel sí se completó después de la verificación de identidad. El proyecto se publicó con el nombre `paginaweb-max` en el plan Hobby.

- Se abrió la [portada pública](https://paginaweb-max.vercel.app/), se avanzó y retrocedió en el carrusel y se comprobó el contenido de las doce rutas que aparecen en el [sitemap](https://paginaweb-max.vercel.app/sitemap.xml).
- Se recargó [Calidad de datos](https://paginaweb-max.vercel.app/proyectos/etl/) y se encontró el ejemplo TXN_7482416. Se verificó el inicio de descarga de los CV desde las vistas de reclutador [en español](https://paginaweb-max.vercel.app/reclutador/) y [en inglés](https://paginaweb-max.vercel.app/en/recruiter/).
- Una ruta inexistente mostró la vista 404 personalizada. Quedan sin medir el código de respuesta HTTP, las cabeceras efectivamente servidas, el consumo, la indexación y los indicadores de experiencia de usuarios reales.

## Evaluación editorial y técnica

Esta valoración aplica la rúbrica de la primera etapa. Es una evaluación propia, separada de las mediciones automáticas.

| Área | Peso | Nota | Fundamento |
| --- | ---: | ---: | --- |
| Precisión del contenido | 20 % | 94 | Cuatro casos contrastados, fuentes y límites. Los gráficos conservan rótulos en español. |
| Valor para reclutadores | 15 % | 94 | Perfil breve, CV y evidencia accesible. Falta cronometrar la lectura con reclutadores. |
| Diseño y experiencia | 15 % | 91 | Identidad conservada, filtros y fichas legibles. Queda por observar uso real de la portada larga. |
| Funcionamiento | 15 % | 93 | Flujos principales y referencias locales comprobados. Verificación pública posterior en las doce rutas. |
| Arquitectura | 10 % | 88 | Datos y presentación separados. El generador todavía concentra varias vistas. |
| Rendimiento | 10 % | 95 | LCP móvil de 2,0 s en laboratorio. Sin INP de campo. |
| Responsividad y accesibilidad | 5 % | 93 | 96 combinaciones y revisión automática en dos temas. Cobertura limitada a Chromium. |
| Seguridad y privacidad | 5 % | 91 | Sin secretos detectados, contenido estático y sin rastreadores añadidos. Cabeceras por verificar en destino. |
| SEO y visibilidad | 5 % | 87 | Metadatos y sitemap por idioma. Falta comprobar el rastreo e imágenes compartidas en el dominio definitivo. |
| **Total ponderado** | **100 %** | **92,35** | **Evaluación de la versión local** |

## Historial de entrega

El [primer PR](https://github.com/Maxi-ING/PaginaWeb-Max/pull/1) incorpora las fuentes y los casos. El [segundo PR](https://github.com/Maxi-ING/PaginaWeb-Max/pull/2) incorpora la generación de páginas y la interfaz. La rama `feature/calidad` reúne optimizaciones, pruebas y documentación. El [PR de calidad](https://github.com/Maxi-ING/PaginaWeb-Max/pull/3) se integró en `dev` antes del [PR de publicación](https://github.com/Maxi-ING/PaginaWeb-Max/pull/4) a `main`. La publicación inicial corresponde al commit [b690513](https://github.com/Maxi-ING/PaginaWeb-Max/commit/b6905139bcc883b21f3b4c863fedfd628676fbb6). El [historial de pull requests](https://github.com/Maxi-ING/PaginaWeb-Max/pulls?q=is%3Apr) identifica las revisiones, los commits y la integración final.
