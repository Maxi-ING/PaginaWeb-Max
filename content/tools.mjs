// Cada herramienta aparece una sola vez, según su función principal.
// El cuarto campo contiene el objetivo en español e inglés.
export const toolGroups = [
  {
    id: 'charts',
    title: ['Visualización', 'Visualization'],
    icon: 'M3 3v18h18M8 16V9m5 7V5m5 11v-4',
    tools: [
      ['Power BI', 'powerbi', 'e7a417',
        ['Construir paneles interactivos para seguir indicadores y detectar qué explica sus cambios.',
         'Build interactive dashboards to track metrics and see what drives changes.']],
      ['Tableau', 'tableau', 'e96e3f',
        ['Explorar relaciones entre variables con vistas que se pueden combinar en un panel.',
         'Explore relationships between variables with views that fit together in a dashboard.']],
      ['Looker Studio', 'looker', '5079e4',
        ['Conectar fuentes como Google Sheets y publicar informes que se actualizan con sus datos.',
         'Connect sources such as Google Sheets and publish reports that reflect refreshed data.']],
      ['Matplotlib', 'plot', '609ad3',
        ['Controlar los ejes, escalas y anotaciones de un gráfico en Python.',
         'Control axes, scales and annotations in Python charts.']],
      ['Seaborn', 'waves', '498aa7',
        ['Comparar distribuciones y relaciones entre grupos con gráficos estadísticos.',
         'Compare distributions and relationships across groups with statistical charts.']],
      ['Plotly', 'plotly', '795fcb',
        ['Crear gráficos interactivos para ampliar una zona y consultar valores concretos.',
         'Build interactive charts to zoom in and inspect specific values.']],
    ],
  },
  {
    id: 'query',
    title: ['Consulta de datos', 'Data querying'],
    icon: 'M3 6c0-5 18-5 18 0s-18 5-18 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
    tools: [
      ['SQL', 'database', '9162d3',
        ['Consultar y combinar tablas para responder preguntas como cuánto vendió cada tienda.',
         'Query and join tables to answer questions such as how much each store sold.']],
      ['MySQL', 'mysql', '1984a5',
        ['Organizar datos en tablas relacionadas y consultar operaciones, como pedidos y pagos.',
         'Organize data in related tables and query transactions such as orders and payments.']],
      ['PostgreSQL', 'postgresql', '4179ac',
        ['Mantener datos relacionados y aplicar reglas de integridad antes de analizarlos.',
         'Store related data and enforce integrity rules before analysis.']],
      ['SQL Server', 'microsoftsqlserver', 'd54f54',
        ['Gestionar bases de datos y preparar consultas de negocio con T-SQL.',
         'Manage databases and prepare business queries with T-SQL.']],
      ['BigQuery', 'googlebigquery', '3881dc',
        ['Consultar grandes volúmenes de datos en Google Cloud mediante SQL.',
         'Query large datasets in Google Cloud using SQL.']],
    ],
  },
  {
    id: 'clean',
    title: ['Preparación y limpieza', 'Data preparation'],
    icon: 'm14 10 7-7m-11 9 2-2a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-2 2M10 12c-4 0-4 5-8 5 3 5 10 5 12-1zM5 3v6m-3-3h6',
    tools: [
      ['Power Query', 'query', '119478',
        ['Unificar archivos, corregir formatos y repetir la limpieza en cada actualización.',
         'Combine files, fix formats and repeat cleaning steps on every refresh.']],
      ['M', 'm', '008c92',
        ['Escribir transformaciones personalizadas y reutilizables en Power Query.',
         'Write reusable custom transformations in Power Query.']],
      ['pandas', 'pandas', '7960cf',
        ['Limpiar, combinar y resumir tablas con Python.',
         'Clean, join and summarize tables in Python.']],
      ['Google Forms', 'googleforms', '8651cf',
        ['Recoger respuestas con campos definidos para analizarlas en una hoja de cálculo.',
         'Collect structured responses for spreadsheet analysis.']],
      ['APIs', 'api', 'a569c2',
        ['Intercambiar datos entre sistemas sin copiar registros a mano.',
         'Exchange data between systems without copying records by hand.']],
    ],
  },
  {
    id: 'model',
    title: ['Análisis y modelado', 'Analysis and modeling'],
    icon: 'M3 4h18v16H3zM3 9h18M3 15h18M10 9v11',
    tools: [
      ['Excel', 'microsoftexcel', '188653',
        ['Comprobar cálculos y resumir datos con fórmulas y tablas dinámicas.',
         'Check calculations and summarize data with formulas and pivot tables.']],
      ['DAX', 'dax', 'd87233',
        ['Definir medidas que se recalculan según el periodo o segmento seleccionado.',
         'Define measures that recalculate for the selected period or segment.']],
      ['Power Pivot', 'pivot', '168660',
        ['Relacionar tablas en Excel y crear medidas sobre un mismo modelo de datos.',
         'Relate tables in Excel and build measures on a shared data model.']],
      ['Google Sheets', 'googlesheets', '16a364',
        ['Actualizar y analizar una hoja de cálculo en equipo y en tiempo real.',
         'Update and analyze a shared spreadsheet in real time.']],
      ['Google Analytics', 'googleanalytics', 'e07825',
        ['Medir cómo llegan los usuarios a un sitio y qué acciones realizan.',
         'Measure how visitors reach a site and which actions they take.']],
    ],
  },
  {
    id: 'science',
    title: ['Ciencia de datos', 'Data science'],
    icon: 'M9 3h6m-5 0v7L4 19a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2l-6-9V3M7 15h10',
    tools: [
      ['Python', 'python', '357fba',
        ['Automatizar análisis que se pueden repetir con nuevos datos.',
         'Automate analyses that can be repeated with new data.']],
      ['NumPy', 'numpy', '448ac5',
        ['Calcular estadísticas y operar sobre conjuntos de valores numéricos.',
         'Compute statistics and perform operations on numerical arrays.']],
      ['scikit-learn', 'scikitlearn', 'dd833a',
        ['Entrenar y evaluar modelos para clasificar, predecir o agrupar observaciones.',
         'Train and evaluate models to classify, predict or cluster observations.']],
      ['Google Colab', 'googlecolab', 'ee9812',
        ['Ejecutar y compartir cuadernos de Python desde el navegador.',
         'Run and share Python notebooks in a browser.']],
    ],
  },
  {
    id: 'cloud',
    title: ['Plataformas de datos', 'Data platforms'],
    icon: 'M7 19h11a4.5 4.5 0 0 0 .6-9 7 7 0 0 0-13.7-1A5.1 5.1 0 0 0 7 19Z',
    tools: [
      ['Databricks', 'databricks', 'ec5240',
        ['Coordinar la preparación y el análisis de datos en un entorno compartido.',
         'Coordinate data preparation and analysis in a shared environment.']],
      ['Apache Spark', 'apachespark', 'e47737',
        ['Distribuir el procesamiento de grandes conjuntos de datos entre varias máquinas.',
         'Distribute large data processing tasks across multiple machines.']],
      ['Snowflake', 'snowflake', '1aa4d4',
        ['Centralizar datos en la nube para que varios equipos puedan consultarlos con SQL.',
         'Centralize cloud data so multiple teams can query it with SQL.']],
      ['Microsoft Fabric', 'fabric', '0d9984',
        ['Integrar la carga, el almacenamiento y el análisis de datos en una misma plataforma.',
         'Combine data ingestion, storage and analytics in a single platform.']],
      ['Power BI Service', 'powerbi', 'd69418',
        ['Publicar informes, programar actualizaciones y gestionar el acceso del equipo.',
         'Publish reports, schedule refreshes and manage team access.']],
    ],
  },
  {
    id: 'automation',
    title: ['Apps y automatización', 'Apps and automation'],
    icon: 'M3 3h7v7H3zM14 14h7v7h-7zM14 6h4v4m-8 8H6v-4',
    tools: [
      ['Power Apps', 'powerapps', 'ba56ae',
        ['Crear aplicaciones para registrar y validar datos desde un formulario conectado a una fuente de datos.',
         'Build apps to record and validate entries using forms connected to a data source.'], 'power-apps'],
      ['Power Automate', 'powerautomate', '3679ec',
        ['Conectar aplicaciones para que un evento inicie tareas como avisos, aprobaciones y actualizaciones.',
         'Connect apps so an event can trigger notifications, approvals and updates.'], 'power-automate'],
      ['Apps Script', 'googleappsscript', '4585ec',
        ['Automatizar tareas de Google Workspace, como consolidar hojas de cálculo.',
         'Automate Google Workspace tasks such as combining spreadsheets.']],
    ],
  },
  {
    id: 'dev',
    title: ['Desarrollo', 'Development'],
    icon: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
    tools: [
      ['GitHub', 'github', '586579',
        ['Compartir proyectos, documentar resultados y revisar cambios en equipo.',
         'Share projects, document results and review changes as a team.']],
      ['Git', 'git', 'ed5538',
        ['Registrar versiones del código y recuperar cambios anteriores.',
         'Track code versions and recover earlier changes.']],
      ['VS Code', 'visualstudiocode', '198cd4',
        ['Editar, ejecutar y depurar el código de un análisis.',
         'Edit, run and debug analysis code.']],
      ['Microsoft Copilot', 'copilot', 'ad5ecd',
        ['Preparar borradores de fórmulas o resúmenes para contrastarlos con los datos originales.',
         'Draft formulas or summaries to check against the source data.']],
    ],
  },
  {
    id: 'docs',
    title: ['Colaboración', 'Collaboration'],
    icon: 'M5 3h10l5 5v13H5zM14 3v6h6M9 13h7m-7 4h5',
    tools: [
      ['Notion', 'notion', '657084',
        ['Reunir las decisiones, fuentes y tareas de un proyecto en un espacio compartido.',
         'Collect decisions, sources and tasks in a shared project space.']],
      ['Google Docs', 'googledocs', '4285f4',
        ['Redactar y revisar informes con comentarios del equipo.',
         'Draft and review reports with team feedback.']],
      ['Google Drive', 'googledrive', '159b8e',
        ['Organizar archivos y controlar quién puede consultarlos o editarlos.',
         'Organize files and control who can view or edit them.']],
      ['Google Slides', 'googleslides', 'e7a51c',
        ['Presentar el hallazgo principal, su evidencia y la acción recomendada.',
         'Present the main finding, supporting evidence and recommended action.']],
    ],
  },
];

