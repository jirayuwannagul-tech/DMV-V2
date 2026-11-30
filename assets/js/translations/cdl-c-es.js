(function () {
  var data = {
    1: {
      question: "¿Cuál de las siguientes opciones define un vehículo motorizado comercial que requiere una licencia de conducir comercial (CDL) Clase C en California?",
      choices: [
        "Un vehículo con un GVWR de menos de 26,001 libras diseñado para transportar a 16 o más pasajeros (incluido el conductor) o que transporta materiales peligrosos que requieren letreros (placards)",
        "Cualquier vehículo con un GVWR de 26,001 libras o más",
        "Solo un remolque con un peso remolcado que exceda las 10,000 libras"
      ],
      answerText: "Un vehículo con un GVWR de menos de 26,001 libras diseñado para transportar a 16 o más pasajeros (incluido el conductor) o que transporta materiales peligrosos que requieren letreros (placards)",
      explanation: "La licencia comercial Clase C se aplica a un vehículo individual o combinación con un GVWR inferior a 26,001 libras diseñado para transportar a 16 o más pasajeros (incluido el conductor) o que transporta materiales peligrosos (HazMat) que requieren letreros (placards)."
    },
    2: {
      question: "¿Cuál es la cantidad mínima de pasajeros que exige que el conductor de una camioneta o autobús pequeño tenga una licencia comercial Clase C con endoso de Pasajeros (P)?",
      choices: [
        "12 o más personas, incluido el conductor",
        "16 o más personas, incluido el conductor",
        "20 o más personas, excluido el conductor"
      ],
      answerText: "16 o más personas, incluido el conductor",
      explanation: "Según la ley de CDL de California, cualquier vehículo diseñado para transportar a 16 o más pasajeros (incluido el conductor) requiere una CDL con un endoso de Pasajeros (P)."
    },
    3: {
      question: "Si un conductor desea transportar materiales peligrosos que requieren letreros (placards) en un camión pequeño (GVWR inferior a 26,001 libras), ¿qué licencia y endoso se requieren?",
      choices: [
        "Una licencia de conducir Clase C regular con un certificado del empleador",
        "Una licencia comercial Clase A con un endoso T",
        "Una licencia comercial Clase C con un endoso H (o un endoso X si opera un vehículo cisterna)"
      ],
      answerText: "Una licencia comercial Clase C con un endoso H (o un endoso X si opera un vehículo cisterna)",
      explanation: "Transportar materiales peligrosos con letreros en un vehículo con un GVWR inferior a 26,001 libras requiere una licencia comercial Clase C con endoso de Materiales Peligrosos (H), o un endoso de Cisterna/Materiales Peligrosos (X) para vehículos cisterna."
    },
    4: {
      question: "¿Qué agencia realiza la verificación de antecedentes penales y la Evaluación de Amenazas a la Seguridad (STA) para los solicitantes de un endoso de Materiales Peligrosos (H/X)?",
      choices: [
        "La Administración de Seguridad en el Transporte (TSA)",
        "El Departamento de Vehículos Motorizados de California (DMV) únicamente",
        "La Patrulla de Caminos de California (CHP)"
      ],
      answerText: "La Administración de Seguridad en el Transporte (TSA)",
      explanation: "Todo solicitante de un endoso de Materiales Peligrosos nuevo o renovado debe completar la toma de huellas dactilares, la verificación de antecedentes y una Evaluación de Amenazas a la Seguridad a través de la TSA."
    },
    5: {
      question: "¿Con qué frecuencia debe un titular del endoso de Materiales Peligrosos repetir la verificación de antecedentes y la toma de huellas dactilares con la TSA?",
      choices: [
        "Cada 2 años",
        "Cada 5 años",
        "Cada 10 años"
      ],
      answerText: "Cada 5 años",
      explanation: "La Evaluación de Amenazas a la Seguridad de la TSA para un endoso de Materiales Peligrosos tiene una validez de 5 años y debe renovarse al renovar el endoso."
    },
    6: {
      question: "¿Cuál de los siguientes es un requisito básico de elegibilidad para un solicitante del endoso de Materiales Peligrosos según las regulaciones de la TSA?",
      choices: [
        "Tener al menos 25 años de edad",
        "Tener al menos 3 años de experiencia conduciendo camiones",
        "Ser ciudadano estadounidense, Residente Permanente Legal (LPR) o tener otro estatus migratorio que califique según la ley federal"
      ],
      answerText: "Ser ciudadano estadounidense, Residente Permanente Legal (LPR) o tener otro estatus migratorio que califique según la ley federal",
      explanation: "La TSA exige que los titulares del endoso de Materiales Peligrosos (HME) sean ciudadanos estadounidenses, Residentes Permanentes Legales o tengan otro estatus migratorio elegible especificado por las regulaciones federales."
    },
    7: {
      question: "¿Cuál es el límite mínimo de concentración de alcohol en la sangre (BAC) para una condena por DUI al operar un vehículo motorizado comercial (CMV)?",
      choices: [
        "0.04% o más",
        "0.08% o más",
        "0.02% o más"
      ],
      answerText: "0.04% o más",
      explanation: "Los conductores de vehículos motorizados comerciales están sujetos a un límite de BAC de 0.04%, el doble de estricto que el límite de 0.08% para los conductores de vehículos de pasajeros."
    },
    8: {
      question: "¿Qué orden inmediata recibirá un conductor de CMV si se le detecta un BAC de entre 0.01% y 0.03% mientras está de servicio?",
      choices: [
        "Descalificación inmediata de por vida de la CDL",
        "Ser puesto Fuera de Servicio (Out-of-Service) durante 24 horas",
        "Solo una advertencia por escrito y permiso para seguir conduciendo"
      ],
      answerText: "Ser puesto Fuera de Servicio (Out-of-Service) durante 24 horas",
      explanation: "Cualquier conductor de CMV con una concentración detectable de alcohol inferior al 0.04% es puesto inmediatamente Fuera de Servicio durante 24 horas."
    },
    9: {
      question: "¿Por cuánto tiempo será descalificada la CDL de un conductor por una primera infracción de DUI (BAC de 0.04% o más) cometida mientras transporta materiales peligrosos que requieren letreros?",
      choices: [
        "Al menos 1 año",
        "6 meses",
        "Al menos 3 años"
      ],
      answerText: "Al menos 3 años",
      explanation: "Una primera infracción grave resulta en una descalificación de la CDL por 1 año, pero si ocurre mientras se transportan materiales peligrosos con letreros, la descalificación aumenta a al menos 3 años."
    },
    10: {
      question: "¿Durante cuántas horas como mínimo antes de entrar en servicio debe abstenerse de consumir alcohol un conductor de CMV?",
      choices: [
        "4 horas",
        "2 horas",
        "8 horas"
      ],
      answerText: "4 horas",
      explanation: "Las Regulaciones Federales de Seguridad de Autotransportes (FMCSR) y el Manual del Conductor Comercial de California (DL 650) prohíben a los conductores de CMV consumir alcohol dentro de las 4 horas previas a entrar en servicio."
    },
    11: {
      question: "Durante la inspección previa al viaje de un vehículo de pasajeros, ¿qué es lo más importante con respecto a las salidas de emergencia?",
      choices: [
        "Deben estar cerradas con llave desde adentro para evitar que los pasajeros las abran",
        "Deben abrirse y cerrarse suavemente, estar despejadas y tener timbres de advertencia y luces de salida en funcionamiento",
        "Todos los vidrios deben estar pintados de rojo"
      ],
      answerText: "Deben abrirse y cerrarse suavemente, estar despejadas y tener timbres de advertencia y luces de salida en funcionamiento",
      explanation: "Todas las salidas de emergencia deben permanecer sin llave, abrirse suavemente desde adentro y desde afuera, estar libres de obstrucciones y contar con alarmas y luces de advertencia que funcionen correctamente."
    },
    12: {
      question: "Durante la inspección interior previa al viaje de un autobús de pasajeros, ¿qué debe revisar el conductor respecto a los asientos y pasamanos?",
      choices: [
        "Todos los asientos deben reclinarse un ángulo completo de 180 grados",
        "Cada asiento debe tener una funda blanca",
        "Los asientos deben estar firmemente sujetos al piso, los pasamanos no deben estar flojos y no debe haber bordes afilados"
      ],
      answerText: "Los asientos deben estar firmemente sujetos al piso, los pasamanos no deben estar flojos y no debe haber bordes afilados",
      explanation: "Los conductores deben inspeccionar los asientos, respaldos, pasamanos, postes y sujeciones para sillas de ruedas para asegurarse de que estén firmemente fijados y sean seguros para los pasajeros."
    },
    13: {
      question: "¿Qué debe hacer un conductor si durante la inspección previa al viaje una puerta de salida de emergencia no abre o su timbre de advertencia no suena?",
      choices: [
        "No operar el vehículo en servicio de pasajeros hasta que sea reparado y funcione correctamente",
        "Terminar de transportar a los pasajeros primero y repararlo después",
        "Colocar un letrero de 'Fuera de servicio' en la puerta y conducir normalmente"
      ],
      answerText: "No operar el vehículo en servicio de pasajeros hasta que sea reparado y funcione correctamente",
      explanation: "Un vehículo de pasajeros con una salida de emergencia defectuosa es inseguro e ilegal para operar. No transporte pasajeros hasta que se repare el defecto."
    },
    14: {
      question: "Durante la inspección previa al viaje de un vehículo con letreros de materiales peligrosos, ¿cuál es la clasificación mínima requerida para el extintor de incendios?",
      choices: [
        "2 A:C",
        "10 B:C o superior, con el manómetro indicando carga completa",
        "5 A solamente"
      ],
      answerText: "10 B:C o superior, con el manómetro indicando carga completa",
      explanation: "Un vehículo que transporta materiales peligrosos con letreros debe llevar un extintor de incendios aprobado, completamente cargado y firmemente montado con una clasificación mínima de 10 B:C."
    },
    15: {
      question: "¿Qué dispositivos de advertencia de emergencia son obligatorios en un CMV en caso de avería?",
      choices: [
        "Una señal estroboscópica azul intermitente",
        "Un cono de tráfico pequeño",
        "Tres triángulos reflectantes (o bengalas rojas/antorchas de líquido inflamable en vehículos que no transportan materiales peligrosos inflamables)"
      ],
      answerText: "Tres triángulos reflectantes (o bengalas rojas/antorchas de líquido inflamable en vehículos que no transportan materiales peligrosos inflamables)",
      explanation: "Los CMV deben llevar tres triángulos reflectantes bidireccionales, o bengalas rojas/antorchas de líquido inflamable (las bengalas con llama están prohibidas en vehículos que transportan explosivos, gases inflamables o líquidos inflamables)."
    },
    16: {
      question: "¿Por qué están prohibidos los dispositivos de advertencia con llama (bengalas/antorchas) cuando se avería un vehículo que transporta materiales peligrosos Clase 1 o Clase 3?",
      choices: [
        "Porque las llamas abiertas pueden encender vapores inflamables o explosivos y provocar un incendio o explosión grave",
        "Porque la ley solo los permite durante el horario diurno",
        "Porque no producen suficiente luz"
      ],
      answerText: "Porque las llamas abiertas pueden encender vapores inflamables o explosivos y provocar un incendio o explosión grave",
      explanation: "Nunca use bengalas ni antorchas que produzcan llama cerca de vehículos que transporten explosivos, gases inflamables o líquidos inflamables; utilice triángulos reflectantes en su lugar."
    },
    17: {
      question: "Al inspeccionar los espejos de un autobús de pasajeros antes de un viaje, ¿qué espejo adicional debe revisar el conductor en comparación con un camión estándar?",
      choices: [
        "El espejo de cortesía en el parasol",
        "El espejo interior para observar a los pasajeros, controlar su actividad y ver la puerta de salida trasera",
        "Solo el espejo de la rueda delantera izquierda"
      ],
      answerText: "El espejo interior para observar a los pasajeros, controlar su actividad y ver la puerta de salida trasera",
      explanation: "Los conductores de autobús deben ajustar correctamente tanto los espejos exteriores como el espejo interior para ver claramente a los pasajeros y la puerta de salida trasera."
    },
    18: {
      question: "¿Qué requiere especial atención al inspeccionar el sistema de escape de un autobús de pasajeros?",
      choices: [
        "El tubo de escape debe salir por la parte delantera del autobús",
        "Se debe retirar el silenciador para aumentar la potencia del motor",
        "No debe haber fugas que permitan que el monóxido de carbono entre al compartimento de pasajeros"
      ],
      answerText: "No debe haber fugas que permitan que el monóxido de carbono entre al compartimento de pasajeros",
      explanation: "Un sistema de escape flojo o con fugas puede permitir que gases mortales de monóxido de carbono se filtren en el compartimento de pasajeros, poniendo en peligro a los pasajeros y al conductor."
    },
    19: {
      question: "¿Cuál es la profundidad mínima requerida de la banda de rodamiento de los neumáticos en el eje delantero de dirección de un autobús o CMV?",
      choices: [
        "4/32 de pulgada",
        "2/32 de pulgada",
        "6/32 de pulgada"
      ],
      answerText: "4/32 de pulgada",
      explanation: "Los neumáticos del eje de dirección de un CMV deben tener al menos 4/32 de pulgada de profundidad en cada ranura principal; todos los demás neumáticos deben tener al menos 2/32 de pulgada."
    },
    20: {
      question: "¿Qué afirmación es verdadera al inspeccionar las escotillas de emergencia del techo de un autobús de pasajeros?",
      choices: [
        "Pueden cerrarse con seguro permanentemente si el aire acondicionado funciona bien",
        "Algunos modelos pueden quedar parcialmente trabados abiertos para ventilación, pero deben poder abrirse de inmediato como salida de emergencia",
        "Las tapas de las escotillas deben retirarse por completo antes de cada viaje"
      ],
      answerText: "Algunos modelos pueden quedar parcialmente trabados abiertos para ventilación, pero deben poder abrirse de inmediato como salida de emergencia",
      explanation: "Las escotillas del techo pueden entreabrirse ligeramente para ventilación, pero nunca deben cerrarse con llave y siempre deben poder abrirse como salida de emergencia."
    },
    21: {
      question: "¿Cuál es el propósito de la línea de pasajeros de pie (standee line) en un autobús de pasajeros?",
      choices: [
        "Separar los asientos más económicos de los más costosos",
        "Marcar dónde deben colocarse las maletas grandes",
        "Marcar el límite delantero detrás del cual deben permanecer los pasajeros de pie para no obstruir la visibilidad del conductor"
      ],
      answerText: "Marcar el límite delantero detrás del cual deben permanecer los pasajeros de pie para no obstruir la visibilidad del conductor",
      explanation: "La línea de pasajeros de pie es una línea blanca o amarilla de 2 pulgadas de ancho detrás del asiento del conductor que indica el límite que los pasajeros no pueden cruzar estando de pie, manteniendo despejada la vista del parabrisas y los espejos."
    },
    22: {
      question: "¿Qué ancho debe tener la línea de pasajeros de pie en el piso de un autobús que permite pasajeros de pie?",
      choices: [
        "2 pulgadas",
        "1 pulgada",
        "4 pulgadas"
      ],
      answerText: "2 pulgadas",
      explanation: "Las regulaciones exigen una línea de pasajeros de pie de 2 pulgadas de ancho (o un aviso equivalente) detrás del asiento del conductor en los autobuses diseñados para llevar pasajeros de pie."
    },
    23: {
      question: "¿Bajo qué circunstancia se permite a los pasajeros estar de pie delante de la línea de pasajeros de pie?",
      choices: [
        "Cuando el autobús circula a velocidad de autopista",
        "Solo brevemente al abordar o bajar del autobús",
        "Cuando desean mantener una conversación larga con el conductor"
      ],
      answerText: "Solo brevemente al abordar o bajar del autobús",
      explanation: "Nunca se permite que los pasajeros permanezcan de pie delante de la línea de pasajeros de pie mientras el autobús está en movimiento, excepto momentáneamente al subir o bajar."
    },
    24: {
      question: "¿Cuál es la regla respecto al pasillo y las escaleras de un autobús de pasajeros?",
      choices: [
        "Se pueden colocar maletas grandes en el pasillo si no hay otro espacio de almacenamiento",
        "Solo se pueden colocar objetos en el lado izquierdo del pasillo",
        "El pasillo y las escaleras deben permanecer siempre despejados de equipaje y obstrucciones"
      ],
      answerText: "El pasillo y las escaleras deben permanecer siempre despejados de equipaje y obstrucciones",
      explanation: "Los pasillos y las escaleras deben mantenerse siempre libres para que los pasajeros puedan subir, bajar y evacuar rápidamente en caso de emergencia."
    },
    25: {
      question: "¿Cómo deben guardarse el equipaje y la carga dentro del compartimento de pasajeros?",
      choices: [
        "Guardados en los portaequipajes superiores o asegurados para que no puedan caerse, bloquear el pasillo ni obstruir las salidas de emergencia",
        "Apilados sueltos en asientos vacíos sin sujeción",
        "Colocados frente a la puerta de salida de emergencia para evitar que las maletas rueden"
      ],
      answerText: "Guardados en los portaequipajes superiores o asegurados para que no puedan caerse, bloquear el pasillo ni obstruir las salidas de emergencia",
      explanation: "El equipaje y la carga nunca deben bloquear pasillos, escaleras ni salidas de emergencia, y deben estar asegurados para que no caigan sobre los pasajeros durante frenadas bruscas."
    },
    26: {
      question: "¿Qué afirmación es correcta respecto al transporte de materiales peligrosos en un autobús de pasajeros?",
      choices: [
        "Los cilindros de gas inflamable y químicos tóxicos pueden llevarse en el maletero normalmente",
        "La mayoría de los materiales peligrosos están prohibidos en los autobuses, salvo excepciones estrictas y limitadas como oxígeno medicinal o municiones para armas pequeñas debidamente empacadas",
        "Se puede transportar cualquier material peligroso siempre que pese menos de 500 libras"
      ],
      answerText: "La mayoría de los materiales peligrosos están prohibidos en los autobuses, salvo excepciones estrictas y limitadas como oxígeno medicinal o municiones para armas pequeñas debidamente empacadas",
      explanation: "Los autobuses no pueden transportar materiales peligrosos que pongan en riesgo a los pasajeros (como gases venenosos, explosivos o líquidos inflamables), salvo excepciones reguladas específicas en cantidades limitadas."
    },
    27: {
      question: "¿Está legalmente permitido que un pasajero lleve un cilindro de oxígeno medicinal a bordo de un autobús de pasajeros?",
      choices: [
        "Estrictamente prohibido bajo cualquier circunstancia",
        "Permitido solo si el pasajero se sienta en el primer asiento",
        "Permitido como excepción, siempre que esté almacenado y asegurado de forma segura"
      ],
      answerText: "Permitido como excepción, siempre que esté almacenado y asegurado de forma segura",
      explanation: "El oxígeno medicinal de uso personal para un pasajero es una excepción permitida en los autobuses, siempre que el cilindro esté debidamente asegurado."
    },
    28: {
      question: "¿Cuál es la cantidad máxima de materiales peligrosos no exentos permitida dentro del compartimento de pasajeros de un autobús?",
      choices: [
        "Ninguna (0 libras) para materiales peligrosos no exentos",
        "Hasta 100 libras",
        "Hasta 500 libras"
      ],
      answerText: "Ninguna (0 libras) para materiales peligrosos no exentos",
      explanation: "Los materiales peligrosos no exentos están completamente prohibidos en el compartimento de pasajeros de un autobús; solo se permiten artículos específicamente exentos (como excepciones de Cantidad Limitada/ORM-D) dentro de estrictos límites de peso."
    },
    29: {
      question: "¿Cuál de las siguientes NO es una finalidad de revisar los espejos exteriores e interiores antes de operar un autobús de pasajeros?",
      choices: [
        "Vigilar el tráfico a los lados y detrás del autobús",
        "Permitir que los pasajeros revisen su apariencia al abordar",
        "Supervisar el movimiento de los pasajeros y la puerta trasera"
      ],
      answerText: "Permitir que los pasajeros revisen su apariencia al abordar",
      explanation: "Los espejos del autobús son para que el conductor observe el tráfico circundante y supervise la seguridad de los pasajeros dentro del vehículo."
    },
    30: {
      question: "¿Cómo debe responder un conductor de autobús cuando un pasajero aborda con un animal de servicio (como un perro guía)?",
      choices: [
        "Negarle el abordaje en todos los casos",
        "Exigir que el animal viaje en el compartimento de equipaje inferior",
        "Permitir que el animal de servicio viaje en el compartimento de pasajeros según lo exige la ley"
      ],
      answerText: "Permitir que el animal de servicio viaje en el compartimento de pasajeros según lo exige la ley",
      explanation: "Según la Ley de Estadounidenses con Discapacidades (ADA), los animales de servicio que asisten a personas con discapacidades deben poder acompañar a su dueño en el compartimento de pasajeros."
    },
    31: {
      question: "¿Qué regla es correcta respecto a las puertas de un autobús de pasajeros mientras el vehículo está en movimiento?",
      choices: [
        "Las puertas deben permanecer siempre completamente cerradas mientras el autobús está en movimiento (nunca conduzca con una puerta abierta)",
        "La puerta delantera debe mantenerse abierta todo el tiempo para ventilación",
        "Las puertas pueden permanecer abiertas al conducir a menos de 25 mph"
      ],
      answerText: "Las puertas deben permanecer siempre completamente cerradas mientras el autobús está en movimiento (nunca conduzca con una puerta abierta)",
      explanation: "Nunca opere un autobús con las puertas abiertas. Cierre siempre las puertas por completo antes de poner el vehículo en marcha para evitar que los pasajeros se caigan."
    },
    32: {
      question: "Al llegar a una parada de pasajeros, ¿qué debe hacer el conductor antes de abrir la puerta?",
      choices: [
        "Abrir la puerta antes de detenerse por completo para que los pasajeros bajen más rápido",
        "Detenerse por completo, poner la transmisión en neutral o estacionamiento (park) y aplicar el freno de estacionamiento según corresponda, y verificar que no haya bicicletas ni peligros junto al autobús",
        "Detenerse en medio del carril de tráfico y encender las luces intermitentes de emergencia"
      ],
      answerText: "Detenerse por completo, poner la transmisión en neutral o estacionamiento (park) y aplicar el freno de estacionamiento según corresponda, y verificar que no haya bicicletas ni peligros junto al autobús",
      explanation: "Detenga siempre el autobús por completo en un lugar seguro antes de abrir la puerta y vigile que los pasajeros no tropiecen ni pasen vehículos a un costado."
    },
    33: {
      question: "¿Qué debe hacer primero un conductor de autobús antes de arrancar después de subir o bajar pasajeros?",
      choices: [
        "Tocar la bocina fuerte dos veces",
        "Acelerar de inmediato para cumplir con el horario",
        "Asegurarse de que todos los pasajeros estén sentados o de pie lejos de las puertas, cerrar completamente las puertas y revisar los espejos antes de moverse"
      ],
      answerText: "Asegurarse de que todos los pasajeros estén sentados o de pie lejos de las puertas, cerrar completamente las puertas y revisar los espejos antes de moverse",
      explanation: "Confirme que ningún pasajero quede atrapado en las puertas, ciérrelas bien y revise todos los espejos y puntos ciegos antes de ponerse en marcha."
    },
    34: {
      question: "¿Cuál es la regla sobre cargar combustible en un autobús mientras hay pasajeros a bordo?",
      choices: [
        "No cargue combustible con pasajeros a bordo a menos que sea absolutamente necesario y no se pueda bajar a los pasajeros",
        "Cargar combustible con pasajeros a bordo está permitido de forma rutinaria en cualquier estación de servicio",
        "Solo está permitido cuando se usa combustible diésel"
      ],
      answerText: "No cargue combustible con pasajeros a bordo a menos que sea absolutamente necesario y no se pueda bajar a los pasajeros",
      explanation: "Nunca cargue combustible en un autobús con pasajeros a bordo a menos que sea absolutamente necesario, y nunca lo haga dentro de un edificio cerrado con pasajeros a bordo."
    },
    35: {
      question: "¿Qué está estrictamente prohibido incluso cuando cargar combustible con pasajeros a bordo es inevitable?",
      choices: [
        "Apagar el motor mientras se carga combustible",
        "Cargar combustible en el autobús dentro de un edificio cerrado mientras hay pasajeros a bordo",
        "Bajar del autobús para vigilar la boquilla de combustible"
      ],
      answerText: "Cargar combustible en el autobús dentro de un edificio cerrado mientras hay pasajeros a bordo",
      explanation: "Cargar combustible en un autobús dentro de un edificio cerrado con pasajeros a bordo está estrictamente prohibido debido al riesgo de acumulación de vapores de combustible e incendio."
    },
    36: {
      question: "¿Cómo debe manejar un conductor de autobús a un pasajero intoxicado, revoltoso o peligroso?",
      choices: [
        "Detenerse de inmediato en medio de la autopista y ordenarle que baje",
        "Dejar el asiento del conductor para confrontar físicamente al pasajero mientras el autobús está rodando",
        "Conducir hasta un área de parada segura y bien iluminada antes de pedirle al pasajero que baje o contactar a las autoridades"
      ],
      answerText: "Conducir hasta un área de parada segura y bien iluminada antes de pedirle al pasajero que baje o contactar a las autoridades",
      explanation: "El conductor es responsable de la seguridad de todos los pasajeros, incluidos los revoltosos. Haga bajar a un pasajero conflictivo únicamente en un lugar seguro y bien iluminado o solicite asistencia policial."
    },
    37: {
      question: "Cuando los pasajeros bajan en una parada, ¿qué debe recordarles principalmente el conductor?",
      choices: [
        "Que tengan cuidado al pisar en las escaleras y estén atentos al tráfico que pasa",
        "Que no bajen sus maletas del autobús",
        "Que crucen corriendo la calle directamente frente al autobús"
      ],
      answerText: "Que tengan cuidado al pisar en las escaleras y estén atentos al tráfico que pasa",
      explanation: "Los conductores deben recordar a los pasajeros que bajan que 'tengan cuidado al pisar' en las escaleras y que permanezcan atentos al tráfico cercano."
    },
    38: {
      question: "¿Cómo debe posicionar un autobús al subir o bajar pasajeros en una carretera con acotamiento angosto?",
      choices: [
        "Detenerse atravesado en el carril de tráfico del extremo izquierdo",
        "Orillarse lo más a la derecha posible del camino de manera segura y activar las luces de advertencia requeridas",
        "Estacionarse sobre la acera"
      ],
      answerText: "Orillarse lo más a la derecha posible del camino de manera segura y activar las luces de advertencia requeridas",
      explanation: "Oríllese lo más a la derecha que sea seguro y utilice las luces de advertencia correspondientes para que los conductores que se aproximan vean claramente el autobús detenido."
    },
    39: {
      question: "Si un autobús de pasajeros se avería y debe ser evacuado, ¿dónde debe indicar el conductor a los pasajeros que esperen?",
      choices: [
        "De pie directamente detrás del autobús en el carril de tráfico",
        "Permaneciendo sentados dentro del autobús hasta que llegue un mecánico en todos los casos",
        "Bien alejados del vehículo y fuera de la calzada en un área segura"
      ],
      answerText: "Bien alejados del vehículo y fuera de la calzada en un área segura",
      explanation: "Traslade a los pasajeros evacuados bien lejos de la calzada y del autobús averiado (como detrás de una baranda de seguridad o en un área abierta segura) para protegerlos de colisiones secundarias."
    },
    40: {
      question: "Al operar un autobús chárter, ¿qué debe evitar hacer el conductor antes de que todos los pasajeros hayan abordado?",
      choices: [
        "Salir antes de la hora programada sin verificar el conteo de pasajeros",
        "Contar a los pasajeros para asegurarse de que no falte nadie",
        "Informar a los pasajeros sobre la ubicación de las salidas de emergencia"
      ],
      answerText: "Salir antes de la hora programada sin verificar el conteo de pasajeros",
      explanation: "Los conductores de autobuses chárter deben verificar el conteo de pasajeros y explicar los procedimientos de emergencia antes de salir, y nunca dejar pasajeros varados."
    },
    41: {
      question: "Cuando un autobús de pasajeros debe detenerse en un cruce ferroviario a nivel, ¿a qué distancia del riel más cercano debe detenerse?",
      choices: [
        "De 5 a 10 pies",
        "De 15 a 50 pies",
        "De 60 a 100 pies"
      ],
      answerText: "De 15 a 50 pies",
      explanation: "La ley de California exige que los autobuses de pasajeros y los vehículos con letreros de materiales peligrosos se detengan entre 15 y 50 pies del riel más cercano en los cruces ferroviarios."
    },
    42: {
      question: "Mientras está detenido para verificar si vienen trenes en un cruce ferroviario, ¿qué debe hacer un conductor de autobús para oír y ver mejor?",
      choices: [
        "Subir el volumen de la radio para probar los altavoces",
        "Tocar la bocina continuamente",
        "Apagar radios y ventiladores, abrir la puerta delantera de servicio y la ventanilla del conductor, y mirar y escuchar en ambas direcciones para detectar trenes"
      ],
      answerText: "Apagar radios y ventiladores, abrir la puerta delantera de servicio y la ventanilla del conductor, y mirar y escuchar en ambas direcciones para detectar trenes",
      explanation: "Silencie el ruido interior, abra la puerta de servicio y la ventanilla del conductor, y mire y escuche atentamente en ambas direcciones para asegurarse de que no se aproxime ningún tren."
    },
    43: {
      question: "¿Cuál es la prohibición más importante al conducir un autobús sobre las vías del tren?",
      choices: [
        "Nunca cambie de velocidad (marcha) mientras cruza las vías",
        "Nunca encienda los faros delanteros",
        "Nunca sujete el volante con ambas manos"
      ],
      answerText: "Nunca cambie de velocidad (marcha) mientras cruza las vías",
      explanation: "Nunca cambie de marcha al cruzar las vías del tren, ya que un cambio fallido o que el motor se apague podría dejar el autobús varado sobre los rieles."
    },
    44: {
      question: "¿En qué situación NO está obligado un autobús de pasajeros a detenerse antes de cruzar las vías del tren?",
      choices: [
        "Cuando el conductor lleva retraso y no ve ningún tren a menos de 50 pies",
        "Cuando un oficial de policía o señalero indica avanzar, hay una señal de 'Exempt' (Exento) o se muestra una luz verde de semáforo de tráfico",
        "De noche cuando no hay otros vehículos presentes"
      ],
      answerText: "Cuando un oficial de policía o señalero indica avanzar, hay una señal de 'Exempt' (Exento) o se muestra una luz verde de semáforo de tráfico",
      explanation: "Las excepciones para no detenerse incluyen la indicación de un oficial de policía o señalero, una luz verde de semáforo vial (no solo una señal ferroviaria), una señal de 'Exempt' o vías industriales/de tranvía en desuso."
    },
    45: {
      question: "Al acercarse a un puente levadizo que no tiene señal de control de tráfico, ¿a cuántos pies antes del puente como mínimo debe detenerse un autobús?",
      choices: [
        "15 pies",
        "100 pies",
        "50 pies"
      ],
      answerText: "50 pies",
      explanation: "Los autobuses deben detenerse al menos 50 pies antes de la sección móvil de un puente levadizo si no hay un semáforo o encargado controlando el tráfico."
    },
    46: {
      question: "Si un puente levadizo está controlado por un semáforo en luz verde, ¿qué debe hacer un conductor de autobús?",
      choices: [
        "Continuar sin detenerse, pero reduciendo la velocidad y asegurándose de que sea seguro cruzar",
        "Detenerse 50 pies antes del puente incluso con luz verde",
        "Acelerar a velocidad máxima para cruzar el puente rápidamente"
      ],
      answerText: "Continuar sin detenerse, pero reduciendo la velocidad y asegurándose de que sea seguro cruzar",
      explanation: "Cuando un puente levadizo tiene un semáforo en funcionamiento en luz verde, el autobús no necesita detenerse, pero el conductor debe reducir la velocidad y verificar que el puente esté completamente cerrado y seguro."
    },
    47: {
      question: "¿Cuál es la regla respecto a remolcar o empujar otro vehículo con un autobús mientras hay pasajeros a bordo?",
      choices: [
        "Permitido si la velocidad no supera las 35 mph",
        "Prohibido mientras haya pasajeros a bordo, a menos que sea una emergencia en la que bajarlos sería inseguro",
        "Permitido únicamente al empujar otro autobús"
      ],
      answerText: "Prohibido mientras haya pasajeros a bordo, a menos que sea una emergencia en la que bajarlos sería inseguro",
      explanation: "Nunca remolque ni empuje un vehículo averiado con un autobús que lleve pasajeros, excepto en una emergencia en la que dejar a los pasajeros los expondría a un peligro mayor."
    },
    48: {
      question: "¿Qué debe hacer un conductor de autobús cuando dar marcha atrás es inevitable?",
      choices: [
        "Retroceder rápidamente para minimizar el tiempo bloqueando la calle",
        "Abrir la puerta delantera y asomarse para mirar",
        "Evitar retroceder siempre que sea posible; si es necesario, usar un observador (guía) y revisar los espejos continuamente"
      ],
      answerText: "Evitar retroceder siempre que sea posible; si es necesario, usar un observador (guía) y revisar los espejos continuamente",
      explanation: "Se desaconseja encarecidamente dar marcha atrás en un autobús. Si es inevitable, utilice un observador para vigilar la parte trasera y los puntos ciegos, toque la bocina antes de moverse y revise los espejos en todo momento."
    },
    49: {
      question: "¿Cómo debe controlar la velocidad un conductor de autobús al acercarse y tomar una curva?",
      choices: [
        "Reducir la velocidad antes de entrar en la curva y acelerar suavemente al salir",
        "Frenar bruscamente en medio de cada curva",
        "Entrar siempre en las curvas al límite máximo de velocidad publicado"
      ],
      answerText: "Reducir la velocidad antes de entrar en la curva y acelerar suavemente al salir",
      explanation: "Los autobuses tienen un centro de gravedad más alto que los automóviles; reducir la velocidad antes de una curva evita volcaduras y evita que los pasajeros pierdan el equilibrio."
    },
    50: {
      question: "Al conducir un autobús por una intersección donde un camión grande está girando, ¿qué debe hacer?",
      choices: [
        "Meterse en el lado interior de la trayectoria de giro del camión",
        "Dejar suficiente espacio para que el camión complete su giro amplio y mantenerse fuera de sus puntos ciegos",
        "Tocar la bocina para obligar al camión a retroceder"
      ],
      answerText: "Dejar suficiente espacio para que el camión complete su giro amplio y mantenerse fuera de sus puntos ciegos",
      explanation: "Nunca quede atrapado en una 'maniobra de aplastamiento' en el lado interior del giro de un vehículo grande. Espere hasta que el camión complete su giro de manera segura."
    },
    51: {
      question: "¿Cuáles son los tres propósitos principales de las Regulaciones de Materiales Peligrosos (HazMat)?",
      choices: [
        "Aumentar los impuestos de envío, restringir la velocidad y reducir la cantidad de camiones",
        "Exigir el transporte ferroviario en lugar de camiones únicamente",
        "Comunicar el riesgo, contener el material de forma segura y asegurar conductores calificados y equipo adecuado"
      ],
      answerText: "Comunicar el riesgo, contener el material de forma segura y asegurar conductores calificados y equipo adecuado",
      explanation: "Las regulaciones de materiales peligrosos tienen tres objetivos principales: (1) comunicar el riesgo mediante documentos de embarque y letreros (placards), (2) contener el material de manera segura y (3) asegurar conductores debidamente capacitados y equipo seguro."
    },
    52: {
      question: "¿Quién es responsable de clasificar correctamente los materiales peligrosos y preparar documentos de embarque exactos en el punto de origen?",
      choices: [
        "El remitente (shipper)",
        "Los oficiales de las estaciones de pesaje",
        "El destinatario (consignee) únicamente"
      ],
      answerText: "El remitente (shipper)",
      explanation: "El remitente es responsable de clasificar el material, etiquetar los paquetes y preparar documentos de embarque exactos; el transportista y el conductor deben verificarlos antes del transporte."
    },
    53: {
      question: "En el sistema de clasificación de 9 clases de materiales peligrosos, ¿qué es la Clase de Peligro 1?",
      choices: [
        "Gases",
        "Explosivos",
        "Líquidos inflamables"
      ],
      answerText: "Explosivos",
      explanation: "La Clase 1 consiste en Explosivos, divididos en las Divisiones 1.1 a 1.6 según la gravedad del riesgo de explosión."
    },
    54: {
      question: "¿En cuántas divisiones se divide la Clase de Peligro 2 y cuáles son?",
      choices: [
        "2 divisiones: gas natural y gas de cocina",
        "4 divisiones: gases calientes, fríos, sólidos y líquidos",
        "3 divisiones: 2.1 Gas inflamable, 2.2 Gas no inflamable/no tóxico y 2.3 Gas venenoso/tóxico"
      ],
      answerText: "3 divisiones: 2.1 Gas inflamable, 2.2 Gas no inflamable/no tóxico y 2.3 Gas venenoso/tóxico",
      explanation: "La Clase 2 (Gases) se divide en División 2.1 (Gas inflamable), División 2.2 (Gas no inflamable) y División 2.3 (Gas venenoso/tóxico)."
    },
    55: {
      question: "¿A qué Clase de Peligro pertenecen la gasolina, el combustible diésel y la acetona?",
      choices: [
        "Clase 3 (Líquidos inflamables)",
        "Clase 2",
        "Clase 8"
      ],
      answerText: "Clase 3 (Líquidos inflamables)",
      explanation: "La Clase 3 abarca los Líquidos inflamables, como combustibles para motor, diluyente de pintura y acetona."
    },
    56: {
      question: "¿Qué materiales se incluyen en la Clase de Peligro 4?",
      choices: [
        "Todos los materiales radiactivos",
        "Sólidos inflamables (4.1), materiales de combustión espontánea (4.2) y materiales peligrosos al mojarse (4.3)",
        "Ácidos y bases corrosivas"
      ],
      answerText: "Sólidos inflamables (4.1), materiales de combustión espontánea (4.2) y materiales peligrosos al mojarse (4.3)",
      explanation: "La Clase 4 incluye la División 4.1 (Sólido inflamable), División 4.2 (Combustión espontánea) y División 4.3 (Peligroso al mojarse)."
    },
    57: {
      question: "¿Qué materiales representa la Clase de Peligro 5 en la Tabla de Materiales Peligrosos?",
      choices: [
        "Venenos y sustancias infecciosas",
        "Materiales peligrosos misceláneos",
        "Oxidantes (5.1) y Peróxidos orgánicos (5.2)"
      ],
      answerText: "Oxidantes (5.1) y Peróxidos orgánicos (5.2)",
      explanation: "La Clase 5 consiste en Oxidantes (5.1), que liberan oxígeno e intensifican los incendios, y Peróxidos orgánicos (5.2)."
    },
    58: {
      question: "¿A qué Clase de Peligro pertenecen los materiales venenosos/tóxicos y las sustancias infecciosas?",
      choices: [
        "Clase 6",
        "Clase 7",
        "Clase 8"
      ],
      answerText: "Clase 6",
      explanation: "La Clase 6 se divide en División 6.1 (Materiales venenosos/tóxicos) y División 6.2 (Sustancias infecciosas)."
    },
    59: {
      question: "¿Qué son la Clase de Peligro 7 y la Clase de Peligro 8, respectivamente?",
      choices: [
        "Corrosivos y materiales radiactivos",
        "Materiales radiactivos y Corrosivos",
        "Gases venenosos y Sólidos inflamables"
      ],
      answerText: "Materiales radiactivos y Corrosivos",
      explanation: "La Clase 7 corresponde a materiales radiactivos y la Clase 8 a corrosivos (como el ácido de batería y el hidróxido de sodio)."
    },
    60: {
      question: "¿Qué abarca la Clase de Peligro 9 (Materiales peligrosos misceláneos)?",
      choices: [
        "Productos agrícolas comunes no peligrosos",
        "Explosivos vencidos",
        "Materiales diversos que presentan un peligro durante el transporte pero no cumplen con la definición de las Clases 1 a 8 (p. ej., baterías de litio, materiales a temperatura elevada)"
      ],
      answerText: "Materiales diversos que presentan un peligro durante el transporte pero no cumplen con la definición de las Clases 1 a 8 (p. ej., baterías de litio, materiales a temperatura elevada)",
      explanation: "La Clase 9 (Materiales peligrosos misceláneos) incluye sustancias peligrosas para el medio ambiente, baterías de litio y materiales fundidos a temperatura elevada."
    },
    61: {
      question: "¿Dónde debe guardar un conductor los documentos de embarque de materiales peligrosos mientras conduce?",
      choices: [
        "Al alcance inmediato mientras tiene puesto el cinturón de seguridad, como en el bolsillo de la puerta del conductor",
        "En la caja de herramientas trasera del camión",
        "Dentro de una maleta debajo del asiento trasero de pasajeros"
      ],
      answerText: "Al alcance inmediato mientras tiene puesto el cinturón de seguridad, como en el bolsillo de la puerta del conductor",
      explanation: "Cuando el conductor está al volante con el cinturón de seguridad abrochado, los documentos de embarque deben estar al alcance inmediato (como en el bolsillo de la puerta del conductor)."
    },
    62: {
      question: "Cuando el conductor abandona temporalmente un vehículo con materiales peligrosos (no está al volante), ¿dónde deben colocarse los documentos de embarque?",
      choices: [
        "Llevarlos al restaurante con el conductor en todo momento",
        "Sobre el asiento del conductor o en el bolsillo de la puerta del conductor para que el personal de emergencia los vea de inmediato",
        "Ocultos debajo del tapete del piso"
      ],
      answerText: "Sobre el asiento del conductor o en el bolsillo de la puerta del conductor para que el personal de emergencia los vea de inmediato",
      explanation: "Siempre que el conductor no esté en los controles, los documentos de embarque deben quedar sobre el asiento del conductor o en el bolsillo de la puerta del conductor donde los socorristas puedan encontrarlos fácilmente."
    },
    63: {
      question: "Cuando los documentos de embarque incluyen tanto carga no peligrosa como materiales peligrosos juntos, ¿cómo deben distinguirse claramente las entradas de materiales peligrosos?",
      choices: [
        "Escritas con lápiz rojo en el reverso de la página",
        "No se necesita ninguna marca especial porque los inspectores leen cada línea",
        "Anotadas primero, resaltadas en un color contrastante o marcadas con una 'X' (o 'RQ') en la columna HM"
      ],
      answerText: "Anotadas primero, resaltadas en un color contrastante o marcadas con una 'X' (o 'RQ') en la columna HM",
      explanation: "Las entradas de materiales peligrosos deben destacarse mediante uno de tres métodos: aparecer primero, estar resaltadas en un color contrastante o llevar una 'X' o 'RQ' en la columna HM."
    },
    64: {
      question: "¿Cuál es el orden obligatorio del DOT/internacional para la Descripción Básica de un material peligroso en los documentos de embarque (ISHP)?",
      choices: [
        "Número de identificación (UN/NA ID) -> Nombre apropiado de embarque -> Clase de peligro -> Grupo de embalaje",
        "Nombre de la empresa -> Peso -> Número UN -> Clase de peligro",
        "Clase de peligro -> Cantidad -> Nombre del destinatario -> Número UN"
      ],
      answerText: "Número de identificación (UN/NA ID) -> Nombre apropiado de embarque -> Clase de peligro -> Grupo de embalaje",
      explanation: "La secuencia obligatoria de la Descripción Básica es Número de identificación (UN/NA), Nombre apropiado de embarque, Clase de peligro y Grupo de embalaje (I, II o III)."
    },
    65: {
      question: "¿Qué significan las letras 'RQ' en la columna HM o después de la descripción de un material peligroso en un documento de embarque?",
      choices: [
        "Cuarentena Requerida (Required Quarantine)",
        "Cantidad Reportable (Reportable Quantity: una cantidad que debe notificarse a las autoridades si se derrama)",
        "Calidad Regular (Regular Quality)"
      ],
      answerText: "Cantidad Reportable (Reportable Quantity: una cantidad que debe notificarse a las autoridades si se derrama)",
      explanation: "'RQ' significa Cantidad Reportable (Reportable Quantity) e indica una sustancia peligrosa en una cantidad que requiere notificación inmediata al Centro Nacional de Respuesta (NRC) si se libera."
    },
    66: {
      question: "¿Qué indican los Grupos de Embalaje (PG) I, II y III en un documento de embarque?",
      choices: [
        "La cantidad de cajas cargadas en el camión",
        "El tamaño del camión requerido",
        "El grado de peligro que presenta el material: PG I es peligro grande, PG II es peligro medio y PG III es peligro menor"
      ],
      answerText: "El grado de peligro que presenta el material: PG I es peligro grande, PG II es peligro medio y PG III es peligro menor",
      explanation: "Los Grupos de Embalaje indican la gravedad del peligro: PG I representa peligro grande, PG II peligro medio y PG III peligro menor."
    },
    67: {
      question: "¿Qué se exige del número telefónico de respuesta a emergencias que figura en un documento de embarque de materiales peligrosos?",
      choices: [
        "Debe ser atendido las 24 horas del día durante el transporte por alguien con conocimiento sobre el material y los procedimientos de respuesta a emergencias",
        "Solo necesita ser contestado en horario laboral (de 8:00 a. m. a 5:00 p. m.)",
        "Debe ser el número de teléfono celular personal del conductor"
      ],
      answerText: "Debe ser atendido las 24 horas del día durante el transporte por alguien con conocimiento sobre el material y los procedimientos de respuesta a emergencias",
      explanation: "El número telefónico de respuesta a emergencias debe ser monitoreado las 24 horas del día, los 7 días de la semana mientras el material está en tránsito por alguien que conozca —o tenga acceso inmediato a— información completa de respuesta a emergencias para esa sustancia."
    },
    68: {
      question: "¿Qué significa la 'Certificación del Remitente' (Shipper's Certification) en un documento de embarque?",
      choices: [
        "Un recibo por el pago del flete",
        "Una declaración firmada por el remitente que certifica que los materiales están debidamente clasificados, empacados, marcados y etiquetados según las regulaciones del DOT",
        "El número de licencia comercial del conductor"
      ],
      answerText: "Una declaración firmada por el remitente que certifica que los materiales están debidamente clasificados, empacados, marcados y etiquetados según las regulaciones del DOT",
      explanation: "La Certificación del Remitente es la verificación firmada por el remitente de que el envío cumple con las regulaciones del DOT para materiales peligrosos (con excepciones limitadas como ciertos transportistas privados)."
    },
    69: {
      question: "¿Qué debe hacer un conductor si un documento de embarque de materiales peligrosos está incompleto o ilegible?",
      choices: [
        "Aceptar la carga y corregir el papeleo en el destino",
        "Tachar todo y volverlo a escribir a mano",
        "Rechazar el envío hasta que el remitente proporcione documentos de embarque exactos y completos"
      ],
      answerText: "Rechazar el envío hasta que el remitente proporcione documentos de embarque exactos y completos",
      explanation: "Nunca transporte materiales peligrosos con documentos de embarque incompletos o inexactos; exija al remitente que los corrija antes de salir."
    },
    70: {
      question: "¿Qué información de respuesta a emergencias debe llevarse en el vehículo junto con los documentos de embarque?",
      choices: [
        "La Guía de Respuesta en Caso de Emergencia (ERG) o las Hojas de Datos de Seguridad (SDS) que detallan los procedimientos de emergencia para el material",
        "Un mapa turístico de carreteras de California",
        "Un manual de reparación de motores diésel"
      ],
      answerText: "La Guía de Respuesta en Caso de Emergencia (ERG) o las Hojas de Datos de Seguridad (SDS) que detallan los procedimientos de emergencia para el material",
      explanation: "Los conductores deben llevar información de respuesta a emergencias —como la ERG o las páginas aplicables de la SDS— junto con los documentos de embarque en todo momento."
    },
    71: {
      question: "¿En qué lados de un vehículo deben colocarse los letreros (placards) cuando son obligatorios?",
      choices: [
        "Solo al frente y atrás (2 lados)",
        "En los 4 lados: frente, parte trasera, izquierda y derecha",
        "Solo en los lados izquierdo y derecho (2 lados)"
      ],
      answerText: "En los 4 lados: frente, parte trasera, izquierda y derecha",
      explanation: "Las regulaciones federales y de California exigen que los letreros (placards) se coloquen en los cuatro lados del vehículo (frente, parte trasera y ambos costados)."
    },
    72: {
      question: "¿A partir de qué cantidad deben llevar letreros (placards) los materiales peligrosos de la Tabla 1 (como Explosivos 1.1, Gas venenoso 2.3 o Peligroso al mojarse 4.3)?",
      choices: [
        "Cuando el peso total combinado es de 1,001 libras o más",
        "Cuando el peso total combinado supera las 5,000 libras",
        "En cualquier cantidad, por pequeña que sea"
      ],
      answerText: "En cualquier cantidad, por pequeña que sea",
      explanation: "Los materiales peligrosos de la Tabla 1 representan riesgos extremos y deben llevar letreros siempre que se transporten en cualquier cantidad."
    },
    73: {
      question: "¿Cuál es el peso bruto combinado mínimo a partir del cual los materiales peligrosos de la Tabla 2 (como Líquido inflamable Clase 3 o Corrosivo Clase 8) deben llevar letreros?",
      choices: [
        "1,001 libras o más (peso bruto combinado de los materiales peligrosos)",
        "100 libras o más",
        "10,000 libras o más"
      ],
      answerText: "1,001 libras o más (peso bruto combinado de los materiales peligrosos)",
      explanation: "Los paquetes no a granel de materiales peligrosos de la Tabla 2 requieren letreros cuando su peso bruto combinado es de 1,001 libras o más."
    },
    74: {
      question: "¿Cuál de los siguientes es un material de la Tabla 1 que requiere letreros incluso al transportar solo 1 libra?",
      choices: [
        "Líquido inflamable (Clase 3)",
        "Gas venenoso (División 2.3) y Explosivos 1.1, 1.2 y 1.3",
        "Corrosivo (Clase 8)"
      ],
      answerText: "Gas venenoso (División 2.3) y Explosivos 1.1, 1.2 y 1.3",
      explanation: "Los Explosivos 1.1–1.3, Gas venenoso (2.3), Peligroso al mojarse (4.3), ciertos Peróxidos orgánicos (5.2), Peligro de inhalación venenosa (6.1) y Radiactivo Amarillo III son materiales de la Tabla 1."
    },
    75: {
      question: "¿A cuántas pulgadas de distancia como mínimo de cualquier otra marca, logotipo o texto en el vehículo debe colocarse un letrero (placard)?",
      choices: [
        "1 pulgada",
        "12 pulgadas",
        "3 pulgadas"
      ],
      answerText: "3 pulgadas",
      explanation: "Los letreros deben colocarse al menos a 3 pulgadas de distancia de cualquier otra marca, palabra o publicidad en el vehículo para que permanezcan claros e inconfundibles."
    },
    76: {
      question: "¿Cómo debe montarse y exhibirse correctamente un letrero (placard) en un vehículo?",
      choices: [
        "Montado en forma de rombo (en punta), legible a 100 pies de distancia, con las palabras en posición horizontal de izquierda a derecha",
        "Girado 90 grados si el espacio es limitado",
        "Dibujado a mano en cartón con marcador permanente"
      ],
      answerText: "Montado en forma de rombo (en punta), legible a 100 pies de distancia, con las palabras en posición horizontal de izquierda a derecha",
      explanation: "Los letreros deben tener forma estándar de rombo (10 3/4 pulgadas por lado en punta), estar limpios, sin obstrucciones de escaleras o puertas y colocados de modo que el texto se lea horizontalmente de izquierda a derecha."
    },
    77: {
      question: "Una vez que todos los materiales peligrosos han sido descargados por completo de un vehículo, ¿qué debe hacer el conductor con los letreros?",
      choices: [
        "Dejarlos puestos por apariencia",
        "Retirar o cubrir los letreros de inmediato cuando ya no queden materiales peligrosos a bordo",
        "Retirar únicamente los letreros delantero y trasero"
      ],
      answerText: "Retirar o cubrir los letreros de inmediato cuando ya no queden materiales peligrosos a bordo",
      explanation: "Nunca exhiba letreros cuando no haya materiales peligrosos a bordo (excepto en envases a granel/cisternas vacíos sin limpiar que aún contengan residuos regulados)."
    },
    78: {
      question: "¿Cuándo puede usarse el letrero 'DANGEROUS' (PELIGROSO) en lugar de letreros específicos de clase de peligro?",
      choices: [
        "En lugar de letreros de Explosivos 1.1 en cualquier momento",
        "Solo en grandes camiones cisterna de combustible",
        "Al transportar dos o más materiales peligrosos de la Tabla 2 en paquetes no a granel con un peso total de 1,001 libras o más, siempre que ninguna clase individual supere el umbral de letrero específico"
      ],
      answerText: "Al transportar dos o más materiales peligrosos de la Tabla 2 en paquetes no a granel con un peso total de 1,001 libras o más, siempre que ninguna clase individual supere el umbral de letrero específico",
      explanation: "El letrero DANGEROUS puede usarse para cargas mixtas no a granel de dos o más materiales de la Tabla 2 que sumen 1,001 libras o más; sin embargo, si se cargan 2,205 libras (1,000 kg) o más de una sola categoría de la Tabla 2 en una instalación, debe usarse su letrero específico."
    },
    79: {
      question: "¿Quién es responsable de proporcionar los letreros (placards) requeridos al transportista/conductor?",
      choices: [
        "El remitente (shipper) es responsable de proporcionar los letreros requeridos al transportista/conductor",
        "El encargado de la estación de combustible",
        "El DMV"
      ],
      answerText: "El remitente (shipper) es responsable de proporcionar los letreros requeridos al transportista/conductor",
      explanation: "El remitente debe suministrar los letreros adecuados que correspondan a la carga, y el conductor debe verificarlos y montarlos en los cuatro lados antes de mover el vehículo."
    },
    80: {
      question: "¿Qué debe hacer un conductor si el letrero delantero se cae y se pierde durante el trayecto?",
      choices: [
        "Continuar hasta el destino ya que quedan 3 letreros",
        "Detenerse en un lugar seguro y reemplazar el letrero faltante para que los 4 lados estén debidamente señalizados antes de continuar",
        "Cubrir con cinta los 3 letreros restantes para que todos los lados coincidan"
      ],
      answerText: "Detenerse en un lugar seguro y reemplazar el letrero faltante para que los 4 lados estén debidamente señalizados antes de continuar",
      explanation: "Operar un vehículo de materiales peligrosos sin letreros en los cuatro lados es ilegal; el letrero faltante debe reemplazarse antes de continuar."
    },
    81: {
      question: "¿Qué significa 'bloquear y apuntalar' (blocking and bracing) al cargar materiales peligrosos?",
      choices: [
        "Pintar todas las cajas de carga del mismo color",
        "Abrir las tapas de los tambores químicos para liberar calor",
        "Usar madera de estiba, cuñas o amarres para evitar que los paquetes se desplacen, caigan o choquen entre sí durante el traslado"
      ],
      answerText: "Usar madera de estiba, cuñas o amarres para evitar que los paquetes se desplacen, caigan o choquen entre sí durante el traslado",
      explanation: "Bloquear y apuntalar asegura firmemente los paquetes de materiales peligrosos contra el movimiento, evitando impactos que puedan romper los contenedores y causar fugas."
    },
    82: {
      question: "¿Cuál de las siguientes es una prohibición importante al manipular paquetes de materiales peligrosos?",
      choices: [
        "Nunca use ganchos ni herramientas afiladas que puedan perforar los contenedores de materiales peligrosos",
        "Nunca use guantes al levantar cajas",
        "Nunca coloque cajas sobre tarimas (palets) de madera"
      ],
      answerText: "Nunca use ganchos ni herramientas afiladas que puedan perforar los contenedores de materiales peligrosos",
      explanation: "Nunca use ganchos ni herramientas que puedan dañar o perforar el embalaje de materiales peligrosos, y nunca arroje ni arrastre tambores químicos por el piso."
    },
    83: {
      question: "Según las reglas de segregación de materiales peligrosos, ¿qué artículos NO pueden cargarse en el mismo vehículo con materiales venenosos/tóxicos (Clase 6) o sustancias infecciosas?",
      choices: [
        "Materiales de construcción y varillas de acero",
        "Alimentos para consumo humano o alimento para animales",
        "Papel y cajas de cartón vacías"
      ],
      answerText: "Alimentos para consumo humano o alimento para animales",
      explanation: "Los materiales venenosos/tóxicos no deben transportarse en el mismo vehículo con alimentos o alimento para animales, a menos que estén empacados en sobreenvases sellados especialmente exentos."
    },
    84: {
      question: "Mientras se cargan o descargan Explosivos (Clase 1) o Líquidos inflamables (Clase 3), ¿qué debe hacerse con el motor y el freno de estacionamiento?",
      choices: [
        "Dejar el motor en marcha y la transmisión en una marcha hacia adelante",
        "Estacionarse en una pendiente sin aplicar el freno de estacionamiento",
        "Apagar el motor y aplicar el freno de estacionamiento (a menos que se necesite el motor para operar una bomba de carga)"
      ],
      answerText: "Apagar el motor y aplicar el freno de estacionamiento (a menos que se necesite el motor para operar una bomba de carga)",
      explanation: "Aplique firmemente el freno de estacionamiento y apague el motor al cargar o descargar explosivos o líquidos inflamables, excepto cuando se requiera el motor para accionar una bomba de transferencia."
    },
    85: {
      question: "Según la Tabla de Segregación de Materiales Peligrosos, ¿qué dos materiales NUNCA deben cargarse juntos en el mismo vehículo?",
      choices: [
        "Ácidos corrosivos y cianuros",
        "Agua embotellada y pañuelos faciales",
        "Gas no inflamable y ropa"
      ],
      answerText: "Ácidos corrosivos y cianuros",
      explanation: "Los ácidos reaccionan con los cianuros produciendo gas mortal de cianuro de hidrógeno; por lo tanto, nunca deben cargarse juntos."
    },
    86: {
      question: "¿Cómo deben cargarse los paquetes de materiales peligrosos marcados con flechas de orientación ('Este lado hacia arriba')?",
      choices: [
        "Acostados de lado si el espacio es reducido",
        "Siempre cargados en posición vertical con las flechas apuntando hacia arriba",
        "Colocados boca abajo para evitar que las tapas se abran"
      ],
      answerText: "Siempre cargados en posición vertical con las flechas apuntando hacia arriba",
      explanation: "Los paquetes que contienen líquidos o están marcados con flechas de orientación deben cargarse siempre en posición vertical para que los cierres queden arriba y no tengan fugas."
    },
    87: {
      question: "¿Qué debe inspeccionarse en el piso de carga antes de cargar Explosivos (Clase 1)?",
      choices: [
        "Si el piso tiene alfombra gruesa",
        "Rociar agua para empapar el piso de carga",
        "Verificar que no haya clavos sobresalientes, pernos ni objetos metálicos afilados en el piso o las paredes del compartimento de carga"
      ],
      answerText: "Verificar que no haya clavos sobresalientes, pernos ni objetos metálicos afilados en el piso o las paredes del compartimento de carga",
      explanation: "El piso y las paredes del compartimento de carga deben barrerse y revisarse para asegurarse de que no haya clavos, tornillos o metales afilados expuestos que puedan perforar los envases de explosivos."
    },
    88: {
      question: "¿Qué afirmación es correcta respecto al transporte de cilindros de gas comprimido?",
      choices: [
        "Deben asegurarse en posición vertical o en bastidores/soportes resistentes para evitar que rueden, se golpeen o se dañe la válvula",
        "Pueden rodar sueltos sobre el piso de carga sin sujeciones",
        "Las tapas protectoras de las válvulas deben retirarse siempre antes del transporte"
      ],
      answerText: "Deben asegurarse en posición vertical o en bastidores/soportes resistentes para evitar que rueden, se golpeen o se dañe la válvula",
      explanation: "Los cilindros de gas comprimido deben llevar firmemente colocadas sus tapas protectoras de válvula y estar amarrados o en bastidores para que no se vuelquen, rueden ni sufran daños en la válvula."
    },
    89: {
      question: "¿Qué precaución debe tomar un conductor antes de abrir las puertas de carga de un vehículo de materiales peligrosos al llegar a su destino?",
      choices: [
        "Abrir las puertas de par en par de inmediato",
        "Colocarse a un lado y entreabrir la puerta lentamente para verificar si hay olores, vapores, calor o carga desplazada que pueda caer",
        "Fumar un cigarrillo mientras abre las puertas"
      ],
      answerText: "Colocarse a un lado y entreabrir la puerta lentamente para verificar si hay olores, vapores, calor o carga desplazada que pueda caer",
      explanation: "La carga puede haberse desplazado contra las puertas o haber liberado vapores tóxicos o presurizados; manténgase siempre a un lado y abra las puertas con precaución."
    },
    90: {
      question: "¿Cuál es la regla respecto a los calentadores de carga en vehículos que transportan Explosivos (Clase 1) o Líquidos inflamables (Clase 3)?",
      choices: [
        "Pueden dejarse encendidos todo el tiempo para mantener caliente la carga",
        "Pueden usarse solo mientras el vehículo está estacionado",
        "Los calentadores de carga están prohibidos al transportar explosivos o líquidos inflamables (y en algunos casos deben desconectarse o inhabilitarse)"
      ],
      answerText: "Los calentadores de carga están prohibidos al transportar explosivos o líquidos inflamables (y en algunos casos deben desconectarse o inhabilitarse)",
      explanation: "Los calentadores de carga que puedan generar chispas o calor excesivo están prohibidos al transportar explosivos o líquidos inflamables."
    },
    91: {
      question: "¿A menos de cuántos pies de un vehículo con letreros que transporta explosivos, materiales inflamables u oxidantes está prohibido fumar o llevar una llama encendida?",
      choices: [
        "A menos de 25 pies",
        "A menos de 10 pies",
        "A menos de 50 pies"
      ],
      answerText: "A menos de 25 pies",
      explanation: "Ninguna persona puede fumar ni llevar un cigarrillo, puro, pipa encendida o llama abierta a menos de 25 pies de un vehículo con letreros que transporte Explosivos (Clase 1), materiales inflamables (Clases 2.1, 3, 4) u Oxidantes (Clase 5)."
    },
    92: {
      question: "Un vehículo que transporta explosivos de las Divisiones 1.1, 1.2 o 1.3 debe estar vigilado en todo momento. ¿Qué tan cerca del vehículo debe permanecer la persona que lo vigila?",
      choices: [
        "A menos de 50 pies",
        "A menos de 100 pies, con vista despejada del vehículo",
        "A menos de 300 pies"
      ],
      answerText: "A menos de 100 pies, con vista despejada del vehículo",
      explanation: "La persona que vigila debe permanecer despierta, a menos de 100 pies del vehículo con vista sin obstrucciones, y estar autorizada y capacitada para mover el vehículo."
    },
    93: {
      question: "Un vehículo que transporta explosivos de las Divisiones 1.1, 1.2 o 1.3 NO debe estacionarse a menos de cuántos pies de un puente, túnel, edificio o lugar donde se reúna gente?",
      choices: [
        "A menos de 100 pies",
        "A menos de 500 pies",
        "A menos de 300 pies"
      ],
      answerText: "A menos de 300 pies",
      explanation: "Nunca estacione un vehículo que transporte explosivos de las Divisiones 1.1, 1.2 o 1.3 a menos de 300 pies de un puente, túnel, vivienda, edificio o multitud, salvo por una breve necesidad operativa."
    },
    94: {
      question: "Un vehículo con letreros de materiales peligrosos NO debe estacionarse a menos de cuántos pies de la parte transitada de una calle o carretera pública?",
      choices: [
        "A menos de 5 pies (salvo brevemente según sea necesario para tareas operativas)",
        "A menos de 15 pies",
        "A menos de 50 pies"
      ],
      answerText: "A menos de 5 pies (salvo brevemente según sea necesario para tareas operativas)",
      explanation: "No estacione un vehículo con letreros de materiales peligrosos a menos de 5 pies de la parte transitada de una carretera, salvo brevemente por necesidades operativas o una emergencia."
    },
    95: {
      question: "¿Qué requisitos debe cumplir la persona que vigila un vehículo con materiales peligrosos?",
      choices: [
        "Cualquier transeúnte que acepte cuidarlo",
        "Debe estar despierta, conocer la naturaleza y los peligros de la carga, saber los procedimientos de emergencia y estar autorizada y capacitada para mover el vehículo",
        "Debe ser únicamente un oficial de policía juramentado"
      ],
      answerText: "Debe estar despierta, conocer la naturaleza y los peligros de la carga, saber los procedimientos de emergencia y estar autorizada y capacitada para mover el vehículo",
      explanation: "Un vigilante calificado debe estar despierto (no durmiendo en la cabina), conocer los peligros de la carga y las acciones de emergencia, y estar legalmente autorizado y capacitado para mover el vehículo."
    },
    96: {
      question: "Si el conductor de un vehículo que transporta explosivos División 1.1 está dormido en el camarote (sleeper berth), ¿se considera que el vehículo está 'vigilado'?",
      choices: [
        "Sí, porque el conductor está dentro del vehículo",
        "Sí, únicamente durante el horario diurno",
        "No, porque la persona que vigila debe estar despierta en todo momento"
      ],
      answerText: "No, porque la persona que vigila debe estar despierta en todo momento",
      explanation: "Dormir en la cabina o en el camarote no cuenta como vigilar el vehículo; una persona calificada debe estar despierta y a menos de 100 pies con vista despejada."
    },
    97: {
      question: "Cuando un vehículo con letreros que transporta materiales peligrosos distintos de explosivos División 1.1–1.3 (como Clase 3 o Clase 8) se estaciona en una carretera pública o acotamiento, ¿qué se requiere?",
      choices: [
        "Debe estar vigilado a menos de 100 pies al igual que una carga de explosivos mientras esté estacionado en una carretera pública",
        "Puede dejarse sin vigilancia hasta por 24 horas",
        "No se requieren luces intermitentes de emergencia ni triángulos de advertencia"
      ],
      answerText: "Debe estar vigilado a menos de 100 pies al igual que una carga de explosivos mientras esté estacionado en una carretera pública",
      explanation: "Cualquier vehículo con letreros de materiales peligrosos estacionado en una calle pública, carretera o acotamiento debe estar vigilado a menos de 100 pies (solo puede dejarse sin vigilancia en propiedad privada o en un estacionamiento seguro autorizado)."
    },
    98: {
      question: "¿Dónde se permite estacionar sin vigilancia un vehículo que transporta explosivos de las Divisiones 1.1, 1.2 o 1.3?",
      choices: [
        "En el estacionamiento de un centro comercial",
        "En un Refugio Seguro (Safe Haven) aprobado por autoridades estatales o locales o una instalación segura autorizada para estacionar explosivos sin vigilancia",
        "En el acotamiento de una autopista interestatal"
      ],
      answerText: "En un Refugio Seguro (Safe Haven) aprobado por autoridades estatales o locales o una instalación segura autorizada para estacionar explosivos sin vigilancia",
      explanation: "Los vehículos que transportan explosivos de las Divisiones 1.1–1.3 solo pueden dejarse sin vigilancia en un Refugio Seguro (Safe Haven) oficialmente aprobado."
    },
    99: {
      question: "¿A cuántos pies de distancia como mínimo de un fuego abierto debe estacionarse un vehículo que transporta explosivos de las Divisiones 1.1, 1.2 o 1.3?",
      choices: [
        "50 pies",
        "25 pies",
        "300 pies"
      ],
      answerText: "300 pies",
      explanation: "Los vehículos que transportan explosivos de las Divisiones 1.1–1.3 no deben estacionarse a menos de 300 pies de un fuego abierto, puente, túnel, edificio o multitud."
    },
    100: {
      question: "¿Qué documento adicional debe llevar un conductor que transporta explosivos de las Divisiones 1.1, 1.2 o 1.3 además de los documentos de embarque?",
      choices: [
        "Un plan de ruta por escrito",
        "Una lista de restaurantes a lo largo de la ruta",
        "Recibos de peaje prepagados"
      ],
      answerText: "Un plan de ruta por escrito",
      explanation: "Los conductores que transportan explosivos de las Divisiones 1.1, 1.2 o 1.3 deben llevar un plan de ruta por escrito y una copia de las reglas de la Parte 397 de las FMCSR."
    },
    101: {
      question: "¿Con qué frecuencia debe detenerse e inspeccionar los neumáticos el conductor de un vehículo con letreros de materiales peligrosos equipado con llantas dobles?",
      choices: [
        "Una vez al día antes de dormir",
        "Cada 2 horas o 100 millas (lo que ocurra primero), y cada vez que se estacione el vehículo",
        "Cada 500 millas"
      ],
      answerText: "Cada 2 horas o 100 millas (lo que ocurra primero), y cada vez que se estacione el vehículo",
      explanation: "Las regulaciones exigen inspeccionar los neumáticos de un vehículo con letreros que tenga llantas dobles cada 2 horas o 100 millas, lo que sea menor, y en cada parada."
    },
    102: {
      question: "¿Qué debe hacer un conductor si descubre un neumático sobrecalentado en un vehículo de materiales peligrosos?",
      choices: [
        "Seguir conduciendo a alta velocidad para que el flujo de aire lo enfríe",
        "Verter combustible diésel sobre el neumático",
        "Estacionarse en un lugar seguro y retirar el neumático sobrecalentado o esperar hasta que se enfríe por completo; nunca siga conduciendo con un neumático sobrecalentado"
      ],
      answerText: "Estacionarse en un lugar seguro y retirar el neumático sobrecalentado o esperar hasta que se enfríe por completo; nunca siga conduciendo con un neumático sobrecalentado",
      explanation: "Un neumático sobrecalentado puede incendiarse por sí solo. Nunca siga conduciendo: deténgase en un lugar seguro y retire el neumático o espere hasta que se haya enfriado por completo."
    },
    103: {
      question: "¿Qué debe hacer un conductor si descubre que uno de los neumáticos dobles de un vehículo de materiales peligrosos está desinflado o pierde aire?",
      choices: [
        "Reparar o reemplazar el neumático antes de continuar, o conducir despacio únicamente hasta el lugar seguro de reparación más cercano",
        "Continuar hasta el destino final aunque falten 100 millas",
        "Desinflar el neumático contiguo para que ambos queden iguales"
      ],
      answerText: "Reparar o reemplazar el neumático antes de continuar, o conducir despacio únicamente hasta el lugar seguro de reparación más cercano",
      explanation: "No continúe conduciendo un vehículo de materiales peligrosos con un neumático desinflado o con fuga; solo puede conducir hasta el lugar seguro más cercano para repararlo o reemplazarlo sin arriesgarse a un incendio en el neumático."
    },
    104: {
      question: "¿Qué debe hacer un conductor mientras carga combustible en un vehículo con letreros de materiales peligrosos?",
      choices: [
        "Dejar el motor encendido y entrar a la tienda",
        "Apagar el motor y mantener a una persona controlando la boquilla de combustible en todo momento durante la carga",
        "Trabar el seguro automático de la boquilla y caminar hacia la parte trasera del camión"
      ],
      answerText: "Apagar el motor y mantener a una persona controlando la boquilla de combustible en todo momento durante la carga",
      explanation: "Al cargar combustible en un vehículo con letreros de materiales peligrosos, apague siempre el motor y mantenga a alguien controlando la boquilla de combustible en todo momento; nunca la deje desatendida."
    },
    105: {
      question: "¿Qué dispositivo está estrictamente prohibido para revisar el nivel de líquido o gas inflamable dentro de un tanque?",
      choices: [
        "Una linterna a prueba de explosiones",
        "Un medidor de nivel externo",
        "Fósforos, encendedores o una linterna común que pueda producir una chispa"
      ],
      answerText: "Fósforos, encendedores o una linterna común que pueda producir una chispa",
      explanation: "Nunca acerque llamas abiertas ni dispositivos eléctricos que no sean a prueba de explosiones a las aberturas de tanques que contengan materiales inflamables."
    },
    106: {
      question: "¿A qué distancia del riel más cercano debe detenerse un vehículo con letreros de materiales peligrosos antes de cruzar las vías del tren?",
      choices: [
        "De 15 a 50 pies del riel más cercano",
        "De 5 a 10 pies del riel más cercano",
        "De 100 a 150 pies del riel más cercano"
      ],
      answerText: "De 15 a 50 pies del riel más cercano",
      explanation: "Todo vehículo con letreros de materiales peligrosos —incluidos los camiones cisterna vacíos que aún requieren letreros— debe detenerse entre 15 y 50 pies del riel más cercano."
    },
    107: {
      question: "¿Está obligado un camión que transporta materiales peligrosos a detenerse en los cruces ferroviarios si NO requiere letreros (p. ej., si lleva solo 200 libras de un material de la Tabla 2)?",
      choices: [
        "Sí, siempre que lleve aunque sea 1 libra de material peligroso a bordo",
        "No, no según la regla de letreros (a menos que sea un autobús de pasajeros, transporte cloro regulado o una señal exija detenerse)",
        "Únicamente los sábados y domingos"
      ],
      answerText: "No, no según la regla de letreros (a menos que sea un autobús de pasajeros, transporte cloro regulado o una señal exija detenerse)",
      explanation: "La regla de parada en cruces ferroviarios por materiales peligrosos se aplica a los vehículos que deben llevar letreros (así como a ciertas cargas de cloro o tanques de carga)."
    },
    108: {
      question: "¿Cómo deben colocarse los dispositivos de advertencia cuando un vehículo de materiales peligrosos se avería al costado del camino durante la noche?",
      choices: [
        "Dejar encendida la luz interior de la cabina es suficiente",
        "Encender bengalas con llama alrededor de todo el camión",
        "Colocar 3 triángulos reflectantes (a 10 pies, a 100 pies detrás y a 100 pies adelante en una carretera de dos carriles); nunca use bengalas con llama si transporta inflamables o explosivos"
      ],
      answerText: "Colocar 3 triángulos reflectantes (a 10 pies, a 100 pies detrás y a 100 pies adelante en una carretera de dos carriles); nunca use bengalas con llama si transporta inflamables o explosivos",
      explanation: "Coloque 3 triángulos reflectantes a las distancias reglamentarias (10 pies, 100 pies y 100 pies en carreteras de dos carriles, o 10/100/200 pies detrás en carreteras de un solo sentido o divididas) y evite llamas abiertas."
    },
    109: {
      question: "¿Cuál es la práctica adecuada al conducir un vehículo de materiales peligrosos cerca de túneles en California?",
      choices: [
        "Estar atento a las señales de restricción o prohibición de materiales peligrosos y seguir las rutas alternas legalmente designadas",
        "Conducir por cualquier túnel siempre que las luces delanteras estén encendidas",
        "Apagar el motor y dejar rodar el vehículo por el túnel"
      ],
      answerText: "Estar atento a las señales de restricción o prohibición de materiales peligrosos y seguir las rutas alternas legalmente designadas",
      explanation: "Los vehículos con letreros suelen tener prohibido el paso por túneles principales y zonas densamente pobladas; los conductores deben verificar de antemano las rutas autorizadas para materiales peligrosos."
    },
    110: {
      question: "¿Por qué debe revisar la presión de los neumáticos con un manómetro además de inspeccionarlos visualmente?",
      choices: [
        "Porque la ley exige enviar diariamente por correo electrónico fotos del manómetro al DMV",
        "Porque un neumático con poca presión o fuga —especialmente una llanta doble interior— puede no verse desinflado a simple vista y puede sobrecalentarse e incendiarse",
        "Para aumentar la capacidad de carga del vehículo"
      ],
      answerText: "Porque un neumático con poca presión o fuga —especialmente una llanta doble interior— puede no verse desinflado a simple vista y puede sobrecalentarse e incendiarse",
      explanation: "Usar un manómetro de presión de neumáticos detecta con precisión la baja presión que las revisiones visuales pasan por alto, evitando reventones e incendios de neumáticos por acumulación de calor."
    },
    111: {
      question: "En caso de un choque y derrame de materiales peligrosos, ¿cuál es la primera prioridad del conductor?",
      choices: [
        "Recoger de inmediato los paquetes derramados con las manos descubiertas",
        "Alejarse conduciendo del lugar lo más rápido posible",
        "Proteger la vida humana: mantenerse contra el viento y bien alejado del derrame, y mantener a otras personas fuera del área"
      ],
      answerText: "Proteger la vida humana: mantenerse contra el viento y bien alejado del derrame, y mantener a otras personas fuera del área",
      explanation: "Muévase contra el viento a una distancia segura, evite inhalar o tocar los materiales derramados y mantenga a los transeúntes alejados de la zona de peligro."
    },
    112: {
      question: "¿Qué debe hacer un conductor si un incendio alcanza la carga de un vehículo que transporta Explosivos (Clase 1)?",
      choices: [
        "Nunca intente combatir el incendio; evacue de inmediato a todas las personas del área y llame a los bomberos/servicios de emergencia",
        "Intentar apagarlo usando el extintor pequeño de la cabina",
        "Conducir el camión hacia un río"
      ],
      answerText: "Nunca intente combatir el incendio; evacue de inmediato a todas las personas del área y llame a los bomberos/servicios de emergencia",
      explanation: "Si el fuego alcanza una carga de explosivos, nunca intente apagarlo usted mismo debido al riesgo extremo de explosión; evacue a todos de inmediato y llame al 911."
    },
    113: {
      question: "¿En cuál de las siguientes situaciones NUNCA debe usar agua para combatir un incendio?",
      choices: [
        "Un incendio de pasto seco al costado del camino",
        "Un incendio que involucre materiales de la Clase 4.3 (Peligrosos al mojarse), aceites/líquidos inflamables o equipo eléctrico energizado",
        "Un incendio de cajas de cartón vacías"
      ],
      answerText: "Un incendio que involucre materiales de la Clase 4.3 (Peligrosos al mojarse), aceites/líquidos inflamables o equipo eléctrico energizado",
      explanation: "El agua reacciona violentamente con los materiales de la Clase 4.3 (liberando gases inflamables o explosivos), propaga incendios de líquidos inflamables y conduce la electricidad."
    },
    114: {
      question: "Al llamar al 911 o a las autoridades de respuesta a emergencias por un derrame, ¿qué información de los documentos de embarque debe proporcionar?",
      choices: [
        "El número de licencia de conducir del destinatario",
        "Solo la marca y el color del camión",
        "El Nombre apropiado de embarque, el Número de identificación UN/NA, la Clase de peligro y la cantidad aproximada derramada"
      ],
      answerText: "El Nombre apropiado de embarque, el Número de identificación UN/NA, la Clase de peligro y la cantidad aproximada derramada",
      explanation: "Los servicios de emergencia necesitan el Nombre apropiado de embarque, el número UN/NA, la Clase de peligro y los detalles del derrame para planificar el combate de incendios y la evacuación de forma segura."
    },
    115: {
      question: "Una liberación de materiales peligrosos que cause una muerte, lesión grave, evacuación pública o el cierre de una carretera durante 1 hora o más debe notificarse de inmediato a qué agencia?",
      choices: [
        "El Centro Nacional de Respuesta (NRC)",
        "La Asociación de Comerciantes Minoristas de California",
        "El Servicio de Impuestos Internos (IRS)"
      ],
      answerText: "El Centro Nacional de Respuesta (NRC)",
      explanation: "Los incidentes graves de materiales peligrosos que cumplen con los criterios de reporte del DOT requieren notificación telefónica inmediata al Centro Nacional de Respuesta (NRC), seguida de un informe por escrito."
    },
    116: {
      question: "Si bolsas de productos químicos peligrosos en polvo o sólidos se derraman sobre la calzada sin que haya incendio, ¿qué debe hacer el conductor?",
      choices: [
        "Barrer el producto químico derramado hacia un desagüe pluvial",
        "Notificar a las autoridades y especialistas en materiales peligrosos, evitar caminar sobre el material o tocarlo, y evitar que el tráfico pase por encima y lo disperse",
        "Dejarlo allí y marcharse sin avisar a nadie"
      ],
      answerText: "Notificar a las autoridades y especialistas en materiales peligrosos, evitar caminar sobre el material o tocarlo, y evitar que el tráfico pase por encima y lo disperse",
      explanation: "Nunca lave ni barra materiales peligrosos hacia los desagües pluviales ni los toque directamente; aísle el área y espere al personal calificado de respuesta a materiales peligrosos."
    },
    117: {
      question: "Al utilizar la Guía de Respuesta en Caso de Emergencia (ERG) para encontrar los procedimientos de emergencia para un químico derramado, ¿cómo puede buscarlo?",
      choices: [
        "Por el número de matrícula del camión",
        "Por el código postal del lugar del choque",
        "Por el Número de identificación UN/NA de 4 dígitos (páginas con borde amarillo) o por el nombre del material (páginas con borde azul)"
      ],
      answerText: "Por el Número de identificación UN/NA de 4 dígitos (páginas con borde amarillo) o por el nombre del material (páginas con borde azul)",
      explanation: "La ERG clasifica los materiales por su número UN/NA de 4 dígitos (páginas amarillas) o por su nombre (páginas azules), dirigiéndolo a las guías de respuesta naranjas y a las tablas verdes de distancias de evacuación."
    },
    118: {
      question: "Cuando ocurre un incendio en un neumático de un vehículo de materiales peligrosos, ¿qué es más eficaz y seguro que depender únicamente de un extintor de polvo químico seco?",
      choices: [
        "Aplicar grandes cantidades de agua para enfriar el neumático (si el fuego no ha alcanzado carga reactiva al agua) o sofocarlo con tierra o arena",
        "Acelerar por la autopista para que el viento apague el fuego",
        "Abrir las puertas de carga para ver si el fuego se ha propagado"
      ],
      answerText: "Aplicar grandes cantidades de agua para enfriar el neumático (si el fuego no ha alcanzado carga reactiva al agua) o sofocarlo con tierra o arena",
      explanation: "Los incendios en neumáticos vuelven a encenderse con facilidad; enfriar el neumático con abundante agua (siempre que no haya materiales de la Clase 4.3 involucrados) o cubrirlo con tierra es el método más eficaz."
    },
    119: {
      question: "Si un vehículo de materiales peligrosos choca y el conductor queda inconsciente, ¿cómo identificarán los socorristas qué sustancias químicas hay a bordo?",
      choices: [
        "Adivinando por el olor del humo",
        "Leyendo los letreros (placards) en los cuatro lados del vehículo y los documentos de embarque en el bolsillo de la puerta o sobre el asiento del conductor",
        "Llamando a la compañía de seguros del vehículo"
      ],
      answerText: "Leyendo los letreros (placards) en los cuatro lados del vehículo y los documentos de embarque en el bolsillo de la puerta o sobre el asiento del conductor",
      explanation: "Precisamente por eso las regulaciones exigen letreros en los cuatro lados y que los documentos de embarque se mantengan al alcance inmediato o sobre el asiento del conductor."
    },
    120: {
      question: "¿Qué debe hacer si observa humo o vapores de color inusual saliendo de un camión de materiales peligrosos?",
      choices: [
        "Acercarse y oler los vapores para identificar la sustancia",
        "Encender un encendedor para comprobar la dirección del viento",
        "Evitar inhalar los vapores y desplazarse de inmediato contra el viento y hacia un terreno más elevado"
      ],
      answerText: "Evitar inhalar los vapores y desplazarse de inmediato contra el viento y hacia un terreno más elevado",
      explanation: "Muchos vapores químicos tóxicos son más pesados que el aire y se acumulan en zonas bajas; muévase siempre contra el viento y cuesta arriba."
    },
    121: {
      question: "¿Cuál es el límite máximo de velocidad según la ley de California para camiones con 3 o más ejes o cualquier vehículo que remolque un tráiler en una carretera?",
      choices: [
        "55 mph (a menos que opere un autobús sin remolque donde se publiquen límites más altos)",
        "75 mph",
        "80 mph"
      ],
      answerText: "55 mph (a menos que opere un autobús sin remolque donde se publiquen límites más altos)",
      explanation: "En California, los vehículos con 3 o más ejes y cualquier vehículo que remolque un tráiler tienen un límite de 55 mph; los autobuses sin remolque siguen el límite publicado (generalmente hasta 65–70 mph)."
    },
    122: {
      question: "En una carretera de varios carriles en California, ¿qué carril debe usar un vehículo sujeto al límite de velocidad de 55 mph?",
      choices: [
        "El carril del extremo izquierdo en todo momento",
        "El carril del extremo derecho (o el carril inmediatamente a su izquierda al adelantar o según indiquen las señales)",
        "Cualquier carril que el conductor prefiera"
      ],
      answerText: "El carril del extremo derecho (o el carril inmediatamente a su izquierda al adelantar o según indiquen las señales)",
      explanation: "Los vehículos sujetos al límite de 55 mph en California deben circular por el carril derecho, o usar el segundo carril desde la derecha para adelantar en carreteras de 4 o más carriles."
    },
    123: {
      question: "¿Cuál es la distancia mínima segura de seguimiento para un CMV grande o un autobús en condiciones normales de la carretera?",
      choices: [
        "Siempre 2 segundos independientemente de la longitud del vehículo",
        "0.5 segundos",
        "1 segundo por cada 10 pies de longitud del vehículo (más 1 segundo adicional a velocidades superiores a 40 mph)"
      ],
      answerText: "1 segundo por cada 10 pies de longitud del vehículo (más 1 segundo adicional a velocidades superiores a 40 mph)",
      explanation: "La fórmula de distancia de seguimiento para CMV es de 1 segundo por cada 10 pies de longitud del vehículo, más 1 segundo adicional por encima de 40 mph (y el doble de esa distancia en carreteras resbaladizas)."
    },
    124: {
      question: "¿Qué tan adelante debe mirar un conductor de CMV (búsqueda visual) al conducir en la ciudad y en la carretera?",
      choices: [
        "De 12 a 15 segundos hacia adelante (aproximadamente 1 cuadra en la ciudad o 1/4 de milla en la carretera)",
        "Solo 10 pies delante del parachoques",
        "Solo las luces de freno del vehículo directamente adelante"
      ],
      answerText: "De 12 a 15 segundos hacia adelante (aproximadamente 1 cuadra en la ciudad o 1/4 de milla en la carretera)",
      explanation: "Mirar de 12 a 15 segundos hacia adelante permite al conductor de CMV detectar peligros con anticipación y planificar ajustes suaves de velocidad o carril."
    },
    125: {
      question: "¿Por qué los conductores de CMV deben dejar una distancia de frenado mucho mayor que los conductores de automóviles?",
      choices: [
        "Porque los frenos comerciales siempre funcionan 10 veces más lento",
        "Porque los vehículos más pesados requieren mucha mayor fuerza y distancia de frenado para detenerse (y los vehículos con frenos de aire también tienen retardo de frenado)",
        "Porque los pasajeros prefieren frenadas lentas"
      ],
      answerText: "Porque los vehículos más pesados requieren mucha mayor fuerza y distancia de frenado para detenerse (y los vehículos con frenos de aire también tienen retardo de frenado)",
      explanation: "Un mayor peso vehicular implica mayor energía cinética, lo que exige distancias de frenado significativamente más largas."
    },
    126: {
      question: "¿Qué debe hacer un conductor de CMV antes de cambiar de carril?",
      choices: [
        "Girar primero hacia el siguiente carril y luego encender la luz direccional",
        "Tocar la bocina y meterse de inmediato",
        "Señalizar con anticipación, revisar ambos espejos laterales y los puntos ciegos, y cambiar de carril lenta y suavemente"
      ],
      answerText: "Señalizar con anticipación, revisar ambos espejos laterales y los puntos ciegos, y cambiar de carril lenta y suavemente",
      explanation: "Señalice siempre con suficiente anticipación, verifique que los espejos y puntos ciegos estén despejados y desplácese suavemente al carril contiguo."
    },
    127: {
      question: "Cuando un CMV se avería cerca de una curva o la cima de una colina donde la visibilidad está obstruida, ¿qué tan atrás puede ser necesario colocar un triángulo reflectante de advertencia?",
      choices: [
        "Hasta a 500 pies de distancia para que los conductores que se aproximan lo vean antes de llegar a la curva o cima de la colina",
        "A 1 pie detrás del parachoques trasero",
        "No se necesitan triángulos de advertencia"
      ],
      answerText: "Hasta a 500 pies de distancia para que los conductores que se aproximan lo vean antes de llegar a la curva o cima de la colina",
      explanation: "Si su vehículo se detiene más allá de una colina o curva, coloque un triángulo de advertencia entre 100 y 500 pies atrás para que los conductores que se aproximan tengan aviso suficiente antes de la obstrucción."
    },
    128: {
      question: "¿Qué afirmación es verdadera al conducir un autobús o camión debajo de un paso elevado con una señal de altura libre baja?",
      choices: [
        "Confiar al 100% en el número publicado sin precaución",
        "Las alturas publicadas pueden ser inexactas debido a repavimentación o nieve compactada; si no está seguro, deténgase y verifique",
        "Siempre podrá pasar si reduce la velocidad a 5 mph"
      ],
      answerText: "Las alturas publicadas pueden ser inexactas debido a repavimentación o nieve compactada; si no está seguro, deténgase y verifique",
      explanation: "La repavimentación o acumulación de nieve puede reducir la altura real por debajo de la indicada. Conozca siempre la altura de su vehículo y deténgase a comprobar si el espacio parece justo."
    },
    129: {
      question: "¿Cuál es la consecuencia de usar un teléfono celular de mano o enviar mensajes de texto mientras se opera un CMV?",
      choices: [
        "Está permitido siempre que esté detenido en un semáforo en rojo",
        "Está permitido para enviar mensajes de texto cortos",
        "Está prohibido por la ley federal (FMCSA) y la ley de California, y conlleva fuertes multas y posible descalificación de la CDL"
      ],
      answerText: "Está prohibido por la ley federal (FMCSA) y la ley de California, y conlleva fuertes multas y posible descalificación de la CDL",
      explanation: "Las leyes de la FMCSA y de California prohíben estrictamente enviar mensajes de texto y usar un teléfono celular de mano mientras se conduce un CMV, incluso al estar detenido temporalmente en el tráfico o en un semáforo en rojo."
    },
    130: {
      question: "¿Qué sucede si un titular de CDL es condenado por 2 infracciones graves de tráfico (como exceder el límite en 15 mph o más o hacer cambios de carril erráticos) en un período de 3 años?",
      choices: [
        "Descalificación de la CDL por al menos 60 días",
        "Un descuento en las tarifas de renovación de la licencia",
        "Ningún efecto en los privilegios de la CDL"
      ],
      answerText: "Descalificación de la CDL por al menos 60 días",
      explanation: "Dos infracciones graves de tráfico en 3 años resultan en una descalificación de la CDL de al menos 60 días (y 3 infracciones en 3 años resultan en una descalificación de 120 días)."
    },
    131: {
      question: "Cuando comienza a llover, ¿cuándo suele estar más resbaladiza la superficie de la carretera?",
      choices: [
        "Después de 3 horas de lluvia intensa continua",
        "Durante los primeros 10 a 15 minutos de lluvia, cuando el agua se mezcla con el aceite y el polvo en el pavimento",
        "Una vez que la carretera se ha secado por completo"
      ],
      answerText: "Durante los primeros 10 a 15 minutos de lluvia, cuando el agua se mezcla con el aceite y el polvo en el pavimento",
      explanation: "La lluvia recién comenzada levanta el aceite y la suciedad a la superficie, creando una película extremadamente resbaladiza durante los primeros 10 a 15 minutos; reduzca la velocidad de inmediato."
    },
    132: {
      question: "¿A qué velocidad aproximada puede comenzar el hidroplaneo (hydroplaning) cuando hay agua estancada en la calzada?",
      choices: [
        "Solo por encima de 90 mph",
        "Solo cuando el vehículo está estacionado",
        "Alrededor de 30 mph o más"
      ],
      answerText: "Alrededor de 30 mph o más",
      explanation: "El hidroplaneo puede ocurrir a velocidades tan bajas como 30 mph cuando los neumáticos no logran desalojar el agua con suficiente rapidez, especialmente si la banda de rodamiento está desgastada."
    },
    133: {
      question: "¿Cuál es la manera correcta de usar las marchas y los frenos al descender una pendiente larga y pronunciada?",
      choices: [
        "Cambiar a una marcha baja antes de iniciar el descenso para usar el freno de motor y aplicar frenado intermitente (snub braking)",
        "Poner la transmisión en neutral y mantener el pie en el freno durante todo el descenso",
        "Usar la marcha más alta para bajar la colina lo más rápido posible"
      ],
      answerText: "Cambiar a una marcha baja antes de iniciar el descenso para usar el freno de motor y aplicar frenado intermitente (snub braking)",
      explanation: "Nunca baje una pendiente en neutral. Seleccione una marcha baja antes de descender y utilice el frenado intermitente (snub braking) para evitar el sobrecalentamiento y la pérdida de eficacia de los frenos."
    },
    134: {
      question: "¿Cómo se realiza la técnica de frenado intermitente ('snub braking') en una pendiente pronunciada?",
      choices: [
        "Presionar ligeramente el pedal del freno y mantenerlo presionado continuamente",
        "Aplicar los frenos con suficiente firmeza para sentir una desaceleración clara, reducir la velocidad a unas 5 mph por debajo de su velocidad segura, soltar para dejar enfriar los frenos y repetir cuando aumente la velocidad",
        "Accionar el freno de estacionamiento mientras el vehículo está en movimiento"
      ],
      answerText: "Aplicar los frenos con suficiente firmeza para sentir una desaceleración clara, reducir la velocidad a unas 5 mph por debajo de su velocidad segura, soltar para dejar enfriar los frenos y repetir cuando aumente la velocidad",
      explanation: "El frenado intermitente evita la pérdida de eficacia de los frenos (brake fade) al reducir la velocidad unas 5 mph por debajo de la velocidad segura y soltar el pedal para que los frenos se enfríen entre aplicaciones."
    },
    135: {
      question: "Si ocurre un derrape al frenar en un vehículo sin sistema ABS, ¿qué debe hacer el conductor?",
      choices: [
        "Mantener el pedal del freno presionado a fondo",
        "Girar bruscamente el volante en dirección opuesta",
        "Soltar los frenos de inmediato para que las ruedas vuelvan a girar y recuperen tracción, y luego dirigir el vehículo de nuevo a su trayectoria"
      ],
      answerText: "Soltar los frenos de inmediato para que las ruedas vuelvan a girar y recuperen tracción, y luego dirigir el vehículo de nuevo a su trayectoria",
      explanation: "En vehículos sin ABS, soltar los frenos desbloquea las ruedas para recuperar la tracción y el control de la dirección (en vehículos con ABS, mantenga una presión firme y constante en el freno)."
    },
    136: {
      question: "Después de conducir por charcos profundos o agua estancada, ¿qué debe hacer el conductor?",
      choices: [
        "Aplicar suavemente los frenos mientras conduce despacio para secar las balatas y comprobar la respuesta de frenado",
        "Acelerar de inmediato a velocidad máxima",
        "Evitar tocar los frenos durante las próximas 10 millas"
      ],
      answerText: "Aplicar suavemente los frenos mientras conduce despacio para secar las balatas y comprobar la respuesta de frenado",
      explanation: "Los frenos mojados pierden potencia de frenado; presionar ligeramente los frenos mientras circula despacio genera calor para secarlos y confirma que funcionan."
    },
    137: {
      question: "¿Qué luces delanteras debe usar al conducir con niebla densa?",
      choices: [
        "Luces altas para alumbrar lo más lejos posible",
        "Luces bajas y luces antiniebla (si el vehículo cuenta con ellas) para reducir el deslumbramiento",
        "Apagar todos los faros y encender únicamente la luz interior del techo"
      ],
      answerText: "Luces bajas y luces antiniebla (si el vehículo cuenta con ellas) para reducir el deslumbramiento",
      explanation: "Las luces altas se reflejan en las gotas de niebla hacia sus ojos, empeorando la visibilidad; utilice siempre las luces bajas."
    },
    138: {
      question: "¿Cuál es el peligro del 'hielo negro' (black ice) en las carreteras durante el invierno?",
      choices: [
        "Es asfalto derretido por el calor intenso",
        "Solo se forma en regiones desérticas",
        "Es una capa delgada y transparente de hielo que parece pavimento mojado y suele formarse en puentes y pasos elevados antes que en las carreteras comunes"
      ],
      answerText: "Es una capa delgada y transparente de hielo que parece pavimento mojado y suele formarse en puentes y pasos elevados antes que en las carreteras comunes",
      explanation: "Los puentes y pasos elevados se congelan más rápido que las carreteras comunes, lo que hace difícil detectar el hielo negro; reduzca la velocidad y observe si los vehículos adelante dejan de levantar rocío con sus llantas."
    },
    139: {
      question: "¿En cuánto como mínimo debe reducir su velocidad en carreteras cubiertas de nieve compactada o hielo?",
      choices: [
        "Al menos a la mitad (1/2) o más según las condiciones",
        "Solo en 2 mph",
        "Mantener la velocidad normal si el autobús va lleno de pasajeros"
      ],
      answerText: "Al menos a la mitad (1/2) o más según las condiciones",
      explanation: "Reduzca la velocidad en un tercio en carreteras mojadas y al menos a la mitad en nieve compactada (en hielo liso, reduzca al paso y deténgase en un lugar seguro lo antes posible)."
    },
    140: {
      question: "¿Cómo debe recuperarse si sus ruedas se salen del pavimento hacia un acotamiento más bajo (recuperación fuera de la calzada)?",
      choices: [
        "Girar bruscamente el volante de regreso al pavimento de inmediato a toda velocidad",
        "Sujetar firmemente el volante, soltar el acelerador, reducir la velocidad gradualmente sin frenar bruscamente y regresar suavemente al camino a baja velocidad",
        "Frenar a fondo mientras gira bruscamente"
      ],
      answerText: "Sujetar firmemente el volante, soltar el acelerador, reducir la velocidad gradualmente sin frenar bruscamente y regresar suavemente al camino a baja velocidad",
      explanation: "Regresar bruscamente a la calzada a velocidad de autopista puede provocar una volcadura; reduzca primero la velocidad suavemente antes de volver al pavimento."
    },
    141: {
      question: "Al abordar y transportar a un pasajero que utiliza silla de ruedas, ¿qué debe verificar el conductor?",
      choices: [
        "Dejar que el pasajero se sujete de un pasamanos sin trabar las ruedas",
        "Hacer que el pasajero se siente en el piso",
        "Asegurar la silla de ruedas en los 4 puntos de anclaje del piso y abrochar el cinturón de seguridad del pasajero"
      ],
      answerText: "Asegurar la silla de ruedas en los 4 puntos de anclaje del piso y abrochar el cinturón de seguridad del pasajero",
      explanation: "Trabe los frenos de la silla de ruedas, sujete firmemente los 4 amarres de anclaje al piso y abroche el cinturón de sujeción del ocupante."
    },
    142: {
      question: "Según las reglas federales de Horas de Servicio (HOS) para CMV que transportan pasajeros, ¿cuál es el tiempo máximo de conducción permitido después de 8 horas consecutivas fuera de servicio?",
      choices: [
        "Hasta 10 horas de conducción dentro de un período de servicio de 15 horas",
        "Hasta 14 horas de conducción",
        "Horas de conducción ilimitadas"
      ],
      answerText: "Hasta 10 horas de conducción dentro de un período de servicio de 15 horas",
      explanation: "Las reglas interestatales de HOS para transporte de pasajeros permiten un máximo de 10 horas de conducción dentro de una ventana de 15 horas en servicio después de 8 horas consecutivas fuera de servicio (las reglas intraestatales de California también imponen límites estrictos)."
    },
    143: {
      question: "Según las reglas federales de Horas de Servicio (HOS) para CMV que transportan carga (como camiones de materiales peligrosos), ¿cuál es el tiempo máximo de conducción permitido después de 10 horas consecutivas fuera de servicio?",
      choices: [
        "Hasta 16 horas de conducción",
        "Hasta 11 horas de conducción dentro de una ventana de servicio de 14 horas",
        "Hasta 6 horas de conducción"
      ],
      answerText: "Hasta 11 horas de conducción dentro de una ventana de servicio de 14 horas",
      explanation: "Los conductores interestatales de CMV de carga pueden conducir hasta 11 horas dentro de una ventana de servicio de 14 horas después de 10 horas consecutivas fuera de servicio (con un descanso obligatorio de 30 minutos tras 8 horas acumuladas de conducción)."
    },
    144: {
      question: "¿Cuál es la solución más segura si un conductor de autobús comienza a sentir sueño o fatiga mientras conduce?",
      choices: [
        "Abrir la ventanilla y subir el volumen de la música para aguantar",
        "Tomar café y conducir más rápido para llegar antes",
        "Detenerse en un lugar seguro para descansar/dormir, o relevarse con otro conductor"
      ],
      answerText: "Detenerse en un lugar seguro para descansar/dormir, o relevarse con otro conductor",
      explanation: "Nada sustituye al sueño. Si siente somnolencia, deténgase de inmediato en un lugar seguro para descansar."
    },
    145: {
      question: "Además del endoso de Pasajeros (P), ¿qué endoso se requiere para conducir un autobús escolar?",
      choices: [
        "El endoso de Autobús Escolar (S) más el Certificado Especial de Conductor requerido por California",
        "El endoso de Remolques Dobles/Triples (T)",
        "El endoso de Materiales Peligrosos (H)"
      ],
      answerText: "El endoso de Autobús Escolar (S) más el Certificado Especial de Conductor requerido por California",
      explanation: "Los conductores de autobuses escolares deben tener tanto el endoso de Pasajeros (P) como el de Autobús Escolar (S), junto con la capacitación y el certificado especial exigidos por California."
    },
    146: {
      question: "¿Qué debe hacer al acercarse a un autobús escolar detenido que muestra luces rojas intermitentes en una carretera sin camellón divisor?",
      choices: [
        "Reducir la velocidad y rebasar cuidadosamente al autobús",
        "Detenerse antes de llegar al autobús escolar y permanecer detenido hasta que las luces rojas dejen de parpadear y se retraiga el brazo de ALTO (STOP)",
        "Tocar la bocina para advertir a los niños y pasar de largo"
      ],
      answerText: "Detenerse antes de llegar al autobús escolar y permanecer detenido hasta que las luces rojas dejen de parpadear y se retraiga el brazo de ALTO (STOP)",
      explanation: "La ley exige que el tráfico en ambos sentidos se detenga ante un autobús escolar con luces rojas intermitentes en una carretera sin división física (salvo el tráfico en sentido contrario separado por un divisor físico/camellón)."
    },
    147: {
      question: "Antes de iniciar un viaje en autobús chárter, ¿qué información de seguridad debe compartir el conductor con los pasajeros?",
      choices: [
        "Los antecedentes personales del conductor",
        "El precio actual del combustible diésel",
        "La ubicación de las salidas de emergencia, cómo operarlas y los procedimientos de evacuación de emergencia"
      ],
      answerText: "La ubicación de las salidas de emergencia, cómo operarlas y los procedimientos de evacuación de emergencia",
      explanation: "Una orientación de seguridad previa al viaje sobre la ubicación y el uso de las salidas de emergencia ayuda a los pasajeros a evacuar rápidamente si ocurre una emergencia."
    },
    148: {
      question: "¿Qué debe hacer un conductor de autobús si un pasajero olvida pertenencias personales valiosas en el autobús?",
      choices: [
        "Resguardar los artículos y entregarlos a la oficina de Objetos Perdidos de la empresa según la política",
        "Venderlos o quedárselos para uso personal",
        "Arrojarlos por la ventanilla"
      ],
      answerText: "Resguardar los artículos y entregarlos a la oficina de Objetos Perdidos de la empresa según la política",
      explanation: "Las pertenencias olvidadas por los pasajeros deben entregarse al departamento de Objetos Perdidos del transportista para que puedan devolverse a su legítimo dueño."
    },
    149: {
      question: "¿En qué condiciones debe mantenerse el botiquín de primeros auxilios en un autobús de pasajeros?",
      choices: [
        "Cerrado con candado dentro del compartimento inferior de equipaje",
        "Completamente surtido, limpio, vigente (sin vencer) y guardado en un lugar de fácil acceso",
        "No se necesita botiquín de primeros auxilios en un autobús"
      ],
      answerText: "Completamente surtido, limpio, vigente (sin vencer) y guardado en un lugar de fácil acceso",
      explanation: "Los autobuses comerciales de pasajeros deben llevar un botiquín de primeros auxilios limpio, completo y de fácil acceso."
    },
    150: {
      question: "¿Cuál es el propósito de los límites de Horas de Servicio de 60 horas en 7 días y 70 horas en 8 días?",
      choices: [
        "Calcular los bonos anuales de los conductores",
        "Limitar el kilometraje de los neumáticos",
        "Prevenir la fatiga acumulada entre los conductores comerciales"
      ],
      answerText: "Prevenir la fatiga acumulada entre los conductores comerciales",
      explanation: "Las reglas de 60/70 horas limitan las horas acumuladas en servicio durante días consecutivos para prevenir la fatiga crónica del conductor y los choques relacionados con el cansancio."
    },
    151: {
      question: "Si su camión transporta un Gas inflamable (División 2.1), como propano, ¿de qué color es el letrero (placard) requerido?",
      choices: [
        "Rojo con un símbolo de llama y el número 2 (Flammable Gas)",
        "Verde (Non-Flammable Gas)",
        "Blanco con una calavera y tibias cruzadas"
      ],
      answerText: "Rojo con un símbolo de llama y el número 2 (Flammable Gas)",
      explanation: "La División 2.1 (Gas inflamable) requiere un letrero rojo con el símbolo de una llama y el número de clase de peligro 2 en la esquina inferior."
    },
    152: {
      question: "¿Cuál es la diferencia principal en cuanto a letreros entre la División 2.2 (Gas no inflamable) y la División 2.3 (Gas venenoso)?",
      choices: [
        "Ninguna de las dos divisiones requiere letreros",
        "La División 2.2 está en la Tabla 2 (letrero a partir de 1,001 libras o más), mientras que la División 2.3 está en la Tabla 1 (letrero en cualquier cantidad)",
        "La División 2.2 lleva letrero solo al frente y la División 2.3 solo atrás"
      ],
      answerText: "La División 2.2 está en la Tabla 2 (letrero a partir de 1,001 libras o más), mientras que la División 2.3 está en la Tabla 1 (letrero en cualquier cantidad)",
      explanation: "El Gas venenoso (2.3) es extremadamente peligroso y pertenece a la Tabla 1 (cualquier cantidad), mientras que el Gas no inflamable (2.2) pertenece a la Tabla 2."
    },
    153: {
      question: "Al transportar cloro en un tanque de carga, ¿debe obedecer la regla de detenerse en los cruces ferroviarios?",
      choices: [
        "No, si circula a más de 45 mph",
        "Solo de noche",
        "Sí, siempre debe detenerse entre 15 y 50 pies antes del riel más cercano, ya sea cargado o vacío (si quedan residuos)"
      ],
      answerText: "Sí, siempre debe detenerse entre 15 y 50 pies antes del riel más cercano, ya sea cargado o vacío (si quedan residuos)",
      explanation: "Los tanques de carga que transportan cloro y todos los vehículos con letreros de materiales peligrosos siempre deben detenerse entre 15 y 50 pies de las vías del tren."
    },
    154: {
      question: "Debido a que los gases inflamables y los líquidos inflamables pueden acumular electricidad estática durante el trasvase, ¿qué debe hacerse antes de bombear?",
      choices: [
        "Conectar a tierra y enlazar eléctricamente (ground and bond) el tanque y el vehículo entre sí para evitar chispas estáticas",
        "Rociar solución limpiadora sobre la boquilla",
        "Dejar abiertas de par en par las puertas de la cabina"
      ],
      answerText: "Conectar a tierra y enlazar eléctricamente (ground and bond) el tanque y el vehículo entre sí para evitar chispas estáticas",
      explanation: "El enlace y la puesta a tierra adecuados igualan la carga eléctrica y previenen chispas estáticas al trasvasar líquidos inflamables (Clase 3)."
    },
    155: {
      question: "¿Qué afirmación describe los materiales de la División 4.2 (Combustión espontánea)?",
      choices: [
        "Materiales que son los mejores agentes extintores de incendios",
        "Materiales que pueden encenderse por sí solos al entrar en contacto con el aire o por autocalentamiento sin una chispa externa",
        "Materiales que permanecen congelados todo el tiempo"
      ],
      answerText: "Materiales que pueden encenderse por sí solos al entrar en contacto con el aire o por autocalentamiento sin una chispa externa",
      explanation: "La División 4.2 abarca materiales de combustión espontánea (como el fósforo blanco y ciertos carbones activados), que deben mantenerse herméticamente sellados."
    },
    156: {
      question: "¿Para qué clase o división de peligro se utiliza un letrero azul con el símbolo de una llama y el texto 'DANGEROUS WHEN WET' (PELIGROSO AL MOJARSE)?",
      choices: [
        "Clase 3",
        "Clase 8",
        "División 4.3 (en la Tabla 1; requiere letreros en cualquier cantidad)"
      ],
      answerText: "División 4.3 (en la Tabla 1; requiere letreros en cualquier cantidad)",
      explanation: "La División 4.3 (Peligroso al mojarse) utiliza un letrero azul y es un material de la Tabla 1 que requiere letreros en cualquier cantidad."
    },
    157: {
      question: "¿Qué precaución debe tomarse respecto a la expansión del líquido al cargar un tanque con Líquidos inflamables (Clase 3)?",
      choices: [
        "Nunca llene el tanque al 100% de su capacidad; deje suficiente espacio libre (outage/ullage) para la expansión del líquido cuando aumente la temperatura",
        "Llene siempre el tanque hasta que se desborde por la tapa superior",
        "Congele el líquido antes del transporte"
      ],
      answerText: "Nunca llene el tanque al 100% de su capacidad; deje suficiente espacio libre (outage/ullage) para la expansión del líquido cuando aumente la temperatura",
      explanation: "Los líquidos se expanden al aumentar la temperatura; dejar espacio libre de expansión (outage) evita la ruptura del tanque o el desbordamiento por las válvulas de alivio."
    },
    158: {
      question: "¿Cómo es el letrero (placard) para la División 4.1 (Sólido inflamable)?",
      choices: [
        "Fondo verde sólido",
        "Franjas verticales rojas y blancas con un símbolo de llama y el número 4",
        "Fondo amarillo y negro"
      ],
      answerText: "Franjas verticales rojas y blancas con un símbolo de llama y el número 4",
      explanation: "La División 4.1 (Sólido inflamable) utiliza franjas verticales rojas y blancas; la División 4.2 es blanca arriba y roja abajo; y la División 4.3 es azul sólido."
    },
    159: {
      question: "Si un vehículo que transporta Líquidos inflamables (Clase 3) presenta una fuga y existe riesgo de chispas del escape o del motor, ¿qué debe hacer el conductor?",
      choices: [
        "Acelerar el motor para dispersar los vapores",
        "Encender las luces altas para inspeccionar la fuga",
        "Apagar de inmediato el motor y el interruptor maestro y evacuar lejos del área de vapores"
      ],
      answerText: "Apagar de inmediato el motor y el interruptor maestro y evacuar lejos del área de vapores",
      explanation: "Elimine de inmediato las fuentes de ignición apagando el motor y mantenga a todas las personas alejadas de los vapores inflamables."
    },
    160: {
      question: "¿Qué requiere especial cuidado al transportar gases comprimidos (Clase 2) dentro de una camioneta o furgón cerrado?",
      choices: [
        "Una ventilación adecuada, porque una fuga de gas en un espacio cerrado puede acumularse hasta niveles explosivos o desplazar el oxígeno",
        "Sellar todas las rejillas de ventilación con cinta adhesiva",
        "Amarrar los cilindros de gas sobre el techo del vehículo"
      ],
      answerText: "Una ventilación adecuada, porque una fuga de gas en un espacio cerrado puede acumularse hasta niveles explosivos o desplazar el oxígeno",
      explanation: "Transportar cilindros de gas en un compartimento de carga cerrado exige vigilar posibles fugas y ventilar adecuadamente antes de abrir o entrar."
    },
    161: {
      question: "¿Por qué son especialmente peligrosos los Oxidantes (División 5.1) cerca de materiales inflamables?",
      choices: [
        "Porque los oxidantes bajan la temperatura hasta congelar la carga",
        "Porque los oxidantes liberan oxígeno, haciendo que los incendios ardan con mucha mayor intensidad y rapidez incluso en espacios confinados",
        "Porque los oxidantes producen ruidos fuertes"
      ],
      answerText: "Porque los oxidantes liberan oxígeno, haciendo que los incendios ardan con mucha mayor intensidad y rapidez incluso en espacios confinados",
      explanation: "Los oxidantes no siempre son combustibles por sí mismos, pero suministran oxígeno que acelera e intensifica drásticamente los incendios en materiales cercanos."
    },
    162: {
      question: "¿En qué tabla de letreros (placards) se encuentran ciertos Peróxidos orgánicos (División 5.2) con 'Temperatura controlada'?",
      choices: [
        "No se requiere ningún letrero",
        "Tabla 2 (letrero solo por encima de 5,000 libras)",
        "Tabla 1 (deben llevar letreros en cualquier cantidad)"
      ],
      answerText: "Tabla 1 (deben llevar letreros en cualquier cantidad)",
      explanation: "El Peróxido orgánico (División 5.2), Tipo B, líquido o sólido, con temperatura controlada, es un material de la Tabla 1 que requiere letreros en cualquier cantidad."
    },
    163: {
      question: "¿Cómo debe señalizarse con letreros un vehículo que transporta un material con Peligro de Inhalación Venenosa (PIH) de la División 6.1?",
      choices: [
        "Es un material de la Tabla 1 y debe exhibir el letrero de Peligro de Inhalación Venenosa (Poison Inhalation Hazard) en cualquier cantidad",
        "Los letreros solo son obligatorios a partir de 1,001 libras o más",
        "Se puede sustituir por un letrero de Inflamable"
      ],
      answerText: "Es un material de la Tabla 1 y debe exhibir el letrero de Peligro de Inhalación Venenosa (Poison Inhalation Hazard) en cualquier cantidad",
      explanation: "Los materiales de la División 6.1 con Peligro de Inhalación Venenosa (PIH) y el Gas venenoso de la División 2.3 son materiales de la Tabla 1 que requieren su letrero específico en cualquier cantidad."
    },
    164: {
      question: "¿Qué nivel de paquetes Radiactivos (Clase 7) corresponde a la Tabla 1 y requiere letreros en cualquier cantidad?",
      choices: [
        "Radiactivo Blanco-I (White-I)",
        "Radiactivo Amarillo-III (Yellow-III) (y materiales fisionables / de Cantidad Controlada en Ruta de Carretera)",
        "Ningún paquete radiactivo requiere letreros"
      ],
      answerText: "Radiactivo Amarillo-III (Yellow-III) (y materiales fisionables / de Cantidad Controlada en Ruta de Carretera)",
      explanation: "Los paquetes con la etiqueta Radiactivo Amarillo-III tienen el nivel más alto de radiación superficial de las tres categorías y requieren letreros de la Tabla 1 en cualquier cantidad."
    },
    165: {
      question: "¿Qué precaución debe seguirse al cargar y estibar paquetes Radiactivos (Clase 7)?",
      choices: [
        "Colocarlos directamente debajo del asiento del conductor para mayor seguridad",
        "Retirar el blindaje de plomo para ahorrar peso",
        "Mantener las distancias de separación requeridas respecto a personas (conductores/pasajeros) y película fotográfica sin revelar según el Índice de Transporte (TI)"
      ],
      answerText: "Mantener las distancias de separación requeridas respecto a personas (conductores/pasajeros) y película fotográfica sin revelar según el Índice de Transporte (TI)",
      explanation: "Los paquetes radiactivos llevan un Índice de Transporte (TI) que determina las distancias mínimas de separación respecto a personas, animales y película sin revelar (el TI total en un vehículo que no es de uso exclusivo generalmente no puede exceder 50)."
    },
    166: {
      question: "¿Cuál es el peligro principal de los Corrosivos (Clase 8)?",
      choices: [
        "Pueden causar destrucción grave de tejidos vivos (piel/ojos) y corroer rápidamente metales (como la carrocería de los camiones)",
        "Emiten radiación gamma",
        "Magnetizan los objetos metálicos"
      ],
      answerText: "Pueden causar destrucción grave de tejidos vivos (piel/ojos) y corroer rápidamente metales (como la carrocería de los camiones)",
      explanation: "Los corrosivos de la Clase 8 (como el ácido sulfúrico, el ácido clorhídrico y el hidróxido de sodio) destruyen tejidos vivos y metales; su letrero es blanco arriba y negro abajo."
    },
    167: {
      question: "¿A qué Clase de Peligro pertenecen los envíos grandes de baterías automotrices húmedas de plomo-ácido?",
      choices: [
        "Clase 1 (Explosivo)",
        "Clase 8 (Corrosivo)",
        "Clase 7 (Radiactivo)"
      ],
      answerText: "Clase 8 (Corrosivo)",
      explanation: "El ácido de batería es un material corrosivo de la Clase 8."
    },
    168: {
      question: "Los materiales a temperatura elevada (como el asfalto fundido) transportados bajo la Clase 9 suelen llevar marcada qué palabra?",
      choices: [
        "'COLD' (FRÍO)",
        "'FOOD GRADE' (GRADO ALIMENTICIO)",
        "'HOT' (CALIENTE)"
      ],
      answerText: "'HOT' (CALIENTE)",
      explanation: "Los materiales a temperatura elevada (líquidos a 212°F/100°C o más, o sólidos a 464°F/240°C o más) pertenecen a la Clase 9 y deben exhibir la marca 'HOT'."
    },
    169: {
      question: "¿Qué afirmación es correcta respecto al transporte nacional por carretera en EE. UU. de materiales peligrosos de la Clase 9 (Misceláneos)?",
      choices: [
        "No se requiere un letrero de Clase 9 para el transporte nacional por carretera (aunque los envases a granel aún deben mostrar el número de identificación UN/NA)",
        "Se requiere un letrero de Clase 9 incluso por 1 onza",
        "Los materiales de la Clase 9 están completamente prohibidos en carreteras públicas"
      ],
      answerText: "No se requiere un letrero de Clase 9 para el transporte nacional por carretera (aunque los envases a granel aún deben mostrar el número de identificación UN/NA)",
      explanation: "Según las regulaciones del DOT, no se exigen letreros de Clase 9 para el transporte nacional, aunque los envases a granel aún requieren números de identificación UN/NA y siguen siendo obligatorios los documentos de embarque."
    },
    170: {
      question: "Si ocurre una pequeña fuga de una sustancia Corrosiva (Clase 8) en el piso de carga, ¿qué NUNCA debe hacer el conductor?",
      choices: [
        "Usar equipo de protección y seguir la guía ERG",
        "Limpiarla con las manos descubiertas",
        "Mantener alejadas a las personas y reportar el incidente"
      ],
      answerText: "Limpiarla con las manos descubiertas",
      explanation: "Nunca toque materiales corrosivos con las manos descubiertas, ya que pueden provocar quemaduras químicas graves."
    },
    171: {
      question: "¿Cuál es la sanción por una segunda condena por una infracción grave —como DUI (0.04% o más), abandonar la escena de un accidente o usar un CMV para cometer un delito grave?",
      choices: [
        "Una multa de $500 y permiso para seguir conduciendo",
        "Una suspensión de la licencia por 30 días",
        "Descalificación de por vida de la CDL"
      ],
      answerText: "Descalificación de por vida de la CDL",
      explanation: "Una segunda condena por cualquier infracción grave resulta en la descalificación de por vida de la CDL."
    },
    172: {
      question: "Según la ley de 'Consentimiento Implícito' (Implied Consent) de California, ¿qué sucede si un conductor de CMV se niega a someterse a una prueba química de alcohol o drogas cuando se lo solicita un oficial de la ley?",
      choices: [
        "Se trata igual que una condena por DUI, lo que resulta en una descalificación de la CDL de al menos 1 año (o 3 años si transportaba materiales peligrosos con letreros)",
        "No hay sanción porque es una decisión personal",
        "Solo se impone una multa de $50"
      ],
      answerText: "Se trata igual que una condena por DUI, lo que resulta en una descalificación de la CDL de al menos 1 año (o 3 años si transportaba materiales peligrosos con letreros)",
      explanation: "Negarse a una prueba de alcohol conlleva las mismas sanciones de descalificación de la CDL que dar un resultado de 0.04% de BAC o superior."
    },
    173: {
      question: "Si el privilegio de conducir de un titular de CDL es suspendido por un DUI (0.08% de BAC) mientras conducía un vehículo personal (no CMV), ¿afecta esto a su CDL?",
      choices: [
        "No, porque es una clase de licencia diferente",
        "Sí, descalifica directamente su CDL también (por 1 año en una primera infracción)",
        "Solo los fines de semana"
      ],
      answerText: "Sí, descalifica directamente su CDL también (por 1 año en una primera infracción)",
      explanation: "Las infracciones graves —como DUI o choque y fuga— cometidas en un vehículo personal no comercial también provocan la descalificación de la CDL."
    },
    174: {
      question: "¿Cuál es la consecuencia de tener un envase abierto de alcohol o cualquier bebida alcohólica que no figure como carga manifestada dentro de la cabina de un CMV?",
      choices: [
        "Está permitido siempre que el conductor no haya bebido",
        "Está permitido únicamente cuando está estacionado por la noche",
        "Es ilegal; el conductor será puesto Fuera de Servicio de inmediato durante 24 horas y recibirá una citación"
      ],
      answerText: "Es ilegal; el conductor será puesto Fuera de Servicio de inmediato durante 24 horas y recibirá una citación",
      explanation: "Tener alcohol en la cabina de un CMV (a menos que figure debidamente en el manifiesto de carga) es ilegal y conlleva una orden inmediata de Fuera de Servicio por 24 horas."
    },
    175: {
      question: "¿Cuál es la regla respecto a medicamentos recetados o de venta libre que causan somnolencia antes de operar un CMV?",
      choices: [
        "No opere un CMV si algún medicamento o sustancia afecta su capacidad de conducir con seguridad (a menos que un médico con licencia indique que no afectará la conducción segura)",
        "Se puede tomar cualquier medicamento siempre que tenga receta médica",
        "Puede tomar la mitad de la dosis"
      ],
      answerText: "No opere un CMV si algún medicamento o sustancia afecta su capacidad de conducir con seguridad (a menos que un médico con licencia indique que no afectará la conducción segura)",
      explanation: "Un conductor de CMV nunca debe conducir bajo la influencia de ningún medicamento o sustancia que disminuya su estado de alerta o su capacidad de conducir con seguridad."
    },
    176: {
      question: "¿Cuál es la sanción por violar una orden de Fuera de Servicio (Out-of-Service) mientras opera un autobús de pasajeros o un vehículo con letreros de materiales peligrosos?",
      choices: [
        "Solo una advertencia verbal",
        "Descalificación de la CDL de al menos 180 días hasta 2 años (y más por reincidencia), además de fuertes multas civiles",
        "Un punto agregado al historial de manejo"
      ],
      answerText: "Descalificación de la CDL de al menos 180 días hasta 2 años (y más por reincidencia), además de fuertes multas civiles",
      explanation: "Violar una orden de Fuera de Servicio conlleva una descalificación mínima de la CDL de 180 días —que aumenta a 2 a 5 años al transportar materiales peligrosos o pasajeros o en reincidencias— junto con multas considerables."
    },
    177: {
      question: "¿Qué debe hacer un titular del endoso de Materiales Peligrosos (H o X) si es condenado por un delito penal descalificante de la TSA?",
      choices: [
        "Seguir usando el endoso hasta que venza la licencia",
        "Cambiarse el nombre y volver a solicitarlo",
        "Reportar la condena y entregar el endoso de Materiales Peligrosos dentro del plazo exigido (la TSA revocará de inmediato el HME)"
      ],
      answerText: "Reportar la condena y entregar el endoso de Materiales Peligrosos dentro del plazo exigido (la TSA revocará de inmediato el HME)",
      explanation: "Los conductores condenados por un delito penal descalificante de la TSA (como terrorismo, traición, homicidio u otros delitos graves enumerados) deben entregar su endoso de Materiales Peligrosos, el cual es revocado por la TSA."
    },
    178: {
      question: "¿Qué etapas de pruebas se incluyen en las pruebas de sustancias controladas (drogas) del DOT para conductores con CDL?",
      choices: [
        "Preempleo, aleatorias, posteriores a un accidente, por sospecha razonable y de regreso al servicio/seguimiento",
        "Solo al solicitar la CDL por primera vez",
        "Solo para conductores menores de 21 años"
      ],
      answerText: "Preempleo, aleatorias, posteriores a un accidente, por sospecha razonable y de regreso al servicio/seguimiento",
      explanation: "Los conductores con CDL están sujetos a pruebas de drogas y alcohol del DOT en todas las etapas: preempleo, aleatorias, posteriores a un accidente, por sospecha razonable y de regreso al servicio."
    },
    179: {
      question: "¿Puede un conductor menor de 21 años obtener un endoso de Materiales Peligrosos u operar un CMV de pasajeros en el comercio interestatal?",
      choices: [
        "Sí, a partir de los 18 años",
        "No; la ley federal exige que los conductores tengan al menos 21 años para operar un CMV en el comercio interestatal y para obtener un endoso de Materiales Peligrosos en California",
        "Sí, a partir de los 16 años"
      ],
      answerText: "No; la ley federal exige que los conductores tengan al menos 21 años para operar un CMV en el comercio interestatal y para obtener un endoso de Materiales Peligrosos en California",
      explanation: "Debe tener al menos 21 años de edad para conducir un CMV en el comercio interestatal o para obtener un endoso de Materiales Peligrosos."
    },
    180: {
      question: "Si un titular de CDL de California es condenado por una infracción de tráfico en otro estado (condena fuera del estado), ¿la registrará California?",
      choices: [
        "No, porque ocurrió en otro estado",
        "Solo se registran las multas de estacionamiento",
        "Sí; las condenas fuera del estado se notifican a California y se agregan al historial de la CDL, y usted debe notificar a su empleador dentro de los 30 días"
      ],
      answerText: "Sí; las condenas fuera del estado se notifican a California y se agregan al historial de la CDL, y usted debe notificar a su empleador dentro de los 30 días",
      explanation: "Los titulares de CDL deben notificar a su empleador sobre cualquier condena de tráfico (excepto estacionamiento) dentro de los 30 días, y las condenas fuera del estado se transmiten al DMV de California."
    },
    181: {
      question: "Escenario: Conduce una camioneta de 18 pasajeros (incluido el conductor) y un pasajero coloca una maleta bloqueando la salida de emergencia trasera. ¿Qué debe hacer?",
      choices: [
        "No mover el vehículo hasta que la maleta se traslade a un área segura de almacenamiento y la salida de emergencia quede completamente despejada",
        "Empezar a conducir y mover la maleta al llegar al destino",
        "Pedirle al pasajero que se siente encima de la maleta"
      ],
      answerText: "No mover el vehículo hasta que la maleta se traslade a un área segura de almacenamiento y la salida de emergencia quede completamente despejada",
      explanation: "Las salidas de emergencia y los pasillos deben estar siempre completamente despejados antes de poner el vehículo en movimiento."
    },
    182: {
      question: "Escenario: Mientras conduce un autobús hacia un cruce ferroviario de doble vía, ve que termina de pasar un tren. ¿Qué debe hacer?",
      choices: [
        "Cruzar de inmediato porque el tren ya pasó",
        "Esperar hasta que el tren se aleje lo suficiente para ver claramente en ambas direcciones y confirmar que no se aproxima un segundo tren por la otra vía",
        "Avanzar hasta la primera vía y esperar allí para mirar"
      ],
      answerText: "Esperar hasta que el tren se aleje lo suficiente para ver claramente en ambas direcciones y confirmar que no se aproxima un segundo tren por la otra vía",
      explanation: "Esté siempre atento a un segundo tren oculto detrás del primero en cruces de múltiples vías; nunca avance hasta tener una vista despejada de todas las vías."
    },
    183: {
      question: "Escenario: Un pasajero le pide que lo deje bajar entre paradas en una curva ciega sin acotamiento. ¿Qué debe hacer?",
      choices: [
        "Detenerse de inmediato para complacer al pasajero",
        "Reducir la velocidad y dejar que el pasajero salte mientras el autobús sigue rodando",
        "Negarse cortésmente y continuar hasta un lugar seguro de parada con acotamiento y buena visibilidad antes de abrir la puerta"
      ],
      answerText: "Negarse cortésmente y continuar hasta un lugar seguro de parada con acotamiento y buena visibilidad antes de abrir la puerta",
      explanation: "La seguridad de los pasajeros siempre es lo primero; nunca deje bajar pasajeros en curvas ciegas ni donde no haya un área segura fuera de la calzada."
    },
    184: {
      question: "Escenario: Mientras conduce un autobús lleno subiendo una pendiente larga, se queda con poco combustible y se detiene en una estación de servicio. ¿Qué debe hacer?",
      choices: [
        "Pedir a los pasajeros que bajen del autobús y esperen en un área segura lejos de las bombas antes de cargar combustible (a menos que sea imposible bajarlos en una emergencia)",
        "Cargar combustible mientras los pasajeros permanecen a bordo fumando",
        "Cargar combustible dentro del garaje cerrado de la estación"
      ],
      answerText: "Pedir a los pasajeros que bajen del autobús y esperen en un área segura lejos de las bombas antes de cargar combustible (a menos que sea imposible bajarlos en una emergencia)",
      explanation: "Haga bajar a los pasajeros antes de cargar combustible siempre que sea posible, y nunca cargue combustible en un autobús dentro de un edificio cerrado con pasajeros a bordo."
    },
    185: {
      question: "Escenario: Mientras su autobús circula por la autopista, un pasajero se levanta y camina delante de la línea de pasajeros de pie para hablar con usted. ¿Qué debe hacer?",
      choices: [
        "Conversar normalmente e ignorar dónde está parado",
        "Pedirle al pasajero que regrese a su asiento o permanezca detrás de la línea de pasajeros de pie para mantener despejada su vista y su seguridad",
        "Frenar bruscamente para que caiga de vuelta en un asiento"
      ],
      answerText: "Pedirle al pasajero que regrese a su asiento o permanezca detrás de la línea de pasajeros de pie para mantener despejada su vista y su seguridad",
      explanation: "Los pasajeros deben permanecer detrás de la línea de pasajeros de pie mientras el autobús está en movimiento para no bloquear los espejos del conductor ni salir proyectados hacia adelante en una frenada brusca."
    },
    186: {
      question: "Escenario: Se inicia un pequeño incendio cerca de la rueda trasera de su autobús de pasajeros. ¿Cuál es la secuencia correcta de acciones?",
      choices: [
        "Apagar el fuego primero y bajar a los pasajeros después",
        "Seguir conduciendo para que el viento apague el fuego",
        "Detenerse en un lugar seguro lejos de edificios y gasolineras, evacuar de inmediato a todos los pasajeros bien lejos del autobús y luego llamar al 911 o combatir el fuego si es seguro"
      ],
      answerText: "Detenerse en un lugar seguro lejos de edificios y gasolineras, evacuar de inmediato a todos los pasajeros bien lejos del autobús y luego llamar al 911 o combatir el fuego si es seguro",
      explanation: "Evacuar a todos los pasajeros a una distancia segura del autobús es siempre la prioridad número uno en caso de incendio en un autobús."
    },
    187: {
      question: "Escenario: Conduce un autobús hacia un puente levadizo que no tiene señal de control de tráfico. ¿Qué debe hacer?",
      choices: [
        "Detenerse al menos 50 pies antes de la sección móvil del puente, verificar que el puente esté completamente cerrado y seguro, y luego cruzar",
        "Detenerse 10 pies antes del puente",
        "Cruzar de inmediato sin detenerse si la barrera está levantada"
      ],
      answerText: "Detenerse al menos 50 pies antes de la sección móvil del puente, verificar que el puente esté completamente cerrado y seguro, y luego cruzar",
      explanation: "En cualquier puente levadizo sin semáforo ni encargado, un autobús debe detenerse al menos 50 pies antes de la sección móvil."
    },
    188: {
      question: "Escenario: Se acerca a una intersección donde ramas bajas de árboles podrían raspar el techo de su autobús. ¿Qué debe hacer?",
      choices: [
        "Pasar directamente a través de las ramas porque el techo del autobús es resistente",
        "Evaluar la altura libre y los peligros —incluidos cables eléctricos ocultos— y evitarlos o cambiar de carril con seguridad",
        "Acelerar para pasar por debajo lo más rápido posible"
      ],
      answerText: "Evaluar la altura libre y los peligros —incluidos cables eléctricos ocultos— y evitarlos o cambiar de carril con seguridad",
      explanation: "Los autobuses son vehículos altos; vigile siempre las ramas bajas, señales y cables aéreos de servicios públicos que podrían dañar el autobús o electrocutar a los ocupantes."
    },
    189: {
      question: "Escenario: Un pasajero intenta abordar su autobús llevando un bidón de repuesto de 5 galones de gasolina. ¿Qué debe hacer?",
      choices: [
        "Permitirlo a bordo si se coloca debajo de un asiento",
        "Hacer que lo amarren en el techo",
        "Negarse a permitirlo a bordo porque la gasolina es un líquido inflamable Clase 3 prohibido en autobuses de pasajeros"
      ],
      answerText: "Negarse a permitirlo a bordo porque la gasolina es un líquido inflamable Clase 3 prohibido en autobuses de pasajeros",
      explanation: "Los líquidos inflamables como la gasolina están estrictamente prohibidos en los autobuses de pasajeros."
    },
    190: {
      question: "Escenario: Después de completar su ruta y estacionar el autobús, ¿qué revisión interior final debe realizar un conductor de autobús?",
      choices: [
        "Caminar desde el frente hasta la parte trasera del autobús para asegurarse de que no queden pasajeros, niños o personas mayores dormidos a bordo, y confirmar que el freno de estacionamiento esté aplicado",
        "Dejar las luces delanteras encendidas toda la noche",
        "Dejar todas las puertas abiertas"
      ],
      answerText: "Caminar desde el frente hasta la parte trasera del autobús para asegurarse de que no queden pasajeros, niños o personas mayores dormidos a bordo, y confirmar que el freno de estacionamiento esté aplicado",
      explanation: "Realizar un recorrido posterior al viaje (revisión de niños/pasajeros dormidos) garantiza que ningún pasajero quede olvidado accidentalmente en un autobús estacionado."
    },
    191: {
      question: "Escenario: Le asignan conducir un camión Clase C que transporta un total de 800 libras de un material Corrosivo (Clase 8, Tabla 2). ¿Se requieren letreros (placards)?",
      choices: [
        "Sí, de inmediato en los 4 lados",
        "No, no se requieren letreros porque es un material de la Tabla 2 que pesa menos de 1,001 libras (aunque siguen siendo obligatorios los documentos de embarque y las etiquetas de los paquetes)",
        "Solo en la parte trasera del vehículo"
      ],
      answerText: "No, no se requieren letreros porque es un material de la Tabla 2 que pesa menos de 1,001 libras (aunque siguen siendo obligatorios los documentos de embarque y las etiquetas de los paquetes)",
      explanation: "Los materiales de la Tabla 2 en paquetes no a granel solo requieren letreros cuando su peso bruto combinado es de 1,001 libras o más; 800 libras están por debajo del umbral."
    },
    192: {
      question: "Escenario: Su camión transporta 600 libras de Líquido inflamable (Clase 3) y 500 libras de Corrosivo (Clase 8) —ambos materiales no a granel de la Tabla 2— con un total de 1,100 libras. ¿Se requieren letreros?",
      choices: [
        "No, porque ninguno de los dos materiales por sí solo alcanza las 1,001 libras",
        "Solo se requiere el letrero de la Clase 3",
        "Sí, se requieren letreros porque el peso combinado de los materiales de la Tabla 2 es de 1,001 libras o más (puede exhibir DANGEROUS o ambos letreros específicos)"
      ],
      answerText: "Sí, se requieren letreros porque el peso combinado de los materiales de la Tabla 2 es de 1,001 libras o más (puede exhibir DANGEROUS o ambos letreros específicos)",
      explanation: "Una vez que el peso combinado de los materiales peligrosos no a granel de la Tabla 2 alcanza las 1,001 libras o más, los letreros son obligatorios (se puede usar el letrero DANGEROUS cuando ninguna categoría individual alcanza 2,205 libras cargadas en una misma instalación)."
    },
    193: {
      question: "Escenario: Transporta un solo tambor de 50 libras de un material con Peligro de Inhalación Venenosa (PIH) de la División 6.1. ¿Se requieren letreros?",
      choices: [
        "Sí, los letreros deben colocarse de inmediato en los 4 lados porque PIH es un material de la Tabla 1 (cualquier cantidad)",
        "No, porque pesa menos de 1,001 libras",
        "Solo en el lado del conductor"
      ],
      answerText: "Sí, los letreros deben colocarse de inmediato en los 4 lados porque PIH es un material de la Tabla 1 (cualquier cantidad)",
      explanation: "Los materiales de la Tabla 1 —incluidos PIH (6.1), Gas venenoso (2.3), Explosivos 1.1–1.3 y Peligroso al mojarse (4.3)— deben llevar letreros en cualquier cantidad."
    },
    194: {
      question: "Escenario: Conduce un vehículo con letreros que transporta explosivos División 1.1 y desea detenerse 15 minutos en el baño de un área de descanso de la autopista. ¿Puede dejar el vehículo sin vigilancia?",
      choices: [
        "Sí, siempre que las puertas estén cerradas con llave",
        "No; un vehículo que transporta explosivos de las Divisiones 1.1–1.3 debe estar vigilado en todo momento (por una persona calificada a menos de 100 pies)",
        "Sí, si se detiene por no más de 30 minutos"
      ],
      answerText: "No; un vehículo que transporta explosivos de las Divisiones 1.1–1.3 debe estar vigilado en todo momento (por una persona calificada a menos de 100 pies)",
      explanation: "Los vehículos que transportan explosivos de las Divisiones 1.1–1.3 deben estar vigilados en todo momento por una persona despierta y calificada a menos de 100 pies, salvo que estén estacionados en un Refugio Seguro (Safe Haven) aprobado."
    },
    195: {
      question: "Escenario: Durante su revisión de llantas dobles cada 2 horas en un viaje de materiales peligrosos, descubre que un neumático está extremadamente caliente, aunque no se ha reventado. ¿Qué debe hacer?",
      choices: [
        "Seguir conduciendo 100 millas más hasta su destino",
        "Sacar todo el aire del neumático y seguir conduciendo",
        "Detenerse en un lugar seguro lejos de edificios y personas, y esperar a que el neumático se enfríe por completo o reemplazarlo; nunca siga conduciendo con un neumático sobrecalentado"
      ],
      answerText: "Detenerse en un lugar seguro lejos de edificios y personas, y esperar a que el neumático se enfríe por completo o reemplazarlo; nunca siga conduciendo con un neumático sobrecalentado",
      explanation: "Un neumático sobrecalentado puede incendiarse espontáneamente y propagar el fuego a la carga peligrosa; resuelva el problema de manera segura antes de continuar."
    },
    196: {
      question: "Escenario: Un documento de embarque dice 'UN1203, Gasoline, 3, PG II'. ¿Qué representan '3' y 'PG II'?",
      choices: [
        "Clase de peligro 3 (Líquido inflamable) y Grupo de embalaje II (peligro medio)",
        "3 tambores que pesan 2 toneladas",
        "Un límite máximo de velocidad de 32 mph"
      ],
      answerText: "Clase de peligro 3 (Líquido inflamable) y Grupo de embalaje II (peligro medio)",
      explanation: "Siguiendo la secuencia ISHP: UN1203 es el Número de identificación, Gasoline es el Nombre apropiado de embarque, 3 es la Clase de peligro 3 y PG II es el Grupo de embalaje II."
    },
    197: {
      question: "Escenario: Un compañero de trabajo lo invita a tomar una lata de cerveza 2 horas antes de que comience su turno en el autobús de pasajeros. ¿Qué debe hacer?",
      choices: [
        "Tomar una lata porque probablemente su BAC no llegue a 0.04%",
        "Rechazarla de inmediato, porque está prohibido consumir alcohol dentro de las 4 horas previas a entrar en servicio e incluso un BAC de 0.01% conlleva una orden de Fuera de Servicio por 24 horas",
        "Tomarla siempre que mastique chicle después"
      ],
      answerText: "Rechazarla de inmediato, porque está prohibido consumir alcohol dentro de las 4 horas previas a entrar en servicio e incluso un BAC de 0.01% conlleva una orden de Fuera de Servicio por 24 horas",
      explanation: "Los conductores de CMV no pueden consumir alcohol dentro de las 4 horas previas a entrar en servicio, y cualquier nivel detectable de alcohol (0.01% o superior) activa una orden inmediata de Fuera de Servicio por 24 horas."
    },
    198: {
      question: "Escenario: Conduce un camión con letreros que transporta líquidos inflamables y se acerca a un cruce ferroviario sin barreras. ¿Qué debe hacer?",
      choices: [
        "Reducir la velocidad y pasar rodando si no se ve ningún tren",
        "Tocar la bocina y cruzar rápidamente las vías",
        "Detenerse entre 15 y 50 pies del riel más cercano, mirar y escuchar en ambas direcciones para detectar trenes y cruzar sin cambiar de marcha sobre las vías"
      ],
      answerText: "Detenerse entre 15 y 50 pies del riel más cercano, mirar y escuchar en ambas direcciones para detectar trenes y cruzar sin cambiar de marcha sobre las vías",
      explanation: "Los vehículos con letreros deben detenerse entre 15 y 50 pies antes de las vías del tren, verificar cuidadosamente que no venga ningún tren y nunca cambiar de marcha al cruzar."
    },
    199: {
      question: "Escenario: Su licencia comercial Clase C con endoso H vence en 3 meses y desea conservar su endoso de Materiales Peligrosos. ¿Qué debe hacer con anticipación?",
      choices: [
        "Solicitar con anticipación la verificación de antecedentes y toma de huellas dactilares con la TSA (Evaluación de Amenazas a la Seguridad) y volver a presentar el examen de conocimientos de Materiales Peligrosos del DMV",
        "Simplemente renovar en el DMV sin otra verificación de antecedentes",
        "Esperar hasta 1 año después del vencimiento para volver a solicitarlo"
      ],
      answerText: "Solicitar con anticipación la verificación de antecedentes y toma de huellas dactilares con la TSA (Evaluación de Amenazas a la Seguridad) y volver a presentar el examen de conocimientos de Materiales Peligrosos del DMV",
      explanation: "Renovar un endoso de Materiales Peligrosos requiere completar una nueva Evaluación de Amenazas a la Seguridad de la TSA (recomendado de 60 a 90 días antes del vencimiento) y aprobar nuevamente el examen de conocimientos de Materiales Peligrosos."
    },
    200: {
      question: "Escenario: ¿Qué afirmación resume mejor las responsabilidades principales de un conductor comercial Clase C (Materiales Peligrosos y Pasajeros) de California?",
      choices: [
        "Conducir lo más rápido posible para reducir los costos de la empresa sin revisar el papeleo",
        "Realizar inspecciones exhaustivas previas al viaje y del equipo de emergencia, obedecer la regla de 0.04% de BAC y proteger a los pasajeros y la carga peligrosa en estricto cumplimiento del Manual del Conductor Comercial de California (DL 650)",
        "Transportar únicamente a pasajeros que tengan una licencia de conducir válida"
      ],
      answerText: "Realizar inspecciones exhaustivas previas al viaje y del equipo de emergencia, obedecer la regla de 0.04% de BAC y proteger a los pasajeros y la carga peligrosa en estricto cumplimiento del Manual del Conductor Comercial de California (DL 650)",
      explanation: "Los conductores comerciales Clase C deben priorizar la seguridad por encima de todo: mediante inspecciones diligentes, documentos de embarque y letreros exactos, cuidado de los pasajeros y estricto cumplimiento de las regulaciones del DL 650 de California."
    }
  };

  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('cdl-c', 'es', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['cdl-c'] = window.QUESTION_I18N['cdl-c'] || {};
    Object.keys(data).forEach(function (id) {
      if (!window.QUESTION_I18N['cdl-c'][id]) window.QUESTION_I18N['cdl-c'][id] = {};
      window.QUESTION_I18N['cdl-c'][id]['es'] = data[id];
    });
  }
})();
