import { articles, indicators } from './index.mjs';
import { pair } from './schema.mjs';

// La sección comparte definiciones, casos y fórmulas con las lecturas de Academy.
export const groups = {
  roles: ['Perfiles|Roles', 'roles'],
  business: ['Negocio|Business', 'negocio'],
  metrics: ['Indicadores|Metrics', ''],
  methods: ['Métodos|Methods', 'metodos'],
  data: ['Datos y SQL|Data and SQL', 'sql calidad ingenieria plataformas python'],
  bi: ['BI y visualización|BI and charts', 'excel power-bi tableau'],
  stats: ['Estadística|Statistics', 'estadistica'],
  ai: ['IA y automatización|AI and automation', 'ciencia ia automatizacion'],
};

const topic = (id, group, title, description, example, reading) => ({
  id, group, title: pair(title), definition: pair(description), example: pair(example), reading,
});
const concepts = [
  topic('kpi', 'metrics', 'KPI',
    'Un KPI (Key Performance Indicator) es un indicador clave de desempeño. Sirve para medir el avance hacia un objetivo concreto.|A key performance indicator (KPI) is a measure chosen to track progress toward a specific goal.',
    'La meta es entregar el 95 % de los pedidos completos y a tiempo. Se logró en 82 de 100. Faltaron 13 puntos porcentuales.|The goal is to deliver 95% of orders on time and in full. Only 82 out of 100 met both conditions, a gap of 13 percentage points.'),
  topic('data-analyst', 'roles', 'Data Analyst',
    'El analista de datos convierte una pregunta de negocio en un análisis. Revisa los datos, compara resultados y explica qué decisión respaldan.|A data analyst turns a business question into an analysis, checks the data, compares results and explains what decision the evidence supports.',
    'Investiga los 18 pedidos que fallaron. Diez llegaron tarde y otros ocho llegaron a tiempo, pero incompletos.|Investigate the 18 orders that missed the target. Ten were late and eight arrived on time but incomplete.', 'roles'),
  topic('bi', 'bi', 'Business Intelligence (BI)',
    'La inteligencia de negocios reúne y organiza datos para que distintas áreas puedan seguir los mismos indicadores y tomar decisiones.|Business intelligence brings data together so teams can monitor consistent metrics and make decisions.',
    'Todas las tiendas usan la misma regla para descontar devoluciones al calcular sus ventas netas.|Every store applies the same returns policy when calculating net sales.', 'roles'),
  topic('metrica', 'metrics', 'Métrica|Metric',
    'Es una cantidad que describe una actividad. Se convierte en KPI cuando se elige para seguir un objetivo prioritario.|A metric measures an activity. It becomes a KPI when selected to track a priority objective.',
    'El número de envíos indica el volumen de trabajo. Para medir la puntualidad, calcula qué porcentaje llegó a tiempo.|Shipment count measures workload. To track punctuality, calculate the percentage delivered on time.', 'logistica'),
  topic('analisis', 'business', 'Análisis de datos|Data analysis',
    'Es el proceso de preparar, examinar e interpretar datos para responder una pregunta concreta.|Data analysis means preparing, examining and interpreting data to answer a specific question.',
    'Si bajan las ventas, separa el número de pedidos del importe medio para identificar qué cambió.|If sales fall, separate the number of orders from the average order value to find what changed.', 'eda'),
  topic('bi-analyst', 'roles', 'BI Analyst',
    'El analista de inteligencia de negocios diseña modelos, indicadores y reportes que se actualizan de forma periódica.|A business intelligence analyst designs data models, metrics and reports that refresh on a recurring schedule.',
    'Crea un panel de entregas por sede y verifica que los totales coincidan con los pedidos originales.|Build a delivery dashboard by branch and reconcile the totals against the original orders.', 'estrella'),
  topic('business-analyst', 'roles', 'Business Analyst',
    'El analista de negocio estudia cómo funciona un proceso, recoge las necesidades del equipo y propone cambios que se puedan evaluar.|A business analyst studies workflows, gathers team requirements and proposes measurable changes.',
    'Revisa con almacén en qué momento se confirma el stock y acuerda una regla para avisar si falta un producto.|Work with the warehouse team to identify when stock is confirmed and agree on a rule for reporting shortages.', 'causa'),
  topic('data-engineer', 'roles', 'Data Engineer',
    'El ingeniero de datos construye y mantiene los procesos que llevan información desde las fuentes hasta los sistemas de análisis.|A data engineer builds and maintains the processes that move data from source systems into analytical systems.',
    'Integra pedidos y despachos cada noche. Si un archivo llega dos veces, evita duplicar los registros.|Combine orders and shipments every night. Prevent duplicate records if a file arrives twice.', 'etl'),
  topic('data-scientist', 'roles', 'Data Scientist',
    'El científico de datos usa estadística, experimentos y modelos para contrastar hipótesis o estimar resultados futuros.|A data scientist uses statistics, experiments and models to test hypotheses or estimate future outcomes.',
    'Estima qué pedidos podrían retrasarse y evalúa las predicciones con entregas posteriores.|Estimate which orders might arrive late and test the predictions on later deliveries.', 'prediccion'),
  topic('puntos', 'metrics', 'Puntos porcentuales|Percentage points',
    'Expresan la diferencia entre dos porcentajes. Para medir el cambio relativo, divide esa diferencia entre el valor inicial si es distinto de cero.|Percentage points express the difference between two percentages. To measure relative change, divide the difference by the initial value if it is nonzero.',
    'Si la retención pasa del 40 % al 50 %, sube 10 puntos porcentuales. En términos relativos, el aumento es del 25 %.|When retention rises from 40% to 50%, it gains 10 percentage points. The relative increase is 25%.', 'clientes'),
  topic('meta', 'metrics', 'Objetivo y meta|Objective and target',
    'El objetivo expresa el cambio que buscamos. La meta establece cuánto queremos lograr y para cuándo.|An objective describes the change we want. A target specifies how much to achieve and by when.',
    'El objetivo es reducir los retrasos. La meta es pasar del 10 % al 6 % de entregas tardías en tres meses.|The objective is to reduce delays. The target is to cut late deliveries from 10% to 6% in three months.', 'logistica'),
  topic('dashboard', 'bi', 'Dashboard',
    'Un panel de control reúne indicadores y gráficos en una vista para detectar cambios y decidir dónde investigar.|A dashboard brings metrics and charts together so people can spot changes and decide where to investigate.',
    'Un panel compara entregas con la meta y permite filtrar por tienda para localizar la mayor brecha.|Compare deliveries against a target and filter by store to find the largest gap.', 'parametros'),
  topic('grano', 'data', 'Granularidad|Granularity',
    'Es el nivel de detalle de los datos. Para identificarlo, pregunta qué representa exactamente una fila.|Granularity is the level of detail in the data. Identify it by asking exactly what one row represents.',
    'Un pedido con tres productos puede ocupar tres filas de detalle. Para contar pedidos usa su identificador único.|One order with three products may take up three rows. Count distinct order IDs to count orders.', 'consultas'),
  topic('claves', 'data', 'Clave primaria y foránea|Primary and foreign keys',
    'Una clave primaria identifica una fila. Una clave foránea hace referencia a una clave de otra tabla o de la misma tabla.|A primary key identifies a row. A foreign key references a key in another table or in the same table.',
    'El código de tienda identifica una sede en el catálogo y se repite en los pedidos de esa sede.|A store ID identifies a branch in the catalog and appears on every order for that branch.', 'integridad'),
  topic('muestra', 'stats', 'Población y muestra|Population and sample',
    'La población reúne todos los casos que quieres estudiar. La muestra es la parte que observas para aprender sobre el conjunto.|The population contains all cases of interest. A sample is the subset observed to learn about the whole.',
    'Si estudias las 2 000 entregas del mes y revisas 100 elegidas al azar, esas 100 son la muestra.|If you study all 2,000 deliveries this month and randomly inspect 100, those 100 form the sample.', 'muestreo'),
  topic('causalidad', 'stats', 'Correlación y causalidad|Correlation and causation',
    'La correlación describe cómo varían juntas dos variables. Para afirmar que una causa cambios en otra hace falta descartar explicaciones alternativas.|Correlation describes how two variables vary together. A causal claim requires ruling out competing explanations.',
    'En diciembre suben las ventas y la publicidad. La demanda navideña también podría explicar el aumento.|Sales and advertising both increase in December. Holiday demand could also explain the rise.', 'regresion'),
  topic('conversion', 'business', 'Tasa de conversión|Conversion rate',
    'Es el porcentaje de personas o sesiones que completan una acción definida. Usa la misma unidad y periodo en ambos recuentos.|Conversion rate is the percentage of people or sessions completing a defined action. Use the same unit and period for both counts.',
    'De 500 visitantes únicos, 25 compraron al menos una vez. La conversión fue del 5 %.|Of 500 unique visitors, 25 bought at least once. The conversion rate was 5%.', 'ab'),
];

