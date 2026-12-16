// Cada herramienta aparece una sola vez, según su función principal.
// El cuarto campo indica evidencia en proyectos o cursos del portafolio.
export const toolGroups = [
  {
    id: 'charts',
    title: ['Visualización', 'Visualization'],
    icon: 'M3 3v18h18M8 16V9m5 7V5m5 11v-4',
    tools: [
      ['Power BI', 'powerbi', 'e7a417', true],
      ['Tableau', 'tableau', 'e96e3f', true],
      ['Looker Studio', 'looker', '5079e4', false],
      ['Matplotlib', 'plot', '609ad3', false],
      ['Seaborn', 'waves', '498aa7', false],
      ['Plotly', 'plotly', '795fcb', false],
    ],
  },
  {
    id: 'query',
    title: ['Consulta de datos', 'Data querying'],
    icon: 'M3 6c0-5 18-5 18 0s-18 5-18 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
    tools: [
      ['SQL', 'database', '9162d3', true],
      ['MySQL', 'mysql', '1984a5', true],
      ['PostgreSQL', 'postgresql', '4179ac', false],
      ['SQL Server', 'microsoftsqlserver', 'd54f54', false],
      ['BigQuery', 'googlebigquery', '3881dc', false],
    ],
  },
  {
    id: 'clean',
    title: ['Preparación y limpieza', 'Data preparation'],
    icon: 'm14 10 7-7m-11 9 2-2a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-2 2M10 12c-4 0-4 5-8 5 3 5 10 5 12-1zM5 3v6m-3-3h6',
    tools: [
      ['Power Query', 'query', '119478', true],
      ['M', 'm', '008c92', true],
      ['pandas', 'pandas', '7960cf', true],
      ['Google Forms', 'googleforms', '8651cf', false],
      ['APIs', 'api', 'a569c2', false],
    ],
  },
  {
    id: 'model',
    title: ['Análisis y modelado', 'Analysis and modeling'],
    icon: 'M3 4h18v16H3zM3 9h18M3 15h18M10 9v11',
    tools: [
      ['Excel', 'microsoftexcel', '188653', true],
      ['DAX', 'dax', 'd87233', true],
      ['Power Pivot', 'pivot', '168660', false],
      ['Google Sheets', 'googlesheets', '16a364', false],
      ['Google Analytics', 'googleanalytics', 'e07825', false],
    ],
  },
  {
    id: 'science',
    title: ['Ciencia de datos', 'Data science'],
    icon: 'M9 3h6m-5 0v7L4 19a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2l-6-9V3M7 15h10',
    tools: [
      ['Python', 'python', '357fba', true],
      ['NumPy', 'numpy', '448ac5', false],
      ['scikit-learn', 'scikitlearn', 'dd833a', true],
      ['Google Colab', 'googlecolab', 'ee9812', false],
    ],
  },
  {
    id: 'cloud',
    title: ['Plataformas de datos', 'Data platforms'],
    icon: 'M7 19h11a4.5 4.5 0 0 0 .6-9 7 7 0 0 0-13.7-1A5.1 5.1 0 0 0 7 19Z',
    tools: [
      ['Databricks', 'databricks', 'ec5240', false],
      ['Apache Spark', 'apachespark', 'e47737', false],
      ['Snowflake', 'snowflake', '1aa4d4', false],
      ['Microsoft Fabric', 'fabric', '0d9984', false],
      ['Power BI Service', 'powerbi', 'd69418', false],
    ],
  },
  {
    id: 'dev',
    title: ['Desarrollo', 'Development'],
    icon: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
    tools: [
      ['GitHub', 'github', '586579', true],
      ['Git', 'git', 'ed5538', false],
      ['VS Code', 'visualstudiocode', '198cd4', false],
      ['Apps Script', 'googleappsscript', '4585ec', false],
      ['Microsoft Copilot', 'copilot', 'ad5ecd', true],
    ],
  },
  {
    id: 'docs',
    title: ['Colaboración', 'Collaboration'],
    icon: 'M5 3h10l5 5v13H5zM14 3v6h6M9 13h7m-7 4h5',
    tools: [
      ['Notion', 'notion', '657084', false],
      ['Google Docs', 'googledocs', '4285f4', false],
      ['Google Drive', 'googledrive', '159b8e', false],
      ['Google Slides', 'googleslides', 'e7a51c', false],
    ],
  },
];

export const logoMark = (id, color) =>
  `<svg class="mark" aria-hidden="true"${color ? ` color="#${color}"` : ''}><use href="/assets/tools.svg#${id}"/></svg>`;

export function toolBand(t) {
  const check = '<svg class="icon checked" aria-hidden="true"><use href="#i-check"/></svg>';
  const applied = t('En proyectos o cursos', 'Used in projects or courses');
  const explore = t('Para explorar', 'For exploration');
  const chip = ([name, id, color, used]) =>
    `<li>${logoMark(id, color)}${id === 'm' ? t('Lenguaje M', 'M language') : name}${used ? check : ''}<span class="sr"> · ${used ? applied : explore}</span></li>`;
  const row = ({ id, title, icon, tools }) => `<div class="tool-row" data-group="${id}">
    <h3 id="group-${id}"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icon}"/></svg>${t(...title)}</h3>
    <ul aria-labelledby="group-${id}" role="list">${tools.map(chip).join('')}</ul>
  </div>`;
  return `<section class="tools" id="herramientas" aria-labelledby="tool-title"><div class="wrap">
    <div class="tool-heading">
      <h2 id="tool-title">${t('Herramientas', 'Tools')}<em>.</em></h2>
      <p>${check}${applied}</p>
    </div>
    ${toolGroups.map(row).join('')}
  </div></section>`;
}
