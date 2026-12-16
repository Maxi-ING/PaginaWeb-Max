// La barra vertical separa traducciones. Los espacios separan identificadores.
export const pair = (text) => (text.includes('|') ? text.split('|') : [text, text]);
const words = (s) => s.split(' ').filter(Boolean);
export function section(area) {
  return (
    id,
    level,
    tools,
    problem,
    refs,
    related,
    title,
    intro,
    steps,
    example,
    caution,
    extra = {},
  ) => ({
    area,
    id,
    level,
    tools: words(tools),
    problem,
    refs: words(refs),
    related: words(related),
    title: pair(title),
    intro: pair(intro),
    steps: steps.map(pair),
    example: pair(example),
    caution: pair(caution),
    ...extra,
  });
}
export const categories = {
  sql: ['SQL y bases de datos', 'SQL and databases', 'database', 'ventas', 'sql'],
  python: ['Python para análisis', 'Python for analysis', 'python', 'clientes'],
  excel: ['Excel y Power Query', 'Excel and Power Query', 'excel', 'etl', 'excel'],
  'power-bi': ['Power BI', 'Power BI', 'powerbi', 'nexamart', 'power'],
  tableau: ['Tableau y visualización', 'Tableau and visualization', 'tableau'],
  estadistica: ['Estadística aplicada', 'Applied statistics', 'chart-no-axes-combined'],
  negocio: ['Análisis de negocio', 'Business analytics', 'chart-no-axes-combined', 'ventas'],
  metodos: ['Métodos de análisis', 'Analytical methods', 'workflow'],
  calidad: ['Calidad y gobierno', 'Quality and governance', 'check', 'etl', 'cisco'],
  ingenieria: ['Ingeniería de datos', 'Data engineering', 'code-xml'],
  plataformas: ['Plataformas de datos', 'Data platforms', 'database'],
  automatizacion: ['Apps y automatización', 'Apps and automation', 'workflow'],
  ia: ['IA para analistas', 'AI for analysts', 'code-xml'],
  ciencia: ['Ciencia de datos', 'Data science', 'workflow', 'clientes'],
};
export const problems = {
  ventas: pair('Entender ventas y márgenes|Understand sales and margins'),
  clientes: pair('Conocer a los clientes|Understand customers'),
  operaciones: pair('Mejorar entregas e inventario|Improve deliveries and inventory'),
  finanzas: pair('Analizar costos y liquidez|Analyze costs and liquidity'),
  calidad: pair('Corregir datos y reportes|Fix data and reports'),
  comunicar: pair('Comunicar resultados|Communicate results'),
  escalar: pair('Automatizar y escalar|Automate and scale'),
  estimar: pair('Estimar y comparar|Estimate and compare'),
};
export const levels = [
  pair('Básico|Beginner'),
  pair('Intermedio|Intermediate'),
  pair('Avanzado|Advanced'),
];
export const skillMap = {
  sql: 'consultas',
  powerbi: 'medidas',
  python: 'pandas',
  excel: 'busquedas',
  business: 'ventas',
  stats: 'dispersion',
  tableau: 'graficos',
  pivot: 'tablas-dinamicas',
  db: 'ventanas',
  model: 'rls',
  pipeline: 'etl',
  warehouse: 'snowflake',
  spark: 'spark',
  forecast: 'pronostico',
};