// Ejemplos independientes para las lecturas que usan un bloque de código o una tabla.
const examples = {
  prompts: '«Se esperaban 50 unidades y se contaron 43. Explica la diferencia en dos frases y sugiere una comprobación sin asumir la causa».|“We expected 50 units and counted 43. Explain the gap in two sentences and suggest a check without assuming the cause.”',
  minto: 'Revisa el abastecimiento. Hay entregas puntuales con productos faltantes. De los 90 pedidos que llegaron a tiempo, 8 estaban incompletos.|Review stock availability. Some on-time deliveries were missing items. Of 90 orders delivered on time, 8 were incomplete.',
  consultas: 'Agrupa los pagos por ciudad y suma los importes. Si quieres comparar solo tiendas activas, filtra el periodo antes de agrupar.|Group payments by city and sum the amounts. Filter by reporting period before grouping.',
  ventanas: 'Ordena los productos por ventas dentro de cada tienda. Si dos empatan en primer lugar, muestra ambos.|Rank products by sales within each store and keep both products if they tie for first.',
  integridad: 'Si quedan tres unidades y el pedido exige cuatro, revierte la operación para evitar registrar una salida imposible.|If three units remain and an order requires four, roll back the transaction to prevent an impossible shipment.',
  rutinas: 'Una función divide la ganancia entre las ventas para calcular el margen. Si las ventas son cero, devuelve un valor nulo.|A function divides profit by sales to calculate margin. When sales are zero, it returns a null value.',
  python: 'Recorre una lista de pedidos y acumula las ventas de cada ciudad en un diccionario.|Loop over a list of orders and accumulate sales for each city in a dictionary.',
  pandas: 'Dos ventas tienen importes de 20 y 15. La tercera tiene un dato faltante. Informa 35 como subtotal de los dos registros completos.|Two sales have amounts of 20 and 15. A third is missing its amount. Report 35 as the subtotal for the two complete records.',
  api: 'Si un pedido aparece en dos páginas de resultados, compara sus datos y cuenta una sola vez el registro repetido.|If an order appears on two pages of results, compare the records and count the duplicate only once.',
  busquedas: 'Usa el código de un producto para recuperar su precio y suma las ventas de ese producto en una tienda.|Look up a price by product code and sum sales of that product at one store.',
  'power-query': 'Al importar precios, convierte «12,50» en un número y marca los guiones como datos faltantes.|When importing prices, convert “12.50” to a number and flag dashes as missing values.',
  tiempo: 'Compara las ventas del 1 al 15 de enero con los mismos días del año anterior.|Compare sales from January 1–15 with the same days last year.',
  'power-automate': 'En un ejercicio con cinco unidades como umbral, una diferencia de siete activa una solicitud de aprobación.|In an exercise with a five-unit threshold, a discrepancy of seven triggers an approval request.',
};
const definitions = {
  minto: 'Es una forma de presentar una idea. Empieza por la conclusión, agrupa las razones que la sostienen y respalda cada razón con datos.|The Minto Pyramid structures a message in three levels. Start with the conclusion, then give the supporting reasons and the evidence behind each one.',
  'power-apps': 'Power Apps permite crear aplicaciones con poco código para capturar y consultar datos mediante formularios conectados a una fuente.|Power Apps is a low-code platform for building apps that collect and retrieve data through forms connected to a source.',
  'power-automate': 'Power Automate conecta aplicaciones mediante flujos. Un evento activa una serie de acciones que pueden depender de condiciones.|Power Automate connects apps through flows. An event triggers a series of actions that can depend on conditions.',
  prompts: 'Un prompt es la instrucción que recibe un modelo de IA. Puede especificar la tarea, el contexto, los límites y el formato de la respuesta.|A prompt is an instruction for an AI model. It can specify the task, context, constraints and output format.',
  llm: 'Un modelo de lenguaje grande (LLM) aprende patrones de texto y genera respuestas a partir del contexto recibido. Las cifras que produzca requieren verificación.|A large language model (LLM) learns patterns in text and generates responses from context. Verify any figures it produces.',
  agentes: 'Un agente de IA usa un modelo y herramientas para realizar tareas en varios pasos. Las decisiones importantes requieren revisión humana.|An AI agent uses a model and tools to carry out multistep tasks. Important decisions need human review.',
};
const readings = articles.map(a => ({
  id: a.id, reading: a.id,
  group: a.id === 'roles' ? 'roles' : Object.keys(groups).find(key => groups[key][1].split(' ').includes(a.area)),
  title: a.title,
  definition: definitions[a.id] ? pair(definitions[a.id]) : a.intro,
  example: examples[a.id] ? pair(examples[a.id]) : a.example,
}));
const formulas = indicators.map(([area, title, definition, formula, example], i) => ({
  id: 'metric-' + i, group: 'metrics', area, title, definition, formula, example,
}));
const all = [...concepts, ...readings, ...formulas];
const first = ['kpi', 'minto', 'data-analyst', 'bi', 'metrica', 'analisis', 'mece', 'eda', 'dashboard'];
export const topics = [...first.map(id => all.find(item => item.id === id)), ...all.filter(item => !first.includes(item.id))];
