import { section } from './schema.mjs';
const py = section('python'),
  excel = section('excel'),
  bi = section('power-bi'),
  tab = section('tableau');
export default [
  py(
    'python',
    0,
    'Python',
    'ventas',
    'py',
    'consultas pandas',
    'Python para resumir pedidos|Summarizing orders in Python',
    'Una lista almacena observaciones en orden. Un diccionario asocia cada clave con un valor, por ejemplo una sede con su venta acumulada.|A list stores observations in order. A dictionary maps keys to values such as a branch and its running sales.',
    [
      'Recorre pares de sede e importe. Si la sede aún no existe, comienza en cero. Conserva los importes en céntimos enteros para evitar redondeos.|Loop over branch and amount pairs. Start at zero for new branches. Keep integer cents to avoid rounding.',
      'Compara la suma de los grupos con el total original antes de exportar.|Compare the sum of the groups with the source total before exporting.',
    ],
    'Lima acumula 3500 céntimos e Ica 500. El control valida un total de S/ 40.|Lima totals 3500 cents and Ica 500. The check confirms S/ 40 overall.',
    'Una clave escrita como LIMA formaría otro grupo. Normaliza los códigos y conserva una copia original.|A key spelled LIMA would create another group. Normalize codes and preserve the original.',
    {
      code: [
        'Python',
        `orders = [("Lima", 2500), ("Ica", 500), ("Lima", 1000)]
totals = {}
for city, amount in orders:
    totals[city] = totals.get(city, 0) + amount
assert sum(totals.values()) == 4000
print(totals)`,
      ],
    },
  ),
  py(
    'pandas',
    1,
    'Python pandas NumPy',
    'calidad',
    'pd np',
    'python faltantes eda',
    'Limpieza con pandas y NumPy|Cleaning with pandas and NumPy',
    'En pandas, un DataFrame es una tabla con filas y columnas. Cada columna tiene un tipo de dato, como texto o número. NumPy trabaja con arreglos y permite operar sobre muchas observaciones en un solo paso.|In pandas, a DataFrame is a table with rows and columns. Each column has a data type such as text or number. NumPy works with arrays and applies operations to many observations at once.',
    [
      'Convierte texto a números en una columna nueva. Marca las conversiones fallidas y aparta los registros para revisarlos.|Convert text to numbers in a new column. Flag failed conversions and separate those records for review.',
      'Multiplica unidades por precio solo en filas válidas. Registra la cobertura junto al total.|Multiply units by price only for valid rows. Report coverage with the total.',
    ],
    'Dos de tres filas aportan 20 + 15 = 35. Si la cantidad desconocida fuera 4, el total subiría a 63. La diferencia explica por qué importa informar las exclusiones.|Two of three rows contribute 20 + 15 = 35. If the unknown quantity were 4 the total would rise to 63. This illustrates why exclusions matter.',
    'Convertir errores en cero oculta faltantes. Valida también unidades, signo y separador decimal.|Turning errors into zero hides missing data. Check units, sign and decimal separators too.',
    {
      code: [
        'Python',
        `import pandas as pd
import numpy as np
df = pd.DataFrame({"raw":["2","?","3"],"price":[10,7,5]})
df["qty"] = pd.to_numeric(df.raw, errors="coerce")
valid = df.dropna(subset=["qty","price"])
print(len(valid), np.multiply(valid.qty, valid.price).sum())`,
      ],
      result: '2 filas · 35,0|2 rows · 35.0',
    },
  ),
  py(
    'graficar',
    1,
    'Python pandas Matplotlib Seaborn Plotly',
    'comunicar',
    'vis plot pd',
    'pandas graficos dispersion',
    'Distribuciones y gráficos en Python|Distributions and charts in Python',
    'Un gráfico de puntos conserva cada observación. Matplotlib controla los ejes, Seaborn relaciona variables con marcas y Plotly permite explorar con el cursor.|A dot plot preserves individual observations. Matplotlib controls axes, Seaborn maps variables to marks and Plotly supports hover exploration.',
    [
      'Compara tiempos por transportista con la misma escala. Etiqueta la unidad y revisa cuántas entregas hay por grupo.|Compare delivery times on one scale. Label the unit and check delivery counts per group.',
      'Para un reporte fijo exporta una figura. Para investigar fechas concretas añade detalles interactivos con Plotly y una tabla equivalente.|Export a figure for a fixed report. To investigate dates add interactive Plotly details and an equivalent table.',
    ],
    'A registra 2, 3 y 9 días y B registra 3, 4 y 5. Ambos promedian más de tres días. Solo A supera una semana.|A records 2, 3 and 9 days and B records 3, 4 and 5. Both average more than three days. Only A exceeds one week.',
    'Tres entregas por grupo sirven para investigar casos. Una muestra tan pequeña difícilmente representa el desempeño habitual.|Three deliveries per group help investigate cases. Such a small sample may poorly represent typical performance.',
    {
      code: [
        'Python',
        `import seaborn as sns
import matplotlib.pyplot as plt
ax = sns.stripplot(x=list("AAABBB"), y=[2,3,9,3,4,5], jitter=False)
ax.set(ylabel="Days", xlabel="Carrier", ylim=(0,10))
plt.show()`,
      ],
    },
  ),
  py(
    'api',
    2,
    'Python pandas API',
    'escalar',
    'api pd',
    'pandas etl linaje',
    'De una API al reporte automático|From API to automated report',
    'Una API ofrece datos mediante solicitudes. La paginación divide la respuesta en bloques que hay que reunir antes de publicar.|An API serves data through requests. Pagination splits results into batches that must be assembled before publication.',
    [
      'Acuerda la fecha de corte, los campos esperados y sus tipos. En producción usa tiempo límite, valida el estado HTTP y sigue el cursor de la respuesta hasta agotarlo.|Agree on a cutoff, expected fields and their data types. In production set a timeout, validate HTTP status and follow the response cursor until exhausted.',
      'Guarda el último lote completo. Reemplaza el reporte solo tras validar claves y totales. Programa el proceso y registra fallos y recuentos.|Keep the last complete batch. Replace the report only after checking keys and totals. Schedule the process and log failures and counts.',
    ],
    'Dos páginas se solapan en el pedido 2. En esta muestra local las copias coinciden y el reporte conserva tres pedidos por 60.|Two pages overlap at order 2. In this local sample the copies match and the report keeps three orders totaling 60.',
    'Si el mismo identificador llega con importes distintos, exige una versión o fecha fiable. Un reintento sin control puede publicar duplicados.|If the same ID has different amounts require a reliable version or timestamp. An uncontrolled retry may publish duplicates.',
    {
      code: [
        'Python',
        `pages = [[(1,10),(2,20)],[(2,20),(3,30)]]
orders = {}
for page in pages:
    for key, value in page:
        if key in orders and orders[key] != value:
            raise ValueError(key)
        orders[key] = value
print(len(orders), sum(orders.values()))`,
      ],
    },
  ),
  excel(
    'busquedas',
    0,
    'Excel',
    'ventas',
    'xlook xl',
    'tablas-dinamicas joins',
    'BUSCARX y sumas por criterio|XLOOKUP and conditional sums',
    'BUSCARX trae un atributo por clave. SUMAR.SI.CONJUNTO agrega importes de todas las filas que cumplen las condiciones.|XLOOKUP retrieves an attribute by key. SUMIFS adds amounts from all matching rows.',
    [
      'Escribe A, B y A en A2:A4 y 20, 15 y 10 en B2:B4. En D2:D3 escribe A y B con nombres Norte y Sur en E2:E3.|Enter A, B and A in A2:A4 and 20, 15 and 10 in B2:B4. Put A and B in D2:D3 with names Norte and Sur in E2:E3.',
      'Busca la sede de A2 en el catálogo y suma los pedidos de esa sede. En Excel moderno usa FILTRAR para devolver todas las filas coincidentes como matriz dinámica.|Look up the branch for A2 and add orders for that branch. In modern Excel use FILTER to spill all matching rows as a dynamic array.',
    ],
    'Las tres fórmulas en celdas separadas devuelven Norte, 30 y las dos filas de A. Reserva espacio para que la última se expanda.|In separate cells the three formulas return Norte, 30 and both A rows. Leave room for the last result to spill.',
    'BUSCARX devuelve la primera coincidencia por defecto. Comprueba unicidad y adapta el separador a la configuración regional.|XLOOKUP returns the first match by default. Check uniqueness and adapt separators to locale.',
    {
      code: [
        'Excel',
        `=BUSCARX(A2;D2:D3;E2:E3;"Revisar")
=SUMAR.SI.CONJUNTO(B2:B4;A2:A4;A2)
=FILTRAR(A2:B4;A2:A4=A2)`,
        `=XLOOKUP(A2,D2:D3,E2:E3,"Review")
=SUMIFS(B2:B4,A2:A4,A2)
=FILTER(A2:B4,A2:A4=A2)`,
      ],
    },
  ),
  excel(
    'tablas-dinamicas',
    1,
    'Excel Power-Query Power-Pivot',
    'ventas',
    'xl star',
    'busquedas estrella medidas',
    'Tablas dinámicas y Power Pivot|PivotTables and Power Pivot',
    'Una tabla dinámica resume filas al mover campos entre ejes. Power Pivot permite relacionar tablas y reutilizar medidas en el modelo de Excel.|A PivotTable summarizes rows by moving fields between axes. Power Pivot relates tables and reuses measures in the Excel model.',
    [
      'Convierte el rango en tabla. Importa con Power Query para repetir la limpieza al actualizar. Relaciona cada venta con un producto único.|Convert the range to a table. Import through Power Query to repeat cleanup on refresh. Link each sale to a unique product.',
      'Pon categoría en filas, mes en columnas y suma de ventas en valores. Conecta una segmentación a las tablas del panel y comprueba el total.|Place category in rows, month in columns and sum of sales in values. Connect a slicer to dashboard tables and check the total.',
    ],
    'Con ventas 30 y 70 de enero y 50 de febrero, el total es 150. Si ves 3, revisa si Excel está contando texto en lugar de sumar números.|January sales of 30 and 70 and February sales of 50 total 150. If you see 3, check whether Excel is counting text instead of summing numbers.',
    'La disponibilidad de Power Pivot depende de edición y plataforma. Revisa la fecha de actualización antes de distribuir el archivo.|Power Pivot availability depends on edition and platform. Check refresh time before distributing the workbook.',
  ),
  excel(
    'escenarios',
    1,
    'Excel',
    'finanzas',
    'xl fin',
    'busquedas finanzas api',
    'Escenarios y elección de herramienta|Scenarios and tool selection',
    'Un escenario recalcula un resultado al variar supuestos visibles. Permite discutir qué variable merece una estimación mejor.|A scenario recalculates an outcome as visible assumptions change. It identifies inputs worth estimating more carefully.',
    [
      'Separa precio, costo variable, unidades y costo fijo en celdas. Calcula (precio − costo unitario) × unidades − costo fijo.|Separate price, variable cost, units and fixed cost in cells. Compute (price − unit cost) × units − fixed cost.',
      'Prueba una tabla de datos con distintos volúmenes y precios. Automatiza la importación repetida en Power Query y conserva una hoja de control.|Test a data table with volumes and prices. Automate repeated imports in Power Query and keep a control sheet.',
    ],
    'Con precio 15, costo 9 y fijos de 600, vender 100 cubre costos. Vender 120 deja 120 si las demás condiciones se mantienen.|At price 15, cost 9 and fixed costs 600, selling 100 breaks even. Selling 120 leaves 120 if other conditions hold.',
    'Un cambio de precio puede alterar la demanda. Registra qué supuestos se movieron juntos.|A price change may shift demand. Record which assumptions varied together.',
    {
      table: [
        'Necesidad|Need',
        'Herramienta|Tool',
        'Ventaja|Benefit',
        ['Sensibilidad|Sensitivity', 'Excel', 'Supuestos visibles|Visible inputs'],
        ['Cruces frecuentes|Repeated joins', 'SQL', 'Cálculo en origen|Source processing'],
        ['Muchos archivos|Many files', 'Python', 'Pruebas repetibles|Repeatable tests'],
        ['Panel compartido|Shared dashboard', 'Power BI', 'Medidas comunes|Shared measures'],
      ],
    },
  ),
  bi(
    'estrella',
    0,
    'Power-BI Power-Pivot SQL',
    'calidad',
    'star pl',
    'integridad medidas almacen',
    'Modelo en estrella|Star schema',
    'Una tabla de hechos guarda eventos medibles. Las dimensiones describen quién, cuándo y qué. En estrella cada dimensión se conecta directamente con el hecho.|A fact table stores measurable events. Dimensions describe who, when and what. In a star each dimension connects directly to the fact.',
    [
      'Fija el grano en una línea de pedido. Guarda claves de producto y fecha, cantidad e importe de línea.|Set the grain to one order line. Store product and date keys, quantity and line amount.',
      'Comprueba claves únicas en cada dimensión. Usa relaciones de uno a muchos y prueba el filtro de una categoría.|Check unique dimension keys. Use one-to-many relationships and test a category filter.',
    ],
    'Dos líneas de 40 y 60 apuntan al mismo producto. Al seleccionar su familia el panel suma 100. Contar líneas daría dos aunque exista un solo pedido.|Two lines of 40 and 60 point to one product. Selecting its family yields 100. Counting lines gives two even if there is just one order.',
    'Mezclar presupuestos mensuales con líneas diarias repite metas. Conserva hechos separados y dimensiones compatibles.|Mixing monthly budgets with daily lines repeats targets. Keep separate facts and compatible dimensions.',
    { flow: ['Producto (1)|Product (1)', '→', 'Ventas (*)|Sales (*)', '←', 'Fecha (1)|Date (1)'] },
  ),
  bi(
    'power-query',
    1,
    'Power-BI Excel Power-Query M',
    'calidad',
    'm pl',
    'estrella faltantes linaje',
    'Power Query y lenguaje M|Power Query and the M language',
    'M es el lenguaje de Power Query. Permite encadenar pasos de limpieza, como convertir precios de texto a números. Los pasos se vuelven a ejecutar al actualizar la consulta, de forma manual o programada según el producto.|M is the language of Power Query. It connects cleaning steps such as converting text prices into numbers. The steps run again when the query is refreshed, manually or on a schedule depending on the product.',
    [
      'En una consulta en blanco abre el editor avanzado. let nombra cada paso y la expresión tras in elige el resultado.|Open the advanced editor on a blank query. let names each step and the expression after in selects the result.',
      'Indica el idioma de los números antes de convertir texto. Separa errores y conserva el valor original para revisar.|Specify number culture before converting text. Separate errors and keep original values for review.',
    ],
    'La consulta usa coma decimal. Convierte 12,50 en 12,5 y marca el guion con null. Cuenta los nulos antes de aceptar el lote.|The query uses a decimal comma. It turns 12,50 into 12.5 and marks the dash as null. Count nulls before accepting the batch.',
    'try puede ocultar fallos distintos. Revisa los errores originales. En fuentes compatibles verifica qué pasos se delegan al origen mediante query folding.|try can hide different failures. Inspect original errors. On supported sources check which steps run at the source via query folding.',
    {
      code: [
        'M',
        `let
  Input = #table({"Raw"}, { {"12,50"}, {"-"} }),
  Parsed = Table.AddColumn(Input, "Amount",
    each try Number.FromText([Raw], "es-ES")
         otherwise null, type nullable number)
in
  Parsed`,
      ],
    },
  ),
  bi(
    'medidas',
    1,
    'Power-BI DAX Power-Pivot',
    'ventas',
    'dax pl',
    'estrella tiempo ventas',
    'DAX y contexto de filtro|DAX and filter context',
    'DAX es el lenguaje de fórmulas de Power BI y Power Pivot. Una medida recalcula un indicador, como el margen, según los filtros de cada celda. En un modelo importado, una columna calculada se evalúa por fila al procesar los datos.|DAX is the formula language of Power BI and Power Pivot. Measures recalculate metrics such as margin under each cell’s filters. In an imported model, calculated columns are evaluated row by row during processing.',
    [
      'Crea una tabla Sales con columnas Revenue y Cost. Agrega filas (100,80) y (300,270). Define cada medida por separado.|Create Sales with Revenue and Cost columns. Add rows (100,80) and (300,270). Define each measure separately.',
      'La selección del usuario modifica el contexto de filtro. SUMX recorre las filas visibles y evalúa la resta en el contexto de cada fila.|A selection changes filter context. SUMX iterates visible rows and evaluates the difference in each row context.',
    ],
    'Los márgenes individuales son 20 % y 10 %. El total correcto divide 50 de beneficio entre 400 de ventas y devuelve 12,5 %.|Individual margins are 20% and 10%. The correct total divides 50 profit by 400 sales to return 12.5%.',
    'Promediar porcentajes daría 15 % y pesaría ambas ventas por igual. DIVIDE devuelve vacío por defecto si el denominador es cero.|Averaging percentages gives 15% and weights both sales equally. DIVIDE returns blank by default for a zero denominator.',
    {
      code: [
        'DAX',
        `Revenue total = SUM(Sales[Revenue])

Profit = SUMX(Sales, Sales[Revenue] - Sales[Cost])

Margin = DIVIDE([Profit], [Revenue total])`,
      ],
    },
  ),
  bi(
    'tiempo',
    2,
    'Power-BI DAX',
    'ventas',
    'dax pl',
    'medidas estrella pronostico',
    'Inteligencia temporal con CALCULATE|Time intelligence with CALCULATE',
    'CALCULATE evalúa una expresión en un contexto de filtro modificado. Cambiar las fechas permite comparar periodos equivalentes.|CALCULATE evaluates an expression in a modified filter context. Shifting dates lets you compare equivalent periods.',
    [
      'Relaciona Calendar[Date] con la fecha de venta. Usa un calendario diario continuo de años completos, con fechas únicas, y márcalo como tabla de fechas.|Relate Calendar[Date] to the sales date. Use a continuous daily calendar covering complete years with unique dates and mark it as a date table.',
      'Filtra por mes desde Calendar. Desplaza el conjunto seleccionado un año y calcula la variación sobre la base previa.|Filter by month from Calendar. Shift the selected set back one year and calculate change over the prior base.',
    ],
    'Con la medida Revenue total, enero de 120 frente a 100 del año previo produce 20 %. Si enero sigue abierto, compara hasta el mismo día.|With the Revenue total measure, January at 120 against 100 last year yields 20%. For an open January compare through the same day.',
    'Si faltan ventas del periodo actual, la medida devuelve un valor en blanco. Una base nula o cero también deja la tasa sin definir. Para un calendario fiscal de semanas compara periodos de negocio explícitos.|The measure returns a blank when current sales are missing or the previous base is missing or zero. For a week-based fiscal calendar match explicit business periods.',
    {
      code: [
        'DAX',
        `Prior year = CALCULATE([Revenue total],
  SAMEPERIODLASTYEAR('Calendar'[Date]))

Growth = IF(
  NOT ISBLANK([Revenue total]),
  DIVIDE([Revenue total] - [Prior year], [Prior year])
)`,
      ],
    },
  ),
  bi(
    'rls',
    2,
    'Power-BI DAX',
    'escalar',
    'rls pl',
    'estrella medidas linaje',
    'Power BI Service, RLS y actualización|Power BI Service, RLS and refresh',
    'RLS restringe filas según el rol del lector. La actualización determina hasta cuándo llegan los datos importados. Son controles independientes.|RLS restricts rows by viewer role. Refresh determines how recent imported data is. These controls are independent.',
    [
      'Crea un rol sobre la dimensión de tienda y prueba su propagación al hecho. Publica y asigna lectores en el servicio. Valida con una cuenta de lectura.|Create a role on the store dimension and test propagation to facts. Publish and assign readers in the service. Validate with a viewer account.',
      'Configura la conexión y, si hace falta, la puerta de enlace. Programa el refresco tras el cierre, verifica el historial y mide consultas antes de reducir columnas de alta cardinalidad.|Configure the connection and gateway if needed. Schedule refresh after close, check history and measure queries before removing high-cardinality columns.',
    ],
    'Una tienda tiene 40 de ventas y otra 60. El lector de la primera debería ver 40 incluso sin segmentadores. Confirma además la última fecha cargada.|One shop sold 40 and another 60. A viewer for the first should see 40 even without slicers. Also verify the latest loaded date.',
    'Prueba con el rol de lector. RLS no limita a administradores, miembros ni colaboradores del área de trabajo. Los permisos de varios roles RLS se suman.|Test with the Viewer role. RLS does not restrict workspace Admins, Members or Contributors. Multiple RLS roles grant combined access.',
  ),
  tab(
    'graficos',
    0,
    'Tableau Excel Power-BI Python',
    'comunicar',
    'tab vis',
    'narrativa graficar parametros',
    'Cómo elegir un gráfico|Choosing a chart',
    'La pregunta determina la representación. Comparar magnitudes requiere una escala común. Seguir una tendencia requiere respetar el orden temporal.|The question determines the display. Comparing magnitudes needs a common scale. Tracking a trend requires time order.',
    [
      'Identifica la variable y la comparación. En Tableau conecta una hoja, revisa tipos y coloca la dimensión en filas y la medida en columnas para comparar categorías.|Identify the variable and comparison. In Tableau connect a sheet, check types and place a dimension on rows and a measure on columns to compare categories.',
      'Ordena las barras, empieza en cero e indica unidades. En una serie muestra periodos faltantes y diferencia ceros de ausencias.|Sort bars, start at zero and show units. In a series show missing periods and distinguish zeros from gaps.',
    ],
    'Para comparar entregas tardías, 12 de 100 es 12 % y 8 de 40 es 20 %. Ordenar por tasa cambia qué sede revisar primero.|For late deliveries, 12 of 100 is 12% and 8 of 40 is 20%. Ranking by rate changes which branch to review first.',
    'Si la pregunta es carga de trabajo usa recuentos. Si es riesgo por envío usa tasas y muestra su base.|For workload use counts. For risk per shipment use rates and show their base.',
    {
      table: [
        'Pregunta|Question',
        'Gráfico|Chart',
        'Comprobar|Check',
        ['Comparar|Compare', 'Barras|Bars', 'Base cero|Zero baseline'],
        ['Evolución|Trend', 'Línea|Line', 'Intervalos|Intervals'],
        ['Relación|Relationship', 'Dispersión|Scatter', 'Atípicos|Outliers'],
        ['Distribución|Distribution', 'Histograma|Histogram', 'Ancho de clase|Bin width'],
      ],
    },
  ),
  tab(
    'parametros',
    1,
    'Tableau',
    'comunicar',
    'tab',
    'graficos lod narrativa',
    'Parámetros y paneles interactivos|Parameters and interactive dashboards',
    'Un parámetro aporta un valor elegido por el lector. Un filtro limita los datos visibles. Un campo calculado puede conectar ambos.|A parameter supplies a reader-selected value. A filter limits visible data. A calculated field can connect them.',
    [
      'Crea un parámetro numérico Target y un cálculo SUM([Sales]) >= [Target]. Arrastra el cálculo a color y añade texto para indicar cumplimiento.|Create a numeric Target parameter and a SUM([Sales]) >= [Target] calculation. Put the calculation on color and add text for attainment.',
      'En el dashboard usa la selección de una sede para filtrar el detalle. Configura qué ocurre al quitar la selección y muestra el umbral activo.|On the dashboard let a branch selection filter details. Define what clearing the selection does and show the current threshold.',
    ],
    'Una sede con ventas de 95 cumple una meta de 90 y deja de cumplir al elevarla a 100. Las ventas observadas siguen en 95.|A branch with 95 sales meets a target of 90 and misses one of 100. Observed sales remain 95.',
    'Crear el parámetro por sí solo no modifica la vista. Prueba el cálculo al pasar de una sede al total.|A parameter alone leaves the view unchanged. Test the calculation when moving from branch to total.',
  ),
  tab(
    'lod',
    2,
    'Tableau',
    'clientes',
    'lod tab',
    'parametros estrella cohortes',
    'Expresiones LOD y cálculos de tabla|LOD expressions and table calculations',
    'Una expresión de nivel de detalle (LOD) fija el grano de un cálculo. Un cálculo de tabla recorre marcas ya agregadas de la visualización.|A level of detail expression (LOD) sets calculation grain. A table calculation traverses already aggregated marks in a view.',
    [
      'Calcula la fecha mínima por cliente con FIXED. Compara el mes de cada compra con ese primer mes para distinguir altas y retornos.|Compute the earliest date per customer with FIXED. Compare each purchase month to that first month to separate acquisition and return.',
      'Para acumulados sobre meses mostrados usa RUNNING_SUM(SUM([Sales])). Configura la dirección por mes y reinicia por cliente.|For totals over displayed months use RUNNING_SUM(SUM([Sales])). Address by month and restart per customer.',
    ],
    'Un cliente compró en enero y marzo. Al ocultar enero con un filtro de dimensión ordinario, FIXED puede conservar enero. Si el filtro pasa a contexto, el mínimo pasa a marzo.|A customer bought in January and March. Hiding January with a regular dimension filter can preserve January in FIXED. Moving the filter to context shifts the minimum to March.',
    'Los filtros de fuente y contexto preceden a FIXED. Documenta si buscas la primera compra histórica o la primera visible.|Source and context filters precede FIXED. Document whether you need the historical or first visible purchase.',
    { code: ['Tableau', `{ FIXED [Customer ID] : MIN([Order Date]) }`] },
  ),
];
