(function () {
  var data = {
    1: {
      question: "Debe notificar al DMV dentro de un plazo de 5 días si usted:",
      choices: [
        "Vende o transfiere su vehículo",
        "Pinta su vehículo de otro color",
        "Recibe una infracción de tránsito"
      ],
      answerText: "Vende o transfiere su vehículo"
    },
    2: {
      question: "Es ilegal que una persona de 21 años de edad o mayor conduzca con una concentración de alcohol en la sangre (BAC) de ____ o más.",
      choices: [
        "0.08% — ocho centésimas del uno por ciento",
        "0.10% — una décima del uno por ciento",
        "0.05% — cinco centésimas del uno por ciento"
      ],
      answerText: "0.08% — ocho centésimas del uno por ciento"
    },
    3: {
      question: "Usted conduce despacio en el carril rápido de una autopista de cuatro carriles y hay tráfico detrás de usted en su carril. El conductor detrás de usted desea conducir más rápido. Usted debe:",
      choices: [
        "No cambiar de carril si está conduciendo al límite de velocidad",
        "Cambiarse al carril de la derecha cuando sea seguro hacerlo",
        "Cambiar de carril solo si hay cinco o más vehículos detrás de usted"
      ],
      answerText: "Cambiarse al carril de la derecha cuando sea seguro hacerlo"
    },
    4: {
      question: "¿Cuál de las siguientes afirmaciones es cierta acerca de otros conductores?",
      choices: [
        "Los conductores siempre obedecen las señales y los semáforos de tránsito",
        "Los conductores que usan sus direccionales siempre giran en la dirección indicada",
        "Nunca asuma que otros conductores le cederán el derecho de paso"
      ],
      answerText: "Nunca asuma que otros conductores le cederán el derecho de paso"
    },
    5: {
      question: "Gire las ruedas delanteras hacia la acera cuando se estacione:",
      choices: [
        "Cuesta abajo",
        "Cuesta arriba",
        "En una calle plana"
      ],
      answerText: "Cuesta abajo"
    },
    6: {
      question: "Al mirar hacia adelante de su vehículo mientras conduce, usted debe mirar:",
      choices: [
        "Directamente hacia adelante en todo momento",
        "Solo al vehículo que está directamente delante de usted",
        "De un lado a otro, de cerca y de lejos"
      ],
      answerText: "De un lado a otro, de cerca y de lejos"
    },
    7: {
      question: "Una señal rectangular negra con una flecha blanca apuntando hacia la derecha significa:",
      choices: [
        "Calle de un solo sentido; el tráfico se mueve hacia la derecha",
        "Carretera de un solo carril que va hacia la derecha",
        "Todos los vehículos deben girar a la derecha más adelante"
      ],
      answerText: "Calle de un solo sentido; el tráfico se mueve hacia la derecha"
    },
    8: {
      question: "Cuando se detenga en un cruce de ferrocarril con varias vías, cruce:",
      choices: [
        "Solo cuando pueda ver claramente en ambas direcciones",
        "Tan pronto como el tren haya pasado la carretera",
        "Solo cuando otros vehículos comiencen a cruzar"
      ],
      answerText: "Solo cuando pueda ver claramente en ambas direcciones"
    },
    9: {
      question: "No puede cruzar una línea doble amarilla continua en el centro de la carretera para:",
      choices: [
        "Rebasar a otro vehículo",
        "Dar vuelta a la izquierda",
        "Entrar a una entrada privada"
      ],
      answerText: "Rebasar a otro vehículo"
    },
    10: {
      question: "Use las luces altas de noche:",
      choices: [
        "Lo menos posible",
        "Solo en calles sin alumbrado público",
        "Siempre que sea legal y seguro"
      ],
      answerText: "Siempre que sea legal y seguro"
    },
    11: {
      question: "Una señal amarilla en forma de diamante con dos flechas que se unen significa:",
      choices: [
        "Los carriles se unen más adelante",
        "Carretera dividida más adelante",
        "Obstrucción en el camino más adelante"
      ],
      answerText: "Los carriles se unen más adelante"
    },
    12: {
      question: "Desea salir en reversa de un estacionamiento en ángulo. Siempre debe retroceder despacio y mirar:",
      choices: [
        "Por el espejo retrovisor mientras retrocede",
        "Por los espejos laterales mientras retrocede",
        "Sobre su hombro derecho mientras retrocede"
      ],
      answerText: "Sobre su hombro derecho mientras retrocede"
    },
    13: {
      question: "¿Dónde debe detener su vehículo si no hay cruce peatonal ni línea de límite?",
      choices: [
        "Pasando la esquina",
        "En la esquina",
        "Veinte pies antes de la esquina"
      ],
      answerText: "En la esquina"
    },
    14: {
      question: "Puede recibir una multa de hasta $1,000 y seis meses de cárcel si lo citan por:",
      choices: [
        "Dejar o abandonar un animal en una carretera",
        "Dar una vuelta en U desde un carril central de vuelta a la izquierda",
        "Estacionarse en un carril para bicicletas"
      ],
      answerText: "Dejar o abandonar un animal en una carretera"
    },
    15: {
      question: "A menos que se indique lo contrario, el límite de velocidad en una zona residencial o comercial es:",
      choices: [
        "25 mph",
        "35 mph",
        "30 mph"
      ],
      answerText: "25 mph"
    },
    16: {
      question: "Una acera pintada de azul significa que el estacionamiento es:",
      choices: [
        "Permitido por no más de 15 minutos",
        "Solo para subir y bajar pasajeros",
        "Para personas discapacitadas con un cartel o placa especial"
      ],
      answerText: "Para personas discapacitadas con un cartel o placa especial"
    },
    17: {
      question: "¿Cuál es el mejor consejo para conducir cuando hay neblina o polvo denso?",
      choices: [
        "Trate de no conducir hasta que las condiciones mejoren",
        "No conduzca demasiado despacio porque otros conductores podrían chocarlo",
        "Alterne entre las luces altas y bajas para ayudarse a ver mejor"
      ],
      answerText: "Trate de no conducir hasta que las condiciones mejoren"
    },
    18: {
      question: "Si un vehículo que viene en sentido contrario ha comenzado a girar a la izquierda frente a usted:",
      choices: [
        "Toque la bocina para advertir al conductor y mantenga su velocidad",
        "Mantenga su velocidad y tome su derecho de paso",
        "Reduzca la velocidad o detenga su vehículo para evitar una colisión"
      ],
      answerText: "Reduzca la velocidad o detenga su vehículo para evitar una colisión"
    },
    19: {
      question: "Conducir más despacio que el resto del tráfico tiende a:",
      choices: [
        "Reducir el riesgo de una colisión",
        "Hacer más probable que ocurra una colisión",
        "No cambiar las probabilidades de una colisión"
      ],
      answerText: "Hacer más probable que ocurra una colisión"
    },
    20: {
      question: "Ve a un peatón con un bastón blanco en la esquina listo para cruzar la calle. La persona da un paso atrás y recoge su bastón. Usted debe:",
      choices: [
        "Pasar por la intersección porque la persona no está lista para cruzar",
        "Detenerse al menos a seis pies del cruce peatonal y esperar a que la persona cruce",
        "Tocar la bocina para avisarle a la persona cuándo cruzar"
      ],
      answerText: "Detenerse al menos a seis pies del cruce peatonal y esperar a que la persona cruce"
    },
    21: {
      question: "Cuando está en un carril exclusivo para girar controlado por una flecha verde, ¿cuál de las siguientes afirmaciones es cierta?",
      choices: [
        "Todos los vehículos o peatones en la intersección deben cederle el derecho de paso",
        "Todos los vehículos que vienen en sentido contrario y los peatones están detenidos por luces rojas",
        "Puede girar en la dirección de la flecha sin verificar el tráfico"
      ],
      answerText: "Todos los vehículos que vienen en sentido contrario y los peatones están detenidos por luces rojas"
    },
    22: {
      question: "Debe ceder el derecho de paso a un vehículo de emergencia:",
      choices: [
        "Conduciendo lo más cerca posible del borde derecho de la carretera y deteniéndose",
        "Moviéndose al carril derecho y conduciendo despacio hasta que pase",
        "Deteniéndose de inmediato, incluso si se encuentra en una intersección"
      ],
      answerText: "Conduciendo lo más cerca posible del borde derecho de la carretera y deteniéndose"
    },
    23: {
      question: "En una curva cerrada, debe usar los frenos para reducir la velocidad de su vehículo:",
      choices: [
        "Tan pronto como entre en la curva",
        "Durante todo el tiempo que conduzca por la curva",
        "Antes de entrar en la curva"
      ],
      answerText: "Antes de entrar en la curva"
    },
    24: {
      question: "Una señal reglamentaria blanca que muestra una flecha de vuelta a la izquierda y un símbolo de vuelta en U significa:",
      choices: [
        "Debe dar vuelta a la izquierda o dar una vuelta en U",
        "Se permite dar vuelta a la izquierda o vuelta en U con luz verde",
        "Se permite dar vuelta a la izquierda o vuelta en U con flecha verde"
      ],
      answerText: "Se permite dar vuelta a la izquierda o vuelta en U con flecha verde"
    },
    25: {
      question: "Solo hay un carril en su dirección y el vehículo que va delante de usted reduce la velocidad con frecuencia sin motivo aparente. En esta situación, usted debe:",
      choices: [
        "Acelerar para rebasar al vehículo lo más rápido posible",
        "Aumentar la distancia de seguimiento entre usted y el otro conductor",
        "Parpadear las luces rápidamente para alertar al otro conductor"
      ],
      answerText: "Aumentar la distancia de seguimiento entre usted y el otro conductor"
    },
    26: {
      question: "En una carretera de tres carriles, un camión grande circula por el carril central. Usted desea rebasar al camión. La mejor manera de rebasar es:",
      choices: [
        "Rápidamente por la izquierda y colocarse delante de él",
        "Muy despacio por la izquierda y colocarse delante de él",
        "Muy rápidamente por la derecha y colocarse delante de él"
      ],
      answerText: "Rápidamente por la izquierda y colocarse delante de él"
    },
    27: {
      question: "Si es declarado culpable de conducir con una concentración de alcohol en la sangre (BAC) igual o superior al límite legal:",
      choices: [
        "El tribunal puede sentenciarlo a pagar una multa",
        "El resultado de una prueba de aliento por sí solo no puede usarse para declararlo culpable",
        "Su licencia de conducir será revocada automáticamente sin importar su estado"
      ],
      answerText: "El tribunal puede sentenciarlo a pagar una multa"
    },
    28: {
      question: "Usted conduce en una calle dividida con varios carriles en su dirección. Si necesita dar una vuelta en U, ¿dónde debe comenzarla?",
      choices: [
        "En la abertura de la franja divisoria",
        "En el acotamiento",
        "En el carril izquierdo"
      ],
      answerText: "En la abertura de la franja divisoria"
    },
    29: {
      question: "Si se ve involucrado en una colisión, debe intercambiar con el otro conductor o conductores la información de su licencia de conducir y:",
      choices: [
        "Solo el comprobante de seguro",
        "Solo el comprobante de seguro y el registro del vehículo",
        "El comprobante de seguro, el registro del vehículo y su dirección actual"
      ],
      answerText: "El comprobante de seguro, el registro del vehículo y su dirección actual"
    },
    30: {
      question: "Se aproxima a una intersección donde hay una luz roja intermitente en el semáforo. Usted debe:",
      choices: [
        "Cruzar la intersección con precaución",
        "Detenerse antes de entrar a la intersección y luego avanzar cuando sea seguro",
        "Detenerse antes de entrar a la intersección y esperar a que cambie a luz verde"
      ],
      answerText: "Detenerse antes de entrar a la intersección y luego avanzar cuando sea seguro"
    },
    31: {
      question: "Un autobús escolar delante de usted en su carril está detenido con las luces rojas intermitentes encendidas. Usted debe:",
      choices: [
        "Detenerse y luego avanzar cuando vea que es seguro",
        "Permanecer detenido mientras las luces rojas estén parpadeando",
        "Detenerse hasta que todos los niños hayan cruzado su carril"
      ],
      answerText: "Permanecer detenido mientras las luces rojas estén parpadeando"
    },
    32: {
      question: "Antes de dar vuelta, debe prestar mucha atención a las motocicletas porque:",
      choices: [
        "Las motocicletas tienen derecho a usar un carril completo",
        "Las motocicletas tienen el derecho de paso en las intersecciones",
        "Su tamaño más pequeño hace que sean más difíciles de ver"
      ],
      answerText: "Su tamaño más pequeño hace que sean más difíciles de ver"
    },
    33: {
      question: "Es ilegal dejar a un niño de seis años o menos sin supervisión dentro de un vehículo:",
      choices: [
        "Cuando las llaves están en el encendido",
        "Si el niño está con un hermano de 12 años",
        "En un día frío y lluvioso cuando todas las ventanas están cerradas"
      ],
      answerText: "Cuando las llaves están en el encendido"
    },
    34: {
      question: "Una flecha verde apuntando hacia la izquierda en un semáforo significa que usted puede:",
      choices: [
        "Dar una vuelta protegida en esa dirección",
        "Dar vuelta a la izquierda o continuar derecho",
        "Girar en esa dirección solo después de detenerse por completo"
      ],
      answerText: "Dar una vuelta protegida en esa dirección"
    },
    35: {
      question: "Conduce por una autopista de cinco carriles en el carril más cercano a la franja divisoria central. Para salir de la autopista por la derecha, debe:",
      choices: [
        "Cruzar cuidadosamente todos los carriles de una sola vez",
        "Cambiar de carril uno a la vez hasta estar en el carril adecuado",
        "Reducir la velocidad antes de comenzar a cambiar de carril uno a la vez"
      ],
      answerText: "Cambiar de carril uno a la vez hasta estar en el carril adecuado"
    },
    36: {
      question: "Debe conducir con precaución adicional cuando:",
      choices: [
        "Esté cerca de escuelas, parques infantiles o zonas residenciales",
        "Rebase a un camión grande en una autopista",
        "Quiera mirar la escena controlada de una colisión"
      ],
      answerText: "Esté cerca de escuelas, parques infantiles o zonas residenciales"
    },
    37: {
      question: "Debe mantener encendida la direccional continuamente mientras gira porque:",
      choices: [
        "Es ilegal apagar la direccional antes de completar la vuelta",
        "Les permite a otros conductores saber cuáles son sus intenciones",
        "Siempre es inseguro apagar una direccional antes de completar la vuelta"
      ],
      answerText: "Les permite a otros conductores saber cuáles son sus intenciones"
    },
    38: {
      question: "Una señal blanca que dice KEEP RIGHT significa:",
      choices: [
        "Manténgase a la derecha",
        "Ceda el derecho de paso al tráfico que gira a la derecha",
        "El tráfico más lento debe mantenerse a la derecha"
      ],
      answerText: "Manténgase a la derecha"
    },
    39: {
      question: "Cuando conduce en una autopista, debe mirar más lejos hacia adelante que en una calle de la ciudad:",
      choices: [
        "Para poder ver posibles peligros con anticipación",
        "Porque se necesita 1/4 de milla para detener completamente su vehículo",
        "Porque le ayuda a mantener el ritmo del tráfico"
      ],
      answerText: "Para poder ver posibles peligros con anticipación"
    },
    40: {
      question: "Una zona de seguridad es un área especialmente marcada para que los pasajeros suban o bajen de autobuses o tranvías. No puede conducir a través de una zona de seguridad:",
      choices: [
        "Solo cuando haya un autobús o tranvía presente",
        "Solo cuando un autobús o tranvía esté bajando pasajeros",
        "En ningún momento ni por ningún motivo"
      ],
      answerText: "En ningún momento ni por ningún motivo"
    },
    41: {
      question: "Para evitar patinar en una carretera mojada, usted debe:",
      choices: [
        "Cambiar a una velocidad más baja después de comenzar a bajar una pendiente pronunciada",
        "Acelerar al entrar en una curva y reducir la velocidad al salir",
        "Reducir la velocidad antes de entrar en curvas e intersecciones"
      ],
      answerText: "Reducir la velocidad antes de entrar en curvas e intersecciones"
    },
    42: {
      question: "¿Cuál afirmación es cierta acerca de la velocidad al conducir?",
      choices: [
        "California no tiene una ley de velocidad mínima",
        "Cuanto más rápido conduce, menos control tiene sobre su vehículo",
        "Es legal exceder el límite de velocidad indicado para rebasar a otro vehículo"
      ],
      answerText: "Cuanto más rápido conduce, menos control tiene sobre su vehículo"
    },
    43: {
      question: "Una señal triangular anaranjada y roja en un vehículo siempre significa:",
      choices: [
        "El vehículo siempre tiene el derecho de paso",
        "Vehículo de movimiento lento",
        "Trabajos en el acotamiento más adelante"
      ],
      answerText: "Vehículo de movimiento lento"
    },
    44: {
      question: "Está saliendo de una autopista por una rampa de salida con curva cuesta abajo. Usted debe:",
      choices: [
        "Reducir a una velocidad segura antes de la curva",
        "Reducir la velocidad solo hasta el límite indicado para la autopista",
        "Esperar hasta haber entrado en la curva antes de frenar"
      ],
      answerText: "Reducir a una velocidad segura antes de la curva"
    },
    45: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre beber alcohol y conducir?",
      choices: [
        "Si puede caminar en línea recta después de beber, es seguro conducir",
        "Si su BAC está por debajo del límite legal, su capacidad para conducir no se ve afectada",
        "El alcohol afecta el juicio y el autocontrol, los cuales son necesarios para conducir con seguridad"
      ],
      answerText: "El alcohol afecta el juicio y el autocontrol, los cuales son necesarios para conducir con seguridad"
    },
    46: {
      question: "Puede dar vuelta a la izquierda con luz roja desde:",
      choices: [
        "Una calle de un solo sentido hacia una calle de doble sentido",
        "Una calle de un solo sentido hacia otra calle de un solo sentido",
        "Una calle de doble sentido hacia una calle de un solo sentido"
      ],
      answerText: "Una calle de un solo sentido hacia otra calle de un solo sentido"
    },
    47: {
      question: "Un peatón comienza a cruzar la calle después de que la señal \"No Cruce\" (\"Don't Walk\") empieza a parpadear. El peatón está a mitad de la calle cuando su semáforo cambia a verde. Usted debe:",
      choices: [
        "Avanzar si tiene el derecho de paso",
        "Avanzar si el peatón no está en su carril",
        "Esperar hasta que el peatón termine de cruzar la calle antes de avanzar"
      ],
      answerText: "Esperar hasta que el peatón termine de cruzar la calle antes de avanzar"
    },
    48: {
      question: "Tiene luz verde, pero el tráfico está bloqueando la intersección. ¿Qué es lo mejor que puede hacer?",
      choices: [
        "Entrar parcialmente a la intersección para establecer su derecho de paso",
        "No entrar a la intersección hasta que pueda cruzarla por completo",
        "Continuar entrando a la intersección y esperar a que el tráfico se despeje"
      ],
      answerText: "No entrar a la intersección hasta que pueda cruzarla por completo"
    },
    49: {
      question: "Conduce en una autopista con límite de 65 mph. El tráfico está pesado y avanza a 35 mph. La mejor velocidad para su vehículo es:",
      choices: [
        "25 mph",
        "35 mph",
        "30 mph"
      ],
      answerText: "35 mph"
    },
    50: {
      question: "Puede salirse de la carretera pavimentada para rebasar a otro vehículo:",
      choices: [
        "Si el vehículo que va delante de usted está dando vuelta a la izquierda",
        "Si hay dos o más carriles circulando en su dirección",
        "Bajo ninguna circunstancia"
      ],
      answerText: "Bajo ninguna circunstancia"
    },
    51: {
      question: "Un peatón ciego escucha el sonido del tráfico antes de cruzar la calle. Si ve a un peatón con un perro guía o bastón blanco esperando para cruzar en una esquina, usted debe:",
      choices: [
        "Detenerse en el cruce peatonal y tocar la bocina",
        "Entrar con su vehículo al cruce peatonal para que la persona pueda escuchar su motor",
        "Acercarse hasta el cruce peatonal para que la persona pueda escuchar su motor"
      ],
      answerText: "Acercarse hasta el cruce peatonal para que la persona pueda escuchar su motor"
    },
    52: {
      question: "Los conductores de camiones grandes a menudo dejan un espacio amplio delante de sus vehículos. Este espacio adicional es necesario para:",
      choices: [
        "Que otros conductores lo usen al incorporarse a una rampa de salida",
        "Que el conductor del camión pueda detener el vehículo",
        "Que otros conductores lo usen cuando quieran reducir la velocidad"
      ],
      answerText: "Que el conductor del camión pueda detener el vehículo"
    },
    53: {
      question: "Los tres momentos más importantes para revisar el tráfico detrás de usted son antes de:",
      choices: [
        "Retroceder, dar una vuelta cerrada o cruzar una intersección",
        "Retroceder, cambiar de carril o reducir la velocidad rápidamente",
        "Cambiar de carril, cruzar una intersección o reducir la velocidad rápidamente"
      ],
      answerText: "Retroceder, cambiar de carril o reducir la velocidad rápidamente"
    },
    54: {
      question: "Una señal blanca que dice DO NOT PASS significa no rebasar:",
      choices: [
        "Hasta después de pasar la señal",
        "Hasta que parezca seguro hacerlo",
        "A otros vehículos por ningún motivo"
      ],
      answerText: "A otros vehículos por ningún motivo"
    },
    55: {
      question: "En un día húmedo y helado, ¿cuál de las siguientes carreteras tiene más probabilidades de ocultar placas de hielo?",
      choices: [
        "Carreteras cerca de la cima de las colinas",
        "Carreteras en puentes y pasos elevados",
        "Carreteras pavimentadas con asfalto"
      ],
      answerText: "Carreteras en puentes y pasos elevados"
    },
    56: {
      question: "Las líneas amarillas separan:",
      choices: [
        "Los carriles de tráfico en calles de un solo sentido",
        "El tráfico que se mueve en direcciones opuestas en una carretera de doble sentido",
        "Todos los carriles de viaje compartido (carpool) de los carriles regulares"
      ],
      answerText: "El tráfico que se mueve en direcciones opuestas en una carretera de doble sentido"
    },
    57: {
      question: "Es ilegal dejar a un niño de seis años o menos sin supervisión en un vehículo en un día caluroso:",
      choices: [
        "Incluso si el niño está asegurado en un sistema de sujeción para niños",
        "Si está supervisado por una persona de doce años de edad o mayor",
        "Solo si la llave está en el encendido"
      ],
      answerText: "Incluso si el niño está asegurado en un sistema de sujeción para niños"
    },
    58: {
      question: "Una flecha roja apuntando hacia la derecha en un semáforo significa que usted:",
      choices: [
        "Puede girar en esa dirección después de reducir la velocidad y revisar el tráfico",
        "No puede girar en esa dirección hasta que la luz cambie a verde",
        "Puede girar en esa dirección después de detenerse por completo"
      ],
      answerText: "No puede girar en esa dirección hasta que la luz cambie a verde"
    },
    59: {
      question: "Debe estar atento a los ciclistas en los mismos carriles utilizados por vehículos motorizados porque ellos:",
      choices: [
        "Deben circular de frente al tráfico que viene en sentido contrario",
        "Comparten ilegalmente los carriles con los vehículos motorizados",
        "Tienen derecho a compartir la carretera con usted"
      ],
      answerText: "Tienen derecho a compartir la carretera con usted"
    },
    60: {
      question: "Cuando un autobús escolar con sus luces rojas intermitentes está detenido más adelante en su lado de la carretera, usted debe:",
      choices: [
        "Detenerse hasta que todos los niños hayan bajado del autobús",
        "Detenerse hasta que las luces dejen de parpadear",
        "Cambiar de carril, conducir despacio y pasar con precaución"
      ],
      answerText: "Detenerse hasta que las luces dejen de parpadear"
    },
    61: {
      question: "Encienda sus luces intermitentes de emergencia si usted:",
      choices: [
        "Necesita advertir a otros conductores sobre una colisión más adelante",
        "Se estaciona temporalmente en un carril de tráfico para hacer una entrega",
        "Está saliendo en reversa de un espacio de estacionamiento"
      ],
      answerText: "Necesita advertir a otros conductores sobre una colisión más adelante"
    },
    62: {
      question: "Un vehículo se le \"cierra\" repentinamente delante de usted. ¿Qué debe hacer primero?",
      choices: [
        "Tocar la bocina y pisar el freno con firmeza",
        "Quitar el pie del pedal del acelerador",
        "Desviarse bruscamente hacia el carril de al lado"
      ],
      answerText: "Quitar el pie del pedal del acelerador"
    },
    63: {
      question: "Debe notificar a las autoridades policiales y presentar un Reporte de Accidente de Tráfico Ocurrido en California (SR 1) ante el DMV cuando:",
      choices: [
        "Tiene la intención de presentar un Certificado de No Operación para su vehículo",
        "Su vehículo es remolcado por estacionarse ilegalmente",
        "Tiene una colisión y hay una lesión o fallecimiento"
      ],
      answerText: "Tiene una colisión y hay una lesión o fallecimiento"
    },
    64: {
      question: "Después de rebasar a un vehículo, es seguro regresar a su carril de conducción cuando:",
      choices: [
        "El conductor al que acaba de rebasar le hace señas para que regrese a su carril",
        "Pone la direccional durante tres segundos para indicar su intención de regresar a su carril",
        "Ve los faros del vehículo rebasado en su espejo retrovisor"
      ],
      answerText: "Ve los faros del vehículo rebasado en su espejo retrovisor"
    },
    65: {
      question: "Reducir la velocidad solo para mirar colisiones, obras en la carretera o vehículos averiados a un costado del camino:",
      choices: [
        "Causa congestión de tráfico",
        "Evita colisiones por alcance trasero",
        "Mejora el flujo del tráfico al prevenir colisiones"
      ],
      answerText: "Causa congestión de tráfico"
    },
    66: {
      question: "Al estacionarse cuesta arriba en una calle de doble sentido sin acera, las ruedas delanteras deben estar:",
      choices: [
        "Giradas hacia la izquierda (alejadas del borde de la carretera)",
        "Estacionadas en un ligero ángulo con las ruedas traseras más cerca del borde de la carretera",
        "Giradas hacia la derecha (hacia el borde de la carretera)"
      ],
      answerText: "Giradas hacia la derecha (hacia el borde de la carretera)"
    },
    67: {
      question: "Conduce con tráfico en sentido contrario a su izquierda y una fila de vehículos estacionados a su derecha. Usted debe dirigir su vehículo:",
      choices: [
        "Más cerca de los vehículos en sentido contrario que de los vehículos estacionados",
        "Más cerca de los vehículos estacionados que de los vehículos en sentido contrario",
        "Por un punto intermedio entre los vehículos en sentido contrario y los estacionados"
      ],
      answerText: "Por un punto intermedio entre los vehículos en sentido contrario y los estacionados"
    },
    68: {
      question: "¿Cuándo debe ceder su derecho de paso legal?",
      choices: [
        "Con frecuencia, incluso en intersecciones controladas",
        "Cuando ayude a evitar colisiones",
        "Nunca, porque confunde a otros conductores"
      ],
      answerText: "Cuando ayude a evitar colisiones"
    },
    69: {
      question: "Debe estar atento y ceder el paso a los ciclistas en el mismo carril porque los ciclistas:",
      choices: [
        "Generalmente usan sus propios carriles para bicicletas",
        "Siempre circulan más despacio que los vehículos motorizados",
        "Tienen derecho a un carril completo al igual que los vehículos motorizados"
      ],
      answerText: "Tienen derecho a un carril completo al igual que los vehículos motorizados"
    },
    70: {
      question: "Debe ceder el derecho de paso a un vehículo de emergencia (que use luces y sirena):",
      choices: [
        "Conduciendo lo más cerca posible del borde derecho de la carretera y deteniéndose",
        "Moviéndose al carril derecho y conduciendo despacio hasta que pase",
        "Deteniéndose de inmediato, incluso si se encuentra en una intersección"
      ],
      answerText: "Conduciendo lo más cerca posible del borde derecho de la carretera y deteniéndose"
    },
    71: {
      question: "Si es declarado culpable de conducir con una concentración excesiva de alcohol en la sangre (BAC), puede ser sentenciado a cumplir:",
      choices: [
        "Hasta seis meses de cárcel",
        "Hasta doce meses de cárcel",
        "Sin tiempo de cárcel, pero debe pagar una multa de $500"
      ],
      answerText: "Hasta seis meses de cárcel"
    },
    72: {
      question: "Dar una vuelta en U en una zona comercial es:",
      choices: [
        "Siempre ilegal porque es peligroso",
        "Legal siempre que los vehículos que vienen en sentido contrario no representen un peligro",
        "Legal solo en las intersecciones, a menos que una señal lo prohíba"
      ],
      answerText: "Legal solo en las intersecciones, a menos que una señal lo prohíba"
    },
    73: {
      question: "¿Cuándo es legal rodear o pasar por debajo de una barrera de cruce de ferrocarril?",
      choices: [
        "Bajo ninguna circunstancia",
        "Cuando pueda ver claramente en ambas direcciones",
        "Cuando las luces de advertencia no estén parpadeando"
      ],
      answerText: "Bajo ninguna circunstancia"
    },
    74: {
      question: "De noche, un vehículo que viene en sentido contrario lleva las luces altas encendidas, lo que dificulta ver el camino adelante. Usted debe:",
      choices: [
        "Mirar hacia adelante, hacia el borde izquierdo de su carril",
        "Mirar hacia adelante, hacia el borde derecho de su carril",
        "Mirar directamente hacia adelante en su carril"
      ],
      answerText: "Mirar hacia adelante, hacia el borde derecho de su carril"
    },
    75: {
      question: "Encienda sus limpiaparabrisas y use sus faros delanteros en días lluviosos, nevados o con neblina:",
      choices: [
        "Con las luces altas encendidas",
        "Para que otros conductores puedan verlo",
        "Solo cuando conduzca en la autopista"
      ],
      answerText: "Para que otros conductores puedan verlo"
    },
    76: {
      question: "Se aproxima a una intersección sin visibilidad donde no hay controles de tránsito y no puede ver el tráfico transversal hasta estar casi en la intersección. El límite de velocidad es:",
      choices: [
        "15 mph",
        "25 mph",
        "20 mph"
      ],
      answerText: "15 mph"
    },
    77: {
      question: "Una señal reglamentaria blanca con una flecha de vuelta a la izquierda y un símbolo de YIELD (CEDA EL PASO) significa que usted:",
      choices: [
        "Puede girar a la izquierda solo con flecha verde",
        "Puede girar a la izquierda con luz verde cuando sea seguro",
        "Debe esperar hasta que la luz cambie a verde fija antes de girar a la izquierda"
      ],
      answerText: "Puede girar a la izquierda con luz verde cuando sea seguro"
    },
    78: {
      question: "Si su vehículo comienza a perder tracción debido al agua en la carretera (hidroplaneo), usted debe:",
      choices: [
        "Conducir a una velocidad constante para obtener mejor tracción",
        "Aplicar los frenos con firmeza para evitar que su vehículo se deslice",
        "Reducir la velocidad gradualmente y no aplicar los frenos"
      ],
      answerText: "Reducir la velocidad gradualmente y no aplicar los frenos"
    },
    79: {
      question: "Al estacionarse cuesta abajo, ¿hacia qué dirección debe girar las ruedas delanteras?",
      choices: [
        "Hacia la acera",
        "En dirección contraria a la acera",
        "Paralelas a la acera"
      ],
      answerText: "Hacia la acera"
    },
    80: {
      question: "Mientras conduce, debe mirar de 10 a 15 segundos hacia adelante:",
      choices: [
        "Y concentrarse en el centro de la carretera",
        "Porque lo exige la ley",
        "Para ver posibles peligros con anticipación"
      ],
      answerText: "Para ver posibles peligros con anticipación"
    },
    81: {
      question: "Una señal anaranjada en una zona de construcción significa:",
      choices: [
        "Obras en la carretera más adelante",
        "Debe cambiar de carril más adelante",
        "Desvío más adelante"
      ],
      answerText: "Obras en la carretera más adelante"
    },
    82: {
      question: "Es ilegal entrar en una intersección cuando:",
      choices: [
        "No puede cruzarla por completo antes de que el semáforo cambie a rojo",
        "La luz es amarilla intermitente y no se detuvo primero",
        "La luz es amarilla y no puede detenerse con seguridad"
      ],
      answerText: "No puede cruzarla por completo antes de que el semáforo cambie a rojo"
    },
    83: {
      question: "¿Cuándo es legal conducir usando únicamente las luces de estacionamiento?",
      choices: [
        "30 minutos después del atardecer o 30 minutos antes del amanecer",
        "Bajo ninguna circunstancia",
        "En días con neblina cuando la visibilidad es baja"
      ],
      answerText: "Bajo ninguna circunstancia"
    },
    84: {
      question: "¿Dónde está prohibido estacionarse en todo momento?",
      choices: [
        "Junto a una acera pintada de rojo",
        "Junto a una acera pintada de amarillo",
        "Frente a una escuela cuando haya niños presentes"
      ],
      answerText: "Junto a una acera pintada de rojo"
    },
    85: {
      question: "Una señal amarilla en forma de diamante con una flecha de curva cerrada a la izquierda significa:",
      choices: [
        "Curva cerrada a la izquierda más adelante",
        "Este carril es solo para vueltas a la izquierda",
        "Se permite dar vuelta a la izquierda solo con flecha verde"
      ],
      answerText: "Curva cerrada a la izquierda más adelante"
    },
    86: {
      question: "¿Cuál de las siguientes es la forma correcta de cambiar de carril?",
      choices: [
        "Poner la direccional, revisar sus espejos y luego cambiar de carril",
        "Poner la direccional, revisar sus espejos y mirar sobre su hombro antes de cambiar de carril",
        "Revisar sus espejos, mirar sobre su hombro y luego cambiar de carril"
      ],
      answerText: "Poner la direccional, revisar sus espejos y mirar sobre su hombro antes de cambiar de carril"
    },
    87: {
      question: "Debe aumentar la distancia entre su vehículo y el vehículo que va adelante cuando:",
      choices: [
        "Sigue a un vehículo de pasajeros pequeño",
        "Otro conductor lo sigue demasiado de cerca",
        "Conduce más despacio que el límite de velocidad indicado"
      ],
      answerText: "Otro conductor lo sigue demasiado de cerca"
    },
    88: {
      question: "Usted conduce a 55 mph en el carril del extremo izquierdo (rápido) de una autopista con límite de 65 mph. Podría recibir una infracción por conducir demasiado despacio:",
      choices: [
        "Si las condiciones de la carretera o del clima requieren una velocidad más baja",
        "Si bloquea el flujo normal y razonable del tráfico",
        "Bajo ninguna circunstancia, porque siempre es más seguro conducir más despacio que el resto del tráfico"
      ],
      answerText: "Si bloquea el flujo normal y razonable del tráfico"
    },
    89: {
      question: "Está detenido y desea dar vuelta a la izquierda, pero el tráfico en sentido contrario se aproxima de cerca. Usted debe:",
      choices: [
        "Poner la direccional y girar de inmediato",
        "Ceder el derecho de paso a los vehículos que vienen en sentido contrario",
        "Tomar el derecho de paso conduciendo frente al tráfico en sentido contrario"
      ],
      answerText: "Ceder el derecho de paso a los vehículos que vienen en sentido contrario"
    },
    90: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre los puntos ciegos?",
      choices: [
        "Solo necesita mirar sobre su hombro derecho tanto para cambios de carril a la derecha como a la izquierda",
        "Mire sobre su hombro derecho para cambiar de carril a la derecha y sobre su hombro izquierdo para cambiar de carril a la izquierda",
        "Los vehículos con dos espejos exteriores no tienen puntos ciegos"
      ],
      answerText: "Mire sobre su hombro derecho para cambiar de carril a la derecha y sobre su hombro izquierdo para cambiar de carril a la izquierda"
    },
    91: {
      question: "Debe presentar un reporte por escrito (SR 1) ante el DMV cuando:",
      choices: [
        "Su vehículo no pasa la inspección de emisiones (smog check)",
        "Su vehículo se ve involucrado en una colisión y alguien resulta lesionado",
        "Cambia de compañía de seguros"
      ],
      answerText: "Su vehículo se ve involucrado en una colisión y alguien resulta lesionado"
    },
    92: {
      question: "Al acercarse a un cruce peatonal donde un peatón ciego espera para cruzar, debe detenerse:",
      choices: [
        "A más de cinco pies del cruce peatonal para que el ruido de su motor no moleste al peatón",
        "En el cruce peatonal y esperar a que el peatón cruce la calle",
        "En el cruce peatonal y luego decirle al peatón cuándo es seguro cruzar"
      ],
      answerText: "En el cruce peatonal y esperar a que el peatón cruce la calle"
    },
    93: {
      question: "Conduce en una calle de doble sentido con un carril central de vuelta a la izquierda. Este carril central se utiliza para:",
      choices: [
        "Comenzar o terminar vueltas a la izquierda, o iniciar una vuelta en U permitida",
        "Servir como carril de conducción regular durante periodos de tráfico pesado",
        "Rebasar a otros vehículos más lentos"
      ],
      answerText: "Comenzar o terminar vueltas a la izquierda, o iniciar una vuelta en U permitida"
    },
    94: {
      question: "Usted puede estacionar su vehículo legalmente:",
      choices: [
        "En un cruce peatonal sin marcar",
        "A un costado de la calle de frente al tráfico que viene en sentido contrario",
        "En el acotamiento de una autopista en caso de emergencia"
      ],
      answerText: "En el acotamiento de una autopista en caso de emergencia"
    },
    95: {
      question: "A menos que se indique lo contrario, el límite de velocidad en una zona residencial es:",
      choices: [
        "35 mph",
        "30 mph",
        "25 mph"
      ],
      answerText: "25 mph"
    },
    96: {
      question: "¿Cuál de las siguientes afirmaciones es cierta acerca de las motocicletas?",
      choices: [
        "Las motocicletas son pequeñas y otros conductores las ven fácilmente",
        "Las motocicletas no pueden compartir el mismo carril con usted",
        "Siga a las motocicletas a una distancia mayor"
      ],
      answerText: "Siga a las motocicletas a una distancia mayor"
    },
    97: {
      question: "¿Cuál de las siguientes afirmaciones es cierta acerca de los camiones grandes?",
      choices: [
        "Tardan más en detenerse que los vehículos de pasajeros",
        "Todos tienen frenos de aire que les permiten detenerse rápidamente",
        "Son más fáciles de maniobrar que los vehículos de pasajeros"
      ],
      answerText: "Tardan más en detenerse que los vehículos de pasajeros"
    },
    98: {
      question: "Dos juegos de líneas dobles amarillas continuas separadas por dos pies o más:",
      choices: [
        "Pueden cruzarse solo para dar vuelta a la izquierda o una vuelta en U",
        "Deben tratarse como una barrera sólida y no deben cruzarse",
        "Pueden usarse para comenzar o terminar una vuelta a la izquierda"
      ],
      answerText: "Deben tratarse como una barrera sólida y no deben cruzarse"
    },
    99: {
      question: "Cuando hay una luz amarilla intermitente en un semáforo en una intersección, usted debe:",
      choices: [
        "Mantener su velocidad pero estar atento a otros vehículos",
        "Detenerse antes de entrar a la intersección",
        "Reducir la velocidad y cruzar la intersección con cuidado"
      ],
      answerText: "Reducir la velocidad y cruzar la intersección con cuidado"
    },
    100: {
      question: "Una persona puede viajar legalmente en la parte trasera de una camioneta pickup cuando:",
      choices: [
        "Los costados de la caja de la camioneta tienen al menos 24 pulgadas de altura",
        "La parte trasera de la camioneta está cubierta con una caseta (camper shell)",
        "Va en un asiento asegurado y usando un cinturón de seguridad aprobado"
      ],
      answerText: "Va en un asiento asegurado y usando un cinturón de seguridad aprobado"
    },
    101: {
      question: "Para retroceder su vehículo con seguridad, debe hacer todo lo siguiente EXCEPTO:",
      choices: [
        "Mirar sobre su hombro derecho mientras retrocede",
        "Revisar detrás de su vehículo antes de subir",
        "Tocar la bocina antes de retroceder"
      ],
      answerText: "Tocar la bocina antes de retroceder"
    },
    102: {
      question: "En un semáforo en rojo, usted espera para dar vuelta a la derecha. Un peatón a su derecha espera para cruzar la calle a la que usted desea entrar. ¿Quién tiene el derecho de paso cuando la luz cambia a verde?",
      choices: [
        "El peatón tiene el derecho de paso",
        "Usted tiene el derecho de paso solo si el cruce peatonal no está marcado",
        "Usted tiene el derecho de paso porque su semáforo está en verde"
      ],
      answerText: "El peatón tiene el derecho de paso"
    },
    103: {
      question: "Mientras conduce, ve una señal roja octagonal de STOP (ALTO). Usted debe:",
      choices: [
        "Reducir la velocidad y continuar con precaución",
        "Detenerse por completo en la línea de límite, ceder el paso a vehículos y peatones que llegaron primero y luego avanzar cuando sea seguro",
        "Detenerse solo si otros vehículos se acercan a la intersección"
      ],
      answerText: "Detenerse por completo en la línea de límite, ceder el paso a vehículos y peatones que llegaron primero y luego avanzar cuando sea seguro"
    },
    104: {
      question: "Una señal triangular roja y blanca de YIELD (CEDA EL PASO) significa:",
      choices: [
        "Detenerse siempre por completo primero",
        "Reducir la velocidad y ceder el derecho de paso a los vehículos y peatones que llegaron primero",
        "Usted tiene el derecho de paso sobre todos los demás vehículos"
      ],
      answerText: "Reducir la velocidad y ceder el derecho de paso a los vehículos y peatones que llegaron primero"
    },
    105: {
      question: "Una señal anaranjada en forma de diamante en una zona de construcción significa:",
      choices: [
        "Puede continuar conduciendo a velocidad normal",
        "Tenga precaución adicional; las multas aumentan en las zonas de construcción",
        "Deténgase siempre por completo cuando vea esta señal"
      ],
      answerText: "Tenga precaución adicional; las multas aumentan en las zonas de construcción"
    },
    106: {
      question: "Una señal blanca que dice SPEED LIMIT 65 significa:",
      choices: [
        "Puede conducir un poco más rápido en buenas condiciones climáticas",
        "La velocidad máxima legal en condiciones ideales es de 65 mph",
        "El límite mínimo de velocidad es de 65 mph"
      ],
      answerText: "La velocidad máxima legal en condiciones ideales es de 65 mph"
    },
    107: {
      question: "Una señal amarilla redonda con una X negra y dos letras R (RR) indica:",
      choices: [
        "Cruce de ferrocarril más adelante",
        "Intersección más adelante",
        "No entre"
      ],
      answerText: "Cruce de ferrocarril más adelante"
    },
    108: {
      question: "Una señal blanca con un círculo rojo y una barra blanca horizontal (DO NOT ENTER) significa:",
      choices: [
        "No entre — está a punto de entrar a una vía con tráfico en sentido contrario",
        "Reduzca la velocidad — hay vehículos saliendo",
        "Precaución — la carretera se estrecha más adelante"
      ],
      answerText: "No entre — está a punto de entrar a una vía con tráfico en sentido contrario"
    },
    109: {
      question: "Una señal que dice WRONG WAY significa:",
      choices: [
        "Está conduciendo en sentido contrario al tráfico; dé la vuelta o salga de inmediato cuando sea seguro",
        "La carretera más adelante va en la dirección equivocada",
        "No se permite dar vuelta en U"
      ],
      answerText: "Está conduciendo en sentido contrario al tráfico; dé la vuelta o salga de inmediato cuando sea seguro"
    },
    110: {
      question: "Una señal amarilla en forma de diamante es:",
      choices: [
        "Una señal reglamentaria que siempre debe obedecerse",
        "Una señal de advertencia que le alerta sobre condiciones o peligros en el camino más adelante",
        "Una señal de servicios que muestra gasolineras o alojamiento"
      ],
      answerText: "Una señal de advertencia que le alerta sobre condiciones o peligros en el camino más adelante"
    },
    111: {
      question: "Una señal verde en una autopista indica:",
      choices: [
        "Una salida de emergencia",
        "Entrada, salidas u orientación direccional de la autopista",
        "Que debe detenerse para pagar un peaje"
      ],
      answerText: "Entrada, salidas u orientación direccional de la autopista"
    },
    112: {
      question: "Una señal que dice NO PARKING significa:",
      choices: [
        "Puede estacionarse temporalmente hasta por 5 minutos",
        "Está prohibido estacionarse en esta área bajo cualquier circunstancia",
        "Solo los vehículos de emergencia pueden estacionarse aquí"
      ],
      answerText: "Está prohibido estacionarse en esta área bajo cualquier circunstancia"
    },
    113: {
      question: "Una señal rectangular azul en una autopista indica:",
      choices: [
        "Reglamentos de límite de velocidad",
        "Servicios para viajeros como gasolina, comida o alojamiento",
        "Advertencias de peligro"
      ],
      answerText: "Servicios para viajeros como gasolina, comida o alojamiento"
    },
    114: {
      question: "Una señal café (marrón) en una carretera indica:",
      choices: [
        "Zona industrial",
        "Áreas de recreación pública, parques o sitios de interés cultural o histórico",
        "Zona de inundación"
      ],
      answerText: "Áreas de recreación pública, parques o sitios de interés cultural o histórico"
    },
    115: {
      question: "Las líneas blancas en la carretera separan:",
      choices: [
        "El tráfico que se mueve en direcciones opuestas",
        "Los carriles de tráfico que se mueven en la misma dirección",
        "Solo los carriles para bicicletas"
      ],
      answerText: "Los carriles de tráfico que se mueven en la misma dirección"
    },
    116: {
      question: "Una línea blanca discontinua en la carretera significa:",
      choices: [
        "No rebasar",
        "Puede cambiar de carril o rebasar cuando sea seguro",
        "Borde de la carretera"
      ],
      answerText: "Puede cambiar de carril o rebasar cuando sea seguro"
    },
    117: {
      question: "Una señal de SCHOOL ZONE (ZONA ESCOLAR) significa:",
      choices: [
        "Puede conducir al límite de velocidad habitual en todo momento",
        "Reduzca la velocidad y preste mucha atención; el límite de velocidad en una zona escolar es de 25 mph",
        "Siempre puede estacionarse frente a la escuela"
      ],
      answerText: "Reduzca la velocidad y preste mucha atención; el límite de velocidad en una zona escolar es de 25 mph"
    },
    118: {
      question: "Una señal amarilla de advertencia que muestra dos figuras caminando (PED XING) significa:",
      choices: [
        "Cruce peatonal más adelante",
        "Se prohíbe cruzar a los peatones",
        "Calle exclusiva para peatones"
      ],
      answerText: "Cruce peatonal más adelante"
    },
    119: {
      question: "Una señal de ONE WAY con una flecha significa:",
      choices: [
        "Puede conducir en cualquier dirección",
        "El tráfico en esta calle circula únicamente en la dirección de la flecha",
        "Debe girar únicamente en la dirección de la flecha"
      ],
      answerText: "El tráfico en esta calle circula únicamente en la dirección de la flecha"
    },
    120: {
      question: "Una acera pintada de amarillo significa:",
      choices: [
        "No estacionarse bajo ninguna circunstancia",
        "Detenerse temporalmente solo para subir o bajar pasajeros o cargar/descargar mercancía",
        "Se permite estacionarse hasta por 30 minutos"
      ],
      answerText: "Detenerse temporalmente solo para subir o bajar pasajeros o cargar/descargar mercancía"
    },
    121: {
      question: "¿Cómo pueden usar legalmente un teléfono celular mientras conducen en California los conductores de 18 años o mayores?",
      choices: [
        "Normalmente, siempre y cuando la llamada sea breve",
        "Solo con dispositivo de manos libres, como usando Bluetooth",
        "El uso del teléfono celular está estrictamente prohibido bajo cualquier circunstancia"
      ],
      answerText: "Solo con dispositivo de manos libres, como usando Bluetooth"
    },
    122: {
      question: "¿Puede un conductor menor de 18 años usar un teléfono celular mientras conduce?",
      choices: [
        "Sí, si usa un dispositivo de manos libres",
        "Sí, únicamente en situaciones de emergencia",
        "No, está estrictamente prohibido incluso con un dispositivo de manos libres"
      ],
      answerText: "No, está estrictamente prohibido incluso con un dispositivo de manos libres"
    },
    123: {
      question: "En California, es ilegal que un conductor menor de 21 años conduzca con una BAC de:",
      choices: [
        "0.01% o más",
        "0.05% o más",
        "0.08% o más"
      ],
      answerText: "0.01% o más"
    },
    124: {
      question: "En California, es ilegal que un conductor de vehículo comercial conduzca con una BAC de:",
      choices: [
        "0.04% o más",
        "0.06% o más",
        "0.08% o más"
      ],
      answerText: "0.04% o más"
    },
    125: {
      question: "Un niño menor de 2 años o que pese menos de 40 libras debe viajar en:",
      choices: [
        "Un asiento de seguridad infantil mirando hacia adelante en el asiento trasero",
        "Un asiento de seguridad infantil mirando hacia atrás en el asiento trasero",
        "Un asiento trasero regular con cinturón de seguridad"
      ],
      answerText: "Un asiento de seguridad infantil mirando hacia atrás en el asiento trasero"
    },
    126: {
      question: "Los niños deben ir asegurados en un asiento de seguridad infantil o asiento elevador hasta:",
      choices: [
        "Los 6 años de edad",
        "Los 8 años de edad o una estatura de 4 pies y 9 pulgadas",
        "Los 12 años de edad"
      ],
      answerText: "Los 8 años de edad o una estatura de 4 pies y 9 pulgadas"
    },
    127: {
      question: "Durante los primeros 12 meses, un conductor menor de 18 años con licencia provisional no puede conducir durante qué horario (a menos que esté acompañado por un adulto con licencia)?",
      choices: [
        "Entre las 10:00 p.m. y las 5:00 a.m.",
        "Entre las 11:00 p.m. y las 5:00 a.m.",
        "Entre las 12:00 a.m. y las 6:00 a.m."
      ],
      answerText: "Entre las 11:00 p.m. y las 5:00 a.m."
    },
    128: {
      question: "Durante los primeros 12 meses, ¿puede un conductor menor de 18 años con licencia provisional transportar pasajeros menores de 20 años?",
      choices: [
        "Sí, hasta 1 pasajero",
        "Sí, si son hermanos de la familia",
        "No, a menos que esté acompañado por un adulto con licencia de 25 años de edad o mayor"
      ],
      answerText: "No, a menos que esté acompañado por un adulto con licencia de 25 años de edad o mayor"
    },
    129: {
      question: "¿A cuántos pies de distancia como mínimo debe estacionarse de una boca de incendios (hidrante)?",
      choices: [
        "10 pies",
        "15 pies",
        "20 pies"
      ],
      answerText: "15 pies"
    },
    130: {
      question: "¿A cuántos pies de distancia como mínimo debe estacionarse de un cruce peatonal en una intersección?",
      choices: [
        "15 pies",
        "20 pies",
        "25 pies"
      ],
      answerText: "20 pies"
    },
    131: {
      question: "En California, un carril HOV (vehículos de alta ocupación) o carril de viaje compartido (carpool) generalmente requiere que el vehículo lleve al menos cuántos ocupantes (incluido el conductor)?",
      choices: [
        "1 persona",
        "2 personas",
        "3 personas"
      ],
      answerText: "2 personas"
    },
    132: {
      question: "Si se revienta una llanta mientras conduce a alta velocidad, usted debe:",
      choices: [
        "Frenar de inmediato y salirse rápidamente hacia el acotamiento",
        "Sujetar el volante con firmeza, reducir la velocidad gradualmente y salir de la carretera despacio",
        "Girar bruscamente el volante en dirección contraria para mantener el equilibrio"
      ],
      answerText: "Sujetar el volante con firmeza, reducir la velocidad gradualmente y salir de la carretera despacio"
    },
    133: {
      question: "Si los frenos fallan repentinamente, usted debe:",
      choices: [
        "Jalar el freno de estacionamiento de inmediato con toda su fuerza",
        "Apagar el motor para desacelerar el vehículo",
        "Bombear los frenos rápidamente, cambiar a una velocidad más baja y usar el acotamiento si es necesario"
      ],
      answerText: "Bombear los frenos rápidamente, cambiar a una velocidad más baja y usar el acotamiento si es necesario"
    },
    134: {
      question: "¿Qué significa la \"Ley Básica de Velocidad\" de California?",
      choices: [
        "Siempre debe conducir al límite de velocidad indicado",
        "Debe conducir a una velocidad segura para las condiciones actuales de la carretera y del clima, incluso si es menor al límite indicado",
        "Puede exceder el límite de velocidad indicado en 10 mph en circunstancias especiales"
      ],
      answerText: "Debe conducir a una velocidad segura para las condiciones actuales de la carretera y del clima, incluso si es menor al límite indicado"
    },
    135: {
      question: "¿Qué método recomienda el Manual del Automovilista de California para verificar una distancia de seguimiento segura?",
      choices: [
        "Mantenerse de 1 a 2 longitudes de vehículo detrás en todo momento",
        "Usar la regla de los 3 segundos — esperar a que el vehículo de adelante pase un objeto fijo y luego contar 3 segundos",
        "Mantener al menos 100 pies de distancia"
      ],
      answerText: "Usar la regla de los 3 segundos — esperar a que el vehículo de adelante pase un objeto fijo y luego contar 3 segundos"
    },
    136: {
      question: "Si otro conductor maneja de forma agresiva y lo sigue de manera amenazante (furia al volante), usted debe:",
      choices: [
        "Detenerse y enfrentar al conductor para resolver el problema",
        "Acelerar para alejarse lo más rápido posible",
        "No involucrarse; conducir hasta una estación de policía o una zona pública concurrida"
      ],
      answerText: "No involucrarse; conducir hasta una estación de policía o una zona pública concurrida"
    },
    137: {
      question: "En California, ¿cuándo está obligado a encender los faros delanteros?",
      choices: [
        "Solo entre el atardecer y el amanecer",
        "Cuando la visibilidad sea menor a 1,000 pies, o entre el atardecer y el amanecer",
        "Cuando la visibilidad sea menor a 500 pies, o entre el atardecer y el amanecer"
      ],
      answerText: "Cuando la visibilidad sea menor a 1,000 pies, o entre el atardecer y el amanecer"
    },
    138: {
      question: "En California, ¿cuál es el tipo mínimo de seguro que todo conductor está legalmente obligado a tener?",
      choices: [
        "Seguro contra todo riesgo (cobertura amplia)",
        "Seguro de responsabilidad civil",
        "Seguro de colisión"
      ],
      answerText: "Seguro de responsabilidad civil"
    },
    139: {
      question: "Si su vehículo comienza a patinar, usted debe:",
      choices: [
        "Frenar bruscamente de inmediato para detener el vehículo",
        "Girar el volante en la dirección opuesta al patinazo",
        "Soltar suavemente el pedal del acelerador y girar el volante en la dirección hacia donde desea ir"
      ],
      answerText: "Soltar suavemente el pedal del acelerador y girar el volante en la dirección hacia donde desea ir"
    },
    140: {
      question: "¿Cuál es el límite máximo de velocidad en un callejón en California?",
      choices: [
        "10 mph",
        "15 mph",
        "25 mph"
      ],
      answerText: "15 mph"
    },
    141: {
      question: "¿Cuál es el límite de velocidad en una intersección sin visibilidad donde no puede ver el tráfico transversal?",
      choices: [
        "25 mph",
        "15 mph",
        "20 mph"
      ],
      answerText: "15 mph"
    },
    142: {
      question: "Cuando se encuentra a menos de 100 pies de un cruce de ferrocarril donde no puede ver a 400 pies en ambas direcciones, ¿cuál es el límite de velocidad?",
      choices: [
        "25 mph",
        "20 mph",
        "15 mph"
      ],
      answerText: "15 mph"
    },
    143: {
      question: "¿Cuál es el límite máximo de velocidad en una autopista de California cuando no hay una señal de límite de velocidad?",
      choices: [
        "55 mph",
        "65 mph",
        "70 mph"
      ],
      answerText: "65 mph"
    },
    144: {
      question: "¿Cuál es el límite máximo legal de velocidad al conducir cerca de una escuela mientras haya niños presentes?",
      choices: [
        "15 mph",
        "35 mph",
        "25 mph"
      ],
      answerText: "25 mph"
    },
    145: {
      question: "¿Cuándo es más probable que las carreteras estén más resbaladizas?",
      choices: [
        "Durante una lluvia intensa y continua",
        "Durante la primera lluvia después de un largo periodo seco",
        "Después de que ha estado lloviendo por un rato"
      ],
      answerText: "Durante la primera lluvia después de un largo periodo seco"
    },
    146: {
      question: "¿Con cuántos pies de anticipación como mínimo debe poner la direccional antes de dar una vuelta?",
      choices: [
        "50 pies",
        "100 pies",
        "200 pies"
      ],
      answerText: "100 pies"
    },
    147: {
      question: "Al acercarse a una curva cerrada, ¿cuándo debe reducir la velocidad?",
      choices: [
        "Antes de entrar en la curva",
        "Mientras conduce por la curva",
        "Después de llegar a la mitad de la curva"
      ],
      answerText: "Antes de entrar en la curva"
    },
    148: {
      question: "Al rebasar a un ciclista en la carretera, la ley de California exige dejar al menos cuánta distancia de separación?",
      choices: [
        "2 pies",
        "3 pies",
        "4 pies"
      ],
      answerText: "3 pies"
    },
    149: {
      question: "Puede entrar a un carril para bicicletas para prepararse para dar vuelta a la derecha solo cuando esté:",
      choices: [
        "A menos de 100 pies de la vuelta",
        "A menos de 200 pies de la vuelta",
        "A menos de 300 pies de la vuelta"
      ],
      answerText: "A menos de 200 pies de la vuelta"
    },
    150: {
      question: "Antes de rebasar a un vehículo por la izquierda en una carretera de dos carriles, debe tener una vista despejada del camino adelante por al menos:",
      choices: [
        "100 pies",
        "400 pies",
        "1/3 de milla (aproximadamente 1,760 pies)"
      ],
      answerText: "1/3 de milla (aproximadamente 1,760 pies)"
    },
    151: {
      question: "En una intersección en T sin señales ni semáforos, ¿quién tiene el derecho de paso?",
      choices: [
        "Los vehículos en la calle que continúa derecho",
        "Los vehículos en la calle que termina en la T",
        "El vehículo que llegue primero"
      ],
      answerText: "Los vehículos en la calle que continúa derecho"
    },
    152: {
      question: "Cuando dos vehículos llegan al mismo tiempo a una intersección sin señales de control, usted debe ceder el derecho de paso a:",
      choices: [
        "El vehículo a su izquierda",
        "El vehículo a su derecha",
        "El vehículo más grande"
      ],
      answerText: "El vehículo a su derecha"
    },
    153: {
      question: "Al dar una vuelta a la izquierda sin protección con luz verde fija (sin flecha verde), usted debe:",
      choices: [
        "Esperar una flecha verde antes de girar",
        "Entrar a la intersección y ceder el paso al tráfico que viene en sentido contrario",
        "Girar de inmediato porque tiene luz verde"
      ],
      answerText: "Entrar a la intersección y ceder el paso al tráfico que viene en sentido contrario"
    },
    154: {
      question: "Al entrar a una vía pública desde una entrada privada o un estacionamiento, usted debe:",
      choices: [
        "Salir lo más rápido posible para no bloquear el tráfico",
        "Ceder el derecho de paso a los vehículos en la vía y a los peatones",
        "Tocar la bocina para advertir a otros conductores"
      ],
      answerText: "Ceder el derecho de paso a los vehículos en la vía y a los peatones"
    },
    155: {
      question: "Al entrar a una glorieta (rotonda), debe ceder el derecho de paso a:",
      choices: [
        "Los vehículos que entran a la glorieta al mismo tiempo",
        "El tráfico que ya circula dentro de la glorieta",
        "Los vehículos que salen de la glorieta"
      ],
      answerText: "El tráfico que ya circula dentro de la glorieta"
    },
    156: {
      question: "¿Cuándo puede rebasar legalmente a un vehículo por la derecha?",
      choices: [
        "Cuando el vehículo de adelante está dando o está a punto de dar vuelta a la izquierda",
        "Cuando el vehículo de adelante está dando o está a punto de dar vuelta a la derecha",
        "Solo en carreteras con tres o más carriles"
      ],
      answerText: "Cuando el vehículo de adelante está dando o está a punto de dar vuelta a la izquierda"
    },
    157: {
      question: "¿Puede salirse de la carretera pavimentada para rebasar a otro vehículo?",
      choices: [
        "Sí, si el vehículo de adelante está dando vuelta a la izquierda y el acotamiento es lo suficientemente ancho",
        "Sí, si puede hacerse con seguridad",
        "No, bajo ninguna circunstancia"
      ],
      answerText: "No, bajo ninguna circunstancia"
    },
    158: {
      question: "Si un oficial de policía le indica que avance con un semáforo en rojo, ¿qué debe hacer?",
      choices: [
        "Esperar a que la luz cambie a verde antes de avanzar",
        "Avanzar con precaución vigilando el tráfico transversal",
        "Obedecer las indicaciones del oficial de policía"
      ],
      answerText: "Obedecer las indicaciones del oficial de policía"
    },
    159: {
      question: "Se aproxima a un semáforo que ha estado en verde durante mucho tiempo (luz verde prolongada). Usted debe:",
      choices: [
        "Acelerar para pasar antes de que cambie la luz",
        "Estar preparado para reducir la velocidad o detenerse",
        "Mantener su velocidad porque la luz sigue en verde"
      ],
      answerText: "Estar preparado para reducir la velocidad o detenerse"
    },
    160: {
      question: "Una flecha amarilla intermitente en un semáforo para un carril de vuelta significa:",
      choices: [
        "Puede girar de inmediato sin ceder el paso",
        "No gire; espere una luz verde",
        "Puede girar después de ceder el paso al tráfico en sentido contrario y a los peatones"
      ],
      answerText: "Puede girar después de ceder el paso al tráfico en sentido contrario y a los peatones"
    },
    161: {
      question: "Una acera pintada de verde significa:",
      choices: [
        "No estacionarse bajo ninguna circunstancia",
        "Se permite estacionarse por un tiempo limitado (generalmente indicado en una señal o pintado en la acera)",
        "El estacionamiento está reservado para personas discapacitadas con cartel"
      ],
      answerText: "Se permite estacionarse por un tiempo limitado (generalmente indicado en una señal o pintado en la acera)"
    },
    162: {
      question: "¿Dónde puede guardar legalmente un envase sellado de alcohol en su vehículo?",
      choices: [
        "En cualquier lugar dentro del vehículo",
        "En una guantera con llave",
        "En la cajuela (maletero), o detrás del último asiento vertical donde no se sienten pasajeros"
      ],
      answerText: "En la cajuela (maletero), o detrás del último asiento vertical donde no se sienten pasajeros"
    },
    163: {
      question: "La cantidad de alcohol en 1.5 onzas de licor de 80 grados (un trago) equivale a cuántas onzas de cerveza?",
      choices: [
        "24 onzas",
        "36 onzas",
        "12 onzas"
      ],
      answerText: "12 onzas"
    },
    164: {
      question: "Según la ley \"Muévase de Carril\" (\"Move Over\") de California, cuando vea un vehículo de emergencia o una grúa detenidos a un costado del camino con luces intermitentes, usted debe:",
      choices: [
        "Cambiarse de carril y reducir la velocidad",
        "Detenerse por completo hasta que se apaguen las luces",
        "Seguir esta regla únicamente en autopistas"
      ],
      answerText: "Cambiarse de carril y reducir la velocidad"
    },
    165: {
      question: "¿A cuántos pies de distancia como mínimo debe mantenerse detrás de un vehículo de emergencia que lleva encendidas sus luces intermitentes y sirena?",
      choices: [
        "200 pies",
        "300 pies",
        "500 pies"
      ],
      answerText: "300 pies"
    },
    166: {
      question: "Si un pasajero menor de 16 años en su vehículo no lleva puesto el cinturón de seguridad, ¿quién recibirá la infracción?",
      choices: [
        "El pasajero",
        "El conductor",
        "El padre o tutor del pasajero"
      ],
      answerText: "El conductor"
    },
    167: {
      question: "¿Qué dice la ley de California sobre la \"circulación entre carriles\" (lane splitting) para motocicletas?",
      choices: [
        "Es ilegal bajo cualquier circunstancia",
        "Es legal solo cuando todo el tráfico está completamente detenido",
        "Es legal (las motocicletas pueden circular entre carriles de tráfico)"
      ],
      answerText: "Es legal (las motocicletas pueden circular entre carriles de tráfico)"
    },
    168: {
      question: "Al seguir a una motocicleta, debe mantener una distancia de seguimiento de al menos cuántos segundos?",
      choices: [
        "2 segundos",
        "3 segundos",
        "4 segundos"
      ],
      answerText: "4 segundos"
    },
    169: {
      question: "¿Cómo debe tratar dos juegos de líneas dobles amarillas continuas separadas por 2 pies o más?",
      choices: [
        "Puede cruzarlas solo para entrar a una entrada residencial o negocio",
        "Trátelas como una barrera sólida; no las cruce por ningún motivo",
        "Puede cruzarlas cuando el camino esté despejado y haya buena visibilidad"
      ],
      answerText: "Trátelas como una barrera sólida; no las cruce por ningún motivo"
    },
    170: {
      question: "Un autobús escolar detenido más adelante tiene encendidas sus luces amarillas intermitentes de advertencia (aún no rojas). ¿Qué debe hacer?",
      choices: [
        "Detenerse de inmediato",
        "Reducir la velocidad y prepararse para detenerse",
        "Rebasar con cuidado por la izquierda"
      ],
      answerText: "Reducir la velocidad y prepararse para detenerse"
    },
    171: {
      question: "En una intersección con banquetas (aceras) pero sin líneas pintadas de cruce peatonal (un cruce peatonal sin marcar), ¿qué deben hacer los conductores?",
      choices: [
        "No necesita detenerse porque no hay cruce peatonal pintado; los peatones deben esperar",
        "Ceder el derecho de paso a los peatones igual que en un cruce peatonal marcado",
        "Reducir ligeramente la velocidad y continuar conduciendo"
      ],
      answerText: "Ceder el derecho de paso a los peatones igual que en un cruce peatonal marcado"
    },
    172: {
      question: "Está dando vuelta a la derecha con luz verde y un peatón está cruzando la calle hacia la cual usted gira. ¿Qué debe hacer?",
      choices: [
        "Completar su vuelta porque tiene luz verde",
        "Tocar la bocina para advertir al peatón y girar con precaución",
        "Detenerse y ceder el derecho de paso al peatón"
      ],
      answerText: "Detenerse y ceder el derecho de paso al peatón"
    },
    173: {
      question: "Está dando vuelta a la izquierda con luz verde y un peatón está cruzando la calle hacia la cual usted gira. Usted debe:",
      choices: [
        "Girar de inmediato porque tiene luz verde y los vehículos tienen prioridad",
        "Detenerse y ceder el derecho de paso al peatón",
        "Tocar la bocina para advertir al peatón y girar con precaución"
      ],
      answerText: "Detenerse y ceder el derecho de paso al peatón"
    },
    174: {
      question: "Un peatón está cruzando la calle fuera de un cruce peatonal designado (cruce indebido). ¿Qué debe hacer?",
      choices: [
        "Seguir conduciendo porque la ley da el derecho de paso a los conductores",
        "Tocar la bocina y pasar con precaución",
        "Ejercer siempre el debido cuidado y hacer todo lo posible por evitar una colisión"
      ],
      answerText: "Ejercer siempre el debido cuidado y hacer todo lo posible por evitar una colisión"
    },
    175: {
      question: "Está saliendo en reversa de un espacio en un estacionamiento y ve a un peatón caminando detrás de su vehículo. Usted debe:",
      choices: [
        "Tocar la bocina y continuar retrocediendo despacio",
        "Detenerse y permitir que el peatón pase primero",
        "Retroceder despacio porque el peatón ya debería ver su vehículo"
      ],
      answerText: "Detenerse y permitir que el peatón pase primero"
    },
    176: {
      question: "Los conductores deben ceder el derecho de paso a los peatones:",
      choices: [
        "Solo cuando los peatones están en un cruce peatonal pintado",
        "Solo cuando la señal peatonal está en verde",
        "Tanto en cruces peatonales marcados como en los no marcados"
      ],
      answerText: "Tanto en cruces peatonales marcados como en los no marcados"
    },
    177: {
      question: "El vehículo que va delante de usted se detiene en un cruce peatonal para dejar cruzar a un peatón. ¿Qué debe hacer?",
      choices: [
        "Rebasar al vehículo detenido por la derecha y seguir conduciendo",
        "Tocar la bocina para avisarle al conductor de adelante que tiene prisa",
        "Detenerse también; nunca rebase a un vehículo que se ha detenido por un peatón"
      ],
      answerText: "Detenerse también; nunca rebase a un vehículo que se ha detenido por un peatón"
    },
    178: {
      question: "Su semáforo cambia a verde, pero un peatón aún está cruzando en su carril. ¿Qué debe hacer?",
      choices: [
        "Avanzar porque tiene luz verde",
        "Tocar ligeramente la bocina para animar al peatón a cruzar más rápido",
        "Esperar hasta que el peatón haya despejado su carril"
      ],
      answerText: "Esperar hasta que el peatón haya despejado su carril"
    },
    179: {
      question: "Un peatón adulto mayor está cruzando lentamente la calle en un cruce peatonal cuando su semáforo cambia a verde. Usted debe:",
      choices: [
        "Avanzar porque tiene luz verde",
        "Tocar ligeramente la bocina para avisarle que la luz está en verde",
        "Esperar hasta que el peatón haya cruzado la calle con seguridad"
      ],
      answerText: "Esperar hasta que el peatón haya cruzado la calle con seguridad"
    },
    180: {
      question: "¿Cuál de las siguientes afirmaciones es la más exacta respecto al derecho de paso peatonal en California?",
      choices: [
        "Los conductores siempre tienen el derecho de paso cuando tienen luz verde",
        "Los peatones tienen el derecho de paso solo en cruces peatonales con semáforos",
        "Los conductores siempre deben ceder el derecho de paso a los peatones tanto en cruces peatonales marcados como no marcados"
      ],
      answerText: "Los conductores siempre deben ceder el derecho de paso a los peatones tanto en cruces peatonales marcados como no marcados"
    },
    181: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre los cinturones de seguridad?",
      choices: [
        "Los pasajeros mayores de 16 años en el asiento trasero no necesitan usar cinturón de seguridad",
        "El conductor es responsable de asegurarse de que todos los pasajeros menores de 16 años usen el cinturón de seguridad",
        "Los cinturones de seguridad son obligatorios solo en los asientos delanteros"
      ],
      answerText: "El conductor es responsable de asegurarse de que todos los pasajeros menores de 16 años usen el cinturón de seguridad"
    },
    182: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre entrar a una autopista?",
      choices: [
        "El tráfico que ya circula por la autopista debe reducir la velocidad y ceder el paso a los vehículos que entran desde una rampa de entrada",
        "Debe igualar la velocidad del tráfico de la autopista antes de incorporarse a ella",
        "Puede detenerse al final de una rampa de entrada para esperar un espacio en el tráfico de la autopista"
      ],
      answerText: "Debe igualar la velocidad del tráfico de la autopista antes de incorporarse a ella"
    },
    183: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre el uso de los faros delanteros en lluvia o neblina?",
      choices: [
        "Use las luces altas en la neblina para ver mejor",
        "No se requieren los faros delanteros cuando llueve ligeramente",
        "Siempre que deba usar los limpiaparabrisas, también debe encender los faros delanteros"
      ],
      answerText: "Siempre que deba usar los limpiaparabrisas, también debe encender los faros delanteros"
    },
    184: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre cambiar de carril con seguridad?",
      choices: [
        "Si usa su direccional, no necesita revisar sus puntos ciegos",
        "No necesita poner la direccional si no ve vehículos cerca",
        "Ponga siempre la direccional, revise sus espejos y verifique su punto ciego antes de cada cambio de carril"
      ],
      answerText: "Ponga siempre la direccional, revise sus espejos y verifique su punto ciego antes de cada cambio de carril"
    },
    185: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre conducir con sueño?",
      choices: [
        "Escuchar música a volumen alto o beber café elimina eficazmente el sueño",
        "Conducir con sueño es tan peligroso como conducir bajo la influencia del alcohol o drogas",
        "Conducir más rápido ayuda a mantener el cuerpo más alerta"
      ],
      answerText: "Conducir con sueño es tan peligroso como conducir bajo la influencia del alcohol o drogas"
    },
    186: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre los efectos del alcohol al conducir?",
      choices: [
        "Comer antes de beber evita que el alcohol afecte su forma de conducir",
        "El café o una ducha fría ayudan a reducir más rápido el nivel de alcohol en la sangre",
        "Incluso pequeñas cantidades de alcohol afectan el juicio y la concentración necesarios para conducir"
      ],
      answerText: "Incluso pequeñas cantidades de alcohol afectan el juicio y la concentración necesarios para conducir"
    },
    187: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre compartir la carretera con los ciclistas?",
      choices: [
        "Los ciclistas deben circular solo por el acotamiento y no pueden usar los carriles de vehículos",
        "Puede rebasar a un ciclista dentro del mismo carril si la carretera parece lo suficientemente ancha",
        "Los ciclistas tienen derecho a usar los carriles de vehículos y usted debe tratarlos como a otros vehículos"
      ],
      answerText: "Los ciclistas tienen derecho a usar los carriles de vehículos y usted debe tratarlos como a otros vehículos"
    },
    188: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre una intersección con alto en las cuatro esquinas (four-way stop)?",
      choices: [
        "Un vehículo que llega después en la calle principal tiene el derecho de paso",
        "El primer vehículo en llegar pasa primero; si dos llegan al mismo tiempo, ceda el paso al vehículo a su derecha",
        "Los vehículos que viajan de norte a sur tienen el derecho de paso sobre el tráfico de este a oeste"
      ],
      answerText: "El primer vehículo en llegar pasa primero; si dos llegan al mismo tiempo, ceda el paso al vehículo a su derecha"
    },
    189: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre seguir demasiado de cerca a otro vehículo?",
      choices: [
        "Seguir demasiado de cerca ahorra combustible al reducir la resistencia del viento",
        "Seguir demasiado de cerca es una de las principales causas de colisiones por alcance trasero",
        "Si conduce a menos de 25 mph, no necesita dejar mucha distancia de seguimiento"
      ],
      answerText: "Seguir demasiado de cerca es una de las principales causas de colisiones por alcance trasero"
    },
    190: {
      question: "¿Cuál de las siguientes afirmaciones es cierta sobre conducir bajo la lluvia?",
      choices: [
        "Reduzca ligeramente la velocidad y mantenga la misma distancia de seguimiento",
        "El pavimento mojado da mejor agarre a las llantas, acortando la distancia de frenado",
        "Reduzca la velocidad y aumente su distancia de seguimiento porque las carreteras mojadas dificultan el frenado"
      ],
      answerText: "Reduzca la velocidad y aumente su distancia de seguimiento porque las carreteras mojadas dificultan el frenado"
    },
    191: {
      question: "La forma correcta de estacionarse en paralelo es:",
      choices: [
        "Entrar directamente al espacio de estacionamiento sin detenerse",
        "Detenerse junto al vehículo que está delante del espacio y luego entrar en reversa al espacio",
        "Detenerse junto al vehículo que está detrás del espacio y luego entrar hacia adelante al espacio"
      ],
      answerText: "Detenerse junto al vehículo que está delante del espacio y luego entrar en reversa al espacio",
      explanation: "Para estacionarse en paralelo correctamente, deténgase en paralelo junto al vehículo delante del espacio disponible y entre en reversa en ángulo en lugar de entrar de frente.",
      tip: "Regla fácil: deténgase junto al auto de adelante y entre en reversa."
    },
    192: {
      question: "¿A cuántos pies de distancia de un vehículo que viene en sentido contrario debe cambiar sus luces altas a luces bajas?",
      choices: [
        "900 pies",
        "500 pies",
        "700 pies"
      ],
      answerText: "500 pies",
      explanation: "La ley de California exige cambiar las luces altas a luces bajas a menos de 500 pies de un vehículo que viene en sentido contrario y a menos de 300 pies cuando sigue a otro vehículo.",
      tip: "En sentido contrario = 500 pies / Siguiendo a otro = 300 pies.",
      terms: {
        "Luces altas": "Faros brillantes para carreteras oscuras y despejadas sin tráfico cercano",
        "Luces bajas": "Faros atenuados para tráfico en sentido contrario o cercano"
      }
    },
    193: {
      question: "Cuando se aproxima a una intersección y una persona en silla de ruedas motorizada está cruzando en el cruce peatonal, usted debe:",
      choices: [
        "Permanecer detenido detrás de la línea del cruce peatonal hasta que la silla de ruedas haya cruzado con seguridad",
        "Detenerse solo hasta que la silla de ruedas haya despejado la trayectoria de su vehículo",
        "Avanzar si la silla de ruedas se detiene a mitad del cruce"
      ],
      answerText: "Permanecer detenido detrás de la línea del cruce peatonal hasta que la silla de ruedas haya cruzado con seguridad",
      explanation: "Los conductores deben esperar pacientemente detrás del cruce peatonal hasta que una persona que usa silla de ruedas u otro dispositivo de movilidad haya cruzado por completo la calle, no solo despejado su carril.",
      tip: "Usuario en silla de ruedas = espere hasta que termine de cruzar al 100%.",
      terms: {
        "Silla de ruedas motorizada": "Dispositivo de movilidad impulsado por motor utilizado por personas con discapacidades"
      }
    },
    194: {
      question: "¿Cuál es la causa más común de las colisiones de tráfico?",
      choices: [
        "Prestar demasiada atención a su entorno",
        "Flujo de tráfico más fluido",
        "Distracciones del conductor"
      ],
      answerText: "Distracciones del conductor",
      explanation: "La falta de atención y las distracciones del conductor —como usar el teléfono celular, comer o conversar con los pasajeros— son las principales causas de colisiones de tráfico.",
      tip: "Distracción del conductor = peligro #1 en el camino."
    },
    195: {
      question: "Un conductor que huye deliberadamente de un agente del orden público y causa lesiones corporales graves a otra persona puede ser sancionado con:",
      choices: [
        "Prisión estatal de hasta siete años",
        "Una multa de no más de $1,000",
        "Clases obligatorias de manejo de la ira"
      ],
      answerText: "Prisión estatal de hasta siete años",
      explanation: "Según la ley de California, evadir deliberadamente a un agente del orden público y causar lesiones corporales graves es un delito grave sancionable con hasta siete años en prisión estatal.",
      tip: "Huir de la policía + lesiones graves = hasta 7 años en prisión estatal."
    },
    196: {
      question: "Además de poner el freno de estacionamiento, ¿qué más debe hacer al estacionarse en una pendiente?",
      choices: [
        "Asegurarse de que las ruedas delanteras queden paralelas a la carretera",
        "Dejar el vehículo en neutral",
        "Poner el vehículo en estacionamiento/Park (o en una velocidad si es transmisión manual)"
      ],
      answerText: "Poner el vehículo en estacionamiento/Park (o en una velocidad si es transmisión manual)",
      explanation: "Al estacionarse en una pendiente, siempre ponga el freno de estacionamiento y coloque la palanca en Park (P) para evitar que el vehículo ruede. En transmisión manual, ponga primera velocidad o reversa.",
      tip: "Estacionar en pendiente = freno de estacionamiento + Park (nunca en neutral).",
      terms: {
        "Park (P)": "Posición de la transmisión automática que bloquea las ruedas motrices",
        "Freno de estacionamiento": "Freno de mano o emergencia usado para mantener inmóvil un vehículo estacionado"
      }
    },
    197: {
      question: "Al completar una vuelta a la derecha, ¿en qué carril debe terminar?",
      choices: [
        "En cualquier carril libre",
        "En el carril más cercano a la acera izquierda",
        "En el carril más cercano a la acera derecha"
      ],
      answerText: "En el carril más cercano a la acera derecha",
      explanation: "Comience una vuelta a la derecha desde el carril del extremo derecho y termínela en el carril más cercano a la acera derecha, en lugar de abrirse hacia un carril izquierdo.",
      tip: "Vuelta a la derecha = comience a la derecha, termine a la derecha."
    },
    198: {
      question: "¿Cuándo debe obedecer las indicaciones de un guardia de cruce escolar?",
      choices: [
        "En todo momento",
        "Solo durante el horario escolar",
        "Solo cuando haya niños presentes frente a la escuela"
      ],
      answerText: "En todo momento",
      explanation: "Los guardias de cruce escolar tienen autoridad legal para dirigir el tráfico. Los conductores siempre deben obedecer sus indicaciones, haya o no niños visibles en ese momento.",
      tip: "Guardia de cruce escolar = obedezca siempre (misma autoridad que la policía).",
      terms: {
        "Guardia de cruce escolar": "Persona autorizada que dirige el tráfico en cruces peatonales, generalmente cerca de escuelas"
      }
    },
    199: {
      question: "¿Cuál de las siguientes acciones es ilegal mientras conduce en California?",
      choices: [
        "Usar audífonos o tapones para los oídos que cubran ambos oídos",
        "Usar un auricular o tapón que cubra solo un oído",
        "Usar el control de velocidad crucero en una calle residencial"
      ],
      answerText: "Usar audífonos o tapones para los oídos que cubran ambos oídos",
      explanation: "La ley de California prohíbe usar audífonos, auriculares o tapones en o sobre ambos oídos mientras conduce porque bloquean sonidos importantes del tráfico; cubrir un solo oído sí está permitido.",
      tip: "Ambos oídos cubiertos = ilegal / Un oído = legal."
    },
    200: {
      question: "El tráfico es pesado y avanza lentamente, y debe cruzar vías del tren antes de la intersección que está adelante. Usted debe:",
      choices: [
        "Comenzar a cruzar tan pronto como el vehículo de adelante empiece a cruzar las vías",
        "Detenerse sobre las vías hasta que el semáforo de la intersección cambie a verde",
        "Esperar hasta estar seguro de que todo su vehículo podrá cruzar las vías por completo"
      ],
      answerText: "Esperar hasta estar seguro de que todo su vehículo podrá cruzar las vías por completo",
      explanation: "Nunca se detenga sobre las vías del tren, ni siquiera con tráfico pesado. Asegúrese de que haya suficiente espacio al otro lado para que todo su vehículo despeje las vías antes de cruzar.",
      tip: "Antes de cruzar las vías = asegúrese de tener espacio para todo su auto del otro lado."
    },
    201: {
      question: "Ve a una persona encargada de dar señales (abanderado) más adelante en una zona de construcción vial. Debe obedecer sus indicaciones:",
      choices: [
        "Solo cuando haya conos anaranjados de tráfico visibles en la carretera",
        "Excepto cuando contradigan las señales o semáforos existentes",
        "En todo momento"
      ],
      answerText: "En todo momento",
      explanation: "Una persona encargada de dar señales en una zona de construcción tiene autoridad legal para dirigir el tráfico. Siempre debe obedecer sus indicaciones, incluso si prevalecen sobre señales o semáforos permanentes.",
      tip: "Abanderado = obedezca siempre (prevalece sobre señales y semáforos).",
      terms: {
        "Persona encargada de dar señales": "Abanderado que dirige el tráfico con seguridad a través de una zona de obras o construcción vial"
      }
    },
    202: {
      question: "Tiene dificultad para ver otros vehículos porque el polvo o el humo sopla sobre la carretera. Debe encender sus:",
      choices: [
        "Luces de estacionamiento",
        "Luces intermitentes de emergencia",
        "Faros delanteros"
      ],
      answerText: "Faros delanteros",
      explanation: "Siempre que la visibilidad se reduzca por polvo, humo, neblina o lluvia, encienda sus faros delanteros, no solo las luces de estacionamiento ni las luces intermitentes de emergencia.",
      tip: "Baja visibilidad = encienda los faros delanteros (no solo las luces de estacionamiento).",
      terms: {
        "Luces de estacionamiento": "Luces tenues de posición utilizadas al estacionarse, no sustituyen a los faros delanteros"
      }
    },
    203: {
      question: "Una línea amarilla continua junto a una línea amarilla discontinua significa que:",
      choices: [
        "Los vehículos en ambas direcciones pueden rebasar",
        "Los vehículos junto a la línea discontinua pueden rebasar cuando sea seguro",
        "Los vehículos junto a la línea continua pueden rebasar cuando sea seguro"
      ],
      answerText: "Los vehículos junto a la línea discontinua pueden rebasar cuando sea seguro",
      explanation: "Una línea continua significa que no se permite rebasar, mientras que una línea discontinua significa que se permite rebasar cuando es seguro. Solo el tráfico del lado de la línea discontinua puede rebasar.",
      tip: "Revise su lado: continua = no rebasar / discontinua = se permite rebasar.",
      terms: {
        "Línea continua": "Marca en el pavimento que prohíbe rebasar o cruzar",
        "Línea discontinua": "Marca punteada en el pavimento que permite rebasar cuando es seguro"
      }
    },
    204: {
      question: "Conduce en una autopista detrás de un camión grande. Usted debe:",
      choices: [
        "Seguir muy de cerca al camión porque el conductor del camión puede ver más adelante",
        "Mantener una distancia de seguimiento mayor que cuando sigue a un vehículo de pasajeros",
        "Mantenerse a una distancia de un largo de auto para que el conductor del camión pueda verlo"
      ],
      answerText: "Mantener una distancia de seguimiento mayor que cuando sigue a un vehículo de pasajeros",
      explanation: "Los camiones grandes tienen puntos ciegos amplios y necesitan más distancia para detenerse, por lo que debe dejar una distancia de seguimiento mayor que detrás de un automóvil común.",
      tip: "Camiones grandes = deje mayor distancia de seguimiento (grandes puntos ciegos + mayor distancia de frenado)."
    },
    205: {
      question: "Una acera pintada de rojo significa:",
      choices: [
        "Se permite estacionarse por no más de 15 minutos",
        "Solo para subir y bajar pasajeros",
        "No detenerse, pararse ni estacionarse en ningún momento"
      ],
      answerText: "No detenerse, pararse ni estacionarse en ningún momento",
      explanation: "Una acera roja prohíbe estrictamente detenerse, pararse o estacionarse en cualquier momento, incluso brevemente para recoger o dejar pasajeros.",
      tip: "Acera roja = prohibido detenerse por completo (a diferencia de la amarilla, que permite carga y descarga breve).",
      terms: {
        "Acera roja": "No detenerse, pararse ni estacionarse en ningún momento",
        "Acera amarilla": "Detención temporal solo para subir o bajar pasajeros o cargar/descargar mercancía"
      }
    }
  };
  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('car', 'es', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['car'] = window.QUESTION_I18N['car'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['car'][id] = window.QUESTION_I18N['car'][id] || {};
      window.QUESTION_I18N['car'][id]['es'] = data[id];
    });
  }
})();