export const logoMark = (id, color) =>
  `<svg class="mark" aria-hidden="true"${color ? ` color="#${color}"` : ''}><use href="/assets/tools.svg#${id}"/></svg>`;

export function toolBand(t, read) {
  const label = ([name, id]) => id === 'm' ? t('Lenguaje M', 'M language') : name;
  const key = ([, id], group) => `goal-${group}-${id}`;
  const chip = (tool, group) => `<li><button class="tool-chip" aria-expanded="false" aria-controls="${key(tool, group)}" aria-describedby="${key(tool, group)}">
    ${logoMark(tool[1], tool[2])}${label(tool)}</button></li>`;
  const goal = (tool, group) => `<p class="tool-goal" id="${key(tool, group)}">
    <strong>${label(tool)}</strong> · ${t(...tool[3])}
    ${tool[4] ? `<a href="${read(tool[4])}">${t('Ver en Academy', 'Read in Academy')} ↗</a>` : ''}</p>`;
  const row = ({ id, title, icon, tools }) => `<div class="tool-row" data-group="${id}">
    <h3 id="group-${id}"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icon}"/></svg>${t(...title)}</h3>
    <div class="tool-set">
      <ul aria-labelledby="group-${id}" role="list" class="enhance">${tools.map(tool => chip(tool, id)).join('')}</ul>
      ${tools.map(tool => goal(tool, id)).join('')}
    </div>
  </div>`;
  return `<section class="tools" id="herramientas" aria-labelledby="tool-title"><div class="wrap">
    <div class="tool-heading">
      <h2 id="tool-title">${t('Herramientas', 'Tools')}<em>.</em></h2>
      <p class="enhance">${t('Elige una herramienta para ver su objetivo.', 'Choose a tool to see its purpose.')}</p>
    </div>
    ${toolGroups.map(row).join('')}
  </div></section>`;
}
