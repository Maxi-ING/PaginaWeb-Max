// Cada fila de la ruta contiene un paso o dos alternativas con un punto de encuentro.
export const phases = [
  {
    id: 'base',
    title: 'Fundamentos|Core skills',
    goal: 'Extrae y resume datos para responder una pregunta de negocio.|Retrieve and summarize data to answer a business question.',
    rows: [
      [['consultas', 'database', 'SQL', 'Consulta ventas por tienda y fecha.|Query sales by store and date.']],
      [['tablas-dinamicas', 'microsoftexcel', 'Excel', 'Comprueba los totales con una tabla dinámica.|Check totals with a pivot table.']],
      [
        ['medidas', 'powerbi', 'Power BI', 'Mide tus indicadores con DAX.|Track metrics with DAX.'],
        ['graficos', 'tableau', 'Tableau', 'Compara segmentos en gráficos.|Compare segments in charts.'],
      ],
      [['python', 'python', 'Python', 'Repite el análisis con nuevos archivos.|Repeat the analysis with new files.']],
    ],
  },
  {
    id: 'conceptos',
    title: 'Conceptos|Concepts',
    goal: 'Comprueba que las cifras son fiables antes de interpretarlas.|Check that the numbers are reliable before interpreting them.',
    rows: [
      [['dispersion', 'stats', 'Estadística|Statistics', 'Distingue una variación habitual de un valor atípico.|Distinguish normal variation from an outlier.']],
      [['estrella', 'model', 'Modelado de datos|Data modeling', 'Relaciona ventas, productos y fechas sin duplicar importes.|Join sales, products and dates without double counting.']],
      [['faltantes', 'quality', 'Calidad de datos|Data quality', 'Detecta ausencias y decide qué registros revisar.|Find missing values and flag records for review.']],
    ],
  },
  {
    id: 'proyectos',
    title: 'Proyectos|Projects',
    goal: 'Convierte un hallazgo en una decisión y ponla en práctica.|Turn a finding into a decision and put it into practice.',
    rows: [
      [['nexamart', 'dashboard', 'Panel de ventas|Sales dashboard', 'Explica la brecha entre tiendas con el caso NexaMart.|Explain the sales gap between stores in NexaMart.', 'case']],
      [['eda', 'explore', 'Análisis exploratorio|Exploratory analysis', 'Busca patrones y excepciones antes de probar una hipótesis.|Find patterns and exceptions before testing a hypothesis.']],
      [['power-apps', 'powerapps', 'Power Apps', 'Crea una app para registrar diferencias de inventario.|Build an app to log inventory discrepancies.']],
      [['power-automate', 'powerautomate', 'Power Automate', 'Envía cada incidencia a revisión según su magnitud.|Route each issue for review based on its size.']],
    ],
  },
  {
    id: 'especializacion',
    title: 'Especialización|Stand out',
    goal: 'Escala el análisis y usa IA para apoyar decisiones verificables.|Scale your analysis and use AI to support verifiable decisions.',
    rows: [
      [
        ['snowflake', 'snowflake', 'Snowflake', 'Consulta datos en la nube con SQL.|Query cloud data with SQL.'],
        ['databricks', 'databricks', 'Databricks', 'Procesa datos con Spark.|Process data with Spark.'],
      ],
      [['llm', 'llm', 'Modelos de lenguaje|Language models', 'Resume cifras con un LLM y contrasta el resultado.|Summarize figures with an LLM and verify the result.']],
      [['prompts', 'prompt', 'Diseño de prompts|Prompt engineering', 'Define la tarea, el contexto y la respuesta esperada.|Specify the task, context and expected answer.']],
      [['agentes', 'agent', 'Agentes de IA|AI agents', 'Reúne evidencia y deja la decisión a una persona.|Gather evidence for a human decision.']],
    ],
  },
];

export const symbols = {
  stats: 'M3 3v18h18M6 16l4-6 4 3 7-9M16 4h5v5',
  model: 'M9 3h6v5H9zM2 16h7v5H2zM15 16h7v5h-7zM12 8v4m-7 4v-4h14v4',
  quality: 'M12 2 3 6v6q1 6 9 10 8-4 9-10V6zM9 12h6m-3-3v6',
  dashboard: 'M2 4h20v16H2zM2 9h20M7 16v-3m5 3v-5m5 5v-2',
  explore: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 11v-1m3 2V7m3 4V9',
  llm: 'M12 4Q6 0 5 7q-6 3-2 8-1 7 9 5 10 2 9-5 4-5-2-8-1-7-7-3v16M5 7l3 3m11-3-3 3M3 15l5-1m13 1-5-1',
  prompt: 'M3 4h18v14H9l-6 4zM7 8l3 3-3 3m6 0h4',
  agent: 'M12 3v4M4 7h16v13H4zM1 12v3m22-3v3M9 11v2m6-2v2m-5 4h4',
};
