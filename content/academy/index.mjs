import applied from './applied.mjs';
import sql from './sql.mjs';
import tools from './tools.mjs';
import analysis from './analysis.mjs';
import advanced from './advanced.mjs';
import { pair } from './schema.mjs';
export const articles = [...sql, ...tools, ...analysis, ...advanced, ...applied];
export const byId = new Map(articles.map((a) => [a.id, a]));
export const stages = [
  ['Fundamentos de datos|Data fundamentals', 'Define la pregunta y revisa qué datos faltan.|Define the question and check for missing data.', 'roles faltantes'],
  ['SQL y bases de datos|SQL and databases', 'Combina tablas y calcula resultados por grupo.|Join tables and calculate results by group.', 'consultas joins ventanas'],
  ['Excel y estadística|Excel and statistics', 'Resume una muestra y mide su variabilidad.|Summarize a sample and measure its variability.', 'busquedas tablas-dinamicas dispersion muestreo'],
  ['Python y exploración|Python and exploration', 'Examina distribuciones y detecta excepciones.|Inspect distributions and detect exceptions.', 'python pandas eda'],
  ['Business Intelligence', 'Construye un panel con medidas coherentes.|Build a dashboard with consistent metrics.', 'estrella power-query medidas graficos'],
  ['Análisis de negocio|Business analytics', 'Relaciona los indicadores con una decisión.|Connect metrics to a decision.', 'ventas clientes finanzas logistica'],
  ['Calidad y comunicación|Quality and communication', 'Documenta el origen de las cifras y explica el hallazgo.|Trace the figures and explain the finding.', 'linaje gobierno narrativa minto'],
  ['Ingeniería de datos|Data engineering', 'Construye un proceso de carga repetible.|Build a repeatable data pipeline.', 'etl api almacen'],
  ['Tecnologías modernas|Modern platforms', 'Elige dónde almacenar y procesar datos a escala.|Choose where to store and process data at scale.', 'spark databricks snowflake fabric'],
  ['Ciencia de datos|Data science', 'Evalúa modelos con datos reservados para pruebas.|Evaluate models on held-out data.', 'prediccion clasificacion clustering sobreajuste pronostico'],
  ['Apps y automatización|Apps and automation', 'Registra un caso y coordina su revisión.|Record a case and route it for review.', 'power-apps power-automate'],
  ['IA para analistas|AI for analysts', 'Contrasta el texto generado con la evidencia.|Check generated text against the evidence.', 'llm prompts agentes'],
];
export const paths = [
  [
    'Data Analyst',
    'Explica una variación comercial y comprueba si la mezcla de clientes cambió.|Explain a sales change and check whether customer mix shifted.',
    'tablas-dinamicas ventanas pandas cohortes pareto',
  ],
  [
    'Business Intelligence Analyst',
    'Entrega un modelo reutilizable con medidas, permisos y fecha de corte.|Deliver a reusable model with measures, permissions and cutoff.',
    'estrella power-query medidas tiempo rls',
  ],
  [
    'Business Analyst',
    'Delimita un problema de proceso y recomienda una acción con impacto medible.|Scope a process issue and recommend an action with measurable impact.',
    'mece causa finanzas escenarios minto power-apps power-automate',
  ],
  [
    'Data Engineer',
    'Diseña una carga repetible y demuestra que los totales se conservan.|Design a repeatable load and demonstrate that totals reconcile.',
    'integridad etl api almacen spark databricks',
  ],
  [
    'Data Scientist',
    'Evalúa una predicción con datos separados y comunica su incertidumbre.|Evaluate a prediction on held-out data and communicate uncertainty.',
    'python intervalo regresion prediccion sobreajuste pronostico',
  ],
];
export const indicators = [
  [
    'ventas',
    'Ticket promedio|Average order value',
    'Importe neto por pedido válido|Net value per valid order',
    'Ventas netas / pedidos válidos distintos|Net sales / distinct valid orders',
    '2160 / 120 = S/ 18',
    'Suma los importes de todas las líneas válidas y cuenta cada pedido una sola vez.|Sum all valid line amounts and count each order once.',
  ],
  [
    'ventas',
    'Crecimiento|Growth',
    'Cambio relativo de ventas|Relative sales change',
    'Actual / anterior − 1|Current / previous − 1',
    '2160 / 2000 − 1 = 8%',
    'Compara meses equivalentes. Una base cero deja la tasa indefinida.|Compare equivalent months. A zero base prevents a growth calculation.',
  ],
  [
    'ventas',
    'Margen bruto|Gross margin',
    'Parte que queda tras el costo de venta|Share left after cost of goods sold',
    '(Ventas − costo) / ventas|(Sales − cost) / sales',
    '(400 − 350) / 400 = 12,5 %|12.5%',
    'Revisa precios. Faltan gastos operativos para llegar al resultado operativo.|Review pricing. Operating expenses still need to be deducted.',
  ],
  [
    'ventas',
    'Cumplimiento|Attainment',
    'Avance frente a la meta|Progress against target',
    'Real / meta|Actual / target',
    '90 / 100 = 90%',
    'Faltan 10 para cumplir. Usa metas positivas y el mismo corte.|10 remain to target. Use positive targets and the same cutoff.',
  ],
  [
    'finanzas',
    'Razón corriente|Current ratio',
    'Cobertura de obligaciones de corto plazo|Short-term liability coverage',
    'Activo corriente / pasivo corriente|Current assets / current liabilities',
    '150 / 100 = 1,5×|1.5×',
    'Hay 1,5 por cada 1 exigible. Revisa la facilidad de convertir activos en caja.|There is 1.5 per 1 due. Review how readily assets convert to cash.',
  ],
  [
    'finanzas',
    'Endeudamiento total|Liabilities to assets',
    'Fracción de activos financiada con pasivos|Asset share financed through liabilities',
    'Pasivo total / activo total|Total liabilities / total assets',
    '40 / 100 = 40%',
    'Evalúa estructura financiera. Incluye obligaciones sin interés.|Assess funding structure. Includes non-interest-bearing obligations.',
  ],
  [
    'finanzas',
    'Margen neto|Net profit margin',
    'Beneficio final por cada sol de venta|Net profit per currency unit of revenue',
    'Utilidad neta / ventas netas|Net income / net sales',
    '15 / 300 = 5%',
    'Quedan 5 por cada 100. Aísla efectos extraordinarios para comparar.|5 of every 100 remain. Isolate exceptional effects when comparing.',
  ],
  [
    'logistica',
    'Rotación de inventario|Inventory turnover',
    'Veces que se renueva el stock en el periodo|Times stock turns over in a period',
    'Costo vendido / inventario promedio al costo|Cost of goods sold / average inventory at cost',
    '600 / 150 = 4×',
    'Relaciona stock y demanda. Usa varios cortes si hay estacionalidad.|Relate stock and demand. Use multiple snapshots for seasonal stock.',
  ],
  [
    'logistica',
    'OTIF',
    'Entregas completas y puntuales|On-time, in-full orders',
    'Pedidos completos y puntuales / pedidos que vencían en el periodo|On-time, complete orders / orders due in the period',
    '82 / 100 = 82%',
    '18 fallaron al menos una condición. Fija tolerancias antes de medir.|18 failed at least one condition. Set tolerances in advance.',
  ],
  [
    'logistica',
    'Costo por envío|Cost per shipment',
    'Costo logístico medio|Mean logistics cost',
    'Costo logístico / envíos|Logistics cost / shipments',
    '300 / 30 = S/ 10',
    'Compara rutas de peso y distancia similares. Define costos incluidos.|Compare similar weights and distances. Define included costs.',
  ],
  [
    'clientes',
    'Retención|Retention',
    'Base inicial que sigue activa|Initial base still active',
    'Activos de la base / base inicial|Retained customers / initial base',
    '20 / 80 = 25%',
    'Compara cohortes a la misma edad. Excluye altas nuevas.|Compare cohorts at equal age. Exclude new customers.',
  ],
  [
    'clientes',
    'Abandono|Churn',
    'Base inicial perdida según la regla de actividad|Initial base lost under the activity rule',
    'Bajas de la base / base inicial|Lost customers / initial base',
    '60 / 80 = 75%',
    'Investiga inactividad. Solo complementa retención con estados exhaustivos y excluyentes.|Investigate inactivity. Complements retention only with exhaustive, exclusive states.',
  ],
  [
    'clientes',
    'CSAT',
    'Respuestas satisfechas en encuesta|Satisfied survey responses',
    'Respuestas de 4 o 5 sobre 5 / válidas|Ratings of 4 or 5 out of 5 / valid replies',
    '42 / 50 = 84%',
    'Prioriza fricciones. Publica tasa de respuesta y escala para mostrar posibles sesgos.|Prioritize pain points. Publish response rate and scale to expose potential bias.',
  ],
].map(([id, ...cells]) => [id, ...cells.map(pair)]);
