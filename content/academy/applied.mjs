import { section } from './schema.mjs';
const app = section('automatizacion');
const ai = section('ia');

export default [
  app(
    'power-apps', 0, 'Power-Apps', 'calidad', 'apps forms', 'power-automate faltantes',
    'Power Apps para registrar incidencias|Power Apps for issue reporting',
    'Crea un formulario para que cada tienda registre diferencias de inventario con los mismos campos. Así el equipo puede comparar los casos sin limpiar mensajes de texto.|Build a form that lets each store report inventory discrepancies with the same fields. The team can compare cases without cleaning up text messages.',
    [
      'Prepara una lista de prueba con tienda, producto, cantidad esperada, recuento y estado. Usa opciones para la tienda y números para las cantidades.|Prepare a test list with store, product, expected units, counted units and status. Use choices for stores and numbers for quantities.',
      'Conecta la lista a una aplicación de lienzo y añade un formulario de edición en modo nuevo. Exige tienda y producto. El recuento puede ser cero, pero no puede quedar vacío.|Connect the list to a canvas app and add an edit form in new mode. Require store and product. A count can be zero but must not be blank.',
      'Guarda el registro con el estado Pendiente. Muestra la confirmación solo cuando se guarde y comprueba que la fila existe en la lista.|Save the entry as Pending. Show confirmation only after saving and verify that the row exists in the list.',
    ],
    'La tienda Norte esperaba 50 unidades y contó 43. La diferencia es 43 − 50 = −7. El formulario registra el faltante para revisarlo antes de ajustar el inventario.|The North store expected 50 units and counted 43. The difference is 43 − 50 = −7. The form records the shortage for review before any inventory adjustment.',
    'Prueba un registro sin recuento y otro con cero unidades. El primero debe pedir el dato. El segundo describe una estantería vacía y debe poder guardarse.|Test a blank count and a count of zero. The first should prompt for a value. The second represents an empty shelf and should be accepted.',
    { flow: ['Capturar|Enter', 'Validar|Validate', 'Guardar|Save'] },
  ),
  app(
    'power-automate', 1, 'Power-Automate Power-Apps', 'escalar', 'automate approvals',
    'power-apps etl linaje',
    'Power Automate para gestionar aprobaciones|Power Automate for approvals',
    'Convierte una incidencia registrada en una solicitud de revisión. Un flujo conecta el evento inicial, una condición y la acción que corresponde a cada resultado.|Turn a reported issue into a review request. A flow connects the triggering event, a condition and the appropriate action for each outcome.',
    [
      'Inicia un flujo de nube cuando se cree una incidencia en la lista de prueba. Conserva su identificador para actualizar la misma fila.|Trigger a cloud flow when an issue is created in the test list. Keep its ID so the flow can update the same row.',
      'Calcula la diferencia absoluta entre el recuento y lo esperado. En este ejercicio, si llega a cinco unidades, solicita aprobación. Si es menor, envía el caso a revisión ordinaria.|Compute the absolute difference between counted and expected units. In this exercise, request approval for five or more units. Otherwise send the case to routine review.',
      'Espera la respuesta y guarda el resultado con la fecha. Si la solicitud vence, mantenla pendiente y avisa al responsable.|Wait for the response and record the outcome and date. If the request times out, keep it pending and notify the owner.',
    ],
    'Con 43 unidades de las 50 esperadas, la diferencia absoluta es 7. El flujo solicita revisión. Si el responsable rechaza el ajuste, registra el rechazo y pide otro recuento.|With 43 of 50 expected units, the absolute difference is 7. The flow requests review. If the owner rejects the adjustment, record the rejection and request a recount.',
    'Prueba diferencias de 4, 5 y 7 unidades. Solo las dos últimas deben solicitar aprobación. Comprueba que actualizar el estado no inicia otra solicitud.|Test differences of 4, 5 and 7 units. Only the last two should trigger approval. Check that updating the status does not create another request.',
    { flow: ['Nuevo registro|New entry', 'Evaluar diferencia|Check difference', 'Solicitar revisión|Request review', 'Actualizar estado|Update status'] },
  ),
  ai(
    'llm', 0, 'LLM', 'comunicar', 'llm', 'prompts narrativa',
    'Modelos de lenguaje (LLM) para resumir resultados|Large language models (LLMs) for summarizing results',
    'Usa un modelo de lenguaje para redactar una explicación a partir de cifras verificadas. El modelo genera texto según el contexto que recibe y puede añadir afirmaciones sin respaldo.|Use a language model to draft an explanation from verified numbers. It generates text based on context and can introduce unsupported claims.',
    [
      'Prepara una tabla breve con datos ficticios, unidades y periodo. Calcula las variaciones por separado.|Prepare a short table with sample data, units and period. Calculate the changes independently.',
      'Pide una frase que indique qué cambió y otra sobre lo que falta averiguar.|Ask for one sentence stating what changed and another stating what remains unknown.',
      'Compara cada cifra y afirmación con la tabla antes de compartir el borrador.|Check every figure and claim against the table before sharing the draft.',
    ],
    'Los pedidos pasaron de 100 en abril a 120 en mayo. Un resumen válido indica un aumento del 20 % y deja abierta la causa.|Orders rose from 100 in April to 120 in May. A valid summary reports a 20% increase and leaves the cause open.',
    'Si el resumen atribuye el aumento a una campaña, pide evidencia. Los dos totales solo permiten medir la variación.|If the summary attributes growth to a campaign, ask for evidence. The two totals only establish the change.',
  ),
  ai(
    'prompts', 1, 'LLM', 'comunicar', 'prompts', 'llm agentes minto',
    'Diseño de instrucciones para IA|Prompt engineering for analysis',
    'Escribe instrucciones que definan el objetivo, los datos permitidos y el formato del resultado. Así puedes evaluar la respuesta con criterios concretos.|Specify the goal, allowed data and output format so you can evaluate a response against clear criteria.',
    [
      'Indica quién leerá el resultado y qué decisión debe tomar.|Identify the audience and the decision they need to make.',
      'Proporciona una tabla pequeña y delimita qué se puede concluir. Pide señalar los datos ausentes.|Supply a small table and define what it supports. Ask the model to flag missing information.',
      'Prueba la misma instrucción con un caso completo y otro incompleto. Revisa si evita inventar valores.|Test the same prompt on a complete and an incomplete example. Check that it avoids inventing values.',
    ],
    '«Redacta dos frases para el encargado de tienda. Se esperaban 50 unidades y se contaron 43. Indica la diferencia y propone una comprobación. No atribuyas causas». Una respuesta útil señala el faltante de siete y propone repetir el conteo.|“Write two sentences for the store manager. We expected 50 units and counted 43. State the difference and suggest a check. Do not infer causes.” A useful answer identifies seven missing units and proposes a recount.',
    'Sustituye 43 por un campo vacío. La respuesta debe pedir el recuento antes de calcular un faltante.|Replace 43 with a blank field. The response should ask for a count before calculating a shortage.',
  ),
  ai(
    'agentes', 2, 'LLM Power-Automate', 'escalar', 'agents approvals', 'prompts power-automate gobierno',
    'Agentes de IA para revisar incidencias|AI agents for reviewing issues',
    'Combina instrucciones, fuentes y herramientas para que un agente reúna evidencia y sugiera el siguiente paso de una revisión.|Combine instructions, sources and tools so an agent can collect evidence and suggest the next review step.',
    [
      'Define una tarea acotada. Por ejemplo, revisar una incidencia de prueba y resumir los campos que faltan.|Define a narrow task, such as reviewing a sample issue and summarizing missing fields.',
      'Proporciona acceso de lectura a la ficha y a las reglas de revisión. Pide que cite el identificador del caso y la regla utilizada.|Provide read access to the record and review rules. Ask for the case ID and the rule used.',
      'Entrega la propuesta a una persona para decidir. Compara la recomendación con casos resueltos y registra los desacuerdos.|Send the proposal to a person for a decision. Compare the recommendation with resolved cases and log disagreements.',
    ],
    'El agente encuentra un faltante de siete unidades en el caso A17 y propone revisar el registro. Un flujo de aprobación deja constancia de la decisión del responsable.|The agent finds a seven-unit shortage in case A17 and suggests reviewing the record. An approval flow records the owner’s decision.',
    'Si falta el recuento o hay dos registros incompatibles, el agente debe indicar la discrepancia y solicitar revisión. El ajuste del inventario queda en manos del responsable.|When the count is missing or two records conflict, the agent should flag the discrepancy and request review. The owner decides whether to adjust inventory.',
  ),
];
