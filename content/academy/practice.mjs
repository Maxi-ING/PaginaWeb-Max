import { pair } from './schema.mjs';

// Cada pregunta se entiende sin consultar el ejemplo de la lectura.
function card(summary, question, answer) {
  return { summary: pair(summary), question: pair(question), answer: pair(answer) };
}
export const practice = {
  consultas: card(
    'WHERE filtra filas antes de agrupar. HAVING filtra los grupos después del cálculo.|WHERE filters rows before grouping. HAVING filters groups after calculation.',
    'Quieres sedes con al menos tres pedidos pagados. ¿Dónde filtras el pago y dónde exiges tres pedidos?|You need stores with at least three paid orders. Where do you check payment and where do you require three orders?',
    'Con una fila por pedido, usa WHERE pagado = 1, agrupa por sede y aplica HAVING COUNT(*) >= 3. Así solo cuentas pagos válidos.|With one row per order, use WHERE paid = 1, group by store and apply HAVING COUNT(*) >= 3. Only paid orders count.',
  ),
  frecuentes: card(
    'Empieza por decidir qué representa cada fila del resultado. Eso te ayuda a elegir cómo filtrar, unir o sumar.|Decide what each output row represents before choosing how to filter, join or sum.',
    'Una fecha incluye la hora. ¿Qué límites capturan todo marzo sin incluir abril?|Timestamps include the time of day. Which bounds capture all of March without including April?',
    'Desde el 1 de marzo a medianoche inclusive hasta el 1 de abril a medianoche exclusivo. Así incluyes hasta la última fracción de segundo de marzo.|From midnight on March 1 inclusive to midnight on April 1 exclusive. This includes every fraction of the last second in March.',
  ),
  joins: card(
    'JOIN relaciona filas por una condición. UNION ALL coloca los resultados de una consulta debajo de otra.|JOIN matches rows using a condition. UNION ALL stacks one query result below another.',
    'Cruzas tres líneas de un pedido con dos pagos por el mismo número de pedido. ¿Cuántas filas salen y cómo evitas inflar la venta?|You join three order lines to two payments by order ID. How many rows result and how can you avoid overstating sales?',
    'Salen 3 × 2 = 6 filas. Suma las líneas y los pagos por pedido en consultas separadas antes de unir los totales.|You get 3 × 2 = 6 rows. Sum lines and payments separately by order before joining the totals.',
  ),
  ventanas: card(
    'Una función de ventana compara una fila con otras sin perder el detalle de cada una.|A window function compares a row with other rows while keeping each row visible.',
    'Tres productos venden 9, 9 y 6 unidades. ¿Qué puestos asigna DENSE_RANK de mayor a menor? ¿Y si solo puede ganar uno?|Three products sell 9, 9 and 6 units. What positions does descending DENSE_RANK assign? What if only one can win?',
    'Asigna 1, 1 y 2. Para elegir uno, usa ROW_NUMBER y añade un criterio de desempate estable, como el código único del producto.|It assigns 1, 1 and 2. For a single winner, use ROW_NUMBER with a stable tie-breaker such as a unique product code.',
  ),
  integridad: card(
    'Una transacción permite guardar juntos varios cambios o deshacerlos si falla un paso.|A transaction lets you save several changes together or undo them if a step fails.',
    'Ya descontaste existencias y falla el registro de la salida en la misma transacción. ¿Qué haces antes de confirmar?|You reduced stock and the movement log failed in the same transaction. What do you do before committing?',
    'Ejecuta ROLLBACK para deshacer el descuento. El saldo y el historial deben reflejar la misma operación.|Run ROLLBACK to undo the deduction. Stock and movement history must reflect the same operation.',
  ),
  rutinas: card(
    'Una vista reutiliza una consulta. Una función calcula un resultado y un procedimiento coordina una tarea.|A view reuses a query. A function computes a result and a procedure coordinates a task.',
    'Varios reportes necesitan la misma tasa con dos importes de entrada. ¿Qué objeto SQL elegirías y qué pasa si la base es cero?|Several reports need the same rate from two inputs. Which SQL object would you use and what if the base is zero?',
    'Una función que devuelva numerador / NULLIF(base, 0) con valores decimales. Con base cero devuelve NULL porque la tasa queda indefinida.|Use a function returning numerator / NULLIF(base, 0) with decimal inputs. A zero base returns NULL because the rate cannot be computed.',
  ),
  indices: card(
    'Un índice ayuda a localizar filas. El plan de ejecución muestra cómo el motor resuelve la consulta.|An index helps locate rows. An execution plan shows how the database handles the query.',
    'Una consulta lee casi toda una tabla. ¿Por qué podría ser razonable que el motor ignore un índice?|A query reads almost the entire table. Why might the engine reasonably ignore an index?',
    'Leer la tabla de una vez puede costar menos que buscar muchas filas por separado. Compara lecturas y tiempos con datos representativos.|One scan may cost less than many separate lookups. Compare reads and timings on representative data.',
  ),
  python: card(
    'Usa un diccionario para guardar un total por clave, como las ventas acumuladas de cada tienda.|Use a dictionary to track a total by key, such as cumulative sales for each store.',
    'Tras sumar 8 para Lima y 5 para LIMA, ves dos totales. ¿Por qué y cómo los reunirías?|After adding 8 for Lima and 5 for LIMA, you see two totals. Why and how would you combine them?',
    'Python distingue mayúsculas. Si es la misma sede, normaliza la clave con strip().upper() antes de sumar. El total será 13.|Python keys are case-sensitive. For the same store, normalize the key with strip().upper() before adding. The total is 13.',
  ),
  pandas: card(
    'Convierte y revisa los datos antes de calcular. Indica cuántas filas pudiste usar y cuáles faltan.|Convert and check data before calculating. Report how many rows you used and which are missing.',
    'Las cantidades son 2, «?» y 4 a S/ 5 cada unidad. ¿Qué puedes informar sin inventar cantidades?|Quantities are 2, “?” and 4 at S/ 5 per unit. What can you report without guessing?',
    'Un subtotal de S/ 30 para 2 de 3 filas. Conserva el dato inválido para revisarlo. El total completo sigue pendiente.|A subtotal of S/ 30 across 2 of 3 rows. Keep the invalid entry for review. The full total is still unknown.',
  ),
  graficar: card(
    'Mostrar cada observación ayuda a encontrar diferencias que un promedio puede ocultar.|Plotting individual observations reveals differences an average can hide.',
    'Dos rutas tardan 1, 1, 7 días y 3, 3, 3 días. ¿Qué oculta el promedio? ¿Cómo lo mostrarías?|Two routes take 1, 1, 7 days and 3, 3, 3 days. What does the mean hide? How would you show it?',
    'Las dos promedian 3 días, pero la primera varía más. Usa puntos por ruta en la misma escala y separa los puntos repetidos para que se vean.|Both average 3 days, but the first varies more. Plot each route on the same scale and offset repeated points so each is visible.',
  ),
  api: card(
    'Una API permite pedir datos a otro sistema. Si llegan en páginas, valida que estén completas antes de publicar.|An API lets you request data from another system. If results come in pages, check completeness before publishing.',
    'Dos páginas devuelven el pedido 42 con importes distintos. ¿Basta con conservar la última fila que llegó?|Two pages return order 42 with different amounts. Is it enough to keep the last row received?',
    'El orden de llegada puede diferir del orden de actualización. Comprueba la versión en origen o aparta el conflicto antes de publicar.|Arrival order may differ from update order. Check the source version or set the conflict aside before publishing.',
  ),
  busquedas: card(
    'BUSCARX encuentra un valor. SUMAR.SI.CONJUNTO suma todas las filas que cumplen las condiciones.|XLOOKUP finds a value. SUMIFS adds all rows meeting the conditions.',
    'Una tienda tiene ventas de 10, 15 y 20. BUSCARX devuelve 10. ¿Qué usarías para obtener el total?|A store has sales of 10, 15 and 20. XLOOKUP returns 10. What would return the total?',
    'SUMAR.SI.CONJUNTO con el código de tienda como criterio da 45. BUSCARX devuelve por defecto la primera coincidencia.|SUMIFS with the store code as the criterion gives 45. XLOOKUP returns the first match by default.',
  ),
  'tablas-dinamicas': card(
    'Una tabla dinámica resume muchos registros por categorías que puedes cambiar, como mes y tienda.|A pivot table summarizes records by categories you can rearrange, such as month and store.',
    'Para importes de 10, 15 y 25, la tabla dinámica muestra 3. ¿Qué revisarías primero?|For amounts of 10, 15 and 25, a pivot table shows 3. What would you check first?',
    'Revisa si Valores usa Recuento. Convierte los importes a números, actualiza la tabla y selecciona Suma. Esperas 50.|Check whether Values uses Count. Convert amounts to numbers, refresh the table and select Sum. Expect 50.',
  ),
  escenarios: card(
    'Un escenario muestra cómo cambia un resultado cuando modificas un supuesto, como el precio o el costo.|A scenario shows how changing an assumption, such as price or cost, affects an outcome.',
    'Vendes a 12, cada unidad cuesta 8 y los costos fijos son 200. ¿Cuántas unidades cubren los costos?|Price is 12, unit cost is 8 and fixed costs are 200. How many units cover costs?',
    'Cada unidad aporta 12 − 8 = 4. Con esos precios y costos, 200 / 4 = 50 unidades cubren todos los costos.|Each unit contributes 12 − 8 = 4. With those prices and costs, 200 / 4 = 50 units cover all costs.',
  ),
  estrella: card(
    'En un modelo en estrella, los eventos van en el centro y sus descripciones, como producto y fecha, en tablas conectadas.|In a star schema, events sit at the center and descriptions such as product and date live in connected tables.',
    'Copias una meta mensual de 500 en cada una de 20 ventas. ¿Qué error produce la suma y cómo lo previenes?|You copy a monthly target of 500 onto 20 sales. What does summing produce and how do you prevent the error?',
    'Da 10 000 en vez de 500. Guarda las metas en otra tabla con una fila por mes y compáralas con las ventas mensuales.|It yields 10,000 instead of 500. Store targets separately with one row per month and compare them to monthly sales.',
  ),
  'power-query': card(
    'Power Query repite una secuencia de limpieza cada vez que actualizas los datos. Esos pasos se escriben en M.|Power Query repeats a cleaning sequence whenever you refresh the data. Those steps are written in M.',
    'Una fuente usa coma decimal y otra usa punto. ¿Cómo evitas que 1,25 se interprete como 125?|One source uses decimal commas and another uses decimal points. How do you prevent 1,25 from becoming 125?',
    'Convierte cada columna con la configuración regional de su fuente antes de unirlas. Comprueba un valor conocido y revisa los errores.|Convert each column using its source locale before combining them. Check a known value and inspect errors.',
  ),
  medidas: card(
    'Una medida DAX recalcula el resultado según los filtros activos. El total usa todas las filas visibles.|A DAX measure recalculates using active filters. The total uses all visible rows.',
    'Una venta de 100 deja 30 y otra de 900 deja 90. ¿El margen conjunto es el promedio de 30 % y 10 %?|A sale of 100 earns 30 and one of 900 earns 90. Is overall margin the average of 30% and 10%?',
    'El margen es (30 + 90) / (100 + 900) = 12 %. Promediar los porcentajes daría 20 % y pesaría igual ventas de distinto tamaño.|Margin is (30 + 90) / (100 + 900) = 12%. Averaging percentages would give 20% and weight unequal sales equally.',
  ),
  tiempo: card(
    'Para medir crecimiento, compara periodos equivalentes. CALCULATE permite cambiar las fechas usadas por una medida.|Measure growth over comparable periods. CALCULATE can change the dates used by a measure.',
    'Solo tienes ventas hasta el 12 de junio. ¿Qué fechas usarías para comparar con el año anterior?|You only have sales through June 12. Which dates would you use for a year-over-year comparison?',
    'Del 1 al 12 de junio en ambos años. Limita primero el calendario al tramo cargado y después desplázalo un año atrás.|Use June 1–12 in both years. First limit the calendar to the available span, then shift it back one year.',
  ),
  rls: card(
    'La seguridad por filas (RLS) limita los datos que puede ver cada lector. La actualización determina qué tan recientes son.|Row-level security (RLS) limits what each viewer can see. Refresh determines how current the data is.',
    'Un lector ve solo su tienda, pero faltan las ventas de ayer. ¿Qué revisarías primero?|A viewer sees only their store, but yesterday’s sales are missing. What would you check first?',
    'Comprueba la fecha máxima en origen y el último refresco correcto del modelo importado. El filtro por tienda y la actualización son controles distintos.|Check the latest source date and the last successful refresh of the imported model. Store filtering and refresh are separate controls.',
  ),
  graficos: card(
    'Usa barras para comparar categorías y una línea para seguir cambios en el tiempo. Explica siempre la unidad.|Use bars to compare categories and a line to track change over time. Always label the unit.',
    'A tiene 10 retrasos de 200 envíos y B tiene 6 de 60. ¿Qué graficarías para comparar el riesgo por envío?|A has 10 delays in 200 shipments and B has 6 in 60. What would you chart to compare risk per shipment?',
    'Barras de tasas desde cero. A tiene 5 % y B 10 %. Muestra también las bases para explicar por qué el orden cambia frente al recuento.|Plot rates as bars from zero. A has 5% and B 10%. Show the denominators to explain why the ranking differs from counts.',
  ),
  parametros: card(
    'Un parámetro guarda un valor elegido por el lector. Conéctalo a un cálculo para que cambie la vista.|A parameter stores a value chosen by the reader. Connect it to a calculation to change the view.',
    'Subes la meta de 80 a 100 en Tableau, pero el indicador de cumplimiento sigue igual para ventas de 90. ¿Qué comprobarías?|You raise the Tableau target from 80 to 100, but the status for sales of 90 stays the same. What would you check?',
    'Revisa si el cálculo compara las ventas con el parámetro activo y si se usa en la vista. Con 90 se supera 80 y se queda por debajo de 100.|Check that the calculation compares sales with the active parameter and is used in the view. Sales of 90 exceed 80 and fall short of 100.',
  ),
  lod: card(
    'Una expresión FIXED de Tableau calcula un valor por las dimensiones que indiques, por ejemplo la primera fecha por cliente.|A Tableau FIXED expression computes a value for the dimensions you specify, such as the first date per customer.',
    'La primera compra fue en abril y la segunda en mayo. FIXED sigue mostrando abril al filtrar mayo. ¿Cómo calcularías la primera compra dentro de mayo?|The first purchase was in April and the second in May. FIXED still shows April when filtering to May. How would you find the first purchase within May?',
    'Convierte el filtro de mes en filtro de contexto. Tableau lo aplicará antes de calcular el mínimo por cliente con FIXED.|Make the month filter a context filter. Tableau applies it before FIXED calculates the minimum per customer.',
  ),
  dispersion: card(
    'La media usa todos los valores. La mediana depende de la posición central y cambia menos ante un extremo.|The mean uses every value. The median depends on the middle position and is less sensitive to extremes.',
    'Los tiempos son 2, 3, 4 y 31 minutos. ¿Qué medida describe mejor el centro sin dar tanto peso al retraso?|Times are 2, 3, 4 and 31 minutes. Which measure describes the center while limiting the delay’s influence?',
    'La mediana es (3 + 4) / 2 = 3,5 minutos. La media sube a 10. Señala también el caso de 31 para investigarlo.|The median is (3 + 4) / 2 = 3.5 minutes. The mean rises to 10. Flag the 31-minute case for investigation too.',
  ),
  muestreo: card(
    'Para estimar algo sobre un grupo, revisa quién podía entrar en la muestra y quién quedó fuera.|To estimate something about a group, check who could enter the sample and who was left out.',
    'Preguntas por la experiencia de todos los clientes, pero solo encuestas por la app. ¿Qué problema persiste aunque respondan miles?|You want all customers’ views but only survey app users. What issue remains even with thousands of replies?',
    'Quienes compran sin la app quedan fuera. Inclúyelos en la selección y revisa la participación por canal.|Customers who shop without the app are excluded. Include them in sampling and check response by channel.',
  ),
  intervalo: card(
    'Un intervalo de confianza expresa la incertidumbre al estimar, por ejemplo, el tiempo medio de todas las entregas.|A confidence interval expresses uncertainty when estimating a quantity such as the mean time of all deliveries.',
    'El intervalo de confianza del 95 % para la media es de 8 a 10 días. ¿Se espera que el 95 % de las entregas dure entre 8 y 10 días?|A 95% confidence interval for the mean is 8 to 10 days. Should 95% of individual deliveries take 8 to 10 days?',
    'El intervalo estima la media. Al repetir el muestreo bajo los supuestos, cerca del 95 % de los intervalos así construidos cubriría la media real. Para un envío usa predicción.|The interval estimates the mean. Under the assumptions, about 95% of intervals built this way over repeated samples would cover the true mean. Use prediction for a single delivery.',
  ),
  ab: card(
    'Una prueba A/B reparte al azar dos versiones y compara sus resultados con una regla definida de antemano.|An A/B test randomly assigns two versions and compares outcomes using a rule chosen in advance.',
    'El intervalo al 95 % para la diferencia B menos A va de −1 a +3 puntos porcentuales. ¿Puedes declarar ganadora a B?|The 95% interval for B minus A runs from −1 to +3 percentage points. Can you declare B the winner?',
    'El intervalo incluye cero y valores negativos. Los datos admiten tanto una mejora como una pérdida. Tampoco demuestran que las versiones sean iguales.|The interval includes zero and negative values. Both improvement and loss remain plausible. This also does not establish equivalence.',
  ),
  regresion: card(
    'Una regresión lineal estima un resultado a partir de otras variables. El residuo es lo observado menos lo estimado.|Linear regression estimates an outcome from other variables. The residual is observed minus predicted.',
    'El modelo estima 6 + 3 × paquetes en minutos. Para 4 paquetes se observaron 15 minutos. ¿Cuál es el residuo?|A model predicts 6 + 3 × packages in minutes. Four packages took 15 minutes. What is the residual?',
    'La estimación es 18 minutos. El residuo es 15 − 18 = −3 minutos. El modelo sobreestimó el tiempo.|The estimate is 18 minutes. The residual is 15 − 18 = −3 minutes. The model overestimated the time.',
  ),
  ventas: card(
    'Las ventas netas son el número de pedidos válidos por su ticket promedio. Revisa ambos para explicar un cambio.|Net sales equal valid orders times average order value. Check both to explain a change.',
    'Pasas de 50 pedidos de S/ 20 a 60 de S/ 18. ¿Por qué suben las ventas si baja el ticket?|You go from 50 orders averaging S/ 20 to 60 averaging S/ 18. Why do sales rise despite the lower average?',
    'El volumen compensa la caída del ticket. Pasas de S/ 1 000 a S/ 1 080, un 8 % más. Para hablar de rentabilidad faltan los costos.|Volume offsets the lower average. Sales rise from S/ 1,000 to S/ 1,080, up 8%. Profitability still depends on costs.',
  ),
  finanzas: card(
    'Una venta puede generar utilidad antes de que entre dinero. Separa cuándo vendes, cuándo cobras y cuándo pagas.|A sale can generate profit before cash arrives. Separate when you sell, collect and pay.',
    'Vendes a crédito por 500, pagas ahora el costo de 300 y aún no cobras. Sin otros movimientos, ¿qué cambia?|You sell on credit for 500, pay the cost of 300 now and have not collected yet. With no other transactions, what changes?',
    'La utilidad bruta es 500 − 300 = 200. La caja disminuye en 300 y hay 500 pendientes de cobro.|Gross profit is 500 − 300 = 200. Cash decreases by 300 and 500 remains receivable.',
  ),
  logistica: card(
    'Para evaluar entregas, revisa tanto la fecha prometida como la cantidad solicitada.|To assess deliveries, check both the promised date and the quantity ordered.',
    'Los pedidos salen a tiempo, pero faltan productos. ¿Qué registro compararías antes de cambiar de transportista?|Orders leave on time but items are missing. What would you compare before changing carriers?',
    'Compara cantidades pedidas, preparadas y entregadas por producto. Así puedes ubicar si el faltante apareció antes o después del despacho.|Compare ordered, picked and delivered quantities by product to locate whether the shortage appeared before or after dispatch.',
  ),
  clientes: card(
    'Para medir retención, sigue al mismo grupo en el tiempo y define qué significa seguir activo.|To measure retention, follow the same group over time and define what counts as active.',
    'Este mes compran 70 personas, 50 por primera vez. De los 20 restantes, 15 compraron el mes pasado. ¿Cuántas retuviste de ese mes?|This month 70 people buy, 50 for the first time. Of the other 20, 15 bought last month. How many did you retain from last month?',
    'Retuviste a 15. Los otros 5 regresaron tras una pausa. Para obtener la tasa necesitas saber cuántos compraron el mes pasado.|You retained 15. The other 5 returned after a break. To get the rate, you need last month’s total buyers.',
  ),
  minto: card(
    'Abre con la recomendación, explica las razones y respáldalas con datos. Ese es el orden de la pirámide de Minto.|Lead with the recommendation, explain the reasons and support them with data. That is the Minto Pyramid order.',
    'De 30 quejas, 24 son por embalaje. Si propones revisar el empaque, ¿cómo abrirías la reunión y qué evidencia darías?|Of 30 complaints, 24 concern packaging. If you propose inspecting packaging, how would you open the meeting and support the proposal?',
    '«Revisemos el empaque primero. Concentra la mayoría de quejas, 24 de 30 (80 %)». Luego explica cómo investigarías el problema.|“Let’s inspect packaging first. It accounts for most complaints, 24 of 30 (80%).” Then explain how you would investigate.',
  ),
  mece: card(
    'Al dividir casos en grupos, comprueba que cada caso entre una sola vez y ninguno quede fuera.|When splitting cases into groups, check that each case belongs once and none are left out.',
    'Clasificas pedidos en «comprados por web» y «recogidos en tienda». ¿Dónde falla la división?|You split orders into “bought online” and “picked up in store.” What goes wrong?',
    'Una compra web puede retirarse en tienda. Usa un solo criterio, como canal de compra, e incluye todos los canales y los casos sin dato.|An online order can be picked up in store. Use one criterion such as purchase channel and include every channel plus unknowns.',
  ),
  'crisp-dm': card(
    'CRISP-DM guía un proyecto desde la pregunta de negocio hasta el uso del resultado. Puedes volver a una fase anterior.|CRISP-DM guides a project from a business question to use of the result. You can revisit earlier phases.',
    'Un modelo acierta, pero el informe llega después del cierre de pedidos. ¿Qué revisarías antes de ajustar el modelo?|A model is accurate but the report arrives after orders close. What would you review before tuning it?',
    'Vuelve al objetivo de negocio. Define a qué hora se decide y qué datos existen entonces. Evalúa el modelo con ese límite.|Revisit the business objective. Specify when the decision is made and which data are available then. Evaluate using that cutoff.',
  ),
  eda: card(
    'Antes de explicar un patrón, explora qué representa cada fila, qué falta y qué valores se salen de lo habitual.|Before explaining a pattern, explore what each row represents, what is missing and which values look unusual.',
    'Un archivo tiene 150 filas y 100 números de pedido distintos. ¿Borrarías las 50 filas adicionales?|A file has 150 rows and 100 distinct order IDs. Would you delete the 50 additional rows?',
    'Primero examina un pedido repetido. Sus filas podrían ser productos diferentes. Comprueba la clave de línea antes de eliminar registros.|Inspect a repeated order first. Its rows could represent different products. Check the line key before removing records.',
  ),
  pareto: card(
    'Ordena los problemas por su impacto y suma sus aportes para decidir por dónde empezar.|Rank issues by impact and add their contributions to decide where to begin.',
    'Hay 40 fallos de S/ 2 y 10 de S/ 15. Si priorizas el costo total, ¿qué grupo investigas primero?|There are 40 failures costing S/ 2 each and 10 costing S/ 15 each. If total cost matters, which group comes first?',
    'El segundo cuesta S/ 150 frente a S/ 80 del primero. La prioridad cambia al ordenar por costo en vez de frecuencia.|The second costs S/ 150 versus S/ 80 for the first. Ranking by cost changes the priority compared with frequency.',
  ),
  rfm: card(
    'RFM resume cuándo compró alguien por última vez, cuántos pedidos hizo y cuánto gastó en el periodo.|RFM summarizes how recently someone bought, how many orders they placed and how much they spent in the period.',
    'Al 10 de mayo, un cliente lleva dos pedidos de mayo, de 30 y 45. El último fue el día 7. ¿Cuáles son sus tres valores RFM de mayo?|As of May 10, a customer has two May orders for 30 and 45. The last was on May 7. What are the three May RFM values?',
    'Recencia de 3 días, frecuencia de 2 pedidos y valor monetario de 75. Son valores observados antes de asignar puntuaciones.|Recency is 3 days, frequency is 2 orders and monetary value is 75. These are raw values before scoring.',
  ),
  cohortes: card(
    'Compara grupos que empezaron en fechas distintas cuando llevan el mismo tiempo como clientes.|Compare groups that started at different dates at the same point in their customer lifetime.',
    'Al cierre de abril, ¿en qué mes compararías la primera recompra mensual de las altas de febrero y marzo?|At the end of April, which months would you use to compare repeat purchases in the month after February and March sign-ups?',
    'Mide en marzo a quienes se registraron en febrero y en abril a quienes entraron en marzo. Divide cada recuento de compradores por el tamaño inicial de su grupo.|Measure February sign-ups in March and March sign-ups in April. Divide each buyer count by its original group size.',
  ),
  causa: card(
    'Busca dónde empieza el problema y contrasta posibles causas con registros y pruebas pequeñas.|Find where the problem starts and check possible causes against records and small tests.',
    'Se retrasan los envíos. ¿Cómo distinguirías una demora en almacén de otra en transporte?|Shipments are late. How would you distinguish a warehouse delay from a transit delay?',
    'Compara las horas de preparación, salida y entrega con las previstas. Localiza la primera desviación y prueba una corrección en esa etapa.|Compare actual picking, dispatch and delivery times with planned times. Identify the first deviation and test a change at that stage.',
  ),
  narrativa: card(
    'Una historia con datos explica qué cambió, por qué importa y qué decisión conviene evaluar.|A data story explains what changed, why it matters and what decision to consider.',
    'Las devoluciones pasan de 4 % a 7 % tras un cambio de proveedor. ¿Cómo lo comunicarías sin asumir la causa?|Returns rise from 4% to 7% after a supplier change. How would you report this without assuming a cause?',
    '«Las devoluciones subieron 3 puntos porcentuales. Comparemos motivos y productos por proveedor antes de decidir». Separa la observación de la hipótesis.|“Returns rose 3 percentage points. Let’s compare reasons and products by supplier before deciding.” Separate the observation from the hypothesis.',
  ),
  faltantes: card(
    'Un dato ausente, uno repetido y uno inusual requieren comprobaciones diferentes. Conserva el registro original.|Missing, repeated and unusual values require different checks. Keep the original record.',
    'Los importes son 12, 18 y un valor ausente. ¿Cómo cambia la media si sustituyes el ausente por cero?|Amounts are 12, 18 and a missing value. What happens to the mean if you replace the missing value with zero?',
    'La media de los dos observados es 15. Con cero pasa a 10. Solo usa cero si sabes que el importe fue realmente cero.|The mean of the two observed values is 15. With zero it becomes 10. Use zero only if the amount was known to be zero.',
  ),
  linaje: card(
    'El diccionario explica qué significa un dato. El linaje permite seguirlo desde su origen hasta el informe.|A dictionary explains what a value means. Lineage lets you trace it from source to report.',
    'Un pedido figura por 80 en el sistema y por 72 en el panel. ¿Qué consultarías para aclarar la diferencia?|An order shows 80 in the source and 72 on the dashboard. What would you check to explain the difference?',
    'Revisa la definición de cada importe y sigue el mismo pedido por las transformaciones. Comprueba dónde se restaron 8 y según qué regla.|Check each amount’s definition and trace the same order through transformations. Find where 8 was deducted and under which rule.',
  ),
  gobierno: card(
    'Define quién responde por cada dato, para qué se usa y quién necesita verlo.|Define who owns each data item, what it is used for and who needs to see it.',
    'Para comparar ventas por sede, ¿hace falta incluir nombres de clientes en el informe?|Do you need customer names in a report comparing sales across stores?',
    'Bastan totales por sede para esa comparación. Revisa si los grupos pequeños podrían identificar a alguien y limita el acceso al detalle.|Store totals suffice for this comparison. Check whether small groups could identify anyone and limit access to details.',
  ),
  roles: card(
    'La pregunta orienta el trabajo del equipo. Preparar datos, explicar un cambio, vigilarlo y anticiparlo son tareas diferentes.|The question guides the team. Preparing data, explaining change, monitoring it and forecasting it are different tasks.',
    '¿Qué entregables separarías si te piden explicar una caída y vigilar si vuelve a ocurrir?|What deliverables would you separate if asked to explain a decline and watch for it happening again?',
    'Un análisis de la caída por segmento y periodo, y un reporte periódico con la misma definición del indicador. Pueden colaborar análisis y BI.|A breakdown of the decline by segment and period, plus a recurring report using the same metric definition. Analytics and BI can collaborate.',
  ),
  etl: card(
    'ETL transforma los datos antes de cargarlos en el destino final. ELT los carga primero y los transforma allí.|ETL transforms data before loading it into the final destination. ELT loads first and transforms there.',
    'Cargas archivos originales en el almacén y después limpias las tablas con SQL. ¿Es ETL o ELT? ¿Qué pasa si repites el lote?|You load raw files into the warehouse and then clean tables with SQL. Is this ETL or ELT? What if the batch runs twice?',
    'Es ELT porque la carga precede a la transformación. Usa una clave y una regla de actualización para que repetir el lote no duplique ventas.|It is ELT because loading precedes transformation. Use a key and an update rule so rerunning the batch does not duplicate sales.',
  ),
  almacen: card(
    'Un lago conserva archivos variados. Un almacén organiza datos para análisis y un mart se centra en las necesidades de un área.|A lake holds diverse files. A warehouse organizes data for analysis and a mart serves a specific team.',
    'Ventas solo necesita totales diarios por tienda. ¿Qué le ofrecerías sin perder el detalle original?|Sales only needs daily totals by store. What would you provide while keeping the original detail?',
    'Un mart de ventas por tienda y día. Conserva el detalle disponible en origen y comprueba que los totales coincidan.|A sales mart by store and day. Keep source detail available and verify the totals agree.',
  ),
  spark: card(
    'Spark reparte datos en partes para trabajar en paralelo. Una parte demasiado grande puede retrasar todo el proceso.|Spark splits data for parallel processing. One oversized partition can delay the entire job.',
    'Casi todas las tareas duran un minuto y una tarda veinte al agrupar por sede. ¿Qué investigarías?|Most tasks take one minute and one takes twenty when grouping by store. What would you investigate?',
    'Compara filas y bytes por partición. Una sede con gran parte del volumen puede concentrar el trabajo en una sola tarea.|Compare rows and bytes per partition. One high-volume store may concentrate much of the work in one task.',
  ),
  databricks: card(
    'En la arquitectura medallón, bronce conserva el original, plata depura los datos y oro presenta resultados para el negocio.|In the medallion pattern, bronze keeps raw data, silver cleans it and gold serves business results.',
    'Tienes 70 eventos, con 4 copias adicionales confirmadas. ¿Qué esperas en bronce, plata y un resumen de oro por sede?|You have 70 events with 4 confirmed extra copies. What do you expect in bronze, silver and a gold summary by store?',
    'Bronce conserva 70 registros y plata deja 66 eventos únicos. Los recuentos de oro deben sumar 66 si cada evento pertenece a una sede.|Bronze retains 70 records and silver holds 66 unique events. Gold counts should sum to 66 if each event belongs to one store.',
  ),
  snowflake: card(
    'En Snowflake, un almacén virtual aporta recursos para ejecutar consultas. Los datos se almacenan por separado.|In Snowflake, a virtual warehouse provides resources to run queries. Data is stored separately.',
    'Una consulta tarda 60 segundos, 52 en cola. ¿Dónde buscarías primero la demora?|A query takes 60 seconds including 52 waiting in a queue. Where would you look first?',
    'Examina cuántas consultas compiten a esa hora y la disponibilidad del almacén virtual. Optimizar solo los 8 segundos restantes tendría un efecto limitado.|Check competing queries and virtual warehouse availability at that time. Optimizing only the remaining 8 seconds would have limited impact.',
  ),
  fabric: card(
    'OneLake permite compartir datos en Fabric. Para comparar informes también hay que compartir las reglas de cálculo.|OneLake supports shared data in Fabric. Comparable reports also need shared calculation rules.',
    'Dos equipos usan la misma tabla de OneLake y publican ventas diferentes. ¿Qué compararías?|Two teams use the same OneLake table but report different sales. What would you compare?',
    'Verifica filtros, fechas y tratamiento de devoluciones. Una medida compartida en el modelo semántico permite aplicar la misma definición.|Check filters, dates and how returns are treated. A shared measure in the semantic model lets both teams apply the same definition.',
  ),
  prediccion: card(
    'Estimar una cantidad, predecir una categoría y descubrir grupos son tres problemas distintos de aprendizaje automático.|Estimating a quantity, predicting a category and discovering groups are three different machine learning tasks.',
    '¿Cómo plantearías estimar los minutos de entrega, anticipar un retraso sí o no y descubrir tipos de ruta sin etiquetas?|How would you approach estimating delivery minutes, predicting a yes/no delay and finding route types without labels?',
    'Regresión para minutos, clasificación para el retraso y agrupamiento para descubrir rutas similares sin categorías previas.|Use regression for minutes, classification for delays and clustering to find similar routes without predefined categories.',
  ),
  clasificacion: card(
    'La precisión pregunta cuántas alertas acertaron. La sensibilidad pregunta cuántos casos reales detectaste.|Precision asks how many alerts were correct. Recall asks how many actual cases you found.',
    'De 10 alertas, 8 eran casos reales. Hubo 20 casos reales en total. ¿Qué precisión y sensibilidad obtuviste?|Of 10 alerts, 8 were true cases. There were 20 actual cases in total. What were precision and recall?',
    'Precisión = 8 / 10 = 80 %. Sensibilidad = 8 / 20 = 40 %. Se escaparon 12 casos reales.|Precision = 8 / 10 = 80%. Recall = 8 / 20 = 40%. You missed 12 actual cases.',
  ),
  clustering: card(
    'K-means agrupa casos por cercanía y recalcula el centro de cada grupo como su promedio.|K-means groups cases by proximity and recalculates each group center as its average.',
    'Agrupas clientes por pedidos de 1 a 8 y gasto de 100 a 9 000. ¿Por qué podría dominar el gasto?|You cluster customers by orders ranging from 1 to 8 and spending from 100 to 9,000. Why might spending dominate?',
    'Su escala aporta distancias mucho mayores. Prueba estandarizar las variables y comprueba que los grupos sigan siendo útiles.|Its scale contributes much larger distances. Try standardizing features and check whether the groups remain useful.',
  ),
  sobreajuste: card(
    'Un modelo sobreajustado falla con datos nuevos. Hay fuga de información si aprende con pistas que aún no existirían al usarlo.|An overfit model generalizes poorly. Leakage occurs when training uses clues that would be unavailable at prediction time.',
    'Quieres predecir al despacho si habrá demora. El modelo usa la hora real de entrega y casi nunca falla. ¿Qué problema hay?|At dispatch you want to predict delays. The model uses actual arrival time and rarely misses. What is wrong?',
    'Hay fuga de información. Quita la hora real de entrega y cualquier dato derivado de ella. Evalúa con envíos posteriores usando solo lo conocido al salir.|This is leakage. Remove actual arrival time and its derivatives. Test on later shipments using only information known at dispatch.',
  ),
  pronostico: card(
    'Para probar un pronóstico, simula que estás en el pasado y calcula el error con datos que aún no habrías visto.|To test a forecast, simulate being in the past and measure errors on data you would not yet have seen.',
    'Pronosticas 10 y 15 unidades, pero observas 13 y 14. ¿Cuál es el error absoluto medio y por qué no se cancelan los errores?|You forecast 10 and 15 units but observe 13 and 14. What is the mean absolute error and why do errors not cancel?',
    'Las distancias son 3 y 1. El promedio es (3 + 1) / 2 = 2 unidades. El valor absoluto elimina el signo antes de promediar.|The distances are 3 and 1. Their mean is (3 + 1) / 2 = 2 units. Absolute values remove signs before averaging.',
  ),
  'power-apps': card(
    'Con Power Apps puedes crear un formulario que valida y guarda datos, como el recuento de un producto.|Power Apps can create a form to validate and save data such as a product count.',
    'Un operario deja el recuento vacío y otro registra cero. ¿Qué debería guardar el formulario y por qué?|One worker leaves a count blank and another enters zero. What should the form save and why?',
    'Guarda el cero porque indica que se contó y no había unidades. Pide completar el campo vacío y confirma solo al guardar correctamente.|Save zero because someone counted and found no units. Request the missing count and confirm only after a successful save.',
  ),
  'power-automate': card(
    'Power Automate inicia acciones a partir de un evento y usa condiciones para decidir qué hacer después.|Power Automate starts actions from an event and uses conditions to decide what happens next.',
    'La regla pide aprobación si la diferencia absoluta es de 5 o más. Se esperan 20 y se cuentan 25. ¿Se solicita aprobación?|Approval is required for an absolute difference of 5 or more. You expect 20 and count 25. Is approval requested?',
    'Sí. La diferencia es 5 y el límite está incluido. Con 15 también se pediría aprobación porque el valor absoluto ignora el signo.|Yes. The difference is 5 and the threshold is inclusive. Counting 15 would also trigger approval because absolute value ignores the sign.',
  ),
  llm: card(
    'Un modelo de lenguaje puede redactar un resumen. Verifica los cálculos y distingue los hechos de las posibles causas.|A language model can draft a summary. Check calculations and distinguish facts from possible causes.',
    'Con solo dos cifras, 80 y 100 pedidos, la IA dice que una campaña elevó los pedidos un 20 %. ¿Qué corregirías?|Given only 80 and 100 orders, AI claims a campaign increased orders by 20%. What would you correct?',
    'El aumento es (100 − 80) / 80 = 25 %. Los dos totales no bastan para atribuirlo a la campaña.|Growth is (100 − 80) / 80 = 25%. The two totals alone cannot establish that the campaign caused it.',
  ),
  prompts: card(
    'Una instrucción útil para la IA indica la tarea, los datos disponibles, los límites y el formato esperado.|A useful AI prompt states the task, available data, limits and expected format.',
    'Quieres un resumen de inventario, pero puede faltar el recuento. ¿Qué instrucción añadirías y cómo la probarías?|You need an inventory summary but the count may be missing. What instruction would you add and how would you test it?',
    '«Si falta el recuento, solicítalo antes de calcular». Prueba un campo vacío y un cero. Solo el primero debe generar una solicitud.|“If the count is missing, request it before calculating.” Test a blank and a zero. Only the blank should trigger a request.',
  ),
  agentes: card(
    'Un agente de IA puede consultar herramientas y proponer acciones. Define qué decisiones requieren aprobación humana.|An AI agent can use tools and propose actions. Define which decisions require human approval.',
    'El agente encuentra dos recuentos incompatibles para la misma incidencia. ¿Qué debería hacer antes de proponer un ajuste?|An agent finds conflicting counts for the same incident. What should it do before proposing an adjustment?',
    'Citar ambos registros, señalar la discrepancia y pedir una verificación humana. Mantén el inventario sin cambios hasta resolverla.|Cite both records, flag the discrepancy and request human verification. Keep inventory unchanged until it is resolved.',
  ),
};

