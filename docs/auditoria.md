# Portafolio y Academy · Auditoría del 14 de diciembre de 2026

**Resultado de la revisión interna: 83 → 92 puntos sobre 100.** La mejora más visible en el teléfono es que la biblioteca deja espacio para leer los resultados. La portada muestra la carrera y las herramientas con evidencia práctica. Los cambios mantienen las 156 rutas y el diseño estático bilingüe.

[Revisión en GitHub](https://github.com/Maxi-ING/PaginaWeb-Max/pull/15) · [Vista previa protegida](https://paginaweb-max-git-fix-auditoria-integral-htmaximo3904-3551.vercel.app/) · [Versión pública](https://paginaweb-max.vercel.app/)

## Diagnóstico y prioridades

El sitio ya tenía cuatro casos con resultados, un CV por idioma, fuentes locales y páginas educativas independientes. La auditoría se centró en las dificultades de la primera visita, la consulta de técnicas y el coste de la carga inicial. Se mantuvieron la paleta mate, las tarjetas claras, los niveles profesionales y los textos completos de las fichas. Analytics queda fuera del alcance.

| Prioridad | Situación inicial | Corrección y evidencia |
| --- | --- | --- |
| Crítica | Sin fallos críticos observados en los controles ejecutados | Compilación limpia y rutas verificadas. La protección del despliegue sigue activa. |
| Alta | Buscar «KPI» daba cero resultados. El visitante podía concluir que la biblioteca no cubría indicadores. | La biblioteca indexa nombres en ambos idiomas. «KPI» devuelve los cuatro artículos de negocio y hay acceso a las 13 fórmulas. Reproducido en Vercel. |
| Alta | La franja inicial daba el mismo peso a PostgreSQL y Tableau que a las herramientas aplicadas en los cuatro proyectos. La carrera quedaba lejos del primer vistazo. | La portada identifica la carrera en la UTP y destaca SQL, Power BI, Python y Excel. Las 14 fichas conservan formación, práctica, temas complementarios y objetivos futuros. |
| Media | Se descargaban las cuatro imágenes antes de usarlas. El movimiento al pasar el ratón dificultaba leer los gráficos. | Carga bajo demanda, dimensiones reservadas y gráficos estables. Se probaron los cuatro pasos del carrusel y el cambio con flechas. |
| Media | Filtros largos en móvil, textos de búsqueda recortados y enlaces poco precisos entre contenidos. | Filtros plegables con contador, búsqueda breve, regreso al listado filtrado desde el artículo y técnica enlazada en cada caso. La recuperación depende de que el navegador envíe la referencia de la biblioteca local. |
| Media | En categorías se saltaba de H1 a H3. Las fuentes de los casos aparecían como área complementaria anidada. | Se ajustaron los encabezados y se agrupó la documentación dentro del caso. Segunda ejecución de axe sin hallazgos automáticos en la muestra. |
| Media | La portada reutilizaba un gráfico sin presentar al autor y Academy usaba un SVG para compartir. | Nueve vistas previas JPEG de 1200 × 630, con identidad propia, texto alternativo y versiones traducidas donde cambia el título. |
| Baja | Enlaces de contacto repetidos y flechas sueltas en el resumen. | Contacto centralizado en el pie, acceso desde la portada y alineación de los resultados. |

## Comparativa visual

Capturas reales de las compilaciones locales en Chromium. En escritorio se mantuvo la misma escala de visualización.

| Portada anterior · 1366 px | Portada revisada · 1366 px |
| --- | --- |
| ![Inicio anterior](auditoria/inicio-antes.jpg) | ![Inicio con carrera y especialidad](auditoria/inicio-despues.jpg) |

| Biblioteca anterior · 390 px | Biblioteca revisada · 390 px | Perfil anterior · 390 px | Perfil revisado · 390 px |
| --- | --- | --- | --- |
| ![Filtros anteriores](auditoria/biblioteca-antes.jpg) | ![Filtros compactos y acceso a KPIs](auditoria/biblioteca-despues.jpg) | ![Resumen anterior](auditoria/perfil-antes.jpg) | ![Resumen con el contexto del hallazgo](auditoria/perfil-despues.jpg) |

## Evidencia profesional y educativa

La vista de reclutamiento en español contiene 166 palabras en el cuerpo principal a 375 px. Se priorizaron disponibilidad, formación, descarga, hallazgos y credenciales. La meta de un minuto requiere una prueba cronometrada con reclutadores. Los resultados describen los datos analizados. Las recomendaciones siguen siendo propuestas pendientes de evaluación.

| Caso | Contraste realizado | Lectura que se enlaza |
| --- | --- | --- |
| [NexaMart](https://github.com/Maxi-ING/Project-Nexamart/tree/main/data/resultados) | Las dos tiendas registran 37 pedidos deportivos. La brecha neta de esa categoría representa 5688,99 / 8690,55 = 65,46 %. | Ventas, ticket y margen |
| [Ventas](https://github.com/Maxi-ING/Dashboard-comercial/blob/main/dbventas2024.sql) | Recuento del volcado original sin ejecutar sus instrucciones. 240 pedidos, 518 unidades, 80 567,85 de ingresos y 63,51 % con tarjeta. | Medidas DAX |
| [Calidad](https://github.com/Maxi-ING/Proyect-ETL-VENTAS/blob/main/analisis/Analisis_Ventas.xlsx) | La hoja Resumen contiene 12 575 transacciones, 11 971 válidas y 604 en revisión. 609 precios reconstruidos y 1213 artículos inferidos pueden coincidir en una misma fila. | Power Query y M |
| [Clientes](https://github.com/Maxi-ING/ClasificacionClientes) | El informe original atribuye 82,1 % de las ventas brutas a 1474 de 4335 clientes. Las tasas de recompra son 77,7 % y 35,0 %. | Segmentación RFM |

Se cotejaron dimensiones y similitud de los tres gráficos WebP con los PNG de sus repositorios. Se revisaron los valores del cuarto en el libro de Excel. Las etiquetas de los gráficos originales se mantienen en español. Los enlaces de los tres cursos de Udemy y la insignia de Cisco respondieron y se cotejaron los títulos y el titular. Los temarios resumidos son orientativos. Ninguna de estas constancias se presenta como certificación profesional.

La compilación valida las 55 lecturas por idioma, 12 áreas, cinco itinerarios, referencias y cadenas de prerrequisitos sin ciclos. Se revisaron los 13 ejemplos de indicadores y se precisaron el conteo de pedidos, la puntualidad y el manejo de bases ausentes. También se ajustaron las explicaciones de mediana, valor p, almacén de datos, M y DAX. El glosario da acceso rápido a los términos técnicos y el mapa explica cómo continuar desde la base común.

Se ejecutaron los cinco ejemplos Python, tres consultas en SQLite y cuatro ejemplos SQL en PostgreSQL embebido con PGlite, incluida la función temporal. La clasificación conserva los dos empates de A y el primer puesto de B. La división entre cero produce un valor nulo. Excel, DAX, M y Tableau se revisaron por lectura, sin ejecución nativa. Faltan MySQL y SQL Server. La validación estructural bilingüe no sustituye una segunda revisión editorial de cada traducción por un especialista.

## Pruebas de regresión y accesibilidad

- Node 24.24.0, instalación con `npm ci`, compilación de producción y `npm test`. La base comprobaba 9858 referencias locales. La revisión comprueba 10 008, incluidas repeticiones, anclas y recursos. Se añadieron pruebas para metadatos, imágenes sociales, idiomas, encabezados, aislamiento de scripts e indicadores.
- Acceso directo y recarga de las 156 rutas en Chromium local. Se comprobó su ancho a 320 y 1440 px. Sin desbordamiento de página ni errores de consola en ese recorrido. Se verificó la recuperación de una ruta desconocida y el 404 existente en producción.
- Se probaron 16 vistas representativas en español e inglés con 13 anchos por motor. Los anchos fueron 320, 375, 390, 768, 801, 930, 931, 1024, 1121, 1200, 1366, 1440 y 1920 px. En total, **624 combinaciones** en Chromium 158, Firefox 153 y WebKit 26.5, sin desbordamiento de página ni controles del encabezado partidos según las comprobaciones. Se inspeccionaron capturas seleccionadas. El desplazamiento interno de código y tablas anchas se conserva.
- En los tres motores se recorrieron el menú móvil y Escape, preferencias de idioma y tema, carrusel, filtros, búsqueda sin tildes, estados vacíos, anclas de conocimientos, ambas descargas PDF, copia de correo y código, ficha y diccionario, biblioteca, paginación, índice, retorno a filtros, glosario, indicadores, mapa y recuperación del 404. Con JavaScript desactivado se comprobaron cuatro vistas a 320 px, incluidas las 55 lecturas en la biblioteca y las cuatro capturas en la galería.
- axe-core 4.11.1 en 20 vistas con temas claro y oscuro, detalles abiertos y reglas A/AA disponibles hasta WCAG 2.2 más buenas prácticas. Ocho combinaciones mostraron avisos de buenas prácticas en la base y ninguna en la segunda ronda. El ensayo incluyó teclado, enlace de salto, movimiento reducido y nombres accesibles. Quedan pendientes lectores de pantalla, dispositivos físicos, Edge y Safari reales. WebKit no equivale a certificar Safari. No se declara conformidad total con [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## Rendimiento local

Medianas de cinco visitas por combinación, con contextos nuevos, sin limitación artificial de red o CPU. Se usaron PerformanceObserver y Resource Timing. Los bytes suman los cuerpos descomprimidos del documento y recursos iniciales antes de interactuar. La tabla muestra la segunda serie, ejecutada de forma secuencial.

| Página y ancho | Bytes antes → después | LCP en ms | CLS | Clic de tema en ms |
| --- | ---: | ---: | ---: | ---: |
| Portafolio 390 | 382 544 → 145 631 | 52 → 56 | 0 → 0 | 16 → 24 |
| Portafolio 1366 | 382 544 → 145 631 | 80 → 68 | 0 → 0 | 32 → 32 |
| Academy 390 | 102 641 → 99 514 | 36 → 36 | 0 → 0 | 16 → 16 |
| Academy 1366 | 102 641 → 99 514 | 40 → 44 | 0,021 → 0 | 24 → 24 |

La reducción de la portada es de **61,93 %**. En la primera serie el LCP móvil varió de 52 a 80 ms y el de escritorio de 76 a 72 ms. En Academy fue de 36 a 36 y de 44 a 44 ms. El volumen descargado se repitió en ambas series. La dispersión de tiempos impide afirmar una aceleración general. No se descargó el índice educativo al entrar al portafolio.

El clic de tema es una muestra de Event Timing. No se obtuvo INP de campo ni percentiles de usuarios. Los objetivos de [Core Web Vitals](https://web.dev/articles/vitals) son LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1. Speed Insights figuraba desactivado.

## Seguridad, privacidad y publicación

Se revisó el árbol actual, incluidos scripts, configuración y los dos CV, sin encontrar formatos habituales de credenciales ni identificadores personales innecesarios en los textos públicos revisados. Los CV mantienen el correo profesional y los perfiles públicos. No se auditó todo el historial Git. El repositorio no tenía flujos de GitHub Actions. `npm audit` indicó cero vulnerabilidades conocidas antes y después. La revisión se limitó al código propio y al uso ordinario del sitio.

Se retiró la excepción de estilos en línea de la política de contenidos y se limitaron fuentes, imágenes, conexiones y marcos. La cabecera se probó en el servidor local. Se mantuvieron las políticas de referencia, permisos y tipo de contenido. Los filtros comparan texto y las preferencias se guardan localmente. Las consultas quedan en la URL y pueden figurar en el historial. Los módulos editoriales requieren contenido de confianza. Referencia de [OWASP sobre CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html).

De los 71 destinos HTTPS externos de las páginas, 65 respondieron con 200. LinkedIn devolvió 999 y cinco recursos devolvieron 403, entre ellos el caso de Wharton, Pareto y causa raíz de ASQ, OTexts y Data Science PM. Siguen pendientes de confirmación manual. Una respuesta 200 de Notion solo confirma que se sirvió su aplicación. Se conservaron las referencias sin inferir que estén caídas.

En producción se comprobó la respuesta de ambas portadas de idioma, Academy, reclutador, NexaMart, el artículo de ventanas, sitemap, robots y una ruta inexistente. El generador mantiene URL canónica, alternancias ES/EN, favicon, descripción, Open Graph y 404 bilingüe sin indexar. Se inspeccionaron las imágenes sociales locales. La caché de LinkedIn, los resultados de buscadores y las cabeceras finales en producción requieren verificación después de publicar.

El panel de Vercel confirmó Hobby, protección estándar y una [vista previa lista en 5 segundos](https://vercel.com/htmaximo3904-3551/paginaweb-max/8VNwWg6B1FqutMbNsKThu6TAczFG). Se abrió la portada de esa versión y se comprobó «KPI» en Academy. Se mantuvo la instalación con npm, `npm run build` y salida estática a `dist`, con 186 archivos y aproximadamente 4,85 MB usando el dominio público. El repositorio fija Node 24.x sobre el valor predeterminado 26.x del panel. El uso observado del proyecto se mantuvo por debajo del volumen de transferencia incluido, sin invocaciones de funciones. Los límites son compartidos con el equipo. Se conserva el uso personal, sin cambio de plan ni dominio. Referencias de [Hobby](https://vercel.com/docs/plans/hobby), [límites](https://vercel.com/docs/limits) y [Node](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Rúbrica aplicada

Puntos concedidos dentro del peso de cada criterio. Son juicios de la revisión interna respaldados por las pruebas descritas. Las puntuaciones anteriores de cada sección usaban otras rúbricas.

| Criterio | Peso | Antes | Después | Motivo y límite |
| --- | ---: | ---: | ---: | --- |
| Diseño | 15 | 13 | 14 | Menos enlaces duplicados, gráfico estable y mejor jerarquía del resumen. Falta contraste con usuarios. |
| Reclutamiento | 15 | 13 | 14 | Carrera visible, evidencia diferenciada y resultados con contexto. Lectura sin cronometrar. |
| Navegación | 10 | 8 | 9 | Se recuperan filtros, se encuentran los KPI y se reduce el recorrido móvil. El retorno depende de la referencia disponible. |
| Contenido | 15 | 13 | 14 | Cuatro casos cotejados, ejemplos ejecutados y fórmulas precisadas. Falta ejecución en herramientas propietarias. |
| Responsividad y accesibilidad | 10 | 8 | 9 | Se corrigieron avisos y se probaron tres motores. Faltan tecnologías de asistencia reales. |
| Seguridad y privacidad | 10 | 8 | 9 | Política más estricta y dependencias revisadas. Sin auditoría completa del historial ni de permisos administrativos. |
| Rendimiento | 10 | 8 | 9 | Menos recursos iniciales con tiempos variables y sin INP de campo. |
| Funcionamiento | 5 | 4 | 5 | Todas las rutas y flujos seleccionados pasaron tras las correcciones. |
| Arquitectura | 5 | 4 | 4,5 | Separación por vista y más pruebas. El generador todavía concentra varias plantillas. |
| SEO y Vercel | 5 | 4 | 4,5 | Vista previa real y metadatos comprobados. Falta verificar la presentación externa después de publicar. |
| **Total** | **100** | **83** | **92** | **Evaluación cualitativa ponderada** |

## Integración y seguimiento

La base de `dev` era [cb43419](https://github.com/Maxi-ING/PaginaWeb-Max/commit/cb43419ae781227c95f6fcee41bceb949d957d4a). La rama `main` tenía el mismo contenido en [5c837ff](https://github.com/Maxi-ING/PaginaWeb-Max/commit/5c837ffed294330faacbc964d0e640dd7421b12f). La rama `fix/auditoria-integral` reúne la [implementación d52034a](https://github.com/Maxi-ING/PaginaWeb-Max/commit/d52034a8a910e5a30b6a2d0b3f85abacd3c13f6b) y la documentación. El [PR de integración](https://github.com/Maxi-ING/PaginaWeb-Max/pull/15/commits) registra sus commits. El [PR de publicación](https://github.com/Maxi-ING/PaginaWeb-Max/pulls?q=is%3Apr+base%3Amain+head%3Adev) requiere autorización antes de fusionarse.

Tras publicar, verificar las rutas públicas, cabeceras, PDF y vista de LinkedIn. Antes de ampliar el sitio, priorizar una lectura cronometrada con un reclutador y una sesión de navegación por teclado y lector de pantalla.
