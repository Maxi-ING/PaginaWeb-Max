import { section } from './schema.mjs';
const sql = section('sql');
const engines = 'SQL PostgreSQL MySQL SQL-Server';
export default [
  sql(
    'consultas',
    0,
    engines,
    'ventas',
    'pg basic',
    'joins frecuentes',
    'Filtros y agregaciones en SQL|SQL filters and aggregations',
    'Una consulta transforma filas en una respuesta. Define el grano, es decir, qué representa una fila, antes de sumar importes.|A query turns rows into an answer. Define the grain, meaning what each row represents, before adding amounts.',
    [
      'Parte de una fila por pedido. WHERE pagado = 1 conserva los pagos antes de agrupar. Si también hay anulaciones, comprueba su estado por separado.|Start with one row per order. WHERE pagado = 1 keeps paid orders before grouping. If orders can also be canceled, check that status separately.',
      'GROUP BY reúne los pedidos de cada sede. COUNT(*) cuenta filas y SUM suma importes. HAVING filtra los grupos resultantes.|GROUP BY collects orders by branch. COUNT(*) counts rows and SUM adds amounts. HAVING filters the resulting groups.',
    ],
    'Lima reúne dos pagos por S/ 100. Ica queda fuera porque solo tiene uno. Baja el umbral a 1 para ver también sus S/ 20.|Lima has two payments totaling S/ 100. Ica drops out because it has only one. Lower the threshold to 1 to see its S/ 20.',
    'COUNT(importe) omite nulos. Si un pedido tiene varias líneas, cuenta pedidos distintos y suma importes de línea.|COUNT(importe) skips nulls. For multi-line orders, count distinct orders and sum line amounts.',
    {
      code: [
        'SQL',
        `WITH pedidos AS (
  SELECT 'Lima' AS sede, 60 AS importe, 1 AS pagado
  UNION ALL SELECT 'Lima',40,1
  UNION ALL SELECT 'Lima',90,0
  UNION ALL SELECT 'Ica',20,1
)
SELECT sede, COUNT(*) AS n, SUM(importe) AS total
FROM pedidos WHERE pagado = 1
GROUP BY sede HAVING COUNT(*) >= 2;`,
      ],
    },
  ),
  sql(
    'frecuentes',
    0,
    engines,
    'calidad',
    'common pg',
    'consultas joins ventanas',
    'SQL de uso frecuente|Everyday SQL patterns',
    'Elige el patrón según la fila que quieres entregar. Estas operaciones se repiten porque casi todo reporte selecciona, cruza y resume información.|Choose a pattern by the output row you need. These operations recur because most reports select, combine and summarize data.',
    [
      'Define población y periodo. Usa un inicio inclusivo y el inicio del siguiente periodo como límite exclusivo para admitir horas y fracciones.|Define population and period. Include the start and exclude the start of the next period to handle time and fractional seconds.',
      'Registra el total inicial. Repite el recuento después de cada cruce y comprueba una categoría a mano.|Record the starting total. Recount after each join and verify one category manually.',
    ],
    'Para hallar tiendas sin pedidos parte del catálogo, usa LEFT JOIN y filtra los casos donde la clave del pedido sea nula. Así las tiendas sin actividad siguen visibles.|To find branches without orders start with the directory, use LEFT JOIN and filter for a null order key. This keeps inactive branches visible.',
    'Una lista frecuente es una guía de elección. La utilidad de cada patrón depende del grano y del volumen.|Common patterns guide selection. Their value depends on grain and volume.',
    {
      table: [
        'Pregunta|Question',
        'Patrón|Pattern',
        'Control|Check',
        ['¿Quién pagó?|Who paid?', 'WHERE / EXISTS', 'Estado y fecha|Status and date'],
        ['¿Cuánto por sede?|How much per branch?', 'GROUP BY / SUM', 'Conciliar total|Reconcile total'],
        ['¿Qué falta?|What is missing?', 'LEFT JOIN', 'Clave obligatoria|Required key'],
        ['¿Qué cambió?|What changed?', 'LAG / OVER', 'Periodos vacíos|Missing periods'],
      ],
    },
  ),
  sql(
    'joins',
    1,
    engines,
    'calidad',
    'pg mid',
    'consultas integridad ventanas',
    'JOIN, subconsultas y conjuntos|JOINs, subqueries and sets',
    'JOIN añade columnas por clave. UNION ALL apila filas compatibles. Una subconsulta con EXISTS comprueba una coincidencia sin multiplicar las filas originales.|JOIN adds columns by key. UNION ALL stacks compatible rows. An EXISTS subquery tests for a match without multiplying original rows.',
    [
      'Comprueba si cada clave aparece una o varias veces en ambos lados. Un INNER JOIN requiere coincidencia y un LEFT JOIN conserva toda la izquierda.|Check whether each key occurs once or many times on both sides. INNER JOIN requires a match and LEFT JOIN keeps the whole left side.',
      'Si hay varias líneas y varios pagos por pedido, resume cada conjunto por pedido antes de cruzarlos. Para excluir pedidos sin pago basta EXISTS.|For orders with multiple lines and payments, summarize each set by order before joining. To exclude unpaid orders, EXISTS is sufficient.',
    ],
    'Un pedido tiene líneas de 30 y 70 y dos pagos de 50. El cruce directo produce cuatro filas y suma 200 en líneas. Al agregar antes, venta y cobro coinciden en 100.|An order has lines of 30 and 70 and two payments of 50. A direct join yields four rows and sums lines to 200. Pre-aggregation reconciles sales and receipts at 100.',
    'UNION elimina filas idénticas, incluso dos ventas legítimas. Deduplica por clave y regla de negocio.|UNION removes identical rows, even two legitimate sales. Deduplicate by key and business rule.',
    {
      code: [
        'SQL',
        `WITH orders AS (
  SELECT 1 AS id UNION ALL SELECT 2
), payments AS (
  SELECT 1 AS id, 50 AS amount UNION ALL SELECT 1,50
)
SELECT o.id FROM orders o
WHERE EXISTS (SELECT 1 FROM payments p WHERE p.id=o.id);`,
      ],
      result: 'Solo el pedido 1, una vez.|Only order 1, once.',
    },
  ),
  sql(
    'ventanas',
    1,
    engines,
    'ventas',
    'win my ts mid',
    'consultas joins ventas',
    'Funciones de ventana y CTE|Window functions and CTEs',
    'Una ventana calcula sobre filas relacionadas conservando cada fila. Una CTE (expresión de tabla común) da nombre a un resultado temporal dentro de la consulta. Aquí separa el cálculo del filtro final.|A window calculates over related rows while keeping each row. A common table expression (CTE) names a temporary result within a query. Here it separates calculation from the final filter.',
    [
      'Resume unidades por categoría y producto para que cada producto compita una sola vez. PARTITION BY reinicia el ranking en cada categoría.|Aggregate units by category and product so each product competes once. PARTITION BY restarts the ranking in each category.',
      'Ordena de mayor a menor. DENSE_RANK comparte posición en empates. Filtra el puesto en la consulta exterior. Para un solo ganador usa ROW_NUMBER con una clave de desempate estable.|Sort descending. DENSE_RANK shares positions on ties. Filter rank in the outer query. For one winner use ROW_NUMBER with a stable tie-breaker.',
    ],
    'En A, P1 suma 5 + 3 y empata con P2 en 8. En B gana P3 con 4. El informe debe devolver los tres productos para reconocer ambos líderes de A.|In A, P1 totals 5 + 3 and ties P2 at 8. P3 leads B with 4. The report should return all three products to recognize both leaders in A.',
    'GROUP BY reduce el detalle. En acumulados, especifica ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW y un orden único para avanzar fila a fila.|GROUP BY collapses detail. For running totals specify ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and a unique order to advance one row at a time.',
    {
      code: [
        'SQL',
        `WITH sales AS (
  SELECT 'A' AS cat, 'P1' AS sku, 5 AS qty
  UNION ALL SELECT 'A','P1',3
  UNION ALL SELECT 'A','P2',8
  UNION ALL SELECT 'B','P3',4
  UNION ALL SELECT 'B','P4',2
), totals AS (
  SELECT cat, sku, SUM(qty) AS units
  FROM sales GROUP BY cat, sku
), ranked AS (
  -- Un ranking por categoría / One ranking per category
  SELECT cat, sku, units, DENSE_RANK() OVER (
    PARTITION BY cat ORDER BY units DESC
  ) AS pos FROM totals
)
SELECT * FROM ranked WHERE pos=1 ORDER BY cat, sku;`,
      ],
      table: [
        'Categoría|Category',
        'SKU',
        'Unidades · puesto|Units · rank',
        ['A', 'P1', '8 · 1'],
        ['A', 'P2', '8 · 1'],
        ['B', 'P3', '4 · 1'],
      ],
    },
  ),
  sql(
    'integridad',
    1,
    engines,
    'operaciones',
    'pg basic',
    'consultas joins estrella',
    'Normalización, cambios y transacciones|Normalization, changes and transactions',
    'Normalizar separa hechos que dependen de claves distintas. Una transacción reúne cambios que deben confirmarse o revertirse juntos.|Normalization separates facts that depend on different keys. A transaction groups changes that must commit or roll back together.',
    [
      'Guarda el nombre del producto una vez. En cada línea conserva cantidad y precio pactado. Exige clave primaria, referencia al producto y cantidad obligatoria positiva.|Store each product name once. Keep quantity and agreed price on the line. Require a primary key, product reference and positive non-null quantity.',
      'En una transacción resta existencias con UPDATE condicionado a saldo suficiente. Comprueba que cambió una fila, inserta el movimiento con INSERT y confirma con COMMIT. Ante fallo revierte con ROLLBACK.|In a transaction decrement stock with UPDATE conditional on sufficient stock. Verify one affected row, add the movement with INSERT and COMMIT. On failure use ROLLBACK.',
    ],
    'Si quedan 3 unidades y se piden 4, la actualización afecta cero filas. Revertir evita registrar una salida que nunca ocurrió.|With 3 units left and 4 requested, the update affects zero rows. Rolling back avoids recording a shipment that never happened.',
    'DELETE retira filas. Si necesitas historial, registra una anulación fechada y define cómo excluirla de los informes. Usa tablas transaccionales como InnoDB en MySQL.|DELETE removes rows. For history, record a dated cancellation and define how reports exclude it. Use transactional tables such as InnoDB in MySQL.',
    { flow: ['Pedido|Order', 'Validar saldo|Check stock', 'Movimiento|Movement', 'Confirmar|Commit'] },
  ),
  sql(
    'rutinas',
    2,
    engines,
    'escalar',
    'func pg advanced',
    'integridad consultas indices',
    'Vistas, funciones y procedimientos|Views, functions and procedures',
    'Una vista guarda una consulta, una función devuelve un resultado y un procedimiento encapsula una operación que se invoca explícitamente.|A view stores a query, a function returns a result and a procedure encapsulates an explicitly invoked operation.',
    [
      'Centraliza ventas válidas en una vista. Para calcular una tasa reutilizable define una función con parámetros y comportamiento explícito ante cero.|Centralize valid sales in a view. For a reusable rate define a function with parameters and explicit zero handling.',
      'Reserva el procedimiento para coordinar pasos como validar y cargar un cierre. Registra el lote y evita repetirlo si ya se procesó.|Use a procedure to coordinate steps such as validating and loading a close. Record the batch and avoid repeating a processed one.',
    ],
    'En una sesión de PostgreSQL, esta función temporal calcula 15 de margen sobre 60 de ingreso. El resultado es 0,25. Con ingreso cero devuelve NULL.|In a PostgreSQL session this temporary function computes a margin of 15 on revenue of 60. It returns 0.25 and yields NULL for zero revenue.',
    'PL/pgSQL pertenece a PostgreSQL. MySQL usa su sintaxis de rutinas con CALL y SQL Server usa T-SQL con EXEC. Una vista convencional vuelve a consultar los datos.|PL/pgSQL belongs to PostgreSQL. MySQL uses its own routines with CALL and SQL Server uses T-SQL with EXEC. An ordinary view queries the data again.',
    {
      code: [
        'PostgreSQL',
        `CREATE FUNCTION pg_temp.rate(n numeric, d numeric)
RETURNS numeric LANGUAGE plpgsql AS $$
BEGIN
  RETURN n / NULLIF(d, 0);
END;
$$;
SELECT pg_temp.rate(15,60) AS margin, pg_temp.rate(15,0) AS zero_base;`,
      ],
    },
  ),
  sql(
    'indices',
    2,
    engines,
    'escalar',
    'ix advanced',
    'joins ventanas etl',
    'Índices y planes de ejecución|Indexes and execution plans',
    'Un índice de tipo B-tree mantiene claves ordenadas para localizar filas. El plan describe cómo el motor decide leerlas y unirlas.|A B-tree index stores ordered keys to locate rows. The plan describes how the engine chooses to read and join them.',
    [
      'Establece una referencia con datos representativos. Observa filas estimadas y reales, lecturas y ordenamientos en un entorno de prueba.|Establish a baseline on representative data. Inspect estimated and actual rows, reads and sorts in a test environment.',
      'Para igualdad por tienda y rango de fechas prueba un índice compuesto en ese orden. Compara varias ejecuciones y el costo de escritura.|For store equality and a date range test a composite index in that order. Compare multiple runs and write overhead.',
    ],
    'Una tienda pide sus pedidos de enero. Usa fecha mayor o igual al 1 de enero y menor al 1 de febrero. Esto permite buscar por rango sin extraer el mes de cada fila.|A branch requests January orders. Use a date at or after January 1 and before February 1. This enables range lookup without extracting a month from each row.',
    'Un recorrido completo puede ser más barato al leer casi toda la tabla. EXPLAIN ANALYZE ejecuta la consulta. En SQL Server distingue plan estimado y real.|A full scan may be cheaper when reading most of the table. EXPLAIN ANALYZE runs the query. In SQL Server distinguish estimated and actual plans.',
  ),
];
