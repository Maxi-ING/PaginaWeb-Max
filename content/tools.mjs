// La segunda lista reúne referencias de estudio sin atribuirles experiencia profesional.
export const practice = [
  ['SQL', 'database', '9162d3'],
  ['Power BI', 'powerbi', 'e7a417'],
  ['Python', 'python', '357fba'],
  ['Excel', 'microsoftexcel', '188653'],
  ['Tableau', 'tableau', 'e96e3f'],
  ['MySQL', 'mysql', '1984a5'],
  ['Power Query', 'query', '119478'],
  ['DAX', 'dax', 'd87233'],
  ['pandas', 'pandas', '7960cf'],
  ['GitHub', 'github', '586579'],
  ['scikit-learn', 'scikitlearn', 'dd833a'],
  ['M', 'm', '008c92'],
  ['Microsoft Copilot', 'copilot', 'ad5ecd'],
];
export const explore = [
  ['Google Sheets', 'googlesheets', '16a364'],
  ['Google Docs', 'googledocs', '4285f4'],
  ['Looker Studio', 'looker', '5079e4'],
  ['BigQuery', 'googlebigquery', '3881dc'],
  ['Google Slides', 'googleslides', 'e7a51c'],
  ['Google Drive', 'googledrive', '159b8e'],
  ['Google Forms', 'googleforms', '8651cf'],
  ['Google Colab', 'googlecolab', 'ee9812'],
  ['Google Analytics', 'googleanalytics', 'e07825'],
  ['Apps Script', 'googleappsscript', '4585ec'],
  ['PostgreSQL', 'postgresql', '4179ac'],
  ['SQL Server', 'microsoftsqlserver', 'd54f54'],
  ['Power Pivot', 'pivot', '168660'],
  ['Power BI Service', 'powerbi', 'd69418'],
  ['Microsoft Fabric', 'fabric', '0d9984'],
  ['Databricks', 'databricks', 'ec5240'],
  ['Apache Spark', 'apachespark', 'e47737'],
  ['Snowflake', 'snowflake', '1aa4d4'],
  ['NumPy', 'numpy', '448ac5'],
  ['Matplotlib', 'plot', '609ad3'],
  ['Seaborn', 'waves', '498aa7'],
  ['Plotly', 'plotly', '795fcb'],
  ['Git', 'git', 'ed5538'],
  ['VS Code', 'visualstudiocode', '198cd4'],
  ['Notion', 'notion', '657084'],
  ['APIs', 'api', 'a569c2'],
];

export const logoMark = (id, color) =>
  `<svg class="mark" aria-hidden="true"${color ? ` color="#${color}"` : ''}><use href="/assets/tools.svg#${id}"/></svg>`;

export function toolBand(t) {
  const row = (title, entries) => `<div class="tool-row"><h3>${title}</h3>
    <div class="tool-window"><div class="tool-track"><ul>${entries.map(([name, id, color]) =>
      `<li>${logoMark(id, color)}${name}</li>`).join('')}</ul></div></div></div>`;
  const pause = t('Pausar', 'Pause');
  const expand = t('Ver todas', 'Show all');
  return `<section class="tools" aria-labelledby="tool-title"><div class="wrap">
  <div class="tool-heading"><h2 id="tool-title">${t('Herramientas', 'Tools')}</h2>
  <div class="enhance">
    <button hidden data-pause="${pause}" data-play="${t('Reanudar', 'Resume')}">${pause}</button>
    <button hidden data-expand="${expand}" data-collapse="${t('Contraer', 'Collapse')}" aria-expanded="false" aria-controls="tool-groups">${expand}</button>
  </div></div>
  <div id="tool-groups">
  ${row(t('Proyectos y formación', 'Projects and training'), practice)}
  ${row(t('Para explorar', 'For exploration'), explore)}
  </div></div></section>`;
}
