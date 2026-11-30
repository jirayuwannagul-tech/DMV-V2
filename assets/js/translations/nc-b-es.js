(function () {
  var data = {
    1: {
      question: "¿Qué tipo de vehículo se puede operar con una licencia de manejar Clase B no comercial de California?",
      choices: [
        "Una casa rodante motorizada (housecar) de más de 40 pies y hasta 45 pies de longitud",
        "Un camión comercial grande de carga que transporta mercancía interestatal por alquiler",
        "Una motocicleta grande con un motor de más de 500 cc"
      ],
      answerText: "Una casa rodante motorizada (housecar) de más de 40 pies y hasta 45 pies de longitud",
      explanation: "La licencia Clase B no comercial está diseñada para conductores que operan una casa rodante motorizada (housecar) privada de más de 40 pies de longitud, hasta un máximo de 45 pies."
    },
    2: {
      question: "¿Cuál es el peso máximo de un remolque u otro vehículo que puede remolcar el titular de una licencia Clase B no comercial?",
      choices: [
        "Hasta 5,000 libras de GVWR",
        "Hasta 10,000 libras de GVWR",
        "Hasta 26,000 libras de GVWR"
      ],
      answerText: "Hasta 10,000 libras de GVWR",
      explanation: "Una licencia Clase B no comercial le permite remolcar un solo vehículo o remolque con una Clasificación de Peso Bruto Vehicular (GVWR) de 10,000 libras o menos."
    },
    3: {
      question: "¿Cuál es la edad mínima para solicitar una licencia de manejar Clase B no comercial en California?",
      choices: [
        "16 años",
        "21 años",
        "18 años"
      ],
      answerText: "18 años",
      explanation: "Los solicitantes de una licencia de manejar Clase B no comercial de California deben tener al menos 18 años de edad."
    },
    4: {
      question: "¿Qué formulario debe presentar al DMV un solicitante de licencia Clase B no comercial para la evaluación de salud?",
      choices: [
        "Informe de Salud del Médico (DL 546A)",
        "Aviso de Cambio de Dirección (DMV 14)",
        "Solicitud de Título o Registro (REG 343)"
      ],
      answerText: "Informe de Salud del Médico (DL 546A)",
      explanation: "Los solicitantes de una licencia Clase B no comercial deben presentar un Informe de Salud del Médico (DL 546A) para confirmar su aptitud física para operar con seguridad una casa rodante motorizada grande."
    },
    5: {
      question: "Si desea manejar una casa rodante motorizada de 42 pies para unas vacaciones familiares, ¿cuál es la clase mínima de licencia requerida?",
      choices: [
        "Una licencia Clase C estándar",
        "Una licencia Clase B no comercial",
        "Una licencia Clase M1"
      ],
      answerText: "Una licencia Clase B no comercial",
      explanation: "Una casa rodante motorizada de más de 40 pies de longitud (como una de 42 pies) excede el límite de la Clase C y requiere al menos una licencia Clase B no comercial."
    },
    6: {
      question: "¿Qué afirmación es verdadera respecto al uso de una licencia Clase B no comercial?",
      choices: [
        "Puede utilizarse para manejar un autobús de transporte público por alquiler",
        "Puede utilizarse para operar un tractocamión comercial que transporta carga",
        "Es solo para uso personal y recreativo, y no puede utilizarse con fines comerciales"
      ],
      answerText: "Es solo para uso personal y recreativo, y no puede utilizarse con fines comerciales",
      explanation: "El término «no comercial» significa que el vehículo se opera estrictamente para uso personal o recreativo, no por alquiler ni para transporte comercial."
    },
    7: {
      question: "Si el titular de una licencia Clase B no comercial desea remolcar un remolque con un peso de 12,000 libras de GVWR, ¿qué debe hacer?",
      choices: [
        "Actualizar a una licencia Clase A no comercial o Clase A comercial",
        "Remolcarlo de inmediato usando la licencia Clase B no comercial",
        "Simplemente colocar una calcomanía de advertencia en la parte trasera del remolque"
      ],
      answerText: "Actualizar a una licencia Clase A no comercial o Clase A comercial",
      explanation: "La licencia Clase B no comercial se limita a remolcar vehículos o remolques de 10,000 libras de GVWR o menos; remolcar remolques más pesados requiere una licencia Clase A."
    },
    8: {
      question: "¿Qué clase de licencia es suficiente para manejar una casa rodante motorizada (housecar) que mide 40 pies o menos de longitud?",
      choices: [
        "Solo Clase A",
        "Una licencia Clase C estándar",
        "Solo Clase B no comercial"
      ],
      answerText: "Una licencia Clase C estándar",
      explanation: "Una casa rodante motorizada (housecar) de 40 pies o menos de longitud puede manejarse con una licencia de manejar Clase C estándar de California."
    },
    9: {
      question: "¿Qué exámenes debe aprobar un solicitante para obtener una licencia de manejar Clase B no comercial?",
      choices: [
        "Solo un examen de la vista",
        "Solo un examen escrito de conocimientos, sin examen práctico de manejo",
        "Un examen de la vista, un examen escrito de conocimientos y un examen práctico de manejo en una casa rodante motorizada de 40 a 45 pies"
      ],
      answerText: "Un examen de la vista, un examen escrito de conocimientos y un examen práctico de manejo en una casa rodante motorizada de 40 a 45 pies",
      explanation: "El DMV exige que los solicitantes aprueben un examen de la vista, un examen escrito de conocimientos y un examen práctico de habilidades de manejo en una casa rodante motorizada apropiada de 40 a 45 pies."
    },
    10: {
      question: "Por lo general, ¿cuántos años es válida una licencia de manejar Clase B no comercial de California en cada renovación?",
      choices: [
        "5 años",
        "1 año",
        "10 años"
      ],
      answerText: "5 años",
      explanation: "Las licencias de manejar de California generalmente son válidas por 5 años, actualizando la documentación médica o de salud según se requiera."
    },
    11: {
      question: "¿En qué caminos de California puede manejarse una casa rodante motorizada de más de 40 pies (hasta 45 pies) de longitud?",
      choices: [
        "En todos los caminos y calles residenciales secundarias sin restricción",
        "Solo en la red de carreteras STAA y en rutas aprobadas por Caltrans o por autoridades locales",
        "Solo durante las horas nocturnas"
      ],
      answerText: "Solo en la red de carreteras STAA y en rutas aprobadas por Caltrans o por autoridades locales",
      explanation: "Las casas rodantes motorizadas de más de 40 pies (hasta 45 pies) están restringidas a la red de carreteras STAA y a las rutas designadas aprobadas por Caltrans o por autoridades locales."
    },
    12: {
      question: "Al manejar una casa rodante motorizada de 45 pies en una carretera aprobada, ¿en qué circunstancias puede salir de la ruta principal?",
      choices: [
        "Para atajar por calles de vecindarios residenciales y evitar el tráfico",
        "Para hacer turismo por caminos montañosos angostos",
        "Para acceder a combustible, alimentos, alojamiento o campamentos dentro de la distancia permitida por la ley"
      ],
      answerText: "Para acceder a combustible, alimentos, alojamiento o campamentos dentro de la distancia permitida por la ley",
      explanation: "La ley de California permite el acceso limitado fuera de la ruta desde carreteras aprobadas para llegar a servicios esenciales como combustible, alimentos, alojamiento y campamentos."
    },
    13: {
      question: "Si encuentra una señal de «No Vehicles Over 40 Feet» (Prohibido vehículos de más de 40 pies) o una señal de restricción de longitud más adelante mientras maneja una casa rodante motorizada de 44 pies, ¿qué debe hacer?",
      choices: [
        "No entrar bajo ninguna circunstancia; tomar una ruta alterna aprobada",
        "Avanzar con cuidado por el área restringida",
        "Entrar únicamente durante las horas del día"
      ],
      answerText: "No entrar bajo ninguna circunstancia; tomar una ruta alterna aprobada",
      explanation: "Las señales de restricción de longitud son obligatorias por ley; los vehículos que exceden el límite de longitud indicado tienen prohibido usar esa ruta."
    },
    14: {
      question: "¿Cuál es la longitud máxima legal para una sola casa rodante motorizada (housecar) en California?",
      choices: [
        "40 pies",
        "45 pies",
        "53 pies"
      ],
      answerText: "45 pies",
      explanation: "Según la ley de California, una sola casa rodante motorizada (housecar) no puede exceder los 45 pies de longitud."
    },
    15: {
      question: "¿Por qué la ley de California restringe las rutas por las que pueden circular las casas rodantes motorizadas de más de 40 pies de longitud?",
      choices: [
        "Para ayudar a los conductores a ahorrar combustible",
        "Para reducir el tráfico en la ciudad durante los días festivos",
        "Porque algunos caminos tienen curvas cerradas, acotamientos angostos o diseños que no permiten el radio de giro de vehículos largos"
      ],
      answerText: "Porque algunos caminos tienen curvas cerradas, acotamientos angostos o diseños que no permiten el radio de giro de vehículos largos",
      explanation: "Los vehículos de 40 a 45 pies tienen un radio de giro amplio y una desviación considerable de las ruedas traseras (off-tracking); los caminos angostos y curvas cerradas pueden hacer que queden atascados o choquen."
    },
    16: {
      question: "Antes de viajar en una casa rodante motorizada de 45 pies hacia un parque nacional o una zona montañosa, ¿qué debe verificar primero?",
      choices: [
        "Las rutas aprobadas por Caltrans para vehículos de 45 pies y cualquier restricción de longitud de vehículos del parque",
        "Únicamente los precios del combustible",
        "Únicamente la cantidad de restaurantes en el camino"
      ],
      answerText: "Las rutas aprobadas por Caltrans para vehículos de 45 pies y cualquier restricción de longitud de vehículos del parque",
      explanation: "Muchos parques nacionales y carreteras de montaña prohíben vehículos de más de 30 a 40 pies, por lo que siempre debe planificar su ruta con anticipación."
    },
    17: {
      question: "¿Qué significa y representa «STAA» en los mapas de rutas de Caltrans?",
      choices: [
        "Rutas donde están prohibidos todos los camiones y casas rodantes motorizadas",
        "La red nacional de carreteras aprobada para vehículos grandes (incluidas casas rodantes motorizadas de 45 pies)",
        "Áreas temporales de detención por avería al costado del camino"
      ],
      answerText: "La red nacional de carreteras aprobada para vehículos grandes (incluidas casas rodantes motorizadas de 45 pies)",
      explanation: "STAA (Ley de Asistencia para el Transporte de Superficie) designa la red nacional de carreteras aprobada para dar cabida a vehículos grandes que cumplen las normas federales."
    },
    18: {
      question: "Al manejar una casa rodante motorizada de 43 pies en una ciudad desconocida, ¿qué tipo de sistema de navegación debe utilizar?",
      choices: [
        "Un GPS estándar para automóvil configurado en la ruta más corta",
        "Simplemente seguir a un taxi local que vaya delante de usted",
        "Un GPS para vehículos recreativos (RV) o camiones configurado con la altura, longitud y peso exactos de su vehículo"
      ],
      answerText: "Un GPS para vehículos recreativos (RV) o camiones configurado con la altura, longitud y peso exactos de su vehículo",
      explanation: "Las aplicaciones de GPS estándar para automóviles pueden dirigirlo por calles angostas o debajo de puentes bajos, mientras que un GPS para RV evita caminos con restricciones de tamaño y peso."
    },
    19: {
      question: "Si una casa rodante motorizada de 45 pies está remolcando un automóvil de pasajeros detrás, ¿cuál es la longitud máxima total combinada permitida por lo general en California?",
      choices: [
        "65 pies",
        "45 pies",
        "85 pies"
      ],
      answerText: "65 pies",
      explanation: "En California, la longitud total combinada de una casa rodante motorizada más un vehículo remolcado o remolque se limita generalmente a 65 pies."
    },
    20: {
      question: "Al manejar una casa rodante motorizada de 45 pies, ¿a qué se refieren las señales «KPRA» (Kingpin-to-Rear-Axle) en ciertas carreteras?",
      choices: [
        "Límites de velocidad máxima en zonas escolares",
        "Restricciones de distancia entre ejes y radio de giro para vehículos largos en determinadas carreteras",
        "Puntos de cobro automático de peaje"
      ],
      answerText: "Restricciones de distancia entre ejes y radio de giro para vehículos largos en determinadas carreteras",
      explanation: "Caltrans coloca señales de advertencia y restricción KPRA y de longitud para avisar que las curvas más adelante son demasiado cerradas para vehículos de distancia entre ejes larga."
    },
    21: {
      question: "¿Cuál es la altura máxima legal para una casa rodante motorizada (incluido el equipo montado en el techo) en California?",
      choices: [
        "12 pies",
        "13 pies 6 pulgadas",
        "14 pies"
      ],
      answerText: "14 pies",
      explanation: "La ley de California establece una altura máxima legal para vehículos de 14 pies."
    },
    22: {
      question: "¿Cuál es el ancho máximo legal para una casa rodante motorizada en California (excluyendo espejos laterales y dispositivos de seguridad)?",
      choices: [
        "102 pulgadas (8.5 pies)",
        "96 pulgadas (8 pies)",
        "120 pulgadas (10 pies)"
      ],
      answerText: "102 pulgadas (8.5 pies)",
      explanation: "El ancho máximo legal es de 102 pulgadas (8.5 pies), sin incluir los espejos laterales, toldos retraídos y equipos de seguridad aprobados."
    },
    23: {
      question: "¿Qué debe incluirse al medir la altura real de su casa rodante motorizada?",
      choices: [
        "Solo la altura de la carrocería, excluyendo el techo",
        "La altura desde el suelo hasta el punto más alto de cualquier equipo montado en el techo, como aires acondicionados, antenas parabólicas y antenas",
        "Solo la altura del parabrisas"
      ],
      answerText: "La altura desde el suelo hasta el punto más alto de cualquier equipo montado en el techo, como aires acondicionados, antenas parabólicas y antenas",
      explanation: "Mida desde el suelo hasta el accesorio más alto montado en el techo y mantenga la medida anotada en un lugar visible dentro de la cabina."
    },
    24: {
      question: "Al acercarse a un puente con una señal de «Low Clearance» (Altura libre baja) que indica exactamente la misma altura que su casa rodante motorizada, ¿qué debe hacer?",
      choices: [
        "Acelerar para pasar por debajo lo más rápido posible",
        "Pasar normalmente ya que los números coinciden",
        "Detenerse y evitar la ruta, porque el reasfaltado del camino o el rebote de la suspensión pueden reducir la altura libre real"
      ],
      answerText: "Detenerse y evitar la ruta, porque el reasfaltado del camino o el rebote de la suspensión pueden reducir la altura libre real",
      explanation: "Las capas nuevas de asfalto, la nieve, el hielo o el movimiento de la suspensión pueden hacer que la altura libre real sea menor que la indicada; nunca se arriesgue a pasar si la altura anunciada es igual o muy cercana a la de su vehículo."
    },
    25: {
      question: "¿Qué peligros en gasolineras o estacionamientos causan con mayor frecuencia daños en el techo o los costados de las casas rodantes motorizadas?",
      choices: [
        "Techos de las islas de combustible, letreros comerciales y ramas de árboles que sobresalen",
        "Líneas pintadas de los espacios de estacionamiento",
        "Rejillas de desagüe pluvial"
      ],
      answerText: "Techos de las islas de combustible, letreros comerciales y ramas de árboles que sobresalen",
      explanation: "Las obstrucciones elevadas y laterales, como techos de gasolineras, bolardos de protección, letreros y ramas bajas de árboles, son causas principales de raspaduras y choques en vehículos recreativos."
    },
    26: {
      question: "Antes de pasar debajo de un puente en arco, ¿qué factor importante debe tener en cuenta?",
      choices: [
        "El color del puente",
        "La altura libre siempre es menor cerca de los bordes exteriores del arco que en el centro",
        "La cantidad de autos estacionados cerca"
      ],
      answerText: "La altura libre siempre es menor cerca de los bordes exteriores del arco que en el centro",
      explanation: "Un puente en arco tiene su mayor altura en el centro y desciende hacia los bordes, poniendo las esquinas superiores de una casa rodante motorizada en riesgo de golpear el arco."
    },
    27: {
      question: "¿Dónde debe colocar las medidas de altura y longitud de su casa rodante motorizada para poder consultarlas de inmediato?",
      choices: [
        "Guardadas dentro de una maleta en el compartimento trasero",
        "En la defensa trasera",
        "En el tablero o la visera solar, claramente visibles para el conductor"
      ],
      answerText: "En el tablero o la visera solar, claramente visibles para el conductor",
      explanation: "Tener la altura y longitud del vehículo a plena vista le permite tomar decisiones rápidas y seguras al acercarse a señales de altura libre o límite de longitud."
    },
    28: {
      question: "¿En qué condición deben estar el toldo lateral y los escalones de entrada antes de manejar su casa rodante motorizada?",
      choices: [
        "Totalmente retraídos y firmemente asegurados en su lugar en todo momento",
        "Extendidos siempre que maneje a menos de 35 mph",
        "Retraídos solo al entrar en una autopista"
      ],
      answerText: "Totalmente retraídos y firmemente asegurados en su lugar en todo momento",
      explanation: "Un toldo o escalón de entrada sin asegurar puede desplegarse mientras maneja y golpear postes, señales u otros vehículos, causando daños graves."
    },
    29: {
      question: "Al manejar una casa rodante motorizada cerca del borde de una carretera bordeada de árboles grandes, ¿de qué debe cuidarse más?",
      choices: [
        "De las hojas que caen sobre el parabrisas",
        "De ramas bajas que puedan golpear el techo, el aire acondicionado o los espejos laterales",
        "De las raíces de los árboles en la acera"
      ],
      answerText: "De ramas bajas que puedan golpear el techo, el aire acondicionado o los espejos laterales",
      explanation: "Las casas rodantes motorizadas son mucho más altas y anchas que los automóviles; las ramas que los autos libran fácilmente pueden dañar gravemente el techo o las unidades superiores de un RV."
    },
    30: {
      question: "Si entra con su casa rodante motorizada en una calle sin salida o encuentra un puente demasiado bajo más adelante, ¿qué debe hacer?",
      choices: [
        "Intentar pasar lentamente por debajo",
        "Desinflar completamente las llantas para bajar el vehículo y pasar",
        "Detenerse, encender las luces intermitentes de emergencia y pedir ayuda a las autoridades o a un guía para retroceder con seguridad"
      ],
      answerText: "Detenerse, encender las luces intermitentes de emergencia y pedir ayuda a las autoridades o a un guía para retroceder con seguridad",
      explanation: "Nunca intente forzar el paso bajo una altura libre baja. Deténgase con seguridad y utilice un guía o la asistencia de las autoridades para retroceder."
    },
    31: {
      question: "¿Qué significa «GVWR» (Clasificación de Peso Bruto Vehicular)?",
      choices: [
        "El peso total máximo especificado por el fabricante, que incluye el vehículo, pasajeros, agua, combustible y toda la carga",
        "El peso en vacío del vehículo sin combustible ni pasajeros",
        "Únicamente el peso máximo de un remolque remolcado"
      ],
      answerText: "El peso total máximo especificado por el fabricante, que incluye el vehículo, pasajeros, agua, combustible y toda la carga",
      explanation: "El GVWR es el peso máximo cargado seguro del vehículo según lo especifica su fabricante."
    },
    32: {
      question: "¿Qué significa «GAWR» (Clasificación de Peso Bruto por Eje)?",
      choices: [
        "El peso del motor únicamente",
        "El peso máximo que un eje individual (delantero o trasero) está clasificado para soportar",
        "El peso del tanque de agua dulce de la casa rodante motorizada"
      ],
      answerText: "El peso máximo que un eje individual (delantero o trasero) está clasificado para soportar",
      explanation: "Incluso si el peso total del vehículo está por debajo del GVWR, colocar demasiada carga pesada en la parte trasera puede sobrecargar el eje trasero más allá de su GAWR."
    },
    33: {
      question: "¿Qué significa «GCWR» (Clasificación de Peso Bruto Combinado)?",
      choices: [
        "El peso combinado del gas LP y el combustible del motor",
        "El peso de la carga almacenada en el techo",
        "El peso combinado máximo permitido de la casa rodante motorizada más cualquier remolque o vehículo remolcado"
      ],
      answerText: "El peso combinado máximo permitido de la casa rodante motorizada más cualquier remolque o vehículo remolcado",
      explanation: "El GCWR es el peso total máximo permitido por el fabricante para toda la combinación de vehículos al remolcar."
    },
    34: {
      question: "¿Cuáles son las consecuencias de cargar una casa rodante motorizada por encima de su GVWR o GAWR?",
      choices: [
        "Sobrecarga los frenos, la suspensión, los ejes y las llantas, aumentando el riesgo de reventones de llantas y fallas de frenos",
        "Mejora el rendimiento de combustible del motor",
        "No tiene ningún efecto negativo siempre que maneje a 55 mph o menos"
      ],
      answerText: "Sobrecarga los frenos, la suspensión, los ejes y las llantas, aumentando el riesgo de reventones de llantas y fallas de frenos",
      explanation: "La sobrecarga aumenta significativamente el riesgo de reventones de llantas, rotura de ejes, distancias de frenado más largas y pérdida de control del vehículo."
    },
    35: {
      question: "¿Cuál es la manera adecuada de acomodar la carga pesada dentro de una casa rodante motorizada?",
      choices: [
        "Colocar los artículos pesados en los gabinetes superiores más altos para ahorrar espacio en el piso",
        "Colocar los artículos pesados abajo, cerca del piso, y distribuir el peso de manera uniforme de adelante hacia atrás y de lado a lado",
        "Colocar todos los artículos pesados en el extremo trasero, lo más lejos posible del conductor"
      ],
      answerText: "Colocar los artículos pesados abajo, cerca del piso, y distribuir el peso de manera uniforme de adelante hacia atrás y de lado a lado",
      explanation: "Mantener las cargas pesadas bajas y bien equilibradas baja el centro de gravedad, reduce el balanceo de la carrocería y evita sobrecargar un solo eje."
    },
    36: {
      question: "¿Dónde suele encontrarse la etiqueta de clasificación de peso GVWR y GAWR de una casa rodante motorizada?",
      choices: [
        "Debajo del chasis, cerca del tubo de escape",
        "En la ventana trasera",
        "En el marco de la puerta del lado del conductor o en el manual del propietario del vehículo"
      ],
      answerText: "En el marco de la puerta del lado del conductor o en el manual del propietario del vehículo",
      explanation: "La Etiqueta de Certificación Federal que indica el GVWR y el GAWR suele estar adherida al marco de la puerta del conductor o junto al asiento del conductor."
    },
    37: {
      question: "¿Debe una casa rodante motorizada personal y no comercial detenerse en las estaciones comerciales de pesaje de la carretera?",
      choices: [
        "Generalmente no; los vehículos recreativos personales no necesitan entrar en estaciones comerciales de pesaje a menos que las señales lo indiquen específicamente",
        "Sí, deben detenerse en todas las estaciones de pesaje igual que los camiones de 18 ruedas",
        "Solo cuando está lloviendo"
      ],
      answerText: "Generalmente no; los vehículos recreativos personales no necesitan entrar en estaciones comerciales de pesaje a menos que las señales lo indiquen específicamente",
      explanation: "Las casas rodantes motorizadas recreativas personales generalmente están exentas de las estaciones comerciales de pesaje, aunque los conductores deben pesar su RV cargado en básculas públicas (como CAT Scales) para verificar los pesos reales."
    },
    38: {
      question: "¿Cuánto pesa aproximadamente 1 galón de agua dulce en el tanque de una casa rodante motorizada?",
      choices: [
        "Alrededor de 2 libras",
        "Alrededor de 8.3 libras",
        "Alrededor de 20 libras"
      ],
      answerText: "Alrededor de 8.3 libras",
      explanation: "El agua pesa aproximadamente 8.34 libras por galón; un tanque lleno de 100 galones añade aproximadamente 834 libras al peso del vehículo."
    },
    39: {
      question: "¿Cómo afecta a las ruedas delanteras sobrecargar la parte trasera de una casa rodante motorizada?",
      choices: [
        "Mejora la tracción de las llantas delanteras",
        "No tiene ningún efecto en las ruedas delanteras",
        "Reduce el peso sobre el eje delantero, disminuyendo la eficacia de la dirección y del frenado de las ruedas delanteras"
      ],
      answerText: "Reduce el peso sobre el eje delantero, disminuyendo la eficacia de la dirección y del frenado de las ruedas delanteras",
      explanation: "El exceso de peso en la parte trasera actúa como una palanca que levanta el frente, reduciendo el agarre de las llantas delanteras y el control de la dirección."
    },
    40: {
      question: "¿Por qué deben asegurarse bien el refrigerador, los cajones y la carga interior antes de manejar una casa rodante motorizada?",
      choices: [
        "Para evitar que los objetos salgan proyectados hacia adelante y lesionen a los pasajeros o caigan debajo de los pedales del freno o del acelerador",
        "Solo para mantener el interior ordenado",
        "Para aumentar la velocidad máxima del vehículo"
      ],
      answerText: "Para evitar que los objetos salgan proyectados hacia adelante y lesionen a los pasajeros o caigan debajo de los pedales del freno o del acelerador",
      explanation: "Durante una frenada brusca o un giro cerrado, los objetos sin asegurar pueden convertirse en proyectiles peligrosos o trabar los pedales."
    },
    41: {
      question: "En un sistema de frenos de aire, ¿qué componente bombea aire hacia los tanques de almacenamiento de aire?",
      choices: [
        "El radiador",
        "El compresor de aire",
        "El alternador"
      ],
      answerText: "El compresor de aire",
      explanation: "El compresor de aire es impulsado por el motor y bombea aire comprimido hacia los tanques de almacenamiento de aire."
    },
    42: {
      question: "¿Qué dispositivo en un sistema de frenos de aire controla cuándo el compresor de aire bombea aire a los tanques de almacenamiento?",
      choices: [
        "La válvula del freno de estacionamiento",
        "La cámara de freno",
        "El regulador (gobernador) del compresor de aire"
      ],
      answerText: "El regulador (gobernador) del compresor de aire",
      explanation: "El regulador detiene el bombeo del compresor (corte superior) a la presión máxima y lo reinicia (corte inferior) cuando la presión desciende al nivel mínimo."
    },
    43: {
      question: "¿A qué presión aproximada suele desconectarse (dejar de bombear) el regulador del compresor de aire?",
      choices: [
        "Alrededor de 125 psi (120–135 psi)",
        "Alrededor de 60 psi",
        "Alrededor de 250 psi"
      ],
      answerText: "Alrededor de 125 psi (120–135 psi)",
      explanation: "Un regulador estándar de frenos de aire deja de bombear alrededor de 125 psi y vuelve a activarse cuando la presión baja a alrededor de 100 psi."
    },
    44: {
      question: "¿Por qué los conductores de vehículos equipados con frenos de aire deben drenar regularmente los tanques de almacenamiento de aire?",
      choices: [
        "Para recolectar agua y lavar el parabrisas",
        "Porque el aire comprimido contiene agua y aceite del compresor, que pueden congelarse en clima frío o dañar las válvulas de freno",
        "Para reducir el peso del vehículo"
      ],
      answerText: "Porque el aire comprimido contiene agua y aceite del compresor, que pueden congelarse en clima frío o dañar las válvulas de freno",
      explanation: "El agua y el aceite acumulados en los tanques de aire pueden provocar corrosión, fallas en las válvulas o congelamiento de las líneas de aire que inutilizan los frenos."
    },
    45: {
      question: "¿Qué significa «retardo de frenado» (brake lag) en un sistema de frenos de aire?",
      choices: [
        "Frenos que se traban justo después de encender el motor",
        "Chirrido proveniente de pastillas de freno mojadas",
        "La breve demora (alrededor de medio segundo) desde que pisa el pedal del freno hasta que el aire viaja por las líneas para aplicar los frenos en las ruedas"
      ],
      answerText: "La breve demora (alrededor de medio segundo) desde que pisa el pedal del freno hasta que el aire viaja por las líneas para aplicar los frenos en las ruedas",
      explanation: "Debido a que el aire tarda un instante en viajar por las líneas hasta las cámaras de freno, los vehículos con frenos de aire tienen una distancia total de frenado ligeramente mayor que los de frenos hidráulicos."
    },
    46: {
      question: "¿Cuáles son los tres sistemas principales de frenos combinados en un sistema moderno de frenos de aire?",
      choices: [
        "Freno de servicio, freno de estacionamiento y freno de emergencia",
        "Freno delantero, freno de motor y freno de mano por cable",
        "Freno hidráulico, freno eléctrico y freno magnético"
      ],
      answerText: "Freno de servicio, freno de estacionamiento y freno de emergencia",
      explanation: "Un sistema de frenos de aire integra el freno de servicio (pedal), el freno de estacionamiento y el freno de emergencia (que se activa si falla la presión de aire)."
    },
    47: {
      question: "¿Qué dispositivo libera aire automáticamente si la presión del tanque sube a un nivel peligroso (alrededor de 150 psi)?",
      choices: [
        "La válvula de retención",
        "La válvula de alivio de seguridad (válvula de seguridad)",
        "El manómetro de presión de aire"
      ],
      answerText: "La válvula de alivio de seguridad (válvula de seguridad)",
      explanation: "La válvula de seguridad protege los tanques de aire y el sistema contra una explosión si el regulador falla y el compresor sigue bombeando."
    },
    48: {
      question: "En el tablero de una casa rodante motorizada con frenos de aire, ¿qué indicadores debe vigilar constantemente?",
      choices: [
        "El indicador de temperatura del aire acondicionado del techo",
        "El indicador de nivel del tanque de aguas residuales",
        "El manómetro de presión de suministro de aire (y el manómetro de presión de aplicación, si está equipado)"
      ],
      answerText: "El manómetro de presión de suministro de aire (y el manómetro de presión de aplicación, si está equipado)",
      explanation: "El manómetro de presión de suministro de aire muestra cuánta presión hay en los tanques de almacenamiento para saber que cuenta con suficiente aire para frenar con seguridad."
    },
    49: {
      question: "Si una casa rodante motorizada con frenos de aire está equipada con ABS (Sistema de Frenos Antibloqueo), ¿cuál es su función principal?",
      choices: [
        "Evitar el bloqueo de las ruedas durante una frenada fuerte, ayudándole a mantener el control de la dirección",
        "Aumentar la presión del tanque de aire a 200 psi",
        "Garantizar que el vehículo pueda detenerse en 1 pie"
      ],
      answerText: "Evitar el bloqueo de las ruedas durante una frenada fuerte, ayudándole a mantener el control de la dirección",
      explanation: "El ABS evita el bloqueo de las ruedas y los derrapes para que pueda seguir dirigiendo el vehículo, pero no elimina la necesidad de mantener una distancia de seguimiento segura."
    },
    50: {
      question: "¿Cuál es el peligro de pisar y soltar repetidamente el pedal del freno de aire («bombear» o «fanning» los frenos) mientras maneja?",
      choices: [
        "Llena los tanques de aire más rápido",
        "Agota la presión de los tanques de aire más rápido de lo que el compresor puede reponerla, con el riesgo de perder totalmente los frenos",
        "Enfría rápidamente las balatas de los frenos"
      ],
      answerText: "Agota la presión de los tanques de aire más rápido de lo que el compresor puede reponerla, con el riesgo de perder totalmente los frenos",
      explanation: "Cada vez que suelta el pedal se libera aire comprimido; bombear los frenos puede vaciar los tanques y hacer que los frenos de resorte se bloqueen de forma inesperada."
    },
    51: {
      question: "¿A qué presión de aire debe activarse la señal de advertencia de baja presión de aire en un vehículo con frenos de aire?",
      choices: [
        "Por debajo de 120 psi",
        "Por debajo de 10 psi",
        "Antes de que la presión de aire baje de 60 psi (alrededor de 55–60 psi)"
      ],
      answerText: "Antes de que la presión de aire baje de 60 psi (alrededor de 55–60 psi)",
      explanation: "Por ley, la luz y la alarma sonora de advertencia de baja presión de aire deben activarse antes de que la presión del tanque baje de 60 psi."
    },
    52: {
      question: "Si la luz o alarma de advertencia de baja presión de aire se enciende mientras maneja en una carretera, ¿qué es lo primero que debe hacer?",
      choices: [
        "Salir del camino con seguridad y detenerse de inmediato para inspeccionar el sistema de aire",
        "Seguir manejando hasta su destino y repararlo después",
        "Apagar la alarma sonora para que no lo distraiga"
      ],
      answerText: "Salir del camino con seguridad y detenerse de inmediato para inspeccionar el sistema de aire",
      explanation: "Si la presión de aire sigue bajando, los frenos de resorte bloquearán automáticamente las ruedas en medio del tráfico, por lo que debe orillarse y detenerse con seguridad de inmediato."
    },
    53: {
      question: "¿Cómo funcionan los frenos de resorte en un sistema de frenos de aire?",
      choices: [
        "La presión de aire empuja continuamente los frenos contra las ruedas",
        "Potentes resortes mecánicos bloquean las ruedas cuando se pierde presión de aire, y la presión de aire mantiene los resortes retraídos mientras maneja",
        "Solo funcionan al manejar en reversa"
      ],
      answerText: "Potentes resortes mecánicos bloquean las ruedas cuando se pierde presión de aire, y la presión de aire mantiene los resortes retraídos mientras maneja",
      explanation: "Los frenos de resorte utilizan resortes de alta resistencia para estacionamiento y frenado de emergencia; si la presión de aire baja demasiado, los resortes se aplican automáticamente y bloquean las ruedas."
    },
    54: {
      question: "¿A qué presión de aire aproximada se aplican automáticamente los frenos de resorte y bloquean las ruedas?",
      choices: [
        "90–100 psi",
        "75–85 psi",
        "20–45 psi"
      ],
      answerText: "20–45 psi",
      explanation: "Cuando la presión de aire desciende al rango de 20 a 45 psi, la válvula de control del freno de estacionamiento se bota hacia afuera y los frenos de resorte se aplican automáticamente."
    },
    55: {
      question: "Durante una prueba de fuga de aire con freno aplicado en una sola casa rodante motorizada (sin remolque), con el motor apagado y el pedal del freno presionado durante 1 minuto, la presión de aire no debe bajar más de:",
      choices: [
        "3 psi en 1 minuto",
        "15 psi en 1 minuto",
        "30 psi en 1 minuto"
      ],
      answerText: "3 psi en 1 minuto",
      explanation: "Para un vehículo individual durante la prueba de fuga con freno aplicado, la pérdida de aire no debe exceder 3 psi en 1 minuto (y no más de 2 psi por minuto con los frenos sueltos)."
    },
    56: {
      question: "Antes de manejar una casa rodante motorizada con frenos de aire, ¿hasta qué presión mínima deben llenarse los tanques de aire (con la advertencia de bajo aire apagada)?",
      choices: [
        "50 psi",
        "Al menos 100 psi (rango normal de operación de 100–125 psi)",
        "30 psi"
      ],
      answerText: "Al menos 100 psi (rango normal de operación de 100–125 psi)",
      explanation: "Espere hasta que la presión de aire alcance el rango normal de operación (100–125 psi) y se apaguen todas las advertencias de baja presión antes de liberar el freno de estacionamiento."
    },
    57: {
      question: "¿Cuál es la principal ventaja de un sistema doble de frenos de aire?",
      choices: [
        "Permite que el vehículo viaje al doble de velocidad",
        "Elimina la necesidad de reemplazar alguna vez las balatas de los frenos",
        "Separa el aire en dos circuitos independientes (primario y secundario) para que, si uno falla, el otro aún pueda ayudar a detener el vehículo"
      ],
      answerText: "Separa el aire en dos circuitos independientes (primario y secundario) para que, si uno falla, el otro aún pueda ayudar a detener el vehículo",
      explanation: "Un sistema doble de frenos de aire utiliza dos circuitos separados de tanques y líneas para brindar respaldo de seguridad en el frenado si ocurre una fuga en uno de los circuitos."
    },
    58: {
      question: "¿Cuándo debe evitar aplicar de inmediato el freno de estacionamiento de aire?",
      choices: [
        "Cuando los frenos están muy calientes después de una bajada larga, ya que puede deformar los tambores o hacer que las balatas se peguen",
        "Al estacionar en terreno plano en un estacionamiento",
        "Al estacionar durante la noche en un campamento"
      ],
      answerText: "Cuando los frenos están muy calientes después de una bajada larga, ya que puede deformar los tambores o hacer que las balatas se peguen",
      explanation: "Si los frenos están sobrecalentados, utilice calzas para las ruedas y deje que los frenos se enfríen antes de aplicar el freno de estacionamiento para evitar dañar los tambores."
    },
    59: {
      question: "Al reducir la presión de aire bombeando el pedal para probar la advertencia de bajo aire y la activación de los frenos de resorte, ¿qué debe colocar en las ruedas por seguridad?",
      choices: [
        "Conos de tráfico delante del vehículo",
        "Calzas para las ruedas",
        "Nada; simplemente ponga la transmisión en Neutral"
      ],
      answerText: "Calzas para las ruedas",
      explanation: "Coloque siempre calzas en las ruedas antes de liberar el freno de estacionamiento o probar el sistema de frenos de aire para evitar que el vehículo ruede."
    },
    60: {
      question: "¿De qué color y forma es la perilla de la válvula de control del freno de estacionamiento en un solo vehículo con frenos de aire?",
      choices: [
        "Roja, octagonal",
        "Azul, redonda",
        "Amarilla, en forma de diamante"
      ],
      answerText: "Amarilla, en forma de diamante",
      explanation: "Una perilla amarilla en forma de diamante de empujar y jalar controla los frenos de estacionamiento del vehículo (jale hacia afuera para aplicar, empuje hacia adentro para liberar)."
    },
    61: {
      question: "¿Cuál es una diferencia clave entre los frenos hidráulicos y los frenos de aire?",
      choices: [
        "Los frenos hidráulicos usan líquido de frenos para una respuesta inmediata, mientras que los frenos de aire usan aire comprimido y tienen un ligero retardo de frenado",
        "Los frenos hidráulicos se usan solo en remolques",
        "Los frenos de aire no utilizan zapatas ni tambores de freno"
      ],
      answerText: "Los frenos hidráulicos usan líquido de frenos para una respuesta inmediata, mientras que los frenos de aire usan aire comprimido y tienen un ligero retardo de frenado",
      explanation: "Como el líquido de frenos es incompresible, los frenos hidráulicos responden de inmediato, mientras que los frenos de aire requieren un breve instante para acumular presión de aire en las líneas."
    },
    62: {
      question: "¿Qué causa la «pérdida de eficacia de los frenos» (brake fade)?",
      choices: [
        "Manejar a través de agua poco profunda",
        "Acumulación excesiva de calor por frenar continuamente, lo que hace que las balatas y los tambores o discos pierdan fricción",
        "Llenar en exceso el depósito de líquido de frenos"
      ],
      answerText: "Acumulación excesiva de calor por frenar continuamente, lo que hace que las balatas y los tambores o discos pierdan fricción",
      explanation: "Los frenos sobrecalentados hacen que los tambores se expandan y las balatas pierdan fricción, lo que reduce o elimina la capacidad de frenado."
    },
    63: {
      question: "¿Cómo se realiza correctamente el «frenado intermitente controlado» (snub braking) en una pendiente descendente pronunciada?",
      choices: [
        "Pisar suavemente el pedal del freno durante toda la bajada",
        "Poner la transmisión en Neutral y usar el freno de estacionamiento",
        "Usar una marcha baja y aplicar presión firme en el freno para reducir la velocidad unas 5 mph por debajo de su velocidad segura, luego soltar los frenos para que se enfríen y repetir según sea necesario"
      ],
      answerText: "Usar una marcha baja y aplicar presión firme en el freno para reducir la velocidad unas 5 mph por debajo de su velocidad segura, luego soltar los frenos para que se enfríen y repetir según sea necesario",
      explanation: "Combinar una marcha baja con el frenado intermitente controlado evita el sobrecalentamiento de los frenos y conserva la presión de aire."
    },
    64: {
      question: "Si maneja una casa rodante motorizada sin ABS y las ruedas se bloquean durante una parada de emergencia, ¿qué es el «frenado controlado»?",
      choices: [
        "Aplicar los frenos tan fuerte como sea posible sin bloquear las ruedas; si comienzan a bloquearse, aflojar ligeramente y volver a aplicar",
        "Girar el volante bruscamente de un lado a otro en zigzag",
        "Pisar el acelerador para mantener las ruedas girando"
      ],
      answerText: "Aplicar los frenos tan fuerte como sea posible sin bloquear las ruedas; si comienzan a bloquearse, aflojar ligeramente y volver a aplicar",
      explanation: "El frenado controlado proporciona la distancia de frenado más corta mientras le permite conservar el control de la dirección."
    },
    65: {
      question: "¿Cómo debe aplicar los frenos durante una parada de emergencia en una casa rodante motorizada equipada con ABS?",
      choices: [
        "Bombear el pedal del freno rápidamente",
        "Pisar y mantener presionado el pedal del freno con firmeza y de manera continua, dejando que el ABS evite el bloqueo de las ruedas",
        "Jalar el freno de estacionamiento en lugar de usar el freno de pie"
      ],
      answerText: "Pisar y mantener presionado el pedal del freno con firmeza y de manera continua, dejando que el ABS evite el bloqueo de las ruedas",
      explanation: "Con ABS, nunca bombee los frenos; mantenga una presión firme y constante en el pedal mientras esquiva los peligros."
    },
    66: {
      question: "Si su casa rodante motorizada con frenos hidráulicos pasa por agua profunda y los frenos se sienten débiles, ¿qué debe hacer?",
      choices: [
        "Acelerar para que el viento seque los frenos",
        "Apagar el motor de inmediato",
        "Manejar despacio en una marcha baja y pisar suavemente el pedal del freno para generar calor que seque las balatas"
      ],
      answerText: "Manejar despacio en una marcha baja y pisar suavemente el pedal del freno para generar calor que seque las balatas",
      explanation: "Aplicar suavemente los frenos a baja velocidad genera calor por fricción para secar las balatas mojadas y restaurar la potencia de frenado."
    },
    67: {
      question: "En una casa rodante motorizada con frenos hidráulicos, si el pedal del freno se hunde casi hasta el piso sin reducir la velocidad del vehículo, ¿cuál es la causa probable?",
      choices: [
        "Una fuga de líquido de frenos, pérdida de presión hidráulica o falla del cilindro maestro",
        "Llantas delanteras infladas en exceso",
        "Una bombilla fundida de la luz direccional"
      ],
      answerText: "Una fuga de líquido de frenos, pérdida de presión hidráulica o falla del cilindro maestro",
      explanation: "Un pedal que se hunde indica pérdida de presión hidráulica; intente bombear el pedal, reduzca a una marcha más baja y busque un lugar seguro para detenerse de inmediato."
    },
    68: {
      question: "¿Qué componentes conforman la distancia total de frenado?",
      choices: [
        "Únicamente la distancia de frenado",
        "Distancia de percepción + distancia de reacción + distancia de frenado (+ distancia de retardo de frenado en frenos de aire)",
        "El doble de la longitud del vehículo"
      ],
      answerText: "Distancia de percepción + distancia de reacción + distancia de frenado (+ distancia de retardo de frenado en frenos de aire)",
      explanation: "La distancia total de frenado combina lo que recorre mientras ve el peligro, reacciona, acumula presión de aire (si corresponde) y frena hasta detenerse."
    },
    69: {
      question: "Cuando la velocidad de una casa rodante motorizada se duplica de 30 mph a 60 mph, ¿en qué factor aumenta su distancia de frenado?",
      choices: [
        "Permanece igual",
        "2 veces",
        "4 veces"
      ],
      answerText: "4 veces",
      explanation: "La energía cinética aumenta con el cuadrado de la velocidad, por lo que duplicar la velocidad cuadruplica la distancia de frenado."
    },
    70: {
      question: "¿Cuál de las siguientes opciones forma parte de una revisión previa al viaje de los frenos hidráulicos?",
      choices: [
        "Revisar el nivel del líquido de frenos, inspeccionar debajo del vehículo en busca de fugas y pisar el pedal del freno para comprobar que se sienta firme y no se hunda",
        "Revisar únicamente el color de las pinzas de freno",
        "Agregar agua común al depósito de líquido de frenos"
      ],
      answerText: "Revisar el nivel del líquido de frenos, inspeccionar debajo del vehículo en busca de fugas y pisar el pedal del freno para comprobar que se sienta firme y no se hunda",
      explanation: "Verificar los niveles de líquido, revisar fugas y comprobar la firmeza del pedal antes de manejar ayuda a prevenir fallas de frenos en el camino."
    },
    71: {
      question: "¿Qué es el «desplazamiento trasero» (tail swing) en una casa rodante motorizada grande?",
      choices: [
        "La parte delantera que se desliza fuera de una curva",
        "El voladizo trasero que se desplaza hacia afuera en la dirección opuesta al giro",
        "Las ruedas delanteras que vibran al frenar"
      ],
      answerText: "El voladizo trasero que se desplaza hacia afuera en la dirección opuesta al giro",
      explanation: "Las casas rodantes motorizadas con un voladizo trasero largo se desplazan hacia la izquierda al girar a la derecha (y viceversa), lo que puede golpear postes o vehículos en carriles adyacentes."
    },
    72: {
      question: "¿Qué significa «desviación de las ruedas traseras» (off-tracking) al girar una casa rodante motorizada?",
      choices: [
        "Salirse de la ruta planificada en el GPS",
        "Las ruedas delanteras siguiendo un arco más cerrado que las ruedas traseras",
        "Las ruedas traseras siguiendo una trayectoria más cerrada hacia el interior del giro que las ruedas delanteras, con riesgo de subirse a la banqueta"
      ],
      answerText: "Las ruedas traseras siguiendo una trayectoria más cerrada hacia el interior del giro que las ruedas delanteras, con riesgo de subirse a la banqueta",
      explanation: "Los vehículos con distancia entre ejes larga experimentan una desviación significativa de las ruedas traseras (off-tracking), lo que hace que corten por el interior de la trayectoria de las ruedas delanteras."
    },
    73: {
      question: "¿Cuál es la manera adecuada de girar a la derecha en una casa rodante motorizada de 45 pies para evitar tanto subirse a la banqueta como que vehículos más pequeños se metan por su derecha?",
      choices: [
        "Mantener la parte trasera cerca de la banqueta derecha al acercarse a la intersección, avanzar lo suficiente dentro de la intersección y luego girar bruscamente a la derecha (giro en gancho o buttonhook)",
        "Abrirse ampliamente hacia la izquierda antes de llegar a la intersección y luego girar a la derecha",
        "Girar el volante completamente a la derecha tan pronto como la defensa delantera llegue a la esquina"
      ],
      answerText: "Mantener la parte trasera cerca de la banqueta derecha al acercarse a la intersección, avanzar lo suficiente dentro de la intersección y luego girar bruscamente a la derecha (giro en gancho o buttonhook)",
      explanation: "Mantenerse a la derecha antes del giro y abrirse dentro de la intersección (giro en gancho) evita que automóviles o motocicletas se cuelen por su lado derecho."
    },
    74: {
      question: "Al salir de una gasolinera con bolardos de protección junto a las bombas de combustible, ¿a qué debe prestar más atención?",
      choices: [
        "Únicamente a la defensa delantera",
        "Al desplazamiento trasero (tail swing) que hace que la parte trasera de la casa rodante motorizada golpee los bolardos o las bombas de combustible del lado opuesto",
        "A acelerar para salir lo más rápido posible"
      ],
      answerText: "Al desplazamiento trasero (tail swing) que hace que la parte trasera de la casa rodante motorizada golpee los bolardos o las bombas de combustible del lado opuesto",
      explanation: "Girar demasiado pronto al salir de una isla de combustible con frecuencia hace que el voladizo trasero se desplace lateralmente contra las bombas o los bolardos."
    },
    75: {
      question: "Al girar a la izquierda en una intersección con dos carriles de giro a la izquierda, ¿qué carril debe elegir?",
      choices: [
        "Siempre el carril más interior",
        "Cualquier carril, circulando a horcajadas sobre ambos carriles",
        "El carril exterior (el más a la derecha) de giro a la izquierda para dejar espacio a la desviación de las ruedas traseras sin invadir el carril interior"
      ],
      answerText: "El carril exterior (el más a la derecha) de giro a la izquierda para dejar espacio a la desviación de las ruedas traseras sin invadir el carril interior",
      explanation: "Usar el carril exterior de giro a la izquierda evita que sus ruedas traseras invadan el carril de los vehículos que giran junto a usted a la izquierda."
    },
    76: {
      question: "Antes de iniciar un giro a la izquierda o a la derecha, ¿qué espejos laterales debe revisar el conductor de una casa rodante motorizada?",
      choices: [
        "Ambos lados: el lado del giro para vigilar la desviación de las ruedas traseras (off-tracking) y el lado opuesto para vigilar el desplazamiento trasero (tail swing)",
        "Únicamente el lado hacia el cual va a girar",
        "Ningún espejo; mirar solo hacia adelante"
      ],
      answerText: "Ambos lados: el lado del giro para vigilar la desviación de las ruedas traseras (off-tracking) y el lado opuesto para vigilar el desplazamiento trasero (tail swing)",
      explanation: "Las casas rodantes motorizadas grandes requieren revisar ambos espejos durante los giros para vigilar la distancia a la banqueta y vehículos que se cuelen por dentro, así como el desplazamiento trasero por fuera."
    },
    77: {
      question: "Si al girar a la derecha en la ciudad nota que sus ruedas traseras están a punto de subirse a una banqueta con peatones o un poste de servicios, ¿qué debe hacer?",
      choices: [
        "Acelerar durante el giro",
        "Detenerse de inmediato, revisar alrededor del vehículo y corregir su posición con seguridad en lugar de forzar el paso sobre la banqueta",
        "Tocar la bocina a los peatones para que se aparten"
      ],
      answerText: "Detenerse de inmediato, revisar alrededor del vehículo y corregir su posición con seguridad en lugar de forzar el paso sobre la banqueta",
      explanation: "Forzar una casa rodante motorizada sobre una banqueta puede reventar las llantas, dañar la suspensión o golpear postes y peatones."
    },
    78: {
      question: "¿Por qué debe evitar abrirse hacia la izquierda invadiendo un carril adyacente antes de girar a la derecha (giro tipo «jug-handle»)?",
      choices: [
        "Porque infringe las leyes sobre luces direccionales",
        "Porque hace que el volante se ponga más pesado",
        "Porque los conductores detrás de usted pueden pensar que va a girar a la izquierda e intentar rebasar por su derecha, provocando un choque cuando gire a la derecha"
      ],
      answerText: "Porque los conductores detrás de usted pueden pensar que va a girar a la izquierda e intentar rebasar por su derecha, provocando un choque cuando gire a la derecha",
      explanation: "Abrir un espacio a su derecha antes de girar invita a vehículos más pequeños a meterse en su punto ciego justo cuando usted gira a la derecha."
    },
    79: {
      question: "¿Con cuánta anticipación debe activar su luz direccional antes de girar o cambiar de carril?",
      choices: [
        "Al menos 100 pies antes de girar (o unos 5 segundos en una autopista)",
        "En el momento exacto en que gira el volante",
        "Solo cuando haya un oficial de policía cerca"
      ],
      answerText: "Al menos 100 pies antes de girar (o unos 5 segundos en una autopista)",
      explanation: "La ley de California exige señalizar al menos 100 pies antes de girar, y debe señalizar aún antes (alrededor de 5 segundos) al cambiar de carril en una autopista."
    },
    80: {
      question: "Entrar en una curva demasiado rápido en una casa rodante motorizada con un centro de gravedad alto crea el mayor riesgo de:",
      choices: [
        "Que se apague el aire acondicionado del techo",
        "Perder estabilidad y volcarse",
        "Quedarse sin combustible"
      ],
      answerText: "Perder estabilidad y volcarse",
      explanation: "Debido a que las casas rodantes motorizadas son altas y pesadas, reduzca siempre la velocidad antes de entrar en una curva en lugar de frenar bruscamente a mitad de la curva."
    },
    81: {
      question: "¿Cuál es la regla número uno antes de retroceder una casa rodante motorizada grande?",
      choices: [
        "Subir el volumen de la radio para escuchar mejor el motor",
        "Encender las luces altas",
        "Bajar e inspeccionar el área detrás y encima del vehículo (G.O.A.L. — Bajar y Mirar) y utilizar un guía"
      ],
      answerText: "Bajar e inspeccionar el área detrás y encima del vehículo (G.O.A.L. — Bajar y Mirar) y utilizar un guía",
      explanation: "Incluso con cámara de reversa, pueden pasarse por alto puntos ciegos y obstáculos elevados; bajar a mirar y usar un guía es la práctica más segura."
    },
    82: {
      question: "¿Dónde debe pararse un guía mientras lo orienta al retroceder una casa rodante motorizada?",
      choices: [
        "En una posición donde usted pueda verlo claramente en su espejo lateral en todo momento (generalmente cerca de la parte trasera, del lado del conductor)",
        "Directamente detrás del centro de la casa rodante motorizada, en su punto ciego",
        "Sentado dentro de la casa rodante motorizada"
      ],
      answerText: "En una posición donde usted pueda verlo claramente en su espejo lateral en todo momento (generalmente cerca de la parte trasera, del lado del conductor)",
      explanation: "Un guía nunca debe pararse directamente detrás del vehículo fuera de la vista; debe situarse a un costado donde mantenga contacto visual constante por el espejo."
    },
    83: {
      question: "Si de repente pierde de vista a su guía en los espejos mientras retrocede, ¿qué debe hacer?",
      choices: [
        "Seguir retrocediendo despacio hasta que vuelva a aparecer",
        "Detenerse de inmediato hasta que pueda ver a su guía o comunicarse claramente de nuevo",
        "Mantener presionada la bocina y seguir retrocediendo"
      ],
      answerText: "Detenerse de inmediato hasta que pueda ver a su guía o comunicarse claramente de nuevo",
      explanation: "Si no puede ver a su guía, deténgase de inmediato para evitar un choque o una lesión."
    },
    84: {
      question: "¿Por qué es más seguro retroceder hacia un espacio desde el lado del conductor (retroceso del lado visible) que desde el lado del pasajero?",
      choices: [
        "Porque el volante gira con más facilidad",
        "Porque consume menos combustible",
        "Porque el conductor tiene una vista mucho más clara de la trayectoria y de la parte trasera usando la ventanilla y el espejo del lado del conductor que en el lado ciego del pasajero"
      ],
      answerText: "Porque el conductor tiene una vista mucho más clara de la trayectoria y de la parte trasera usando la ventanilla y el espejo del lado del conductor que en el lado ciego del pasajero",
      explanation: "Retroceder desde el lado visible (lado del conductor) reduce drásticamente los puntos ciegos en comparación con hacerlo desde el lado ciego (lado del pasajero)."
    },
    85: {
      question: "¿Cuál es el beneficio y la precaución al usar espejos laterales convexos?",
      choices: [
        "Ofrecen un campo de visión más amplio para reducir los puntos ciegos, pero los objetos parecen más pequeños y más lejanos de lo que realmente están",
        "Reemplazan por completo los espejos laterales planos sin necesidad de ajuste",
        "Hacen que los objetos se vean más grandes y más cercanos de lo que realmente están"
      ],
      answerText: "Ofrecen un campo de visión más amplio para reducir los puntos ciegos, pero los objetos parecen más pequeños y más lejanos de lo que realmente están",
      explanation: "Los espejos convexos ayudan a eliminar puntos ciegos, pero como distorsionan la distancia, compruébelos siempre junto con sus espejos planos."
    },
    86: {
      question: "¿Por qué debe bajar la ventanilla del conductor y apagar la radio mientras retrocede una casa rodante motorizada?",
      choices: [
        "Para ventilar la cabina",
        "Para poder escuchar claramente las advertencias en voz alta de su guía, bocinas o sonidos de raspado",
        "Para ver las luces traseras con más claridad"
      ],
      answerText: "Para poder escuchar claramente las advertencias en voz alta de su guía, bocinas o sonidos de raspado",
      explanation: "Eliminar el ruido interior y abrir la ventanilla le permite escuchar de inmediato cualquier advertencia mientras retrocede."
    },
    87: {
      question: "Antes de comenzar a retroceder una casa rodante motorizada, ¿qué debe acordar con su guía?",
      choices: [
        "A qué hora cenar",
        "Nada; simplemente adivinar lo que quiere decir",
        "Señales manuales claras y estándar (alto, girar a la izquierda, girar a la derecha, seguir retrocediendo), especialmente la señal de «alto»"
      ],
      answerText: "Señales manuales claras y estándar (alto, girar a la izquierda, girar a la derecha, seguir retrocediendo), especialmente la señal de «alto»",
      explanation: "Las señales manuales mal interpretadas entre el conductor y el guía son una causa común de accidentes al retroceder."
    },
    88: {
      question: "¿A qué velocidad debe retroceder una casa rodante motorizada de 45 pies en un sitio de campamento?",
      choices: [
        "Lo más despacio posible (a paso muy lento) y listo para frenar de inmediato",
        "A unas 15–20 mph para entrar rápido al sitio",
        "Acelerando el motor en ráfagas cortas"
      ],
      answerText: "Lo más despacio posible (a paso muy lento) y listo para frenar de inmediato",
      explanation: "Retroceder muy despacio le da tiempo para ajustar la dirección y detenerse antes de golpear cualquier obstáculo."
    },
    89: {
      question: "¿Qué áreas alrededor de una casa rodante motorizada se consideran puntos ciegos (zonas sin visibilidad o No-Zones)?",
      choices: [
        "Únicamente directamente delante del parabrisas",
        "Directamente detrás del vehículo, a lo largo de ambos costados debajo de los espejos e inmediatamente delante de la defensa delantera",
        "No existen puntos ciegos si el vehículo tiene cámara de reversa"
      ],
      answerText: "Directamente detrás del vehículo, a lo largo de ambos costados debajo de los espejos e inmediatamente delante de la defensa delantera",
      explanation: "Las casas rodantes motorizadas grandes tienen importantes zonas sin visibilidad adelante, atrás y a ambos costados, lo que exige vigilancia adicional ante peatones y vehículos pequeños."
    },
    90: {
      question: "¿Cómo deben ajustarse correctamente los espejos laterales planos de una casa rodante motorizada?",
      choices: [
        "De modo que el costado de la casa rodante motorizada ocupe la mitad del espejo",
        "De modo que se vea principalmente el cielo",
        "De modo que solo sea visible una pequeña franja del costado del vehículo (alrededor del 10–15%) como referencia, maximizando la vista de los carriles adyacentes y la parte trasera"
      ],
      answerText: "De modo que solo sea visible una pequeña franja del costado del vehículo (alrededor del 10–15%) como referencia, maximizando la vista de los carriles adyacentes y la parte trasera",
      explanation: "Mostrar solo el borde de la carrocería del RV brinda una referencia de distancia mientras dedica la mayor parte del espejo al tráfico de los carriles adyacentes."
    },
    91: {
      question: "Antes de bajar una pendiente larga y pronunciada en una casa rodante motorizada, ¿cómo debe prepararse en la cima de la cuesta?",
      choices: [
        "Reducir la velocidad y cambiar a una marcha baja antes de comenzar el descenso",
        "Esperar hasta que el vehículo tome velocidad a mitad de la bajada antes de bajar de marcha",
        "Poner la transmisión en Neutral para ahorrar combustible"
      ],
      answerText: "Reducir la velocidad y cambiar a una marcha baja antes de comenzar el descenso",
      explanation: "Seleccione siempre una marcha baja en la cima de la pendiente; una vez que aumenta la velocidad al bajar, reducir de marcha se vuelve difícil y puede dañar la transmisión."
    },
    92: {
      question: "¿Por qué nunca debe bajar una pendiente en Neutral (en punto muerto) con una casa rodante motorizada?",
      choices: [
        "Porque hace que el aire acondicionado deje de enfriar",
        "Porque pierde el frenado de motor, dejando toda la carga sobre los frenos de servicio y arriesgándose a la pérdida de eficacia o falla de los frenos",
        "Porque solo es ilegal por la noche"
      ],
      answerText: "Porque pierde el frenado de motor, dejando toda la carga sobre los frenos de servicio y arriesgándose a la pérdida de eficacia o falla de los frenos",
      explanation: "Bajar una cuesta en Neutral es ilegal y sumamente peligroso porque un vehículo recreativo pesado acelerará rápidamente y sobrecalentará los frenos."
    },
    93: {
      question: "¿Cuál es la regla general para elegir la marcha adecuada al descender una pendiente pronunciada?",
      choices: [
        "Usar siempre la marcha más alta",
        "Usar la misma marcha que los automóviles detrás de usted",
        "Generalmente usar la misma marcha que necesitaría para subir una pendiente de igual inclinación (o una marcha más baja)"
      ],
      answerText: "Generalmente usar la misma marcha que necesitaría para subir una pendiente de igual inclinación (o una marcha más baja)",
      explanation: "La regla estándar para vehículos pesados en pendientes descendentes es usar la misma marcha que se emplea para subir la cuesta, o una marcha más baja."
    },
    94: {
      question: "¿Cómo ayudan los dispositivos auxiliares de frenado, como un freno de escape o retardador de motor, en las pendientes descendentes?",
      choices: [
        "Utilizan la resistencia del motor para reducir la velocidad del vehículo, disminuyendo el uso de los frenos de servicio y evitando su sobrecalentamiento",
        "Aumentan la presión de aire de las llantas",
        "Aumentan la potencia del motor para rebasar"
      ],
      answerText: "Utilizan la resistencia del motor para reducir la velocidad del vehículo, disminuyendo el uso de los frenos de servicio y evitando su sobrecalentamiento",
      explanation: "Los frenos de motor y de escape ayudan a controlar la velocidad en bajada sin sobrecalentar los frenos de servicio, aunque deben apagarse en caminos muy resbalosos (hielo o nieve) para evitar derrapes."
    },
    95: {
      question: "¿Cuál es el propósito de una rampa de escape para camiones sin frenos (runaway truck ramp)?",
      choices: [
        "Un área panorámica de picnic y descanso",
        "Una rampa de emergencia rellena de grava o arena diseñada para desacelerar y detener con seguridad vehículos pesados cuyos frenos han fallado",
        "Una zona de vuelta en U en la autopista"
      ],
      answerText: "Una rampa de emergencia rellena de grava o arena diseñada para desacelerar y detener con seguridad vehículos pesados cuyos frenos han fallado",
      explanation: "Las rampas de escape están diseñadas para detener con seguridad vehículos sin frenos; nunca se estacione en ellas ni bloquee su entrada."
    },
    96: {
      question: "Si maneja una casa rodante motorizada lenta subiendo por una carretera montañosa de dos carriles y 5 o más vehículos se forman detrás de usted, ¿qué exige la ley de California?",
      choices: [
        "Seguir manejando normalmente e ignorar a los vehículos detrás de usted",
        "Detenerse en medio del carril para que los autos puedan rebasar cruzando la línea continua",
        "Desviarse a un área de desvío (turnout) designada siempre que sea seguro para dejar pasar a los vehículos detrás de usted"
      ],
      answerText: "Desviarse a un área de desvío (turnout) designada siempre que sea seguro para dejar pasar a los vehículos detrás de usted",
      explanation: "Según el Código de Vehículos de California (CVC 21656), un vehículo lento con 5 o más vehículos detrás en una carretera de dos carriles debe usar las áreas de desvío siempre que sea seguro."
    },
    97: {
      question: "Si el motor de su casa rodante motorizada comienza a sobrecalentarse al subir una pendiente pronunciada, ¿qué debe hacer?",
      choices: [
        "Orillarse con seguridad fuera del camino, dejar el motor en marcha mínima brevemente (o apagar el aire acondicionado y encender la calefacción para ayudar a disipar el calor) y nunca quitar la tapa del radiador mientras esté caliente",
        "Quitar de inmediato la tapa del radiador y verter agua fría",
        "Acelerar más el motor para que circule más rápido el refrigerante"
      ],
      answerText: "Orillarse con seguridad fuera del camino, dejar el motor en marcha mínima brevemente (o apagar el aire acondicionado y encender la calefacción para ayudar a disipar el calor) y nunca quitar la tapa del radiador mientras esté caliente",
      explanation: "Abrir la tapa de un radiador caliente puede liberar refrigerante hirviendo a presión y vapor, provocando quemaduras graves."
    },
    98: {
      question: "En una carretera de montaña muy angosta donde dos vehículos no pueden pasar a la vez, si su casa rodante motorizada va bajando y se encuentra con un vehículo que viene subiendo, ¿quién debe ceder el paso por lo general?",
      choices: [
        "El vehículo que va subiendo siempre debe retroceder",
        "Por lo general, el vehículo que va bajando debe ceder el paso al que va subiendo (a menos que el que sube esté mucho más cerca de un área de desvío), porque volver a arrancar cuesta arriba es más difícil",
        "Ambos vehículos deben detenerse y esperar hasta que el otro se rinda"
      ],
      answerText: "Por lo general, el vehículo que va bajando debe ceder el paso al que va subiendo (a menos que el que sube esté mucho más cerca de un área de desvío), porque volver a arrancar cuesta arriba es más difícil",
      explanation: "Un vehículo que sube corre un mayor riesgo de rodar hacia atrás al detenerse y volver a arrancar en una pendiente pronunciada, por lo que el tráfico que baja suele ceder el paso."
    },
    99: {
      question: "Si huele a quemado o ve humo saliendo de sus ruedas mientras desciende una pendiente, ¿qué debe hacer?",
      choices: [
        "Seguir manejando hasta el final de la bajada y revisar después",
        "Verter agua fría de inmediato sobre los cubos de las ruedas",
        "Orillarse en un lugar seguro de inmediato (o usar una rampa de escape si los frenos fallan) y dejar que los frenos se enfríen por completo antes de continuar"
      ],
      answerText: "Orillarse en un lugar seguro de inmediato (o usar una rampa de escape si los frenos fallan) y dejar que los frenos se enfríen por completo antes de continuar",
      explanation: "El olor a quemado o el humo indican frenos sobrecalentados a punto de fallar. Nunca vierta agua fría sobre frenos calientes, ya que puede agrietar los tambores o discos."
    },
    100: {
      question: "¿Qué significa una señal de advertencia de descenso que dice «6% Grade - 5 Miles» (Pendiente del 6% - 5 millas)?",
      choices: [
        "Una pendiente descendente continua del 6% se extiende durante las próximas 5 millas; reduzca la velocidad y cambie a una marcha baja",
        "El límite máximo de velocidad es de 65 mph",
        "Hay una gasolinera a 6 millas más adelante"
      ],
      answerText: "Una pendiente descendente continua del 6% se extiende durante las próximas 5 millas; reduzca la velocidad y cambie a una marcha baja",
      explanation: "Una pendiente del 6% durante 5 millas es pronunciada y larga para una casa rodante motorizada de 40 a 45 pies, por lo que requiere cambiar a una marcha baja antes de iniciar el descenso."
    },
    101: {
      question: "¿Por qué las casas rodantes motorizadas de 40 a 45 pies se ven mucho más afectadas por los vientos cruzados que los automóviles comunes?",
      choices: [
        "Porque las casas rodantes motorizadas tienen motores más pequeños",
        "Porque las casas rodantes motorizadas tienen costados grandes, altos y planos que actúan como una vela y atrapan fuertes ráfagas de viento",
        "Porque las casas rodantes motorizadas tienen más ruedas"
      ],
      answerText: "Porque las casas rodantes motorizadas tienen costados grandes, altos y planos que actúan como una vela y atrapan fuertes ráfagas de viento",
      explanation: "El perfil alto y largo de una casa rodante motorizada atrapa fácilmente los vientos cruzados, lo que puede empujar el vehículo fuera de su carril."
    },
    102: {
      question: "¿Dónde es más probable que ocurran vientos cruzados repentinos y fuertes mientras maneja una casa rodante motorizada?",
      choices: [
        "Dentro de estacionamientos subterráneos",
        "En vecindarios urbanos densos protegidos por edificios altos",
        "En puentes altos, salidas de túneles, pasos de montaña y zonas abiertas"
      ],
      answerText: "En puentes altos, salidas de túneles, pasos de montaña y zonas abiertas",
      explanation: "Salir de una barrera contra el viento como un túnel, o cruzar un puente expuesto o un paso de montaña, puede someter a la casa rodante motorizada a vientos cruzados repentinos y fuertes."
    },
    103: {
      question: "Cuando un tractocamión grande (de 18 ruedas) rebasa o se acerca a su casa rodante motorizada, ¿cómo se comporta la turbulencia de aire?",
      choices: [
        "La presión del aire primero empuja el frente de su casa rodante motorizada hacia afuera, seguida de una succión que la jala hacia el camión al pasar",
        "No ocurre ninguna fuerza de viento perceptible",
        "Hace que la casa rodante motorizada se detenga de inmediato"
      ],
      answerText: "La presión del aire primero empuja el frente de su casa rodante motorizada hacia afuera, seguida de una succión que la jala hacia el camión al pasar",
      explanation: "Mantenga ambas manos firmes en el volante, reduzca ligeramente la velocidad y manténgase un poco hacia el lado derecho de su carril para maximizar el espacio lateral."
    },
    104: {
      question: "Si las ráfagas de viento se vuelven tan intensas que no puede mantener con seguridad su casa rodante motorizada dentro de su carril, ¿qué debe hacer?",
      choices: [
        "Acelerar para salir de la zona de viento lo más rápido posible",
        "Reducir la velocidad con seguridad y estacionarse en un área segura alejada del tráfico, árboles y letreros grandes hasta que amaine el viento",
        "Abrir todas las ventanas para dejar pasar el viento"
      ],
      answerText: "Reducir la velocidad con seguridad y estacionarse en un área segura alejada del tráfico, árboles y letreros grandes hasta que amaine el viento",
      explanation: "Esperar a que pasen las ráfagas severas en un área segura (apuntando el frente contra el viento si es posible) es mucho más seguro que luchar contra vientos fuertes en la carretera."
    },
    105: {
      question: "¿Cuándo es más probable que ocurra el hidroplaneo (aquaplaning)?",
      choices: [
        "Al manejar a menos de 15 mph sobre pavimento seco",
        "Al estacionar sobre grava",
        "Al manejar demasiado rápido en caminos cubiertos de agua, haciendo que las llantas se monten sobre una película de agua y pierdan tracción"
      ],
      answerText: "Al manejar demasiado rápido en caminos cubiertos de agua, haciendo que las llantas se monten sobre una película de agua y pierdan tracción",
      explanation: "Los caminos están más resbalosos cuando recién comienza a llover y el agua se mezcla con aceite y polvo; reduzca la velocidad y evite frenar bruscamente."
    },
    106: {
      question: "Si su casa rodante motorizada comienza a hidroplanear bajo lluvia intensa, ¿qué debe hacer?",
      choices: [
        "Soltar suavemente el acelerador, mantener el volante recto y evitar frenar bruscamente hasta que las llantas recuperen tracción",
        "Pisar los frenos lo más fuerte posible",
        "Girar el volante bruscamente de izquierda a derecha"
      ],
      answerText: "Soltar suavemente el acelerador, mantener el volante recto y evitar frenar bruscamente hasta que las llantas recuperen tracción",
      explanation: "Frenar con fuerza o girar bruscamente el volante durante el hidroplaneo puede provocar un derrape o la pérdida de control."
    },
    107: {
      question: "Al manejar una casa rodante motorizada en neblina densa, ¿qué luces delanteras debe usar?",
      choices: [
        "Luces altas",
        "Luces bajas (y luces antiniebla, si está equipado)",
        "Apagar todas las luces delanteras y manejar continuamente con las luces intermitentes de emergencia encendidas"
      ],
      answerText: "Luces bajas (y luces antiniebla, si está equipado)",
      explanation: "Las luces altas se reflejan en las gotas de neblina y deslumbran sus ojos; las luces bajas iluminan mucho mejor la superficie del camino."
    },
    108: {
      question: "En condiciones de camino con nieve o hielo en California, ¿qué equipo puede exigir la ley para su casa rodante motorizada?",
      choices: [
        "Una luz roja intermitente en el techo",
        "Retirar los espejos laterales",
        "Instalar cadenas para llantas conforme a los requisitos publicados de control de cadenas de Caltrans"
      ],
      answerText: "Instalar cadenas para llantas conforme a los requisitos publicados de control de cadenas de Caltrans",
      explanation: "En las zonas nevadas de montaña de California, las casas rodantes motorizadas deben llevar e instalar cadenas para llantas según los controles R-1, R-2 o R-3 indicados."
    },
    109: {
      question: "¿Qué práctica se recomienda al manejar una casa rodante motorizada bajo lluvia intensa?",
      choices: [
        "Reducir la velocidad, duplicar la distancia de seguimiento y encender las luces delanteras",
        "Activar el control de crucero para mantener una velocidad constante",
        "Seguir muy de cerca detrás de un camión grande para resguardarse de la lluvia"
      ],
      answerText: "Reducir la velocidad, duplicar la distancia de seguimiento y encender las luces delanteras",
      explanation: "Nunca use el control de crucero en caminos mojados, congelados o nevados, ya que puede hacer que el vehículo acelere inesperadamente si las llantas pierden tracción."
    },
    110: {
      question: "¿Por qué los puentes y pasos elevados se congelan antes que las carreteras normales en clima frío?",
      choices: [
        "Porque están pavimentados con un tipo especial de asfalto",
        "Porque el aire frío circula tanto por encima como por debajo de la estructura del puente, haciendo que el hielo se forme antes",
        "Porque no tienen alumbrado público"
      ],
      answerText: "Porque el aire frío circula tanto por encima como por debajo de la estructura del puente, haciendo que el hielo se forme antes",
      explanation: "Esté muy atento al hielo negro en puentes y pasos elevados siempre que la temperatura se acerque al punto de congelación."
    },
    111: {
      question: "¿Cuál es la regla de distancia mínima segura de seguimiento para una casa rodante motorizada grande de 40 a 45 pies que circula a menos de 40 mph?",
      choices: [
        "1 segundo",
        "2 segundos, igual que un automóvil",
        "Al menos 1 segundo por cada 10 pies de longitud del vehículo (aproximadamente 4 a 5 segundos)"
      ],
      answerText: "Al menos 1 segundo por cada 10 pies de longitud del vehículo (aproximadamente 4 a 5 segundos)",
      explanation: "Un vehículo de 40 a 45 pies requiere al menos 4 a 5 segundos de distancia de seguimiento por debajo de 40 mph, más un segundo adicional al circular a más de 40 mph."
    },
    112: {
      question: "Al manejar una casa rodante motorizada de 45 pies a 55 mph en un camino seco, ¿qué distancia mínima de seguimiento debe mantener?",
      choices: [
        "Al menos 5 a 6 segundos o más",
        "2 segundos",
        "3 segundos"
      ],
      answerText: "Al menos 5 a 6 segundos o más",
      explanation: "Con 45 pies (4.5 a 5 segundos) más 1 segundo adicional por circular a más de 40 mph, mantenga al menos 5 a 6 segundos de distancia de seguimiento."
    },
    113: {
      question: "Al rebasar a un camión grande en una carretera con su casa rodante motorizada, ¿cuándo es seguro regresar a su carril original?",
      choices: [
        "Tan pronto como su defensa delantera pase 1 pie más allá de la defensa delantera del camión",
        "Cuando pueda ver claramente ambos faros delanteros del camión en su espejo lateral",
        "Cuando el camión le toque la bocina"
      ],
      answerText: "Cuando pueda ver claramente ambos faros delanteros del camión en su espejo lateral",
      explanation: "Ver ambos faros del vehículo rebasado en su espejo lateral confirma que existe un espacio seguro antes de volver al carril."
    },
    114: {
      question: "Cuando otro vehículo está rebasando a su casa rodante motorizada, ¿qué debe hacer?",
      choices: [
        "Acelerar para evitar que lo rebase",
        "Hacerle destellos con las luces altas",
        "Mantener una velocidad constante o reducirla ligeramente y mantenerse hacia el lado derecho de su carril para que pueda rebasar con seguridad"
      ],
      answerText: "Mantener una velocidad constante o reducirla ligeramente y mantenerse hacia el lado derecho de su carril para que pueda rebasar con seguridad",
      explanation: "Ayudar a los conductores que rebasan a completar su maniobra rápidamente reduce el riesgo de choques frontales o laterales."
    },
    115: {
      question: "¿Por qué es especialmente importante observar de 12 a 15 segundos hacia adelante (aproximadamente 1/4 de milla en carretera) para los conductores de casas rodantes motorizadas?",
      choices: [
        "Le permite detectar peligros con anticipación para reducir la velocidad o cambiar de carril suavemente, ya que los vehículos pesados necesitan largas distancias de frenado",
        "Para poder leer los anuncios de restaurantes",
        "Para ahorrar energía de los faros"
      ],
      answerText: "Le permite detectar peligros con anticipación para reducir la velocidad o cambiar de carril suavemente, ya que los vehículos pesados necesitan largas distancias de frenado",
      explanation: "Mirar de 12 a 15 segundos hacia adelante evita frenadas repentinas y maniobras bruscas en una casa rodante motorizada pesada."
    },
    116: {
      question: "¿Qué debe hacer antes de cambiar de carril en una carretera con una casa rodante motorizada de 45 pies?",
      choices: [
        "Dirigirse al siguiente carril de inmediato y luego encender la luz direccional",
        "Señalizar con mucha anticipación, revisar tanto los espejos planos como los convexos, verificar los puntos ciegos y moverse lenta y suavemente hacia el carril",
        "Tocar la bocina continuamente mientras cambia de carril"
      ],
      answerText: "Señalizar con mucha anticipación, revisar tanto los espejos planos como los convexos, verificar los puntos ciegos y moverse lenta y suavemente hacia el carril",
      explanation: "Una casa rodante motorizada de 45 pies necesita un espacio amplio en el carril contiguo y señalización anticipada para que los conductores cercanos conozcan sus intenciones."
    },
    117: {
      question: "¿Por qué es especialmente peligroso seguir demasiado cerca al vehículo de adelante (tailgating) cuando maneja una casa rodante motorizada?",
      choices: [
        "Hace que el aire acondicionado trabaje más",
        "Hace que las ruedas traseras giren más rápido",
        "Bloquea su vista hacia adelante y deja una distancia de frenado insuficiente si el vehículo de adelante frena de repente"
      ],
      answerText: "Bloquea su vista hacia adelante y deja una distancia de frenado insuficiente si el vehículo de adelante frena de repente",
      explanation: "Una casa rodante motorizada pesada necesita mucha más distancia para detenerse que un automóvil; seguir muy de cerca aumenta enormemente el riesgo de un choque trasero grave."
    },
    118: {
      question: "En una carretera de varios carriles con señales de «Slower Traffic Keep Right» (El tráfico más lento debe mantenerse a la derecha), ¿qué carril debe usar una casa rodante motorizada más lenta?",
      choices: [
        "El carril del extremo derecho",
        "Siempre el carril del extremo izquierdo",
        "Circulando sobre la línea divisoria de carriles"
      ],
      answerText: "El carril del extremo derecho",
      explanation: "Los vehículos más lentos y grandes deben permanecer en el carril derecho para que el tráfico más rápido pueda rebasar con seguridad por la izquierda."
    },
    119: {
      question: "Al acercarse a una zona de incorporación de autopista donde vehículos están acelerando desde una rampa de entrada, ¿qué debe hacer?",
      choices: [
        "Acelerar para cerrar el espacio y que no puedan entrar",
        "Si es seguro, cambiarse un carril a la izquierda para darles espacio, o ajustar su velocidad para que puedan incorporarse sin problemas",
        "Detenerse por completo en la autopista"
      ],
      answerText: "Si es seguro, cambiarse un carril a la izquierda para darles espacio, o ajustar su velocidad para que puedan incorporarse sin problemas",
      explanation: "Crear espacio para el tráfico que se incorpora ayuda a evitar choques laterales y frenadas bruscas en las rampas de entrada."
    },
    120: {
      question: "¿Por qué no puede manejar en un carril para vehículos compartidos (Carpool / HOV) si su casa rodante motorizada está remolcando un remolque?",
      choices: [
        "Porque el pavimento del carril HOV es demasiado blando",
        "Porque está prohibido usar faros en los carriles HOV",
        "Porque la ley de California restringe a los vehículos que remolcan remolques a los carriles derechos designados (y a un límite de 55 mph), prohibiéndoles el carril extremo izquierdo"
      ],
      answerText: "Porque la ley de California restringe a los vehículos que remolcan remolques a los carriles derechos designados (y a un límite de 55 mph), prohibiéndoles el carril extremo izquierdo",
      explanation: "En California, todo vehículo que remolque un remolque tiene un límite de 55 mph y debe circular en los carriles derechos designados, no en el carril extremo izquierdo ni en el carril HOV."
    },
    121: {
      question: "¿Cuál es el mejor momento para revisar la presión de aire de las llantas de su casa rodante motorizada?",
      choices: [
        "Cuando las llantas están frías, antes de manejar o después de haber estado estacionadas durante al menos 3 horas",
        "Inmediatamente después de manejar a velocidad de carretera durante 2 horas",
        "Mientras carga combustible a mitad de un viaje"
      ],
      answerText: "Cuando las llantas están frías, antes de manejar o después de haber estado estacionadas durante al menos 3 horas",
      explanation: "Manejar calienta las llantas y eleva temporalmente la presión del aire; las especificaciones de inflado del fabricante están indicadas para llantas frías."
    },
    122: {
      question: "Si una llanta delantera de su casa rodante motorizada se revienta repentinamente mientras maneja, ¿qué es lo primero que debe hacer?",
      choices: [
        "Pisar los frenos a fondo de inmediato",
        "Sujetar firmemente el volante para mantener el vehículo recto y soltar el acelerador para reducir la velocidad gradualmente",
        "Cambiar a Neutral y apagar el encendido de inmediato"
      ],
      answerText: "Sujetar firmemente el volante para mantener el vehículo recto y soltar el acelerador para reducir la velocidad gradualmente",
      explanation: "Frenar bruscamente durante un reventón de llanta delantera puede jalar violentamente la casa rodante motorizada hacia un lado y causar una volcadura; mantenga primero el control de la dirección y desacelere suavemente."
    },
    123: {
      question: "¿Cuál es el mayor peligro de manejar una casa rodante motorizada con llantas con poca presión de aire?",
      choices: [
        "El vehículo puede acelerar accidentalmente",
        "El aire acondicionado interior enfría demasiado",
        "La flexión excesiva de los costados de la llanta provoca una acumulación extrema de calor, lo que puede causar un reventón"
      ],
      answerText: "La flexión excesiva de los costados de la llanta provoca una acumulación extrema de calor, lo que puede causar un reventón",
      explanation: "La baja presión de aire es la causa número uno de reventones de llantas en vehículos recreativos debido a las cargas pesadas y la rápida acumulación de calor."
    },
    124: {
      question: "¿Cuál es la profundidad mínima segura del dibujo (banda de rodamiento) generalmente requerida para las llantas delanteras (de dirección) de una casa rodante motorizada grande?",
      choices: [
        "Al menos 4/32 de pulgada",
        "Al menos 1/32 de pulgada",
        "No se requiere ninguna profundidad de dibujo"
      ],
      answerText: "Al menos 4/32 de pulgada",
      explanation: "Las llantas delanteras de dirección son esenciales para el control y deben tener al menos 4/32 de pulgada de dibujo (y al menos 2/32 de pulgada en todas las demás llantas)."
    },
    125: {
      question: "En una casa rodante motorizada estacionada al aire libre bajo el sol durante largos periodos, ¿qué debe inspeccionar en las llantas aunque todavía tengan abundante dibujo?",
      choices: [
        "Solo el nombre de la marca de la llanta",
        "Grietas en los costados (resequedad o dry rot) y la antigüedad de la llanta usando el código de fecha DOT (semana/año)",
        "Qué tan brillante se ve el caucho"
      ],
      answerText: "Grietas en los costados (resequedad o dry rot) y la antigüedad de la llanta usando el código de fecha DOT (semana/año)",
      explanation: "Las llantas de RV suelen envejecer antes de que se desgaste el dibujo; reemplace las llantas después de 5 a 7 años según las recomendaciones del fabricante aunque el dibujo luzca bien."
    },
    126: {
      question: "Si nota rastros de óxido o virutas metálicas brillantes alrededor de las tuercas de las ruedas de una casa rodante motorizada, ¿qué podría indicar esto?",
      choices: [
        "Que las ruedas están limpias",
        "Que la presión de las llantas es ideal",
        "Que las tuercas pueden estar flojas y rozando contra el rin, lo que requiere inspección inmediata y apriete al par correcto"
      ],
      answerText: "Que las tuercas pueden estar flojas y rozando contra el rin, lo que requiere inspección inmediata y apriete al par correcto",
      explanation: "Las manchas de óxido alrededor de las tuercas son una señal clásica de tuercas flojas, lo que puede hacer que una rueda se desprenda mientras maneja."
    },
    127: {
      question: "En una casa rodante motorizada con ruedas traseras dobles, ¿qué revisión adicional debe hacer entre las llantas emparejadas?",
      choices: [
        "Asegurarse de que no haya piedras ni escombros atorados entre las llantas dobles y de que las llantas no se rocen entre sí",
        "Inflar la llanta interior a la mitad de la presión de la exterior",
        "Combinar diferentes tamaños de llantas en el mismo eje"
      ],
      answerText: "Asegurarse de que no haya piedras ni escombros atorados entre las llantas dobles y de que las llantas no se rocen entre sí",
      explanation: "Las piedras atoradas entre llantas dobles pueden salir disparadas y golpear a otros vehículos o dañar los costados y causar un reventón."
    },
    128: {
      question: "¿Por qué no deben usarse llantas renovadas o recubiertas (retreaded/recapped) en el eje delantero (de dirección) de una casa rodante motorizada?",
      choices: [
        "Porque son demasiado costosas",
        "Porque la separación de la banda de rodamiento a velocidad de carretera puede provocar la pérdida inmediata del control de la dirección",
        "Porque no caben en los rines delanteros"
      ],
      answerText: "Porque la separación de la banda de rodamiento a velocidad de carretera puede provocar la pérdida inmediata del control de la dirección",
      explanation: "Utilice siempre llantas nuevas con la clasificación de carga adecuada en el eje delantero de dirección para máxima seguridad y control."
    },
    129: {
      question: "Al estacionar una casa rodante motorizada en una pendiente para cambiar una llanta o realizar mantenimiento, ¿cómo debe colocar las calzas para las ruedas?",
      choices: [
        "Solo delante de las ruedas delanteras",
        "No se necesitan calzas si el freno de estacionamiento está puesto",
        "Tanto delante como detrás de las ruedas del lado opuesto al que se va a levantar con el gato para evitar que el vehículo ruede"
      ],
      answerText: "Tanto delante como detrás de las ruedas del lado opuesto al que se va a levantar con el gato para evitar que el vehículo ruede",
      explanation: "Colocar correctamente las calzas evita que la pesada casa rodante motorizada ruede y se caiga del gato durante las reparaciones."
    },
    130: {
      question: "Si se revienta una llanta de un par de ruedas traseras dobles y logra mantener el control, ¿qué debe hacer a continuación?",
      choices: [
        "Reducir la velocidad suavemente y orillarse con seguridad; nunca siga manejando con una llanta doble ponchada, ya que puede sobrecargar la llanta restante, arruinar el rin o iniciar un incendio",
        "Seguir manejando hasta su destino ya que la otra llanta sigue intacta",
        "Acelerar para llegar más rápido a la siguiente salida"
      ],
      answerText: "Reducir la velocidad suavemente y orillarse con seguridad; nunca siga manejando con una llanta doble ponchada, ya que puede sobrecargar la llanta restante, arruinar el rin o iniciar un incendio",
      explanation: "Manejar con una llanta doble desinflada duplica la carga sobre la llanta contigua y genera calor por fricción que puede provocar un incendio en la llanta."
    },
    131: {
      question: "Antes de entrar con una casa rodante motorizada a una gasolinera para cargar combustible, ¿qué debe hacer con el sistema de gas LP (propano)?",
      choices: [
        "Dejar la estufa de propano encendida normalmente",
        "Cerrar la válvula principal del tanque de gas LP y apagar todas las llamas piloto de los aparatos de gas",
        "Dejar el refrigerador funcionando en modo de propano en todo momento"
      ],
      answerText: "Cerrar la válvula principal del tanque de gas LP y apagar todas las llamas piloto de los aparatos de gas",
      explanation: "Las llamas piloto o encendedores de los aparatos de gas LP pueden encender los vapores de gasolina o combustible en la bomba y causar una explosión."
    },
    132: {
      question: "¿Qué regla de seguridad se aplica a los tanques de gas LP (propano) al abordar un transbordador (ferry) o cruzar ciertos túneles?",
      choices: [
        "Quitar el tanque de propano y dejarlo atrás",
        "Dejar abierta la válvula principal de propano",
        "Cerrar por completo la válvula principal del tanque de gas LP y verificar las restricciones, ya que algunos túneles y transbordadores prohíben vehículos con gas LP"
      ],
      answerText: "Cerrar por completo la válvula principal del tanque de gas LP y verificar las restricciones, ya que algunos túneles y transbordadores prohíben vehículos con gas LP",
      explanation: "Muchos túneles y transbordadores aplican normas estrictas sobre el gas LP para prevenir incendios o explosiones en espacios cerrados."
    },
    133: {
      question: "¿Cuál es la forma más segura de revisar si hay fugas en las líneas y conexiones de gas LP (propano)?",
      choices: [
        "Aplicar agua jabonosa en las conexiones y buscar burbujas",
        "Acercar un encendedor a las conexiones para ver si aparece una llama",
        "Oler cerca del tubo de escape"
      ],
      answerText: "Aplicar agua jabonosa en las conexiones y buscar burbujas",
      explanation: "Nunca use una llama abierta para detectar fugas de propano; utilice siempre una solución de agua con jabón o un detector de fugas aprobado."
    },
    134: {
      question: "Si huele a gas LP (propano, que tiene olor a huevo podrido) dentro de su casa rodante motorizada, ¿qué debe hacer de inmediato?",
      choices: [
        "Encender las luces interiores para buscar la fuga",
        "No tocar ningún interruptor eléctrico ni llamas; apagar todas las llamas abiertas, abrir puertas y ventanas, evacuar el vehículo y cerrar la válvula principal de propano",
        "Encender de inmediato el extractor eléctrico"
      ],
      answerText: "No tocar ningún interruptor eléctrico ni llamas; apagar todas las llamas abiertas, abrir puertas y ventanas, evacuar el vehículo y cerrar la válvula principal de propano",
      explanation: "Accionar cualquier interruptor eléctrico o ventilador puede producir una chispa que encienda el gas propano acumulado."
    },
    135: {
      question: "¿Cuáles son las características del gas monóxido de carbono (CO) y por qué es tan peligroso?",
      choices: [
        "Es de color negro y tiene un olor fuerte y penetrante",
        "Es inofensivo para los seres humanos",
        "Es incoloro, inodoro e insípido, y puede causar pérdida del conocimiento o la muerte sin previo aviso"
      ],
      answerText: "Es incoloro, inodoro e insípido, y puede causar pérdida del conocimiento o la muerte sin previo aviso",
      explanation: "El monóxido de carbono es producido por los gases de escape del motor, generadores y aparatos que queman combustible; mantenga siempre un detector de CO en buen estado dentro del RV."
    },
    136: {
      question: "¿Qué situación crea un riesgo grave de intoxicación por monóxido de carbono dentro de una casa rodante motorizada?",
      choices: [
        "Hacer funcionar un generador mientras está estacionado muy cerca de otro vehículo o cerca de ventanas y rejillas de ventilación abiertas",
        "Instalar un detector de CO con baterías nuevas",
        "Inspeccionar el sistema de escape regularmente"
      ],
      answerText: "Hacer funcionar un generador mientras está estacionado muy cerca de otro vehículo o cerca de ventanas y rejillas de ventilación abiertas",
      explanation: "Los gases de escape de un generador o de un vehículo cercano pueden entrar fácilmente por ventanas abiertas, rejillas de ventilación o aberturas de la cabina."
    },
    137: {
      question: "Si suena la alarma del detector de monóxido de carbono (CO) dentro de su casa rodante motorizada, ¿qué debe hacer?",
      choices: [
        "Quitar las baterías del detector y volver a dormir",
        "Abrir puertas y ventanas, evacuar a todos de inmediato al aire libre y apagar el motor, el generador y todos los aparatos de gas",
        "Subir el aire acondicionado y cerrar las ventanas"
      ],
      answerText: "Abrir puertas y ventanas, evacuar a todos de inmediato al aire libre y apagar el motor, el generador y todos los aparatos de gas",
      explanation: "Nunca ignore una alarma de CO; busque atención médica inmediata si alguien presenta dolor de cabeza, náuseas o mareos."
    },
    138: {
      question: "¿Cómo deben almacenarse y transportarse los cilindros portátiles de gas LP (propano)?",
      choices: [
        "Acostados debajo de un asiento dentro del área habitable",
        "Sin asegurar sobre el techo",
        "En posición vertical y firmemente sujetos en un compartimento exterior ventilado hacia afuera; nunca dentro del compartimento cerrado de pasajeros"
      ],
      answerText: "En posición vertical y firmemente sujetos en un compartimento exterior ventilado hacia afuera; nunca dentro del compartimento cerrado de pasajeros",
      explanation: "El propano es más pesado que el aire y se acumula al nivel del piso si hay una fuga, por lo que los cilindros deben mantenerse verticales en un compartimento con ventilación exterior."
    },
    139: {
      question: "¿Qué tipo de extintor de incendios debe llevarse siempre listo para usar en una casa rodante motorizada?",
      choices: [
        "Un extintor Clase ABC (clasificado para combustibles comunes, líquidos inflamables e incendios eléctricos)",
        "Una sola cubeta de agua",
        "Un extintor caducado"
      ],
      answerText: "Un extintor Clase ABC (clasificado para combustibles comunes, líquidos inflamables e incendios eléctricos)",
      explanation: "Un extintor Clase ABC cubre todos los tipos comunes de incendios en vehículos recreativos y debe montarse en un lugar de fácil acceso cerca de la salida."
    },
    140: {
      question: "¿Debe utilizar una estufa de propano o un calentador de llama abierta mientras la casa rodante motorizada está en movimiento en la carretera?",
      choices: [
        "Sí, siempre que alguien lo esté vigilando",
        "No, nunca; las vibraciones y las frenadas pueden provocar incendios o fugas de gas",
        "Sí, siempre que maneje a menos de 45 mph"
      ],
      answerText: "No, nunca; las vibraciones y las frenadas pueden provocar incendios o fugas de gas",
      explanation: "Por seguridad, cierre las válvulas de gas LP y apague todos los aparatos de llama abierta siempre que la casa rodante motorizada esté en movimiento."
    },
    141: {
      question: "¿Cuál es el propósito principal de una inspección visual alrededor del vehículo antes del viaje?",
      choices: [
        "Pulir el exterior del vehículo recreativo",
        "Pasar el tiempo mientras espera a los pasajeros",
        "Detectar defectos de seguridad (llantas, frenos, luces, cables, seguros sueltos) antes de que provoquen un accidente o una avería en el camino"
      ],
      answerText: "Detectar defectos de seguridad (llantas, frenos, luces, cables, seguros sueltos) antes de que provoquen un accidente o una avería en el camino",
      explanation: "Una inspección minuciosa previa al viaje es la forma más eficaz de prevenir fallas mecánicas y choques."
    },
    142: {
      question: "¿Qué elementos debe verificar que estén desconectados y guardados antes de salir de un campamento con su casa rodante motorizada?",
      choices: [
        "Cable de corriente eléctrica exterior, manguera de agua dulce, manguera de drenaje, antena de TV, escalones de entrada y gatos niveladores",
        "Únicamente la placa de matrícula",
        "Únicamente el tapete de bienvenida"
      ],
      answerText: "Cable de corriente eléctrica exterior, manguera de agua dulce, manguera de drenaje, antena de TV, escalones de entrada y gatos niveladores",
      explanation: "Olvidar desconectar la corriente exterior, las mangueras de agua o drenaje, o no retraer los gatos niveladores es uno de los percances más frecuentes en vehículos recreativos."
    },
    143: {
      question: "¿Qué luces exteriores de una casa rodante motorizada deben revisarse antes de manejar?",
      choices: [
        "Únicamente los faros delanteros",
        "Luces delanteras altas y bajas, direccionales, luces de freno, luces intermitentes de emergencia, luces de reversa y luces de posición/delimitadoras",
        "Únicamente las luces interiores del baño"
      ],
      answerText: "Luces delanteras altas y bajas, direccionales, luces de freno, luces intermitentes de emergencia, luces de reversa y luces de posición/delimitadoras",
      explanation: "Los vehículos de más de 80 pulgadas de ancho deben contar con luces de posición y delimitadoras en funcionamiento para que otros conductores puedan calcular el tamaño del RV en la oscuridad."
    },
    144: {
      question: "¿Qué equipo de advertencia de emergencia debe llevarse siempre en una casa rodante motorizada grande?",
      choices: [
        "Una bandera blanca",
        "Una linterna sin baterías",
        "Tres triángulos reflectantes de advertencia, una linterna que funcione, calzas para las ruedas y un botiquín de primeros auxilios"
      ],
      answerText: "Tres triángulos reflectantes de advertencia, una linterna que funcione, calzas para las ruedas y un botiquín de primeros auxilios",
      explanation: "Tres triángulos reflectantes son esenciales para advertir al tráfico que se aproxima si su casa rodante motorizada sufre una avería a un costado del camino."
    },
    145: {
      question: "¿Qué debe buscar al inspeccionar debajo de la casa rodante motorizada antes de un viaje?",
      choices: [
        "Fugas de aceite de motor, líquido de transmisión, refrigerante o charcos de agua, así como piezas flojas de la suspensión o del sistema de escape",
        "El color del pavimento",
        "No hay necesidad de mirar debajo del vehículo"
      ],
      answerText: "Fugas de aceite de motor, líquido de transmisión, refrigerante o charcos de agua, así como piezas flojas de la suspensión o del sistema de escape",
      explanation: "Detectar fugas de líquidos o piezas colgando antes de manejar ayuda a evitar daños graves al motor, la transmisión o el chasis en la carretera."
    },
    146: {
      question: "¿Cómo deben revisarse las puertas de los compartimentos exteriores de almacenamiento y las puertas de acceso al motor antes de manejar?",
      choices: [
        "Dejándolas ligeramente entreabiertas para ventilación",
        "Completamente cerradas y aseguradas con pestillo o llave en cada compartimento",
        "No hace falta revisarlas porque los imanes las mantienen cerradas"
      ],
      answerText: "Completamente cerradas y aseguradas con pestillo o llave en cada compartimento",
      explanation: "Una puerta de compartimento mal asegurada puede abrirse a velocidad de carretera, golpeando vehículos cercanos o regando carga sobre el camino."
    },
    147: {
      question: "¿En qué condición deben estar los limpiaparabrisas y el líquido limpiador antes de iniciar un viaje?",
      choices: [
        "Revisados únicamente durante la temporada de lluvias",
        "Siempre se puede usar agua común mezclada con jabón para trastes en invierno",
        "Las escobillas sin daños y limpiando bien, con el depósito de líquido lleno (usando líquido anticongelante en zonas frías)"
      ],
      answerText: "Las escobillas sin daños y limpiando bien, con el depósito de líquido lleno (usando líquido anticongelante en zonas frías)",
      explanation: "Una visibilidad clara a través del gran parabrisas de una casa rodante motorizada es fundamental en cualquier condición climática."
    },
    148: {
      question: "Si su casa rodante motorizada cuenta con secciones extensibles (slide-outs), ¿qué debe hacer antes de mover el vehículo?",
      choices: [
        "Retraer completamente todas las secciones extensibles y confirmar que queden bien aseguradas en su lugar cada vez",
        "Puede manejar con las secciones extendidas siempre que la velocidad sea menor a 25 mph",
        "Retraer únicamente la sección extensible del lado del conductor"
      ],
      answerText: "Retraer completamente todas las secciones extensibles y confirmar que queden bien aseguradas en su lugar cada vez",
      explanation: "Nunca mueva una casa rodante motorizada con las secciones extensibles afuera; el vehículo excederá los límites legales de ancho y golpeará objetos a la orilla del camino."
    },
    149: {
      question: "¿Cuál es la cantidad máxima normal de juego libre del volante en una casa rodante motorizada?",
      choices: [
        "Media vuelta completa antes de que las ruedas comiencen a moverse",
        "No más de unas 2 pulgadas (o 10 grados) en el borde del volante",
        "Una vuelta completa"
      ],
      answerText: "No más de unas 2 pulgadas (o 10 grados) en el borde del volante",
      explanation: "Un juego excesivo en la dirección indica componentes desgastados o flojos que deben repararse antes de manejar."
    },
    150: {
      question: "¿Qué deben hacer los pasajeros dentro de una casa rodante motorizada mientras el vehículo está en movimiento en el camino?",
      choices: [
        "Caminar libremente o cocinar comidas según deseen",
        "Dormir en la cama trasera sin usar cinturón de seguridad",
        "Permanecer sentados en asientos designados equipados con cinturones de seguridad y llevar puesto el cinturón según lo exige la ley"
      ],
      answerText: "Permanecer sentados en asientos designados equipados con cinturones de seguridad y llevar puesto el cinturón según lo exige la ley",
      explanation: "Caminar o recostarse sin cinturón mientras la casa rodante motorizada está en movimiento es sumamente peligroso durante una frenada brusca o un choque."
    },
    151: {
      question: "¿Cuál es la Clasificación de Peso Bruto Vehicular (GVWR) máxima de un automóvil o remolque que el titular de una licencia Clase B no comercial puede remolcar detrás de una casa rodante motorizada?",
      choices: [
        "10,000 libras de GVWR o menos",
        "20,000 libras de GVWR o menos",
        "Peso ilimitado"
      ],
      answerText: "10,000 libras de GVWR o menos",
      explanation: "Una licencia Clase B no comercial permite remolcar un solo vehículo o remolque con un GVWR de 10,000 libras o menos."
    },
    152: {
      question: "¿Cómo deben conectarse correctamente las cadenas de seguridad entre una casa rodante motorizada y un remolque o barra de remolque?",
      choices: [
        "Conectadas rectas y paralelas, colgando tan bajo que arrastren en el pavimento",
        "Cruzadas en forma de «X» debajo de la lanza del remolque para sostenerla y evitar que toque el suelo si el enganche se desconecta",
        "Conectadas con una sola cadena únicamente del lado derecho"
      ],
      answerText: "Cruzadas en forma de «X» debajo de la lanza del remolque para sostenerla y evitar que toque el suelo si el enganche se desconecta",
      explanation: "Cruzar las cadenas de seguridad debajo de la lanza forma una cuna que la sostiene y evita que se clave en el pavimento si el acoplador se separa."
    },
    153: {
      question: "¿Cuál es la función del cable del interruptor de desconexión de emergencia (breakaway) de un remolque?",
      choices: [
        "Encender los faros delanteros del remolque",
        "Destrabar las puertas del remolque",
        "Activar y bloquear automáticamente los frenos del remolque si este se separa de la casa rodante motorizada mientras maneja"
      ],
      answerText: "Activar y bloquear automáticamente los frenos del remolque si este se separa de la casa rodante motorizada mientras maneja",
      explanation: "Sujete el cable breakaway directamente al bastidor de la casa rodante motorizada (no a las cadenas de seguridad) para que jale el pasador y aplique los frenos del remolque si ocurre una separación."
    },
    154: {
      question: "En California, ¿a partir de qué peso bruto se exige que un remolque tenga sus propios frenos en funcionamiento?",
      choices: [
        "Más de 1,500 libras de peso bruto",
        "Solo más de 10,000 libras",
        "Nunca se exige que los remolques tengan frenos"
      ],
      answerText: "Más de 1,500 libras de peso bruto",
      explanation: "Según el Código de Vehículos de California (CVC 26303), todo remolque con un peso bruto superior a 1,500 libras debe estar equipado con frenos de remolque en buen funcionamiento."
    },
    155: {
      question: "Al remolcar un automóvil de pasajeros con las cuatro ruedas en el suelo (flat-towing) detrás de una casa rodante motorizada mediante una barra de remolque, ¿se puede retroceder?",
      choices: [
        "Sí, puede retroceder largas distancias igual que un automóvil normal",
        "No, no debe retroceder porque las ruedas delanteras del automóvil remolcado pueden doblarse bruscamente (efecto tijera) y dañar gravemente la barra de remolque o la defensa",
        "Sí, solo al girar hacia la izquierda"
      ],
      answerText: "No, no debe retroceder porque las ruedas delanteras del automóvil remolcado pueden doblarse bruscamente (efecto tijera) y dañar gravemente la barra de remolque o la defensa",
      explanation: "Nunca retroceda mientras remolca un vehículo con las cuatro ruedas en el suelo mediante una barra de remolque; si necesita retroceder, desconecte primero el vehículo remolcado."
    },
    156: {
      question: "Para un remolque estándar, ¿qué porcentaje aproximado del peso total del remolque debe recaer sobre la bola de enganche (peso sobre la lanza o tongue weight)?",
      choices: [
        "1–2%",
        "40–50%",
        "10–15% del peso total del remolque"
      ],
      answerText: "10–15% del peso total del remolque",
      explanation: "Muy poco peso sobre la lanza vuelve inestable al remolque y lo hace propenso a un peligroso balanceo a velocidades de carretera."
    },
    157: {
      question: "Si un remolque que está remolcando comienza a balancearse violentamente de lado a lado (balanceo del remolque), ¿qué debe hacer?",
      choices: [
        "Soltar el acelerador, mantener el volante recto y aplicar manualmente el controlador de frenos del remolque para desacelerarlo y enderezarlo (no pise a fondo el freno de pie de la casa rodante motorizada ni acelere)",
        "Girar el volante bruscamente en contra del balanceo",
        "Acelerar con fuerza para enderezar el remolque"
      ],
      answerText: "Soltar el acelerador, mantener el volante recto y aplicar manualmente el controlador de frenos del remolque para desacelerarlo y enderezarlo (no pise a fondo el freno de pie de la casa rodante motorizada ni acelere)",
      explanation: "Aplicar los frenos del remolque de manera independiente crea una tensión suave que alinea nuevamente el remolque y detiene el balanceo."
    },
    158: {
      question: "Después de enganchar un remolque o vehículo remolcado a su casa rodante motorizada, ¿qué luces de la unidad remolcada debe inspeccionar antes de manejar?",
      choices: [
        "Únicamente las luces interiores del techo",
        "Luces traseras, luces de freno, direccionales izquierda y derecha, y luces intermitentes de emergencia, verificando que todas funcionen sincronizadas con la casa rodante motorizada",
        "No hace falta revisarlas porque la casa rodante motorizada las cubre"
      ],
      answerText: "Luces traseras, luces de freno, direccionales izquierda y derecha, y luces intermitentes de emergencia, verificando que todas funcionen sincronizadas con la casa rodante motorizada",
      explanation: "Todas las luces traseras de señalización y freno del vehículo o remolque remolcado deben funcionar correctamente para que los conductores que vienen detrás conozcan sus intenciones."
    },
    159: {
      question: "Antes de remolcar un automóvil personal con las cuatro ruedas en el suelo detrás de una casa rodante motorizada, ¿qué debe revisar en el manual del propietario del automóvil remolcado?",
      choices: [
        "El color de la tapicería del automóvil",
        "El tamaño de la pantalla del tablero",
        "Si el fabricante aprueba el remolque con las cuatro ruedas en el suelo y el procedimiento exacto para configurar la transmisión y el volante (por ejemplo, Neutral/Accesorios)"
      ],
      answerText: "Si el fabricante aprueba el remolque con las cuatro ruedas en el suelo y el procedimiento exacto para configurar la transmisión y el volante (por ejemplo, Neutral/Accesorios)",
      explanation: "Muchos vehículos con transmisión automática o tracción en las cuatro ruedas no pueden remolcarse con las cuatro ruedas en el suelo sin dañar la transmisión y requieren una plataforma rodante (tow dolly) o un remolque."
    },
    160: {
      question: "¿Cuánta holgura deben tener las cadenas de seguridad conectadas correctamente?",
      choices: [
        "Suficiente holgura para permitir giros cerrados completos sin tensarse ni trabarse, pero lo bastante cortas para que nunca arrastren en el camino",
        "Completamente tensas para que el remolque no pueda girar",
        "Lo suficientemente largas para arrastrar por el pavimento y producir chispas"
      ],
      answerText: "Suficiente holgura para permitir giros cerrados completos sin tensarse ni trabarse, pero lo bastante cortas para que nunca arrastren en el camino",
      explanation: "Las cadenas demasiado largas se raspan y desgastan en el pavimento, mientras que las demasiado cortas se traban en giros cerrados."
    },
    161: {
      question: "¿Cuál es el límite máximo legal de velocidad en California para una casa rodante motorizada que remolca un remolque u otro vehículo en una carretera?",
      choices: [
        "65 mph",
        "55 mph",
        "70 mph"
      ],
      answerText: "55 mph",
      explanation: "El Código de Vehículos de California (CVC 22406) establece un límite máximo de velocidad de 55 mph para cualquier vehículo que remolque un remolque u otro vehículo, incluso cuando se indiquen límites mayores."
    },
    162: {
      question: "Según la ley de California «Move Over / Slow Down» (Cámbiate de carril o reduce la velocidad), al acercarse a un vehículo policial, camión de bomberos, ambulancia o vehículo de Caltrans o grúa detenido con luces intermitentes a un costado del camino, ¿qué debe hacer?",
      choices: [
        "Continuar a la misma velocidad en el carril junto al acotamiento",
        "Tocar la bocina como saludo y acelerar al pasar",
        "Cambiarse un carril alejándose del vehículo detenido si es seguro, o reducir la velocidad a una velocidad segura si no puede cambiar de carril"
      ],
      answerText: "Cambiarse un carril alejándose del vehículo detenido si es seguro, o reducir la velocidad a una velocidad segura si no puede cambiar de carril",
      explanation: "La ley Move Over protege al personal de emergencias, operadores de grúas y trabajadores viales contra choques en el acotamiento."
    },
    163: {
      question: "Al acercarse a un cruce ferroviario sin barreras ni luces en una casa rodante motorizada de 45 pies, ¿qué precaución especial debe tomar?",
      choices: [
        "Reducir la velocidad, mirar a ambos lados, escuchar si vienen trenes y asegurarse de que haya suficiente espacio al otro lado para que toda su casa rodante motorizada de 45 pies libre las vías antes de cruzar",
        "Seguir muy de cerca al automóvil que va delante de usted al cruzar las vías",
        "Detenerse directamente sobre las vías si el tráfico adelante está detenido en un semáforo en rojo"
      ],
      answerText: "Reducir la velocidad, mirar a ambos lados, escuchar si vienen trenes y asegurarse de que haya suficiente espacio al otro lado para que toda su casa rodante motorizada de 45 pies libre las vías antes de cruzar",
      explanation: "Nunca entre en un cruce ferroviario a menos que todo su vehículo de 45 pies pueda librar por completo las vías, y tenga cuidado con cruces elevados donde podría atascarse la parte inferior."
    },
    164: {
      question: "Al acercarse a un autobús escolar detenido con luces rojas intermitentes en una carretera sin división central, ¿qué debe hacer el conductor de una casa rodante motorizada?",
      choices: [
        "Reducir la velocidad a 25 mph y pasar con cuidado",
        "Detenerse por completo en ambas direcciones y esperar hasta que las luces rojas intermitentes se apaguen y el autobús avance o los niños estén fuera de peligro",
        "Rebasar al autobús por el lado izquierdo"
      ],
      answerText: "Detenerse por completo en ambas direcciones y esperar hasta que las luces rojas intermitentes se apaguen y el autobús avance o los niños estén fuera de peligro",
      explanation: "No detenerse ante un autobús escolar con luces rojas intermitentes es una infracción grave que conlleva multas elevadas en California."
    },
    165: {
      question: "¿Cuál es la ley de California respecto al uso del teléfono celular mientras maneja una casa rodante motorizada?",
      choices: [
        "Se permite hacer llamadas sosteniendo el teléfono si el vehículo mide más de 40 pies",
        "Se permite enviar mensajes de texto mientras está detenido en semáforos en rojo",
        "Está estrictamente prohibido sostener un teléfono celular para llamar o enviar mensajes de texto; solo se permite el uso con manos libres"
      ],
      answerText: "Está estrictamente prohibido sostener un teléfono celular para llamar o enviar mensajes de texto; solo se permite el uso con manos libres",
      explanation: "La ley de California prohíbe sostener u operar un teléfono celular con la mano mientras maneja, incluso cuando está detenido en un semáforo en rojo."
    },
    166: {
      question: "¿A partir de qué concentración de alcohol en la sangre (BAC) se considera legalmente que un conductor no comercial de 21 años o más maneja bajo la influencia (DUI) en California?",
      choices: [
        "0.08% o más",
        "0.15% o más",
        "0.20% o más"
      ],
      answerText: "0.08% o más",
      explanation: "Para conductores no comerciales de 21 años o más, un nivel de BAC de 0.08% o superior es DUI ilegal (y aun por debajo de 0.08% puede ser arrestado si su capacidad para manejar está afectada)."
    },
    167: {
      question: "En una autopista de California con 4 o más carriles en la misma dirección, ¿qué carriles puede usar legalmente una casa rodante motorizada que remolca un remolque (límite de 55 mph)?",
      choices: [
        "El carril extremo izquierdo para rebasar a todo el tráfico",
        "Principalmente el carril extremo derecho y el siguiente carril hacia la izquierda al rebasar",
        "Cualquier carril libremente"
      ],
      answerText: "Principalmente el carril extremo derecho y el siguiente carril hacia la izquierda al rebasar",
      explanation: "Los vehículos sujetos al límite de 55 mph por remolcar deben mantenerse en el carril extremo derecho, usando únicamente el segundo carril desde la derecha para rebasar en autopistas de 4 o más carriles en un sentido."
    },
    168: {
      question: "Si su casa rodante motorizada choca con un vehículo estacionado sin ocupantes y no puede localizar al propietario, ¿qué debe hacer?",
      choices: [
        "Irse si el rasguño es menor",
        "Esperar 5 minutos y luego marcharse",
        "Dejar una nota escrita en un lugar visible del vehículo con su nombre, dirección, número de teléfono y detalles de lo sucedido, y reportarlo a la policía o a la CHP"
      ],
      answerText: "Dejar una nota escrita en un lugar visible del vehículo con su nombre, dirección, número de teléfono y detalles de lo sucedido, y reportarlo a la policía o a la CHP",
      explanation: "Abandonar el lugar sin proporcionar su información y reportar el incidente es un delito penal de fuga (hit-and-run), incluso en contactos menores con un auto estacionado."
    },
    169: {
      question: "Al manejar una casa rodante motorizada por una zona de obras viales cuando hay trabajadores presentes, ¿cómo se ven afectadas las multas por exceso de velocidad?",
      choices: [
        "Las multas se duplican",
        "Las multas se reducen a la mitad",
        "No se aplican sanciones adicionales"
      ],
      answerText: "Las multas se duplican",
      explanation: "Las zonas de obras tienen carriles angostos y trabajadores cerca del tráfico; las multas se duplican para hacer cumplir velocidades menores y mayor precaución."
    },
    170: {
      question: "Si su casa rodante motorizada se ve involucrada en un choque en California que cause lesiones, muerte o daños materiales superiores a $1,000, ¿qué formulario del DMV debe presentar dentro de los 10 días?",
      choices: [
        "Formulario DL 546A",
        "Formulario SR-1 (Informe de Accidente de Tránsito Ocurrido en California)",
        "Formulario REG 156"
      ],
      answerText: "Formulario SR-1 (Informe de Accidente de Tránsito Ocurrido en California)",
      explanation: "La ley de California exige presentar el Formulario SR-1 ante el DMV dentro de los 10 días posteriores a cualquier choque que cumpla esos criterios, sin importar quién tuvo la culpa."
    },
    171: {
      question: "Si el motor de su casa rodante motorizada se apaga o sufre una avería en una carretera, ¿qué es lo primero que debe hacer?",
      choices: [
        "Encender las luces intermitentes de emergencia y dirigirse hacia el acotamiento derecho lo más alejado posible de los carriles de circulación con seguridad",
        "Dejar el vehículo en medio del carril de circulación y alejarse caminando",
        "Bajarse de inmediato al carril de circulación para hacer señas al tráfico"
      ],
      answerText: "Encender las luces intermitentes de emergencia y dirigirse hacia el acotamiento derecho lo más alejado posible de los carriles de circulación con seguridad",
      explanation: "Active de inmediato sus luces intermitentes de emergencia y saque por completo la casa rodante motorizada de la calzada hacia el acotamiento derecho si es posible."
    },
    172: {
      question: "Cuando su casa rodante motorizada queda averiada en el acotamiento de una carretera de dos carriles y doble sentido, ¿dónde debe colocar sus tres triángulos reflectantes de advertencia?",
      choices: [
        "Los tres juntos a 1 pie detrás de la casa rodante motorizada",
        "Uno a 10 pies detrás del vehículo, uno a 100 pies detrás del vehículo y uno a 100 pies delante del vehículo (para advertir al tráfico que viene de frente)",
        "A una milla de distancia del vehículo"
      ],
      answerText: "Uno a 10 pies detrás del vehículo, uno a 100 pies detrás del vehículo y uno a 100 pies delante del vehículo (para advertir al tráfico que viene de frente)",
      explanation: "En una carretera de dos carriles sin división central, coloque los triángulos tanto detrás como delante del vehículo: a 10 pies atrás, 100 pies atrás y 100 pies adelante."
    },
    173: {
      question: "Cuando su casa rodante motorizada queda averiada en el acotamiento de una carretera de un solo sentido o una autopista dividida, ¿dónde debe colocar sus tres triángulos reflectantes de advertencia?",
      choices: [
        "Los tres delante del vehículo",
        "Únicamente junto a la puerta del conductor",
        "Detrás del vehículo a 10 pies, 100 pies y 200 pies mirando hacia el tráfico que se aproxima"
      ],
      answerText: "Detrás del vehículo a 10 pies, 100 pies y 200 pies mirando hacia el tráfico que se aproxima",
      explanation: "En una carretera de un solo sentido o autopista dividida, coloque los tres triángulos de advertencia detrás del vehículo a 10, 100 y 200 pies en dirección al tráfico que se acerca."
    },
    174: {
      question: "Mientras camina para colocar los triángulos reflectantes de advertencia al costado del camino, ¿cómo debe sostenerlos para su propia seguridad?",
      choices: [
        "Sostener los triángulos frente a usted, entre su cuerpo y el tráfico que viene, mientras camina por el acotamiento mirando de frente al tráfico",
        "Caminar de espaldas al tráfico que se aproxima mirando hacia abajo",
        "Correr de un lado a otro cruzando los carriles de tráfico"
      ],
      answerText: "Sostener los triángulos frente a usted, entre su cuerpo y el tráfico que viene, mientras camina por el acotamiento mirando de frente al tráfico",
      explanation: "Sostener el triángulo frente a usted y mirar de frente al tráfico aumenta su visibilidad y le permite reaccionar si algún vehículo se desvía hacia el acotamiento."
    },
    175: {
      question: "Si se inicia un incendio en el compartimento del motor de su casa rodante motorizada, ¿por qué debe evitar abrir el cofre de par en par de inmediato?",
      choices: [
        "Porque el cofre es demasiado pesado",
        "Porque abrir el cofre por completo permite la entrada súbita de oxígeno que alimenta las llamas, haciendo que el fuego se avive rápidamente",
        "Porque descargará la batería"
      ],
      answerText: "Porque abrir el cofre por completo permite la entrada súbita de oxígeno que alimenta las llamas, haciendo que el fuego se avive rápidamente",
      explanation: "Apague el motor, evacue a los pasajeros lejos del vehículo con seguridad y solo entreabra ligeramente el cofre (o apunte por el hueco de la rueda o las rejillas) si usa un extintor."
    },
    176: {
      question: "Si las ruedas derechas de su casa rodante motorizada se salen del pavimento hacia un acotamiento de tierra más bajo, ¿cómo debe regresar a la calzada?",
      choices: [
        "Dar un volantazo brusco hacia la izquierda de inmediato a velocidad de carretera",
        "Bloquear los frenos",
        "Sujetar firmemente el volante, soltar el acelerador para reducir considerablemente la velocidad (alrededor de 15–20 mph) y girar suavemente de regreso al pavimento cuando el tráfico esté despejado"
      ],
      answerText: "Sujetar firmemente el volante, soltar el acelerador para reducir considerablemente la velocidad (alrededor de 15–20 mph) y girar suavemente de regreso al pavimento cuando el tráfico esté despejado",
      explanation: "Intentar regresar bruscamente al pavimento a alta velocidad puede lanzar la casa rodante motorizada hacia los carriles contrarios o provocar una volcadura."
    },
    177: {
      question: "Si su casa rodante motorizada sufre un derrape de las ruedas traseras en un camino mojado, ¿cómo debe recuperarse?",
      choices: [
        "Soltar el acelerador y girar el volante en la dirección hacia la cual derrapa la parte trasera (girar hacia el derrape) hasta que el vehículo se enderece",
        "Pisar los frenos a fondo y girar en la dirección opuesta",
        "Acelerar lo más fuerte posible"
      ],
      answerText: "Soltar el acelerador y girar el volante en la dirección hacia la cual derrapa la parte trasera (girar hacia el derrape) hasta que el vehículo se enderece",
      explanation: "Soltar el acelerador y girar hacia la dirección del derrape permite que las llantas traseras recuperen tracción y se alineen con su trayectoria deseada."
    },
    178: {
      question: "Si una emergencia lo obliga a detener su casa rodante motorizada en el acotamiento de una autopista de noche, ¿dónde deben esperar los pasajeros?",
      choices: [
        "De pie juntos directamente detrás de la casa rodante motorizada",
        "En un lugar seguro bien alejado del tráfico (como a la derecha detrás de una barrera de protección, o dentro del RV con los cinturones abrochados si es más seguro que estar cerca del camino); nunca del lado del tráfico",
        "Caminando sobre la línea divisoria de carriles"
      ],
      answerText: "En un lugar seguro bien alejado del tráfico (como a la derecha detrás de una barrera de protección, o dentro del RV con los cinturones abrochados si es más seguro que estar cerca del camino); nunca del lado del tráfico",
      explanation: "Los acotamientos de autopistas son extremadamente peligrosos; nunca permanezca del lado del tráfico ni detrás del RV frente a los vehículos que se aproximan."
    },
    179: {
      question: "¿Cuál es la forma más segura de manejar un incendio en una llanta de una casa rodante motorizada?",
      choices: [
        "Echarle un solo vaso de agua",
        "Seguir manejando para que el viento apague las llamas",
        "Orillarse en un área segura lejos de edificios o maleza, evacuar a todos y llamar al 911, porque los incendios de llantas suelen reavivarse incluso después de usar un extintor"
      ],
      answerText: "Orillarse en un área segura lejos de edificios o maleza, evacuar a todos y llamar al 911, porque los incendios de llantas suelen reavivarse incluso después de usar un extintor",
      explanation: "El caucho sobrecalentado retiene calor interno extremo y puede volver a encenderse repetidamente; mantenga a todos a una distancia segura y deje que los bomberos lo atiendan."
    },
    180: {
      question: "¿Por qué debe evitar encender bengalas viales cerca de una casa rodante motorizada involucrada en un choque o con sospecha de fuga de combustible o gas LP?",
      choices: [
        "Porque las chispas o llamas de las bengalas pueden encender vapores de combustible o gas propano fugados; utilice triángulos reflectantes en su lugar",
        "Porque las bengalas son demasiado brillantes",
        "Porque las bengalas son demasiado pesadas"
      ],
      answerText: "Porque las chispas o llamas de las bengalas pueden encender vapores de combustible o gas propano fugados; utilice triángulos reflectantes en su lugar",
      explanation: "Los triángulos reflectantes de advertencia son mucho más seguros que las bengalas incendiarias alrededor de casas rodantes motorizadas que transportan combustible y tanques de gas LP."
    },
    181: {
      question: "¿Qué significa «manejar más rápido que el alcance de sus faros» (overdriving your headlights) al conducir de noche?",
      choices: [
        "Dejar encendidas las luces altas toda la noche",
        "Manejar demasiado rápido para poder detenerse dentro de la distancia iluminada por sus faros",
        "Instalar reflectores adicionales en el techo"
      ],
      answerText: "Manejar demasiado rápido para poder detenerse dentro de la distancia iluminada por sus faros",
      explanation: "Debido a que una casa rodante motorizada pesada requiere una larga distancia de frenado, mantenga su velocidad nocturna lo suficientemente baja para detenerse con seguridad dentro del alcance de sus faros."
    },
    182: {
      question: "Según la ley de California, ¿a cuántos pies de un vehículo que va adelante debe bajar sus luces altas a luces bajas por la noche?",
      choices: [
        "100 pies",
        "200 pies",
        "300 pies (y a menos de 500 pies de un vehículo que viene en sentido contrario)"
      ],
      answerText: "300 pies (y a menos de 500 pies de un vehículo que viene en sentido contrario)",
      explanation: "Baje sus luces altas cuando esté a menos de 300 pies detrás de otro vehículo y a menos de 500 pies de un vehículo que viene de frente para no deslumbrar a otros conductores."
    },
    183: {
      question: "Si las luces altas de un vehículo que viene en sentido contrario lo deslumbran por la noche, ¿hacia dónde debe mirar para evitar quedar cegado?",
      choices: [
        "Dirigir la mirada ligeramente hacia la línea del borde derecho del camino en lugar de mirar directamente a los faros que se aproximan",
        "Mirar fijamente hacia los faros del vehículo que viene de frente",
        "Cerrar los ojos durante 3 segundos"
      ],
      answerText: "Dirigir la mirada ligeramente hacia la línea del borde derecho del camino en lugar de mirar directamente a los faros que se aproximan",
      explanation: "Usar el borde derecho del camino como guía visual lo mantiene seguro en su carril sin sufrir ceguera nocturna temporal por el deslumbramiento."
    },
    184: {
      question: "¿Qué señales de advertencia indican fatiga del conductor en un viaje largo en casa rodante motorizada, lo que significa que debe detenerse y descansar de inmediato?",
      choices: [
        "Sentirse alerta y bien concentrado",
        "Bostezos frecuentes, párpados pesados, no recordar las últimas millas recorridas o desviarse sobre las líneas del carril",
        "Poder cantar junto con la radio"
      ],
      answerText: "Bostezos frecuentes, párpados pesados, no recordar las últimas millas recorridas o desviarse sobre las líneas del carril",
      explanation: "Cuando aparece la fatiga, el único remedio real es detenerse en un área de descanso segura para dormir; la cafeína y la música fuerte no curan la somnolencia."
    },
    185: {
      question: "Al manejar una casa rodante motorizada de 45 pies en un viaje largo, ¿con qué frecuencia debe planear detenerse para estirarse e inspeccionar el vehículo?",
      choices: [
        "Cada 10 horas",
        "Nunca detenerse hasta que el tanque de combustible esté vacío",
        "Cada 2 a 3 horas (o aproximadamente cada 100 a 150 millas)"
      ],
      answerText: "Cada 2 a 3 horas (o aproximadamente cada 100 a 150 millas)",
      explanation: "Tomar un descanso cada 2 a 3 horas combate la fatiga y le brinda oportunidades regulares para revisar llantas, frenos y conexiones de enganche."
    },
    186: {
      question: "¿Por qué es peligroso mantener encendidas las luces interiores de la cabina o demasiado brillantes las luces del tablero al manejar de noche?",
      choices: [
        "Contrae sus pupilas y crea reflejos en el parabrisas, reduciendo su capacidad para ver el camino oscuro adelante",
        "Hace que el motor se apague",
        "Apaga las luces traseras"
      ],
      answerText: "Contrae sus pupilas y crea reflejos en el parabrisas, reduciendo su capacidad para ver el camino oscuro adelante",
      explanation: "Mantenga la iluminación del tablero atenuada a un nivel cómodo y apague las luces interiores de la cabina mientras maneja de noche."
    },
    187: {
      question: "¿Cuándo exige la ley de California encender los faros delanteros?",
      choices: [
        "Solo después de la medianoche",
        "Desde 30 minutos después de la puesta del sol hasta 30 minutos antes del amanecer, y siempre que los limpiaparabrisas estén en uso continuo o la visibilidad sea menor a 1,000 pies",
        "Solo dentro de túneles"
      ],
      answerText: "Desde 30 minutos después de la puesta del sol hasta 30 minutos antes del amanecer, y siempre que los limpiaparabrisas estén en uso continuo o la visibilidad sea menor a 1,000 pies",
      explanation: "La ley de California exige encender los faros delanteros (no solo las luces de estacionamiento) siempre que la lluvia, la neblina o el clima requieran el uso continuo de los limpiaparabrisas."
    },
    188: {
      question: "¿Qué ayuda a mejorar la visibilidad de los puntos ciegos por la noche al cambiar de carril o girar una casa rodante motorizada?",
      choices: [
        "Plegar los espejos laterales hacia adentro",
        "Acelerar para cambiar de carril lo más rápido posible",
        "Mantener limpios los vidrios y ambos espejos laterales, y asegurarse de que todas las luces delimitadoras laterales estén brillantes y funcionando"
      ],
      answerText: "Mantener limpios los vidrios y ambos espejos laterales, y asegurarse de que todas las luces delimitadoras laterales estén brillantes y funcionando",
      explanation: "La suciedad y los restos de insectos en el vidrio dispersan las luces de los vehículos detrás de usted por la noche, dificultando mucho la lectura de los espejos."
    },
    189: {
      question: "¿Cómo puede afectarle tomar antihistamínicos, medicamentos para el resfriado u otros medicamentos que causan somnolencia antes de manejar una casa rodante motorizada?",
      choices: [
        "Disminuyen el tiempo de reacción, provocan somnolencia y aumentan el riesgo de choque (y pueden calificarse legalmente como manejo bajo deterioro)",
        "Le ayudan a manejar durante periodos más largos",
        "No tienen ningún efecto al manejar un vehículo grande"
      ],
      answerText: "Disminuyen el tiempo de reacción, provocan somnolencia y aumentan el riesgo de choque (y pueden calificarse legalmente como manejo bajo deterioro)",
      explanation: "Incluso los medicamentos de venta libre pueden afectar gravemente el estado de alerta y el tiempo de reacción; revise siempre las etiquetas de advertencia antes de manejar."
    },
    190: {
      question: "¿Por qué ocurren choques con frecuencia durante las condiciones de poca luz del amanecer y el anochecer?",
      choices: [
        "Porque los caminos están más resbalosos que durante el día",
        "Porque los ojos se adaptan lentamente a los cambios de luz y algunos conductores aún no han encendido sus faros, lo que dificulta calcular distancias",
        "Porque los semáforos están apagados"
      ],
      answerText: "Porque los ojos se adaptan lentamente a los cambios de luz y algunos conductores aún no han encendido sus faros, lo que dificulta calcular distancias",
      explanation: "Encender temprano los faros de su casa rodante motorizada al anochecer o al amanecer hace que su vehículo grande sea mucho más fácil de ver para otros conductores."
    },
    191: {
      question: "Escenario: Maneja una casa rodante motorizada de 44 pies con frenos de aire y se acerca a una pendiente descendente del 7% de 4 millas de longitud. ¿Qué debe hacer en la cima de la cuesta?",
      choices: [
        "Bajar en Drive (D) normal y pisar el pedal del freno continuamente",
        "Cambiar a Neutral para bajar suavemente por inercia",
        "Reducir la velocidad, cambiar a una marcha baja, activar el freno de escape (si el camino está seco) y usar el frenado intermitente controlado (snub braking) para controlar la velocidad"
      ],
      answerText: "Reducir la velocidad, cambiar a una marcha baja, activar el freno de escape (si el camino está seco) y usar el frenado intermitente controlado (snub braking) para controlar la velocidad",
      explanation: "Seleccionar una marcha baja en la cima y combinar el freno de escape con el frenado intermitente controlado es el procedimiento estándar más seguro para pendientes descendentes pronunciadas."
    },
    192: {
      question: "Escenario: Maneja una casa rodante motorizada de 43 pies remolcando un automóvil de pasajeros de 4,000 libras en una carretera de California con límite señalado de 70 mph. ¿Cuál es su velocidad máxima legal?",
      choices: [
        "55 mph según la ley de límite de velocidad para remolque de California",
        "70 mph según lo señalado en la carretera",
        "65 mph"
      ],
      answerText: "55 mph según la ley de límite de velocidad para remolque de California",
      explanation: "En California, todo vehículo que remolque otro vehículo o remolque está limitado a una velocidad máxima de 55 mph sin importar los límites mayores señalados."
    },
    193: {
      question: "Escenario: Mientras maneja su casa rodante motorizada con frenos de aire en una autopista, la luz y la alarma de advertencia de baja presión de aire se activan repentinamente a 58 psi. ¿Qué debe hacer?",
      choices: [
        "Manejar otras 30 millas hasta su casa para repararlo",
        "Señalizar, reducir la velocidad y salir del camino para detenerse con seguridad de inmediato antes de que la presión baje más y los frenos de resorte bloqueen las ruedas en el tráfico",
        "Acelerar para que el compresor bombee aire más rápido"
      ],
      answerText: "Señalizar, reducir la velocidad y salir del camino para detenerse con seguridad de inmediato antes de que la presión baje más y los frenos de resorte bloqueen las ruedas en el tráfico",
      explanation: "La advertencia de bajo aire alrededor de 60 psi es su alerta urgente para detenerse con seguridad antes de que la presión baje a 20–45 psi y los frenos de resorte se bloqueen automáticamente."
    },
    194: {
      question: "Escenario: Necesita girar a la derecha hacia una calle angosta en una casa rodante motorizada de 45 pies con un voladizo trasero largo mientras un automóvil espera en el carril izquierdo junto a usted. ¿De qué debe cuidarse más?",
      choices: [
        "Únicamente de la defensa delantera",
        "De acelerar durante el giro lo más rápido posible",
        "Tanto de que la parte trasera izquierda se desplace hacia el automóvil que espera (tail swing) como de que las ruedas traseras derechas se suban a la banqueta (off-tracking)"
      ],
      answerText: "Tanto de que la parte trasera izquierda se desplace hacia el automóvil que espera (tail swing) como de que las ruedas traseras derechas se suban a la banqueta (off-tracking)",
      explanation: "Los conductores de casas rodantes motorizadas deben revisar ambos espejos durante giros cerrados para vigilar simultáneamente el desplazamiento trasero exterior y la desviación de las ruedas traseras hacia el interior."
    },
    195: {
      question: "Escenario: Su casa rodante motorizada mide 13 pies 2 pulgadas de altura y ve un puente más adelante marcado «Clearance 13 FT 2 IN» (Altura libre 13 pies 2 pulgadas). ¿Qué debe hacer?",
      choices: [
        "No intentar pasar por debajo; el reasfaltado del camino o el rebote de la suspensión podrían causar un choque; deténgase y busque una ruta alterna",
        "Pasar directamente ya que las medidas coinciden exactamente",
        "Pegarse al borde exterior del arco del puente para pasar"
      ],
      answerText: "No intentar pasar por debajo; el reasfaltado del camino o el rebote de la suspensión podrían causar un choque; deténgase y busque una ruta alterna",
      explanation: "Deje siempre un margen seguro por encima de la altura del techo de su RV; nunca se arriesgue con una señal de altura libre exacta."
    },
    196: {
      question: "Escenario: Está retrocediendo su casa rodante motorizada en un espacio de estacionamiento con un amigo actuando como guía, cuando su amigo de repente da un paso detrás de una esquina fuera de la vista de sus espejos. ¿Qué debe hacer?",
      choices: [
        "Seguir retrocediendo despacio solo un poco más",
        "Detenerse de inmediato hasta que su amigo vuelva a quedar claramente visible en su espejo lateral",
        "Confiar únicamente en la cámara de reversa y seguir retrocediendo"
      ],
      answerText: "Detenerse de inmediato hasta que su amigo vuelva a quedar claramente visible en su espejo lateral",
      explanation: "La regla de oro al usar un guía es: si pierde de vista a su guía, deténgase de inmediato."
    },
    197: {
      question: "Escenario: Va a entrar con su casa rodante motorizada a una gasolinera para cargar diésel mientras lleva un tanque de gas LP (propano) a bordo. ¿Qué debe hacer antes de acercarse a las bombas de combustible?",
      choices: [
        "Dejar el refrigerador funcionando con propano para que la comida se mantenga fría",
        "Dejar el generador funcionando todo el tiempo",
        "Cerrar la válvula principal del tanque de gas LP, apagar todas las llamas piloto de los aparatos de propano y apagar el motor mientras carga combustible"
      ],
      answerText: "Cerrar la válvula principal del tanque de gas LP, apagar todas las llamas piloto de los aparatos de propano y apagar el motor mientras carga combustible",
      explanation: "Cierre siempre el sistema principal de gas LP, apague todas las llamas piloto y apague el motor antes de cargar combustible en cualquier gasolinera."
    },
    198: {
      question: "Escenario: La llanta delantera derecha de su casa rodante motorizada se revienta fuertemente a 55 mph y el vehículo comienza a jalar hacia la derecha. ¿Qué debe hacer?",
      choices: [
        "Sujetar firmemente el volante con ambas manos para mantenerse en su carril, soltar el acelerador para reducir la velocidad de forma natural sin pisar a fondo el freno y dirigirse suavemente hacia el acotamiento",
        "Pisar el freno hasta el fondo para detenerse lo más rápido posible",
        "Dar un volantazo completo hacia la izquierda de inmediato"
      ],
      answerText: "Sujetar firmemente el volante con ambas manos para mantenerse en su carril, soltar el acelerador para reducir la velocidad de forma natural sin pisar a fondo el freno y dirigirse suavemente hacia el acotamiento",
      explanation: "Mantener un control firme de la dirección y evitar frenar bruscamente es la clave para recuperarse con seguridad de un reventón de llanta delantera."
    },
    199: {
      question: "Escenario: Usted tiene una licencia Clase B no comercial y un amigo le ofrece pagarle por manejar su casa rodante motorizada de 42 pies para entregar mercancía comercial en otra ciudad. ¿Es esto legal?",
      choices: [
        "Sí, porque el vehículo mide menos de 45 pies de longitud",
        "No, porque una licencia Clase B no comercial es estrictamente para uso personal y recreativo, y no puede usarse por alquiler ni para transporte comercial",
        "Sí, si solo maneja los fines de semana"
      ],
      answerText: "No, porque una licencia Clase B no comercial es estrictamente para uso personal y recreativo, y no puede usarse por alquiler ni para transporte comercial",
      explanation: "Operar un vehículo grande por alquiler o para transporte comercial requiere una Licencia de Conducir Comercial (CDL)."
    },
    200: {
      question: "Escenario: Usted tiene una licencia Clase B no comercial y desea remolcar un remolque para bote con un GVWR de 8,500 libras detrás de su casa rodante motorizada de 42 pies. ¿Está permitido?",
      choices: [
        "No, se requiere una licencia Clase A",
        "Solo en calles de la ciudad, no en carreteras",
        "Sí, porque el remolque tiene un GVWR de 10,000 libras o menos, siempre que se mantenga dentro del GCWR de la casa rodante motorizada y respete el límite de velocidad de 55 mph al remolcar"
      ],
      answerText: "Sí, porque el remolque tiene un GVWR de 10,000 libras o menos, siempre que se mantenga dentro del GCWR de la casa rodante motorizada y respete el límite de velocidad de 55 mph al remolcar",
      explanation: "Una licencia Clase B no comercial permite operar una casa rodante motorizada de 40 a 45 pies mientras remolca un remolque de 10,000 libras de GVWR o menos, siempre que no se exceda el GCWR y se respete el límite de 55 mph al remolcar."
    }
  };

  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('nc-b', 'es', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['nc-b'] = window.QUESTION_I18N['nc-b'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['nc-b'][id] = window.QUESTION_I18N['nc-b'][id] || {};
      window.QUESTION_I18N['nc-b'][id].es = data[id];
    });
  }
})();
