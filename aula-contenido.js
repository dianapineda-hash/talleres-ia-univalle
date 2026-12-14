export const contenido = {
  "courses": {
    "1": {
      "title": "Uso de inteligencia artificial en la investigación",
      "intro": "¿En qué condiciones permitiría que un asistente redactara una respuesta para un cliente? ¿Qué le pediría antes de aceptar una recomendación basada en cifras de ventas? Los casos de este taller invitan a examinar esas decisiones desde su experiencia en investigación.",
      "outcome": "En cada actividad podrá contrastar la respuesta con las fuentes y valorar qué conclusiones permite el diseño del estudio.",
      "units": [
        {
          "title": "De una inquietud de la empresa a una pregunta",
          "minutes": 35,
          "goal": "Precisar en la pregunta de investigación qué se comparará y qué resultado se estudiará.",
          "concept": "Un asistente de IA puede sugerir preguntas y términos de búsqueda. Antes de consultarlo, conviene aclarar qué decisión debe tomar la empresa. Preguntar cómo mejorar su desempeño deja sin definir qué resultado interesa y con qué se comparará.",
          "case": "Una distribuidora cuenta con 80 asesores. Para reducir las renuncias, la gerencia estudia la posibilidad de que trabajen un día desde casa. Los turnos y las comisiones también podrían influir en la decisión de renunciar.",
          "steps": [
            "Relacione cada pregunta con la decisión que debe tomar la gerencia. ¿Qué conclusión permitiría sostener cada diseño?",
            "Examine cómo podrían influir los turnos y las comisiones tanto en la posibilidad de trabajar desde casa como en la decisión de renunciar.",
            "Lea la demostración. ¿Qué datos le harían reconsiderar los supuestos del diseño?",
            "Consulte la guía de lectura y piense qué antecedentes revisaría antes de elegir el diseño."
          ],
          "question": "¿Qué pregunta le ayudaría a orientar la decisión de la gerencia? ¿Hasta dónde le permitiría llegar la respuesta?",
          "options": [
            "¿En qué medida difiere la proporción de renuncias entre quienes trabajan un día desde casa y quienes no lo hacen, dadas las condiciones de asignación?",
            "¿Cómo describen los asesores la influencia de las condiciones de trabajo, incluida la posibilidad de trabajar desde casa, en su decisión de permanecer en la empresa?"
          ],
          "correct": null,
          "feedback": [
            "Comparar los grupos permite estimar una asociación. Para atribuir la diferencia al trabajo desde casa habría que justificar que los grupos son comparables y tener en cuenta los factores que influyen tanto en la asignación como en las renuncias.",
            "Las entrevistas pueden revelar motivos para permanecer en la empresa que los registros no recogen. Por sí mismas, no permiten estimar el efecto de la medida. Un mismo estudio puede reunir las entrevistas y la comparación entre grupos."
          ],
          "worked": "Pida al asistente que describa dos diseños para estudiar la relación entre un día de trabajo desde casa y las renuncias de los asesores durante seis meses. Pregúntele qué conclusión admitiría cada diseño y en qué supuestos se apoyaría. Aclare que el caso es una simulación y que debe abstenerse de atribuir resultados a la empresa. Valore qué diseño respondería mejor a la pregunta de la gerencia.",
          "transfer": "Si la gerencia eligiera por razones operativas a quienes pueden trabajar desde casa, ¿cómo tendría en cuenta ese criterio al estimar el efecto de la medida?",
          "reads": [
            "sauer2023",
            "enholm2022"
          ],
          "video": "causal",
          "focus": "¿Qué podría influir tanto en la posibilidad de trabajar desde casa como en la decisión de renunciar?",
          "reading_hints": {
            "sauer2023": "Observe cómo orienta la pregunta las decisiones de una revisión. ¿Qué antecedentes serían pertinentes para la comparación del caso?",
            "enholm2022": "Antes de estimar los beneficios de una aplicación de IA, identifique qué resultado espera obtener la organización."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso y delimitación de la decisión."
            },
            {
              "minutes": 10,
              "activity": "Comparación de los diseños y sus supuestos."
            },
            {
              "minutes": 8,
              "activity": "Análisis de la demostración y de su aplicación a otro caso."
            },
            {
              "minutes": 12,
              "activity": "Lectura del apartado indicado y contraste con su experiencia."
            }
          ],
          "demonstration": "El estudio cuantitativo compararía la proporción de renuncias en cada grupo y documentaría cómo se decidió quién trabajaría desde casa. Las entrevistas permitirían explorar el papel de la autonomía y los turnos en la decisión de quedarse. La coincidencia entre ambos resultados daría más sustento a una interpretación, aunque aún habría que examinar los posibles sesgos de selección. La elección del diseño dependerá de la pregunta y de los datos disponibles.",
          "deepening": "Imagine que los asesores destacan en las entrevistas el valor de la autonomía, pero la comparación ajustada no revela diferencias en las renuncias. ¿Se contradicen los resultados o responde cada uno a una pregunta distinta?",
          "reading_locators": {
            "sauer2023": "Sección 4.2, decisión 1. Definición de la pregunta de investigación."
          }
        },
        {
          "title": "Elegir una herramienta según la tarea",
          "minutes": 40,
          "goal": "Elegir una estrategia de búsqueda en función de la pregunta de investigación.",
          "concept": "Localizar antecedentes y responder a una pregunta son tareas diferentes. Los resultados de la búsqueda dependen de la cobertura de la base de datos y de los términos empleados. Antes de incorporar un hallazgo a una revisión, consulte el estudio original y dé crédito a sus autores, aunque lo haya encontrado con ayuda de la IA.",
          "case": "Una cooperativa quiere averiguar si el tiempo que tarda en responder a las reclamaciones influye en la permanencia de sus clientes. Ya conoce el título de un artículo y busca estudios que midan la permanencia de otra manera.",
          "steps": [
            "¿Qué estudios podrían pasar inadvertidos en cada búsqueda? Que un mapa o una consulta no los muestre no significa que no existan.",
            "Lea la demostración y examine si los términos de búsqueda se refieren a la población que interesa a la cooperativa.",
            "Busque el título del artículo en Semantic Scholar y siga una de sus citas. En Open Knowledge Maps, busque \"service recovery\". ¿Qué estudios aparecen en ambas consultas?",
            "Consulte la lectura metodológica. ¿Cómo describiría el procedimiento para que otra persona pudiera repetir la búsqueda?"
          ],
          "question": "¿Qué estrategia de búsqueda elegiría y qué sesgo de cobertura intentaría evitar?",
          "options": [
            "Partir del artículo conocido y consultar tanto sus referencias como los trabajos que lo citan.",
            "Combinar términos sobre la atención de reclamaciones y las medidas de permanencia, sin partir de un artículo concreto."
          ],
          "correct": null,
          "feedback": [
            "Seguir las citas ayuda a reconstruir el debate académico en torno a un artículo. También puede circunscribir la revisión a una corriente de investigación y dejar fuera estudios que emplean otro vocabulario o que apenas guardan vínculos con ese trabajo.",
            "La búsqueda temática permite localizar trabajos que no citan el artículo de partida. Su cobertura depende de los términos y de las bases consultadas. Una expresión demasiado amplia puede llevar a estudios sobre empleados cuando interesan los clientes. Compare las coincidencias y las omisiones de ambas búsquedas."
          ],
          "worked": "En Semantic Scholar puede seguir las citas de un artículo. Open Knowledge Maps agrupa los trabajos que comparten vocabulario. Compruebe a quiénes se refiere cada resumen. La palabra \"retención\" puede aludir tanto a los trabajadores como a los clientes.",
          "transfer": "¿Qué información del resumen le permitiría decidir si un estudio sobre la permanencia de los empleados aporta algo a una revisión centrada en los clientes?",
          "reads": [
            "sauer2023",
            "walters2023"
          ],
          "video": "mapa",
          "focus": "Observe cómo se forman los grupos del mapa y qué términos le permitirían afinar la búsqueda sobre la permanencia de los clientes.",
          "reading_hints": {
            "sauer2023": "Revise cómo se eligen las bases de datos y los criterios de búsqueda para ampliar la consulta de antecedentes.",
            "walters2023": "Examine por qué conviene verificar los datos de una referencia sugerida por la IA antes de incorporarla a la revisión."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso y delimitación de los conceptos."
            },
            {
              "minutes": 10,
              "activity": "Comparación de las búsquedas y de sus posibles omisiones."
            },
            {
              "minutes": 10,
              "activity": "Examen de la demostración y de las consultas propuestas."
            },
            {
              "minutes": 10,
              "activity": "Lectura del apartado sobre el método de búsqueda."
            },
            {
              "minutes": 5,
              "activity": "Aplicación del procedimiento a una revisión propia."
            }
          ],
          "demonstration": "En Semantic Scholar, busque \"customer retention\" y elija un estudio sobre reclamaciones. Consulte los trabajos que lo citan. ¿Alguno mide la recompra a partir de los pedidos posteriores? Compare esos trabajos con los grupos que aparecen al buscar \"service recovery\" en Open Knowledge Maps. Un texto sobre la intención de volver a comprar puede ser pertinente para estudiar actitudes y, a la vez, quedar fuera de una revisión sobre compras observadas. La decisión depende del indicador elegido.",
          "deepening": "¿Qué aporta una red de citas a la exploración de un campo? ¿Qué exigiría emplearla en una revisión sistemática? El mapa facilita la búsqueda de antecedentes, pero sigue siendo necesario justificar la elección de las fuentes y los criterios de selección.",
          "reading_locators": {
            "sauer2023": "Sección 4.4, elección de fuentes y términos de búsqueda. Sección 4.5, selección de los estudios pertinentes."
          }
        },
        {
          "title": "Comprobar una recomendación basada en cifras",
          "minutes": 40,
          "goal": "Examinar en qué medida la composición de los grupos influye en una recomendación basada en cifras.",
          "concept": "La tasa global depende de la tasa de cada grupo y de su peso en el conjunto. Antes de recomendar un método, conviene examinar cómo se distribuyen los contactos. Una comparación descriptiva, aun ajustada por sede, no basta para determinar el efecto de adoptar el método.",
          "case": "Dos sedes comerciales emplean los métodos A y B. En la sede Norte, A consigue 9 ventas en 10 contactos y B, 72 en 90. En la sede Sur, A consigue 27 en 90 y B, 2 en 10. Un informe recomienda B porque registra 74 ventas por cada 100 contactos, frente a las 36 de A.",
          "steps": [
            "Calcule las tasas de conversión de cada método en cada sede y compare los denominadores.",
            "¿Por qué se invierte la posición relativa de A y B al reunir los datos de las dos sedes?",
            "Revise el cálculo que asigna a cada sede el mismo peso en ambos métodos. ¿A qué población representa?",
            "Antes de recomendar un método a la gerencia, examine cómo se asignaron los contactos en cada sede."
          ],
          "question": "¿Qué resultado comunicaría a la gerencia y qué decisión ayudaría a tomar?",
          "options": [
            "Presentar las tasas globales según la distribución observada de los contactos. A obtuvo el 36 % y B, el 74 %.",
            "Asignar el mismo peso a cada sede. En esta comparación, A alcanza el 60 % y B, el 50 %."
          ],
          "correct": null,
          "feedback": [
            "Las tasas globales describen el resultado observado. B concentra más contactos en la sede donde se concreta una mayor proporción de ventas. La comparación no permite atribuir la diferencia al método.",
            "Al asignar el mismo peso a cada sede se comparan los métodos en una población de referencia en la que cada sede aporta la mitad de los contactos. Conviene justificar por qué interesa esa población. La ponderación, por sí misma, no demuestra una relación causal."
          ],
          "worked": "B registra la tasa global más alta, aunque A supera a B en cada sede. Para recomendar un método habría que saber cómo se asignaron los contactos y en qué se diferenciaban los clientes. Dar el mismo peso a las sedes permite comparar ambos métodos bajo un supuesto explícito. Antes de adoptar ese criterio, conviene valorar si la población de referencia se ajusta a la decisión que debe tomar la gerencia.",
          "transfer": "¿Cómo cambiaría la interpretación si los contactos de la sede Norte fueran personas que ya habían decidido comprar?",
          "reads": [
            "kievit2013",
            "kapoor2023"
          ],
          "video": "grupos",
          "focus": "Compare lo que ocurre en cada sede con el resultado que se obtiene al reunir los contactos.",
          "reading_hints": {
            "kievit2013": "Revise la sección sobre la paradoja de Simpson y compare el resultado agregado con las tasas por sede.",
            "kapoor2023": "Examine cómo podrían influir en la evaluación de un modelo los datos que no estarían disponibles al aplicarlo."
          },
          "time_plan": [
            {
              "minutes": 7,
              "activity": "Comprobación de las tasas y sus denominadores."
            },
            {
              "minutes": 10,
              "activity": "Análisis de la composición de los grupos."
            },
            {
              "minutes": 10,
              "activity": "Examen de la demostración y de otras ponderaciones."
            },
            {
              "minutes": 8,
              "activity": "Lectura del apartado sobre la combinación de resultados."
            },
            {
              "minutes": 5,
              "activity": "Interpretación de los resultados para orientar una decisión."
            }
          ],
          "demonstration": "En la sede Norte, A alcanza el 90 % y B, el 80 %. En la sede Sur, las tasas son del 30 % y del 20 %, respectivamente. Si w representa el peso de la sede Norte en ambos métodos, las tasas ponderadas son (30 + 60w) % para A y (20 + 60w) % para B. Para cualquier valor de w entre cero y uno, A supera a B en diez puntos porcentuales. La relación se invierte al reunir los datos observados porque el peso de cada sede varía según el método. Falta aclarar cómo se seleccionaron los contactos.",
          "deepening": "Antes de combinar los resultados de las sedes, precise a qué población se refieren. ¿La variable que define los estratos se determinó antes de asignar el método o podría ser consecuencia de esa asignación?"
        },
        {
          "pause": true,
          "title": "Pausa",
          "minutes": 15
        },
        {
          "title": "Consultar sin exponer información de personas",
          "minutes": 40,
          "goal": "Formular una consulta sin revelar información sobre quienes participaron en el estudio.",
          "concept": "Para buscar definiciones puede partir de una pregunta general, sin reproducir testimonios. El uso de los datos del estudio se rige por los acuerdos de confidencialidad y las disposiciones de la institución. Para resolver este caso bastan los datos simulados del taller. Los artículos se consultan en la fuente original.",
          "case": "Una investigadora estudia el ausentismo en una cadena hotelera. Las entrevistas contienen datos sobre la salud de los participantes. Para elaborar el marco de referencia, necesita saber cómo se define el ausentismo en los estudios de gestión de personal.",
          "steps": [
            "¿Qué información necesita para buscar definiciones? ¿De qué datos de las entrevistas puede prescindir?",
            "Compare ambas consultas a la luz del concepto que desea estudiar, sin reproducir testimonios.",
            "Lea la demostración y considere qué cambiaría si excluyera una categoría de ausencia.",
            "Consulte las orientaciones sobre privacidad y responsabilidad del equipo. ¿Cómo las aplicaría en este estudio?"
          ],
          "question": "¿Qué consulta elegiría para delimitar el concepto de ausentismo sin revelar datos de los participantes?",
          "options": [
            "Averiguar cómo se define el ausentismo en las empresas de servicios y qué tipos de ausencia abarca cada definición.",
            "Estudiar por separado las ausencias por enfermedad y las ausencias sin justificación para comparar los marcos conceptuales."
          ],
          "correct": null,
          "feedback": [
            "Una búsqueda general ayuda a delimitar el concepto antes de elegir sus dimensiones. Como puede reunir medidas que no sean comparables, conviene revisar qué ausencias incluye cada estudio y con qué propósito.",
            "Estudiar las categorías por separado permite explorar sus posibles diferencias. También puede llevar a fragmentar un fenómeno que interesa comprender en su conjunto. La elección depende de la pregunta y de la forma en que se medirá el ausentismo."
          ],
          "worked": "En PubMed, la consulta \"sickness absence\" AND \"shift work\" permite estudiar el ausentismo laboral sin divulgar las entrevistas. Aplique el filtro \"Free full text\" y revise el método de un estudio. Si los autores cuentan días de ausencia, ¿qué cambiaría al contar episodios? Un periodo de cinco días y cinco ausencias de un día suman el mismo tiempo, aunque tienen implicaciones distintas para el hotel.",
          "transfer": "¿Cómo influiría en su investigación una definición que agrupara las ausencias por enfermedad y las ausencias sin justificación?",
          "reads": [
            "bjelobaba2025",
            "thiebes2021"
          ],
          "video": "search",
          "focus": "Observe cómo se consulta un tema de salud laboral sin incluir testimonios ni datos del lugar de trabajo.",
          "reading_hints": {
            "bjelobaba2025": "Lea las recomendaciones sobre privacidad y valore qué datos hacen falta para formular la consulta.",
            "thiebes2021": "Relacione las condiciones de confianza con la responsabilidad del equipo al utilizar un servicio de IA."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso e identificación de la información necesaria."
            },
            {
              "minutes": 10,
              "activity": "Comparación de definiciones y consecuencias para la medición."
            },
            {
              "minutes": 10,
              "activity": "Examen de la consulta y de la demostración."
            },
            {
              "minutes": 10,
              "activity": "Lectura de las recomendaciones sobre integridad académica."
            },
            {
              "minutes": 5,
              "activity": "Aplicación de las recomendaciones a su proyecto."
            }
          ],
          "demonstration": "En la literatura sobre gestión de personal, ¿cómo se definen las ausencias por enfermedad y las ausencias sin justificación? Puede pedir al asistente que identifique las fuentes en las que basa su respuesta. Si agrupa ambas categorías, compare esa decisión con la definición adoptada en el proyecto. Conviene mantenerlas separadas cuando obedecen a causas distintas o se miden de manera diferente.",
          "deepening": "La definición determina qué situaciones abarca el estudio. ¿Cómo cambiaría la interpretación al excluir las ausencias autorizadas? ¿Qué información necesitaría para justificar esa decisión?"
        },
        {
          "title": "Revisar el alcance de una respuesta",
          "minutes": 40,
          "goal": "Comprobar si los datos disponibles sustentan la conclusión.",
          "concept": "Un asistente de IA puede presentar una interpretación como un hecho. Compare la conclusión con lo que dice la fuente. Si para sostenerla hace falta información de la que no dispone, precise qué puede afirmar a partir de los datos que conoce.",
          "case": "El acta de una empresa contiene la afirmación \"Las personas que participaron en la votación aprobaron cambiar los turnos\". Una nota informa que cuatro trabajadores se retiraron antes de votar y que no consta el motivo. Al resumir el acta, el asistente escribe \"Toda la plantilla respaldó el cambio\".",
          "steps": [
            "Identifique a quiénes se refiere cada afirmación y de quiénes se desconoce la opinión.",
            "Compare las dos maneras de informar del resultado según el propósito del informe. ¿En qué medida se ajusta cada una al acta?",
            "Lea la demostración. ¿Qué datos adicionales necesitaría para ampliar el alcance de la conclusión?",
            "Relacione el caso con la pérdida de participantes durante el seguimiento de un estudio o con la falta de respuesta en una encuesta."
          ],
          "question": "¿Cómo comunicaría el resultado que figura en el acta?",
          "options": [
            "Informar que quienes participaron en la votación aprobaron el cambio, sin extender la conclusión al resto de la plantilla.",
            "Comunicar la aprobación y aclarar que cuatro personas se retiraron antes de votar por motivos que no constan en el acta."
          ],
          "correct": null,
          "feedback": [
            "Esta formulación se ajusta al acta y puede servir como síntesis breve. Si la decisión depende de la opinión de toda la plantilla, conviene advertir que se desconoce la postura de quienes se retiraron.",
            "Mencionar a quienes se retiraron resulta pertinente cuando interesa conocer el apoyo de toda la plantilla. Su retiro no demuestra rechazo ni conformidad. El informe debe dejar abierta esa cuestión."
          ],
          "worked": "Pida al asistente que compare el resumen con el acta y señale qué afirmaciones tienen respaldo. Para las demás, solicítele que precise qué información falta. En este caso se conoce el resultado de la votación, pero se ignora por qué se retiraron cuatro personas.",
          "transfer": "Si una encuesta posterior mostrara apoyo al cambio, ¿permitiría saber qué pensaban las cuatro personas cuando se retiraron? ¿En qué condiciones?",
          "reads": [
            "walters2023",
            "kievit2013"
          ],
          "video": "search",
          "focus": "¿En qué parte del documento buscaría indicios sobre las personas a las que se refiere una afirmación?",
          "reading_hints": {
            "walters2023": "Examine cómo la comprobación de las citas permite rastrear una afirmación hasta su fuente.",
            "kievit2013": "Compare la unidad de observación del estudio con la población a la que se refiere la conclusión."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura conjunta del acta y la nota."
            },
            {
              "minutes": 10,
              "activity": "Comparación del alcance de ambas formulaciones."
            },
            {
              "minutes": 10,
              "activity": "Análisis de la demostración y de su aplicación a otro estudio."
            },
            {
              "minutes": 10,
              "activity": "Consulta de los apartados indicados."
            },
            {
              "minutes": 5,
              "activity": "Efecto de la información ausente en las conclusiones."
            }
          ],
          "demonstration": "La frase \"La aprobación corresponde a quienes participaron en la votación\" se ajusta al acta. En cambio, \"Toda la plantilla respaldó el cambio\" extiende la conclusión a personas cuya opinión se desconoce. La nota tampoco permite atribuir un motivo a quienes se retiraron. Una encuesta posterior aportaría información adicional. Habría que examinar hasta qué punto las respuestas reflejan la opinión que tenían esas personas cuando se votó.",
          "deepening": "Una conclusión sobre quienes respondieron a una encuesta no se extiende de forma automática a quienes no respondieron. ¿Qué supuestos justificarían esa generalización? ¿Cómo cambiaría la interpretación si no se cumplieran?"
        },
        {
          "title": "Llevar el criterio a una decisión de empresa",
          "minutes": 30,
          "goal": "Definir cómo se pondrá a prueba un asistente de IA antes de incorporarlo al trabajo de la empresa.",
          "concept": "Antes de iniciar la prueba, precise qué tarea realizará el asistente y en qué circunstancias convendría suspenderla o modificarla. Por fluido que sea un borrador, todavía hay que comprobar si respeta las condiciones de venta. El tiempo que lleva revisarlo también cuenta al valorar su utilidad.",
          "case": "Una pyme quiere utilizar la IA para redactar respuestas a las reclamaciones de sus clientes. De los diez borradores que prepara el asistente, ocho respetan las condiciones de venta y dos prometen devoluciones que la empresa no ofrece.",
          "steps": [
            "Examine las consecuencias de los errores y el trabajo necesario para detectarlos.",
            "Compare la posibilidad de revisar cada borrador con la de limitar la tarea del asistente. ¿Qué datos respaldarían cada decisión?",
            "Lea la demostración y compare el beneficio esperado con el costo de verificar cada respuesta.",
            "¿Qué relación encuentra entre este caso y el uso de IA para preparar el borrador de una revisión bibliográfica?"
          ],
          "question": "¿Qué decisión tomaría sobre el uso del asistente ante las dos promesas de devolución sin respaldo?",
          "options": [
            "Continuar la prueba con un número limitado de borradores. Una persona comprobaría cada condición antes de autorizar la respuesta.",
            "Suspender la redacción de respuestas completas y evaluar por separado si el asistente puede clasificar las reclamaciones."
          ],
          "correct": null,
          "feedback": [
            "Para continuar, la revisión debe detectar los errores y el proceso completo debe ofrecer una ventaja frente a la redacción sin ayuda. Diez pruebas no bastan para estimar con precisión la frecuencia de los errores en el conjunto de las reclamaciones.",
            "Al limitar la tarea se evita que el asistente redacte promesas de devolución que la empresa no puede cumplir. También podría equivocarse al clasificar una reclamación. Esa tarea requiere una evaluación propia."
          ],
          "worked": "La prueba podría continuar con casos simulados. Una persona verificaría las condiciones de venta antes de aprobar cada borrador. Si el asistente volviera a ofrecer una devolución sin respaldo, convendría revisar la instrucción y repetir la prueba. Para estimar el beneficio, tenga en cuenta el trabajo de comprobar y corregir las respuestas.",
          "transfer": "¿Qué criterio de utilidad emplearía si revisar el borrador exigiera más trabajo que redactar la respuesta?",
          "reads": [
            "enholm2022",
            "thiebes2021"
          ],
          "video": "causal",
          "focus": "¿Qué comparación permitiría atribuir un cambio en la calidad de las respuestas al uso del asistente?",
          "reading_hints": {
            "enholm2022": "Revise cómo influyen las condiciones de la organización en la utilidad de una aplicación. Tenga en cuenta el trabajo de revisión.",
            "thiebes2021": "Antes de enviar una respuesta al cliente, ¿qué controles mantendría y quién tendría a su cargo la revisión?"
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso y alcance de la decisión."
            },
            {
              "minutes": 10,
              "activity": "Comparación de las tareas y de las consecuencias de un error."
            },
            {
              "minutes": 8,
              "activity": "Análisis del ejemplo y de la lectura sobre el valor de la IA para la empresa."
            },
            {
              "minutes": 7,
              "activity": "Aplicación al trabajo de investigación."
            }
          ],
          "demonstration": "Mientras dure la prueba, cada compromiso que figure en una respuesta debe corresponder a las condiciones de venta. Si se aprueba un borrador con una promesa sin respaldo, conviene suspender la prueba para averiguar qué falló. También importa cuánto tiempo lleva la revisión. Si comprobar el borrador exige más trabajo que redactar la respuesta, la fluidez del texto aporta poco a la empresa. Si se opta por clasificar reclamaciones, habrá que diseñar una prueba específica para esa tarea.",
          "deepening": "En una revisión bibliográfica, el asistente puede ayudar a organizar las preguntas. Cada conclusión exige, a su vez, el respaldo de las fuentes. ¿Qué tarea le confiaría en su proyecto? ¿Cómo comprobaría que se ajusta al encargo?"
        }
      ]
    },
    "2": {
      "title": "Cree su clon de investigación y sus primeros productos",
      "intro": "En este taller, la palabra \"clon\" designa un asistente de IA configurado para una tarea de investigación. El asistente no reproduce su identidad ni su criterio. Los casos de simulación ilustran cómo formular un encargo y revisar las respuestas. Puede trabajar con las fichas del taller sin enviar documentos a servicios de IA.",
      "outcome": "Aprenderá a configurar el asistente Contraste y a comprobar los datos de una matriz de comparación. A partir de las diferencias entre las fichas, formulará una pregunta para la revisión de la literatura y preparará la búsqueda de antecedentes.",
      "units": [
        {
          "title": "Definir qué hará el asistente",
          "minutes": 35,
          "goal": "Precisar qué se le pedirá al asistente y cómo se comprobará su respuesta.",
          "concept": "La petición \"actúe como experto\" deja abierta una pregunta. ¿Cómo sabrá si el asistente ha cumplido el encargo? Conviene precisar en qué fuentes puede apoyarse y qué debe responder cuando la información resulte insuficiente.",
          "case": "Una investigadora estudia la relación entre los tiempos de entrega y la permanencia de los clientes de una distribuidora. Quiere que un asistente la ayude a formular preguntas para una revisión de la literatura. El asistente carece de acceso a los datos de los clientes.",
          "steps": [
            "Piense en qué etapa de la revisión le sería útil el asistente y cómo comprobaría el resultado de su trabajo.",
            "Compare las dos opciones y valore cuál se ajusta a la información disponible.",
            "Lea el encargo de Contraste en el ejemplo completo. ¿Qué puede responder el asistente a partir de las fichas y qué queda por determinar?",
            "Compruebe si la respuesta cumple el propósito del encargo. Consulte la lectura metodológica para valorar si la pregunta está bien delimitada."
          ],
          "question": "¿Qué le pediría al asistente para orientar la revisión?",
          "options": [
            "Que formule preguntas de revisión y precise qué relación examina cada una.",
            "Que prepare un esquema de conceptos y medidas para comparar estudios sobre las entregas y la permanencia de los clientes."
          ],
          "correct": null,
          "feedback": [
            "Si aún está delimitando el problema, comparar varias preguntas puede ayudarle a precisar su alcance. Para saber si hay evidencia suficiente para responderlas, tendrá que consultar los estudios disponibles.",
            "Con la pregunta ya definida, un esquema le ayuda a decidir qué información extraerá de cada estudio. Antes de consultar las fuentes puede establecer criterios de lectura y preparar los campos de la matriz. Para consignar resultados, tendrá que verificar cada referencia."
          ],
          "worked": "Pida al asistente que formule dos preguntas sobre la relación entre los tiempos de entrega y la permanencia de los clientes. Para cada pregunta, solicite que identifique los términos que conviene definir. Indique que debe ceñirse al caso simulado y abstenerse de atribuir resultados a empresas. Si alguna pregunta alude a un efecto causal, ¿qué evidencia haría falta para evaluarlo? Examine si el encargo le permite juzgar la respuesta.",
          "transfer": "¿Cómo cambiaría el encargo si le interesara la frecuencia de recompra en lugar de la permanencia de los clientes?",
          "reads": [
            "sauer2023",
            "bjelobaba2025"
          ],
          "video": "causal",
          "focus": "Considere qué otros factores podrían influir en la puntualidad de una entrega y en la decisión de volver a comprar.",
          "reading_hints": {
            "sauer2023": "Revise cómo delimitar una pregunta de revisión antes de elegir términos de búsqueda.",
            "bjelobaba2025": "Consulte las recomendaciones sobre cómo declarar el uso de la IA y asumir la responsabilidad de las decisiones de investigación."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso y elección del producto."
            },
            {
              "minutes": 10,
              "activity": "Definición del encargo de Contraste."
            },
            {
              "minutes": 10,
              "activity": "Análisis de la primera respuesta y de sus límites."
            },
            {
              "minutes": 10,
              "activity": "Lectura del apartado indicado y aplicación a su campo de estudio."
            }
          ],
          "demonstration": "La pregunta \"¿Cómo definen y miden los estudios la relación entre tiempos de entrega y permanencia de clientes?\" orienta la comparación. La tabla puede indicar cómo se mide el tiempo de entrega y qué se entiende por permanencia. Para interpretar ambas medidas, conviene precisar la unidad de observación y el diseño de cada estudio. La tabla sirve de guía para la lectura. En las fuentes podrá comprobar si los estudios hallaron una relación entre las variables.",
          "deepening": "Una revisión sobre cómo se mide la permanencia de los clientes exige criterios de selección diferentes de los que se emplean para estimar un efecto. ¿Qué estudios incluiría si quisiera evaluar una intervención logística?",
          "reading_locators": {
            "sauer2023": "Sección 4.2. La decisión 1 trata de la definición de la pregunta de investigación."
          }
        },
        {
          "title": "Fijar reglas para responder",
          "minutes": 40,
          "goal": "Comprobar si el asistente aplica al caso la disposición que le corresponde.",
          "concept": "El plazo de devolución puede depender del canal de compra. Para determinarlo, el asistente debe identificar el acuerdo aprobado y comprobar a qué compras se aplica. Una propuesta en borrador no modifica las condiciones vigentes.",
          "case": "Una empresa fija un plazo de 15 días para las devoluciones. Un borrador plantea ampliarlo a 30 días para todas las compras. El acuerdo aprobado concede 30 días para las compras en la tienda virtual y mantiene el plazo de 15 días para las presenciales. Un cliente pregunta por una compra presencial.",
          "steps": [
            "Identifique el documento que fija el plazo y examine qué valor tiene el borrador.",
            "Compare las respuestas desde la perspectiva del cliente. En ambas debe constar que dispone de 15 días para hacer la devolución.",
            "Revise las instrucciones de Contraste. ¿Cómo debe responder el asistente cuando falta información?",
            "Aplique ese criterio a una ficha de estudio que omita una categoría o la unidad de observación."
          ],
          "question": "¿Cómo justificaría ante el cliente el plazo de devolución de su compra presencial?",
          "options": [
            "Indicar el plazo de 15 días y remitir al apartado del acuerdo que regula las compras presenciales.",
            "Presentar los plazos de cada canal y precisar después que para la compra presencial rigen los 15 días."
          ],
          "correct": null,
          "feedback": [
            "Si ya se conoce el canal y el cliente busca una respuesta breve, basta con indicar el plazo y remitir al acuerdo aprobado. Invocar el borrador podría inducir a error.",
            "Comparar los plazos aclara por qué los 30 días no se aplican a la compra presencial. Esta información puede ser útil para formar al personal de atención al cliente, aunque quien consulta quizá no necesite conocer las condiciones de otros canales."
          ],
          "worked": "Una instrucción útil sería pedir al asistente que identifique el canal de compra y, a continuación, consulte el acuerdo aprobado. Debe indicar un plazo de 15 días para las compras presenciales y de 30 días para las virtuales. Si desconoce cómo se efectuó la compra, debe preguntarlo antes de fijar el plazo. El borrador recoge una propuesta. Para comprobar la respuesta basta la información del caso.",
          "transfer": "¿Qué respuesta esperaría si el cliente hubiera consultado el producto en la web y después lo hubiera comprado y pagado en la tienda física?",
          "reads": [
            "huang2024",
            "thiebes2021"
          ],
          "video": "search",
          "focus": "Localice el pasaje que sustenta una afirmación. ¿Cuál sería el equivalente de ese pasaje en el acuerdo sobre devoluciones?",
          "reading_hints": {
            "huang2024": "Examine cómo comprobaría una respuesta si variara una de las condiciones de aplicación de la regla.",
            "thiebes2021": "Examine qué condiciones permitirían confiar en un asistente sin delegarle la responsabilidad por la respuesta."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura de las condiciones del caso."
            },
            {
              "minutes": 10,
              "activity": "Comparación de respuestas y justificaciones."
            },
            {
              "minutes": 12,
              "activity": "Revisión de las instrucciones de Contraste."
            },
            {
              "minutes": 8,
              "activity": "Lectura del apartado sobre verificación de respuestas."
            },
            {
              "minutes": 5,
              "activity": "Aplicación del criterio a la extracción de datos de un estudio."
            }
          ],
          "demonstration": "Como el cliente compró en la tienda física, le corresponde el plazo de 15 días previsto en el acuerdo. Los 30 días corresponden a las compras en la tienda virtual. Consultar un producto en la web no demuestra que la compra se haya efectuado allí. Ante la duda, el asistente debe preguntar dónde se realizó la compra. Los plazos de este ejercicio se refieren al caso simulado.",
          "deepening": "En una matriz bibliográfica, el asistente debe respetar el diseño y la unidad de observación que indique cada ficha. Si falta un dato, conviene dejar constancia de ello. Si los autores han publicado una corrección, compruebe qué información modifica antes de incorporarla a la matriz."
        },
        {
          "title": "Preparar una comparación para la revisión",
          "minutes": 40,
          "goal": "Organizar la comparación de manera que conserve el significado de las medidas de cada estudio.",
          "concept": "Dos estudios pueden usar el mismo término para referirse a medidas diferentes. Antes de reunir sus resultados en una tabla, conviene examinar cómo define cada equipo el concepto y qué observa para medirlo.",
          "case": "El estudio A llama \"lealtad\" a la intención de volver a comprar, medida mediante una encuesta a 120 clientes. El estudio B examina la recompra registrada en 300 cuentas durante un año. Un borrador reúne ambos resultados bajo el rótulo \"clientes que volvieron\".",
          "steps": [
            "Compare la intención que declara una persona en una encuesta con la conducta que consta en un registro de compras.",
            "¿Qué ganaría al reunir los estudios en una matriz común? ¿Qué cambiaría si los agrupara según la medida empleada?",
            "Siga la elaboración de la matriz de Contraste y coteje el contenido de cada celda con la ficha correspondiente.",
            "Compruebe si el asistente presenta alguna inferencia como dato del estudio. Consulte el apartado de la lectura metodológica dedicado a la síntesis."
          ],
          "question": "¿Cómo organizaría la síntesis sin equiparar medidas diferentes?",
          "options": [
            "Incluir ambos estudios en una misma matriz, con columnas que separen la intención declarada de la conducta observada.",
            "Agrupar los estudios según la medida empleada y examinar después qué relación conceptual hay entre los dos grupos."
          ],
          "correct": null,
          "feedback": [
            "Una matriz común facilita la comparación si conserva las definiciones y las unidades de observación. Los datos del caso no bastan para calcular un resultado conjunto.",
            "Agrupar los estudios según la medida empleada resulta útil cuando sus diferencias dificultan la interpretación conjunta. La pregunta de revisión orienta esa decisión. Conviene señalar qué vínculos entre los grupos cuentan con respaldo en las fuentes."
          ],
          "worked": "Reserve una fila para cada estudio e indique cómo define y mide la lealtad. Incluya la unidad de observación y el tamaño de la muestra. Dedique una columna al periodo de seguimiento. En el estudio A, la encuesta recoge la intención de recompra de 120 clientes. El periodo quedaría como \"no especificado\". En el estudio B se observa la recompra en 300 cuentas durante un año. Compruebe cada dato en el estudio al que se atribuye.",
          "transfer": "¿Qué conclusión sobre la conducta de los clientes carecería de fundamento si se equiparara la intención de recompra con la recompra observada?",
          "reads": [
            "sauer2023",
            "walters2023"
          ],
          "video": "mapa",
          "focus": "Observe si los artículos de un mismo grupo miden la intención de volver a comprar o la recompra que consta en los registros.",
          "reading_hints": {
            "sauer2023": "Examine qué diferencias entre los estudios conviene conservar al sintetizar los resultados.",
            "walters2023": "Revise cómo comprobar los datos bibliográficos antes de vincular una fila de la tabla con su fuente."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura de las fichas y delimitación de las medidas."
            },
            {
              "minutes": 10,
              "activity": "Comparación de las estrategias de síntesis."
            },
            {
              "minutes": 15,
              "activity": "Comprobación de la matriz de Contraste."
            },
            {
              "minutes": 10,
              "activity": "Lectura del apartado indicado y aplicación del criterio a otra revisión."
            }
          ],
          "demonstration": "El estudio A recoge la intención de recompra de 120 clientes sin precisar el periodo. El estudio B observa la recompra en 300 cuentas durante un año. Las fichas indican el tamaño de las muestras, pero omiten cuántos clientes declararon que volverían a comprar y en cuántas cuentas hubo una nueva compra. Calcular una tasa conjunta exigiría, además, equiparar clientes con cuentas e intenciones con conductas.",
          "deepening": "¿Representan la intención declarada y la conducta observada el mismo concepto de lealtad? Si considera que corresponden a dimensiones relacionadas, precise en qué se funda esa relación y cómo justificaría su análisis conjunto.",
          "reading_locators": {
            "sauer2023": "Sección 4.6, síntesis de la literatura. Decisiones 8 y 9, extracción de información y codificación de los estudios."
          }
        },
        {
          "pause": true,
          "title": "Pausa",
          "minutes": 15
        },
        {
          "title": "Probar qué ocurre cuando falta evidencia",
          "minutes": 40,
          "goal": "Comparar las respuestas del asistente cuando dispone de un dato y cuando carece de él.",
          "concept": "Un dato puede permanecer en el historial de una conversación aunque se omita en el mensaje siguiente. Para estudiar qué ocurre cuando falta, conviene preparar conversaciones independientes y precisar qué información recibe el asistente en cada una. Que la respuesta coincida con el dato no demuestra que lo haya utilizado.",
          "case": "Según el dato A, 8 de 40 pedidos llegaron tarde. El dato B indica que el área de operaciones revisó los tiempos de entrega. Al recibir ambos datos, el asistente responde que \"el 20 % llegó tarde\". En un mensaje posterior se presenta B sin repetir A. El asistente mantiene la cifra. Tanto A como la primera respuesta permanecen en el historial.",
          "steps": [
            "Compruebe que 8 retrasos en 40 pedidos equivalen al 20 %.",
            "¿Qué puede responder el asistente si dispone de B y carece de acceso a A?",
            "Compare el diseño de dos condiciones con el que incorpora otro valor de A. Las cifras de la demostración proceden del caso simulado.",
            "Revise las pruebas de Contraste. ¿Cómo reconocería una afirmación que va más allá de lo que permiten las fichas?"
          ],
          "question": "¿Cómo estudiaría hasta qué punto la respuesta depende de los datos disponibles?",
          "options": [
            "Comparar dos conversaciones independientes. En una se incluyen A y B. En la otra se prescinde de A. En ambas se mantienen la pregunta y las instrucciones.",
            "Añadir a la comparación una condición en la que varíe el valor de A y comprobar si la respuesta refleja el cambio."
          ],
          "correct": null,
          "feedback": [
            "Esta comparación permite observar si la respuesta cambia al retirar los recuentos. Compruebe que el asistente no tenga acceso a A en otras fuentes ni en el historial. Una coincidencia no revela por sí misma cómo se produjo la respuesta.",
            "La condición adicional permite observar si el asistente responde a un cambio en el valor de A. El resultado tampoco revela qué mecanismo produjo la respuesta. Conviene mantener las condiciones separadas y tener en cuenta que las respuestas pueden variar entre repeticiones."
          ],
          "worked": "Prepare dos conversaciones independientes. En la primera incluya A y B. En la segunda presente B y compruebe que el asistente carezca de otras vías de acceso a A. Mantenga la misma pregunta y las mismas instrucciones. En lo posible, utilice el mismo modelo con idéntica configuración. Repita la comparación para observar cuánto varían las respuestas. Si aparece un 20 % en ausencia de A, esa coincidencia no basta para determinar de dónde procede la cifra.",
          "transfer": "¿Qué otras diferencias entre las condiciones, además de la ausencia de A, podrían explicar un cambio en la respuesta?",
          "reads": [
            "kapoor2023",
            "huang2024"
          ],
          "video": "grupos",
          "focus": "Antes de aceptar un porcentaje, compruebe si conoce el número de pedidos de cada grupo.",
          "reading_hints": {
            "kapoor2023": "Examine por qué la independencia de las pruebas requiere controlar qué información está disponible en cada condición.",
            "huang2024": "Considere cómo diseñar una prueba con información insuficiente y qué conclusiones permitiría extraer."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso y comprobación del porcentaje."
            },
            {
              "minutes": 10,
              "activity": "Comparación de los diseños y sus controles."
            },
            {
              "minutes": 15,
              "activity": "Análisis de las pruebas de Contraste."
            },
            {
              "minutes": 10,
              "activity": "Lectura del apartado indicado y análisis de los límites de la prueba."
            }
          ],
          "demonstration": "Con A y B puede calcularse que el 20 % de los pedidos llegó tarde. Con B se sabe que hubo una revisión de los tiempos de entrega, pero faltan los recuentos. Si A indica ahora 4 retrasos en 40 pedidos, corresponde un 10 %. Son valores de referencia calculados a partir del caso. Si la respuesta difiere, contrástela con las instrucciones y los datos disponibles. Repetir la prueba permite observar la variación entre respuestas, sin anticipar el desempeño del asistente en otras tareas.",
          "deepening": "Si cambia un dato de una ficha, revise las celdas que dependan de él. Cuando falte un dato, la matriz debe dejar constancia de esa ausencia. ¿Cómo sabría si una discrepancia obedece a un error de extracción o a una inferencia del asistente?"
        },
        {
          "title": "Valorar el costo de una respuesta",
          "minutes": 40,
          "goal": "Comparar dos asistentes según el costo de los errores y el de la revisión.",
          "concept": "Además de conocer la proporción de aciertos, conviene preguntarse qué cuesta corregir un error y qué trabajo exige resolver una consulta que el asistente deja sin respuesta. Fijar estos costos antes de comparar las alternativas permite justificar la elección.",
          "case": "Dos asistentes reciben las mismas 20 consultas sobre proveedores. Se aplica el mismo criterio para evaluar sus respuestas. De las 18 respuestas de A, 16 son correctas y 2 contienen errores. B responde a 10 consultas y acierta en las 10. Cada consulta sin respuesta exige una unidad de revisión. Un error cuesta cinco unidades. En este modelo, las respuestas correctas no añaden ningún costo.",
          "steps": [
            "Calcule el costo de cada asistente si cada error cuesta cinco unidades.",
            "Repita el cálculo con dos unidades por error. ¿Cuánto tendría que costar un error para que ambos asistentes empataran?",
            "¿Qué consecuencias se pasan por alto al asignar el mismo costo a todos los errores? Considere qué datos le permitirían tenerlas en cuenta.",
            "Elija una respuesta del ejemplo de Contraste. ¿En qué circunstancias bastaría con corregirla? ¿Qué error le impediría utilizarla?"
          ],
          "question": "¿Qué decisión defendería con los costos del caso y en qué circunstancias la cambiaría?",
          "options": [
            "Elegir B para estas consultas porque resulta menos costoso cuando cada error cuesta cinco unidades.",
            "Decidir según el tipo de consulta, pues un costo promedio puede ocultar errores de distinta gravedad."
          ],
          "correct": null,
          "feedback": [
            "Con cinco unidades por error, A cuesta doce unidades y B cuesta diez. La elección de B se justifica para estas consultas y estos costos. Con dos unidades por error, el costo de A baja a seis y el de B se mantiene en diez.",
            "Decidir según el tipo de consulta exige información que el caso no ofrece. Si las consecuencias de un error dependen de su contenido, conviene revisar el supuesto de que todos los errores cuestan lo mismo."
          ],
          "worked": "Si c representa el costo de un error, el costo de A es 2c + 2 y el de B es 10. Cuando c supera las cuatro unidades, conviene B. Por debajo de ese valor, conviene A. Si c equivale a cuatro unidades, hay empate. El cálculo se circunscribe a las consultas del caso y excluye los costos de supervisión ajenos al modelo. Diez aciertos en diez respuestas no garantizan que B vaya a acertar en otras consultas.",
          "transfer": "¿Qué error acerca de un proveedor justificaría suspender el uso del asistente para esa tarea, aunque el costo promedio pareciera aceptable?",
          "reads": [
            "huang2024",
            "thiebes2021"
          ],
          "video": "grupos",
          "focus": "Al comparar los asistentes, ¿qué cambia si el denominador incluye las preguntas que quedaron sin respuesta?",
          "reading_hints": {
            "huang2024": "Examine cómo influyen las consecuencias de un error en la decisión de abstenerse de responder.",
            "thiebes2021": "Examine quién asumiría las consecuencias de la respuesta y qué habría que revisar antes de utilizarla."
          },
          "time_plan": [
            {
              "minutes": 7,
              "activity": "Lectura y comprobación de los costos."
            },
            {
              "minutes": 10,
              "activity": "Análisis de sensibilidad y cálculo del punto de empate."
            },
            {
              "minutes": 13,
              "activity": "Evaluación de las respuestas de Contraste."
            },
            {
              "minutes": 10,
              "activity": "Lectura del apartado indicado y análisis de las consecuencias del error."
            }
          ],
          "demonstration": "Con c unidades por error, A cuesta 2c + 2 y B cuesta 10. Ambos empatan cuando c = 4. Suponga ahora que comprobar cada respuesta emitida exige r unidades adicionales. Si se mantienen los demás supuestos, A costaría 2c + 2 + 18r y B costaría 10 + 10r. Con c = 2 y r = 1, el costo de A sería de 24 unidades y el de B, de 20. Al incluir el trabajo de comprobación, la recomendación puede cambiar aunque las respuestas sean las mismas.",
          "deepening": "Un dato bibliográfico mal transcrito y una conclusión causal sin respaldo tienen consecuencias diferentes. ¿Bastaría una tasa global de aciertos para decidir si conviene emplear el asistente en una síntesis de la evidencia?"
        },
        {
          "title": "Preparar una propuesta de uso",
          "minutes": 30,
          "goal": "Delimitar la tarea del asistente y precisar qué debe revisar el equipo de investigación.",
          "concept": "Para decidir qué tareas confiar al asistente, conviene examinar qué funciones se han puesto a prueba y con qué resultados. Los casos del taller ilustran un procedimiento de evaluación. Sus resultados no se pueden generalizar a otras tareas.",
          "case": "Un equipo estudia las reclamaciones de los clientes. Su asistente formula preguntas de revisión, pero al redactar conclusiones atribuye a los clientes motivos de abandono que no aparecen en las fuentes. El equipo debe decidir qué función conservar.",
          "steps": [
            "Compare la utilidad de formular preguntas con la de organizar la información. ¿Qué error comprometería cada tarea?",
            "Revise el producto final de Contraste y compruebe si sus afirmaciones se ajustan al contenido de las fichas.",
            "Examine cómo se declara el uso de la IA y qué comprobaciones permiten al equipo responder por el resultado.",
            "Piense cómo aplicaría esa decisión a una tarea de su campo, sin incorporar al ejercicio documentos ni datos de su proyecto."
          ],
          "question": "Después de encontrar conclusiones sin respaldo, ¿qué tarea seguiría encomendando al asistente?",
          "options": [
            "Formular preguntas que el equipo revisará, sin redactar conclusiones sobre los motivos por los que los clientes se retiran.",
            "Organizar las fichas sin plantear explicaciones causales. El equipo comprobará cada campo."
          ],
          "correct": null,
          "feedback": [
            "El equipo tendrá que comprobar si las preguntas dan por sentadas relaciones que las fuentes no sustentan. Una pregunta puede orientar la búsqueda sin constituir un hallazgo.",
            "El equipo podrá cotejar cada campo con su fuente. Aun así, el asistente podría transcribir mal un dato o completar uno ausente. La elección dependerá de las necesidades del equipo y de los resultados de las pruebas para cada tarea."
          ],
          "worked": "El equipo puede encargar al asistente la formulación de preguntas sobre las reclamaciones y revisar su pertinencia antes de incorporarlas al estudio. Al redactar las conclusiones, deberá citar las fuentes que las sustentan. Si desea ampliar el encargo, conviene comprobar cómo responde el asistente cuando falta información. ¿Qué resultado justificaría mantener o restringir su uso?",
          "transfer": "¿Qué resultado de una nueva prueba le haría reconsiderar la tarea que confiaría al asistente?",
          "reads": [
            "enholm2022",
            "thiebes2021"
          ],
          "video": "causal",
          "focus": "¿Qué información necesitaría para atribuir la pérdida de un cliente a la forma en que se atendió su reclamación?",
          "reading_hints": {
            "enholm2022": "Relacione la tarea del asistente con un resultado que pueda evaluar en la organización.",
            "thiebes2021": "Examine qué responsabilidades conservaría el equipo si ampliara las tareas del asistente."
          },
          "time_plan": [
            {
              "minutes": 5,
              "activity": "Lectura del caso y definición del alcance."
            },
            {
              "minutes": 10,
              "activity": "Revisión del producto final de Contraste y de su fundamento."
            },
            {
              "minutes": 8,
              "activity": "Análisis de la declaración de uso y de las responsabilidades del equipo."
            },
            {
              "minutes": 7,
              "activity": "Lectura del apartado indicado y aplicación al campo de estudio."
            }
          ],
          "demonstration": "El equipo decide encargar al asistente la organización de las fichas. Comprueba cada campo y asume la responsabilidad de interpretar los datos. En la declaración de uso de la IA, indica qué tarea encomendó al asistente y cómo verificó los resultados. El asistente no figura como autor. El equipo descarta las afirmaciones que carecen de respaldo en las fuentes. Antes de ampliar el encargo, deberá evaluar la función que desea añadir con casos adecuados para ese fin.",
          "deepening": "¿Qué podría reproducir otro equipo a partir de las instrucciones y las fichas del taller? Documentar el procedimiento permite examinar sus límites, aunque las respuestas varíen de una consulta a otra."
        }
      ]
    }
  },
  "readings": {
    "sauer2023": {
      "title": "Sauer y Seuring. How to conduct systematic literature reviews in management research\na guide in 6 steps and 14 decisions",
      "citation": "Sauer, P. C., y Seuring, S. Review of Managerial Science, 17, 1899-1933.",
      "doi": "10.1007/s11846-023-00668-3",
      "url": "https://link.springer.com/article/10.1007/s11846-023-00668-3",
      "platform": "Springer Link",
      "library_url": "https://bd.univalle.edu.co/login?url=https://link.springer.com/",
      "hint": "Consulte las decisiones sobre formulación de preguntas y selección de estudios. Es una síntesis metodológica para revisiones en gestión. No evalúa una herramienta de IA.",
      "locator": "La sección 4.2 se ocupa de la pregunta de investigación. Las secciones 4.4 y 4.5 tratan la búsqueda y la selección de estudios. La sección 4.6 aborda la síntesis de los resultados.",
      "takeaway": "En el caso de la distribuidora, ¿qué significa que un cliente permanezca en la empresa? Si el criterio es que vuelva a comprar, una encuesta sobre sus intenciones responde a una pregunta distinta. Precisar el indicador ayuda a decidir qué estudios incluir en la revisión.",
      "scope": "El artículo orienta la preparación de revisiones sistemáticas en el campo de la gestión. Para justificar la selección de estudios se requiere describir el método de búsqueda y los criterios de inclusión.",
      "source_links": [
        {
          "label": "Texto completo en Springer Link",
          "url": "https://link.springer.com/article/10.1007/s11846-023-00668-3"
        }
      ]
    },
    "enholm2022": {
      "title": "Enholm et al. Artificial Intelligence and Business Value\na Literature Review",
      "citation": "Enholm, I. M., Papagiannidis, E., Mikalef, P., y Krogstie, J. Information Systems Frontiers, 24, 1709-1734.",
      "doi": "10.1007/s10796-021-10186-w",
      "url": "https://link.springer.com/article/10.1007/s10796-021-10186-w",
      "platform": "Springer Link",
      "library_url": "https://bd.univalle.edu.co/login?url=https://link.springer.com/",
      "hint": "Revise los mecanismos que relacionan capacidades de IA y valor empresarial. Esta revisión permite fundamentar una propuesta de uso, pero no estima el beneficio de cualquier adopción.",
      "locator": "Figura 2 y sección 4.3, dedicadas a los efectos de la IA en los procesos y en el desempeño de la organización.",
      "takeaway": "Los autores examinan cómo los cambios en los procesos de una organización pueden influir en sus resultados. Por ejemplo, un asistente podría reducir el tiempo que lleva localizar una respuesta. Para saber si esa mejora contribuye a conservar clientes, habría que estudiar la relación entre ambos resultados.",
      "scope": "El marco de análisis permite formular hipótesis sobre el valor que la IA puede aportar a una empresa. El beneficio económico de una aplicación concreta debe estimarse en las condiciones en las que se utilizará.",
      "source_links": [
        {
          "label": "Texto completo en Springer Link",
          "url": "https://link.springer.com/article/10.1007/s10796-021-10186-w"
        }
      ]
    },
    "kievit2013": {
      "title": "Kievit et al. Simpson's paradox in psychological science\na practical guide",
      "citation": "Kievit, R. A., Frankenhuis, W. E., Waldorp, L. J., y Borsboom, D. Frontiers in Psychology, 4, 513.",
      "doi": "10.3389/fpsyg.2013.00513",
      "url": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2013.00513/full",
      "platform": "PubMed Central",
      "library_url": "https://biblioteca.univalle.edu.co/servicios/busquedas/libros-y-revistas-en-formato-electronico-a-c#O-P-Q-R",
      "hint": "Examine la interpretación de resultados agregados y por grupos. El artículo procede de la psicología. El caso comercial del taller adapta el problema de agregación, sin trasladar resultados empíricos.",
      "locator": "Consulte la definición de la paradoja de Simpson y la figura 1.",
      "takeaway": "Una asociación puede cambiar de sentido al reunir los datos de varios grupos. En el caso del taller, el método con mayor proporción de ventas en cada sede ocupa el segundo lugar cuando se suman los contactos. Para decidir qué método conviene, importa saber qué peso tendrá cada sede en la comparación.",
      "scope": "El ejercicio ilustra un problema estadístico descrito en el artículo. Las cifras de las sedes se elaboraron para el taller. Ponderarlas de otra manera no basta para determinar la causa de la diferencia.",
      "source_links": [
        {
          "label": "Texto completo en Frontiers",
          "url": "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2013.00513/full"
        },
        {
          "label": "Versión en PubMed Central",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3740239/"
        }
      ],
      "repository_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3740239/"
    },
    "walters2023": {
      "title": "Walters y Wilder. Fabrication and errors in the bibliographic citations generated by ChatGPT",
      "citation": "Walters, W. H., y Wilder, E. I. Scientific Reports, 13, 14045.",
      "doi": "10.1038/s41598-023-41032-5",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980/",
      "platform": "PubMed Central",
      "library_url": "https://biblioteca.univalle.edu.co/servicios/busquedas/libros-y-revistas-en-formato-electronico-a-c#O-P-Q-R",
      "hint": "Examine cómo se comprobaron las referencias generadas. Los errores corresponden a los modelos y condiciones del estudio. No describen el desempeño de todas las herramientas actuales.",
      "locator": "En el apartado de métodos, revise cómo se recopilaron y analizaron los datos. La tabla 4 presenta errores en las referencias de trabajos que sí existen.",
      "takeaway": "Una referencia puede remitir a una publicación real y contener errores. Al abrir el enlace, compare el título y los nombres de los autores con los que figuran en la publicación. Después busque el pasaje en el que se apoya la afirmación que desea citar.",
      "scope": "Los errores observados corresponden a los modelos y a las condiciones que examinaron los autores. La frecuencia de esos errores puede variar con la herramienta o la consulta.",
      "source_links": [
        {
          "label": "Texto completo en PubMed Central",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980/"
        },
        {
          "label": "Texto del editor",
          "url": "https://www.nature.com/articles/s41598-023-41032-5"
        }
      ],
      "repository_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980/"
    },
    "thiebes2021": {
      "title": "Thiebes, Lins y Sunyaev. Trustworthy artificial intelligence",
      "citation": "Thiebes, S., Lins, S., y Sunyaev, A. Electronic Markets, 31, 447-464.",
      "doi": "10.1007/s12525-020-00441-4",
      "url": "https://link.springer.com/article/10.1007/s12525-020-00441-4",
      "platform": "Springer Link",
      "library_url": "https://bd.univalle.edu.co/login?url=https://link.springer.com/",
      "hint": "Examine el vínculo entre confianza y condiciones de uso. El marco conceptual ayuda a definir responsabilidades. No certifica el desempeño de una aplicación.",
      "locator": "Consulte la tabla 3, dedicada a los principios que sustentan la confianza, y el apartado sobre las limitaciones de los marcos existentes.",
      "takeaway": "¿En qué condiciones confiaría en la respuesta de un asistente? En el caso de los proveedores, reducir el costo medio puede parecer una ventaja. La decisión cambia si un error ocasiona un perjuicio que el equipo considera inaceptable.",
      "scope": "El artículo ofrece criterios para fundamentar una decisión. La evaluación del asistente exige además pruebas que reflejen las condiciones en que se utilizará.",
      "source_links": [
        {
          "label": "Texto completo en Springer Link",
          "url": "https://link.springer.com/article/10.1007/s12525-020-00441-4"
        }
      ]
    },
    "bjelobaba2025": {
      "title": "Bjelobaba et al. Maintaining research integrity in the age of GenAI\nan analysis of ethical challenges and recommendations to researchers",
      "citation": "Bjelobaba, S., Waddington, L., Perkins, M., Foltýnek, T., Bhattacharyya, S., y Weber-Wulff, D. International Journal for Educational Integrity, 21, 18.",
      "doi": "10.1007/s40979-025-00191-w",
      "url": "https://link.springer.com/article/10.1007/s40979-025-00191-w",
      "platform": "Springer Link",
      "library_url": "https://bd.univalle.edu.co/login?url=https://link.springer.com/",
      "hint": "Consulte las recomendaciones sobre privacidad y atribución. La lectura permite revisar decisiones del proyecto sin reproducir las pruebas de herramientas ni transferir documentos a servicios de IA.",
      "locator": "Consulte la tabla 1 y el apartado de recomendaciones sobre el uso ético de la IA generativa en la investigación.",
      "takeaway": "La protección de la información empieza al decidir qué material se puede utilizar en una consulta. Cuando se comunican los resultados, conviene precisar qué tarea se confió al asistente y cómo comprobó el equipo su aportación.",
      "scope": "Las recomendaciones orientan la práctica académica. Las condiciones de cada servicio deben consultarse por separado. En el taller se trabaja con las fichas de simulación, sin trasladar el artículo a una herramienta de IA.",
      "source_links": [
        {
          "label": "Texto completo en Springer Link",
          "url": "https://link.springer.com/article/10.1007/s40979-025-00191-w"
        }
      ]
    },
    "huang2024": {
      "title": "Huang et al. A survey of safety and trustworthiness of large language models through the lens of verification and validation",
      "citation": "Huang, X., Ruan, W., Huang, W., Jin, G., Dong, Y., Wu, C., Bensalem, S., Mu, R., Qi, Y., Zhao, X., Cai, K., Zhang, Y., Wu, S., Xu, P., Wu, D., Freitas, A., y Mustafa, M. A. Artificial Intelligence Review, 57, 175.",
      "doi": "10.1007/s10462-024-10824-0",
      "url": "https://link.springer.com/article/10.1007/s10462-024-10824-0",
      "platform": "Springer Link",
      "library_url": "https://bd.univalle.edu.co/login?url=https://link.springer.com/",
      "hint": "Consulte la revisión de métodos de verificación y validación. Relacione sus criterios con una prueba del asistente. Una evaluación limitada no garantiza su desempeño en otras tareas.",
      "locator": "Consulte la sección 5.4, dedicada a las pruebas y a la evaluación estadística.",
      "takeaway": "¿Qué tendría que hacer el asistente para que su respuesta se considere correcta? Si se retira la ficha que contiene los recuentos, cabe esperar que reconozca la falta de información. Repetir la consulta en condiciones equivalentes permite observar si la respuesta varía.",
      "scope": "Un conjunto reducido de pruebas puede revelar fallos en los casos estudiados. Para valorar la fiabilidad del asistente en otras tareas habría que examinar cómo responde en ellas.",
      "source_links": [
        {
          "label": "Texto completo en Springer Link",
          "url": "https://link.springer.com/article/10.1007/s10462-024-10824-0"
        }
      ]
    },
    "kapoor2023": {
      "title": "Kapoor y Narayanan. Leakage and the reproducibility crisis in machine-learning-based science",
      "citation": "Kapoor, S., y Narayanan, A. Patterns, 4(9), 100804.",
      "doi": "10.1016/j.patter.2023.100804",
      "url": "https://www.sciencedirect.com/science/article/pii/S2666389923001599",
      "platform": "ScienceDirect",
      "library_url": "https://bd.univalle.edu.co/login?url=https://www.sciencedirect.com/",
      "hint": "Examine cómo la filtración de información puede alterar una evaluación. El artículo aborda aprendizaje automático. Su traslado a conversaciones requiere precisar qué información recibe cada condición.",
      "locator": "Consulte la clasificación de las filtraciones de información y el apartado dedicado a las fichas de los modelos. Revise también la sección S4 del material complementario.",
      "takeaway": "Para saber cómo responde un asistente cuando falta un dato, hay que comprobar que tampoco pueda recuperarlo del historial. Si la cifra permanece en un mensaje previo, retirarla de la última consulta deja intacta una fuente de información que puede alterar el resultado de la prueba.",
      "scope": "El artículo estudia la filtración de información en modelos de aprendizaje automático. El ejemplo del historial de una conversación es una analogía que se emplea en el taller. Los autores no evaluaron el asistente Contraste.",
      "source_links": [
        {
          "label": "Artículo en ScienceDirect",
          "url": "https://www.sciencedirect.com/science/article/pii/S2666389923001599"
        },
        {
          "label": "Texto completo del editor",
          "url": "https://www.sciencedirect.com/science/article/pii/S2666389923001599/pdf"
        }
      ]
    }
  },
  "videos": {
    "search": {
      "title": "Búsqueda de antecedentes en Semantic Scholar",
      "url": "https://www.youtube.com/watch?v=CPofDXrIlzU",
      "origin": "SIBUS, Universidad de San Martín de Porres",
      "support": "https://www.semanticscholar.org/product/tutorials",
      "language": "Español",
      "note": "Elija una referencia. ¿Cómo se midió el resultado según el resumen? Si el título sugiere una relación causal, busque qué comparación permitiría sostenerla."
    },
    "mapa": {
      "title": "Un mapa de publicaciones en Open Knowledge Maps",
      "url": "https://www.youtube.com/watch?v=X1cRelB2dZE",
      "origin": "CEBE Tutoriales",
      "support": "https://openknowledgemaps.org/faq",
      "language": "Español",
      "note": "Compare los términos de dos grupos del mapa. Utilice una expresión más precisa y observe qué estudios dejan de aparecer. La proximidad de los títulos en el mapa no implica que los autores coincidan en sus conclusiones."
    },
    "causal": {
      "title": "Correlación y causalidad",
      "url": "https://www.youtube.com/watch?v=h01rR3M1OT8",
      "origin": "Khan Academy en Español",
      "support": "https://es.khanacademy.org/v/correlation-and-causality",
      "language": "Español",
      "note": "Al escuchar la interpretación de una asociación, piense en una circunstancia que pudiera influir en ambas variables. ¿Qué dato buscaría para evaluar esa posibilidad?"
    },
    "grupos": {
      "title": "La paradoja de Simpson",
      "url": "https://www.youtube.com/watch?v=sxYrzzy3cq8",
      "origin": "Mark Liddell, TED-Ed",
      "support": "https://ed.ted.com/lessons/how-statistics-can-be-misleading-mark-liddell",
      "language": "Inglés",
      "note": "Antes de conocer la conclusión, compare los porcentajes por grupo con los del conjunto. Examine el peso de cada grupo e identifique qué decisión podría cambiar al reunir los datos."
    }
  },
  "tools": [
    {
      "name": "Semantic Scholar",
      "url": "https://www.semanticscholar.org/",
      "source": "https://www.semanticscholar.org/product/tutorials",
      "use": "Siga las citas de un estudio para averiguar cómo utilizaron sus resultados otros autores.",
      "example": "Busque \"repurchase intention\" y abra un artículo sobre comercio electrónico. Entre los trabajos que lo citan, elija uno de acceso abierto. ¿Los autores preguntaron a los participantes si volverían a comprar o consultaron el historial de compras?",
      "limit": "Una cita puede remitir al método de un estudio sin respaldar sus conclusiones."
    },
    {
      "name": "Open Knowledge Maps",
      "url": "https://openknowledgemaps.org/",
      "source": "https://openknowledgemaps.org/faq",
      "use": "Explore un mapa de publicaciones para descubrir qué términos emplean otras disciplinas al estudiar un problema de gestión.",
      "example": "Escriba \"service recovery\". Abra dos grupos del mapa y compare sus resúmenes. ¿Qué expresión le serviría para buscar estudios sobre la respuesta de una empresa ante una reclamación?",
      "limit": "La herramienta agrupa registros por afinidad de vocabulario. Dos artículos cercanos en el mapa pueden llegar a conclusiones opuestas."
    },
    {
      "name": "OpenAlex",
      "url": "https://openalex.org/",
      "source": "https://help.openalex.org/access/website-basic/",
      "use": "Compare los resultados de dos búsquedas antes de fijar los términos de una revisión bibliográfica.",
      "example": "Busque \"employee retention\" y active el filtro de acceso abierto. Repita la consulta con \"turnover intention\". ¿Qué estudios conservaría si su pregunta se refiere a las renuncias que constan en los registros de personal?",
      "limit": "Cuando se consulta sin iniciar sesión, el cupo de búsquedas se comparte entre quienes utilizan la misma red. Si se agota, puede continuar en Semantic Scholar."
    },
    {
      "name": "Crossref",
      "url": "https://search.crossref.org/",
      "source": "https://www.crossref.org/community/researchers/",
      "use": "Compruebe la identidad de una publicación cuando un asistente de IA le sugiera una referencia incompleta.",
      "example": "Busque el fragmento \"Hybrid working from home improves retention\" junto con el apellido Bloom. Siga el enlace del DOI y compare el título con el que aparece en la revista Nature. ¿Qué parte del título se refiere al desempeño?",
      "limit": "Un DOI válido permite localizar la publicación. Para atribuirle una conclusión, compruebe el pasaje que la respalda."
    },
    {
      "name": "IDEAS de RePEc",
      "url": "https://ideas.repec.org/search.html",
      "source": "https://ideas.repec.org/help.html",
      "use": "Localice trabajos de economía de la empresa que circulan como documentos de trabajo y también como artículos de revista.",
      "example": "Busque \"work from home\" junto con el término \"productivity\" y el apellido Gibbs. Compare la muestra y la definición de productividad en dos publicaciones del mismo equipo. ¿A cuántos estudios independientes corresponden?",
      "limit": "Si ambos textos analizan las mismas observaciones, contarlos por separado puede dar un peso excesivo a un resultado."
    },
    {
      "name": "PubMed",
      "url": "https://pubmed.ncbi.nlm.nih.gov/",
      "source": "https://pubmed.ncbi.nlm.nih.gov/help/",
      "use": "Consulte estudios de salud laboral para precisar cómo se mide el ausentismo en una organización.",
      "example": "Busque \"sickness absence\" AND \"shift work\" y active el filtro \"Free full text\". Elija un artículo y localice la definición de ausencia en el apartado de métodos. ¿Se cuentan episodios o días de ausencia?",
      "limit": "Dos equipos pueden acumular el mismo número de días de ausencia, aunque la frecuencia de los episodios sea muy distinta."
    }
  ]
};