// Las definiciones cortas y las fórmulas ya están en Temas.
function check(question, answer) {
  return { question: pair(question), answer: pair(answer) };
}
Object.assign(practice, {
  kpi: check(
    '¿Qué significa KPI? Si el objetivo es entregar a tiempo, ¿elegirías visitas web o porcentaje de entregas puntuales?|What does KPI stand for? To track on-time delivery, would you use website visits or the percentage of on-time deliveries?',
    'Key Performance Indicator significa indicador clave de desempeño. La tasa de entregas puntuales mide directamente el objetivo. Compárala con la meta del periodo.|Key Performance Indicator. The on-time delivery rate directly tracks the objective. Compare it to the target for that period.',
  ),
  'data-analyst': check(
    'Las ventas bajaron. ¿Qué dos componentes podría comparar un analista de datos antes de sugerir una causa?|Sales fell. Which two components could a data analyst compare before suggesting a cause?',
    'Pedidos válidos y ticket promedio en periodos equivalentes. Así distingue si hubo menos compras, menor gasto por pedido o ambos.|Compare valid orders and average order value over equivalent periods to separate fewer purchases from lower spending per order or both.',
  ),
  bi: check(
    'Dos sedes informan cifras distintas para el mismo mes. ¿Qué aportaría un sistema de BI?|Two stores report conflicting figures for the same month. How could BI help?',
    'Unificar fuentes, fechas de corte y reglas de cálculo para que ambas consulten indicadores comparables.|Align sources, cutoff dates and calculation rules so both stores use comparable indicators.',
  ),
  metrica: check(
    'Un equipo registra 20 métricas. ¿Qué hace que una de ellas sea un KPI?|A team tracks 20 metrics. What makes one of them a KPI?',
    'Que se elija para seguir un objetivo prioritario. Por ejemplo, para reducir demoras, vigila la proporción de entregas tardías.|It is chosen to track a priority objective. For example, to reduce delays, monitor the share of late deliveries.',
  ),
  analisis: check(
    'Te piden «analiza las ventas». ¿Cómo conviertes ese pedido en una pregunta verificable?|You are asked to “analyze sales.” How could you make the question testable?',
    'Por ejemplo, «¿en qué tiendas bajaron las ventas netas de mayo frente a abril?». Define indicador, grupo y periodos antes de calcular.|For example, “Which stores had lower net sales in May than in April?” Define the measure, groups and periods before calculating.',
  ),
  dashboard: check(
    'Un supervisor necesita detectar tiendas con retrasos cada mañana. ¿Qué pondrías en su panel?|A supervisor needs to spot delivery delays by store every morning. What belongs on the dashboard?',
    'La tasa de retrasos por tienda, su base, la meta y la hora de actualización. El detalle debe permitir investigar los pedidos afectados.|Show delay rate by store, order counts, target and refresh time. Provide detail to investigate affected orders.',
  ),
  'bi-analyst': check(
    'Cada lunes se recalcula a mano la misma tasa con criterios diferentes. ¿Qué entregaría un analista de BI?|Every Monday the same rate is manually calculated with different rules. What could a BI analyst deliver?',
    'Una medida compartida, un panel con actualización programada y una validación contra el origen. Así se mantiene una sola definición.|A shared measure, a scheduled dashboard refresh and a check against the source help maintain a single definition.',
  ),
  'business-analyst': check(
    'Antes de automatizar devoluciones, ¿qué aclararía un analista de negocio con el equipo?|Before automating returns, what would a business analyst clarify with the team?',
    'Quién solicita y aprueba, qué excepciones existen y cómo reconocer un trámite correcto. Esas reglas guían la automatización.|Who requests and approves, what exceptions exist and how to recognize a valid return. These rules guide automation.',
  ),
  'data-engineer': check(
    'El reporte llega incompleto porque faltó un archivo de una sede. ¿Qué control podría implementar ingeniería de datos?|A report is incomplete because a store file is missing. What check could a data engineer implement?',
    'Validar los archivos esperados antes de publicar, registrar el faltante y reintentar la carga sin duplicar filas.|Check expected files before publishing, log missing inputs and retry the load without duplicating rows.',
  ),
  'data-scientist': check(
    'Un equipo quiere anticipar qué pedidos llegarán tarde. ¿Cómo evaluaría un científico de datos si el modelo aporta valor?|A team wants to anticipate late orders. How could a data scientist test whether a model helps?',
    'Compararía sus predicciones con una regla simple en pedidos posteriores, midiendo retrasos detectados y falsas alarmas.|Compare predictions with a simple rule on later orders, measuring delays caught and false alarms.',
  ),
  puntos: check(
    'Una tasa sube de 20 % a 25 %. ¿Cuánto crece en puntos porcentuales y en términos relativos?|A rate goes from 20% to 25%. How much did it increase in percentage points and in relative terms?',
    'Sube 25 − 20 = 5 puntos porcentuales. El aumento relativo es 5 / 20 = 25 %.|It rises by 25 − 20 = 5 percentage points. Relative growth is 5 / 20 = 25%.',
  ),
  meta: check(
    'El objetivo es reducir retrasos. ¿Cómo escribirías una meta que puedas comprobar?|The objective is fewer delays. How would you write a verifiable target?',
    'Por ejemplo, «bajar del 12 % al 8 % de pedidos tardíos al cierre de junio». Incluye indicador, valor deseado y plazo.|For example, “Reduce late orders from 12% to 8% by the end of June.” Include a measure, target value and deadline.',
  ),
  grano: check(
    'Cada fila representa un producto dentro de un pedido. ¿Qué contarías para saber cuántos pedidos hubo?|Each row represents a product in an order. What would you count to find the number of orders?',
    'Cuenta identificadores de pedido distintos. Contar filas mediría líneas de producto.|Count distinct order IDs. Counting rows would measure product lines.',
  ),
  claves: check(
    'Un cliente puede hacer varios pedidos. ¿En qué tabla puede repetirse su identificador y por qué?|One customer can place many orders. In which table can the customer ID repeat and why?',
    'En pedidos, como clave foránea. En clientes, si es la clave primaria, identifica una única fila.|In orders as a foreign key. In customers, if it is the primary key, it identifies a single row.',
  ),
  muestra: check(
    'Quieres conocer la satisfacción de los 900 clientes de abril y entrevistas a 90. ¿Cuál es la población y cuál es la muestra?|You want to study satisfaction among all 900 April customers and interview 90. What are the population and sample?',
    'La población son los 900 y la muestra son los 90 entrevistados. Revisa cómo se eligieron antes de generalizar.|The population is all 900 and the sample is the 90 interviewed. Check selection before generalizing.',
  ),
  causalidad: check(
    'Suben a la vez las ventas de helados y las de ventiladores. ¿Qué explicación alternativa investigarías antes de afirmar causalidad?|Ice cream and fan sales rise together. What alternative explanation would you check before claiming causation?',
    'La temperatura podría impulsar ambas ventas. La asociación por sí sola no demuestra que una compra cause la otra.|Temperature may drive both. Association alone does not establish that one purchase causes the other.',
  ),
  conversion: check(
    'De 200 visitantes, 30 personas hacen 40 pedidos. ¿Cuál es la conversión por visitante?|Among 200 visitors, 30 people place 40 orders. What is the visitor conversion rate?',
    '30 / 200 = 15 %. Cuenta a cada comprador una vez porque la unidad es la persona.|30 / 200 = 15%. Count each buyer once because the unit is a person.',
  ),
  'metric-0': check('S/ 600 en 20 pedidos con 35 líneas. ¿Cuál es el ticket promedio?|S/ 600 across 20 orders with 35 lines. What is average order value?', 'S/ 600 / 20 = S/ 30. Cada pedido cuenta una vez.|S/ 600 / 20 = S/ 30. Each order counts once.'),
  'metric-1': check('Las ventas pasan de 500 a 450. ¿Cuál es el crecimiento relativo?|Sales go from 500 to 450. What is the relative growth rate?', '450 / 500 − 1 = −10 %. La base es el periodo inicial.|450 / 500 − 1 = −10%. The starting period is the baseline.'),
  'metric-2': check('Ventas netas de 800 y costo de venta de 600. ¿Cuál es el margen bruto porcentual?|Net sales are 800 and cost of goods sold is 600. What is the gross margin percentage?', '(800 − 600) / 800 = 25 %. La base son las ventas netas.|(800 − 600) / 800 = 25%. The denominator is net sales.'),
  'metric-3': check('La meta es vender 400 unidades y vendes 360. ¿Qué porcentaje cumpliste?|Your target is 400 units and you sell 360. What percentage did you achieve?', '360 / 400 = 90 %. Faltan 40 unidades para la meta.|360 / 400 = 90%. You are 40 units short.'),
  'metric-4': check('Activo corriente de 900 y pasivo corriente de 600. ¿Cuál es la razón corriente?|Current assets are 900 and current liabilities are 600. What is the current ratio?', '900 / 600 = 1,5. Hay 1,5 de activo corriente por unidad de pasivo corriente. Parte del activo puede ser inventario.|900 / 600 = 1.5. There are 1.5 units of current assets per unit of current liabilities. Some assets may be inventory.'),
  'metric-5': check('Activos de 2 000 y pasivos de 800. ¿Qué fracción del activo representan los pasivos?|Assets are 2,000 and liabilities are 800. What fraction of assets do liabilities represent?', '800 / 2 000 = 40 %. Se divide el pasivo total entre el activo total.|800 / 2,000 = 40%. Divide total liabilities by total assets.'),
  'metric-6': check('Ventas netas de 500, utilidad bruta de 120 y utilidad neta de 40. ¿Cuál es el margen neto?|Net sales are 500, gross profit is 120 and net profit is 40. What is net margin?', '40 / 500 = 8 %. Usa la utilidad final tras los gastos e impuestos aplicables.|40 / 500 = 8%. Use final profit after applicable expenses and taxes.'),
  'metric-7': check('Costo vendido anual de 1 200 e inventario medio al costo de 300. ¿Cuántas rotaciones hubo?|Annual cost of goods sold is 1,200 and average inventory at cost is 300. How many turns were there?', '1 200 / 300 = 4 veces en el año. Ambas cifras se valoran al costo.|1,200 / 300 = 4 turns during the year. Both amounts are measured at cost.'),
  'metric-8': check('Vencían 50 pedidos. Llegaron 45 puntuales y 3 de esos llegaron incompletos. ¿Cuál es el OTIF?|Of 50 orders due, 45 were on time and 3 of those were incomplete. What is OTIF?', '(45 − 3) / 50 = 84 %. Solo 42 cumplen ambas condiciones.|(45 − 3) / 50 = 84%. Only 42 meet both conditions.'),
  'metric-9': check('Se gastan S/ 240 para despachar 30 envíos de 25 pedidos. ¿Cuál es el costo por envío?|Shipping 25 orders in 30 shipments costs S/ 240. What is the cost per shipment?', 'S/ 240 / 30 = S/ 8. La unidad de análisis es el envío.|S/ 240 / 30 = S/ 8. The unit of analysis is a shipment.'),
  'metric-10': check('De 60 clientes iniciales vuelven 24 y llegan 16 nuevos. ¿Qué retención hubo?|Of 60 original customers, 24 return and 16 new customers arrive. What is retention?', '24 / 60 = 40 %. Los nuevos no pertenecen a la base inicial.|24 / 60 = 40%. New customers are outside the original group.'),
  'metric-11': check('De 80 suscripciones activas al inicio, 12 se cancelan. ¿Cuál es el abandono del periodo?|Of 80 subscriptions active at the start, 12 cancel. What is the churn rate for the period?', '12 / 80 = 15 %. Solo se siguen las suscripciones de la base inicial.|12 / 80 = 15%. Track only subscriptions active at the start.'),
  'metric-12': check('De 100 encuestas enviadas, 60 tienen respuesta válida y 48 califican con 4 o 5 sobre 5. ¿Cuál es el CSAT con ese criterio?|Of 100 surveys sent, 60 have valid responses and 48 rate 4 or 5 out of 5. What is CSAT under that rule?', '48 / 60 = 80 %. La base son las respuestas válidas. Revisa aparte quién respondió.|48 / 60 = 80%. Use valid responses as the base. Check separately who responded.'),
});
