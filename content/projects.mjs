// Cada par de textos mantiene la misma evidencia en español e inglés.
export const projects = [
  {
    id: 'nexamart',
    purpose: [
      'Comparé las ventas por categoría y las devoluciones para entender por qué Singapur vendió más que Sídney.',
      'I compared sales by category and returns to understand why the Singapore store outsold Sydney.',
    ],
    lesson: 'ventas',
    technique: ['Descomponer las ventas', 'Breaking down sales'],
    image: {
      width: 1277,
      height: 717,
      source: 'capturas/06_resumen_ejecutivo.png',
      title: ['Resumen ejecutivo de ventas', 'Executive sales overview'],
    },
    repo: 'Project-Nexamart',
    notion: 'NexaMart-An-lisis-comercial-con-SQL-y-Power-BI-3f3711ab612481f9a5b6fe8d50bfbdbd',
    data: 'tree/main/data/snapshot',
    proof: 'blob/main/data/resultados/mezcla_categorias.csv',
    title: ['NexaMart – Análisis comercial', 'NexaMart – Sales Analysis'],
    area: 'bi',
    stack: 'MySQL · Power BI · DAX',
    metric: ['65,46 %', '65.46%'],
    label: [
      'de la diferencia de ventas netas entre Singapur y Sídney proviene de artículos deportivos.',
      'of the net sales gap between Singapore and Sydney comes from Sports & Fitness.',
    ],
    steps: [
      [
        'En este caso simulado, Singapur superó a Sídney en 8.690,55 unidades monetarias de ventas netas. Antes de cambiar los productos que ofrece cada tienda, quería saber de dónde venía la diferencia.',
        'In this simulated case, Singapore outsold Sydney by 8,690.55 in net sales. Before changing either store’s product range, I wanted to understand the gap.',
      ],
      [
        '¿Recibió Singapur más pedidos deportivos o vendió más por compra? ¿Qué papel tuvieron las devoluciones?',
        'Did Singapore get more sports orders or sell more per purchase? How did returns affect the gap?',
      ],
      [
        'Analicé 757 registros simulados de septiembre de 2025 a agosto de 2026. Con diez consultas SQL relacioné ventas, tiendas y productos. En Power BI comparé importes antes y después de descontar devoluciones.',
        'I analyzed 757 simulated records from September 2025 to August 2026. Ten SQL queries linked sales, stores and products. In Power BI I compared amounts before and after deducting returns.',
      ],
      [
        'Cada tienda registró 37 compras de artículos deportivos. El importe por compra y las devoluciones marcaron la diferencia. Las ventas netas fueron de 8.993,50 en Singapur y 3.304,51 en Sídney. Esos 5.688,99 de diferencia representan el 65,46 % de la brecha total de 8.690,55.',
        'Each store recorded 37 sports purchases. Order values and returns accounted for the difference. Net sales were 8,993.50 in Singapore and 3,304.51 in Sydney. The difference of 5,688.99 represents 65.46% of the total gap of 8,690.55.',
      ],
      [
        'Compararía qué modelos se compran y cuántas unidades lleva cada pedido antes de modificar el surtido. Para evaluar rentabilidad también necesitaría los costos.',
        'I would compare product models and units per order before changing the assortment. Evaluating profitability would also require costs.',
      ],
    ],
    fields: [
      ['order_id', 'ID', 'Identifica el pedido', 'Order identifier'],
      ['tienda_id', 'ID', 'Vincula la venta con una tienda', 'Links a sale to its store'],
      ['precio_total', 'decimal', 'Importe de la operación', 'Transaction amount'],
      ['es_devolucion', 'boolean', 'Distingue una devolución de una compra', 'Flags a return'],
    ],
    kpi: [
      'Aporte a la brecha',
      'Contribution to the gap',
      'Diferencia neta de la categoría ÷ diferencia neta total × 100. Mide cuánto explica la categoría cuando la brecha total es distinta de cero.',
      'Net category gap ÷ total net gap × 100. Measures the share explained by a category when the total gap is nonzero.',
    ],
  },
  {
    id: 'clientes',
    purpose: [
      'Agrupé a los clientes por sus hábitos de compra para decidir a quién ofrecer beneficios y a quién invitar a volver.',
      'I grouped customers by buying habits to identify whom to reward for repeat purchases and whom to win back.',
    ],
    lesson: 'rfm',
    technique: ['Segmentación RFM', 'RFM segmentation'],
    image: {
      width: 1938,
      height: 706,
      source: 'reports/figures/segment_overview.png',
      title: ['Peso y recompra por segmento', 'Segment share and repeat purchases'],
    },
    repo: 'ClasificacionClientes',
    notion: 'Segmentaci-n-de-clientes-An-lisis-de-compras-con-Python-400711ab61248164b3e6d81e4cd2b668',
    data: 'https://doi.org/10.24432/C5CG6D',
    proof: 'tree/main/reports',
    title: ['Segmentación de clientes', 'Customer Segmentation'],
    area: 'analysis',
    stack: 'Python · pandas · scikit-learn',
    metric: ['82,1 %', '82.1%'],
    label: [
      'de las ventas brutas provino de compradores frecuentes de alto gasto, el 34 % de los clientes.',
      'of gross sales came from frequent, high-spending buyers, who made up 34% of customers.',
    ],
    steps: [
      [
        'Una tienda británica necesita decidir a quién ofrecer beneficios de fidelización. Estudié 17.822 pedidos de 4.335 clientes en Online Retail II, publicado por D. Chen en UCI.',
        'A UK retailer needs to decide who should receive loyalty benefits. I studied 17,822 orders from 4,335 customers in Online Retail II, published by D. Chen at UCI.',
      ],
      [
        '¿Qué clientes concentran las ventas y cuántos regresan en los 90 días siguientes?',
        'Which customers account for the most sales and how many return in the following 90 days?',
      ],
      [
        'Resumí las compras de septiembre de 2010 a agosto de 2011 con RFM, que combina días desde la última compra, frecuencia y gasto. K-means agrupa perfiles similares por distancia a un centro. Comparé los grupos con compras posteriores que reservé para evaluar el resultado.',
        'I summarized September 2010 to August 2011 purchases with RFM, combining days since last purchase, frequency and spend. K-means groups similar profiles by distance to a center. I checked the groups against later purchases held out for evaluation.',
      ],
      [
        'De los 4.335 clientes, 1.474 compraban con frecuencia y gastaban más. Ese grupo representó el 34 % de los clientes y generó el 82,1 % de las ventas brutas. En los 90 días siguientes volvió el 77,7 % de ese grupo y el 35,0 % de los otros 2.861 compradores. La diferencia fue de 42,7 puntos porcentuales.',
        'Of 4,335 customers, 1,474 were frequent high spenders. They accounted for 34% of customers and 82.1% of gross sales. In the next 90 days, 77.7% of them returned, compared with 35.0% of the other 2,861 buyers. The gap was 42.7 percentage points.',
      ],
      [
        'Probaría beneficios para recurrentes y una oferta de reactivación para el segundo grupo. Compararía margen y recompra con grupos sin oferta para medir el efecto de la campaña.',
        'I would test loyalty benefits for frequent buyers and a win-back offer for the other group. I would compare margin and repurchase with groups receiving no offer to measure campaign impact.',
      ],
    ],
    change: [
      'Las hojas originales sumaban 1.067.371 filas, con fechas solapadas y compras sin cliente.',
      'The original sheets contained 1,067,371 rows with overlapping dates and missing customer identifiers.',
      'Tras retirar 22.523 copias entre hojas, 235.287 filas sin cliente y 70 con precio inválido quedaron 809.491 filas en el histórico. La ventana de análisis usa 379.460.',
      'Removing 22,523 cross-sheet copies, 235,287 rows without customers and 70 invalid prices left 809,491 historical rows. The analysis window uses 379,460.',
    ],
    fields: [
      ['Invoice', 'ID', 'Número de factura', 'Invoice identifier'],
      ['Customer ID', 'ID', 'Comprador al que se agrupan los pedidos', 'Buyer used to group orders'],
      ['InvoiceDate', 'datetime', 'Fecha usada para medir recencia', 'Timestamp for recency'],
      ['Quantity', 'integer', 'Unidades de la línea', 'Line quantity'],
      ['Price', 'decimal', 'Precio unitario en libras', 'Unit price in GBP'],
    ],
    kpi: [
      'Recompra a 90 días',
      '90-day repurchase',
      'Clientes del grupo con una nueva compra en 90 días ÷ clientes del grupo × 100. Describe el retorno observado antes de probar promociones.',
      'Customers in a group buying again within 90 days ÷ all customers in that group × 100. Measures observed return before testing promotions.',
    ],
  },
  {
    id: 'etl',
    purpose: [
      'Revisé las ventas con datos incompletos para decidir cuáles incluir en el reporte y cuáles verificar primero.',
      'I checked incomplete sales records to decide which to include in the report and which needed further review.',
    ],
    lesson: 'power-query',
    technique: ['Transformaciones con Power Query', 'Power Query transformations'],
    image: {
      width: 1598,
      height: 510,
      source: 'analisis/Analisis_Ventas.xlsx',
      title: ['Hoja Resumen del libro de Excel', 'Excel workbook summary sheet'],
    },
    repo: 'Proyect-ETL-VENTAS',
    notion:
      'Proyecto-ETL-Ventas-De-datos-incompletos-a-un-flujo-confiable-3e4711ab612480d1b895cd1919fcf149',
    data: 'tree/main/datos',
    proof: 'tree/main/power-query',
    title: ['ETL y calidad de datos de ventas', 'Sales Data ETL and Quality Control'],
    area: 'quality',
    stack: 'Excel · Power Query · M',
    metric: ['11.971', '11,971'],
    label: [
      'ventas pasaron los controles y 604 quedaron para revisión.',
      'sales passed validation and 604 were set aside for review.',
    ],
    steps: [
      [
        'Un archivo de 12.575 transacciones simuladas tenía precios, artículos y descuentos incompletos. Rellenar los vacíos con ceros habría alterado el reporte.',
        'A file of 12,575 simulated transactions had missing prices, items and discounts. Filling gaps with zeroes would have distorted the report.',
      ],
      [
        '¿Qué ventas puedo incluir y qué valores puedo recuperar sin adivinar?',
        'Which sales can I include and which values can I recover without guessing?',
      ],
      [
        'Apliqué ETL, un proceso que extrae datos, los transforma y carga los resultados. En Excel y Power Query normalicé textos y tipos, contrasté cantidad e importe y guardé el origen de cada corrección.',
        'I used ETL, a process that extracts, transforms and loads data. In Excel and Power Query I standardized text and types, checked quantities against amounts and recorded the source of each correction.',
      ],
      [
        'Recuperé 609 precios unitarios e inferí 1.213 artículos solo cuando la categoría y el precio apuntaban a un único producto. Una venta puede recibir varias correcciones. Tras los controles, 11.971 de las 12.575 transacciones (95,20 %) quedaron listas para el reporte.',
        'I recovered 609 unit prices and inferred 1,213 items only when category and price identified a single product. One sale may have multiple corrections. After validation, 11,971 of the 12,575 transactions (95.20%) were ready for reporting.',
      ],
      [
        'Usaría la salida validada en el reporte y enviaría los 604 casos pendientes a revisión. Mantendría un descuento sin información como desconocido.',
        'I would report on validated sales and send 604 pending cases for review. Missing discount information stays unknown.',
      ],
    ],
    change: [
      'TXN_7482416 · 10 unidades y total de 200. Faltaban precio y artículo.',
      'TXN_7482416 · 10 units totaling 200. Price and item were missing.',
      'Precio calculado de 20 por unidad (200 ÷ 10). Item_11_PAT se marcó como inferido por categoría y precio.',
      'Calculated unit price of 20 (200 ÷ 10). Item_11_PAT was flagged as inferred from category and price.',
    ],
    fields: [
      ['Transaction ID', 'text', 'Clave de seguimiento', 'Traceable transaction key'],
      ['Quantity', 'number', 'Unidades de la compra', 'Units purchased'],
      ['Total Spent', 'decimal', 'Importe del documento', 'Transaction total'],
      ['Origen Precio', 'text', 'Cómo se obtuvo el precio', 'How the price was obtained'],
      ['Estado Calidad', 'text', 'Destino del registro', 'Validation outcome'],
    ],
    kpi: [
      'Cobertura del reporte',
      'Report coverage',
      'Ventas válidas ÷ transacciones recibidas × 100. Entraron 11.971 de 12.575 (95,20 %). Mide la proporción utilizable, sin atribuir una mejora histórica.',
      'Valid sales ÷ incoming transactions × 100. The report includes 11,971 of 12,575 (95.20%). This measures usable records at one point in time.',
    ],
  },
  {
    id: 'ventas',
    purpose: [
      'Creé un panel para comparar ventas por región y producto e identificar cómo pagan los clientes.',
      'I built a dashboard to compare sales by region and product and see how customers pay.',
    ],
    lesson: 'medidas',
    technique: ['Medidas en DAX', 'DAX measures'],
    image: {
      width: 1322,
      height: 740,
      source: 'dashboardvista.png',
      title: ['Control y rendimiento comercial', 'Sales performance dashboard'],
    },
    repo: 'Dashboard-comercial',
    notion: 'Dashboard-comercial-Indicadores-para-revisar-las-ventas-3f4711ab61248183bbbace6e77e73e29',
    data: 'blob/main/dbventas2024.sql',
    proof: 'blob/main/Dashboard%20comercial.pbix',
    title: ['Dashboard comercial y control de ventas', 'Sales Performance Dashboard'],
    area: 'bi',
    stack: 'Power BI · DAX · MySQL',
    metric: ['63,51 %', '63.51%'],
    label: [
      'del importe vendido se pagó con tarjeta de crédito.',
      'of recorded revenue came from credit card payments.',
    ],
    steps: [
      [
        'El reporte reúne 240 pedidos y 518 unidades entre el 1 de enero y el 27 de agosto de 2024. El equipo comercial necesita comparar productos, pagos y regiones con los mismos criterios.',
        'The report covers 240 orders and 518 units from January 1 to August 27, 2024. A sales team needs consistent comparisons across products, payments and regions.',
      ],
      [
        '¿Qué categoría generó más ingresos? ¿Qué medio de pago concentró el mayor importe?',
        'Which category generated the most revenue? Which payment method accounted for the largest share of sales?',
      ],
      [
        'Importé la tabla de ventas de MySQL a Power BI. Relacioné los pedidos con un calendario y usé DAX, el lenguaje de cálculo del informe, para recalcular totales al filtrar una región.',
        'I imported the sales table from MySQL into Power BI. I linked orders to a calendar and used DAX, the reporting formula language, to recalculate totals for each regional filter.',
      ],
      [
        'Los clientes pagaron con tarjeta de crédito 51.170,86 de los 80.567,85 vendidos. De ahí sale el 63,51 % del importe total. Electrónica lideró las ventas con 34.982,41. Julio registró el menor importe, con 6.797,08. La fuente no especifica la moneda y agosto es parcial.',
        'Credit card payments totaled 51,170.86 out of 80,567.85 in sales, or 63.51% of the amount sold. Electronics led with 34,982.41. July had the lowest sales at 6,797.08. The source does not specify a currency and August is incomplete.',
      ],
      [
        'Dado el peso de las tarjetas de crédito, priorizaría comprobar que ese medio de pago funcione en cada región. Para investigar las ventas de julio, compararía el inventario y las visitas por categoría antes de atribuir la caída a una causa.',
        'Given the share of credit card payments, I would first check that this payment option works in each region. To investigate July sales, I would compare inventory and traffic by category before drawing conclusions about the decline.',
      ],
    ],
    fields: [
      ['order_id', 'text', 'Código del pedido', 'Order code'],
      ['cantidad', 'integer', 'Unidades vendidas', 'Units sold'],
      ['precio_total', 'decimal', 'Ingreso registrado', 'Recorded revenue'],
      ['metodo_pago', 'text', 'Medio usado para pagar', 'Payment method'],
      ['region', 'text', 'Mercado de la venta', 'Sales market'],
    ],
    kpi: [
      'Participación por medio de pago',
      'Payment share',
      'Importe del medio ÷ ventas del periodo × 100. Indica qué parte del ingreso depende de cada medio.',
      'Amount by method ÷ period revenue × 100. Shows how much revenue depends on each method.',
    ],
  },
];
