(function () {
  var data = {
    1: {
      question: "¿Qué tipos de vehículos le autoriza a operar una licencia de manejar Clase M2 de California?",
      choices: [
        "Bicicletas motorizadas (mopeds) y scooters motorizados",
        "Motocicletas grandes de cualquier cilindrada en autopistas",
        "Automóviles de pasajeros y camionetas ligeras"
      ],
      answerText: "Bicicletas motorizadas (mopeds) y scooters motorizados",
      explanation: "La licencia Clase M2 está diseñada para bicicletas motorizadas (mopeds) y scooters motorizados. No cubre motocicletas estándar (las cuales requieren una licencia Clase M1)."
    },
    2: {
      question: "¿Cuál es la edad mínima para solicitar una licencia de manejar Clase M2 en California?",
      choices: [
        "15 años",
        "16 años",
        "18 años"
      ],
      answerText: "16 años",
      explanation: "Los solicitantes de una licencia Clase M2 deben tener al menos 16 años de edad para ser elegibles."
    },
    3: {
      question: "Si tiene menos de 21 años y solicita una licencia Clase M2, ¿durante cuánto tiempo debe mantener un permiso de instrucción?",
      choices: [
        "1 mes",
        "3 meses",
        "6 meses"
      ],
      answerText: "6 meses",
      explanation: "La ley de California exige que los solicitantes menores de 21 años mantengan un permiso de instrucción de motocicleta/M2 durante al menos 6 meses antes de que se les emita la licencia."
    },
    4: {
      question: "¿Cuál de las siguientes actividades está prohibida para el titular de un permiso de instrucción Clase M2?",
      choices: [
        "Conducir de noche, conducir en autopistas y llevar pasajeros",
        "Conducir en calles de la ciudad durante el día",
        "Usar un casco que cumpla con las normas del U.S. DOT"
      ],
      answerText: "Conducir de noche, conducir en autopistas y llevar pasajeros",
      explanation: "Los titulares de un permiso de instrucción tienen tres restricciones principales: no conducir de noche, no conducir en autopistas y no llevar pasajeros."
    },
    5: {
      question: "¿Cómo puede un solicitante menor de 21 años quedar exento del examen práctico de manejo del DMV?",
      choices: [
        "Presentar una certificación de manejo firmada por uno de los padres o tutor",
        "Completar un curso de capacitación del Programa de Seguridad para Motociclistas de California (CMSP) aprobado por la CHP",
        "Tener una licencia de manejar Clase C durante al menos 1 año"
      ],
      answerText: "Completar un curso de capacitación del Programa de Seguridad para Motociclistas de California (CMSP) aprobado por la CHP",
      explanation: "Todos los solicitantes menores de 21 años deben completar un curso del CMSP para obtener el Certificado de Finalización de Capacitación para Motociclistas (DL 389), el cual exime del examen práctico del DMV."
    },
    6: {
      question: "Si ya cuenta con una licencia Clase M1, ¿tiene permitido operar vehículos de Clase M2?",
      choices: [
        "No, debe presentar un examen por separado",
        "Sí, únicamente durante las horas del día",
        "Sí, porque los privilegios de la Clase M1 incluyen todos los vehículos de Clase M2"
      ],
      answerText: "Sí, porque los privilegios de la Clase M1 incluyen todos los vehículos de Clase M2",
      explanation: "Una licencia Clase M1 cubre todas las motocicletas (incluidos los ciclos motorizados) así como todos los vehículos de Clase M2 (mopeds y scooters motorizados)."
    },
    7: {
      question: "¿Puede una persona que solo tiene una licencia de manejar Clase C operar un moped en vías públicas de California?",
      choices: [
        "No, operar un moped requiere una licencia Clase M1 o M2",
        "Sí, siempre que conduzca a 20 mph o menos",
        "Sí, únicamente en carriles para bicicletas"
      ],
      answerText: "No, operar un moped requiere una licencia Clase M1 o M2",
      explanation: "Operar un moped (bicicleta motorizada) requiere una licencia Clase M1 o M2. Sin embargo, un scooter motorizado puede operarse con cualquier licencia de manejar válida de California (incluidas Clase C, M1 o M2)."
    },
    8: {
      question: "¿Qué exámenes escritos se requieren al solicitar una licencia Clase M2 si aún no tiene una licencia Clase C?",
      choices: [
        "Únicamente un examen sobre leyes de tránsito para bicicletas",
        "Tanto el examen básico de conocimientos para conductores como el examen de conocimientos de motocicleta/M2",
        "No se requiere examen escrito si es mayor de 18 años"
      ],
      answerText: "Tanto el examen básico de conocimientos para conductores como el examen de conocimientos de motocicleta/M2",
      explanation: "Si aún no posee otra clase de licencia de manejar de California, debe aprobar tanto el examen básico de leyes de tránsito (conocimientos para conductores) como el examen de conocimientos Clase M1/M2."
    },
    9: {
      question: "¿Qué afirmación es verdadera respecto a operar un ciclo motorizado (149 cc o menos)?",
      choices: [
        "Una licencia Clase M2 le permite conducir cualquier tamaño de motor",
        "No se requiere licencia al conducir en zonas urbanas",
        "Se requiere una licencia Clase M1; no se puede usar una licencia Clase M2"
      ],
      answerText: "Se requiere una licencia Clase M1; no se puede usar una licencia Clase M2",
      explanation: "Según la ley de California, un ciclo motorizado (149 cc o menos) se clasifica como motocicleta y requiere una licencia Clase M1."
    },
    10: {
      question: "Si tiene una licencia Clase M2, ¿tiene permiso legal para conducir un scooter motorizado?",
      choices: [
        "Sí, tiene permiso legal para conducirlo",
        "No, se requiere una licencia Clase A",
        "Solo en las aceras"
      ],
      answerText: "Sí, tiene permiso legal para conducirlo",
      explanation: "Cualquier persona con una licencia de manejar o permiso de instrucción válido de California (incluidas Clase M2, M1 o Clase C) puede operar legalmente un scooter motorizado."
    },
    11: {
      question: "Según la ley de California, ¿cuál es la velocidad máxima de un moped (bicicleta motorizada) en terreno plano?",
      choices: [
        "20 millas por hora (mph)",
        "30 millas por hora (mph)",
        "45 millas por hora (mph)"
      ],
      answerText: "30 millas por hora (mph)",
      explanation: "La ley de California define que un moped tiene una velocidad máxima no mayor de 30 mph en terreno plano."
    },
    12: {
      question: "De acuerdo con la definición del DMV, ¿cuál es la potencia máxima bruta al freno de un moped?",
      choices: [
        "2 caballos de fuerza",
        "10 caballos de fuerza",
        "4 caballos de fuerza"
      ],
      answerText: "4 caballos de fuerza",
      explanation: "Un moped debe tener un motor que produzca menos de 4 caballos de fuerza brutos al freno (bhp)."
    },
    13: {
      question: "¿Cuál de las siguientes opciones describe las características legales del tren motriz de un moped (bicicleta motorizada)?",
      choices: [
        "Equipado con transmisión automática y/o pedales operables",
        "Debe tener transmisión manual de 5 velocidades con embrague de mano",
        "Debe tener 4 ruedas"
      ],
      answerText: "Equipado con transmisión automática y/o pedales operables",
      explanation: "Un moped es un dispositivo de 2 o 3 ruedas con pedales operables o transmisión automática, menos de 4 caballos de fuerza brutos al freno y una velocidad máxima de 30 mph."
    },
    14: {
      question: "¿Debe registrarse un moped ante el DMV y portar una placa de matrícula?",
      choices: [
        "No se requiere registro ni placa de matrícula",
        "Sí, requiere una tarifa de registro única y una placa especial para moped",
        "El registro debe renovarse cada 6 meses"
      ],
      answerText: "Sí, requiere una tarifa de registro única y una placa especial para moped",
      explanation: "Los mopeds deben registrarse ante el DMV mediante un pago único y deben portar una placa especial de identificación para moped en la parte trasera."
    },
    15: {
      question: "¿Tienen permitido los conductores de moped circular en autopistas?",
      choices: [
        "Sí, si circulan por el acotamiento derecho",
        "Sí, durante congestiones fuertes de tráfico",
        "No, los mopeds están estrictamente prohibidos en las autopistas"
      ],
      answerText: "No, los mopeds están estrictamente prohibidos en las autopistas",
      explanation: "Debido a que los mopeds tienen una velocidad máxima de 30 mph, tienen prohibido circular en autopistas y vías rápidas donde el tráfico de alta velocidad está restringido."
    },
    16: {
      question: "¿Se puede conducir un moped en un carril para bicicletas?",
      choices: [
        "Sí, a menos que esté prohibido por ordenanza local o señales",
        "No, bajo ninguna circunstancia",
        "Solo si el motor está apagado y usted pedalea"
      ],
      answerText: "Sí, a menos que esté prohibido por ordenanza local o señales",
      explanation: "La ley de California permite que los mopeds circulen en carriles para bicicletas a menos que lo prohíba una ordenanza local o señales colocadas, y los conductores deben operarlos con la debida precaución."
    },
    17: {
      question: "¿Se requiere comprobante de seguro (responsabilidad financiera) para operar un moped en vías públicas?",
      choices: [
        "No, porque es un vehículo de baja velocidad",
        "Sí, la ley exige comprobante de seguro o responsabilidad financiera",
        "Solo cuando se lleva un pasajero"
      ],
      answerText: "Sí, la ley exige comprobante de seguro o responsabilidad financiera",
      explanation: "Los mopeds operados en vías públicas deben contar con comprobante de responsabilidad financiera (seguro de responsabilidad civil) conforme a la ley de California, al igual que otros vehículos motorizados."
    },
    18: {
      question: "¿Está obligado un conductor de moped de 30 años a usar un casco que cumpla con las normas del U.S. DOT?",
      choices: [
        "No, porque es mayor de 18 años",
        "Solo al conducir a más de 20 mph",
        "Sí, la ley exige que todos los conductores de moped de cualquier edad lo usen en todo momento"
      ],
      answerText: "Sí, la ley exige que todos los conductores de moped de cualquier edad lo usen en todo momento",
      explanation: "La ley de California sobre cascos del U.S. DOT se aplica a todos los conductores y pasajeros de moped, sin importar su edad."
    },
    19: {
      question: "Si un vehículo eléctrico o de gasolina de dos ruedas produce más de 4 caballos de fuerza o supera las 30 mph, ¿cómo se clasifica?",
      choices: [
        "Como motocicleta o ciclo motorizado, lo cual requiere una licencia Clase M1",
        "Sigue siendo un moped siempre que tenga pedales",
        "Como una bicicleta eléctrica (e-bike) Clase 3"
      ],
      answerText: "Como motocicleta o ciclo motorizado, lo cual requiere una licencia Clase M1",
      explanation: "Cualquier vehículo que exceda los límites de un moped (4 bhp o 30 mph) se clasifica como ciclo motorizado o motocicleta y requiere una licencia Clase M1."
    },
    20: {
      question: "Al conducir un moped en una vía de un solo carril más lento que el flujo normal del tráfico, ¿qué debe hacer?",
      choices: [
        "Conducir en el centro del camino para impedir que otros vehículos lo rebasen",
        "Conducir tan cerca como sea práctico del bordillo o borde derecho de la calzada, o usar un carril para bicicletas donde esté permitido",
        "Conducir sobre la acera en su lugar"
      ],
      answerText: "Conducir tan cerca como sea práctico del bordillo o borde derecho de la calzada, o usar un carril para bicicletas donde esté permitido",
      explanation: "Los vehículos más lentos deben mantenerse lo más a la derecha posible de forma segura para permitir que el tráfico más rápido rebase, y está prohibido conducir sobre las aceras."
    },
    21: {
      question: "En California, ¿cuál es la potencia máxima del motor para las bicicletas eléctricas (e-bikes) de Clase 1, 2 y 3?",
      choices: [
        "500 vatios",
        "1,000 vatios",
        "750 vatios"
      ],
      answerText: "750 vatios",
      explanation: "Según la ley de California, todas las clases de bicicletas eléctricas deben tener pedales completamente operables y un motor eléctrico de 750 vatios o menos."
    },
    22: {
      question: "¿Cómo funciona una bicicleta eléctrica (e-bike) Clase 1?",
      choices: [
        "El motor proporciona asistencia solo cuando el ciclista pedalea (asistencia al pedaleo) y deja de asistir a las 20 mph",
        "Tiene un acelerador que impulsa la bicicleta sin pedalear hasta 28 mph",
        "No tiene pedales y alcanza una velocidad máxima de 30 mph"
      ],
      answerText: "El motor proporciona asistencia solo cuando el ciclista pedalea (asistencia al pedaleo) y deja de asistir a las 20 mph",
      explanation: "Una bicicleta eléctrica Clase 1 cuenta únicamente con asistencia al pedaleo, cuyo motor deja de brindar asistencia cuando la bicicleta alcanza las 20 mph."
    },
    23: {
      question: "¿En qué se diferencia una e-bike Clase 2 de una e-bike Clase 1?",
      choices: [
        "Las e-bikes Clase 2 pueden alcanzar velocidades asistidas de hasta 28 mph",
        "Las e-bikes Clase 2 tienen un acelerador que puede impulsar la bicicleta sin pedalear, y la asistencia del motor se corta a las 20 mph",
        "Las e-bikes Clase 2 requieren una licencia Clase M1"
      ],
      answerText: "Las e-bikes Clase 2 tienen un acelerador que puede impulsar la bicicleta sin pedalear, y la asistencia del motor se corta a las 20 mph",
      explanation: "Una e-bike Clase 2 cuenta con acelerador y puede usarse exclusivamente para impulsar la bicicleta sin pedalear, cesando la asistencia del motor a las 20 mph."
    },
    24: {
      question: "¿Cuál es la velocidad máxima asistida de una e-bike Clase 3 y qué equipo adicional exige la ley?",
      choices: [
        "Máximo 20 mph y un espejo retrovisor",
        "Máximo 35 mph y una placa de matrícula",
        "Máximo 28 mph (asistencia al pedaleo) y un velocímetro"
      ],
      answerText: "Máximo 28 mph (asistencia al pedaleo) y un velocímetro",
      explanation: "Una e-bike Clase 3 funciona solo con asistencia al pedaleo, deja de asistir a las 28 mph y la ley exige que esté equipada con un velocímetro."
    },
    25: {
      question: "¿Cuál es la edad mínima para operar una bicicleta eléctrica (e-bike) Clase 3?",
      choices: [
        "16 años",
        "14 años",
        "No existe requisito de edad mínima"
      ],
      answerText: "16 años",
      explanation: "La ley de California exige que los operadores de una bicicleta eléctrica Clase 3 tengan al menos 16 años de edad."
    },
    26: {
      question: "¿Quién está obligado por ley a usar casco al conducir una e-bike Clase 3?",
      choices: [
        "Solo los conductores menores de 18 años",
        "Todos los conductores de cualquier edad",
        "No se requiere casco cuando se circula en un carril para bicicletas"
      ],
      answerText: "Todos los conductores de cualquier edad",
      explanation: "Todo operador y pasajero de una e-bike Clase 3, sin importar su edad, debe usar un casco para bicicleta debidamente ajustado y abrochado."
    },
    27: {
      question: "Para las e-bikes Clase 1 y Clase 2, ¿quién está legalmente obligado a usar casco?",
      choices: [
        "Nadie está obligado, ni siquiera los menores de 18 años",
        "Solo los adultos de 21 años o más",
        "Todos los conductores y pasajeros menores de 18 años"
      ],
      answerText: "Todos los conductores y pasajeros menores de 18 años",
      explanation: "Para las e-bikes Clase 1 y Clase 2 (y bicicletas convencionales), todos los operadores y pasajeros menores de 18 años deben usar un casco para bicicleta aprobado."
    },
    28: {
      question: "¿Requieren licencia de manejar o registro ante el DMV las e-bikes Clase 1, 2 o 3 en California?",
      choices: [
        "No se requiere licencia de manejar ni registro (si la e-bike cumple con la definición de ≤ 750W)",
        "Se requiere licencia Clase M2 y placa de matrícula para todas las e-bikes",
        "Se requiere registro únicamente para las e-bikes Clase 1"
      ],
      answerText: "No se requiere licencia de manejar ni registro (si la e-bike cumple con la definición de ≤ 750W)",
      explanation: "Las e-bikes Clase 1, 2 y 3 que cumplen con la definición legal (750W o menos con pedales operables) no requieren licencia de manejar, registro ante el DMV ni seguro de vehículo motorizado."
    },
    29: {
      question: "¿Cuál afirmación es correcta respecto a la etiqueta de clasificación en una bicicleta eléctrica?",
      choices: [
        "No se requiere ninguna etiqueta en el cuadro",
        "Los fabricantes deben fijar una etiqueta permanente que indique el número de clasificación (1, 2 o 3), la velocidad máxima asistida y la potencia del motor en vatios",
        "Debe colocarse una placa amarilla del DMV"
      ],
      answerText: "Los fabricantes deben fijar una etiqueta permanente que indique el número de clasificación (1, 2 o 3), la velocidad máxima asistida y la potencia del motor en vatios",
      explanation: "La ley de California exige que los fabricantes de e-bikes fijen una etiqueta permanente que indique claramente la clase de e-bike, la velocidad máxima asistida y la potencia del motor."
    },
    30: {
      question: "¿Se puede conducir una e-bike Clase 3 en una ciclovía o sendero separado fuera de la calle (Ciclovía Clase I / Sendero)?",
      choices: [
        "Sí, en todo momento y sin restricciones",
        "Sí, únicamente de noche",
        "No, a menos que lo autorice específicamente una autoridad local u organismo regulador"
      ],
      answerText: "No, a menos que lo autorice específicamente una autoridad local u organismo regulador",
      explanation: "Las e-bikes Clase 3 están prohibidas en ciclovías Clase I, senderos para caminatas o senderos ecuestres, a menos que el camino sea adyacente a una calzada o esté expresamente autorizado por una ordenanza local."
    },
    31: {
      question: "¿Cuál es la velocidad máxima legal para operar un scooter motorizado en una vía pública en California?",
      choices: [
        "15 millas por hora (mph)",
        "25 millas por hora (mph)",
        "30 millas por hora (mph)"
      ],
      answerText: "15 millas por hora (mph)",
      explanation: "La ley de California limita la velocidad máxima de un scooter motorizado a 15 mph, independientemente de que el límite de velocidad publicado en la vía sea mayor."
    },
    32: {
      question: "¿Puede conducir un scooter motorizado sobre una acera?",
      choices: [
        "Sí, si conduce más lento que los peatones",
        "No, excepto cuando sea necesario para entrar o salir de una propiedad adyacente, como una entrada de vehículos",
        "Sí, únicamente para conductores menores de 16 años"
      ],
      answerText: "No, excepto cuando sea necesario para entrar o salir de una propiedad adyacente, como una entrada de vehículos",
      explanation: "Está prohibido operar un scooter motorizado en una acera, excepto al cruzarla para entrar o salir de una entrada de vehículos o propiedad adyacente."
    },
    33: {
      question: "Según la ley de California, ¿está obligado un conductor de scooter motorizado de 25 años a usar casco?",
      choices: [
        "Sí, se requiere un casco U.S. DOT en todo momento",
        "Solo al conducir de noche",
        "El casco es legalmente obligatorio solo para conductores menores de 18 años (aunque se recomienda enfáticamente para adultos)"
      ],
      answerText: "El casco es legalmente obligatorio solo para conductores menores de 18 años (aunque se recomienda enfáticamente para adultos)",
      explanation: "La ley vigente de California exige que los conductores de scooters motorizados menores de 18 años usen un casco para bicicleta aprobado. Los mayores de 18 años no están obligados por ley, pero se recomienda encarecidamente."
    },
    34: {
      question: "¿Se puede conducir un scooter motorizado en una vía con un límite de velocidad superior a 25 mph?",
      choices: [
        "No, a menos que la vía tenga un carril para bicicletas Clase II o que una autoridad local autorice su operación en vías de hasta 35 mph",
        "Sí, en todas las vías, incluidas las autopistas",
        "Sí, si se mantienen encendidas las luces intermitentes de emergencia"
      ],
      answerText: "No, a menos que la vía tenga un carril para bicicletas Clase II o que una autoridad local autorice su operación en vías de hasta 35 mph",
      explanation: "Por lo general, los scooters motorizados no pueden operarse en carreteras con un límite de velocidad superior a 25 mph, salvo dentro de un carril para bicicletas Clase II o cuando una ordenanza local lo autorice en vías de hasta 35 mph."
    },
    35: {
      question: "Según la ley de California, ¿cuál es la cilindrada del motor de un ciclo motorizado?",
      choices: [
        "50 cc o menos",
        "149 cc o menos",
        "250 cc o más"
      ],
      answerText: "149 cc o menos",
      explanation: "Un ciclo motorizado se define como cualquier motocicleta con un motor cuya cilindrada sea de 149 centímetros cúbicos (cc) o menos."
    },
    36: {
      question: "¿Cuándo tiene prohibido un ciclo motorizado (149 cc o menos) circular en una autopista?",
      choices: [
        "Todos los ciclos motorizados tienen permitido circular en autopistas",
        "Únicamente los fines de semana",
        "Siempre que lo prohíban las señales o cuando el vehículo no cumpla con los umbrales legales de velocidad/potencia (como ≤ 149 cc / menos de 5 bhp)"
      ],
      answerText: "Siempre que lo prohíban las señales o cuando el vehículo no cumpla con los umbrales legales de velocidad/potencia (como ≤ 149 cc / menos de 5 bhp)",
      explanation: "Los ciclos motorizados con motores de 149 cc o menos (o por debajo de los requisitos mínimos de potencia) tienen prohibido circular en autopistas y vías rápidas donde las señales lo prohíben."
    },
    37: {
      question: "¿Es legal llevar un pasajero en un scooter motorizado?",
      choices: [
        "No, llevar cualquier pasajero en un scooter motorizado está estrictamente prohibido",
        "Sí, si el pasajero usa casco",
        "Sí, si el peso combinado es inferior a 300 libras"
      ],
      answerText: "No, llevar cualquier pasajero en un scooter motorizado está estrictamente prohibido",
      explanation: "La ley de California prohíbe estrictamente operar un scooter motorizado con cualquier pasajero."
    },
    38: {
      question: "¿Qué sucede si modifica un scooter motorizado o una e-bike para superar sus límites legales de velocidad o potencia?",
      choices: [
        "No hay consecuencias legales siempre que conduzca despacio",
        "El vehículo puede reclasificarse como moped o motocicleta, requiriendo licencia, registro, seguro y casco U.S. DOT",
        "Mejora la eficiencia energética sin infringir ninguna ley"
      ],
      answerText: "El vehículo puede reclasificarse como moped o motocicleta, requiriendo licencia, registro, seguro y casco U.S. DOT",
      explanation: "Desbloquear velocidades más altas o aumentar la potencia del motor por encima de 750W descalifica al vehículo como e-bike y puede derivar en multas por operar un vehículo motorizado sin licencia, registro ni seguro."
    },
    39: {
      question: "¿Cómo debe dar vuelta a la izquierda en una vía de varios carriles cuando conduce un scooter motorizado?",
      choices: [
        "Cruzar directamente todos los carriles desde el bordillo derecho",
        "Poner la direccional y acelerar hacia el carril del extremo izquierdo",
        "Bajarse del scooter y cruzar caminando por el cruce peatonal como un peatón"
      ],
      answerText: "Bajarse del scooter y cruzar caminando por el cruce peatonal como un peatón",
      explanation: "La ley de California exige que los conductores de scooters motorizados se detengan, se bajen y crucen caminando con el scooter por el cruce peatonal al dar vuelta a la izquierda en calles de varios carriles."
    },
    40: {
      question: "¿Cuál de las siguientes acciones es ilegal al operar un scooter motorizado?",
      choices: [
        "Llevar un objeto que impida mantener al menos una mano en el manubrio, o sujetarse a otro vehículo",
        "Conducir en un carril para bicicletas",
        "Usar una luz delantera por la noche"
      ],
      answerText: "Llevar un objeto que impida mantener al menos una mano en el manubrio, o sujetarse a otro vehículo",
      explanation: "Los conductores deben mantener al menos una mano en el manubrio en todo momento (nunca llevar paquetes que afecten el control) y tienen prohibido sujetarse o enganchar el scooter a otro vehículo en movimiento."
    },
    41: {
      question: "¿Qué norma de seguridad debe cumplir un casco para conductores de moped y ciclo motorizado según la ley de California?",
      choices: [
        "Norma del Departamento de Transporte de EE. UU. (U.S. DOT)",
        "Norma de casco de construcción (OSHA)",
        "Norma estándar de casco recreativo para bicicleta"
      ],
      answerText: "Norma del Departamento de Transporte de EE. UU. (U.S. DOT)",
      explanation: "La ley de California exige que los conductores de moped y motocicleta usen un casco que cumpla con las normas de seguridad del U.S. DOT (FMVSS 218)."
    },
    42: {
      question: "¿Qué tipo de casco ofrece la mayor protección para la cabeza, el rostro y la barbilla?",
      choices: [
        "Casco de media concha",
        "Casco integral (full-face)",
        "Casco tres cuartos (abierto) sin careta facial"
      ],
      answerText: "Casco integral (full-face)",
      explanation: "Un casco integral protege el cráneo, el rostro y la barbilla, que son las zonas que reciben impactos con mayor frecuencia en un choque."
    },
    43: {
      question: "¿Cómo debe abrocharse la correa de la barbilla de su casco mientras conduce?",
      choices: [
        "Floja para poder respirar con facilidad",
        "Desabrochada en trayectos cortos",
        "Abrochada de forma segura y ajustada en todo momento para que el casco no se salga en un impacto"
      ],
      answerText: "Abrochada de forma segura y ajustada en todo momento para que el casco no se salga en un impacto",
      explanation: "Un casco con la correa de la barbilla desabrochada o floja puede salir volando durante un choque y no proteger su cabeza."
    },
    44: {
      question: "¿Cuándo debe reemplazar su casco aunque el exterior todavía parezca intacto?",
      choices: [
        "Después de sufrir una caída fuerte o haber estado involucrado en un choque",
        "Cuando la pintura se decolore ligeramente",
        "Cada 3 meses de uso"
      ],
      answerText: "Después de sufrir una caída fuerte o haber estado involucrado en un choque",
      explanation: "El revestimiento interior de espuma que absorbe impactos está diseñado para un solo golpe. Incluso si la carcasa exterior se ve bien, la protección interna puede estar comprometida."
    },
    45: {
      question: "¿Cuál es la restricción para usar una careta facial o gafas polarizadas (oscuras)?",
      choices: [
        "No usarlas en días soleados",
        "No usarlas de noche o en condiciones de poca luz porque reducen la visibilidad",
        "No usarlas con un casco integral"
      ],
      answerText: "No usarlas de noche o en condiciones de poca luz porque reducen la visibilidad",
      explanation: "Las caretas y gafas polarizadas reducen drásticamente la cantidad de luz que llega a sus ojos. Utilice siempre una careta o gafas transparentes de noche."
    },
    46: {
      question: "¿Qué tipo de calzado es mejor para conducir un moped o un ciclo motorizado?",
      choices: [
        "Sandalias o chanclas para mayor flexibilidad",
        "Tenis bajos de suela delgada",
        "Botas o zapatos resistentes, cerrados, que cubran el tobillo y con suelas antideslizantes"
      ],
      answerText: "Botas o zapatos resistentes, cerrados, que cubran el tobillo y con suelas antideslizantes",
      explanation: "Un calzado resistente que cubra el tobillo protege los pies y tobillos contra impactos, el calor del escape y resbalones al apoyar el pie en el suelo."
    },
    47: {
      question: "¿Qué tipo de guantes debe usar al conducir un vehículo de dos ruedas?",
      choices: [
        "Guantes de dedos completos hechos de cuero o material resistente a la abrasión",
        "Guantes delgados de algodón sin dedos",
        "Sin guantes, porque reducen el agarre en el manubrio"
      ],
      answerText: "Guantes de dedos completos hechos de cuero o material resistente a la abrasión",
      explanation: "Los guantes de dedos completos de cuero o material resistente mejoran el agarre, protegen las manos del clima y evitan raspones en caso de caída."
    },
    48: {
      question: "¿Por qué se recomienda usar chaqueta y pantalones largos incluso en climas cálidos?",
      choices: [
        "Por apariencia y presentación",
        "Para proteger su piel contra raspaduras por asfalto, quemaduras solares y deshidratación causada por el viento",
        "Para añadir peso corporal y tener mejor equilibrio"
      ],
      answerText: "Para proteger su piel contra raspaduras por asfalto, quemaduras solares y deshidratación causada por el viento",
      explanation: "La ropa protectora transpirable protege contra abrasiones graves por el asfalto en un choque y ayuda a prevenir quemaduras solares y deshidratación por el viento caliente."
    },
    49: {
      question: "¿Puede usarse un casco «novedoso» (novelty) sin etiqueta de certificación U.S. DOT al conducir un moped en las vías de California?",
      choices: [
        "Sí, si la correa de la barbilla es resistente",
        "Sí, a velocidades de 15 mph o menos",
        "No, infringe la ley de cascos de California y puede resultar en una multa"
      ],
      answerText: "No, infringe la ley de cascos de California y puede resultar en una multa",
      explanation: "Los cascos novedosos carecen del revestimiento absorbente de impactos exigido por la norma U.S. DOT FMVSS 218 y es ilegal usarlos en un moped o motocicleta en California."
    },
    50: {
      question: "¿Qué norma de seguridad debe cumplir el casco para conductores de e-bike menores de 18 años?",
      choices: [
        "Un casco para bicicleta certificado por CPSC, Snell o ASTM",
        "Únicamente un casco de carreras de autos de Fórmula 1",
        "Cualquier gorra de tela estándar es suficiente"
      ],
      answerText: "Un casco para bicicleta certificado por CPSC, Snell o ASTM",
      explanation: "La ley de California exige que los usuarios de bicicletas, e-bikes y scooters sujetos a leyes de casco usen uno que cumpla con las normas CPSC, Snell o ASTM."
    },
    51: {
      question: "¿En cuántas posiciones principales se divide cada carril de tráfico para los conductores de vehículos de dos ruedas?",
      choices: [
        "2 posiciones (izquierda y derecha)",
        "3 posiciones (izquierda, centro y derecha)",
        "4 posiciones"
      ],
      answerText: "3 posiciones (izquierda, centro y derecha)",
      explanation: "El Manual de motociclistas de California divide cada carril de tráfico en tres partes: Posición 1 (izquierda), Posición 2 (centro) y Posición 3 (derecha)."
    },
    52: {
      question: "En general, ¿qué posición en el carril brinda al conductor la mejor visibilidad hacia adelante y lo mantiene más visible para el conductor que va delante?",
      choices: [
        "Posición 2 (centro del carril)",
        "Posición 3 (lado derecho cerca del acotamiento)",
        "Posición 1 (lado izquierdo del carril, sobre la huella izquierda de las llantas de los autos)"
      ],
      answerText: "Posición 1 (lado izquierdo del carril, sobre la huella izquierda de las llantas de los autos)",
      explanation: "La Posición 1 (huella izquierda de las llantas) suele ofrecer la mejor vista del tráfico que viene en sentido contrario y lo hace visible en el espejo lateral izquierdo y el retrovisor del conductor de adelante."
    },
    53: {
      question: "¿Por qué los conductores deben evitar generalmente la Posición 2 (centro del carril), especialmente cuando empieza a llover o cerca de intersecciones?",
      choices: [
        "Tiene la mayor acumulación de aceite y grasa que gotean de los automóviles",
        "Es ilegal que los vehículos de dos ruedas circulen allí",
        "Tiene los vientos cruzados más fuertes"
      ],
      answerText: "Tiene la mayor acumulación de aceite y grasa que gotean de los automóviles",
      explanation: "El aceite y la grasa de los vehículos gotean en el centro del carril, volviéndolo especialmente resbaladizo, sobre todo cuando se mezclan con la lluvia."
    },
    54: {
      question: "¿Cuál es el propósito de posicionar su vehículo para «bloquear» o establecer el dominio de su carril?",
      choices: [
        "Conducir más rápido que el límite de velocidad publicado",
        "Desalentar a otros conductores de intentar meterse y compartir su carril",
        "Ahorrar combustible"
      ],
      answerText: "Desalentar a otros conductores de intentar meterse y compartir su carril",
      explanation: "Elegir una posición en el carril que desaliente compartir el carril evita que los automovilistas supongan erróneamente que hay espacio para meterse en su carril."
    },
    55: {
      question: "¿Qué colores de ropa y casco lo hacen más visible para otros conductores durante el día?",
      choices: [
        "Todo negro o gris oscuro",
        "Azul oscuro o café",
        "Colores brillantes y de alta visibilidad como amarillo fluorescente, naranja o blanco"
      ],
      answerText: "Colores brillantes y de alta visibilidad como amarillo fluorescente, naranja o blanco",
      explanation: "El equipo de conducción brillante o fluorescente aumenta la distancia a la que los conductores lo notan, reduciendo el riesgo de choques por derecho de paso."
    },
    56: {
      question: "¿Dónde se encuentran los puntos ciegos de un automóvil y cómo debe manejarlos el conductor de un vehículo de dos ruedas?",
      choices: [
        "A los costados y ligeramente detrás del automóvil; no permanezca en ellos",
        "Directamente frente al centro del automóvil",
        "Los automóviles modernos no tienen puntos ciegos"
      ],
      answerText: "A los costados y ligeramente detrás del automóvil; no permanezca en ellos",
      explanation: "Los puntos ciegos de un automóvil se ubican en los costados traseros donde los espejos no alcanzan a ver. Salga rápidamente del punto ciego rebasando o reduciendo la velocidad."
    },
    57: {
      question: "¿Cuál es el beneficio de mantener encendida la luz delantera de su moped durante el día?",
      choices: [
        "Descarga la batería rápidamente y es innecesaria",
        "Lo hace mucho más visible para los conductores que vienen en sentido contrario y los vehículos de adelante",
        "Ilumina el pavimento al mediodía"
      ],
      answerText: "Lo hace mucho más visible para los conductores que vienen en sentido contrario y los vehículos de adelante",
      explanation: "Debido a que los vehículos de dos ruedas tienen un perfil angosto, conducir con la luz delantera encendida durante el día es una de las mejores maneras de hacerse ver."
    },
    58: {
      question: "Al pasar junto a una fila de autos estacionados en paralelo, ¿qué posición en el carril debe elegir?",
      choices: [
        "Posición 3, lo más cerca posible de los autos estacionados",
        "Cualquier posición que prefiera",
        "Posición 1 (lado izquierdo del carril) para mantenerse alejado de puertas que se abran repentinamente"
      ],
      answerText: "Posición 1 (lado izquierdo del carril) para mantenerse alejado de puertas que se abran repentinamente",
      explanation: "Conducir por el lado izquierdo del carril brinda un colchón de seguridad ante puertas que se abran de improviso o autos estacionados que salgan."
    },
    59: {
      question: "Al acercarse a un camión grande que viene en sentido contrario en una carretera de dos carriles, ¿qué posición en el carril es más segura?",
      choices: [
        "Posición 3 (parte derecha de su carril) para evitar la ráfaga de viento y aumentar la separación",
        "Posición 1, justo al lado de la línea central",
        "Orillarse en el acotamiento y detenerse cada vez"
      ],
      answerText: "Posición 3 (parte derecha de su carril) para evitar la ráfaga de viento y aumentar la separación",
      explanation: "Moverse hacia el lado derecho de su carril al cruzarse con un camión grande reduce el efecto de la turbulencia del viento y le da espacio adicional."
    },
    60: {
      question: "¿Cuál es la regla fundamental más importante respecto a la posición en el carril?",
      choices: [
        "Permanecer exactamente en la misma posición durante todo el trayecto",
        "Ninguna posición única es siempre la mejor; ajuste su posición según el tráfico, las condiciones del camino y la visibilidad",
        "Conducir directamente sobre las líneas del carril en todo momento"
      ],
      answerText: "Ninguna posición única es siempre la mejor; ajuste su posición según el tráfico, las condiciones del camino y la visibilidad",
      explanation: "Los conductores deben ajustar continuamente su posición en el carril para maximizar el espacio de seguridad, evitar puntos ciegos y detectar peligros a tiempo."
    },
    61: {
      question: "¿Qué tipo de vía para bicicletas está ubicada en la calle junto a los carriles de vehículos motorizados y separada por una línea blanca continua (Carril para bicicletas Clase II)?",
      choices: [
        "Carril para bicicletas en la calle",
        "Ciclovía de parque fuera de la calle (Ciclovía Clase I)",
        "Acera"
      ],
      answerText: "Carril para bicicletas en la calle",
      explanation: "Un carril para bicicletas Clase II es un carril delimitado en la calle designado para bicicletas, e-bikes, scooters motorizados y mopeds (donde no esté prohibido)."
    },
    62: {
      question: "Al conducir una e-bike o un moped en un carril para bicicletas en la calle, ¿en qué dirección debe circular?",
      choices: [
        "En sentido contrario al tráfico para poder ver los autos que se aproximan",
        "En la misma dirección que el tráfico adyacente de vehículos motorizados en todo momento",
        "En la dirección que le resulte más conveniente"
      ],
      answerText: "En la misma dirección que el tráfico adyacente de vehículos motorizados en todo momento",
      explanation: "La ley de California exige que quienes usan carriles para bicicletas circulen en la misma dirección que el tráfico vehicular. Circular en sentido contrario es ilegal y peligroso."
    },
    63: {
      question: "Al conducir un moped hacia una intersección donde un automóvil se prepara para dar vuelta a la derecha, ¿de qué debe cuidarse?",
      choices: [
        "Acelerar y rebasar al automóvil que da vuelta por el lado derecho",
        "Tocar la bocina para obligar al automóvil a detenerse",
        "Estar atento a un «giro cerrado a la derecha» (right hook) que cruce el carril para bicicletas y ceder el paso a los vehículos que ya se incorporaron al carril de vuelta a la derecha"
      ],
      answerText: "Estar atento a un «giro cerrado a la derecha» (right hook) que cruce el carril para bicicletas y ceder el paso a los vehículos que ya se incorporaron al carril de vuelta a la derecha",
      explanation: "Los automovilistas que giran a la derecha deben incorporarse al carril para bicicletas (donde la línea es discontinua) antes de girar. Nunca intente rebasar por la derecha a un auto que va a girar a la derecha."
    },
    64: {
      question: "¿Pueden las motocicletas estándar y los ciclos motorizados no exentos circular en un carril para bicicletas para evitar el tráfico?",
      choices: [
        "No, las motocicletas tienen prohibido circular en carriles para bicicletas excepto al cruzarlos para girar o estacionarse",
        "Sí, si conducen a 20 mph o menos",
        "Sí, únicamente en horas pico"
      ],
      answerText: "No, las motocicletas tienen prohibido circular en carriles para bicicletas excepto al cruzarlos para girar o estacionarse",
      explanation: "Las motocicletas estándar no pueden circular ni rebasar en carriles para bicicletas; solo las bicicletas, e-bikes, scooters motorizados y mopeds elegibles pueden usarlos."
    },
    65: {
      question: "¿Por qué la línea blanca continua de un carril para bicicletas cambia a línea discontinua antes de una intersección?",
      choices: [
        "Para marcar un área de espera para bicicletas en los semáforos en rojo",
        "Para permitir que los vehículos motorizados se incorporen de forma segura a la derecha antes de dar vuelta a la derecha",
        "Para advertir que el camino más adelante no está pavimentado"
      ],
      answerText: "Para permitir que los vehículos motorizados se incorporen de forma segura a la derecha antes de dar vuelta a la derecha",
      explanation: "La línea discontinua dentro de los 200 pies previos a una intersección indica dónde deben incorporarse al carril para bicicletas los automovilistas que giran a la derecha para evitar cerrar el paso a los ciclistas."
    },
    66: {
      question: "¿Está permitido conducir un moped sobre una acera?",
      choices: [
        "Sí, si no hay peatones cerca",
        "Sí, durante lluvias intensas",
        "No, está prohibido conducir un moped sobre una acera"
      ],
      answerText: "No, está prohibido conducir un moped sobre una acera",
      explanation: "Las aceras están reservadas para los peatones. Conducir un moped o vehículo motorizado sobre una acera es ilegal, excepto al cruzar una entrada de vehículos."
    },
    67: {
      question: "Al conducir una e-bike o un moped en un carril para bicicletas y encontrar un obstáculo como un camión de reparto estacionado, ¿qué debe hacer?",
      choices: [
        "Revisar sus espejos, mirar por encima del hombro para verificar puntos ciegos, poner la señal e incorporarse de forma segura al carril de tráfico",
        "Desviarse de inmediato hacia el carril de autos sin señalizar",
        "Subirse a la acera en su lugar"
      ],
      answerText: "Revisar sus espejos, mirar por encima del hombro para verificar puntos ciegos, poner la señal e incorporarse de forma segura al carril de tráfico",
      explanation: "Antes de salir de un carril para bicicletas para entrar a un carril vehicular, siempre revise detrás de usted, gire la cabeza para verificar el punto ciego, señalice e incorpórese solo cuando esté despejado."
    },
    68: {
      question: "¿Cómo debe conducir en un sendero multiuso compartido con peatones?",
      choices: [
        "Tocar la bocina fuertemente para que los peatones se aparten",
        "Reducir la velocidad, ceder el paso a los peatones y dar un aviso audible antes de rebasar",
        "Conducir a la velocidad máxima de su vehículo"
      ],
      answerText: "Reducir la velocidad, ceder el paso a los peatones y dar un aviso audible antes de rebasar",
      explanation: "Los peatones siempre tienen el derecho de paso en los senderos multiuso. Reduzca la velocidad, dé una advertencia cortés y rebase con seguridad por la izquierda."
    },
    69: {
      question: "Si un carril para bicicletas o sendero tiene una señal que dice «NO MOPEDS» o «NO MOTORIZED VEHICLES», ¿qué debe hacer el conductor de un moped?",
      choices: [
        "Entrar al carril apagando el motor y pedaleando",
        "Continuar circulando siempre que se mantenga por debajo de 15 mph",
        "No entrar a ese carril o sendero; usar el carril vehicular regular en su lugar"
      ],
      answerText: "No entrar a ese carril o sendero; usar el carril vehicular regular en su lugar",
      explanation: "Las autoridades locales pueden prohibir los mopeds en ciclovías específicas. Los conductores deben obedecer todas las señales colocadas."
    },
    70: {
      question: "¿Qué significan las marcas de carril compartido («sharrows», que muestran una bicicleta con dos galones)?",
      choices: [
        "El carril es compartido por vehículos motorizados y bicicletas/mopeds, y los conductores de dos ruedas pueden ocupar todo el carril cuando sea necesario",
        "Estacionamiento exclusivo para bicicletas",
        "Los vehículos motorizados están estrictamente prohibidos"
      ],
      answerText: "El carril es compartido por vehículos motorizados y bicicletas/mopeds, y los conductores de dos ruedas pueden ocupar todo el carril cuando sea necesario",
      explanation: "Las marcas sharrows alertan a los automovilistas para que compartan el carril y ayudan a guiar a los conductores de dos ruedas a una posición segura lejos de las puertas de autos estacionados."
    },
    71: {
      question: "¿Aproximadamente qué porcentaje de la potencia total de frenado de un vehículo de dos ruedas proviene del freno delantero?",
      choices: [
        "Alrededor del 30%",
        "Alrededor del 70%",
        "Alrededor del 10%"
      ],
      answerText: "Alrededor del 70%",
      explanation: "El freno delantero proporciona aproximadamente el 70% de la potencia total de frenado debido a que el peso se transfiere hacia adelante sobre la rueda delantera al frenar."
    },
    72: {
      question: "¿Cuál es la forma más segura y eficaz de frenar para una detención normal en un vehículo de dos ruedas?",
      choices: [
        "Usar únicamente el freno trasero cada vez",
        "Apretar el freno delantero tan fuerte como sea posible por sí solo",
        "Aplicar ambos frenos, delantero y trasero, de manera suave y progresiva al mismo tiempo"
      ],
      answerText: "Aplicar ambos frenos, delantero y trasero, de manera suave y progresiva al mismo tiempo",
      explanation: "Usar ambos frenos juntos de manera suave le brinda la distancia de frenado más corta y la mejor estabilidad."
    },
    73: {
      question: "¿Cuáles son los cuatro pasos adecuados para tomar una curva (Reducir, Mirar, Presionar, Acelerar)?",
      choices: [
        "Reducir la velocidad antes de la curva, mirar a través de la curva hacia la salida, presionar el puño del manubrio para inclinarse y acelerar suavemente",
        "Acelerar al entrar en la curva y frenar bruscamente a la mitad",
        "Mirar directamente al pavimento frente a su llanta y girar el manubrio bruscamente"
      ],
      answerText: "Reducir la velocidad antes de la curva, mirar a través de la curva hacia la salida, presionar el puño del manubrio para inclinarse y acelerar suavemente",
      explanation: "La técnica de Reducir, Mirar, Presionar y Acelerar (Slow, Look, Press, Roll) garantiza curvas suaves y controladas sin salirse hacia el exterior de su carril."
    },
    74: {
      question: "¿Cuándo debe terminar de reducir la velocidad para una curva?",
      choices: [
        "En el punto medio de la curva",
        "Antes de comenzar a inclinarse hacia la curva",
        "Después de salir de la curva"
      ],
      answerText: "Antes de comenzar a inclinarse hacia la curva",
      explanation: "Complete el frenado mientras el vehículo está vertical antes de entrar en la curva. Frenar bruscamente mientras está inclinado puede provocar un derrape."
    },
    75: {
      question: "¿Hacia dónde debe mirar mientras toma una curva?",
      choices: [
        "Hacia su llanta delantera",
        "Hacia el borde exterior de la curva",
        "A través de la curva hacia su trayectoria deseada o la salida de la curva"
      ],
      answerText: "A través de la curva hacia su trayectoria deseada o la salida de la curva",
      explanation: "Su vehículo tiende a ir hacia donde usted mira. Mirar lejos a través de la curva le ayuda a mantener una trayectoria suave y precisa."
    },
    76: {
      question: "Si su rueda delantera se bloquea (derrapa) durante una frenada de emergencia en un camino recto, ¿qué debe hacer?",
      choices: [
        "Soltar el freno delantero inmediatamente para dejar que la rueda vuelva a girar y luego volver a aplicarlo suavemente",
        "Apretar el freno delantero aún más fuerte",
        "Saltar del vehículo de inmediato"
      ],
      answerText: "Soltar el freno delantero inmediatamente para dejar que la rueda vuelva a girar y luego volver a aplicarlo suavemente",
      explanation: "Una rueda delantera bloqueada provoca una pérdida inmediata del control de la dirección. Suelte brevemente el freno delantero para recuperar la tracción y vuelva a aplicarlo suavemente."
    },
    77: {
      question: "Si su rueda trasera se bloquea durante una frenada de emergencia en un camino recto, ¿qué debe hacer?",
      choices: [
        "Soltar el freno trasero inmediatamente aunque el vehículo esté de lado",
        "Mantener el freno trasero aplicado hasta detenerse si el vehículo está vertical y en línea recta (o soltarlo solo si la parte trasera comienza a deslizarse hacia un lado)",
        "Girar el acelerador al máximo"
      ],
      answerText: "Mantener el freno trasero aplicado hasta detenerse si el vehículo está vertical y en línea recta (o soltarlo solo si la parte trasera comienza a deslizarse hacia un lado)",
      explanation: "Según el Manual de motociclistas de California (DL 600M), si la rueda trasera se bloquea en recta, manténgala bloqueada y el vehículo vertical hasta detenerse; soltarla estando desalineada puede causar una caída por latigazo (highside)."
    },
    78: {
      question: "Si debe frenar mientras está en una curva, ¿cuál es la técnica más segura?",
      choices: [
        "Apretar el freno delantero a fondo mientras está inclinado al ángulo máximo",
        "Bloquear únicamente el freno trasero",
        "Enderezar el vehículo primero si es posible y luego aplicar ambos frenos suavemente"
      ],
      answerText: "Enderezar el vehículo primero si es posible y luego aplicar ambos frenos suavemente",
      explanation: "Las llantas tienen tracción limitada. Enderezar el vehículo primero permite aprovechar más tracción para frenar sin derrapar."
    },
    79: {
      question: "¿Qué es el contramanillar (countersteering) al girar a velocidades moderadas o altas?",
      choices: [
        "Presionar ligeramente hacia adelante el puño del manubrio del lado hacia donde desea girar (por ejemplo, presione a la izquierda para ir a la izquierda)",
        "Girar el manubrio hacia la derecha para dar vuelta a la izquierda a cualquier velocidad",
        "Arrastrar el pie sobre el pavimento"
      ],
      answerText: "Presionar ligeramente hacia adelante el puño del manubrio del lado hacia donde desea girar (por ejemplo, presione a la izquierda para ir a la izquierda)",
      explanation: "Por encima de aproximadamente 15 mph, presionar hacia adelante el puño del manubrio en la dirección del giro («presione izquierda, vaya a la izquierda») inicia la inclinación necesaria para girar."
    },
    80: {
      question: "¿Cómo debe mantener el equilibrio al hacer giros cerrados o vueltas en U a muy baja velocidad?",
      choices: [
        "Hacer contrapeso manteniendo el cuerpo vertical o inclinado ligeramente en sentido opuesto al giro mientras inclina el vehículo, manteniendo velocidad constante y mirando hacia donde desea ir",
        "Aplicar el freno delantero con fuerza durante todo el giro",
        "Mirar hacia abajo a su rueda delantera todo el tiempo"
      ],
      answerText: "Hacer contrapeso manteniendo el cuerpo vertical o inclinado ligeramente en sentido opuesto al giro mientras inclina el vehículo, manteniendo velocidad constante y mirando hacia donde desea ir",
      explanation: "En giros cerrados a baja velocidad, hacer contrapeso con el cuerpo y mantener un control suave del acelerador evita que el vehículo se vuelque."
    },
    81: {
      question: "En condiciones normales de camino seco y buen clima, ¿cuál es la distancia mínima de seguimiento detrás del vehículo de adelante?",
      choices: [
        "1 segundo",
        "2 segundos",
        "10 segundos"
      ],
      answerText: "2 segundos",
      explanation: "Una distancia mínima de seguimiento de 2 segundos es la regla básica en condiciones ideales, ya que le da tiempo para reaccionar y detenerse de manera segura."
    },
    82: {
      question: "Cuando el camino está mojado, la visibilidad se reduce por niebla o circula detrás de un vehículo grande que obstruye su vista, debe aumentar su distancia de seguimiento a:",
      choices: [
        "1 segundo",
        "Mantenerla en 2 segundos",
        "Al menos 3 a 4 segundos o más"
      ],
      answerText: "Al menos 3 a 4 segundos o más",
      explanation: "Las superficies resbaladizas y la poca visibilidad aumentan la distancia de frenado, por lo que debe ampliar su distancia de seguimiento a al menos 3–4 segundos o más."
    },
    83: {
      question: "¿Cuándo suele estar más resbaladiza una carretera durante la lluvia?",
      choices: [
        "Durante los primeros 15 a 30 minutos después de que comienza a llover",
        "Después de 3 horas de lluvia intensa y constante",
        "Después de que el pavimento se ha secado por completo"
      ],
      answerText: "Durante los primeros 15 a 30 minutos después de que comienza a llover",
      explanation: "Cuando empieza a llover, el agua se mezcla con el aceite y la suciedad acumulados en la superficie del camino, creando una película muy resbaladiza antes de que la lluvia más fuerte la lave."
    },
    84: {
      question: "¿Cómo debe cruzar las vías del tren que atraviesan la carretera en ángulo?",
      choices: [
        "Conducir paralelo a los rieles y cruzar lentamente",
        "Reducir la velocidad y ajustar su ángulo de aproximación para cruzar lo más cerca posible de la perpendicular (90 grados) de manera segura dentro de su carril",
        "Frenar con fuerza mientras sus llantas están directamente sobre los rieles de acero"
      ],
      answerText: "Reducir la velocidad y ajustar su ángulo de aproximación para cruzar lo más cerca posible de la perpendicular (90 grados) de manera segura dentro de su carril",
      explanation: "Cruzar vías en ángulo lo más cerca posible de 90 grados de forma segura evita que las llantas angostas se atoren en las ranuras o resbalen."
    },
    85: {
      question: "¿Qué debe hacer al cruzar un puente con superficie de rejilla metálica?",
      choices: [
        "Mover el manubrio de un lado a otro",
        "Mantener ligeramente presionado el freno delantero",
        "Mantener una velocidad constante, relajar el agarre y dejar que el vehículo avance suavemente sin luchar contra el manubrio"
      ],
      answerText: "Mantener una velocidad constante, relajar el agarre y dejar que el vehículo avance suavemente sin luchar contra el manubrio",
      explanation: "Las rejillas metálicas provocan una ligera sensación de zigzagueo, lo cual es normal. Mire hacia adelante, mantenga una velocidad constante y evite movimientos bruscos de dirección."
    },
    86: {
      question: "¿Qué debe hacer al encontrarse con grava suelta, arena u hojas mojadas sobre la calzada?",
      choices: [
        "Reducir la velocidad con anticipación, minimizar la inclinación y evitar frenados o aceleraciones bruscas sobre esa superficie",
        "Acelerar con fuerza para pasar lo más rápido posible",
        "Inclinarse más profundamente en las curvas de lo habitual"
      ],
      answerText: "Reducir la velocidad con anticipación, minimizar la inclinación y evitar frenados o aceleraciones bruscas sobre esa superficie",
      explanation: "La grava, la arena y las hojas mojadas reducen gravemente la tracción. Mantenga el vehículo lo más vertical posible y evite cambios bruscos de velocidad o dirección."
    },
    87: {
      question: "Si no puede evitar pasar sobre un pequeño obstáculo en el camino (como un trozo de madera o un bache poco profundo), ¿qué debe hacer?",
      choices: [
        "Permanecer sentado y apretar ambos frenos con fuerza durante el impacto",
        "Reducir la velocidad antes, mantener el vehículo vertical, levantarse ligeramente del asiento y soltar los frenos justo antes del impacto",
        "Desviarse bruscamente mientras está inclinado"
      ],
      answerText: "Reducir la velocidad antes, mantener el vehículo vertical, levantarse ligeramente del asiento y soltar los frenos justo antes del impacto",
      explanation: "Levantarse ligeramente del asiento permite que sus rodillas absorban el golpe, y soltar los frenos antes del impacto permite que la suspensión delantera se extienda y amortigüe el bache."
    },
    88: {
      question: "¿Qué peligro representan las marcas pintadas en el pavimento (como cruces peatonales o flechas de carril) cuando la calle está mojada?",
      choices: [
        "Mejoran la tracción de las llantas",
        "No tienen ningún efecto en la conducción",
        "Son mucho más resbaladizas que el asfalto común y pueden provocar un derrape"
      ],
      answerText: "Son mucho más resbaladizas que el asfalto común y pueden provocar un derrape",
      explanation: "Las líneas pintadas y las tapas metálicas de alcantarillas se vuelven muy resbaladizas cuando están mojadas. Evite frenar o inclinarse bruscamente sobre ellas bajo la lluvia."
    },
    89: {
      question: "¿Cómo ocurre el hidroplaneo (hydroplaning)?",
      choices: [
        "Cuando las llantas no pueden desalojar el agua con suficiente rapidez, haciendo que floten sobre una capa de agua y pierdan tracción",
        "Al conducir a menos de 10 mph en pavimento seco",
        "Cuando las llantas están infladas de más en un camino de tierra"
      ],
      answerText: "Cuando las llantas no pueden desalojar el agua con suficiente rapidez, haciendo que floten sobre una capa de agua y pierdan tracción",
      explanation: "El agua estancada combinada con velocidad excesiva hace que las llantas pierdan contacto con el camino, eliminando el control de dirección y frenado. Reduzca la velocidad y mantenga un buen dibujo en las llantas."
    },
    90: {
      question: "Al detenerse en un semáforo en rojo detrás de un automóvil, ¿cómo debe posicionar su vehículo?",
      choices: [
        "Detenerse lo más cerca posible de la defensa trasera del auto de adelante",
        "Dejar un espacio de seguridad y ubicarse hacia el lado izquierdo o derecho del carril con una ruta de escape por si un vehículo detrás no logra detenerse",
        "Apagar el motor y bajarse del vehículo"
      ],
      answerText: "Dejar un espacio de seguridad y ubicarse hacia el lado izquierdo o derecho del carril con una ruta de escape por si un vehículo detrás no logra detenerse",
      explanation: "Revisar sus espejos y dejar una ruta de escape ayuda a protegerlo de ser impactado por detrás y quedar prensado contra el vehículo de adelante."
    },
    91: {
      question: "¿Dónde ocurren la mayoría de las colisiones graves entre vehículos motorizados y vehículos de dos ruedas (mopeds/motocicletas)?",
      choices: [
        "En las autopistas",
        "En los estacionamientos",
        "En las intersecciones"
      ],
      answerText: "En las intersecciones",
      explanation: "Las intersecciones son los lugares más comunes de colisiones, generalmente porque los conductores giran frente a los vehículos de dos ruedas o no los ven."
    },
    92: {
      question: "¿Cuál es el escenario más común de colisión en una intersección entre un automóvil y un vehículo de dos ruedas?",
      choices: [
        "Un automóvil que viene en sentido contrario da vuelta a la izquierda atravesándose en el camino de un conductor de dos ruedas que va derecho",
        "Un vehículo de dos ruedas choca en reversa contra un automóvil",
        "Un automóvil estacionado al costado del camino"
      ],
      answerText: "Un automóvil que viene en sentido contrario da vuelta a la izquierda atravesándose en el camino de un conductor de dos ruedas que va derecho",
      explanation: "Los automovilistas con frecuencia calculan mal la velocidad de un vehículo más pequeño de dos ruedas o no lo notan en absoluto, girando a la izquierda directamente frente a él."
    },
    93: {
      question: "Cuando dos vehículos llegan exactamente al mismo tiempo a una intersección con alto en las cuatro esquinas (4-way stop), ¿qué vehículo tiene el derecho de paso?",
      choices: [
        "El vehículo de la izquierda",
        "El vehículo de la derecha",
        "El vehículo más grande"
      ],
      answerText: "El vehículo de la derecha",
      explanation: "Según las reglas de derecho de paso de California, cuando dos vehículos llegan simultáneamente a un alto de 4 vías, el conductor de la derecha tiene el derecho de paso."
    },
    94: {
      question: "Cuando un autobús escolar está detenido con luces rojas intermitentes y su brazo de ALTO (STOP) extendido, ¿qué debe hacer?",
      choices: [
        "Reducir la velocidad y rebasar con cuidado al autobús",
        "Tocar la bocina para advertir a los niños y pasar por el carril adyacente",
        "Detenerse por completo desde cualquier dirección hasta que las luces rojas dejen de parpadear (salvo que esté separado por una carretera dividida o camellón)"
      ],
      answerText: "Detenerse por completo desde cualquier dirección hasta que las luces rojas dejen de parpadear (salvo que esté separado por una carretera dividida o camellón)",
      explanation: "Debe detenerse y permanecer detenido hasta que se apaguen las luces rojas intermitentes, a menos que circule en el lado opuesto de una carretera dividida o una vía de varios carriles con dos o más carriles en cada dirección."
    },
    95: {
      question: "Cuando un peatón está cruzando la calle en un cruce peatonal marcado o no marcado en una intersección, ¿qué debe hacer?",
      choices: [
        "Ceder siempre el derecho de paso al peatón",
        "Tocar la bocina para que el peatón espere",
        "Acelerar para pasar por detrás del peatón"
      ],
      answerText: "Ceder siempre el derecho de paso al peatón",
      explanation: "Los peatones tienen el derecho de paso en todos los cruces peatonales marcados y no marcados. Reduzca siempre la velocidad o deténgase para permitirles cruzar con seguridad."
    },
    96: {
      question: "Cuando escucha una sirena y ve las luces rojas/azules intermitentes de un vehículo de emergencia que se aproxima, ¿qué debe hacer?",
      choices: [
        "Acelerar para mantenerse delante de él",
        "Ceder el derecho de paso orillándose lo más a la derecha posible del camino de forma segura y deteniéndose hasta que pase",
        "Detenerse inmediatamente en medio de una intersección"
      ],
      answerText: "Ceder el derecho de paso orillándose lo más a la derecha posible del camino de forma segura y deteniéndose hasta que pase",
      explanation: "Oríllese al borde derecho del camino y deténgase hasta que pase el vehículo de emergencia. Nunca siga a menos de 300 pies de un vehículo de emergencia que responde a una llamada."
    },
    97: {
      question: "Al entrar en una glorieta (rotonda), ¿quién tiene el derecho de paso?",
      choices: [
        "Los vehículos que están por entrar a la glorieta",
        "El vehículo que circule más rápido",
        "El tráfico que ya está circulando dentro de la glorieta"
      ],
      answerText: "El tráfico que ya está circulando dentro de la glorieta",
      explanation: "Los vehículos que entran en una glorieta deben reducir la velocidad y ceder el paso a todo el tráfico que ya circula dentro de ella."
    },
    98: {
      question: "¿Está permitida la vuelta a la derecha con semáforo en luz roja fija en California?",
      choices: [
        "Sí, después de hacer un alto total, confirmar que ninguna señal lo prohíbe y ceder el paso a todo el tráfico y los peatones",
        "No, es ilegal en todos los estados de EE. UU.",
        "Sí, sin necesidad de hacer un alto total"
      ],
      answerText: "Sí, después de hacer un alto total, confirmar que ninguna señal lo prohíbe y ceder el paso a todo el tráfico y los peatones",
      explanation: "En California puede dar vuelta a la derecha con luz roja fija después de detenerse por completo, verificar que la vía esté despejada y confirmar que no haya una señal de «NO TURN ON RED»."
    },
    99: {
      question: "¿Cómo debe proceder en una intersección donde todas las luces del semáforo están completamente apagadas?",
      choices: [
        "Seguir derecho sin detenerse",
        "Tratar la intersección como un alto en las cuatro esquinas (all-way stop)",
        "Esperar hasta que los técnicos reparen el semáforo"
      ],
      answerText: "Tratar la intersección como un alto en las cuatro esquinas (all-way stop)",
      explanation: "Cuando los semáforos están apagados, cada conductor debe hacer un alto total y seguir las reglas de derecho de paso de un alto en todas las direcciones."
    },
    100: {
      question: "¿Por qué nunca debe confiar al 100% en el «contacto visual» con un automovilista en una intersección como prueba de que lo ve?",
      choices: [
        "El conductor puede mirar directamente a través de usted sin registrar mentalmente un vehículo pequeño de dos ruedas",
        "Los parabrisas de los autos hacen imposible ver a los conductores de dos ruedas",
        "Hacer contacto visual va contra la ley"
      ],
      answerText: "El conductor puede mirar directamente a través de usted sin registrar mentalmente un vehículo pequeño de dos ruedas",
      explanation: "Incluso si un conductor parece mirar en su dirección, su cerebro puede estar buscando automóviles y no registrar un moped o scooter. Esté siempre preparado para frenar."
    },
    101: {
      question: "Para conductores de 21 años o más, ¿qué nivel de concentración de alcohol en la sangre (BAC) es ilegal por conducir bajo los efectos del alcohol (DUI) en California?",
      choices: [
        "0.05% o más",
        "0.08% o más",
        "0.10% o más"
      ],
      answerText: "0.08% o más",
      explanation: "Es ilegal que cualquier persona de 21 años o más opere un vehículo con un nivel de BAC de 0.08% o superior."
    },
    102: {
      question: "Para conductores menores de 21 años, ¿qué nivel mínimo de BAC infringe la ley de Tolerancia Cero de California?",
      choices: [
        "0.08% o más",
        "0.04% o más",
        "0.01% o más"
      ],
      answerText: "0.01% o más",
      explanation: "La ley de Tolerancia Cero de California prohíbe a cualquier persona menor de 21 años manejar o conducir con un nivel de BAC de 0.01% o superior."
    },
    103: {
      question: "¿Se aplican las leyes de California sobre Conducir Bajo la Influencia (DUI) a mopeds, ciclos motorizados y scooters motorizados?",
      choices: [
        "Sí, se aplican plenamente: conducir bajo la influencia es un delito penal igual que manejar un automóvil",
        "No, porque son vehículos pequeños",
        "Únicamente a vehículos motorizados de cuatro ruedas"
      ],
      answerText: "Sí, se aplican plenamente: conducir bajo la influencia es un delito penal igual que manejar un automóvil",
      explanation: "Las leyes de DUI se aplican a todos los vehículos motorizados, incluidos mopeds y scooters motorizados, y California también aplica leyes de ciclismo bajo la influencia (CUI) para bicicletas."
    },
    104: {
      question: "¿Qué significa la ley de «Consentimiento Implícito» (Implied Consent) de California?",
      choices: [
        "Puede negarse a una prueba de alcohol sin ninguna sanción",
        "Al conducir en California, usted acepta someterse a una prueba química de alcohol/drogas si es arrestado por DUI; negarse resulta en la suspensión de su licencia",
        "Usted da su consentimiento para prestar su vehículo a amigos"
      ],
      answerText: "Al conducir en California, usted acepta someterse a una prueba química de alcohol/drogas si es arrestado por DUI; negarse resulta en la suspensión de su licencia",
      explanation: "Negarse a una prueba de aliento o sangre tras un arresto por DUI provoca una suspensión automática de la licencia de manejar por parte del DMV de al menos 1 año."
    },
    105: {
      question: "¿Es ilegal conducir un moped o una e-bike bajo la influencia de cannabis o antihistamínicos que causan somnolencia?",
      choices: [
        "No, porque el cannabis es legal en California",
        "No, si cuenta con receta médica",
        "Sí, operar un vehículo con las facultades disminuidas por drogas o medicamentos constituye un delito de DUI"
      ],
      answerText: "Sí, operar un vehículo con las facultades disminuidas por drogas o medicamentos constituye un delito de DUI",
      explanation: "Incluso si el cannabis o un medicamento con receta o de venta libre es legal, operar un vehículo cuando su capacidad para conducir con seguridad está afectada es ilegal (DUI)."
    },
    106: {
      question: "¿Cuál de las siguientes opciones reduce realmente su concentración de alcohol en la sangre (BAC) antes de conducir?",
      choices: [
        "Únicamente el tiempo (permitir que su cuerpo metabolice el alcohol de forma natural)",
        "Tomar café negro cargado",
        "Tomar una ducha fría"
      ],
      answerText: "Únicamente el tiempo (permitir que su cuerpo metabolice el alcohol de forma natural)",
      explanation: "El café, las duchas frías y el ejercicio no lo ponen sobrio ni reducen el BAC. Solo el tiempo permite que su hígado procese el alcohol y lo elimine del torrente sanguíneo."
    },
    107: {
      question: "¿Puede un conductor menor de 21 años llevar bebidas alcohólicas abiertas o cerradas en el compartimento de almacenamiento de un moped?",
      choices: [
        "Sí, siempre que el envase esté sellado",
        "No, los menores de 21 años no pueden poseer alcohol en un vehículo a menos que los acompañe un padre/tutor o durante un empleo legal",
        "Sí, únicamente durante las horas del día"
      ],
      answerText: "No, los menores de 21 años no pueden poseer alcohol en un vehículo a menos que los acompañe un padre/tutor o durante un empleo legal",
      explanation: "La ley de California prohíbe a cualquier persona menor de 21 años transportar o poseer alcohol en un vehículo sin la presencia de un padre/tutor o una excepción laboral legal."
    },
    108: {
      question: "¿Cómo afecta primero el alcohol al conductor de un vehículo de dos ruedas (moped/scooter)?",
      choices: [
        "Mejora el equilibrio",
        "Agudiza la visión nocturna",
        "Deteriora el juicio, la percepción de profundidad y el equilibrio incluso en pequeñas cantidades"
      ],
      answerText: "Deteriora el juicio, la percepción de profundidad y el equilibrio incluso en pequeñas cantidades",
      explanation: "Los vehículos de dos ruedas exigen mayor equilibrio y coordinación que los automóviles, por lo que incluso pequeñas cantidades de alcohol aumentan drásticamente el riesgo de choque."
    },
    109: {
      question: "Si un conductor de 21 años o más lleva un envase abierto de alcohol en un vehículo en una vía pública, ¿es ilegal?",
      choices: [
        "Sí, es ilegal llevar un envase abierto de bebida alcohólica en el área del conductor/pasajero en una vía pública",
        "No, siempre que no haya bebido de él",
        "No, si conduce a menos de 20 mph"
      ],
      answerText: "Sí, es ilegal llevar un envase abierto de bebida alcohólica en el área del conductor/pasajero en una vía pública",
      explanation: "La ley de envase abierto (Open Container) de California prohíbe llevar cualquier botella o lata de alcohol con el sello roto en un vehículo en vías públicas."
    },
    110: {
      question: "Si toma un medicamento con la etiqueta «Puede causar somnolencia» antes de conducir su moped, ¿qué debe hacer?",
      choices: [
        "Conducir como de costumbre mientras escucha música",
        "Evitar conducir y buscar un medio de transporte alternativo más seguro",
        "Tomar una bebida energética y conducir de inmediato"
      ],
      answerText: "Evitar conducir y buscar un medio de transporte alternativo más seguro",
      explanation: "Los medicamentos que producen somnolencia retrasan el tiempo de reacción y afectan el equilibrio, lo que hace especialmente peligroso conducir un vehículo de dos ruedas."
    },
    111: {
      question: "¿Con cuántos espejos retrovisores, como mínimo, debe estar equipado un moped que circula en vías públicas?",
      choices: [
        "Al menos 1 espejo (en el lado izquierdo)",
        "No se requiere ninguno",
        "Al menos 3 espejos"
      ],
      answerText: "Al menos 1 espejo (en el lado izquierdo)",
      explanation: "La ley de California exige que las motocicletas y mopeds autorizados para circular en la calle tengan al menos un espejo retrovisor (aunque se recomiendan encarecidamente dos)."
    },
    112: {
      question: "Cuando se opera de noche, ¿qué equipo de iluminación y reflectores debe tener un scooter motorizado?",
      choices: [
        "Una luz delantera roja y una luz trasera blanca",
        "Una luz delantera blanca (visible desde 300 pies), un reflector/luz trasera roja y reflectores laterales",
        "No se necesitan luces si la calle tiene alumbrado público"
      ],
      answerText: "Una luz delantera blanca (visible desde 300 pies), un reflector/luz trasera roja y reflectores laterales",
      explanation: "Para circular de noche, los scooters motorizados y las e-bikes deben estar equipados con una luz delantera blanca, un reflector trasero rojo y reflectores laterales blancos o amarillos."
    },
    113: {
      question: "¿Qué establece la ley de California respecto al uso de audífonos o auriculares al conducir un moped, una e-bike o un scooter motorizado?",
      choices: [
        "Puede usarlos en ambos oídos para escuchar música",
        "Están completamente prohibidos, incluso en un solo oído",
        "No puede usar audífonos ni auriculares que cubran o se inserten en ambos oídos (se permite en un solo oído)"
      ],
      answerText: "No puede usar audífonos ni auriculares que cubran o se inserten en ambos oídos (se permite en un solo oído)",
      explanation: "La ley de California prohíbe usar auriculares o tapones en ambos oídos al operar un vehículo para que pueda escuchar bocinas y sirenas de emergencia (se permite en un solo oído)."
    },
    114: {
      question: "¿Por qué son importantes las luces direccionales en un moped y qué debe hacer si no funcionan?",
      choices: [
        "Usar señales con la mano hasta que se reparen las luces direccionales",
        "No se requiere hacer ninguna señal",
        "Tocar la bocina en lugar de señalizar"
      ],
      answerText: "Usar señales con la mano hasta que se reparen las luces direccionales",
      explanation: "Las motocicletas y mopeds fabricados después de 1973 deben contar con luces direccionales en funcionamiento. Si fallan —o al conducir una e-bike o scooter sin direccionales— debe usar señales manuales antes de girar o cambiar de carril."
    },
    115: {
      question: "¿Cuál es la señal manual correcta en California para dar vuelta a la izquierda?",
      choices: [
        "Brazo izquierdo doblado hacia arriba en un ángulo de 90 grados",
        "Brazo izquierdo extendido recto horizontalmente a la altura del hombro",
        "Brazo izquierdo apuntando recto hacia el suelo"
      ],
      answerText: "Brazo izquierdo extendido recto horizontalmente a la altura del hombro",
      explanation: "Señales manuales estándar: brazo izquierdo extendido recto = vuelta a la izquierda; brazo izquierdo doblado hacia arriba = vuelta a la derecha; brazo izquierdo doblado hacia abajo = reducir la velocidad o detenerse."
    },
    116: {
      question: "¿Cómo hace la señal manual para dar vuelta a la derecha usando su brazo izquierdo?",
      choices: [
        "Extender el brazo izquierdo recto hacia el costado",
        "Apuntar el brazo izquierdo recto hacia el suelo",
        "Extender el brazo izquierdo hacia afuera y doblar el codo hacia arriba a 90 grados con la mano apuntando hacia arriba (o extender el brazo derecho recto en una bicicleta)"
      ],
      answerText: "Extender el brazo izquierdo hacia afuera y doblar el codo hacia arriba a 90 grados con la mano apuntando hacia arriba (o extender el brazo derecho recto en una bicicleta)",
      explanation: "Los conductores pueden indicar una vuelta a la derecha doblando el brazo izquierdo hacia arriba a 90 grados; los ciclistas y conductores de e-bike también pueden extender el brazo derecho recto hacia la derecha."
    },
    117: {
      question: "¿Cuál es la señal manual correcta para reducir la velocidad o detenerse?",
      choices: [
        "Extender el brazo izquierdo hacia afuera y doblarlo hacia abajo apuntando al suelo con la palma hacia atrás",
        "Agitar la mano izquierda por encima de la cabeza",
        "Apuntar el brazo izquierdo recto hacia adelante"
      ],
      answerText: "Extender el brazo izquierdo hacia afuera y doblarlo hacia abajo apuntando al suelo con la palma hacia atrás",
      explanation: "Extender el brazo izquierdo hacia abajo advierte a los conductores detrás de usted que está reduciendo la velocidad o deteniéndose."
    },
    118: {
      question: "¿Cuál de los siguientes equipos debe tener un moped en buen estado de funcionamiento por ley?",
      choices: [
        "Una radio FM y un portavasos",
        "Una bocina audible y un silenciador que cumpla con los límites legales de ruido",
        "Luces antiniebla azules intermitentes"
      ],
      answerText: "Una bocina audible y un silenciador que cumpla con los límites legales de ruido",
      explanation: "Según la ley de California, los mopeds deben estar equipados con bocina funcional, frenos, luces, espejo y un silenciador que cumpla con la normativa."
    },
    119: {
      question: "En la lista de verificación previa al viaje «T-CLOCS», ¿qué significan «T» y «C»?",
      choices: [
        "Tiempo (Time) y Color",
        "Solo Giro (Turn) y Embrague (Clutch)",
        "Llantas/Ruedas (Tires/Wheels) y Controles (Controls, como acelerador, frenos y cables)"
      ],
      answerText: "Llantas/Ruedas (Tires/Wheels) y Controles (Controls, como acelerador, frenos y cables)",
      explanation: "T-CLOCS corresponde a Tires & Wheels (llantas y ruedas), Controls (controles), Lights & Electrics (luces y sistema eléctrico), Oil & Other Fluids (aceite y otros fluidos), Chassis (chasis) y Stands (soportes): una inspección de seguridad completa antes de conducir."
    },
    120: {
      question: "¿Cuáles son los peligros de conducir un moped con llantas con baja presión o con el dibujo excesivamente desgastado?",
      choices: [
        "Mal manejo, mayores distancias de frenado, mayor riesgo de reventones y derrapes en vías mojadas",
        "Mejor rendimiento de combustible",
        "Mayor rapidez para tomar curvas"
      ],
      answerText: "Mal manejo, mayores distancias de frenado, mayor riesgo de reventones y derrapes en vías mojadas",
      explanation: "Una presión inadecuada y un dibujo desgastado reducen gravemente el agarre y la evacuación de agua, aumentando el riesgo de perder el control."
    },
    121: {
      question: "¿Qué debe hacer al acercarse a un semáforo con luz roja intermitente en una intersección?",
      choices: [
        "Reducir la velocidad y cruzar sin detenerse",
        "Hacer un alto total, revisar si hay tráfico y peatones, y avanzar solo cuando sea seguro (igual que una señal de ALTO)",
        "Esperar hasta que la luz cambie a verde"
      ],
      answerText: "Hacer un alto total, revisar si hay tráfico y peatones, y avanzar solo cuando sea seguro (igual que una señal de ALTO)",
      explanation: "Una luz roja intermitente significa lo mismo que una señal de ALTO (STOP): debe detenerse por completo detrás de la línea de límite antes de continuar cuando esté despejado."
    },
    122: {
      question: "¿Qué significa un semáforo con luz amarilla intermitente?",
      choices: [
        "Hacer siempre un alto total",
        "No se permite dar vuelta a la derecha",
        "Reducir la velocidad y cruzar la intersección con precaución adicional"
      ],
      answerText: "Reducir la velocidad y cruzar la intersección con precaución adicional",
      explanation: "Una luz amarilla intermitente le advierte que reduzca la velocidad, permanezca alerta al tráfico transversal y continúe con precaución."
    },
    123: {
      question: "Una señal de tránsito roja de ocho lados (octágono) siempre significa:",
      choices: [
        "ALTO / STOP (detenerse por completo)",
        "CEDA EL PASO / YIELD",
        "NO ENTRE / DO NOT ENTER"
      ],
      answerText: "ALTO / STOP (detenerse por completo)",
      explanation: "La forma de octágono rojo se utiliza exclusivamente para las señales de ALTO (STOP) para que los conductores puedan reconocerla incluso desde atrás o con poca visibilidad."
    },
    124: {
      question: "¿Qué significa una señal triangular roja y blanca apuntando hacia abajo?",
      choices: [
        "Zona escolar",
        "CEDA EL PASO / YIELD (reducir la velocidad y dar el derecho de paso al tráfico o peatones en la vía principal)",
        "Cruce de ferrocarril"
      ],
      answerText: "CEDA EL PASO / YIELD (reducir la velocidad y dar el derecho de paso al tráfico o peatones en la vía principal)",
      explanation: "Una señal de CEDA EL PASO (YIELD) le indica reducir la velocidad y estar listo para detenerse a fin de dejar pasar primero a los vehículos y peatones en la vía principal."
    },
    125: {
      question: "¿Qué significan las señales rojas y blancas de «WRONG WAY» (Sentido contrario) o «DO NOT ENTER» (No entre)?",
      choices: [
        "Obras en la vía más adelante",
        "Solo para vehículos de dos ruedas",
        "No entre a esa vía bajo ninguna circunstancia porque circularía en contra del tráfico que viene de frente"
      ],
      answerText: "No entre a esa vía bajo ninguna circunstancia porque circularía en contra del tráfico que viene de frente",
      explanation: "Las señales DO NOT ENTER y WRONG WAY advierten que enfrenta tráfico de un solo sentido que viene directamente hacia usted; nunca ingrese."
    },
    126: {
      question: "Cuando un semáforo cambia de verde a amarillo fijo, ¿qué debe hacer?",
      choices: [
        "Detenerse de forma segura antes de la línea de límite si puede hacerlo sin frenar bruscamente",
        "Acelerar siempre para ganarle a la luz roja",
        "Detenerse bruscamente en medio de la intersección"
      ],
      answerText: "Detenerse de forma segura antes de la línea de límite si puede hacerlo sin frenar bruscamente",
      explanation: "Una luz amarilla fija advierte que el semáforo está por cambiar a rojo. Deténgase con seguridad antes de la intersección si le es posible."
    },
    127: {
      question: "¿Qué forma y color tienen las señales reglamentarias, como las de Límite de Velocidad?",
      choices: [
        "Rombo amarillo con letras negras",
        "Rectángulo blanco vertical con letras negras",
        "Círculo naranja"
      ],
      answerText: "Rectángulo blanco vertical con letras negras",
      explanation: "Las señales reglamentarias (como Límite de Velocidad y Prohibido dar vuelta en U) son rectángulos blancos con letras y bordes negros."
    },
    128: {
      question: "¿Cuál es el límite de velocidad prima facie en California en una zona escolar cuando hay niños presentes cerca de la calzada?",
      choices: [
        "15 mph",
        "35 mph",
        "25 mph (a menos que se publique un límite de velocidad menor)"
      ],
      answerText: "25 mph (a menos que se publique un límite de velocidad menor)",
      explanation: "El límite de velocidad estándar en zona escolar cuando hay niños presentes es de 25 mph (o 15 mph donde esté específicamente publicado)."
    },
    129: {
      question: "¿Qué significa un semáforo con flecha verde?",
      choices: [
        "Tiene una vuelta protegida en la dirección de la flecha mientras el tráfico en sentido contrario está detenido por luz roja (aun así debe ceder el paso a los peatones en el cruce)",
        "No se permite girar en esa dirección",
        "Deténgase y espere hasta que se apague la flecha"
      ],
      answerText: "Tiene una vuelta protegida en la dirección de la flecha mientras el tráfico en sentido contrario está detenido por luz roja (aun así debe ceder el paso a los peatones en el cruce)",
      explanation: "Una flecha verde indica una vuelta protegida, pero igual debe verificar que la intersección esté despejada y ceder el paso a peatones o vehículos que ya estén dentro de ella."
    },
    130: {
      question: "Si su semáforo está en verde, pero el tráfico adelante está congestionado de modo que no puede cruzar completamente la intersección, ¿qué debe hacer?",
      choices: [
        "Entrar y detenerse en medio de la intersección",
        "Esperar detrás de la línea de límite hasta que haya espacio suficiente al otro lado para que su vehículo cruce completamente la intersección",
        "Tocar la bocina a los vehículos de adelante"
      ],
      answerText: "Esperar detrás de la línea de límite hasta que haya espacio suficiente al otro lado para que su vehículo cruce completamente la intersección",
      explanation: "La ley contra el bloqueo de intersecciones de California prohíbe entrar en una intersección si no tiene espacio suficiente para cruzarla por completo, incluso con luz verde."
    },
    131: {
      question: "¿A qué categoría pertenece una señal de tránsito amarilla en forma de rombo (diamante)?",
      choices: [
        "Señal reglamentaria",
        "Señal de guía turística",
        "Señal de advertencia que alerta sobre peligros o condiciones de la vía más adelante"
      ],
      answerText: "Señal de advertencia que alerta sobre peligros o condiciones de la vía más adelante",
      explanation: "Las señales amarillas en forma de rombo advierten sobre peligros más adelante, como curvas, intersecciones o pavimento resbaladizo."
    },
    132: {
      question: "¿Qué indican las señales de tránsito de color naranja?",
      choices: [
        "Zonas de construcción o mantenimiento vial, donde las multas de tránsito se duplican",
        "Zonas de estacionamiento gratuito",
        "Rutas panorámicas para bicicletas"
      ],
      answerText: "Zonas de construcción o mantenimiento vial, donde las multas de tránsito se duplican",
      explanation: "Las señales naranjas marcan zonas de construcción y mantenimiento vial. Reduzca la velocidad, esté atento a trabajadores y pavimento irregular, y recuerde que las multas por infracciones se duplican."
    },
    133: {
      question: "¿Sobre qué advierte una señal de cinco lados (pentágono) de color amarillo-verde fluorescente?",
      choices: [
        "Pendiente pronunciada de montaña más adelante",
        "Zona escolar o cruce escolar más adelante",
        "Área de descanso en la carretera"
      ],
      answerText: "Zona escolar o cruce escolar más adelante",
      explanation: "Las señales pentagonales amarillas o amarillo-verde fluorescentes advierten sobre zonas escolares y cruces peatonales escolares."
    },
    134: {
      question: "¿Qué significa una señal amarilla redonda con el símbolo negro «R X R»?",
      choices: [
        "Zona de no estacionarse",
        "Se permite dar vuelta en U más adelante",
        "Advertencia anticipada de un cruce de ferrocarril más adelante"
      ],
      answerText: "Advertencia anticipada de un cruce de ferrocarril más adelante",
      explanation: "La señal redonda amarilla con «R X R» advierte que se aproxima a un cruce de ferrocarril; reduzca la velocidad y prepárese para detenerse ante trenes."
    },
    135: {
      question: "¿Dónde está ubicada la señal blanca en forma de X que dice «RAILROAD CROSSING» (cruz de San Andrés)?",
      choices: [
        "Directamente en el cruce de ferrocarril, donde siempre debe ceder el paso a los trenes",
        "A 5 millas antes de las vías del tren",
        "Únicamente dentro de las estaciones de tren"
      ],
      answerText: "Directamente en el cruce de ferrocarril, donde siempre debe ceder el paso a los trenes",
      explanation: "La señal en forma de X marca el cruce exacto y funciona como una señal de CEDA EL PASO. Si se aproxima un tren, deténgase al menos a 15 pies del riel más cercano."
    },
    136: {
      question: "¿En qué se diferencian las señales de guía verdes, azules y cafés (marrones)?",
      choices: [
        "Verde = sitios turísticos; Azul = autopistas",
        "Verde = direcciones y distancias; Azul = servicios para automovilistas (gasolineras, hospitales); Café = parques, recreación y sitios históricos",
        "Los tres colores son intercambiables"
      ],
      answerText: "Verde = direcciones y distancias; Azul = servicios para automovilistas (gasolineras, hospitales); Café = parques, recreación y sitios históricos",
      explanation: "Colores estándar de señales en EE. UU.: verde para guía direccional y calles, azul para servicios al viajero y estacionamiento para personas con discapacidad, y café para áreas recreativas y culturales."
    },
    137: {
      question: "¿Sobre qué advierte a los conductores una señal amarilla que muestra un automóvil derrapando («Slippery When Wet»)?",
      choices: [
        "Un retén policial más adelante",
        "Una calle de un solo sentido más adelante",
        "La superficie del camino se vuelve especialmente resbaladiza cuando está mojada; reduzca la velocidad y evite frenados bruscos o inclinaciones pronunciadas"
      ],
      answerText: "La superficie del camino se vuelve especialmente resbaladiza cuando está mojada; reduzca la velocidad y evite frenados bruscos o inclinaciones pronunciadas",
      explanation: "La señal de pavimento resbaladizo cuando está mojado advierte a los conductores que reduzcan la velocidad y aumenten la distancia de seguimiento durante lluvia o condiciones húmedas."
    },
    138: {
      question: "¿Qué significa una señal de advertencia amarilla en forma de rombo de «Tráfico en ambos sentidos» (flechas hacia arriba y hacia abajo)?",
      choices: [
        "La vía más adelante cambia de una calle de un solo sentido a una vía de dos carriles con tráfico en sentido contrario",
        "Se permite rebasar en zonas estrechas",
        "La vía más adelante está cerrada"
      ],
      answerText: "La vía más adelante cambia de una calle de un solo sentido a una vía de dos carriles con tráfico en sentido contrario",
      explanation: "Esta señal advierte que está saliendo de una vía de un solo sentido y entrando a una carretera con tráfico en ambas direcciones; manténgase en el carril derecho."
    },
    139: {
      question: "¿Qué peligro indica una señal de advertencia de «Acotamiento blando» (Soft Shoulder) para los vehículos de dos ruedas?",
      choices: [
        "Asfalto recién pavimentado y extra suave más adelante",
        "El acotamiento está compuesto de tierra blanda, arena o grava que puede hacer que las llantas angostas se hundan y provoquen una caída si se sale del pavimento",
        "Un área de descanso al costado del camino más adelante"
      ],
      answerText: "El acotamiento está compuesto de tierra blanda, arena o grava que puede hacer que las llantas angostas se hundan y provoquen una caída si se sale del pavimento",
      explanation: "Los vehículos de dos ruedas tienen llantas angostas que pueden hundirse fácilmente en acotamientos de tierra blanda o grava suelta, provocando una caída."
    },
    140: {
      question: "¿Qué significa una pequeña placa rectangular amarilla con un número como «25 MPH» colocada debajo de una señal de advertencia de curva?",
      choices: [
        "La velocidad mínima requerida en la curva",
        "Que la curva está a 25 millas de distancia",
        "La velocidad máxima recomendada (sugerida) para tomar de forma segura la curva más adelante"
      ],
      answerText: "La velocidad máxima recomendada (sugerida) para tomar de forma segura la curva más adelante",
      explanation: "Una placa de velocidad recomendada indica la velocidad máxima segura para la próxima curva, la cual los conductores de vehículos de dos ruedas deben seguir cuidadosamente."
    },
    141: {
      question: "¿Qué significa un bordillo (banqueta) pintado de rojo?",
      choices: [
        "Prohibido detenerse, pararse o estacionarse en cualquier momento (excepto un autobús en una zona de autobuses)",
        "Se permite estacionarse hasta por 5 minutos",
        "Estacionamiento exclusivo para vehículos de dos ruedas"
      ],
      answerText: "Prohibido detenerse, pararse o estacionarse en cualquier momento (excepto un autobús en una zona de autobuses)",
      explanation: "Un bordillo rojo prohíbe detenerse, pararse o estacionarse bajo cualquier circunstancia."
    },
    142: {
      question: "¿Quién tiene permitido estacionarse junto a un bordillo pintado de azul?",
      choices: [
        "Únicamente vehículos policiales",
        "Únicamente personas con discapacidad que exhiban un cartel válido de estacionamiento para discapacitados o una placa especial",
        "Vehículos eléctricos y e-bikes"
      ],
      answerText: "Únicamente personas con discapacidad que exhiban un cartel válido de estacionamiento para discapacitados o una placa especial",
      explanation: "Los bordillos azules están estrictamente reservados para vehículos que exhiban un cartel o placa válida para personas con discapacidad; las infracciones conllevan multas elevadas."
    },
    143: {
      question: "¿Qué significa un bordillo pintado de verde?",
      choices: [
        "Estacionamiento gratuito todo el día",
        "Prohibido estacionarse en cualquier momento",
        "Se permite estacionarse por un tiempo breve limitado según lo indicado en una señal o pintado en el bordillo"
      ],
      answerText: "Se permite estacionarse por un tiempo breve limitado según lo indicado en una señal o pintado en el bordillo",
      explanation: "Un bordillo verde permite estacionamiento de corta duración únicamente durante el límite de tiempo mostrado en el bordillo o en la señal adyacente (por ejemplo, 10, 15 o 30 minutos)."
    },
    144: {
      question: "¿Para qué están designados los bordillos blancos y los bordillos amarillos?",
      choices: [
        "Blanco: detenerse brevemente para subir/bajar pasajeros o depositar correo; Amarillo: carga/descarga de pasajeros o mercancía durante los horarios publicados",
        "Ambos permiten estacionarse durante toda la noche",
        "El blanco es solo para motocicletas; el amarillo es solo para taxis"
      ],
      answerText: "Blanco: detenerse brevemente para subir/bajar pasajeros o depositar correo; Amarillo: carga/descarga de pasajeros o mercancía durante los horarios publicados",
      explanation: "Los bordillos blancos son para ascenso/descenso inmediato de pasajeros (no abandone su vehículo) y los amarillos son para carga de pasajeros o mercancía en los horarios publicados."
    },
    145: {
      question: "Según la ley de California, ¿a menos de cuántos pies de una boca de incendios (hidrante) está prohibido estacionarse?",
      choices: [
        "5 pies",
        "15 pies",
        "30 pies"
      ],
      answerText: "15 pies",
      explanation: "Está prohibido estacionarse a menos de 15 pies de un hidrante a menos que un conductor con licencia permanezca en el vehículo y esté listo para moverlo de inmediato."
    },
    146: {
      question: "¿Cuál es la mejor manera de estacionar un vehículo de dos ruedas (moped/motocicleta) en un espacio junto al bordillo?",
      choices: [
        "Estacionarse atravesado sobre un cruce peatonal",
        "Estacionarse sobre la acera frente a una tienda",
        "Estacionarse en ángulo con la rueda trasera pegada al bordillo (o en un espacio designado para motocicletas) para poder salir fácilmente hacia adelante al tráfico"
      ],
      answerText: "Estacionarse en ángulo con la rueda trasera pegada al bordillo (o en un espacio designado para motocicletas) para poder salir fácilmente hacia adelante al tráfico",
      explanation: "Colocar la rueda trasera hacia el bordillo en ángulo le permite ver claramente el tráfico que se aproxima y salir hacia adelante sin empujar el vehículo en reversa hacia la calle."
    },
    147: {
      question: "Al estacionar un moped en una colina o superficie inclinada, ¿cómo debe posicionarlo?",
      choices: [
        "Apuntar la parte delantera del moped cuesta arriba para que la pata de apoyo no se pliegue ni deje rodar el vehículo hacia adelante",
        "Apuntar siempre la parte delantera cuesta abajo",
        "Estacionarse sobre arena blanda para que las llantas se hundan"
      ],
      answerText: "Apuntar la parte delantera del moped cuesta arriba para que la pata de apoyo no se pliegue ni deje rodar el vehículo hacia adelante",
      explanation: "Estacionar mirando cuesta abajo permite que la gravedad empuje el vehículo hacia adelante y pliegue el soporte lateral; apunte siempre la rueda delantera cuesta arriba."
    },
    148: {
      question: "¿Puede estacionar un scooter motorizado sobre una acera?",
      choices: [
        "Sí, en cualquier lugar en medio de la acera",
        "Solo si se estaciona de manera que no bloquee el paso de peatones, entradas de edificios ni rampas peatonales ADA",
        "Estacionarse en la vía pública está completamente prohibido"
      ],
      answerText: "Solo si se estaciona de manera que no bloquee el paso de peatones, entradas de edificios ni rampas peatonales ADA",
      explanation: "La ley de California prohíbe dejar un scooter motorizado o bicicleta en una acera de forma que obstruya un paso adecuado para peatones o rampas para sillas de ruedas."
    },
    149: {
      question: "Según la Ley de Visibilidad en Cruces de California (Daylighting Law, AB 413), ¿a menos de cuántos pies del lado de aproximación de un cruce peatonal marcado o no marcado está prohibido estacionarse?",
      choices: [
        "5 pies",
        "10 pies",
        "20 pies (o 15 pies si existe una extensión de bordillo)"
      ],
      answerText: "20 pies (o 15 pies si existe una extensión de bordillo)",
      explanation: "La Ley Daylighting de California prohíbe estacionarse a menos de 20 pies de cualquier cruce peatonal (15 pies con extensión de bordillo) para mantener a los peatones claramente visibles para los conductores."
    },
    150: {
      question: "¿De qué debe tener cuidado respecto a la pata de apoyo (soporte lateral) al estacionarse sobre asfalto caliente en verano?",
      choices: [
        "La pata de apoyo puede hundirse en el asfalto ablandado y hacer que el vehículo se caiga; coloque una base plana y rígida debajo del soporte",
        "La pata de apoyo puede cambiar de color",
        "El calor no tiene ningún efecto sobre el asfalto"
      ],
      answerText: "La pata de apoyo puede hundirse en el asfalto ablandado y hacer que el vehículo se caiga; coloque una base plana y rígida debajo del soporte",
      explanation: "El clima caluroso ablanda el asfalto lo suficiente como para que un soporte lateral angosto se hunda. Colocar una tapa metálica plana o un disco de soporte debajo evita que el vehículo se vuelque."
    },
    151: {
      question: "Antes de cambiar de carril, ¿qué secuencia de acciones debe realizar un conductor de vehículo de dos ruedas?",
      choices: [
        "Poner la señal direccional, revisar los espejos y girar la cabeza para mirar por encima del hombro (revisión de punto ciego)",
        "Desviarse primero al siguiente carril y luego encender la señal direccional",
        "Revisar únicamente el espejo retrovisor"
      ],
      answerText: "Poner la señal direccional, revisar los espejos y girar la cabeza para mirar por encima del hombro (revisión de punto ciego)",
      explanation: "Los espejos tienen puntos ciegos. Realice siempre un vistazo rápido por encima del hombro para verificar que el carril adyacente esté despejado antes de cambiar de carril."
    },
    152: {
      question: "¿Es legal circular entre carriles (lane splitting) en California?",
      choices: [
        "Es ilegal en todas las situaciones en California",
        "Es legal para vehículos de dos ruedas en California cuando se hace de manera segura y responsable (aunque los mopeds más lentos deben evitarlo en tráfico de alta velocidad)",
        "Es legal únicamente en días festivos"
      ],
      answerText: "Es legal para vehículos de dos ruedas en California cuando se hace de manera segura y responsable (aunque los mopeds más lentos deben evitarlo en tráfico de alta velocidad)",
      explanation: "California es el primer estado en reconocer formalmente el lane splitting, pero la CHP aconseja extremar precauciones, mantener diferencias de velocidad bajas y respetar el rendimiento limitado de un moped."
    },
    153: {
      question: "¿Es seguro rebasar a un automóvil de adelante compartiendo el mismo carril de tráfico?",
      choices: [
        "Sí, siempre",
        "Sí, únicamente por el lado derecho",
        "No; es muy peligroso porque el conductor puede desviarse hacia usted; cambie por completo a un carril adyacente para rebasar"
      ],
      answerText: "No; es muy peligroso porque el conductor puede desviarse hacia usted; cambie por completo a un carril adyacente para rebasar",
      explanation: "Cámbiese siempre a otro carril para rebasar a un vehículo adelante. Nunca intente meterse junto a un automóvil en movimiento dentro del mismo carril."
    },
    154: {
      question: "Al rebasar a un vehículo más lento en una carretera de dos carriles con tráfico en sentido contrario, ¿cuál de las siguientes acciones está prohibida?",
      choices: [
        "Rebasar cuando hay una línea central amarilla continua de su lado, o cerca de intersecciones, colinas o curvas con visibilidad obstruida",
        "Usar su señal direccional mientras rebasa",
        "Rebasar por la izquierda"
      ],
      answerText: "Rebasar cuando hay una línea central amarilla continua de su lado, o cerca de intersecciones, colinas o curvas con visibilidad obstruida",
      explanation: "Una línea amarilla continua de su lado indica zona de no rebasar, y siempre debe tener una vista clara y sin obstrucciones del tráfico que viene en sentido contrario antes de rebasar."
    },
    155: {
      question: "Después de rebasar a otro vehículo, ¿cuándo es seguro regresar a su carril original?",
      choices: [
        "En el instante en que su rueda delantera pasa la defensa delantera del otro vehículo",
        "Cuando pueda ver claramente ambos faros delanteros del vehículo rebasado en su espejo",
        "Después de conducir 1 milla más allá del vehículo"
      ],
      answerText: "Cuando pueda ver claramente ambos faros delanteros del vehículo rebasado en su espejo",
      explanation: "Ver los faros delanteros del vehículo rebasado en su espejo confirma que ha dejado suficiente espacio para volver a incorporarse sin cerrarle el paso."
    },
    156: {
      question: "Cuando otro vehículo lo está rebasando por su izquierda, ¿qué posición en el carril suele ser la más segura?",
      choices: [
        "Posición 1, junto a la línea central",
        "Posición 3, en el borde extremo derecho del carril",
        "Posición 2 (centro del carril) para mantener un margen tanto del auto que rebasa a la izquierda como del borde del camino a la derecha"
      ],
      answerText: "Posición 2 (centro del carril) para mantener un margen tanto del auto que rebasa a la izquierda como del borde del camino a la derecha",
      explanation: "Circular en el centro de su carril mientras lo rebasan reduce la ráfaga de viento del vehículo que pasa y desalienta al conductor de regresar a su carril demasiado pronto."
    },
    157: {
      question: "¿Cuál es la diferencia entre una línea central amarilla discontinua y una doble línea central amarilla continua?",
      choices: [
        "Amarilla discontinua: se permite rebasar cuando sea seguro; Doble amarilla continua: prohibido rebasar y cruzar (excepto para girar a la izquierda hacia una entrada de vehículos o camino privado)",
        "La amarilla discontinua prohíbe estrictamente rebasar",
        "Ambas prohíben dar vuelta a la izquierda hacia una entrada de vehículos"
      ],
      answerText: "Amarilla discontinua: se permite rebasar cuando sea seguro; Doble amarilla continua: prohibido rebasar y cruzar (excepto para girar a la izquierda hacia una entrada de vehículos o camino privado)",
      explanation: "Las líneas amarillas separan el tráfico que circula en direcciones opuestas. Las dobles líneas amarillas continuas prohíben estrictamente cruzarlas para rebasar."
    },
    158: {
      question: "¿Por qué debe extremar precauciones el conductor de un moped antes de intentar rebasar a otro vehículo?",
      choices: [
        "Porque las direccionales del moped son demasiado brillantes",
        "Porque un moped tiene velocidad máxima limitada (30 mph) y aceleración modesta, lo que requiere más tiempo y distancia en el carril contrario",
        "Porque los mopeds tienen prohibido legalmente rebasar a cualquier vehículo"
      ],
      answerText: "Porque un moped tiene velocidad máxima limitada (30 mph) y aceleración modesta, lo que requiere más tiempo y distancia en el carril contrario",
      explanation: "La potencia limitada de un moped significa que rebasar toma mucho más tiempo y espacio que en una motocicleta de tamaño completo."
    },
    159: {
      question: "¿Tiene permitido conducir por el acotamiento de la carretera para rebasar tráfico detenido o lento?",
      choices: [
        "Sí, si tiene encendidas las luces intermitentes de emergencia",
        "Sí, para todos los mopeds",
        "No, conducir por el acotamiento para rebasar es ilegal (el acotamiento es solo para detenciones de emergencia)"
      ],
      answerText: "No, conducir por el acotamiento para rebasar es ilegal (el acotamiento es solo para detenciones de emergencia)",
      explanation: "Rebasar por el acotamiento es ilegal, además de que suele acumular vidrios rotos, clavos y grava suelta que pueden provocar reventones o caídas."
    },
    160: {
      question: "¿Cómo debe manejar un carril de incorporación (fusión)?",
      choices: [
        "Observar el tráfico adelante con anticipación, ajustar su velocidad al flujo del tráfico e incorporarse suavemente en un espacio seguro",
        "Hacer siempre un alto total en el carril de incorporación aunque no vengan autos",
        "Mantener la señal apagada y meterse a la fuerza"
      ],
      answerText: "Observar el tráfico adelante con anticipación, ajustar su velocidad al flujo del tráfico e incorporarse suavemente en un espacio seguro",
      explanation: "Igualar la velocidad del tráfico en el carril principal y señalizar con anticipación le permite incorporarse de manera segura y predecible."
    },
    161: {
      question: "¿Cuál es la formación más segura para un grupo de vehículos de dos ruedas que circula en una carretera recta?",
      choices: [
        "Formación lado a lado",
        "Formación escalonada (en zigzag)",
        "Fila india muy pegada uno detrás de otro"
      ],
      answerText: "Formación escalonada (en zigzag)",
      explanation: "Una formación escalonada brinda a cada conductor un margen de seguridad a los costados, al frente y atrás, manteniendo una vista despejada del camino."
    },
    162: {
      question: "En una formación escalonada, ¿dónde debe circular el conductor líder y qué separación deben mantener los conductores?",
      choices: [
        "Líder en el extremo derecho con separación de 0.5 segundos",
        "Líder en el centro del carril con separación de 5 segundos",
        "Líder en la posición izquierda (1), el siguiente conductor en la posición derecha (3), manteniendo al menos 2 segundos detrás del conductor directamente adelante y 1 segundo detrás del conductor escalonado"
      ],
      answerText: "Líder en la posición izquierda (1), el siguiente conductor en la posición derecha (3), manteniendo al menos 2 segundos detrás del conductor directamente adelante y 1 segundo detrás del conductor escalonado",
      explanation: "La formación escalonada mantiene una distancia de seguimiento de 2 segundos respecto al conductor en la misma huella y un colchón de 1 segundo respecto al conductor escalonado adelante."
    },
    163: {
      question: "Cuando un grupo de conductores entra en curvas o caminos estrechos, ¿a qué formación deben cambiar?",
      choices: [
        "Formación en fila india (uno detrás de otro)",
        "Formación lado a lado",
        "Rebasándose unos a otros dentro de la curva"
      ],
      answerText: "Formación en fila india (uno detrás de otro)",
      explanation: "Cambiar a fila india en curvas, giros o superficies en mal estado permite que cada conductor elija la trayectoria más segura a través de la curva."
    },
    164: {
      question: "¿Qué equipo exige la ley de California en un moped o motocicleta para llevar un pasajero?",
      choices: [
        "Un toldo para el sol",
        "Un asiento exclusivo para pasajero, reposapiés para pasajero y un casco que cumpla con U.S. DOT para el pasajero",
        "No se requieren reposapiés si el pasajero tiene piernas largas"
      ],
      answerText: "Un asiento exclusivo para pasajero, reposapiés para pasajero y un casco que cumpla con U.S. DOT para el pasajero",
      explanation: "No puede llevar un pasajero a menos que el vehículo esté equipado con asiento y reposapiés para pasajero, y el pasajero debe usar un casco U.S. DOT."
    },
    165: {
      question: "¿Cómo debe sentarse e inclinarse un pasajero al tomar una curva en un vehículo de dos ruedas?",
      choices: [
        "Inclinarse en sentido contrario al conductor para hacer contrapeso",
        "Mover el peso de un lado a otro continuamente durante la curva",
        "Sentarse cerca del conductor, sujetarse firmemente a la cintura/caderas del conductor o a las agarraderas, e inclinarse junto con el conductor en la misma dirección"
      ],
      answerText: "Sentarse cerca del conductor, sujetarse firmemente a la cintura/caderas del conductor o a las agarraderas, e inclinarse junto con el conductor en la misma dirección",
      explanation: "Un pasajero debe moverse en unidad con el conductor, mirar por encima del hombro interior del conductor en las curvas y mantener ambos pies sobre los reposapiés en todo momento."
    },
    166: {
      question: "¿Cómo afecta llevar un pasajero o carga al manejo de un moped?",
      choices: [
        "Aumenta la distancia de frenado, reduce la aceleración y eleva la parte delantera, requiriendo espacio adicional para frenar y ajuste adecuado de llantas/suspensión",
        "Acorta la distancia de frenado",
        "No tiene ningún efecto en el manejo del vehículo"
      ],
      answerText: "Aumenta la distancia de frenado, reduce la aceleración y eleva la parte delantera, requiriendo espacio adicional para frenar y ajuste adecuado de llantas/suspensión",
      explanation: "El peso adicional afecta directamente la distancia de frenado, la aceleración y el centro de gravedad del vehículo."
    },
    167: {
      question: "¿Puede el titular de un permiso de instrucción Clase M2 llevar un pasajero?",
      choices: [
        "Sí, si el pasajero tiene licencia Clase M1 o M2",
        "No, los titulares de permisos de instrucción tienen estrictamente prohibido llevar pasajeros",
        "Sí, únicamente durante las horas del día"
      ],
      answerText: "No, los titulares de permisos de instrucción tienen estrictamente prohibido llevar pasajeros",
      explanation: "Llevar pasajeros es una de las restricciones principales de un permiso de instrucción de motocicleta/M2 en California."
    },
    168: {
      question: "¿Cuál es la manera más segura de transportar carga en un moped?",
      choices: [
        "Colgar bolsas de ambos lados del manubrio",
        "Apilar objetos altos en la parte delantera hasta bloquear el velocímetro",
        "Asegurar firmemente la carga, mantener el peso bajo y cerca del centro de gravedad (sobre o delante del eje trasero) y equilibrar el peso de manera uniforme entre izquierda y derecha"
      ],
      answerText: "Asegurar firmemente la carga, mantener el peso bajo y cerca del centro de gravedad (sobre o delante del eje trasero) y equilibrar el peso de manera uniforme entre izquierda y derecha",
      explanation: "Colgar bolsas del manubrio afecta la dirección y las correas pueden enredarse en las ruedas. Mantenga siempre la carga baja, equilibrada y bien sujeta."
    },
    169: {
      question: "¿Dónde debe ubicarse el conductor con menos experiencia en un grupo?",
      choices: [
        "Directamente detrás del conductor líder (segunda posición) para que no tenga que acelerar para alcanzar al grupo y el líder pueda supervisarlo",
        "Al final de todo el grupo",
        "Como conductor líder al frente"
      ],
      answerText: "Directamente detrás del conductor líder (segunda posición) para que no tenga que acelerar para alcanzar al grupo y el líder pueda supervisarlo",
      explanation: "Colocar al conductor con menos experiencia detrás del líder ayuda a mantener a todo el grupo a un ritmo cómodo y seguro."
    },
    170: {
      question: "¿Cuál es el tamaño máximo recomendado para un solo grupo de conductores de vehículos de dos ruedas?",
      choices: [
        "20 conductores",
        "4 a 5 conductores (los grupos más grandes deben dividirse en subgrupos más pequeños)",
        "50 conductores"
      ],
      answerText: "4 a 5 conductores (los grupos más grandes deben dividirse en subgrupos más pequeños)",
      explanation: "Mantener grupos de 4 a 5 conductores evita que la formación se extienda demasiado y se separe en semáforos o intersecciones."
    },
    171: {
      question: "¿Qué precaución de velocidad deben tomar los conductores de vehículos de dos ruedas al circular de noche?",
      choices: [
        "Reducir la velocidad para no conducir más rápido de lo que alcanza a iluminar su faro delantero",
        "Conducir más rápido para llegar antes a casa",
        "Usar exactamente la misma velocidad que durante el día"
      ],
      answerText: "Reducir la velocidad para no conducir más rápido de lo que alcanza a iluminar su faro delantero",
      explanation: "Si conduce más rápido que la distancia iluminada por su faro, no podrá detenerse a tiempo ante peligros en la oscuridad."
    },
    172: {
      question: "Al conducir de noche, ¿a menos de cuántos pies de un vehículo que viene en sentido contrario debe cambiar de luces altas a luces bajas?",
      choices: [
        "100 pies",
        "500 pies (y a menos de 300 pies cuando sigue a otro vehículo)",
        "1,000 pies"
      ],
      answerText: "500 pies (y a menos de 300 pies cuando sigue a otro vehículo)",
      explanation: "La ley de California exige bajar las luces altas a menos de 500 pies de un vehículo que se aproxima y a menos de 300 pies al seguir detrás de otro vehículo."
    },
    173: {
      question: "¿Qué ajuste de luces delanteras debe usar al conducir en niebla densa?",
      choices: [
        "Luces altas a máxima potencia",
        "Apagar todas las luces delanteras",
        "Luces bajas, mientras reduce significativamente la velocidad"
      ],
      answerText: "Luces bajas, mientras reduce significativamente la velocidad",
      explanation: "Las luces altas se reflejan en las gotas de niebla hacia sus ojos, empeorando la visibilidad. Utilice siempre luces bajas en niebla."
    },
    174: {
      question: "Además de la noche, ¿cuándo exige la ley de California encender los faros delanteros?",
      choices: [
        "Siempre que las condiciones climáticas requieran el uso continuo de los limpiaparabrisas, o cuando la visibilidad sea menor de 1,000 pies",
        "Únicamente los lunes y viernes",
        "Únicamente dentro de túneles bien iluminados"
      ],
      answerText: "Siempre que las condiciones climáticas requieran el uso continuo de los limpiaparabrisas, o cuando la visibilidad sea menor de 1,000 pies",
      explanation: "La ley de California exige usar los faros desde 30 minutos después del atardecer hasta 30 minutos antes del amanecer, y siempre que haya lluvia, niebla o poca visibilidad (< 1,000 pies), aunque los conductores de dos ruedas deben llevarlos encendidos todo el tiempo."
    },
    175: {
      question: "¿Cómo puede detectar mejor baches o peligros en el camino de noche mientras sigue a un automóvil?",
      choices: [
        "Mirar fijamente las luces traseras rojas del automóvil",
        "Aprovechar los faros del automóvil de adelante para ver el camino iluminado y observar si sus luces traseras rebotan al pasar por un tope o bache",
        "Apagar su propia luz delantera"
      ],
      answerText: "Aprovechar los faros del automóvil de adelante para ver el camino iluminado y observar si sus luces traseras rebotan al pasar por un tope o bache",
      explanation: "Los faros de un automóvil son mucho más potentes que los de un moped. Observar el camino iluminado adelante y el movimiento de las luces traseras del auto advierte con anticipación sobre pavimento irregular."
    },
    176: {
      question: "¿Cómo debe manejar vientos cruzados fuertes mientras conduce?",
      choices: [
        "Conducir con una sola mano y dejar que el manubrio se desvíe con el viento",
        "Acelerar a velocidad máxima",
        "Reducir la velocidad, mantener un agarre firme pero relajado en el manubrio e inclinarse ligeramente hacia el viento para mantenerse en su carril"
      ],
      answerText: "Reducir la velocidad, mantener un agarre firme pero relajado en el manubrio e inclinarse ligeramente hacia el viento para mantenerse en su carril",
      explanation: "Los vientos cruzados pueden golpear de repente al rebasar camiones grandes o cruzar puentes. Inclinarse ligeramente hacia el viento ayuda a mantener el vehículo en línea recta."
    },
    177: {
      question: "¿Qué riesgo representa conducir en clima frío para los conductores de vehículos de dos ruedas?",
      choices: [
        "La sensación térmica por el viento reduce rápidamente la temperatura corporal (hipotermia) y entumece manos y pies, afectando el control de frenos y acelerador; use ropa en capas cortaviento",
        "Aumenta la tracción de las llantas por encima de lo normal",
        "Hace que el vehículo circule más rápido"
      ],
      answerText: "La sensación térmica por el viento reduce rápidamente la temperatura corporal (hipotermia) y entumece manos y pies, afectando el control de frenos y acelerador; use ropa en capas cortaviento",
      explanation: "Incluso a 30 mph, el viento hace que el aire se sienta mucho más frío que la temperatura ambiente. Es esencial usar capas cortaviento adecuadas y guantes abrigadores."
    },
    178: {
      question: "¿Qué debe hacer al conducir al atardecer con fuerte resplandor solar?",
      choices: [
        "Cerrar brevemente los ojos mientras conduce",
        "Reducir la velocidad, usar gafas de sol o una careta polarizada (solo mientras haya luz solar) y estar atento a conductores que podrían no verlo por el resplandor",
        "Acelerar para pasar rápido"
      ],
      answerText: "Reducir la velocidad, usar gafas de sol o una careta polarizada (solo mientras haya luz solar) y estar atento a conductores que podrían no verlo por el resplandor",
      explanation: "Cuando el sol bajo está detrás de usted, los conductores que vienen de frente quedan deslumbrados y pueden no verlo en absoluto. Manténgase muy alerta y reduzca la velocidad."
    },
    179: {
      question: "Después de pasar por un charco poco profundo de agua estancada durante o después de una lluvia intensa, ¿qué debe hacer de inmediato?",
      choices: [
        "Acelerar a fondo",
        "Apagar el motor",
        "Aplicar ligeramente los frenos para secar las pastillas y discos de freno a fin de restaurar la potencia total de frenado"
      ],
      answerText: "Aplicar ligeramente los frenos para secar las pastillas y discos de freno a fin de restaurar la potencia total de frenado",
      explanation: "Las pastillas de freno mojadas pierden temporalmente eficacia. Presionar suavemente los frenos genera calor que seca la humedad de las superficies de frenado."
    },
    180: {
      question: "¿Dónde debe colocarse cinta reflectante o un chaleco reflectante para maximizar la visibilidad nocturna?",
      choices: [
        "En su casco, en las mangas/espalda de su chaqueta y en los costados y parte trasera de su vehículo",
        "Debajo del chasis del vehículo fuera de la vista",
        "Únicamente en las suelas de los zapatos"
      ],
      answerText: "En su casco, en las mangas/espalda de su chaqueta y en los costados y parte trasera de su vehículo",
      explanation: "Colocar material reflectante en su equipo y vehículo refleja los faros de otros automovilistas desde todos los ángulos, haciéndolo visible desde mucho más lejos."
    },
    181: {
      question: "Si su llanta delantera o trasera se poncha o revienta repentinamente mientras conduce, ¿qué debe hacer primero?",
      choices: [
        "Aplicar el freno con toda la fuerza posible en la rueda ponchada",
        "Sujetar firmemente el manubrio, mantener el vehículo recto, soltar el acelerador, dejar que desacelere por inercia y frenar suavemente con la rueda en buen estado para orillarse",
        "Girar bruscamente el manubrio a izquierda y derecha"
      ],
      answerText: "Sujetar firmemente el manubrio, mantener el vehículo recto, soltar el acelerador, dejar que desacelere por inercia y frenar suavemente con la rueda en buen estado para orillarse",
      explanation: "Frenar bruscamente la rueda ponchada puede sacar la llanta del rin y provocar una caída. Mantenga un agarre firme, siga recto y reduzca la velocidad gradualmente usando el freno de la rueda intacta."
    },
    182: {
      question: "Si el acelerador se queda atascado abierto y el vehículo continúa acelerando, ¿qué debe hacer?",
      choices: [
        "Saltar del vehículo de inmediato",
        "Mantener presionada la bocina y seguir conduciendo",
        "Usar el interruptor de apagado del motor (o apagar el encendido) mientras aplica los frenos para salir de la vía de forma segura"
      ],
      answerText: "Usar el interruptor de apagado del motor (o apagar el encendido) mientras aplica los frenos para salir de la vía de forma segura",
      explanation: "Accionar el interruptor de corte del motor (y presionar el embrague si cuenta con uno) corta de inmediato la potencia motriz para que pueda frenar y orillarse con seguridad."
    },
    183: {
      question: "¿Cómo debe responder si el manubrio comienza repentinamente a tambalearse con fuerza (wobble) mientras conduce?",
      choices: [
        "Sujetar el manubrio firmemente sin luchar contra el bamboleo, soltar suavemente el acelerador (sin frenar bruscamente) y desplazar su peso ligeramente hacia adelante",
        "Acelerar más rápido para intentar salir del bamboleo",
        "Soltar ambas manos del manubrio"
      ],
      answerText: "Sujetar el manubrio firmemente sin luchar contra el bamboleo, soltar suavemente el acelerador (sin frenar bruscamente) y desplazar su peso ligeramente hacia adelante",
      explanation: "Acelerar o frenar bruscamente durante un bamboleo lo empeorará. Suelte gradualmente el acelerador y oríllese con seguridad para revisar el vehículo."
    },
    184: {
      question: "¿Cuál es la técnica más segura si un perro sale corriendo y persigue su vehículo mientras conduce?",
      choices: [
        "Patear al perro mientras inclina el vehículo",
        "Reducir ligeramente la velocidad al acercarse y luego acelerar para pasar, rompiendo el cálculo de intercepción del perro",
        "Desviarse de inmediato hacia el tráfico en sentido contrario sin mirar"
      ],
      answerText: "Reducir ligeramente la velocidad al acercarse y luego acelerar para pasar, rompiendo el cálculo de intercepción del perro",
      explanation: "Los perros calculan su velocidad para interceptar su trayectoria. Reducir la velocidad y luego acelerar altera su cálculo para que pueda pasar sin perder el equilibrio."
    },
    185: {
      question: "Cuando debe esquivar repentinamente un obstáculo y no puede detenerse a tiempo, ¿cuál es el procedimiento correcto?",
      choices: [
        "Frenar con toda la fuerza posible mientras esquiva exactamente al mismo tiempo",
        "Cerrar los ojos y esperar lo mejor",
        "Separar el frenado del esquive: frene primero y suelte antes de esquivar, o esquive primero y luego frene"
      ],
      answerText: "Separar el frenado del esquive: frene primero y suelte antes de esquivar, o esquive primero y luego frene",
      explanation: "Frenar con fuerza mientras esquiva sobrecarga la tracción de las llantas y causa un derrape o caída inmediata. Realice siempre el frenado y el esquive por separado."
    },
    186: {
      question: "¿Qué debe hacer si la cadena de transmisión se rompe o se sale mientras conduce?",
      choices: [
        "Soltar el acelerador y frenar suavemente para salir del camino con seguridad (manteniéndose alerta en caso de que la cadena trabe la rueda trasera)",
        "Girar el acelerador al máximo",
        "Agacharse para agarrar la cadena en movimiento"
      ],
      answerText: "Soltar el acelerador y frenar suavemente para salir del camino con seguridad (manteniéndose alerta en caso de que la cadena trabe la rueda trasera)",
      explanation: "Una cadena rota o salida corta la potencia y puede trabar la rueda trasera. Mantenga la calma, suelte el acelerador y frene suavemente hacia el costado del camino."
    },
    187: {
      question: "¿Qué debe hacer si su luz delantera se apaga repentinamente mientras conduce de noche?",
      choices: [
        "Seguir conduciendo hasta casa sin luz delantera",
        "Encender sus luces direccionales/de emergencia (si cuenta con ellas), guiarse con el alumbrado público o las luces de vehículos cercanos, reducir la velocidad y salirse de la vía con seguridad de inmediato",
        "Acelerar para llegar más rápido a su destino"
      ],
      answerText: "Encender sus luces direccionales/de emergencia (si cuenta con ellas), guiarse con el alumbrado público o las luces de vehículos cercanos, reducir la velocidad y salirse de la vía con seguridad de inmediato",
      explanation: "Conducir sin luz delantera de noche es ilegal y sumamente peligroso. Salga de la calzada hacia un lugar seguro de inmediato."
    },
    188: {
      question: "Al pasar por el lugar de un choque de tráfico en el que usted no está involucrado, ¿qué debe hacer?",
      choices: [
        "Reducir la velocidad para mirar fijamente y tomar fotos (curiosear)",
        "Conducir dentro del perímetro policial",
        "Mantener su atención en su propia conducción, seguir las indicaciones de los oficiales y pasar suavemente sin reducir la velocidad para obstruir el tráfico"
      ],
      answerText: "Mantener su atención en su propia conducción, seguir las indicaciones de los oficiales y pasar suavemente sin reducir la velocidad para obstruir el tráfico",
      explanation: "Curiosear provoca choques secundarios y retrasa la llegada de los equipos de emergencia a la escena."
    },
    189: {
      question: "Si encuentra a un conductor de vehículo de dos ruedas inconsciente tendido en la calle tras un choque, ¿qué NO debe hacer NUNCA a menos que exista un peligro mortal inmediato (como fuego)?",
      choices: [
        "Nunca quitarle el casco al conductor herido usted mismo, ya que podría agravar una lesión de cuello o médula espinal",
        "Nunca llamar al 911",
        "Nunca advertir al tráfico que se aproxima"
      ],
      answerText: "Nunca quitarle el casco al conductor herido usted mismo, ya que podría agravar una lesión de cuello o médula espinal",
      explanation: "Deje el retiro del casco en manos de personal médico de emergencia capacitado (paramédicos) para evitar parálisis por lesiones en la columna cervical."
    },
    190: {
      question: "¿Qué debe hacer al conducir de noche en una zona donde pueden cruzar animales silvestres por la carretera?",
      choices: [
        "Acelerar y mantener las luces altas encendidas incluso frente a tráfico en sentido contrario",
        "Reducir la velocidad, revisar los costados del camino en busca del reflejo de los ojos de animales y recordar que rara vez viajan solos",
        "Desviarse siempre hacia el acotamiento por cualquier animal pequeño"
      ],
      answerText: "Reducir la velocidad, revisar los costados del camino en busca del reflejo de los ojos de animales y recordar que rara vez viajan solos",
      explanation: "La fauna silvestre como los venados suele desplazarse en grupo; si ve cruzar a uno, reduzca la velocidad y esté atento a otros que puedan seguirlo."
    },
    191: {
      question: "Después de un choque de tráfico en California con lesiones, muerte o daños materiales superiores a $1,000, ¿dentro de cuántos días debe presentar un Informe de Accidente de Tráfico (SR-1) ante el DMV?",
      choices: [
        "Dentro de 10 días",
        "Dentro de 30 días",
        "Dentro de 60 días"
      ],
      answerText: "Dentro de 10 días",
      explanation: "La ley de California exige presentar el formulario SR-1 ante el DMV dentro de los 10 días, sin importar quién tuvo la culpa y aunque la policía haya levantado un informe en el lugar."
    },
    192: {
      question: "¿Qué sucede si no presenta el informe SR-1 ante el DMV después de un choque reportable con lesiones o muerte?",
      choices: [
        "No hay ninguna sanción",
        "El DMV suspenderá su licencia de manejar",
        "Recibe un descuento al renovar su licencia"
      ],
      answerText: "El DMV suspenderá su licencia de manejar",
      explanation: "No presentar el formulario SR-1 —o no tener seguro en el momento de un choque reportable— resulta en la suspensión de su licencia de manejar por parte del DMV."
    },
    193: {
      question: "¿Qué documentos debe presentar a un agente del orden si lo detiene mientras conduce un moped?",
      choices: [
        "Solo una identificación de estudiante",
        "Solo una copia de un recibo de servicios públicos",
        "Una licencia de manejar válida (Clase M1/M2), registro del vehículo y comprobante de seguro (responsabilidad financiera)"
      ],
      answerText: "Una licencia de manejar válida (Clase M1/M2), registro del vehículo y comprobante de seguro (responsabilidad financiera)",
      explanation: "Los conductores de moped deben portar una licencia válida Clase M1 o M2, el registro del moped y comprobante de responsabilidad financiera (seguro) siempre que circulen en vías públicas."
    },
    194: {
      question: "Si se muda a una nueva dirección en California, ¿dentro de cuántos días debe notificar al DMV?",
      choices: [
        "Dentro de 10 días",
        "Dentro de 90 días",
        "Dentro de 1 año"
      ],
      answerText: "Dentro de 10 días",
      explanation: "La ley de California exige notificar al DMV un cambio de dirección dentro de los 10 días posteriores a la mudanza."
    },
    195: {
      question: "Bajo el Sistema de Tratamiento de Operadores Negligentes (NOTS) del DMV, ¿acumular cuántos puntos en un periodo de 12 meses puede provocar la suspensión de la licencia?",
      choices: [
        "2 puntos",
        "4 puntos (o 6 puntos en 24 meses, u 8 puntos en 36 meses)",
        "10 puntos"
      ],
      answerText: "4 puntos (o 6 puntos en 24 meses, u 8 puntos en 36 meses)",
      explanation: "Acumular 4 puntos en 12 meses, 6 puntos en 24 meses u 8 puntos en 36 meses lo clasifica como operador negligente y conlleva la suspensión de la licencia."
    },
    196: {
      question: "¿Cuál de las siguientes infracciones agrega inmediatamente 2 puntos a su historial de manejo del DMV de California?",
      choices: [
        "Exceso de velocidad menor",
        "Olvidar usar la señal direccional",
        "Conducir bajo la influencia (DUI) o darse a la fuga tras un choque (hit-and-run)"
      ],
      answerText: "Conducir bajo la influencia (DUI) o darse a la fuga tras un choque (hit-and-run)",
      explanation: "Las infracciones graves como DUI, conducción temeraria y darse a la fuga acumulan 2 puntos en su historial de manejo del DMV."
    },
    197: {
      question: "Cuando vende o transfiere la propiedad de un moped registrado, ¿dentro de cuántos días debe presentar un Aviso de Traspaso y Relevo de Responsabilidad (NRL) ante el DMV?",
      choices: [
        "Dentro de 5 días",
        "Dentro de 30 días",
        "Dentro de 6 meses"
      ],
      answerText: "Dentro de 5 días",
      explanation: "Los vendedores deben notificar al DMV dentro de 5 días mediante el formulario NRL para liberarse de responsabilidad por futuras multas o choques."
    },
    198: {
      question: "¿Es ilegal usar un teléfono celular con la mano mientras conduce un moped, una e-bike o un scooter motorizado?",
      choices: [
        "No, si conduce a menos de 20 mph",
        "Sí, sostener y operar un teléfono celular mientras conduce es ilegal (y los menores de 18 años no pueden usar un teléfono ni siquiera en modo manos libres)",
        "No, si solo envía un mensaje de texto corto"
      ],
      answerText: "Sí, sostener y operar un teléfono celular mientras conduce es ilegal (y los menores de 18 años no pueden usar un teléfono ni siquiera en modo manos libres)",
      explanation: "La ley de California prohíbe usar un teléfono celular en la mano al operar un vehículo, y los conductores menores de 18 años no pueden usar un teléfono ni siquiera con manos libres, salvo para emergencias al 911."
    },
    199: {
      question: "Si su licencia de manejar Clase M2 está suspendida, ¿puede seguir conduciendo un moped en calles públicas?",
      choices: [
        "Sí, únicamente para ir al trabajo o a la escuela",
        "Sí, si se mantiene por debajo de 15 mph",
        "No, operar un vehículo motorizado con una licencia suspendida o revocada es un delito penal que conlleva multas, cárcel e incautación del vehículo"
      ],
      answerText: "No, operar un vehículo motorizado con una licencia suspendida o revocada es un delito penal que conlleva multas, cárcel e incautación del vehículo",
      explanation: "Operar cualquier vehículo motorizado que requiera licencia de manejar mientras su licencia está suspendida o revocada es estrictamente ilegal."
    },
    200: {
      question: "¿Cuál es el principio general más importante para operar de forma segura un vehículo Clase M2 (moped o e-bike) en vías públicas?",
      choices: [
        "Usar siempre casco, hacerse visible, obedecer los límites de velocidad y leyes de tránsito, y anticipar los peligros a tiempo (conducción defensiva)",
        "Conducir tan rápido como pueda el vehículo para mantenerse delante de los automóviles",
        "Confiar en que los automovilistas siempre estén atentos y le cedan el paso"
      ],
      answerText: "Usar siempre casco, hacerse visible, obedecer los límites de velocidad y leyes de tránsito, y anticipar los peligros a tiempo (conducción defensiva)",
      explanation: "La conducción defensiva, el equipo de protección adecuado, la visibilidad y el cumplimiento estricto de las leyes de tránsito son la clave para reducir el riesgo de choques."
    }
  };
  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('m2', 'es', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['m2'] = window.QUESTION_I18N['m2'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['m2'][id] = window.QUESTION_I18N['m2'][id] || {};
      window.QUESTION_I18N['m2'][id]['es'] = data[id];
    });
  }
})();
