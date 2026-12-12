# Max Huaman Tocto · Analista de Datos

Mi portafolio reúne cuatro proyectos de análisis de ventas y clientes. En cada caso explico la pregunta inicial, cómo trabajé los datos, qué encontré y qué revisaría antes de tomar una decisión.

[Notion](https://flower-jasmine-a3b.notion.site/Max-Huaman-Tocto-Data-Analyst-3bf711ab61248075a6bec2a8087d1862) · [LinkedIn](https://www.linkedin.com/in/max-huaman-data/) · [GitHub](https://github.com/Maxi-ING)

<p align="center"><img src="assets/devices/nexamart.webp" width="680" alt="Vista de los indicadores de NexaMart en una laptop y un celular"></p>

## Proyectos

| Caso | Pregunta y hallazgo | Herramientas |
| --- | --- | --- |
| [NexaMart](https://github.com/Maxi-ING/Project-Nexamart) | ¿Por qué venden distinto dos tiendas? Sports & Fitness explica el 65,46 % de la diferencia de ventas netas entre Singapur y Sídney. | MySQL, Power BI y DAX |
| [Dashboard comercial](https://github.com/Maxi-ING/Dashboard-comercial) | ¿Cómo pagan los clientes? Las tarjetas de crédito concentran el 63,51 % del importe vendido en 240 pedidos. | Power BI, DAX y MySQL |
| [Calidad de datos](https://github.com/Maxi-ING/Proyect-ETL-VENTAS) | ¿Qué ventas se pueden reportar? De 12.575 transacciones, 11.971 pasaron las validaciones y 604 quedaron para revisión. | Excel, Power Query y M |
| [Segmentación de clientes](https://github.com/Maxi-ING/ClasificacionClientes) | ¿Quiénes concentran las compras? El 34 % de los clientes generó el 82,1 % de las ventas brutas. | Python, pandas y scikit-learn |

NexaMart y el flujo de limpieza usan datos sintéticos. La segmentación usa el conjunto histórico Online Retail II. Los gráficos son adaptaciones para la web basadas en los datos de cada proyecto. Los repositorios enlazados contienen los informes y los cálculos originales.

## Cómo recorrer la página

Abre [index.html](index.html) en tu navegador después de descargar el repositorio. El sitio funciona sin servidor, sin claves y sin instalar dependencias. Puedes cambiar entre español e inglés, descargar el CV en el idioma elegido y seleccionar un proyecto con los controles, las flechas del teclado o un gesto horizontal en el celular. Al abrir una ficha, encontrarás un enlace a su repositorio.

El botón de sol o luna alterna entre el tema oscuro y el claro. El navegador recuerda el tema y el idioma elegidos.

## Edición

- El contenido en español está en `index.html`. Los atributos `data-en` y `data-label` contienen la versión en inglés.
- Los estilos se editan en `scss/main.scss`. Para regenerar `css/main.css` con Node.js y npm, ejecuta `npm ci` y luego `npm run build`. Durante la edición puedes usar `npm run watch`.
- La navegación, el idioma, las fichas y el carrusel están en `js/main.js`. Ejecuta `npm run check` para revisar la sintaxis.
- Las imágenes de los dispositivos y los paneles están en `assets/devices` y `assets/projects`. Los dos PDF de `assets` son versiones de una página para compartir en la web.

Para servir la versión estática basta con mantener juntos `index.html`, `assets/`, `css/` y `js/`. Todas las rutas internas son relativas.

## Créditos

Diseño y código propios inspirados en el [portafolio de Arian Cerna](https://github.com/ariancerna/portfolio). Los dispositivos se modelaron y renderizaron en Blender. La tipografía [Geist](assets/fonts/OFL.txt) y los iconos de [Lucide](assets/Lucide.txt) y [Simple Icons](assets/SimpleIcons.md) se sirven localmente. Las marcas corresponden a sus respectivos titulares.
