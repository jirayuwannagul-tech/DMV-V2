(function () {
  var data = {
    1: {
      question: "En California, ¿cuál debe ser la Clasificación de Peso Bruto Vehicular (GVWR) de un remolque de viaje para que el conductor necesite una licencia Clase A no comercial para remolcarlo?",
      choices: [
        "Más de 10,000 libras",
        "Más de 5,000 libras",
        "Más de 8,000 libras"
      ],
      answerText: "Más de 10,000 libras",
      explanation: "La ley de California exige una licencia Clase A no comercial para remolcar un remolque de viaje con un GVWR superior a 10,000 libras para uso personal y no comercial."
    },
    2: {
      question: "En el caso de un remolque de viaje de quinta rueda (fifth-wheel), ¿qué peso debe superar el GVWR para que se requiera una licencia Clase A no comercial?",
      choices: [
        "Más de 10,000 libras",
        "Más de 15,000 libras",
        "Más de 20,000 libras"
      ],
      answerText: "Más de 15,000 libras",
      explanation: "Una licencia Clase C permite remolcar un remolque de viaje de quinta rueda de hasta 15,000 libras de GVWR. Si el GVWR supera las 15,000 libras, se requiere una licencia Clase A no comercial."
    },
    3: {
      question: "¿Cuál es el GVWR máximo de un remolque de viaje que el titular de una licencia Clase C estándar puede remolcar para uso personal?",
      choices: [
        "6,000 libras o menos",
        "15,000 libras o menos",
        "10,000 libras o menos"
      ],
      answerText: "10,000 libras o menos",
      explanation: "El titular de una licencia Clase C puede remolcar un remolque de viaje con un GVWR de 10,000 libras o menos sin necesitar una licencia Clase A no comercial."
    },
    4: {
      question: "¿En qué se diferencia una licencia Clase A no comercial de una licencia comercial Clase A (CDL)?",
      choices: [
        "Es para remolcar remolques grandes para uso personal y no comercial, en lugar de fines comerciales",
        "Es únicamente para conducir taxis y autobuses de pasajeros",
        "No requiere un examen práctico de manejo del DMV"
      ],
      answerText: "Es para remolcar remolques grandes para uso personal y no comercial, en lugar de fines comerciales",
      explanation: "La licencia Clase A no comercial está destinada a conductores particulares que remolcan vehículos recreativos (RV) o remolques grandes que exceden los límites de la Clase C, sin recibir compensación ni realizar transporte comercial."
    },
    5: {
      question: "Si desea conducir una casa rodante (autocaravana) de 43 pies sin remolcar un remolque, ¿qué clase de licencia necesita?",
      choices: [
        "Clase C",
        "Clase B no comercial",
        "Motocicleta Clase M1"
      ],
      answerText: "Clase B no comercial",
      explanation: "Una casa rodante (autocaravana) de más de 40 pies pero no más de 45 pies de longitud requiere una licencia Clase B no comercial (una licencia Clase A no comercial también la cubre)."
    },
    6: {
      question: "Al solicitar una licencia Clase A no comercial, ¿qué documento de certificación médica exige el DMV?",
      choices: [
        "Un certificado de inspección de pintura del vehículo",
        "Un recibo de compra de combustible",
        "El Formulario DL 546A (Cuestionario de Salud)"
      ],
      answerText: "El Formulario DL 546A (Cuestionario de Salud)",
      explanation: "Los solicitantes de una licencia Clase A no comercial deben presentar un Cuestionario de Salud (Formulario DL 546A) para certificar su aptitud física para conducir."
    },
    7: {
      question: "Al presentar el examen práctico de manejo para una licencia Clase A no comercial, ¿qué tipo de vehículo debe llevar?",
      choices: [
        "Una combinación de vehículo remolcador y remolque que cumpla con los requisitos de tamaño y peso para una licencia Clase A no comercial",
        "Un sedán compacto",
        "Una motocicleta de dos ruedas"
      ],
      answerText: "Una combinación de vehículo remolcador y remolque que cumpla con los requisitos de tamaño y peso para una licencia Clase A no comercial",
      explanation: "El examen práctico de manejo para la licencia Clase A no comercial debe realizarse en una combinación de vehículo remolcador y remolque que califique para esta clase de licencia."
    },
    8: {
      question: "¿Cuál es el significado correcto de \"no comercial\" en una licencia Clase A no comercial?",
      choices: [
        "Conducir únicamente durante el día",
        "Conducir para uso recreativo o personal, no con fines comerciales ni de alquiler",
        "Conducir únicamente dentro de los límites de la ciudad"
      ],
      answerText: "Conducir para uso recreativo o personal, no con fines comerciales ni de alquiler",
      explanation: "\"No comercial\" significa uso personal o recreativo, sin involucrar el transporte comercial de carga o pasajeros a cambio de compensación."
    },
    9: {
      question: "Si el titular de una licencia Clase C remolca un remolque para ganado con un GVWR de 12,000 libras para uso personal, ¿qué afirmación es verdadera?",
      choices: [
        "Puede remolcarlo legalmente con una licencia Clase C",
        "Se requiere una licencia Clase M2",
        "Se requiere una licencia Clase A no comercial"
      ],
      answerText: "Se requiere una licencia Clase A no comercial",
      explanation: "Cualquier remolque que no sea de quinta rueda (incluido un remolque para ganado o un remolque de viaje) con un GVWR superior a 10,000 libras requiere una licencia Clase A no comercial."
    },
    10: {
      question: "Antes de comenzar el examen práctico de manejo para la licencia Clase A no comercial, ¿qué revisará primero el examinador del DMV?",
      choices: [
        "El registro del vehículo, el comprobante de seguro y el equipo básico de seguridad del vehículo remolcador y del remolque",
        "La limpieza del asiento trasero",
        "La marca del sistema de sonido"
      ],
      answerText: "El registro del vehículo, el comprobante de seguro y el equipo básico de seguridad del vehículo remolcador y del remolque",
      explanation: "El examinador del DMV verifica el registro, el comprobante de responsabilidad financiera y el equipo de seguridad (luces, frenos, llantas y enganche) antes de iniciar el examen de manejo."
    },
    11: {
      question: "¿Cuál es la longitud máxima combinada permitida por la ley de California para un vehículo remolcador y su remolque?",
      choices: [
        "55 pies",
        "65 pies",
        "75 pies"
      ],
      answerText: "65 pies",
      explanation: "La longitud total combinada de un vehículo remolcador y su remolque en California no puede exceder los 65 pies."
    },
    12: {
      question: "¿Cuál es la longitud máxima permitida por la ley de California para un solo remolque?",
      choices: [
        "35 pies",
        "48 pies",
        "40 pies"
      ],
      answerText: "40 pies",
      explanation: "Un solo remolque en California no puede exceder los 40 pies de longitud (sujeto a excepciones legales específicas para ciertos tipos de remolques)."
    },
    13: {
      question: "¿Cuál es el ancho legal máximo para un remolque, incluida su carga, en las carreteras de California (sin contar los espejos laterales)?",
      choices: [
        "102 pulgadas (8.5 pies)",
        "96 pulgadas (8 pies)",
        "120 pulgadas (10 pies)"
      ],
      answerText: "102 pulgadas (8.5 pies)",
      explanation: "El ancho legal máximo de un vehículo y su carga en California es de 102 pulgadas, es decir, 8.5 pies."
    },
    14: {
      question: "¿Cuál es la altura legal máxima para un vehículo remolcador y su remolque en California?",
      choices: [
        "12 pies",
        "14 pies",
        "13 pies y 6 pulgadas"
      ],
      answerText: "14 pies",
      explanation: "La altura legal máxima de un vehículo y su carga en California es de 14 pies medidos desde la superficie de la carretera."
    },
    15: {
      question: "¿Qué significa GVWR (Clasificación de Peso Bruto Vehicular)?",
      choices: [
        "El peso vacío del vehículo sin contar el combustible",
        "El peso del eje delantero únicamente",
        "El peso total máximo seguro del vehículo, incluida la carga y los pasajeros, según lo especificado por el fabricante"
      ],
      answerText: "El peso total máximo seguro del vehículo, incluida la carga y los pasajeros, según lo especificado por el fabricante",
      explanation: "El GVWR es el peso total máximo cargado que el fabricante diseñó para que el vehículo o remolque transporte de manera segura."
    },
    16: {
      question: "¿Qué significa GCWR (Clasificación de Peso Bruto Combinado)?",
      choices: [
        "El peso combinado máximo permitido tanto del vehículo remolcador como del remolque, incluida toda la carga",
        "El peso del conjunto de enganche por sí solo",
        "El peso de los tanques de agua y propano del remolque"
      ],
      answerText: "El peso combinado máximo permitido tanto del vehículo remolcador como del remolque, incluida toda la carga",
      explanation: "El GCWR es el peso combinado máximo del vehículo remolcador y el remolque (o remolques) que el vehículo remolcador puede arrastrar y frenar con seguridad."
    },
    17: {
      question: "¿Qué es el GAWR (Clasificación de Peso Bruto por Eje)?",
      choices: [
        "La tasa de consumo de combustible del vehículo",
        "El peso máximo que un eje individual puede soportar con seguridad",
        "La distancia entre ejes del remolque"
      ],
      answerText: "El peso máximo que un eje individual puede soportar con seguridad",
      explanation: "El GAWR especifica la capacidad máxima segura de carga para cada eje delantero o trasero a fin de evitar fallas en el eje o reventones de llantas."
    },
    18: {
      question: "Si la etiqueta de certificación/VIN de su remolque indica un GVWR de 12,000 libras, pero su peso real en la báscula es de 13,000 libras, ¿qué debe hacer?",
      choices: [
        "Continuar conduciendo siempre que las llantas estén completamente infladas",
        "Aumentar la velocidad a 65 mph para llegar antes a su destino",
        "Retirar carga hasta que el peso real no exceda las 12,000 libras"
      ],
      answerText: "Retirar carga hasta que el peso real no exceda las 12,000 libras",
      explanation: "Nunca exceda el GVWR del fabricante. Los frenos, los ejes y el chasis no están diseñados para soportar de forma segura pesos por encima de ese límite."
    },
    19: {
      question: "¿Qué equipo está legalmente permitido que sobresalga más allá del ancho máximo vehicular de 102 pulgadas?",
      choices: [
        "Espejos laterales y dispositivos de seguridad obligatorios dentro de los límites legales",
        "Cajas de herramientas montadas en los costados",
        "Escalones laterales de entrada desplegados"
      ],
      answerText: "Espejos laterales y dispositivos de seguridad obligatorios dentro de los límites legales",
      explanation: "La ley de California permite que los espejos laterales y ciertas luces o dispositivos de seguridad obligatorios sobresalgan de las 102 pulgadas dentro de los límites establecidos."
    },
    20: {
      question: "¿Por qué es importante conocer la altura exacta de su remolque (incluidos los aparatos de aire acondicionado en el techo) antes de iniciar un viaje?",
      choices: [
        "Para calcular las tarifas de peaje",
        "Para evitar chocar contra pasos elevados bajos, ramas de árboles o techos de gasolineras",
        "Para ajustar el espejo retrovisor interior"
      ],
      answerText: "Para evitar chocar contra pasos elevados bajos, ramas de árboles o techos de gasolineras",
      explanation: "Conocer la altura exacta de su remolque ayuda a prevenir colisiones con puentes bajos, techos de estaciones de servicio y letreros elevados."
    },
    21: {
      question: "¿Cuál es el límite máximo de velocidad según la ley de California para cualquier vehículo que remolque un remolque en una carretera?",
      choices: [
        "65 mph",
        "70 mph",
        "55 mph"
      ],
      answerText: "55 mph",
      explanation: "En California, cualquier vehículo que remolque un remolque está limitado a una velocidad máxima de 55 mph, incluso cuando haya límites más altos señalizados para automóviles de pasajeros."
    },
    22: {
      question: "Cuando remolca un remolque en una carretera de varios carriles, ¿en qué carril debe conducir?",
      choices: [
        "En el carril de la extrema derecha o en un carril designado para camiones y vehículos con remolque",
        "En el carril de la extrema izquierda (carril rápido)",
        "En cualquier carril que prefiera"
      ],
      answerText: "En el carril de la extrema derecha o en un carril designado para camiones y vehículos con remolque",
      explanation: "Los vehículos que remolcan remolques deben permanecer en el carril de la extrema derecha, utilizando el carril inmediatamente a la izquierda solo para rebasar en carreteras de cuatro o más carriles en una dirección."
    },
    23: {
      question: "En una carretera con cuatro o más carriles en la misma dirección, ¿qué carril puede usar un vehículo que remolca un remolque para rebasar?",
      choices: [
        "El carril de la extrema izquierda",
        "El carril inmediatamente a la izquierda del carril de la extrema derecha (segundo carril desde la derecha)",
        "El acotamiento derecho"
      ],
      answerText: "El carril inmediatamente a la izquierda del carril de la extrema derecha (segundo carril desde la derecha)",
      explanation: "En carreteras con cuatro o más carriles en una dirección, los vehículos que remolcan remolques deben usar el carril derecho y solo pueden usar el carril inmediatamente a su izquierda para rebasar."
    },
    24: {
      question: "En una carretera de dos carriles, si ¿cuántos o más vehículos forman fila detrás de su combinación de remolque, debe apartarse en un área de desvío (turnout) para dejarlos pasar?",
      choices: [
        "3 o más vehículos",
        "10 o más vehículos",
        "5 o más vehículos"
      ],
      answerText: "5 o más vehículos",
      explanation: "La ley de California exige que los vehículos lentos en una carretera de dos carriles se aparten en un área de desvío cuando sea seguro siempre que 5 o más vehículos circulen detrás de ellos."
    },
    25: {
      question: "Al remolcar un remolque en condiciones normales del camino, ¿cuál es la distancia mínima de seguimiento que debe mantener detrás del vehículo de adelante?",
      choices: [
        "4 segundos o más",
        "2 segundos",
        "1 segundo"
      ],
      answerText: "4 segundos o más",
      explanation: "Una combinación con remolque es mucho más pesada y requiere una mayor distancia de frenado, por lo que debe mantener al menos 4 segundos de seguimiento y aumentarla en caminos resbalosos."
    },
    26: {
      question: "Cuando remolca un remolque por una zona de construcción o un área con un límite de velocidad señalizado inferior a 55 mph, como 45 mph, ¿qué debe hacer?",
      choices: [
        "Siempre puede conducir a 55 mph",
        "Obedecer el límite de velocidad más bajo señalizado (45 mph)",
        "Conducir en el carril de la extrema izquierda a 50 mph"
      ],
      answerText: "Obedecer el límite de velocidad más bajo señalizado (45 mph)",
      explanation: "55 mph es el límite máximo legal al remolcar; siempre que haya un límite de velocidad más bajo señalizado, debe obedecer el límite inferior."
    },
    27: {
      question: "¿En qué circunstancias se permite a un vehículo que remolca un remolque entrar temporalmente al carril de la extrema izquierda en una carretera de varios carriles?",
      choices: [
        "Cuando desee conducir más rápido a 65 mph",
        "Cuando no haya tráfico detrás de usted",
        "Cuando se prepare para girar a la izquierda o para evitar una obstrucción o peligro en el carril derecho"
      ],
      answerText: "Cuando se prepare para girar a la izquierda o para evitar una obstrucción o peligro en el carril derecho",
      explanation: "Los vehículos que remolcan remolques tienen prohibido circular por el carril izquierdo, excepto cuando se preparan para girar a la izquierda, salir por la izquierda o esquivar con seguridad un peligro en la vía."
    },
    28: {
      question: "¿Por qué la ley de California restringe a los vehículos que remolcan remolques a una velocidad máxima de 55 mph?",
      choices: [
        "Para acortar las distancias de frenado, prevenir el balanceo del remolque y mantener el control del vehículo",
        "Para reducir los costos de impuestos viales",
        "Para facilitar que los camiones puedan rebasar"
      ],
      answerText: "Para acortar las distancias de frenado, prevenir el balanceo del remolque y mantener el control del vehículo",
      explanation: "Conducir a más de 55 mph aumenta considerablemente el riesgo de balanceo del remolque y alarga peligrosamente las distancias de frenado."
    },
    29: {
      question: "Cuando vea un letrero que dice \"Trucks and Trailers Use Right Lane\" (Camiones y remolques usen el carril derecho), ¿qué debe hacer?",
      choices: [
        "Encender las luces de emergencia y conducir por el carril central",
        "Cambiarse al carril de la extrema derecha según lo indica el letrero",
        "Acelerar para pasar el letrero lo más rápido posible"
      ],
      answerText: "Cambiarse al carril de la extrema derecha según lo indica el letrero",
      explanation: "Esta señal reglamentaria exige que los camiones y los vehículos con remolque permanezcan en el carril derecho por seguridad y fluidez del tráfico."
    },
    30: {
      question: "Al remolcar un remolque bajo lluvia intensa o neblina densa, ¿cómo debe ajustar su distancia de seguimiento?",
      choices: [
        "Reducirla a 2 segundos",
        "Mantenerla igual en 3 segundos",
        "Aumentar su distancia de seguimiento muy por encima de lo normal (por ejemplo, a 6 segundos o más)"
      ],
      answerText: "Aumentar su distancia de seguimiento muy por encima de lo normal (por ejemplo, a 6 segundos o más)",
      explanation: "El pavimento mojado y la visibilidad reducida aumentan en gran medida las distancias de frenado, lo que exige un colchón de espacio mucho mayor adelante."
    },
    31: {
      question: "¿Cómo deben sujetarse las cadenas de seguridad del remolque al vehículo remolcador?",
      choices: [
        "Cruzadas en forma de X debajo de la lanza del remolque",
        "Sujetas de forma recta y paralela entre sí",
        "Enrolladas sobre el remolque sin conectarlas"
      ],
      answerText: "Cruzadas en forma de X debajo de la lanza del remolque",
      explanation: "Cruzar las cadenas de seguridad debajo de la lanza crea una cuna que sostiene la lanza y evita que golpee el pavimento si el acoplador se desconecta."
    },
    32: {
      question: "¿Dónde debe sujetarse el cable del interruptor de freno de emergencia por desenganche (breakaway) en el vehículo remolcador?",
      choices: [
        "Enganchado a las cadenas de seguridad",
        "Sujeto directamente al chasis del vehículo remolcador o a un punto de anclaje permanente, separado de las cadenas de seguridad",
        "Enrollado alrededor de la bola de enganche"
      ],
      answerText: "Sujeto directamente al chasis del vehículo remolcador o a un punto de anclaje permanente, separado de las cadenas de seguridad",
      explanation: "El cable del freno de emergencia debe asegurarse directamente al chasis del vehículo remolcador —nunca a las cadenas de seguridad ni a piezas desmontables— para que se active de inmediato si el remolque se separa."
    },
    33: {
      question: "¿Cuál es la función de un interruptor de freno de emergencia por desenganche (breakaway)?",
      choices: [
        "Enciende las luces de emergencia cuando el vehículo está estacionado",
        "Corta el aceite del motor del vehículo remolcador",
        "Activa la batería del remolque para aplicar y bloquear inmediatamente los frenos del remolque si este se separa del vehículo remolcador"
      ],
      answerText: "Activa la batería del remolque para aplicar y bloquear inmediatamente los frenos del remolque si este se separa del vehículo remolcador",
      explanation: "Si el remolque se desconecta, el cable tira del pasador de desenganche, activando automáticamente los frenos del remolque con la batería propia del remolque para detenerlo."
    },
    34: {
      question: "¿Cuánta holgura deben tener las cadenas de seguridad del remolque?",
      choices: [
        "Suficiente holgura para permitir giros cerrados completos sin tensarse, pero no tan sueltas que arrastren por el camino",
        "Completamente tensas para que el remolque no pueda girar",
        "Lo suficientemente sueltas para que arrastren ligeramente sobre el pavimento"
      ],
      answerText: "Suficiente holgura para permitir giros cerrados completos sin tensarse, pero no tan sueltas que arrastren por el camino",
      explanation: "Las cadenas demasiado sueltas pueden arrastrarse por el pavimento y desgastarse, mientras que las demasiado tensas impiden realizar giros cerrados."
    },
    35: {
      question: "¿Cuál es el factor más importante al emparejar una bola de enganche y un acoplador de remolque?",
      choices: [
        "Que su color combine con el del vehículo",
        "El diámetro de la bola y su capacidad de peso deben coincidir exactamente con el acoplador y los requisitos del remolque",
        "Usar una bola ligeramente más pequeña para que el acoplador entre con facilidad"
      ],
      answerText: "El diámetro de la bola y su capacidad de peso deben coincidir exactamente con el acoplador y los requisitos del remolque",
      explanation: "La bola de enganche y el acoplador deben coincidir en diámetro y tener una capacidad de peso al menos igual al GVWR del remolque; de lo contrario, el remolque podría desprenderse al conducir."
    },
    36: {
      question: "¿Cuál es el propósito de un enganche distribuidor de peso?",
      choices: [
        "Aumentar la velocidad máxima del vehículo",
        "Reemplazar la necesidad de usar cadenas de seguridad",
        "Distribuir el peso en la lanza de manera uniforme hacia el eje delantero del vehículo remolcador y los ejes del remolque"
      ],
      answerText: "Distribuir el peso en la lanza de manera uniforme hacia el eje delantero del vehículo remolcador y los ejes del remolque",
      explanation: "Un enganche distribuidor de peso evita que la parte trasera del vehículo remolcador se hunda y que la parte delantera se levante, mejorando el control de la dirección y el frenado."
    },
    37: {
      question: "Después de bajar el acoplador sobre la bola de enganche y cerrar el seguro, ¿cómo debe verificar que esté bien bloqueado?",
      choices: [
        "Elevar ligeramente el gato de la lanza para confirmar que el acoplador permanezca bloqueado sobre la bola sin separarse",
        "Acelerar bruscamente de inmediato",
        "Atar una cuerda sobre el acoplador"
      ],
      answerText: "Elevar ligeramente el gato de la lanza para confirmar que el acoplador permanezca bloqueado sobre la bola sin separarse",
      explanation: "Levantar ligeramente con el gato de la lanza e insertar el pasador de seguridad del acoplador verifica que este esté completamente asegurado alrededor de la bola de enganche."
    },
    38: {
      question: "¿Qué tipo de remolque suele estar exento de usar cadenas de seguridad cruzadas?",
      choices: [
        "Remolque para embarcaciones",
        "Remolque de viaje de quinta rueda (fifth-wheel)",
        "Remolque utilitario pequeño"
      ],
      answerText: "Remolque de viaje de quinta rueda (fifth-wheel)",
      explanation: "Un remolque de quinta rueda se conecta mediante un perno rey (kingpin) y un enganche de quinta rueda montado en la caja de la camioneta, en lugar de un acoplador de bola convencional con cadenas de seguridad."
    },
    39: {
      question: "¿Qué sistemas reciben energía a través de un conector eléctrico de 7 pines entre un vehículo remolcador y un remolque?",
      choices: [
        "Únicamente los faros delanteros del vehículo remolcador",
        "Únicamente el aire acondicionado del remolque",
        "Luces traseras, luces de freno, direccionales, frenos eléctricos del remolque y carga de la batería del remolque"
      ],
      answerText: "Luces traseras, luces de freno, direccionales, frenos eléctricos del remolque y carga de la batería del remolque",
      explanation: "Un conector de 7 pines enlaza todas las señales de iluminación obligatorias, así como los frenos eléctricos del remolque y la corriente auxiliar de 12 voltios para cargar la batería del remolque."
    },
    40: {
      question: "Si nota que el cable del interruptor de freno de emergencia por desenganche es demasiado largo y casi arrastra por el suelo, ¿qué debe hacer?",
      choices: [
        "Enrollar o ajustar adecuadamente la longitud del cable sin enredarlo con las cadenas de seguridad",
        "Cortar el cable para hacerlo más corto",
        "Desconectar el cable temporalmente"
      ],
      answerText: "Enrollar o ajustar adecuadamente la longitud del cable sin enredarlo con las cadenas de seguridad",
      explanation: "Ajuste el cable de desenganche para que no arrastre por el pavimento, pero deje suficiente holgura para que no se desconecte accidentalmente en giros cerrados."
    },
    41: {
      question: "¿Cuál es el peso recomendado en la lanza (tongue weight) para un remolque de viaje convencional como porcentaje del peso total cargado del remolque?",
      choices: [
        "1% – 5%",
        "10% – 15%",
        "30% – 40%"
      ],
      answerText: "10% – 15%",
      explanation: "El peso en la lanza debe ser aproximadamente del 10% al 15% del peso bruto del remolque para mantener la estabilidad y ayudar a evitar el balanceo."
    },
    42: {
      question: "¿Qué sucede al conducir si el peso en la lanza del remolque es demasiado ligero (por ejemplo, menos del 10%)?",
      choices: [
        "Mejora el rendimiento de combustible",
        "La parte delantera del vehículo remolcador se hunde demasiado",
        "Es mucho más probable que el remolque se balancee y resulte difícil de controlar"
      ],
      answerText: "Es mucho más probable que el remolque se balancee y resulte difícil de controlar",
      explanation: "Un peso insuficiente en la lanza deja demasiado peso en la parte trasera del remolque, provocando coleos o balanceos peligrosos a velocidades de carretera."
    },
    43: {
      question: "¿Cómo afecta al vehículo remolcador un peso excesivo en la lanza?",
      choices: [
        "La parte trasera se hunde, la delantera se levanta, la dirección se vuelve imprecisa y disminuye la eficacia de frenado de las ruedas delanteras",
        "El remolque se levanta del pavimento",
        "Las luces traseras del remolque brillan más"
      ],
      answerText: "La parte trasera se hunde, la delantera se levanta, la dirección se vuelve imprecisa y disminuye la eficacia de frenado de las ruedas delanteras",
      explanation: "Demasiado peso en la parte trasera del vehículo remolcador levanta el eje delantero, lo que reduce la tracción de las llantas delanteras para girar y frenar y apunta los faros demasiado alto."
    },
    44: {
      question: "¿Cuál es la manera adecuada de cargar objetos pesados dentro de un remolque?",
      choices: [
        "Colocarlos en el extremo trasero del remolque",
        "Colocarlos lo más bajo posible, directamente sobre los ejes del remolque o ligeramente adelante de ellos",
        "Guardarlos en los gabinetes superiores más altos"
      ],
      answerText: "Colocarlos lo más bajo posible, directamente sobre los ejes del remolque o ligeramente adelante de ellos",
      explanation: "Colocar los artículos pesados abajo y ligeramente adelante de los ejes mantiene bajo el centro de gravedad y logra un peso adecuado en la lanza."
    },
    45: {
      question: "Como pauta general de carga, ¿aproximadamente qué porcentaje del peso de la carga debe colocarse en la mitad delantera del remolque?",
      choices: [
        "Alrededor del 20%",
        "Alrededor del 90%",
        "Alrededor del 60%"
      ],
      answerText: "Alrededor del 60%",
      explanation: "Colocar aproximadamente el 60% del peso de la carga en la mitad delantera del remolque favorece un peso adecuado en la lanza y reduce el riesgo de balanceo."
    },
    46: {
      question: "¿Por qué debe evitar llevar carga pesada en el techo de un vehículo remolcador o de un remolque?",
      choices: [
        "Eleva el centro de gravedad, aumentando el riesgo de volcadura en curvas o con vientos laterales",
        "Dificulta la lectura de las señales de tránsito",
        "Hace que el aire acondicionado trabaje más"
      ],
      answerText: "Eleva el centro de gravedad, aumentando el riesgo de volcadura en curvas o con vientos laterales",
      explanation: "Las cargas pesadas en el techo elevan el centro de gravedad, haciendo que el vehículo sea inestable y mucho más propenso a volcarse."
    },
    47: {
      question: "¿Cómo debe distribuirse el peso de lado a lado en un remolque?",
      choices: [
        "Concentrar los artículos pesados solo en el lado derecho",
        "Distribuir el peso de la manera más uniforme posible entre el lado izquierdo y el derecho",
        "Concentrar los artículos pesados solo en el lado izquierdo"
      ],
      answerText: "Distribuir el peso de la manera más uniforme posible entre el lado izquierdo y el derecho",
      explanation: "Una carga equilibrada de lado a lado garantiza un desgaste parejo de llantas y suspensión y proporciona un manejo estable en curvas."
    },
    48: {
      question: "En un remolque de viaje de quinta rueda, ¿qué porcentaje del peso total del remolque suele recaer sobre la caja de la camioneta (peso en el perno rey / pin weight)?",
      choices: [
        "5% – 8%",
        "45% – 50%",
        "15% – 25%"
      ],
      answerText: "15% – 25%",
      explanation: "Los remolques de quinta rueda están diseñados para colocar aproximadamente entre el 15% y el 25% de su peso bruto sobre la caja de la camioneta remolcadora como peso en el perno rey."
    },
    49: {
      question: "¿Cuál es el mayor peligro de no asegurar la carga dentro de un remolque?",
      choices: [
        "La carga puede desplazarse al frenar o girar, cambiando bruscamente el centro de gravedad",
        "La pintura exterior del remolque se decolorará más rápido",
        "La batería se descargará más rápido"
      ],
      answerText: "La carga puede desplazarse al frenar o girar, cambiando bruscamente el centro de gravedad",
      explanation: "Los objetos pesados sin sujetar pueden deslizarse o rodar durante giros o frenadas, alterando repentinamente el equilibrio del peso y provocando la pérdida de control."
    },
    50: {
      question: "¿Cómo afectan los tanques de agua potable y de aguas residuales a la carga del remolque?",
      choices: [
        "No tienen ningún efecto porque contienen líquido",
        "Agregan un peso considerable que puede moverse de un lado a otro y deben incluirse en el cálculo del GVWR",
        "Siempre evitan el balanceo del remolque"
      ],
      answerText: "Agregan un peso considerable que puede moverse de un lado a otro y deben incluirse en el cálculo del GVWR",
      explanation: "El agua pesa alrededor de 8.3 libras por galón, por lo que los tanques llenos pueden sumar cientos de libras y deben contabilizarse dentro del GVWR del remolque."
    },
    51: {
      question: "Cuando un remolque comienza a balancearse mientras conduce, ¿qué es lo que NUNCA debe hacer?",
      choices: [
        "Soltar gradualmente el acelerador",
        "Sostener el volante firme y recto",
        "Pisar a fondo los frenos del vehículo remolcador o girar bruscamente el volante contra el balanceo"
      ],
      answerText: "Pisar a fondo los frenos del vehículo remolcador o girar bruscamente el volante contra el balanceo",
      explanation: "Frenar bruscamente con el vehículo remolcador o dar volantazos repentinos empeorará el balanceo del remolque y puede provocar un efecto tijera (jackknife)."
    },
    52: {
      question: "¿Cuál es la forma más segura y eficaz de recuperar el control cuando el remolque se balancea?",
      choices: [
        "Soltar gradualmente el acelerador, mantener el volante firme y aplicar suavemente el control manual de los frenos del remolque",
        "Acelerar rápidamente para superar el balanceo",
        "Cambiar de inmediato a neutral"
      ],
      answerText: "Soltar gradualmente el acelerador, mantener el volante firme y aplicar suavemente el control manual de los frenos del remolque",
      explanation: "Reducir la velocidad soltando el acelerador y aplicando suavemente solo los frenos del remolque endereza el remolque detrás del vehículo remolcador."
    },
    53: {
      question: "¿Cuál es la causa más común del balanceo de un remolque?",
      choices: [
        "Conducir demasiado lento en el carril derecho",
        "Peso insuficiente en la lanza o cargar demasiado peso en la parte trasera del remolque",
        "Usar las direccionales demasiado pronto"
      ],
      answerText: "Peso insuficiente en la lanza o cargar demasiado peso en la parte trasera del remolque",
      explanation: "Cargar demasiado peso en la parte trasera reduce el peso en la lanza por debajo del 10%, lo cual es la causa principal del balanceo de los remolques."
    },
    54: {
      question: "Cuando un camión de carga grande rebasa su remolque a alta velocidad, ¿qué efecto puede tener su turbulencia de aire?",
      choices: [
        "Los frenos del remolque se bloquean automáticamente",
        "El motor del vehículo remolcador se apaga de inmediato",
        "El remolque puede ser jalado hacia el camión o empujado lateralmente lejos de él, iniciando un balanceo"
      ],
      answerText: "El remolque puede ser jalado hacia el camión o empujado lateralmente lejos de él, iniciando un balanceo",
      explanation: "La ola de aire y la succión de un camión al rebasar pueden desequilibrar un remolque; sujete firmemente el volante y suelte ligeramente el acelerador."
    },
    55: {
      question: "¿Cómo funciona un dispositivo de control de balanceo montado en el enganche?",
      choices: [
        "Utiliza fricción o un mecanismo de leva para amortiguar el pivoteo lateral en la conexión del enganche",
        "Bloquea el volante en línea recta",
        "Aumenta automáticamente la presión de las llantas"
      ],
      answerText: "Utiliza fricción o un mecanismo de leva para amortiguar el pivoteo lateral en la conexión del enganche",
      explanation: "El control de balanceo amortigua el movimiento lateral entre el vehículo remolcador y el remolque, aunque no puede sustituir una distribución adecuada del peso."
    },
    56: {
      question: "Si su remolque continúa balanceándose incluso después de haber reducido la velocidad, ¿qué debe hacer a continuación?",
      choices: [
        "Seguir conduciendo hasta llegar a su destino",
        "Orillarse en un lugar seguro para revisar la presión de las llantas, el ajuste del enganche y redistribuir el peso de la carga",
        "Acelerar a 60 mph"
      ],
      answerText: "Orillarse en un lugar seguro para revisar la presión de las llantas, el ajuste del enganche y redistribuir el peso de la carga",
      explanation: "El balanceo persistente indica un problema con el inflado de las llantas, el ajuste del enganche o el equilibrio de la carga que debe corregirse antes de continuar."
    },
    57: {
      question: "¿Qué condición de las llantas del remolque aumenta más el riesgo de balanceo?",
      choices: [
        "Banda de rodamiento nueva",
        "Llantas infladas según las especificaciones del fabricante",
        "Llantas con presión baja o presión desigual entre un lado y el otro"
      ],
      answerText: "Llantas con presión baja o presión desigual entre un lado y el otro",
      explanation: "Las llantas poco infladas permiten una flexión excesiva de las paredes laterales, haciendo que el remolque se desvíe o se balancee a velocidades de carretera."
    },
    58: {
      question: "¿Por qué remolcar a más de 55 mph aumenta la probabilidad de balanceo?",
      choices: [
        "Las fuerzas aerodinámicas y el impulso lateral aumentan drásticamente, superando la estabilidad de la suspensión",
        "El aceite del motor hierve",
        "Las luces traseras del remolque se apagan"
      ],
      answerText: "Las fuerzas aerodinámicas y el impulso lateral aumentan drásticamente, superando la estabilidad de la suspensión",
      explanation: "Las velocidades más altas reducen la estabilidad, de modo que incluso una pequeña ráfaga de viento o un bache puede desencadenar un balanceo grave e incontrolable."
    },
    59: {
      question: "¿Qué debe hacer cuando remolca un remolque por una zona con fuertes vientos laterales?",
      choices: [
        "Acelerar para salir de la zona lo más rápido posible",
        "Reducir la velocidad, mantener ambas manos firmemente en el volante y anticipar las ráfagas de viento",
        "Cambiarse al carril de la extrema izquierda"
      ],
      answerText: "Reducir la velocidad, mantener ambas manos firmemente en el volante y anticipar las ráfagas de viento",
      explanation: "La gran superficie lateral de un remolque recibe fácilmente los vientos cruzados; reducir la velocidad le brinda mucho mejor control de la dirección."
    },
    60: {
      question: "¿Cuál es el propósito principal de la palanca de accionamiento manual en un controlador eléctrico de frenos de remolque?",
      choices: [
        "Estacionar el remolque en terreno plano",
        "Reemplazar el freno de estacionamiento del vehículo remolcador",
        "Probar los frenos del remolque y aplicarlos de forma independiente para corregir el balanceo"
      ],
      answerText: "Probar los frenos del remolque y aplicarlos de forma independiente para corregir el balanceo",
      explanation: "La palanca manual permite al conductor aplicar únicamente los frenos del remolque para probar su funcionamiento o enderezar suavemente un remolque que se balancea."
    },
    61: {
      question: "Al aproximarse a una pendiente descendente larga y pronunciada mientras remolca un remolque, ¿qué debe hacer antes de comenzar a bajar?",
      choices: [
        "Cambiar a una velocidad más baja para usar el freno de motor antes de iniciar el descenso",
        "Cambiar a neutral (N) para ahorrar combustible",
        "Mantener el pie sobre el pedal del freno continuamente durante toda la bajada"
      ],
      answerText: "Cambiar a una velocidad más baja para usar el freno de motor antes de iniciar el descenso",
      explanation: "Seleccionar una marcha más baja antes de descender permite que el freno de motor controle su velocidad y evita el sobrecalentamiento de los frenos."
    },
    62: {
      question: "¿Qué peligro puede resultar de pisar continuamente los frenos al descender una pendiente pronunciada?",
      choices: [
        "El motor se enfría demasiado",
        "Los frenos se sobrecalientan, provocando una reducción de la potencia de frenado o la pérdida total de los frenos (brake fade)",
        "Las llantas del remolque se endurecen"
      ],
      answerText: "Los frenos se sobrecalientan, provocando una reducción de la potencia de frenado o la pérdida total de los frenos (brake fade)",
      explanation: "El calor excesivo hace que las balatas y los tambores o discos pierdan fricción (brake fade), lo que puede provocar una falla total de los frenos."
    },
    63: {
      question: "¿Qué técnica de frenado se recomienda al remolcar un remolque bajando por una pendiente pronunciada?",
      choices: [
        "Aplicar presión ligera y constante sobre el pedal del freno sin soltarlo",
        "Dejar el freno de estacionamiento parcialmente aplicado",
        "Aplicar frenado firme y constante durante unos segundos para reducir la velocidad unas 5 mph y luego soltar para dejar enfriar los frenos (frenado intermitente o snub braking)"
      ],
      answerText: "Aplicar frenado firme y constante durante unos segundos para reducir la velocidad unas 5 mph y luego soltar para dejar enfriar los frenos (frenado intermitente o snub braking)",
      explanation: "El frenado intermitente (snub braking) mantiene la velocidad bajo control mientras da tiempo a los frenos para enfriarse entre cada aplicación."
    },
    64: {
      question: "Cuando el controlador de frenos del remolque está bien ajustado, ¿cómo debe sentirse el frenado normal?",
      choices: [
        "El remolque desacelera suavemente junto con el vehículo remolcador, sin dar tirones ni empujar la parte trasera del vehículo remolcador",
        "Las ruedas del remolque se bloquean cada vez que toca el pedal del freno",
        "El remolque empuja hacia adelante la parte trasera del vehículo remolcador"
      ],
      answerText: "El remolque desacelera suavemente junto con el vehículo remolcador, sin dar tirones ni empujar la parte trasera del vehículo remolcador",
      explanation: "Un ajuste adecuado de la ganancia de freno permite que los frenos del remolque manejen suavemente su propio peso sin bloquearse ni empujar al vehículo remolcador."
    },
    65: {
      question: "Después de conducir una combinación con remolque a través de agua estancada profunda, ¿qué debe hacer?",
      choices: [
        "Acelerar de inmediato",
        "Aplicar suavemente los frenos mientras conduce despacio para secarlos y verificar que frenen con normalidad",
        "Apagar el motor"
      ],
      answerText: "Aplicar suavemente los frenos mientras conduce despacio para secarlos y verificar que frenen con normalidad",
      explanation: "Los frenos mojados pierden capacidad de frenado; presionar suavemente el pedal genera un calor moderado que seca las balatas y confirma que funcionan correctamente."
    },
    66: {
      question: "En California, ¿a partir de qué peso bruto se exige generalmente por ley que los remolques tengan sus propios frenos?",
      choices: [
        "500 libras o más",
        "10,000 libras o más únicamente",
        "1,500 libras o más (y remolques más grandes fabricados después de 1966)"
      ],
      answerText: "1,500 libras o más (y remolques más grandes fabricados después de 1966)",
      explanation: "La ley de California generalmente exige que los remolques con un peso bruto de 1,500 libras o más estén equipados con frenos controlables desde el vehículo remolcador (con ciertas excepciones)."
    },
    67: {
      question: "¿Por qué la distancia de frenado de un vehículo que remolca un remolque es mucho mayor que la de un automóvil de pasajeros?",
      choices: [
        "Porque la masa combinada mucho mayor genera un impulso significativamente más alto",
        "Porque las llantas del remolque son más pequeñas",
        "Porque el volante es más pesado"
      ],
      answerText: "Porque la masa combinada mucho mayor genera un impulso significativamente más alto",
      explanation: "La masa adicional del remolque aumenta en gran medida la energía cinética que los frenos deben absorber, lo que resulta en distancias de frenado mucho más largas."
    },
    68: {
      question: "¿Cómo funcionan los frenos de inercia (surge brakes) en un remolque?",
      choices: [
        "Mediante una señal eléctrica proveniente de las luces de freno",
        "Automáticamente cuando el vehículo remolcador desacelera y la presión hacia adelante del remolque comprime un actuador hidráulico en la lanza",
        "Mediante aire comprimido del motor"
      ],
      answerText: "Automáticamente cuando el vehículo remolcador desacelera y la presión hacia adelante del remolque comprime un actuador hidráulico en la lanza",
      explanation: "Los frenos de inercia aprovechan el impulso hacia adelante del propio remolque al frenar para comprimir un cilindro hidráulico en el acoplador, enviando líquido a los frenos del remolque."
    },
    69: {
      question: "Si sus frenos fallan al descender una pendiente de montaña pronunciada, ¿cuál es su opción de emergencia más segura?",
      choices: [
        "Saltar fuera del vehículo",
        "Apagar el encendido de inmediato mientras el vehículo está en movimiento",
        "Usar una rampa de escape para camiones o dirigir el vehículo hacia un área de escape segura o una pendiente ascendente"
      ],
      answerText: "Usar una rampa de escape para camiones o dirigir el vehículo hacia un área de escape segura o una pendiente ascendente",
      explanation: "Las rampas de escape para camiones utilizan grava profunda para detener con seguridad los vehículos con falla de frenos. Nunca apague el motor en movimiento, ya que perderá la dirección asistida."
    },
    70: {
      question: "¿Cuál es la regla práctica clave para elegir la marcha al bajar una pendiente pronunciada?",
      choices: [
        "Usar la misma marcha (o una marcha más baja) que necesitaría para subir esa pendiente",
        "Usar siempre la marcha más alta",
        "Usar la reversa"
      ],
      answerText: "Usar la misma marcha (o una marcha más baja) que necesitaría para subir esa pendiente",
      explanation: "Descender en la misma marcha (o una inferior) requerida para subir la cuesta asegura suficiente frenado de motor para mantener controlada su velocidad."
    },
    71: {
      question: "¿Qué significa el término \"desvío de trayectoria\" (off-tracking) al remolcar un remolque?",
      choices: [
        "El remolque se sale completamente de la carretera",
        "Las ruedas del remolque siguen una trayectoria más cerrada (más hacia el interior) que las ruedas del vehículo remolcador durante un giro",
        "Las ruedas delanteras derrapan lateralmente"
      ],
      answerText: "Las ruedas del remolque siguen una trayectoria más cerrada (más hacia el interior) que las ruedas del vehículo remolcador durante un giro",
      explanation: "Durante un giro, las ruedas traseras y las del remolque cortan por el interior de la trayectoria de las ruedas delanteras, aumentando el riesgo de subirse a la acera o golpear obstáculos."
    },
    72: {
      question: "¿Cómo debe dar una vuelta a la derecha en una intersección estrecha mientras remolca un remolque?",
      choices: [
        "Pegarse lo más posible a la acera derecha y girar bruscamente de inmediato",
        "Girar sin revisar los espejos laterales",
        "Hacer un giro amplio avanzando ligeramente más allá de la esquina antes de girar, mientras vigila que ningún vehículo se meta por la derecha"
      ],
      answerText: "Hacer un giro amplio avanzando ligeramente más allá de la esquina antes de girar, mientras vigila que ningún vehículo se meta por la derecha",
      explanation: "Avanzar más hacia la intersección antes de girar ayuda a que las ruedas del remolque libren la acera derecha, y revisar los espejos evita colisiones con vehículos a su derecha."
    },
    73: {
      question: "¿Cuál es el peligro más común cuando un conductor se abre ampliamente hacia la izquierda antes de girar a la derecha?",
      choices: [
        "Los conductores que vienen detrás pueden pensar que va a girar a la izquierda o intentar meterse en el espacio libre a su derecha",
        "La direccional se apagará automáticamente",
        "El motor perderá potencia"
      ],
      answerText: "Los conductores que vienen detrás pueden pensar que va a girar a la izquierda o intentar meterse en el espacio libre a su derecha",
      explanation: "Evite abrirse a la izquierda antes de girar a la derecha siempre que sea posible; en su lugar, mantenga la parte trasera cerca de la acera, señalice a la derecha y ábrase hacia la calle de destino."
    },
    74: {
      question: "Al girar a la izquierda en una intersección con dos carriles de giro a la izquierda, ¿qué carril debe elegir mientras remolca un remolque?",
      choices: [
        "El carril de giro interior (extrema izquierda)",
        "El carril de giro exterior (derecho de los dos) para dar espacio al desvío de trayectoria del remolque sin invadir el carril interior",
        "El carril central para seguir de frente"
      ],
      answerText: "El carril de giro exterior (derecho de los dos) para dar espacio al desvío de trayectoria del remolque sin invadir el carril interior",
      explanation: "Usar el carril exterior de giro a la izquierda brinda espacio adicional para el desvío de trayectoria del remolque, evitando invadir a los vehículos que giran a su lado."
    },
    75: {
      question: "¿Qué factor aumenta la magnitud del desvío de trayectoria (off-tracking) durante un giro?",
      choices: [
        "La velocidad del viento",
        "El color del remolque",
        "Una mayor distancia entre ejes y una mayor longitud total del remolque"
      ],
      answerText: "Una mayor distancia entre ejes y una mayor longitud total del remolque",
      explanation: "Cuanto más largo sea el remolque y mayor sea la distancia desde el enganche hasta los ejes del remolque, más pronunciadamente cortarán las ruedas del remolque hacia el interior."
    },
    76: {
      question: "¿A qué debe prestar atención respecto al voladizo trasero (barrido de cola / tail swing) al hacer un giro cerrado con un remolque?",
      choices: [
        "La parte trasera que sobresale detrás de los ejes puede desplazarse hacia afuera en dirección opuesta y golpear vehículos u objetos cercanos",
        "La parte trasera se levantará del suelo",
        "Las luces traseras parpadearán más rápido"
      ],
      answerText: "La parte trasera que sobresale detrás de los ejes puede desplazarse hacia afuera en dirección opuesta y golpear vehículos u objetos cercanos",
      explanation: "Los remolques con un voladizo trasero largo se desplazan hacia afuera en dirección contraria al hacer un giro cerrado, especialmente al salir de un estacionamiento o de una bomba de gasolina."
    },
    77: {
      question: "Mientras gira hacia una calle lateral o intersección con un remolque, ¿qué espejo debe vigilar con especial atención?",
      choices: [
        "Únicamente el espejo retrovisor interior",
        "El espejo lateral del lado interior del giro para observar las ruedas del remolque en relación con la acera",
        "No necesita revisar los espejos durante un giro"
      ],
      answerText: "El espejo lateral del lado interior del giro para observar las ruedas del remolque en relación con la acera",
      explanation: "Vigilar el espejo lateral interior le permite confirmar que las ruedas del remolque librarán aceras, postes y vehículos estacionados."
    },
    78: {
      question: "¿Cómo debe circular por una glorieta (rotonda) mientras remolca un remolque?",
      choices: [
        "Conducir rápido para salir de la glorieta cuanto antes",
        "Circular en sentido contrario por comodidad",
        "Reducir la velocidad, ceder el paso al tráfico que ya está en la glorieta y dejar suficiente espacio de giro para que las ruedas del remolque no suban a la isleta central"
      ],
      answerText: "Reducir la velocidad, ceder el paso al tráfico que ya está en la glorieta y dejar suficiente espacio de giro para que las ruedas del remolque no suban a la isleta central",
      explanation: "Las glorietas tienen radios de giro cerrados que exigen velocidad reducida y un posicionamiento cuidadoso en el carril para compensar el desvío de trayectoria del remolque."
    },
    79: {
      question: "Antes de entrar a una gasolinera o estacionamiento con un remolque, ¿qué debe verificar primero?",
      choices: [
        "Si hay espacio suficiente para dar vuelta o salir de frente, así como la altura libre del techo",
        "Los precios de los refrigerios en la tienda",
        "El color de las bombas de combustible"
      ],
      answerText: "Si hay espacio suficiente para dar vuelta o salir de frente, así como la altura libre del techo",
      explanation: "Entrar en un lugar estrecho sin salida de frente o con un techo bajo puede dejar atrapado a su remolque y hacer que salir en reversa sea sumamente difícil."
    },
    80: {
      question: "¿Por qué debe calcular cuidadosamente la distancia antes de cruzar las vías del tren mientras remolca un remolque?",
      choices: [
        "Las vías del tren hacen que se apaguen los faros",
        "Una combinación larga tarda más en cruzar; nunca comience a cruzar a menos que haya espacio suficiente al otro lado para que tanto el vehículo remolcador como el remolque libren por completo las vías",
        "Debe mantener presionado el claxon todo el tiempo"
      ],
      answerText: "Una combinación larga tarda más en cruzar; nunca comience a cruzar a menos que haya espacio suficiente al otro lado para que tanto el vehículo remolcador como el remolque libren por completo las vías",
      explanation: "Nunca se detenga sobre las vías del tren. Asegúrese siempre de que haya espacio suficiente más allá de las vías para alojar toda su combinación de vehículo y remolque antes de cruzar."
    },
    81: {
      question: "Para que la dirección sea más fácil y menos confusa al dar reversa con un remolque, ¿dónde debe colocar la mano en el volante?",
      choices: [
        "En la parte superior del volante (posición de las 12 en punto)",
        "Con ambas manos cruzadas sobre los radios del volante",
        "En la parte inferior del volante (posición de las 6 en punto)"
      ],
      answerText: "En la parte inferior del volante (posición de las 6 en punto)",
      explanation: "Con la mano en la posición de las 6 en punto, mover la mano hacia la izquierda dirige la parte trasera del remolque a la izquierda, y moverla a la derecha la dirige a la derecha."
    },
    82: {
      question: "Con la mano en la posición de las 6 en punto al dar reversa, ¿hacia qué dirección debe mover la mano para que la parte trasera del remolque vaya hacia la izquierda?",
      choices: [
        "Mover la mano hacia la izquierda",
        "Mover la mano hacia la derecha",
        "Girar el volante rápidamente de un lado a otro"
      ],
      answerText: "Mover la mano hacia la izquierda",
      explanation: "Al sujetar la parte inferior del volante (6 en punto), siga la regla: \"si la mano va a la izquierda, el remolque va a la izquierda\"."
    },
    83: {
      question: "Cuando utiliza un guía (spotter) para ayudarle a dar reversa con un remolque, ¿dónde debe pararse esa persona?",
      choices: [
        "Directamente detrás del centro del remolque donde usted no pueda verlo",
        "Donde pueda ver detrás del remolque Y permanecer visible para usted en su espejo lateral en todo momento",
        "Frente al vehículo remolcador"
      ],
      answerText: "Donde pueda ver detrás del remolque Y permanecer visible para usted en su espejo lateral en todo momento",
      explanation: "Si pierde de vista a su guía en el espejo lateral, deténgase de inmediato; nunca adivine ni continúe retrocediendo a ciegas."
    },
    84: {
      question: "Mientras da reversa con un remolque, ¿qué debe hacer si pierde de vista a su guía (spotter)?",
      choices: [
        "Seguir retrocediendo despacio hasta que el guía vuelva a aparecer",
        "Tocar el claxon para que se mueva",
        "Detenerse de inmediato hasta poder ver nuevamente al guía y recibir señales claras"
      ],
      answerText: "Detenerse de inmediato hasta poder ver nuevamente al guía y recibir señales claras",
      explanation: "Detenerse de inmediato al perder el contacto visual con su guía evita golpear obstáculos o lesionar al guía."
    },
    85: {
      question: "¿Qué significa el principio \"GOAL\" (Get Out And Look / Bájese y mire) al dar reversa con un remolque?",
      choices: [
        "Bajarse del vehículo e inspeccionar físicamente el área alrededor y detrás del remolque antes y durante la reversa siempre que tenga dudas",
        "Acelerar para superar sus puntos ciegos",
        "Bajar la ventanilla y gritar a los peatones"
      ],
      answerText: "Bajarse del vehículo e inspeccionar físicamente el área alrededor y detrás del remolque antes y durante la reversa siempre que tenga dudas",
      explanation: "Bajarse y mirar le permite detectar obstáculos bajos, ramas de árboles, postes o desniveles que no pueden verse en los espejos."
    },
    86: {
      question: "Siempre que sea posible, ¿hacia qué lado es más seguro dar reversa con un remolque y ofrece la mejor visibilidad?",
      choices: [
        "Dar reversa hacia el lado del pasajero (lado ciego)",
        "Dar reversa hacia el lado del conductor (lado visible)",
        "Dar reversa en línea recta hacia un espacio estrecho sin verificar los ángulos"
      ],
      answerText: "Dar reversa hacia el lado del conductor (lado visible)",
      explanation: "Dar reversa hacia el lado del conductor (lado visible) le proporciona una vista directa y por espejo mucho más clara de la trayectoria y las esquinas traseras del remolque que hacerlo por el lado ciego."
    },
    87: {
      question: "¿Qué debe acordar con su guía (spotter) antes de comenzar a dar reversa?",
      choices: [
        "La velocidad a la que caminará",
        "Los planes para la cena",
        "Señales manuales claras (como avanzar, retroceder, girar a la izquierda/derecha y detenerse)"
      ],
      answerText: "Señales manuales claras (como avanzar, retroceder, girar a la izquierda/derecha y detenerse)",
      explanation: "Acordar de antemano señales manuales claras —o utilizar radios de dos vías o teléfonos— evita confusiones y colisiones en reversa."
    },
    88: {
      question: "Mientras da reversa con un remolque, si el ángulo entre el vehículo remolcador y el remolque se vuelve demasiado cerrado y se acerca a un efecto tijera (jackknife), ¿qué debe hacer?",
      choices: [
        "Detenerse, avanzar un poco hacia adelante para enderezar la combinación y luego reanudar la reversa",
        "Seguir retrocediendo y girar el volante aún más",
        "Pisar el acelerador con firmeza"
      ],
      answerText: "Detenerse, avanzar un poco hacia adelante para enderezar la combinación y luego reanudar la reversa",
      explanation: "Avanzar hacia adelante para realinear el vehículo remolcador y el remolque es la forma correcta de evitar que el remolque haga efecto tijera contra la parte trasera de su vehículo."
    },
    89: {
      question: "¿Cuál es la velocidad adecuada al dar reversa con un remolque?",
      choices: [
        "Una velocidad moderada de unas 15 mph",
        "Lo más despacio posible manteniendo un control suave",
        "Lo suficientemente rápido para evitar que el remolque se atasque"
      ],
      answerText: "Lo más despacio posible manteniendo un control suave",
      explanation: "Retroceder muy despacio le da tiempo para hacer pequeñas correcciones con el volante y reaccionar de inmediato ante cualquier peligro o señal de alto."
    },
    90: {
      question: "Además de vigilar la parte trasera del remolque al dar reversa, ¿qué parte del vehículo remolcador también debe vigilar?",
      choices: [
        "Los limpiaparabrisas",
        "La antena de la radio",
        "La parte delantera del vehículo remolcador (barrido frontal), que puede desplazarse hacia vehículos o postes cercanos en giros cerrados"
      ],
      answerText: "La parte delantera del vehículo remolcador (barrido frontal), que puede desplazarse hacia vehículos o postes cercanos en giros cerrados",
      explanation: "Al girar bruscamente el volante en reversa, las esquinas delanteras del vehículo remolcador se desplazan hacia afuera en la dirección opuesta y pueden golpear obstáculos adyacentes."
    },
    91: {
      question: "Según la ley de California, ¿a qué distancia mínima hacia atrás deben proporcionar una vista despejada de la carretera los espejos laterales de un vehículo que remolca un remolque?",
      choices: [
        "200 pies",
        "100 pies",
        "50 pies"
      ],
      answerText: "200 pies",
      explanation: "La ley de California exige que los vehículos que remolcan remolques tengan espejos en ambos lados que proporcionen una vista despejada hacia atrás de al menos 200 pies."
    },
    92: {
      question: "Si un remolque es más ancho que su vehículo remolcador y bloquea la vista de sus espejos laterales estándar, ¿qué debe hacer?",
      choices: [
        "Seguir conduciendo y mirar por la ventana trasera en su lugar",
        "Instalar espejos extendidos para remolque en ambos lados",
        "Retirar los espejos laterales estándar"
      ],
      answerText: "Instalar espejos extendidos para remolque en ambos lados",
      explanation: "Se requieren espejos extendidos para remolque a fin de poder ver a lo largo de ambos costados del remolque y vigilar el tráfico en los carriles adyacentes."
    },
    93: {
      question: "¿Cuál es la mejor manera de ajustar los espejos laterales al remolcar un remolque?",
      choices: [
        "Apuntarlos hacia arriba para ver principalmente el cielo",
        "Plegarlos hacia adentro para reducir la resistencia del viento",
        "Ajustarlos de modo que apenas vea el borde lateral del remolque mientras maximiza la vista de los carriles adyacentes y el camino detrás"
      ],
      answerText: "Ajustarlos de modo que apenas vea el borde lateral del remolque mientras maximiza la vista de los carriles adyacentes y el camino detrás",
      explanation: "Mantener solo una pequeña franja del costado del remolque en el espejo brinda un punto de referencia a la vez que ofrece la vista más amplia posible de los carriles vecinos."
    },
    94: {
      question: "¿Qué luces del remolque deben funcionar correctamente por ley antes de conducir en la carretera?",
      choices: [
        "Luces traseras, luces de freno, direccionales izquierda y derecha y luz de la placa",
        "Únicamente los faros delanteros del vehículo remolcador",
        "Únicamente las luces interiores de la cabina del remolque"
      ],
      answerText: "Luces traseras, luces de freno, direccionales izquierda y derecha y luz de la placa",
      explanation: "Todas las luces exteriores y de señalización obligatorias del remolque deben funcionar en sincronía con el vehículo remolcador."
    },
    95: {
      question: "¿Qué luces adicionales exige la ley para los remolques de 80 pulgadas o más de ancho?",
      choices: [
        "Luces antiniebla azules",
        "Luces de gálibo (clearance) y luces demarcadoras laterales (side marker)",
        "Luces de sirena rojas"
      ],
      answerText: "Luces de gálibo (clearance) y luces demarcadoras laterales (side marker)",
      explanation: "Los remolques de 80 pulgadas o más de ancho deben estar equipados con luces de gálibo y demarcadoras para que otros conductores puedan calcular su ancho y longitud de noche."
    },
    96: {
      question: "¿De qué color deben ser los reflectores y las luces demarcadoras en la parte delantera y en los costados delanteros de un remolque?",
      choices: [
        "Rojo",
        "Verde",
        "Ámbar"
      ],
      answerText: "Ámbar",
      explanation: "Las normas de iluminación exigen que las luces demarcadoras y reflectores delanteros y laterales delanteros sean de color ámbar, mientras que los traseros y laterales traseros son rojos."
    },
    97: {
      question: "¿De qué color deben ser las luces traseras y los reflectores traseros de un remolque?",
      choices: [
        "Rojo",
        "Azul",
        "Blanco"
      ],
      answerText: "Rojo",
      explanation: "Las luces traseras, las luces de freno y los reflectores traseros deben ser rojos (las luces de reversa son blancas y las direccionales traseras pueden ser rojas o ámbar)."
    },
    98: {
      question: "¿Por qué debe probar las luces de freno y las direccionales de su remolque cada vez que vuelve a conectar el enchufe eléctrico?",
      choices: [
        "Para calentar la batería",
        "Porque las clavijas del conector pueden estar corroídas o flojas, o una bombilla puede haberse fundido sin que usted lo sepa",
        "Para reiniciar el odómetro"
      ],
      answerText: "Porque las clavijas del conector pueden estar corroídas o flojas, o una bombilla puede haberse fundido sin que usted lo sepa",
      explanation: "Revisar todas las luces del remolque antes de cada viaje garantiza que los demás conductores puedan ver claramente sus intenciones de frenar y girar."
    },
    99: {
      question: "Al remolcar un remolque de noche, si los faros delanteros de su vehículo remolcador apuntan demasiado alto y deslumbran a los conductores que vienen en sentido contrario, ¿cuál es la causa más probable?",
      choices: [
        "El voltaje de la batería es demasiado alto",
        "Las llantas del remolque están demasiado infladas",
        "El peso excesivo en la lanza está hundiendo la parte trasera del vehículo remolcador e inclinando hacia arriba la parte delantera"
      ],
      answerText: "El peso excesivo en la lanza está hundiendo la parte trasera del vehículo remolcador e inclinando hacia arriba la parte delantera",
      explanation: "El hundimiento trasero apunta los faros hacia arriba; redistribuya el peso de la carga o utilice un enganche distribuidor de peso bien ajustado para nivelar el vehículo."
    },
    100: {
      question: "Según la ley de California, cuando la lluvia requiere el uso continuo de los limpiaparabrisas, ¿qué luces también debe encender?",
      choices: [
        "Los faros delanteros",
        "Las luces intermitentes de emergencia",
        "Las luces interiores del techo"
      ],
      answerText: "Los faros delanteros",
      explanation: "La ley de California exige encender los faros delanteros siempre que las condiciones climáticas requieran el uso continuo de los limpiaparabrisas."
    },
    101: {
      question: "¿Cuál es el mejor momento para revisar la presión de aire de las llantas tanto de su vehículo remolcador como de su remolque?",
      choices: [
        "Inmediatamente después de conducir largas distancias a velocidad de carretera",
        "Cuando las llantas están frías, antes de iniciar su viaje",
        "Únicamente cuando una llanta se vea desinflada a simple vista"
      ],
      answerText: "Cuando las llantas están frías, antes de iniciar su viaje",
      explanation: "Conducir calienta las llantas y eleva temporalmente la presión de aire, dando una lectura inexacta; revise siempre la presión cuando las llantas estén frías."
    },
    102: {
      question: "Durante su inspección previa al viaje, ¿cómo debe revisar las tuercas de las ruedas?",
      choices: [
        "Pintarlas antes de cada viaje",
        "Quitarlas y volverlas a instalar todos los días",
        "Verificar visualmente que todas las tuercas estén presentes, apretadas y sin rastros de óxido ni señales de movimiento"
      ],
      answerText: "Verificar visualmente que todas las tuercas estén presentes, apretadas y sin rastros de óxido ni señales de movimiento",
      explanation: "Los rastros de óxido o las virutas metálicas brillantes alrededor de las tuercas indican que están flojas y deben apretarse al par especificado de inmediato."
    },
    103: {
      question: "Antes de sacar su remolque de un lugar de estacionamiento, ¿qué componentes de soporte debe confirmar que estén completamente retraídos y guardados?",
      choices: [
        "Los gatos estabilizadores, el gato de la lanza y los escalones de entrada",
        "Las cadenas de seguridad",
        "Los frenos del remolque"
      ],
      answerText: "Los gatos estabilizadores, el gato de la lanza y los escalones de entrada",
      explanation: "Olvidar retraer los gatos estabilizadores, el gato de la lanza o los escalones de entrada puede causar daños estructurales graves en cuanto avance."
    },
    104: {
      question: "¿Por qué debe evitar sustituir llantas especiales para remolque (ST) por llantas estándar para automóvil de pasajeros (P-metric) sin aprobación del fabricante?",
      choices: [
        "Las llantas P-metric siempre son más caras",
        "Las llantas ST están fabricadas con paredes laterales más rígidas diseñadas específicamente para soportar cargas verticales pesadas y fuerzas laterales de remolque",
        "Las llantas ST siempre tienen menor profundidad de dibujo"
      ],
      answerText: "Las llantas ST están fabricadas con paredes laterales más rígidas diseñadas específicamente para soportar cargas verticales pesadas y fuerzas laterales de remolque",
      explanation: "Las llantas especiales para remolque (ST) están diseñadas específicamente para las cargas sobre los ejes del remolque y el arrastre lateral durante los giros."
    },
    105: {
      question: "¿Qué condición de una llanta exige reemplazar una llanta de remolque inmediatamente antes de conducir?",
      choices: [
        "Letras descoloridas en la pared lateral",
        "Polvo o suciedad en la llanta",
        "Grietas profundas en la pared lateral (resequedad), abultamientos o dibujo desgastado hasta las barras indicadoras de desgaste"
      ],
      answerText: "Grietas profundas en la pared lateral (resequedad), abultamientos o dibujo desgastado hasta las barras indicadoras de desgaste",
      explanation: "Las llantas de remolque suelen deteriorarse por la edad y la exposición al sol antes de que se desgaste el dibujo; las grietas o abultamientos generan un alto riesgo de reventón."
    },
    106: {
      question: "¿Cuál es la profundidad mínima segura y legal de la banda de rodamiento para llantas de remolque en California?",
      choices: [
        "Al menos 2/32 de pulgada (aproximadamente 1.6 mm)",
        "Al menos 1/64 de pulgada",
        "No se requiere ninguna profundidad mínima de dibujo"
      ],
      answerText: "Al menos 2/32 de pulgada (aproximadamente 1.6 mm)",
      explanation: "Las llantas con menos de 2/32 de pulgada de dibujo no pueden evacuar el agua con eficacia y son ilegales (se suele recomendar 4/32 de pulgada para las llantas delanteras de dirección en vehículos grandes)."
    },
    107: {
      question: "Cada vez que salga de un área de descanso o parada de combustible con un remolque, ¿qué hábito debe seguir antes de volver al volante?",
      choices: [
        "Poner el aire acondicionado al máximo",
        "Realizar una inspección caminando 360 grados alrededor para revisar el enganche, las cadenas, las llantas y cualquier obstáculo cerca del vehículo",
        "Tocar el claxon una vez durante varios segundos"
      ],
      answerText: "Realizar una inspección caminando 360 grados alrededor para revisar el enganche, las cadenas, las llantas y cualquier obstáculo cerca del vehículo",
      explanation: "Una inspección alrededor del vehículo le permite detectar seguros del enganche manipulados, llantas bajas o personas y objetos cerca o debajo de su remolque."
    },
    108: {
      question: "Durante las paradas de descanso en un viaje, ¿por qué debe revisar con cuidado la temperatura cerca de los cubos de las ruedas (mazas) del remolque usando el dorso de la mano?",
      choices: [
        "Para comprobar qué tan limpias están las ruedas",
        "Para revisar la presión de aire de las llantas",
        "Para detectar calor anormal causado por baleros (rodamientos) defectuosos o frenos pegados"
      ],
      answerText: "Para detectar calor anormal causado por baleros (rodamientos) defectuosos o frenos pegados",
      explanation: "Un cubo de rueda inusualmente caliente indica baleros secos o dañados o un freno que se está rozando, lo cual debe atenderse antes de que provoque un incendio o el bloqueo de la rueda."
    },
    109: {
      question: "Antes de iniciar un viaje, ¿es necesario revisar los pestillos de los compartimentos exteriores de almacenamiento, puertas y antenas del techo de su remolque?",
      choices: [
        "Sí, para evitar que las puertas se abran de golpe o que algún equipo se desprenda al conducir",
        "No, porque la presión del viento los mantendrá cerrados",
        "Únicamente al estacionarse por la noche"
      ],
      answerText: "Sí, para evitar que las puertas se abran de golpe o que algún equipo se desprenda al conducir",
      explanation: "Las puertas de compartimentos sin asegurar o las antenas levantadas pueden abrirse o soltarse a velocidades de carretera y golpear a otros vehículos."
    },
    110: {
      question: "Al revisar los niveles de líquidos de su vehículo remolcador antes de un viaje largo con remolque, ¿qué líquidos requieren especial atención?",
      choices: [
        "Únicamente el líquido limpiaparabrisas",
        "Aceite del motor, refrigerante, líquido de transmisión y líquido de frenos",
        "Únicamente el nivel de combustible"
      ],
      answerText: "Aceite del motor, refrigerante, líquido de transmisión y líquido de frenos",
      explanation: "Remolcar somete al motor, la transmisión y los frenos a un fuerte esfuerzo térmico, por lo que todos los líquidos esenciales deben estar en sus niveles adecuados."
    },
    111: {
      question: "Para un conductor con licencia Clase A no comercial de 21 años o más, ¿a partir de qué nivel de concentración de alcohol en la sangre (BAC) es ilegal conducir según la ley de California?",
      choices: [
        "0.15% o más",
        "0.10% o más",
        "0.08% o más"
      ],
      answerText: "0.08% o más",
      explanation: "Para conductores no comerciales de 21 años o más, es ilegal conducir con un BAC de 0.08% o más (y aun con niveles menores puede ser arrestado por DUI si sus facultades están disminuidas)."
    },
    112: {
      question: "Según la ley de Tolerancia Cero de California, ¿qué límite de BAC hace que sea ilegal conducir para un conductor menor de 21 años?",
      choices: [
        "0.01% o más es ilegal",
        "Hasta 0.05%",
        "0.08%"
      ],
      answerText: "0.01% o más es ilegal",
      explanation: "Los conductores menores de 21 años tienen prohibido conducir con un BAC de 0.01% o superior."
    },
    113: {
      question: "¿Permite la ley de California que los pasajeros viajen dentro de un remolque de viaje convencional mientras es remolcado en una carretera?",
      choices: [
        "Sí, si usan cinturón de seguridad",
        "No, está estrictamente prohibido que los pasajeros viajen dentro de un remolque de viaje mientras es remolcado",
        "Sí, únicamente durante el día"
      ],
      answerText: "No, está estrictamente prohibido que los pasajeros viajen dentro de un remolque de viaje mientras es remolcado",
      explanation: "La ley de California prohíbe que cualquier persona viaje dentro de un remolque de viaje o casa remolque convencional mientras es remolcado en una carretera."
    },
    114: {
      question: "¿Bajo qué condiciones permite la ley de California que los pasajeros viajen dentro de un remolque de viaje de quinta rueda mientras es remolcado?",
      choices: [
        "En cualquier momento y sin requisitos especiales",
        "Siempre que todas las ventanas permanezcan abiertas",
        "Debe contar con un dispositivo de comunicación bidireccional con el conductor, vidrio de seguridad y una salida que pueda abrirse tanto desde adentro como desde afuera"
      ],
      answerText: "Debe contar con un dispositivo de comunicación bidireccional con el conductor, vidrio de seguridad y una salida que pueda abrirse tanto desde adentro como desde afuera",
      explanation: "Los pasajeros pueden viajar en un remolque de quinta rueda únicamente si tiene acristalamiento de seguridad, un sistema de comunicación audible o visual con el conductor y una salida que no pueda quedar bloqueada desde el exterior."
    },
    115: {
      question: "¿Qué afirmación es verdadera con respecto a la Ley de Envases Abiertos de California en un vehículo remolcador y un vehículo recreativo (RV)?",
      choices: [
        "Los envases abiertos de alcohol están prohibidos en el compartimento de pasajeros del vehículo remolcador",
        "Se puede tener una botella de cerveza abierta junto al conductor siempre que nadie esté bebiendo de ella",
        "Los pasajeros pueden beber alcohol dentro de un remolque convencional mientras está en movimiento"
      ],
      answerText: "Los envases abiertos de alcohol están prohibidos en el compartimento de pasajeros del vehículo remolcador",
      explanation: "Nunca deben llevarse envases abiertos de bebidas alcohólicas en el área del conductor o de pasajeros de un vehículo en movimiento; deben guardarse en la cajuela o en un área de almacenamiento trasera inaccesible."
    },
    116: {
      question: "Si ha tomado un antihistamínico o un medicamento recetado con una etiqueta de advertencia que dice \"puede causar somnolencia\", ¿qué debe hacer?",
      choices: [
        "Tomar café cargado y seguir remolcando",
        "No conducir la combinación con remolque hasta que hayan pasado los efectos del medicamento y esté completamente alerta",
        "Conducir más despacio a 40 mph"
      ],
      answerText: "No conducir la combinación con remolque hasta que hayan pasado los efectos del medicamento y esté completamente alerta",
      explanation: "Conducir bajo los efectos de cualquier medicamento que cause somnolencia o reduzca el tiempo de reacción es ilegal (DUI) y resulta especialmente peligroso al remolcar un remolque grande."
    },
    117: {
      question: "¿Cuál es la sanción administrativa estándar si un conductor menor de 21 años es sorprendido conduciendo con un BAC de 0.01% o superior?",
      choices: [
        "Únicamente una advertencia verbal",
        "Una multa de $10",
        "Suspensión o revocación de la licencia de conducir por 1 año"
      ],
      answerText: "Suspensión o revocación de la licencia de conducir por 1 año",
      explanation: "Bajo la ley de Tolerancia Cero de California, un conductor menor de 21 años con un BAC de 0.01% o más enfrenta una suspensión automática de la licencia por 1 año."
    },
    118: {
      question: "¿Qué significa la Ley de Consentimiento Implícito de California?",
      choices: [
        "Al conducir en California, usted acepta someterse a una prueba química de aliento o sangre si es arrestado legalmente por DUI",
        "La policía puede confiscar su remolque sin motivo alguno",
        "Puede estacionarse durante la noche en el acotamiento de cualquier carretera"
      ],
      answerText: "Al conducir en California, usted acepta someterse a una prueba química de aliento o sangre si es arrestado legalmente por DUI",
      explanation: "Negarse a una prueba química tras un arresto legal por DUI conlleva la suspensión automática de la licencia y sanciones adicionales."
    },
    119: {
      question: "¿Es ilegal consumir cannabis (marihuana) antes de conducir un vehículo que remolca un remolque en California?",
      choices: [
        "No, porque el cannabis es legal en California",
        "Sí, conducir bajo la influencia del cannabis es un delito de DUI, y fumarlo o ingerirlo mientras se conduce o se viaja en el vehículo es ilegal",
        "Está permitido fuera de los límites de la ciudad"
      ],
      answerText: "Sí, conducir bajo la influencia del cannabis es un delito de DUI, y fumarlo o ingerirlo mientras se conduce o se viaja en el vehículo es ilegal",
      explanation: "Aunque el consumo adulto de cannabis es legal en California, conducir bajo sus efectos sigue siendo un delito penal de DUI."
    },
    120: {
      question: "Cuando viaja con mascotas en un vehículo remolcador y un remolque, ¿cuál es la práctica más segura?",
      choices: [
        "Dejar que el perro se siente en el regazo del conductor",
        "Encerrar a la mascota dentro del baño del remolque de viaje con el aire acondicionado apagado",
        "Asegurar a la mascota con un arnés de seguridad para mascotas o en una transportadora sujeta dentro del vehículo remolcador para que no distraiga al conductor"
      ],
      answerText: "Asegurar a la mascota con un arnés de seguridad para mascotas o en una transportadora sujeta dentro del vehículo remolcador para que no distraiga al conductor",
      explanation: "Las mascotas sin sujetar pueden saltar sobre los pedales o bloquear su visión, creando un grave riesgo de choque."
    },
    121: {
      question: "Mientras remolca un remolque subiendo una pendiente de montaña pronunciada, el indicador de temperatura del motor se acerca a la zona roja. ¿Qué debe hacer?",
      choices: [
        "Apagar el aire acondicionado, encender la calefacción de la cabina, reducir la velocidad o detenerse con seguridad y abrir el cofre (nunca abra la tapa de un radiador caliente)",
        "Acelerar más fuerte para llegar a la cima lo más rápido posible",
        "Quitar de inmediato la tapa del radiador para agregar agua fría"
      ],
      answerText: "Apagar el aire acondicionado, encender la calefacción de la cabina, reducir la velocidad o detenerse con seguridad y abrir el cofre (nunca abra la tapa de un radiador caliente)",
      explanation: "Apagar el aire acondicionado reduce la carga del motor, encender la calefacción extrae calor del sistema de enfriamiento y no abrir nunca una tapa de radiador caliente evita quemaduras graves por vapor."
    },
    122: {
      question: "¿Qué significa una señal de advertencia amarilla en forma de rombo que muestra un camión bajando una cuesta con el texto \"6% GRADE\"?",
      choices: [
        "El límite de velocidad es de 6 mph",
        "Se aproxima una pendiente descendente pronunciada del 6%; cambie a una marcha más baja y revise sus frenos antes de descender",
        "Están prohibidos los vehículos que pesen más de 6 toneladas"
      ],
      answerText: "Se aproxima una pendiente descendente pronunciada del 6%; cambie a una marcha más baja y revise sus frenos antes de descender",
      explanation: "El porcentaje indica qué tan pronunciada es la bajada; reduzca la velocidad y seleccione una marcha más baja antes de iniciar el descenso."
    },
    123: {
      question: "¿Cuándo es más probable que ocurra el hidroplaneo (aquaplaning) mientras remolca un remolque?",
      choices: [
        "En caminos secos de grava",
        "Mientras está detenido en un semáforo en rojo",
        "Durante los primeros 10 a 15 minutos de lluvia intensa sobre agua estancada cuando se conduce demasiado rápido"
      ],
      answerText: "Durante los primeros 10 a 15 minutos de lluvia intensa sobre agua estancada cuando se conduce demasiado rápido",
      explanation: "Los residuos de aceite se mezclan con el agua de lluvia al inicio de una tormenta haciendo el pavimento más resbaloso, y la velocidad excesiva impide que las llantas desalojen el agua."
    },
    124: {
      question: "Si su combinación con remolque comienza a hidroplanear, ¿qué debe hacer?",
      choices: [
        "Soltar gradualmente el acelerador, mantener el volante recto y evitar giros bruscos o frenadas fuertes hasta que las llantas recuperen tracción",
        "Pisar el pedal del freno hasta el fondo de inmediato",
        "Girar bruscamente el volante hacia la izquierda"
      ],
      answerText: "Soltar gradualmente el acelerador, mantener el volante recto y evitar giros bruscos o frenadas fuertes hasta que las llantas recuperen tracción",
      explanation: "Frenar bruscamente o dar volantazos mientras las llantas flotan sobre el agua puede causar un derrape o un efecto tijera del remolque."
    },
    125: {
      question: "Al remolcar un remolque en neblina densa, ¿qué luces delanteras debe usar?",
      choices: [
        "Luces altas",
        "Luces bajas (y faros antiniebla, si cuenta con ellos)",
        "Apagar todos los faros delanteros"
      ],
      answerText: "Luces bajas (y faros antiniebla, si cuenta con ellos)",
      explanation: "Las luces altas se reflejan en las gotas de neblina hacia sus ojos y reducen la visibilidad; use siempre luces bajas en neblina."
    },
    126: {
      question: "Al conducir por una zona de \"Control de Cadenas\" (Chain Control) en condiciones de nieve, ¿se requiere que los remolques con frenos lleven cadenas en las llantas?",
      choices: [
        "No, las cadenas solo son obligatorias en el vehículo remolcador",
        "Se puede envolver cuerda de nailon alrededor de las llantas en su lugar",
        "Revise los requisitos de Caltrans; por lo general, los remolques equipados con frenos deben llevar cadenas en al menos un eje"
      ],
      answerText: "Revise los requisitos de Caltrans; por lo general, los remolques equipados con frenos deben llevar cadenas en al menos un eje",
      explanation: "En las zonas de control de cadenas de California, los remolques equipados con frenos generalmente deben llevar cadenas instaladas en al menos un eje para evitar que el remolque se deslice y rebase al vehículo remolcador."
    },
    127: {
      question: "¿Por qué los puentes y pasos elevados se congelan (formando hielo negro) antes que las carreteras normales en invierno?",
      choices: [
        "El aire frío circula tanto por encima como por debajo de la estructura del puente, enfriándolo más rápido que el pavimento apoyado sobre el suelo",
        "Los puentes están pintados de un color más oscuro",
        "Circulan menos vehículos por los puentes"
      ],
      answerText: "El aire frío circula tanto por encima como por debajo de la estructura del puente, enfriándolo más rápido que el pavimento apoyado sobre el suelo",
      explanation: "Los puentes carecen del calor aislante de la tierra debajo, por lo que el hielo se forma en ellos primero; reduzca la velocidad y evite frenar bruscamente en los puentes."
    },
    128: {
      question: "Al salir con un remolque de un cañón o túnel hacia un área abierta donde son probables las ráfagas repentinas de viento, ¿cómo debe prepararse?",
      choices: [
        "Abrir el quemacocos para reducir la presión del aire",
        "Mantener ambas manos firmemente en el volante y reducir ligeramente la velocidad",
        "Cambiarse de inmediato al carril de la extrema izquierda"
      ],
      answerText: "Mantener ambas manos firmemente en el volante y reducir ligeramente la velocidad",
      explanation: "Las salidas de túneles, pasos de montaña y puentes altos suelen exponer los remolques a vientos laterales bruscos que requieren control firme del volante y menor velocidad."
    },
    129: {
      question: "Cuando remolca un remolque subiendo una cuesta pronunciada en una carretera y no puede mantener el ritmo del flujo vehicular, ¿qué debe hacer?",
      choices: [
        "Destellar las luces altas a los vehículos de adelante",
        "Circular montado sobre la línea divisoria de carriles",
        "Usar el carril para vehículos lentos (carril de ascenso para camiones) en el extremo derecho"
      ],
      answerText: "Usar el carril para vehículos lentos (carril de ascenso para camiones) en el extremo derecho",
      explanation: "Muchas pendientes de montaña en California cuentan con un carril adicional de ascenso en la extrema derecha para que los vehículos lentos y con remolque no obstruyan al tráfico más rápido."
    },
    130: {
      question: "Si encuentra una tormenta de polvo que reduce la visibilidad casi a cero mientras remolca un remolque, ¿qué debe hacer?",
      choices: [
        "Salirse lo más lejos posible de la calzada de manera segura, apagar todas las luces (faros delanteros y traseros) y mantener el pie fuera del pedal del freno para que los conductores que vienen detrás no sigan sus luces y choquen contra usted",
        "Encender las luces intermitentes de emergencia y seguir conduciendo despacio en el carril",
        "Detenerse en medio del carril derecho con las luces altas encendidas"
      ],
      answerText: "Salirse lo más lejos posible de la calzada de manera segura, apagar todas las luces (faros delanteros y traseros) y mantener el pie fuera del pedal del freno para que los conductores que vienen detrás no sigan sus luces y choquen contra usted",
      explanation: "En una tormenta de polvo cegadora, dejar las luces encendidas estando detenido puede confundir a otros conductores haciéndoles creer que usted está en movimiento y provocar que lo choquen por detrás (\"Pull Aside, Stay Alive\")."
    },
    131: {
      question: "Antes de cambiar de carril mientras remolca un remolque, después de poner la direccional y revisar los espejos, ¿de qué debe asegurarse?",
      choices: [
        "De que el conductor detrás de usted toque el claxon",
        "De que haya espacio suficiente tanto para su vehículo remolcador como para todo el remolque, más un margen seguro adelante y atrás",
        "De que solo las ruedas delanteras de su vehículo remolcador hayan rebasado al vehículo de al lado"
      ],
      answerText: "De que haya espacio suficiente tanto para su vehículo remolcador como para todo el remolque, más un margen seguro adelante y atrás",
      explanation: "Tome siempre en cuenta la longitud total de su remolque para no cerrarle el paso ni rozar lateralmente a los vehículos en el carril destino."
    },
    132: {
      question: "¿Con qué debe tener más cuidado al rebasar a otro vehículo mientras remolca un remolque?",
      choices: [
        "Nunca usar la direccional al rebasar",
        "Un remolque hace que su vehículo acelere más rápido de lo habitual",
        "La aceleración es mucho más lenta y su combinación es mucho más larga, por lo que requiere considerablemente más tiempo y distancia para rebasar con seguridad"
      ],
      answerText: "La aceleración es mucho más lenta y su combinación es mucho más larga, por lo que requiere considerablemente más tiempo y distancia para rebasar con seguridad",
      explanation: "Deje una amplia distancia para rebasar y espere hasta ver la parte delantera completa del vehículo rebasado en su espejo lateral antes de regresar a su carril."
    },
    133: {
      question: "¿Cómo debe incorporarse a una autopista (freeway) mientras remolca un remolque?",
      choices: [
        "Usar el carril de aceleración para alcanzar una velocidad cercana a la del tráfico del carril derecho, señalizar con anticipación e incorporarse en un espacio suficientemente amplio",
        "Detenerse siempre por completo al final de la rampa de entrada",
        "Cruzar de inmediato hacia el carril central"
      ],
      answerText: "Usar el carril de aceleración para alcanzar una velocidad cercana a la del tráfico del carril derecho, señalizar con anticipación e incorporarse en un espacio suficientemente amplio",
      explanation: "Igualar la velocidad del tráfico del carril derecho en el carril de aceleración permite una incorporación suave y segura sin obligar a otros vehículos a frenar bruscamente."
    },
    134: {
      question: "Según la ley de \"Ceda el Carril\" (Move Over) de California, ¿qué debe hacer al acercarse a un vehículo de emergencia detenido, una patrulla policial o un camión de Caltrans con luces intermitentes en el acotamiento?",
      choices: [
        "Acelerar para pasarlo rápidamente",
        "Cambiarse a un carril alejado del acotamiento si es seguro hacerlo, o reducir considerablemente la velocidad si no puede cambiar de carril con seguridad",
        "Detenerse en el acotamiento para observar"
      ],
      answerText: "Cambiarse a un carril alejado del acotamiento si es seguro hacerlo, o reducir considerablemente la velocidad si no puede cambiar de carril con seguridad",
      explanation: "La ley Move Over / Slow Down de California protege al personal de emergencia, operadores de grúas y trabajadores viales a un costado de la carretera."
    },
    135: {
      question: "Al compartir el camino con motocicletas y bicicletas mientras remolca un remolque, ¿a qué debe prestar especial atención?",
      choices: [
        "Las bicicletas están permitidas en todas las autopistas",
        "Las motocicletas siempre tardan más en detenerse que los remolques",
        "Los grandes puntos ciegos alrededor del remolque y la turbulencia de aire generada por su remolque, que puede desestabilizar a los vehículos de dos ruedas"
      ],
      answerText: "Los grandes puntos ciegos alrededor del remolque y la turbulencia de aire generada por su remolque, que puede desestabilizar a los vehículos de dos ruedas",
      explanation: "Las motocicletas y bicicletas desaparecen fácilmente en los puntos ciegos del remolque y son muy sensibles a las ráfagas de aire de vehículos grandes al pasar."
    },
    136: {
      question: "Al rebasar a un ciclista en una vía, ¿qué separación mínima exige la ley de California dejar (además de cambiar de carril cuando sea posible)?",
      choices: [
        "Al menos 3 pies (y cambiarse a un carril adyacente si hay uno disponible)",
        "Al menos 1 pie",
        "Al menos 6 pulgadas"
      ],
      answerText: "Al menos 3 pies (y cambiarse a un carril adyacente si hay uno disponible)",
      explanation: "Según la Ley de Tres Pies por Seguridad de California y la ley AB 1909, los conductores deben cambiarse de carril si es posible o dar a los ciclistas al menos 3 pies de separación al rebasar."
    },
    137: {
      question: "¿Cómo se llaman las grandes áreas de puntos ciegos alrededor de los camiones comerciales de carga donde el conductor del camión no puede ver su vehículo?",
      choices: [
        "Zonas Verdes",
        "Zonas Prohibidas o \"No-Zones\" (grandes puntos ciegos al frente, a los costados y directamente detrás del camión)",
        "Carriles Seguros"
      ],
      answerText: "Zonas Prohibidas o \"No-Zones\" (grandes puntos ciegos al frente, a los costados y directamente detrás del camión)",
      explanation: "Evite permanecer en las \"No-Zones\" de un camión grande, donde el conductor no puede verlo en sus espejos."
    },
    138: {
      question: "Cuando otro vehículo está rebasando su combinación con remolque, ¿cómo puede ayudar a que la maniobra sea más segura?",
      choices: [
        "Acelerar para impedir que lo rebase",
        "Desviarse al acotamiento a 55 mph",
        "Mantener una velocidad constante o reducirla ligeramente y permanecer centrado en el carril derecho"
      ],
      answerText: "Mantener una velocidad constante o reducirla ligeramente y permanecer centrado en el carril derecho",
      explanation: "Mantener una velocidad constante o soltar un poco el acelerador ayuda al conductor que rebasa a librar su remolque de manera rápida y segura."
    },
    139: {
      question: "Si otro vehículo lo sigue demasiado de cerca detrás de su remolque (tailgating), ¿cuál es la forma más segura de manejar la situación?",
      choices: [
        "Aumentar su distancia de seguimiento respecto al vehículo de adelante o apartarse en un área de desvío para dejarlo pasar",
        "Pisar fuerte los frenos para asustarlo (brake check)",
        "Acelerar a 70 mph para alejarse"
      ],
      answerText: "Aumentar su distancia de seguimiento respecto al vehículo de adelante o apartarse en un área de desvío para dejarlo pasar",
      explanation: "Aumentar el espacio adelante le permite frenar gradualmente sin ser chocado por detrás, y apartarse permite que el otro conductor pase con seguridad."
    },
    140: {
      question: "Cuando un autobús escolar se detiene con sus luces rojas intermitentes encendidas y su brazo de ALTO (STOP) extendido en una carretera sin camellón divisor, ¿qué debe hacer?",
      choices: [
        "Reducir la velocidad y pasar con cuidado",
        "Detenerse por completo en ambos sentidos hasta que las luces rojas dejen de parpadear y el brazo de ALTO se retraiga",
        "Tocar el claxon para avisar a los niños y pasar"
      ],
      answerText: "Detenerse por completo en ambos sentidos hasta que las luces rojas dejen de parpadear y el brazo de ALTO se retraiga",
      explanation: "La ley de California exige que el tráfico en ambos sentidos (excepto el tráfico en sentido contrario separado por una carretera dividida) se detenga ante un autobús escolar con luces rojas intermitentes."
    },
    141: {
      question: "Antes de desenganchar un remolque de su vehículo remolcador, ¿cuál es el primer paso que debe realizar para evitar que el remolque ruede?",
      choices: [
        "Desconectar primero las cadenas de seguridad",
        "Desenchufar primero el cableado eléctrico",
        "Colocar cuñas (calzos) firmemente delante y detrás de las ruedas del remolque"
      ],
      answerText: "Colocar cuñas (calzos) firmemente delante y detrás de las ruedas del remolque",
      explanation: "Colocar cuñas delante y detrás de las ruedas del remolque evita que este ruede una vez desconectado del vehículo remolcador."
    },
    142: {
      question: "Al estacionarse cuesta arriba junto a una acera, ¿hacia dónde debe girar las ruedas delanteras de su vehículo remolcador?",
      choices: [
        "Girar las ruedas delanteras en sentido contrario a la acera (hacia afuera)",
        "Girar las ruedas delanteras hacia la acera",
        "Dejar siempre las ruedas rectas"
      ],
      answerText: "Girar las ruedas delanteras en sentido contrario a la acera (hacia afuera)",
      explanation: "Al estacionarse cuesta arriba con acera, girar las ruedas en sentido contrario a la acera hace que la parte trasera de la llanta delantera se trabe contra la acera si el vehículo rueda hacia atrás."
    },
    143: {
      question: "Al estacionarse cuesta abajo junto a una acera, ¿hacia dónde debe girar las ruedas delanteras de su vehículo remolcador?",
      choices: [
        "Girar las ruedas delanteras en sentido contrario a la acera",
        "Girar las ruedas delanteras hacia la acera",
        "Dejar las ruedas rectas"
      ],
      answerText: "Girar las ruedas delanteras hacia la acera",
      explanation: "Al estacionarse cuesta abajo con acera, girar las ruedas hacia la acera permite que esta detenga las llantas si el vehículo comienza a rodar hacia adelante."
    },
    144: {
      question: "Si su vehículo remolcador o remolque sufre una avería y debe hacer una parada de emergencia a un costado del camino, ¿cómo debe colocar los triángulos reflectantes de advertencia?",
      choices: [
        "Colocar solo un triángulo justo al lado de la defensa trasera",
        "Colocarlos en el techo del remolque",
        "Encender las luces intermitentes de emergencia y colocar 3 triángulos reflectantes espaciados detrás de su remolque (y uno adelante en carreteras de dos carriles) para advertir al tráfico que se aproxima"
      ],
      answerText: "Encender las luces intermitentes de emergencia y colocar 3 triángulos reflectantes espaciados detrás de su remolque (y uno adelante en carreteras de dos carriles) para advertir al tráfico que se aproxima",
      explanation: "Colocar los triángulos a las distancias adecuadas (por ejemplo, a 10, 100 y 200 pies detrás en una carretera dividida) avisa con anticipación a los conductores que se aproximan para que se aparten."
    },
    145: {
      question: "Si una llanta del remolque se revienta repentinamente mientras conduce a 55 mph, ¿qué debe hacer?",
      choices: [
        "Sujetar firmemente el volante, no frenar de golpe, soltar gradualmente el acelerador y dirigir el vehículo con suavidad hacia el acotamiento",
        "Pisar a fondo los frenos de inmediato",
        "Salirse bruscamente de la carretera de inmediato"
      ],
      answerText: "Sujetar firmemente el volante, no frenar de golpe, soltar gradualmente el acelerador y dirigir el vehículo con suavidad hacia el acotamiento",
      explanation: "Frenar bruscamente durante un reventón puede provocar la pérdida inmediata de control; mantenga la combinación recta y deje que desacelere poco a poco."
    },
    146: {
      question: "¿Cuál es una pauta de seguridad importante respecto a los extintores de incendios en una casa rodante o remolque de viaje?",
      choices: [
        "Guardarlo en el compartimento más trasero debajo de equipo pesado",
        "Llevar un extintor de incendios clasificado ABC cargado y montado en un lugar de fácil acceso",
        "Los extintores de incendios no son necesarios en los remolques"
      ],
      answerText: "Llevar un extintor de incendios clasificado ABC cargado y montado en un lugar de fácil acceso",
      explanation: "Un extintor ABC sirve para combustibles ordinarios, líquidos/gases inflamables e incendios eléctricos; revise su manómetro de presión con regularidad."
    },
    147: {
      question: "Si se inicia un pequeño incendio en una rueda o freno del remolque que involucra grasa o líquido de frenos, ¿qué NO debe usar para apagarlo?",
      choices: [
        "Un extintor de polvo químico seco tipo ABC",
        "Agente extintor químico seco",
        "Agua, porque puede propagar la grasa o el aceite en llamas y agrietar los componentes calientes del freno"
      ],
      answerText: "Agua, porque puede propagar la grasa o el aceite en llamas y agrietar los componentes calientes del freno",
      explanation: "Los incendios de grasa y líquido de frenos deben apagarse con un extintor de polvo químico seco, nunca con agua."
    },
    148: {
      question: "Al detenerse en un área de descanso de carretera con un remolque, ¿qué tipo de espacio de estacionamiento es el más seguro y fácil para salir?",
      choices: [
        "Un espacio pasante (pull-through) que permita entrar de frente y salir de frente sin dar reversa",
        "Bloquear la entrada principal",
        "Un cajón estándar para automóvil compacto"
      ],
      answerText: "Un espacio pasante (pull-through) que permita entrar de frente y salir de frente sin dar reversa",
      explanation: "Los espacios pasantes para vehículos recreativos y remolques eliminan los riesgos asociados con dar reversa en zonas concurridas."
    },
    149: {
      question: "Si tiene que atender una llanta ponchada del remolque al lado de una carretera transitada, ¿cuál es la regla de seguridad más importante?",
      choices: [
        "Cambiar la llanta del lado del tráfico sin colocar triángulos de advertencia",
        "Apartarse lo más lejos posible de la calzada sobre terreno nivelado y firme, calzar las ruedas opuestas y llamar a asistencia vial si no es seguro trabajar cerca del tráfico",
        "Levantar el remolque con el gato sin usar cuñas en las ruedas"
      ],
      answerText: "Apartarse lo más lejos posible de la calzada sobre terreno nivelado y firme, calzar las ruedas opuestas y llamar a asistencia vial si no es seguro trabajar cerca del tráfico",
      explanation: "Su seguridad personal es lo primero; nunca trabaje en el costado del remolque que da hacia los carriles de tráfico rápido."
    },
    150: {
      question: "Después de desenganchar y antes de alejar el vehículo remolcador del remolque, ¿qué verificación final debe hacer?",
      choices: [
        "Levantar completamente el gato de la lanza del suelo",
        "Dejar encendidas las direccionales del remolque",
        "Confirmar que el enchufe eléctrico y el cable de freno de emergencia estén completamente desconectados y que las ruedas del remolque estén firmemente calzadas"
      ],
      answerText: "Confirmar que el enchufe eléctrico y el cable de freno de emergencia estén completamente desconectados y que las ruedas del remolque estén firmemente calzadas",
      explanation: "Arrancar con el cable eléctrico o el cable de desenganche aún conectados arrancará y dañará de inmediato el cableado."
    },
    151: {
      question: "¿Cuáles son los principales componentes de acoplamiento que conectan un remolque de viaje de quinta rueda a una camioneta pickup?",
      choices: [
        "Un perno rey (kingpin) y un enganche de quinta rueda",
        "Un acoplador de bola",
        "Un gancho de pivote (pintle hook)"
      ],
      answerText: "Un perno rey (kingpin) y un enganche de quinta rueda",
      explanation: "Un remolque de quinta rueda utiliza un perno rey orientado hacia abajo que se bloquea dentro de un enganche de quinta rueda montado en la caja de la camioneta."
    },
    152: {
      question: "Después de dar reversa con una camioneta pickup hacia el perno rey de un remolque de quinta rueda para acoplarlo, ¿cómo se realiza una \"prueba de tirón\" (tug test)?",
      choices: [
        "Sacudir la carrocería del remolque con la mano",
        "Con las ruedas del remolque calzadas, poner la camioneta en marcha adelante (Drive) y tirar suavemente sin pisar el acelerador para verificar que las mordazas estén bien bloqueadas",
        "Salir de inmediato a la carretera principal a 40 mph"
      ],
      answerText: "Con las ruedas del remolque calzadas, poner la camioneta en marcha adelante (Drive) y tirar suavemente sin pisar el acelerador para verificar que las mordazas estén bien bloqueadas",
      explanation: "Una prueba de tirón suave —combinada con una inspección visual de las mordazas de bloqueo y el pasador de seguridad— confirma que el enganche de quinta rueda esté completamente asegurado."
    },
    153: {
      question: "Además de realizar la prueba de tirón, ¿qué inspección visual debe hacer siempre después de acoplar un remolque de quinta rueda?",
      choices: [
        "Revisar el nivel de aceite del motor",
        "Revisar el color de la caja de la camioneta",
        "Confirmar visualmente que las mordazas de bloqueo estén completamente cerradas alrededor del perno rey y que no haya espacio entre la placa de la quinta rueda y la caja del perno rey"
      ],
      answerText: "Confirmar visualmente que las mordazas de bloqueo estén completamente cerradas alrededor del perno rey y que no haya espacio entre la placa de la quinta rueda y la caja del perno rey",
      explanation: "La inspección visual evita un \"enganche alto\" (high hitching), en el cual el perno rey queda apoyado sobre la placa del enganche en lugar de quedar bloqueado dentro de las mordazas."
    },
    154: {
      question: "Al remolcar un remolque de quinta rueda con una camioneta pickup de caja corta, ¿a qué peligro debe prestar atención durante giros cerrados o al dar reversa?",
      choices: [
        "La esquina delantera del remolque puede golpear la ventana trasera o la cabina de la camioneta (espacio libre de la cabina)",
        "Las ruedas delanteras se levantarán del pavimento",
        "La parte trasera del remolque se balanceará excesivamente"
      ],
      answerText: "La esquina delantera del remolque puede golpear la ventana trasera o la cabina de la camioneta (espacio libre de la cabina)",
      explanation: "Las camionetas de caja corta suelen requerir un enganche deslizable de quinta rueda para mover el punto de pivote hacia atrás y obtener suficiente espacio libre para la cabina en giros cerrados."
    },
    155: {
      question: "Después de acoplar un remolque de quinta rueda y antes de ponerse en marcha, ¿en qué posición deben estar las patas de apoyo delanteras (landing gear)?",
      choices: [
        "Tocando ligeramente el suelo para ayudar a soportar el peso",
        "Completamente retraídas y aseguradas con sus pasadores de bloqueo",
        "Desmontadas y colocadas en la caja de la camioneta"
      ],
      answerText: "Completamente retraídas y aseguradas con sus pasadores de bloqueo",
      explanation: "Las patas de apoyo deben elevarse por completo antes de moverse; de lo contrario, arrastrarán y sufrirán graves daños en topes o desniveles."
    },
    156: {
      question: "¿Por qué los remolques de quinta rueda suelen resistir mejor el balanceo que los remolques de viaje de enganche trasero?",
      choices: [
        "Porque no necesitan frenos",
        "Porque siempre son más ligeros que los remolques de viaje",
        "Porque el peso del perno rey descansa directamente sobre el eje trasero de la camioneta o ligeramente adelante de este, en lugar de detrás de la defensa trasera"
      ],
      answerText: "Porque el peso del perno rey descansa directamente sobre el eje trasero de la camioneta o ligeramente adelante de este, en lugar de detrás de la defensa trasera",
      explanation: "Ubicar el punto de pivote en la caja de la camioneta sobre el eje trasero mejora el equilibrio del peso y reduce en gran medida la palanca de balanceo lateral."
    },
    157: {
      question: "Si un remolque de viaje de quinta rueda tiene un GVWR de 14,500 libras, ¿puede un conductor remolcarlo para uso personal con una licencia Clase C?",
      choices: [
        "Sí, porque un remolque de quinta rueda con un GVWR de 15,000 libras o menos puede remolcarse con una licencia Clase C",
        "No, siempre se requiere una licencia Clase A no comercial",
        "No, se requiere una licencia Clase M1"
      ],
      answerText: "Sí, porque un remolque de quinta rueda con un GVWR de 15,000 libras o menos puede remolcarse con una licencia Clase C",
      explanation: "Se requiere una licencia Clase A no comercial para remolques de viaje de quinta rueda con un GVWR superior a 15,000 libras; los de 15,000 libras o menos están cubiertos por la Clase C."
    },
    158: {
      question: "¿Qué debe hacer antes de dar reversa con su camioneta pickup debajo de un remolque de quinta rueda para acoplarlo?",
      choices: [
        "Mantener siempre la compuerta trasera cerrada y con seguro",
        "Bajar o retirar la compuerta trasera para que libre el perno rey y no resulte dañada",
        "Desinflar las llantas traseras a la mitad"
      ],
      answerText: "Bajar o retirar la compuerta trasera para que libre el perno rey y no resulte dañada",
      explanation: "Baje siempre la compuerta trasera antes de dar reversa debajo de un remolque de quinta rueda, y recuerde cerrarla y asegurarla una vez acoplado."
    },
    159: {
      question: "Después de acoplar un remolque de quinta rueda, ¿sigue siendo obligatorio conectar el enchufe eléctrico de 7 pines y el cable del freno de emergencia por desenganche?",
      choices: [
        "No, porque los remolques de quinta rueda no tienen frenos",
        "Conectar solo el enchufe eléctrico; el cable de freno de emergencia no es necesario",
        "Sí, tanto el conector eléctrico de 7 pines como el cable de freno de emergencia deben conectarse correctamente a la camioneta"
      ],
      answerText: "Sí, tanto el conector eléctrico de 7 pines como el cable de freno de emergencia deben conectarse correctamente a la camioneta",
      explanation: "Los remolques de quinta rueda requieren una conexión eléctrica de 7 pines y un sistema de freno de emergencia por desenganche en funcionamiento, al igual que los remolques de viaje convencionales."
    },
    160: {
      question: "¿Qué espacio libre debe vigilar cuidadosamente al remolcar un remolque de quinta rueda por depresiones pronunciadas, entradas vehiculares o terreno irregular?",
      choices: [
        "El espacio libre entre la parte superior de los costados de la caja de la camioneta y la parte inferior del voladizo delantero del remolque",
        "Acelerar lo más rápido posible al cruzar el desnivel",
        "Abrir las puertas de la camioneta al cruzar"
      ],
      answerText: "El espacio libre entre la parte superior de los costados de la caja de la camioneta y la parte inferior del voladizo delantero del remolque",
      explanation: "Los cambios bruscos de pendiente alteran el ángulo entre la camioneta y el remolque; un espacio libre insuficiente sobre los costados de la caja puede aplastar las paredes de la caja."
    },
    161: {
      question: "Cuando ve una señal de \"Low Clearance 12 FT 6 IN\" (Altura libre baja 12 pies 6 pulgadas) adelante y su remolque mide 13 pies 2 pulgadas de altura, ¿qué debe hacer?",
      choices: [
        "Intentar pasar despacio por debajo por si la señal tiene margen adicional",
        "No intentar pasar por debajo; detenerse con seguridad y buscar una ruta alterna",
        "Desinflar por completo todas las llantas y pasar"
      ],
      answerText: "No intentar pasar por debajo; detenerse con seguridad y buscar una ruta alterna",
      explanation: "Nunca intente pasar debajo de un paso elevado o estructura con una altura libre menor que la altura de su vehículo, ya que causará daños graves por impacto."
    },
    162: {
      question: "¿Una señal de estación de pesaje que dice \"ALL TRUCKS STOP AT SCALES\" (Todos los camiones deténganse en la báscula) aplica a un conductor con licencia Clase A no comercial que remolca un RV o remolque de viaje personal?",
      choices: [
        "Sí, todos los vehículos recreativos personales deben detenerse siempre en las estaciones de pesaje comerciales",
        "Únicamente los domingos",
        "Por lo general, los vehículos recreativos no comerciales y los remolques personales están exentos, a menos que las señales indiquen específicamente que entren todos los remolques o que un oficial se lo ordene"
      ],
      answerText: "Por lo general, los vehículos recreativos no comerciales y los remolques personales están exentos, a menos que las señales indiquen específicamente que entren todos los remolques o que un oficial se lo ordene",
      explanation: "Las estaciones de pesaje de la CHP son para vehículos comerciales; sin embargo, todos los vehículos, incluidos los RV, deben detenerse en las Estaciones de Inspección Agrícola de California."
    },
    163: {
      question: "Al aproximarse a una Estación de Inspección Agrícola de California mientras remolca un remolque, ¿qué debe hacer?",
      choices: [
        "Reducir la velocidad y detenerse según se indique para la inspección de productos agrícolas, plantas o artículos restringidos",
        "Pasar de largo por el carril rápido sin detenerse",
        "Desenganchar su remolque afuera de la estación"
      ],
      answerText: "Reducir la velocidad y detenerse según se indique para la inspección de productos agrícolas, plantas o artículos restringidos",
      explanation: "Todos los vehículos, incluidos los vehículos recreativos y remolques personales, están obligados a detenerse según las indicaciones en las Estaciones de Inspección Agrícola de California."
    },
    164: {
      question: "¿Qué significa una señal amarilla en forma de rombo que muestra un camión inclinándose en una curva con una placa de \"35 MPH\"?",
      choices: [
        "La velocidad mínima es de 35 mph",
        "La velocidad máxima segura recomendada para la curva adelante es de 35 mph",
        "La calzada adelante tiene 35 pies de ancho"
      ],
      answerText: "La velocidad máxima segura recomendada para la curva adelante es de 35 mph",
      explanation: "Las señales amarillas de velocidad recomendada advierten sobre curvas cerradas; las combinaciones con remolque de centro de gravedad alto deben entrar a esa velocidad o por debajo de ella."
    },
    165: {
      question: "Ve una señal de \"NO VEHICLES OVER 10,000 LBS\" (Prohibidos vehículos de más de 10,000 lb) en una carretera secundaria mientras conduce una combinación de camioneta y remolque que pesa 18,000 libras. ¿Qué debe hacer?",
      choices: [
        "Circular por ella de todos modos porque es un vehículo personal",
        "Usar la carretera únicamente de noche",
        "No entrar en esa carretera; elegir una ruta alterna que admita su peso"
      ],
      answerText: "No entrar en esa carretera; elegir una ruta alterna que admita su peso",
      explanation: "Las señales de límite de peso protegen carreteras y puentes contra daños estructurales y se aplican al peso real de su vehículo o combinación."
    },
    166: {
      question: "¿Qué significa una señal reglamentaria blanca que dice \"SLOWER TRAFFIC KEEP RIGHT\" (Tránsito lento manténgase a la derecha)?",
      choices: [
        "Los vehículos que circulen más despacio que el flujo del tráfico deben conducir por el carril de la extrema derecha para que el tráfico más rápido pueda rebasar por la izquierda",
        "Todos los vehículos deben estacionarse en el acotamiento derecho",
        "Está prohibido rebasar por la izquierda"
      ],
      answerText: "Los vehículos que circulen más despacio que el flujo del tráfico deben conducir por el carril de la extrema derecha para que el tráfico más rápido pueda rebasar por la izquierda",
      explanation: "Los vehículos que remolcan remolques (limitados a 55 mph) deben mantenerse en el carril derecho en cumplimiento de esta norma."
    },
    167: {
      question: "Cuando ve señales anaranjadas de advertencia en una zona de obras en la carretera, ¿a qué condiciones especiales debe prestar atención?",
      choices: [
        "Puede acelerar para salir más rápido de la zona",
        "Carriles más estrechos, desvíos de carril y multas de tránsito duplicadas por exceso de velocidad",
        "Todos los semáforos están apagados"
      ],
      answerText: "Carriles más estrechos, desvíos de carril y multas de tránsito duplicadas por exceso de velocidad",
      explanation: "Los remolques anchos tienen muy poco margen de error junto a las barreras de concreto (K-rails) en zonas de obras, y además las multas se duplican."
    },
    168: {
      question: "¿Puede un vehículo que remolca un remolque usar un carril HOV (para vehículos compartidos / carpool) señalizado como \"2+ Persons Only\"?",
      choices: [
        "Sí, únicamente los fines de semana",
        "Sí, siempre que haya 2 o más personas en el vehículo",
        "No, los vehículos que remolcan remolques tienen prohibido circular por el carril de la extrema izquierda/HOV según las restricciones de carriles de California (salvo que una señal indique específicamente lo contrario)"
      ],
      answerText: "No, los vehículos que remolcan remolques tienen prohibido circular por el carril de la extrema izquierda/HOV según las restricciones de carriles de California (salvo que una señal indique específicamente lo contrario)",
      explanation: "El Código de Vehículos de California (CVC 22348/21655) restringe a los vehículos con remolque al carril o carriles de la derecha y les prohíbe usar el carril HOV de la extrema izquierda."
    },
    169: {
      question: "Al entrar a una rampa de acceso a la autopista equipada con semáforos de control de acceso (metering lights) mientras remolca un remolque, ¿qué debe hacer cuando la luz cambie a verde?",
      choices: [
        "Avanzar con la luz verde (normalmente un vehículo por luz verde, o según lo señalizado) y acelerar suavemente en el carril de incorporación",
        "Acelerar de inmediato sin importar el vehículo de adelante",
        "Pasarse la luz roja porque su vehículo es largo"
      ],
      answerText: "Avanzar con la luz verde (normalmente un vehículo por luz verde, o según lo señalizado) y acelerar suavemente en el carril de incorporación",
      explanation: "Un vehículo remolcador y su remolque acoplado cuentan como una sola combinación vehicular y avanzan juntos con la luz verde."
    },
    170: {
      question: "¿Qué indica una señal en forma de X blanca y negra (cruz de San Andrés / Crossbuck) en un cruce ferroviario?",
      choices: [
        "Una intersección de cuatro calles adelante",
        "Un cruce de ferrocarril; debe reducir la velocidad, mirar y escuchar si se aproxima un tren antes de cruzar",
        "Un área de descanso de carretera"
      ],
      answerText: "Un cruce de ferrocarril; debe reducir la velocidad, mirar y escuchar si se aproxima un tren antes de cruzar",
      explanation: "Una señal Crossbuck de ferrocarril debe tratarse igual que una señal de CEDA EL PASO (YIELD): ceda siempre el paso a los trenes que se aproximan."
    },
    171: {
      question: "¿Por qué es tan importante la batería del sistema de freno de emergencia (breakaway) en un remolque?",
      choices: [
        "Alimenta los faros delanteros del vehículo remolcador",
        "Enciende el motor del vehículo remolcador",
        "Es la única fuente de energía que activa los frenos eléctricos del remolque si este se separa del vehículo remolcador"
      ],
      answerText: "Es la única fuente de energía que activa los frenos eléctricos del remolque si este se separa del vehículo remolcador",
      explanation: "Si la batería de emergencia está descargada o desconectada, el interruptor breakaway no podrá activar los frenos del remolque en caso de una separación."
    },
    172: {
      question: "Antes de entrar con un remolque a una gasolinera para cargar combustible, o antes de entrar a un túnel donde se prohíbe el gas propano, ¿qué debe hacer con los tanques de propano (LPG)?",
      choices: [
        "Cerrar la válvula principal del tanque de propano y apagar todas las llamas piloto y aparatos de llama abierta",
        "Dejar abierta la válvula de propano para que el refrigerador se mantenga frío",
        "Retirar los tanques de propano y dejarlos a un costado del camino"
      ],
      answerText: "Cerrar la válvula principal del tanque de propano y apagar todas las llamas piloto y aparatos de llama abierta",
      explanation: "Las llamas piloto de los refrigeradores o calentadores de agua de un RV pueden encender los vapores de gasolina en las estaciones de servicio y provocar un incendio o explosión."
    },
    173: {
      question: "¿Con qué frecuencia deben inspeccionarse y volver a engrasarse los baleros (rodamientos) de las ruedas del remolque?",
      choices: [
        "Nunca, duran toda la vida útil del remolque",
        "En los intervalos recomendados por el fabricante (normalmente cada 12,000 millas o una vez al año)",
        "Únicamente después de que se salga una rueda"
      ],
      answerText: "En los intervalos recomendados por el fabricante (normalmente cada 12,000 millas o una vez al año)",
      explanation: "Los baleros secos o desgastados se sobrecalientan rápidamente y pueden provocar el bloqueo de la rueda, una falla del eje o un incendio."
    },
    174: {
      question: "Antes de ponerse en marcha, ¿qué debe verificar en el toldo lateral de su RV o remolque de viaje?",
      choices: [
        "Extenderlo un poco para dar sombra a las llantas",
        "Quitar la tela del toldo antes de cada viaje",
        "Asegurarse de que esté completamente enrollado y de que todos los seguros o correas de viaje estén firmemente sujetos en ambos extremos"
      ],
      answerText: "Asegurarse de que esté completamente enrollado y de que todos los seguros o correas de viaje estén firmemente sujetos en ambos extremos",
      explanation: "Un toldo sin asegurar puede desplegarse por la fuerza del viento a velocidades de carretera, causando daños graves o un choque."
    },
    175: {
      question: "¿Qué puede ocurrir si deja abiertas las ventilas del techo mientras remolca un remolque?",
      choices: [
        "El viento puede arrancar las tapas de las ventilas, aumentar la resistencia aerodinámica o engancharse con ramas bajas de árboles",
        "El remolque avanzará más rápido",
        "Los frenos funcionarán mejor"
      ],
      answerText: "El viento puede arrancar las tapas de las ventilas, aumentar la resistencia aerodinámica o engancharse con ramas bajas de árboles",
      explanation: "Cierre siempre las ventilas del techo y baje las antenas de TV/radio antes de conducir para evitar daños por el viento o enganches con objetos elevados."
    },
    176: {
      question: "¿Cómo debe cuidar las llantas del remolque cuando este permanece guardado durante un periodo prolongado?",
      choices: [
        "Estacionarlo bajo el sol directo con las llantas desinfladas",
        "Usar cubiertas con protección UV, mantener las llantas infladas a la presión recomendada y mover el remolque ocasionalmente para evitar deformaciones planas",
        "Cubrir las paredes laterales con pintura a base de aceite"
      ],
      answerText: "Usar cubiertas con protección UV, mantener las llantas infladas a la presión recomendada y mover el remolque ocasionalmente para evitar deformaciones planas",
      explanation: "Los rayos UV del sol y el ozono provocan resequedad y grietas en las paredes laterales incluso cuando el dibujo de la llanta aún es profundo."
    },
    177: {
      question: "¿Cuándo debe revisar el detector de monóxido de carbono (CO) y la alarma de humo dentro de un remolque de viaje?",
      choices: [
        "Quitarles las baterías para ahorrar energía",
        "Nunca, porque no pueden fallar",
        "Presionar el botón de prueba antes de cada viaje y reemplazar las baterías puntualmente"
      ],
      answerText: "Presionar el botón de prueba antes de cada viaje y reemplazar las baterías puntualmente",
      explanation: "Los generadores y los aparatos de propano pueden emitir monóxido de carbono, un gas incoloro, inodoro y mortal, por lo que es esencial que los detectores funcionen bien."
    },
    178: {
      question: "Si encuentra corrosión verde u oxidación en los contactos de su enchufe de 7 pines del remolque, ¿qué debe hacer?",
      choices: [
        "Limpiar los contactos y rociarlos con limpiador para contactos eléctricos",
        "Dejarlo así y mover el cable con fuerza",
        "Untar grasa espesa para baleros por todo el enchufe"
      ],
      answerText: "Limpiar los contactos y rociarlos con limpiador para contactos eléctricos",
      explanation: "Las clavijas corroídas provocan fallas intermitentes en las luces y debilitan o desactivan los frenos eléctricos del remolque."
    },
    179: {
      question: "Cuando viaja por zonas con temperaturas bajo cero, ¿cómo debe proteger el sistema de agua de su remolque?",
      choices: [
        "Llenar el tanque de agua potable con agua caliente",
        "Drenar por completo el sistema de agua o prepararlo para el invierno con anticongelante para RV para evitar que revienten tuberías y bombas",
        "Dejar abiertos todos los grifos durante el viaje"
      ],
      answerText: "Drenar por completo el sistema de agua o prepararlo para el invierno con anticongelante para RV para evitar que revienten tuberías y bombas",
      explanation: "El agua se expande al congelarse, lo que puede agrietar las tuberías, las válvulas y el calentador de agua."
    },
    180: {
      question: "¿Cuál es la manera adecuada de probar el interruptor del freno de emergencia por desenganche (breakaway) de un remolque antes de un viaje?",
      choices: [
        "Golpear la carcasa del interruptor con un martillo",
        "Cortar el cable y volverlo a empalmar",
        "Jalar brevemente el pasador breakaway, tirar suavemente hacia adelante para confirmar que los frenos del remolque se bloquean y luego volver a insertar firmemente el pasador"
      ],
      answerText: "Jalar brevemente el pasador breakaway, tirar suavemente hacia adelante para confirmar que los frenos del remolque se bloquean y luego volver a insertar firmemente el pasador",
      explanation: "Probar el pasador breakaway verifica que el interruptor, la batería de emergencia y el cableado de los frenos del remolque funcionen correctamente."
    },
    181: {
      question: "Al practicar el manejo defensivo en una carretera mientras remolca un remolque, ¿con cuánta anticipación mínima debe observar el camino adelante?",
      choices: [
        "12 – 15 segundos adelante",
        "2 – 3 segundos adelante",
        "1 – 2 metros adelante de la defensa"
      ],
      answerText: "12 – 15 segundos adelante",
      explanation: "Observar con 12 a 15 segundos de anticipación le brinda suficiente aviso sobre semáforos, intersecciones o congestionamientos para adaptarse a su mayor distancia de frenado."
    },
    182: {
      question: "¿Cuál es el beneficio de revisar los espejos laterales con regularidad cada 5 a 8 segundos mientras remolca un remolque?",
      choices: [
        "Evita que se le cierren los ojos",
        "Le ayuda a vigilar el tráfico circundante, detectar a tiempo un inicio de balanceo del remolque y notar de inmediato humo o una llanta ponchada",
        "Reduce el consumo de combustible"
      ],
      answerText: "Le ayuda a vigilar el tráfico circundante, detectar a tiempo un inicio de balanceo del remolque y notar de inmediato humo o una llanta ponchada",
      explanation: "Revisar los espejos con frecuencia mantiene una conciencia situacional constante alrededor de su remolque para detectar problemas desde el inicio."
    },
    183: {
      question: "Al acercarse a una intersección con una \"luz verde antigua\" (un semáforo que lleva mucho tiempo en verde), ¿cómo debe prepararse mientras remolca un remolque?",
      choices: [
        "Acelerar para alcanzar a pasar",
        "Cerrar los ojos y seguir de frente",
        "Estar listo para desacelerar y detenerse (cubrir el pedal del freno), porque una combinación con remolque necesita más distancia para detenerse si la luz cambia a amarilla"
      ],
      answerText: "Estar listo para desacelerar y detenerse (cubrir el pedal del freno), porque una combinación con remolque necesita más distancia para detenerse si la luz cambia a amarilla",
      explanation: "Una luz verde antigua puede cambiar a amarilla en cualquier momento; prepararse para detenerse evita tener que frenar bruscamente o pasarse una luz roja."
    },
    184: {
      question: "¿Cómo afecta la fatiga del conductor al remolcar un remolque en un viaje largo?",
      choices: [
        "Retrasa los tiempos de reacción, perjudica el juicio y aumenta el riesgo de quedarse dormido al volante",
        "Hace que el manejo del volante sea más suave",
        "No tiene ningún efecto si escucha música a alto volumen"
      ],
      answerText: "Retrasa los tiempos de reacción, perjudica el juicio y aumenta el riesgo de quedarse dormido al volante",
      explanation: "Remolcar exige una mayor concentración; tome un descanso cada 2 horas o cada 100 millas y nunca conduzca con sueño."
    },
    185: {
      question: "Cuando remolca de noche y un vehículo que viene en sentido contrario se aproxima con las luces altas encendidas, ¿hacia dónde debe mirar?",
      choices: [
        "Mirar fijamente a los faros del vehículo que se aproxima como advertencia",
        "Mirar ligeramente hacia abajo y hacia el borde derecho de la carretera (la línea blanca continua del borde) hasta que pase el vehículo",
        "Apagar temporalmente sus propios faros delanteros"
      ],
      answerText: "Mirar ligeramente hacia abajo y hacia el borde derecho de la carretera (la línea blanca continua del borde) hasta que pase el vehículo",
      explanation: "Guiarse por la línea del borde derecho lo mantiene centrado en su carril mientras protege su visión nocturna del deslumbramiento."
    },
    186: {
      question: "¿Por qué NO se recomienda usar el control de velocidad crucero (cruise control) al remolcar un remolque en caminos mojados o pendientes de montaña pronunciadas?",
      choices: [
        "Hace que las luces de freno permanezcan encendidas",
        "El control de velocidad crucero solo funciona en sedanes",
        "Puede provocar aceleraciones bruscas o que las ruedas patinen en pavimento resbaloso y reduce el control directo del conductor sobre el acelerador"
      ],
      answerText: "Puede provocar aceleraciones bruscas o que las ruedas patinen en pavimento resbaloso y reduce el control directo del conductor sobre el acelerador",
      explanation: "En superficies resbalosas o terrenos montañosos necesita control manual directo sobre el acelerador y las marchas en todo momento."
    },
    187: {
      question: "Si un obstáculo o un animal se cruza repentinamente a corta distancia frente a su combinación pesada con remolque, ¿qué acción es la más peligrosa?",
      choices: [
        "Dar un volantazo violento, lo cual puede provocar que el remolque se vuelque o haga efecto tijera",
        "Encender las luces intermitentes de emergencia",
        "Tocar el claxon"
      ],
      answerText: "Dar un volantazo violento, lo cual puede provocar que el remolque se vuelque o haga efecto tijera",
      explanation: "Un desvío brusco con un remolque de centro de gravedad alto suele causar volcaduras o choques con el tráfico adyacente; frene de forma controlada dentro de su carril."
    },
    188: {
      question: "¿Qué establece la ley de California sobre usar un teléfono celular en la mano mientras conduce un vehículo que remolca un remolque?",
      choices: [
        "Está permitido cuando hay mucho tráfico",
        "Es ilegal según la Ley de Manos Libres de California sostener un teléfono para hablar o enviar mensajes de texto mientras conduce",
        "Está permitido únicamente en autopistas"
      ],
      answerText: "Es ilegal según la Ley de Manos Libres de California sostener un teléfono para hablar o enviar mensajes de texto mientras conduce",
      explanation: "La ley de California prohíbe sostener u operar un teléfono con la mano mientras conduce —incluso detenido en un semáforo en rojo—; solo se permite el uso de manos libres para adultos."
    },
    189: {
      question: "Al conducir por una calle estrecha de la ciudad o una intersección donde los autos estacionados bloquean su vista, ¿dónde debe colocar el pie derecho?",
      choices: [
        "Apoyado sobre el acelerador",
        "Completamente levantado del piso",
        "Suspendido sobre el pedal del freno (cubriendo el freno) para estar listo para detenerse de inmediato"
      ],
      answerText: "Suspendido sobre el pedal del freno (cubriendo el freno) para estar listo para detenerse de inmediato",
      explanation: "Cubrir el pedal del freno reduce considerablemente su tiempo de reacción si un peatón o un vehículo entra inesperadamente en su trayectoria."
    },
    190: {
      question: "¿Cómo debe prepararse antes de remolcar un remolque por una ruta desconocida?",
      choices: [
        "Consultar con anticipación un planificador de rutas para RV o vehículos grandes para verificar alturas libres de puentes, pendientes pronunciadas y restricciones de peso o longitud",
        "Confiar únicamente en un GPS estándar para automóviles de pasajeros",
        "Simplemente seguir a cualquier camión de carga que vea"
      ],
      answerText: "Consultar con anticipación un planificador de rutas para RV o vehículos grandes para verificar alturas libres de puentes, pendientes pronunciadas y restricciones de peso o longitud",
      explanation: "Los GPS estándar para automóviles pueden dirigirlo hacia calles sin salida, pasos inferiores bajos o vías restringidas para remolques; planifique siempre una ruta apta para RV."
    },
    191: {
      question: "Usted remolca un remolque de viaje con un GVWR de 11,500 libras detrás de una camioneta pickup en una carretera de California con límite señalizado de 65 mph. ¿Qué afirmación es completamente correcta?",
      choices: [
        "Puede usar una licencia Clase C y conducir a 65 mph en el carril izquierdo",
        "Debe tener una licencia Clase A no comercial, conducir a no más de 55 mph y permanecer en el carril derecho",
        "Debe tener una licencia Clase B no comercial y conducir a no más de 60 mph"
      ],
      answerText: "Debe tener una licencia Clase A no comercial, conducir a no más de 55 mph y permanecer en el carril derecho",
      explanation: "Un remolque de viaje de más de 10,000 libras de GVWR requiere una licencia Clase A no comercial, una velocidad máxima de 55 mph y circular por el carril derecho."
    },
    192: {
      question: "Su remolque de viaje convencional cargado pesa 10,000 libras. ¿Cuál es el rango ideal de peso en la lanza (tongue weight)?",
      choices: [
        "300 – 500 libras",
        "3,000 – 4,000 libras",
        "1,000 – 1,500 libras"
      ],
      answerText: "1,000 – 1,500 libras",
      explanation: "El peso recomendado en la lanza es del 10% al 15% del peso total cargado del remolque, lo que equivale a entre 1,000 y 1,500 libras para un remolque de 10,000 libras."
    },
    193: {
      question: "Mientras desciende una pendiente pronunciada de carretera, su remolque comienza a balancearse ligeramente y su velocidad supera las 55 mph. ¿Cuál es la secuencia correcta de acciones?",
      choices: [
        "Soltar el acelerador, aplicar suavemente el freno manual del remolque para enderezarlo, luego cambiar a una marcha más baja y usar el frenado intermitente (snub braking)",
        "Pisar a fondo los frenos del vehículo remolcador y girar bruscamente el volante a izquierda y derecha",
        "Acelerar para rebasar al vehículo de adelante y así enderezar el remolque"
      ],
      answerText: "Soltar el acelerador, aplicar suavemente el freno manual del remolque para enderezarlo, luego cambiar a una marcha más baja y usar el frenado intermitente (snub braking)",
      explanation: "Aplicar suavemente el freno manual del remolque detiene el balanceo, y cambiar a una marcha más baja con frenado intermitente controla con seguridad su velocidad en descenso."
    },
    194: {
      question: "¿Cuál de las siguientes constituye una infracción grave de seguridad al enganchar un remolque de viaje?",
      choices: [
        "Cruzar las cadenas de seguridad en forma de X debajo de la lanza",
        "Sujetar el cable del freno de emergencia por desenganche a las cadenas de seguridad en lugar de directamente al chasis del vehículo remolcador",
        "Probar las luces de freno y las direccionales antes de conducir"
      ],
      answerText: "Sujetar el cable del freno de emergencia por desenganche a las cadenas de seguridad en lugar de directamente al chasis del vehículo remolcador",
      explanation: "Si las cadenas de seguridad se sueltan o se rompen, un cable breakaway enganchado a ellas no jalará el pasador y los frenos de emergencia del remolque no se activarán."
    },
    195: {
      question: "Su combinación de vehículo remolcador y remolque mide 62 pies de longitud total, 100 pulgadas de ancho y 13 pies 6 pulgadas de altura. ¿Cumple con los límites máximos de tamaño de California?",
      choices: [
        "No, porque excede los 60 pies de longitud",
        "No, porque excede los 13 pies de altura",
        "Sí, cumple con todos los límites legales (no excede 65 pies de longitud, 102 pulgadas de ancho ni 14 pies de altura)"
      ],
      answerText: "Sí, cumple con todos los límites legales (no excede 65 pies de longitud, 102 pulgadas de ancho ni 14 pies de altura)",
      explanation: "Los límites legales máximos en California son 65 pies de longitud total combinada, 102 pulgadas de ancho y 14 pies de altura."
    },
    196: {
      question: "Su familia quiere viajar dentro de su remolque de viaje convencional en un viaje de campamento, alegando que el sofá tiene cinturones de seguridad. ¿Cuál es la respuesta correcta según la ley de California?",
      choices: [
        "Estrictamente ilegal; la ley de California prohíbe que cualquier pasajero viaje dentro de un remolque de viaje mientras es remolcado",
        "Permitido siempre que todos usen cinturón de seguridad",
        "Permitido únicamente para adultos"
      ],
      answerText: "Estrictamente ilegal; la ley de California prohíbe que cualquier pasajero viaje dentro de un remolque de viaje mientras es remolcado",
      explanation: "Nadie puede viajar dentro de un remolque de viaje convencional mientras es remolcado en una carretera (solo los remolques de quinta rueda debidamente equipados tienen una excepción)."
    },
    197: {
      question: "Mientras da reversa hacia un espacio estrecho de campamento con un amigo actuando como su guía (spotter), de repente pierde de vista a su amigo en el espejo lateral. ¿Qué debe hacer?",
      choices: [
        "Bajar la ventanilla, gritar y seguir retrocediendo despacio",
        "Detenerse de inmediato hasta volver a ver a su guía en el espejo o bajarse y mirar usted mismo",
        "Tocar el claxon y retroceder más rápido"
      ],
      answerText: "Detenerse de inmediato hasta volver a ver a su guía en el espejo o bajarse y mirar usted mismo",
      explanation: "La regla de oro al dar reversa con un guía es: si no puede ver a su guía, deténgase de inmediato."
    },
    198: {
      question: "Usted remolca un remolque a 40 mph en una carretera de montaña de dos carriles con 6 vehículos en fila detrás de usted y ve una señal de área de desvío (turnout) adelante. ¿Qué debe hacer?",
      choices: [
        "Continuar a 40 mph hasta llegar a una autopista",
        "Detenerse en medio del carril derecho",
        "Señalizar a la derecha y entrar al área de desvío cuando sea seguro para permitir que pasen los 6 vehículos"
      ],
      answerText: "Señalizar a la derecha y entrar al área de desvío cuando sea seguro para permitir que pasen los 6 vehículos",
      explanation: "La ley de California exige que los vehículos lentos en una carretera de dos carriles con 5 o más vehículos detrás se aparten en un área de desvío para dejar pasar el tráfico."
    },
    199: {
      question: "Al girar a la derecha hacia una calle lateral mientras remolca un remolque, ¿cómo siguen la trayectoria las ruedas traseras del remolque en comparación con las ruedas delanteras del vehículo remolcador?",
      choices: [
        "Cortan por el interior de la trayectoria de las ruedas delanteras del vehículo remolcador (desvío de trayectoria / off-tracking), lo que exige un giro más amplio",
        "Se abren más hacia el exterior que las ruedas delanteras del vehículo remolcador",
        "Siguen siempre exactamente las mismas huellas que las ruedas delanteras"
      ],
      answerText: "Cortan por el interior de la trayectoria de las ruedas delanteras del vehículo remolcador (desvío de trayectoria / off-tracking), lo que exige un giro más amplio",
      explanation: "El desvío de trayectoria (off-tracking) hace que las ruedas del remolque describan un arco interior más cerrado, por lo que debe avanzar ligeramente más allá de la esquina y abrir el giro para librar la acera."
    },
    200: {
      question: "¿Cuál de las siguientes opciones es el resumen más completo y preciso de una inspección de seguridad previa al viaje con remolque?",
      choices: [
        "Llenar el tanque de combustible y arrancar de inmediato",
        "Inspeccionar el enganche, el seguro del acoplador, las cadenas de seguridad cruzadas, el cable de freno de emergencia, el enchufe de luces, la presión de llantas en frío, los espejos, los gatos guardados y probar los frenos del remolque",
        "Revisar únicamente el aire acondicionado y el sistema de sonido"
      ],
      answerText: "Inspeccionar el enganche, el seguro del acoplador, las cadenas de seguridad cruzadas, el cable de freno de emergencia, el enchufe de luces, la presión de llantas en frío, los espejos, los gatos guardados y probar los frenos del remolque",
      explanation: "Una inspección minuciosa previa al viaje de cada componente del enganche, sistema eléctrico, llantas, espejos y frenos es esencial para remolcar con seguridad conforme al manual DL 648 de California."
    }
  };

  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('nc-a', 'es', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['nc-a'] = window.QUESTION_I18N['nc-a'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['nc-a'][id] = window.QUESTION_I18N['nc-a'][id] || {};
      window.QUESTION_I18N['nc-a'][id].es = data[id];
    });
  }
})();
