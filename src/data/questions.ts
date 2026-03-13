export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number; // 0 = A, 1 = B, 2 = C, 3 = D
  points: number;
}

export const questions: Question[] = [
  {
    id: 1,
    question: 'Un líder comunitario de un corregimiento ribereño en Zaragoza afirma: "El Estado es solo el alcalde y los policías". Como trabajador social en formación, ¿cómo ampliarías esta visión usando el concepto de "Estado social de derecho"?',
    options: [
      'Le explicarías que el Estado es una organización política más compleja que incluye ramas del poder, órganos de control y entidades autónomas, todas para garantizar derechos.',
      'Le dirías que tiene razón pero que también están los concejales.',
      'Le comentarías que el Estado es principalmente la Nación representada en el presidente.',
      'Le señalarías que el Estado son solo las leyes y la Constitución.'
    ],
    correct: 0,
    points: 1
  },
  {
    id: 2,
    question: 'Un minero artesanal del río Nechí siente que sus derechos a un ambiente sano y al trabajo digno entran en conflicto. ¿Qué característica del Estado colombiano debería garantizar un equilibrio entre estos derechos?',
    options: [
      'Su carácter unitario que centraliza las decisiones en Bogotá.',
      'Su definición como República que implica la elección popular de gobernantes.',
      'Su naturaleza de Estado social de derecho que busca asegurar condiciones de vida dignas para todos.',
      'Su división en ramas del poder público.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 3,
    question: 'La Alcaldía de Zaragoza anuncia un programa de dragado del río para facilitar la navegación de los pescadores. ¿Qué rama del poder público está ejecutando esta acción?',
    options: [
      'La Rama Judicial porque debe resolver conflictos por el uso del río.',
      'La Rama Ejecutiva a nivel municipal porque administra y ejecuta obras públicas.',
      'La Rama Legislativa porque el Concejo Municipal aprobó el presupuesto.',
      'Los órganos de control porque vigilan que el dragado no dañe el medio ambiente.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 4,
    question: 'El Concejo Municipal de Zaragoza está discutiendo una propuesta para regular el uso de motores fuera de borda en los caños y ciénagas con el fin de proteger la cría de peces. ¿Qué función esencial está cumpliendo esta corporación?',
    options: [
      'Gobernar el municipio a través de decretos.',
      'Juzgar a los pescadores que usan motores prohibidos.',
      'Ejercer la función legislativa a nivel local creando normas de interés para la comunidad.',
      'Representar al gobierno nacional en el municipio.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 5,
    question: 'Si un juez penal de Zaragoza debe decidir sobre un caso de minería ilegal que está contaminando una quebrada, ¿qué rama del poder público está actuando y cuál es su función principal?',
    options: [
      'Rama Legislativa: creando nuevas leyes contra la minería.',
      'Rama Ejecutiva: aplicando una política de control minero.',
      'Rama Judicial: interpretando las leyes y administrando justicia para resolver el conflicto.',
      'Ministerio Público: defendiendo los intereses de la comunidad afectada.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 6,
    question: 'Un trabajador social que acompaña a una asociación de mujeres cabeza de familia en Zaragoza descubre que los recursos de un programa de vivienda no se han ejecutado. ¿Ante cuál órgano de control sería más pertinente presentar una queja por la mala gestión de los recursos públicos?',
    options: [
      'La Procuraduría General de la Nación para investigar disciplinariamente al funcionario.',
      'La Defensoría del Pueblo para que tutele el derecho a la vivienda.',
      'La Contraloría General de la República para que vigile el manejo de los recursos fiscales.',
      'La Fiscalía General de la Nación para que investigue el posible delito de peculado.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 7,
    question: 'Un grupo de consejos comunitarios afrocolombianos del bajo Cauca siente que la Alcaldía no ha consultado una obra que afecta sus territorios. Acuden a la Defensoría del Pueblo. ¿Cuál es la función principal de esta entidad en este caso?',
    options: [
      'Investigar y sancionar al alcalde por incumplir la ley.',
      'Defender los derechos humanos de estas comunidades y brindar asesoría para la protección de su derecho a la consulta previa.',
      'Auditar el presupuesto de la obra para verificar su costo.',
      'Ordenar la suspensión inmediata de la obra por vía administrativa.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 8,
    question: 'En el contexto de una huelga de mineros artesanales que bloquean una vía la Procuraduría abre una investigación contra el alcalde por no garantizar el orden público. ¿Qué tipo de control está ejerciendo la Procuraduría?',
    options: [
      'Control fiscal sobre el manejo de los recursos para atender la protesta.',
      'Control disciplinario sobre el cumplimiento de los deberes del funcionario público.',
      'Control jurídico revisando la constitucionalidad del bloqueo.',
      'Control político debatiendo la actuación del alcalde en el Concejo.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 9,
    question: '¿Cuál de los siguientes ejemplos refleja mejor el principio de "descentralización" del Estado colombiano en Zaragoza?',
    options: [
      'La DIAN recauda los impuestos en todo el país incluyendo Zaragoza.',
      'La Alcaldía Municipal administra el presupuesto para la educación y la salud en el municipio según sus propias prioridades dentro de la ley.',
      'El Congreso en Bogotá expide una ley que regula la pesca artesanal en todos los ríos de Colombia.',
      'La Corte Constitucional unifica la jurisprudencia sobre derechos de las comunidades étnicas.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 10,
    question: 'Un concejal propone un acuerdo para crear la "Semana de la Ribereñidad" en Zaragoza. Un ciudadano se opone diciendo que eso no sirve para nada. Como trabajador social le explicarías que esta función del Concejo (legislar) es importante porque:',
    options: [
      'Permite que el alcalde tenga más trabajo.',
      'Crea normas que pueden reconocer proteger y promover la identidad cultural local un derecho fundamental.',
      'Es un requisito que pide el gobierno nacional.',
      'Aumenta el presupuesto de los concejales.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 11,
    question: 'Un pescador siente que su derecho fundamental a la salud fue vulnerado porque el hospital local le negó una atención de urgencia. Además de una queja interna en el hospital ¿qué acción constitucional puede interponer de manera inmediata?',
    options: [
      'Acción Popular porque el problema afecta a todos los pescadores.',
      'Acción de Tutela para que un juez ordene la protección inmediata de su derecho.',
      'Derecho de Petición para solicitar una cita médica.',
      'Acción de Cumplimiento para que el hospital cumpla su deber de atender.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 12,
    question: 'La división del poder público en tres ramas (Ejecutiva Legislativa Judicial) busca principalmente:',
    options: [
      'Hacer más lenta y burocrática la toma de decisiones.',
      'Concentrar el poder en la rama ejecutiva para gobernar con eficacia.',
      'Evitar la tiranía y garantizar un equilibrio que proteja los derechos de los ciudadanos.',
      'Facilitar que los partidos políticos se repartan el control del Estado.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 13,
    question: '¿Cuál de las siguientes NO es una función típica de un órgano de control como la Personería Municipal de Zaragoza?',
    options: [
      'Vigilar la conducta oficial de los funcionarios públicos municipales.',
      'Defender los derechos humanos de los ciudadanos en el municipio.',
      'Crear decretos para reglamentar el uso del espacio público.',
      'Recibir quejas de la comunidad sobre el mal funcionamiento de los servicios públicos.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 14,
    question: 'Un estudiante de Trabajo Social argumenta que "la Rama Judicial es la más importante porque administra justicia". ¿Cómo podrías complementar esta afirmación desde la perspectiva del equilibrio de poderes?',
    options: [
      'Es cierta las otras ramas están subordinadas a la judicial.',
      'Es incorrecta la rama ejecutiva es más importante porque ejecuta las leyes.',
      'Todas las ramas son igualmente importantes y sus funciones son independientes pero deben colaborar armónicamente para el buen funcionamiento del Estado.',
      'La rama legislativa es la más importante porque crea las leyes que las otras aplican.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 15,
    question: 'Si la Gobernación de Antioquia (rama ejecutiva departamental) expide una circular ordenando a las alcaldías del Bajo Cauca priorizar la inversión en saneamiento básico esta acción:',
    options: [
      'Viola la autonomía municipal porque Zaragoza puede decidir no priorizar eso.',
      'Es una directriz dentro del marco de la coordinación entre niveles de gobierno para abordar problemas regionales comunes.',
      'Debe ser aprobada primero por los concejos municipales para ser válida.',
      'Es un acto de la rama legislativa departamental.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 16,
    question: 'Una comunidad ribereña en Zaragoza está preocupada porque una empresa minera planea utilizar mercurio en sus operaciones río arriba. Ellos quieren que la decisión sobre si permitir o no este tipo de minería en su municipio sea tomada por todos los ciudadanos en las urnas. ¿Qué mecanismo de participación deberían solicitar?',
    options: [
      'Un Cabildo Abierto.',
      'Una Consulta Popular municipal.',
      'Una Revocatoria del Mandato del alcalde.',
      'Una Iniciativa Legislativa.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 17,
    question: 'Un grupo de jóvenes de Zaragoza quiere presentar al Concejo Municipal un proyecto para crear una casa de la juventud con enfoque cultural y deportivo. ¿Qué mecanismo de participación es el más adecuado para esto?',
    options: [
      'El Referendo para que todos los ciudadanos lo aprueben.',
      'El Voto eligiendo concejales que prometan la casa de la juventud.',
      'La Iniciativa Popular presentando el proyecto de acuerdo con las firmas de apoyo requeridas.',
      'La Acción de Tutela para exigir la casa como un derecho.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 18,
    question: 'Durante una crisis por el desabastecimiento de agua en la cabecera municipal la comunidad organiza una gran reunión en el coliseo cubierto a la que invitan al alcalde y a los concejales para que escuchen sus propuestas y exijan soluciones. Esta reunión si es convocada formalmente por el Concejo para debatir un asunto público con la ciudadanía se denomina:',
    options: [
      'Veeduría Ciudadana.',
      'Consulta Popular.',
      'Cabildo Abierto.',
      'Revocatoria del Mandato.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 19,
    question: 'Un alcalde de Zaragoza es acusado por un comité de veeduría de no cumplir con su plan de desarrollo y de desviar recursos. La comunidad inicia un proceso para destituirlo antes de que termine su período. Este proceso se conoce como:',
    options: [
      'Referendo Revocatorio.',
      'Juicio político.',
      'Acción de Cumplimiento.',
      'Revocatoria del Mandato.'
    ],
    correct: 3,
    points: 1
  },
  {
    id: 20,
    question: 'La diferencia fundamental entre un Referendo y una Consulta Popular es que:',
    options: [
      'El Referendo es solo para temas constitucionales y la Consulta para temas legales.',
      'El Referendo aprueba o rechaza una norma existente o propuesta mientras que la Consulta Popular pregunta sobre un asunto de trascendencia para que los gobernantes decidan en consecuencia.',
      'En el Referendo vota todo el país en la Consulta solo vota un municipio.',
      'No hay diferencia son sinónimos.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 21,
    question: 'Un consejo comunitario afrocolombiano a orillas del río Cacerí se entera de un proyecto de exploración petrolera en su territorio. La Constitución y la ley les otorgan un derecho fundamental a ser consultados previamente y de buena fe. Este derecho se materializa a través de:',
    options: [
      'Una simple reunión informativa.',
      'Un proceso de Consulta Previa que puede incluir acuerdos y tiene carácter vinculante.',
      'Una elección popular de sus representantes.',
      'Una Acción de Tutela colectiva.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 22,
    question: 'La Acción Popular es el mecanismo idóneo para proteger derechos e intereses colectivos. ¿Cuál de los siguientes casos en Zaragoza podría ser objeto de una Acción Popular?',
    options: [
      'El derecho a la educación de un niño que es rechazado en una escuela.',
      'El derecho a la salud de una señora a la que no le entregan sus medicamentos.',
      'La contaminación del río por vertimientos de una mina que afecta la salud de toda la comunidad y el ecosistema.',
      'El salario no pagado a un trabajador de una finca bananera.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 23,
    question: 'Un ciudadano de Zaragoza quiere saber en qué se está gastando el presupuesto participativo del año anterior. Presenta un escrito formal a la Alcaldía solicitando los informes de ejecución. ¿Qué derecho fundamental está ejerciendo?',
    options: [
      'Acción de Cumplimiento.',
      'Derecho de Petición.',
      'Acción de Tutela.',
      'Revocatoria del Mandato.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 24,
    question: 'Para que la participación ciudadana sea real y no solo un discurso la Constitución de 1991 la consagró como:',
    options: [
      'Una opción para las comunidades organizadas.',
      'Un derecho fundamental y un principio esencial del Estado.',
      'Un deber de los ciudadanos obligatorio en todos los casos.',
      'Una facultad exclusiva de los partidos políticos.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 25,
    question: 'La principal diferencia entre una Acción de Tutela y una Acción de Cumplimiento radica en su objetivo:',
    options: [
      'La Tutela protege derechos fundamentales vulnerados; el Cumplimiento obliga a una autoridad a aplicar una ley o un acto administrativo que está incumpliendo.',
      'La Tutela es para derechos individuales; el Cumplimiento para derechos colectivos.',
      'La Tutela solo procede contra particulares; el Cumplimiento solo contra autoridades.',
      'La Tutela se presenta ante la Corte Constitucional; el Cumplimiento ante el Consejo de Estado.'
    ],
    correct: 0,
    points: 1
  },
  {
    id: 26,
    question: 'Un grupo de mineras ilegales invade un territorio de la comunidad afro de Zaragoza. Además de la denuncia penal ¿qué acción constitucional podría ser útil para proteger el derecho colectivo al territorio?',
    options: [
      'Acción de Tutela individual por cada miembro de la comunidad.',
      'Acción Popular para proteger el derecho al goce de un ambiente sano y la moral administrativa.',
      'Una nueva Consulta Popular.',
      'Una Iniciativa Legislativa para cambiar el Código de Minas.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 27,
    question: 'Un trabajador social que facilita un taller en un corregimiento escucha a un campesino decir: "Para qué participar si siempre ganan los mismos". ¿Qué argumento basado en la guía podría utilizar para motivar la participación?',
    options: [
      '"Tiene razón es mejor no gastar energías".',
      '"La participación es un derecho que tenemos para influir en las decisiones que nos afectan y vigilar a nuestros gobernantes; es una herramienta de poder ciudadano".',
      '"La participación es obligatoria por ley si no votan les ponen multa".',
      '"Participar solo sirve para pedir favores a los políticos".'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 28,
    question: 'La "cultura ribereña" mencionada en la web implica formas propias de organización y toma de decisiones. ¿Cómo se relaciona esto con los mecanismos de participación ciudadana?',
    options: [
      'No se relaciona los mecanismos están en la Constitución y son iguales para todos.',
      'El Estado debe respetar esas formas propias pero los mecanismos formales son los únicos válidos para decidir.',
      'Un trabajador social debe conocer ambas: los mecanismos formales y las formas de organización local para facilitar puentes de diálogo y empoderamiento.',
      'La cultura ribereña debe adaptarse a los mecanismos de participación no al revés.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 29,
    question: '¿Cuál de los siguientes es un ejemplo de cómo el Derecho de Petición puede ser una herramienta de incidencia para una asociación de pescadores?',
    options: [
      'Para pedir la revocatoria del alcalde.',
      'Para solicitar a la Alcaldía un estudio detallado sobre el impacto de la minería en las poblaciones de peces y los planes para mitigarlo.',
      'Para proponer un nuevo proyecto de ley en el Congreso.',
      'Para demandar a una empresa minera por daños ambientales.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 30,
    question: 'Un grupo de mujeres de Zaragoza recoge firmas para que el Concejo estudie su propuesta de crear una ruta de atención para víctimas de violencia de género. ¿Qué mecanismo están activando y ante quién lo presentan?',
    options: [
      'Referendo ante la Registraduría.',
      'Iniciativa Popular ante el Concejo Municipal.',
      'Cabildo Abierto convocando a la comunidad.',
      'Acción de Tutela ante un juez.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 31,
    question: 'Un conflicto ambiental en una ciénaga de Zaragoza enfrenta a mineros artesanales pescadores una empresa turística y el municipio. Si se opta por un enfoque de "gobernanza" para resolverlo ¿qué debería ocurrir?',
    options: [
      'El alcalde toma la decisión final y la impone por decreto.',
      'Un juez decide quién tiene la razón después de un juicio.',
      'Se instala una mesa de diálogo donde todos los actores (comunidad empresa Estado) negocien y busquen acuerdos.',
      'La empresa privada por tener más recursos define las reglas.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 32,
    question: 'La Alcaldía de Zaragoza la Universidad de Antioquia y las asociaciones de pescadores se unen para diseñar un plan de manejo pesquero sostenible. ¿Qué concepto de la guía describe mejor esta forma de actuar?',
    options: [
      'Centralismo.',
      'Burocracia estatal.',
      'Gobernanza participativa.',
      'Ramas del poder público.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 33,
    question: 'Un trabajador social está realizando un diagnóstico participativo sobre las causas de la desnutrición infantil en la zona rural de Zaragoza. ¿En qué etapa del ciclo de las políticas públicas se encuentra?',
    options: [
      'Formulación porque está recogiendo información para diseñar el programa.',
      'Implementación porque ya está aplicando una solución.',
      'Identificación del problema que es la fase inicial para conocer a fondo la situación.',
      'Evaluación porque está midiendo el impacto de programas pasados.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 34,
    question: 'Si basado en el diagnóstico anterior el equipo de trabajo redacta un documento con objetivos metas presupuesto y actividades para un programa de complementación alimentaria ¿en qué etapa del ciclo se encuentra?',
    options: [
      'Identificación del problema.',
      'Formulación de la política pública.',
      'Implementación.',
      'Evaluación ex-ante.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 35,
    question: 'La ejecución del programa de complementación alimentaria que incluye la contratación de nutricionistas la compra de alimentos y las visitas a las familias corresponde a la etapa de:',
    options: [
      'Evaluación.',
      'Formulación.',
      'Implementación.',
      'Diagnóstico.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 36,
    question: 'Un año después de iniciado el programa de complementación alimentaria se contrata a una universidad para que mida si los índices de desnutrición en niños menores de 5 años efectivamente disminuyeron. Esta acción corresponde a la etapa de:',
    options: [
      'Implementación.',
      'Seguimiento y evaluación.',
      'Formulación.',
      'Identificación del problema.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 37,
    question: 'Para un trabajador social el concepto de gobernanza es especialmente relevante porque:',
    options: [
      'Le permite imponer su conocimiento técnico a las comunidades.',
      'Define su rol como un facilitador del diálogo y la construcción de acuerdos entre el Estado y los diversos actores sociales en el territorio.',
      'Le enseña a diseñar leyes en el Concejo Municipal.',
      'Lo prepara para ser un eficiente administrador público.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 38,
    question: 'La etapa de "evaluación" en una política pública de juventud debería responder a preguntas como:',
    options: [
      '¿Cuántas computadoras se compraron?',
      '¿El programa de formación en oficios logró mejorar la empleabilidad de los jóvenes participantes?',
      '¿Quién fue el funcionario que firmó el contrato?',
      '¿Cuál es la tasa de desempleo juvenil en Colombia?'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 39,
    question: 'En un enfoque de gobernanza para el desarrollo rural en Zaragoza ¿cuál de los siguientes actores NO debería tener un asiento en la mesa de diálogo?',
    options: [
      'Representantes de los mineros artesanales.',
      'Voceros de las comunidades afrodescendientes.',
      'Un delegado de una empresa transnacional interesada en la explotación de oro.',
      'Únicamente funcionarios del gobierno municipal ya que son los únicos con legitimidad para decidir.'
    ],
    correct: 3,
    points: 1
  },
  {
    id: 40,
    question: 'Un trabajador social que participa en la formulación de una política pública de vivienda en Zaragoza debe asegurarse de que:',
    options: [
      'El diseño sea técnicamente perfecto sin necesidad de consultar a la comunidad.',
      'Se ajuste estrictamente al presupuesto aunque no resuelva el problema.',
      'Se incorporen las necesidades y saberes de las comunidades sobre los materiales y diseños adecuados al clima y la cultura local.',
      'Se construyan las viviendas lo más rápido posible sin importar la ubicación.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 41,
    question: 'Un trabajador social escucha a un líder comunitario decir: "Es que la ley es una cosa y la realidad otra". ¿Cómo podría analizar esta frase desde los conceptos de la guía?',
    options: [
      'El líder tiene razón la ley no sirve para nada.',
      'Evidencia la brecha entre el deber ser del Estado social de derecho y las dificultades para garantizar derechos en territorios como el Bajo Cauca.',
      'Significa que el líder no entiende la ley y hay que explicársela mejor.',
      'Implica que las comunidades no deben usar la ley sino sus propias formas de justicia.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 42,
    question: 'Al elaborar un diagnóstico comunitario en una zona minera un estudiante de Trabajo Social descubre que la mayoría de los accidentes laborales no se reportan. Para abordar esto necesita conocer:',
    options: [
      'Solo las normas sobre salud ocupacional.',
      'Las rutas de atención en salud (Derecho a la salud acción de tutela) y los mecanismos de inspección laboral (función del Ministerio de Trabajo).',
      'La forma de organizar una cooperativa de mineros.',
      'Las técnicas para mejorar la seguridad en las minas.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 43,
    question: 'Un proyecto de ley en el Congreso busca flexibilizar aún más la consulta previa para proyectos mineros. Como trabajador social que trabaja con comunidades afro en el Bajo Cauca ¿cuál sería tu posición y acción más coherente?',
    options: [
      'Apoyar el proyecto porque traerá inversión y empleo.',
      'Opinar que es un tema político en el que no te debes involucrar.',
      'Analizar críticamente el proyecto a la luz de los estándares de derechos humanos y los mecanismos de participación y socializar sus posibles implicaciones con las comunidades para que ellas mismas decidan cómo actuar.',
      'Organizar un bloqueo de la vía inmediatamente.'
    ],
    correct: 2,
    points: 1
  },
  {
    id: 44,
    question: 'La existencia de la "cultura ribereña" (minería pesca tradiciones afro) implica que los conceptos de Estado y participación deben ser:',
    options: [
      'Aplicados de manera idéntica a como se aplican en una gran ciudad.',
      'Interpretados y puestos en diálogo con las cosmovisiones y formas de organización propias del territorio.',
      'Reemplazados por las prácticas tradicionales ya que el Estado no tiene legitimidad allí.',
      'Enseñados a la comunidad para que abandonen sus "creencias atrasadas".'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 45,
    question: 'Un compañero de estudio dice: "Para qué aprender tanto de política si yo solo quiero trabajar con familias en lo social". ¿Cómo le responderías usando los argumentos de la guía?',
    options: [
      '"Tienes razón eso es perder el tiempo".',
      '"Porque los problemas de las familias siempre están atravesados por el contexto político y las decisiones del Estado y debemos saber cómo actuar en ese escenario para defender sus derechos".',
      '"Porque es una materia obligatoria y hay que pasarla".',
      '"Para poder ser director del ICBF algún día".'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 46,
    question: 'Un alcalde decide no convocar al Consejo Territorial de Planeación donde participan comunidades para discutir el Plan de Desarrollo. ¿Qué principios de la guía está violando esta acción?',
    options: [
      'El principio de división de poderes.',
      'Los principios de participación ciudadana y gobernanza que exigen incluir a los actores sociales en las decisiones que afectan el territorio.',
      'El principio de unidad nacional.',
      'El principio de legalidad pero solo si el consejo es obligatorio por ley.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 47,
    question: 'La característica de "audio para cada pregunta" en la web examen-1z9p.vercel.app es un ejemplo de una buena práctica pedagógica porque:',
    options: [
      'Hace el examen más entretenido.',
      'Atiende a principios de accesibilidad e inclusión para estudiantes con diferentes estilos de aprendizaje o dificultades de lectoescritura como recomienda la guía.',
      'Es una tecnología moderna que impresiona a los estudiantes.',
      'Permite a los estudiantes escuchar las preguntas mientras hacen otra cosa.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 48,
    question: 'Un trabajador social que acompaña a una Junta de Acción Comunal en Zaragoza les explica que el mecanismo de "Veeduría Ciudadana" (no explicado en detalle en la guía pero derivado de la participación) les sirve para:',
    options: [
      'Elegir a los miembros de la junta.',
      'Vigilar de manera autónoma la ejecución de una obra pública como la construcción de un puente.',
      'Revocar el mandato del alcalde.',
      'Presentar proyectos al Concejo.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 49,
    question: 'Si una comunidad en Zaragoza siente que sus derechos colectivos al territorio y a la identidad cultural están siendo gravemente vulnerados por una decisión administrativa ¿cuál sería la ruta de acción más completa que un trabajador social podría sugerir?',
    options: [
      'Solo una Acción de Tutela.',
      'Una combinación de movilización social uso del derecho de petición para obtener información solicitud de medidas cautelares y eventualmente una Acción Popular o una denuncia internacional.',
      'Abandonar el territorio porque la ley no los protege.',
      'Contratar un abogado particular para que los represente.'
    ],
    correct: 1,
    points: 1
  },
  {
    id: 50,
    question: 'Después de estudiar la guía y explorar la web del examen ¿cuál consideras que es el objetivo pedagógico fundamental de este ejercicio para un futuro trabajador social en el Bajo Cauca?',
    options: [
      'Aprender de memoria las tres ramas del poder y los mecanismos de participación.',
      'Aprobar un examen de la universidad.',
      'Desarrollar la capacidad de analizar críticamente la realidad sociopolítica del territorio y actuar profesionalmente para fortalecer la democracia y la exigibilidad de derechos desde las comunidades.',
      'Convertirse en un experto en leyes colombianas.'
    ],
    correct: 2,
    points: 1
  }
];

export const getTotalPoints = (): number => {
  return questions.reduce((total, q) => total + q.points, 0);
};
