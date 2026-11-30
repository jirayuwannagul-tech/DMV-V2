(function () {
  'use strict';

  var data = {
    title: 'Manual del Conductor Clase M2 (Ciclomotor y Bicicleta Eléctrica)',
    subtitle: 'Resumen de 6 capítulos clave del Manual del Motociclista y del Automovilista de California',
    chapters: [
      {
        id: 'ch1',
        title: 'Capítulo 1: Licencia Clase M2 y Tipos de Vehículos',
        blocks: [
          {
            heading: 'Alcance de la Licencia Clase M2',
            body: 'La licencia de manejar Clase M2 de California le permite conducir cualquier bicicleta motorizada o ciclomotor (moped), cualquier patinete motorizado (motorized scooter) y bicicletas eléctricas (E-Bikes) según lo establecido por la ley. Sin embargo, no autoriza a conducir una motocicleta convencional ni un vehículo impulsado por motor (motor-driven cycle) que supere estos límites (para lo cual se requiere una licencia Clase M1).'
          },
          {
            heading: 'Edad Mínima y Permiso de Instrucción (Permit)',
            body: 'Los solicitantes deben tener al menos 16 años de edad. Si es menor de 21 años, debe mantener un permiso de instrucción (Instruction Permit) durante al menos 6 meses y completar un curso de capacitación en seguridad para motociclistas aprobado por la Patrulla de Caminos de California (CHP/CMSP) antes de obtener la licencia definitiva. Quienes posean un permiso tienen prohibido conducir de noche, circular por autopistas (freeways) y llevar pasajeros.'
          },
          {
            heading: 'Diferencias entre Ciclomotor (Moped), Motor-Driven Cycle y Patinete Motorizado',
            body: 'Un ciclomotor (moped o bicicleta motorizada) es un vehículo de dos o tres ruedas con pedales o transmisión automática, una potencia máxima de 4 caballos de fuerza brutos (Gross Brake Horsepower) y una velocidad máxima de 30 millas por hora (mph). Un motor-driven cycle es una motocicleta con cilindrada de 149 cc o menos, que requiere licencia Clase M1 y no puede circular por autopistas si su potencia está por debajo del límite legal. Por su parte, un patinete motorizado (motorized scooter) tiene una velocidad máxima legal en carretera de 15 millas por hora.'
          }
        ]
      },
      {
        id: 'ch2',
        title: 'Capítulo 2: Leyes de Bicicletas Eléctricas (E-Bike Clases 1, 2 y 3) y Patinetes',
        blocks: [
          {
            heading: 'Clasificación de las Bicicletas Eléctricas (E-Bike)',
            body: 'California clasifica las bicicletas eléctricas con motor de 750 vatios o menos en 3 categorías: Clase 1 con asistencia al pedaleo (pedal-assist) y velocidad máxima de 20 mph; Clase 2 con acelerador (throttle) que impulsa la bicicleta sin pedalear hasta 20 mph; y Clase 3 únicamente con asistencia al pedaleo (pedal-assist), velocidad máxima de 28 mph y equipada con velocímetro.'
          },
          {
            heading: 'Reglas de Edad y Uso de Casco para E-Bikes',
            body: 'Los conductores de bicicletas eléctricas Clase 3 deben tener al menos 16 años de edad, y todos los conductores de Clase 3 (de cualquier edad) están obligados a usar un casco de bicicleta debidamente aprobado. Las bicicletas eléctricas Clase 1 y Clase 2 no tienen requisito de edad mínima a nivel estatal, pero todos los conductores y pasajeros menores de 18 años deben usar casco en todo momento.'
          },
          {
            heading: 'Uso de Carriles para Bicicletas (Bike Lanes) y Aceras',
            body: 'Los ciclomotores (mopeds) y las E-Bikes de Clases 1, 2 y 3 pueden circular por los carriles para bicicletas (bike lanes) en la vía, salvo que la señalización local lo prohíba. Sin embargo, las E-Bikes Clase 3 tienen prohibido circular por senderos o ciclovías separadas de la carretera (Class I Bike Path/Trail), a menos que una ordenanza local lo autorice expresamente. En el caso de los patinetes motorizados (motorized scooters), está estrictamente prohibido conducirlos sobre las aceras.'
          }
        ]
      },
      {
        id: 'ch3',
        title: 'Capítulo 3: Cascos, Equipo de Protección y Equipamiento Obligatorio',
        blocks: [
          {
            heading: 'Ley de Casco con Norma U.S. DOT',
            body: 'Todos los conductores y pasajeros de ciclomotores (mopeds), motor-driven cycles y motocicletas en California deben usar un casco de seguridad que cumpla con las normas del Departamento de Transporte de EE. UU. (U.S. DOT), con la correa de la barbilla abrochada y ajustada firmemente en todo momento. Un casco integral (full-face) ofrece la mejor protección para la cabeza, el rostro y la barbilla.'
          },
          {
            heading: 'Vestimenta Protectora y Protección Ocular',
            body: 'Se recomienda usar chaqueta resistente, pantalones largos, guantes de dedos completos y botas o calzado cerrado que cubra los tobillos para reducir las lesiones por abrasión en caso de caída. Utilice una careta (face shield) o gafas protectoras resistentes a impactos —de lente transparente al conducir de noche— y elija ropa de colores brillantes o con bandas reflectantes para aumentar su visibilidad ante otros conductores.'
          },
          {
            heading: 'Equipamiento Obligatorio para Ciclomotores y Patinetes Motorizados',
            body: 'Un ciclomotor (moped) debe contar con faro delantero, luz trasera, luz de freno, reflectores, al menos un espejo retrovisor, bocina (claxon) y frenos en buen estado de funcionamiento. Además, debe matricularse y portar una placa especial para moped emitida por el DMV (pago único). Un patinete motorizado (motorized scooter) debe tener faro delantero blanco, luz o reflector trasero rojo y un freno capaz de detener el vehículo completamente sobre pavimento seco.'
          }
        ]
      },
      {
        id: 'ch4',
        title: 'Capítulo 4: Posición en el Carril, Visibilidad y Control del Vehículo',
        blocks: [
          {
            heading: 'Selección de la Posición en el Carril (Posiciones 1, 2 y 3)',
            body: 'Cada carril de circulación se divide en 3 posiciones principales: izquierda (1), centro (2) y derecha (3). Por lo general, la posición 1 (huella izquierda) ofrece mejor visibilidad hacia adelante y permite que el conductor del vehículo delantero lo vea claramente por su espejo retrovisor. La posición 2 (centro del carril) suele acumular manchas de aceite y residuos, por lo que conviene evitarla cuando el pavimento esté resbaloso o al detenerse en un semáforo.'
          },
          {
            heading: 'Frenado y Toma de Curvas con Seguridad',
            body: 'El freno delantero proporciona aproximadamente el 70% de la fuerza total de frenado. Aplique ambos frenos (delantero y trasero) al mismo tiempo de forma suave y progresiva, y reduzca la velocidad antes de entrar en una curva. Evite frenar bruscamente en medio de una curva, ya que las ruedas pueden patinar. Al cruzar vías del tren o rejillas metálicas, hágalo en un ángulo lo más cercano posible a 90 grados (perpendicular) siempre que sea seguro.'
          },
          {
            heading: 'Distancia de Seguimiento Segura y Pavimento Mojado',
            body: 'Mantenga una distancia mínima de seguimiento de 2 segundos detrás del vehículo de adelante en condiciones normales, y auméntela a 3–4 segundos o más cuando el pavimento esté mojado, la visibilidad sea escasa o su vehículo tenga capacidad de frenado limitada. Durante los primeros 15–30 minutos después de que comienza a llover, la carretera es sumamente resbalosa debido a que el agua se mezcla con los residuos de aceite en el asfalto.'
          }
        ]
      },
      {
        id: 'ch5',
        title: 'Capítulo 5: Reglas de Tránsito, Intersecciones, Señales y Semáforos',
        blocks: [
          {
            heading: 'Intersecciones y el Peligro de Vehículos que Giran a la Izquierda',
            body: 'La mayoría de los accidentes de vehículos de dos ruedas ocurren en las intersecciones, especialmente cuando un automóvil gira a la izquierda frente a usted por no haber visto un vehículo pequeño. Los conductores Clase M2 deben reducir la velocidad, prepararse para frenar, buscar contacto visual con otros conductores y nunca asumir que el otro conductor los ha visto.'
          },
          {
            heading: 'Semáforos y Señales de Tránsito Importantes',
            body: 'Una luz roja intermitente (Flashing Red) significa lo mismo que una señal de ALTO (STOP): debe detenerse por completo antes de ingresar a la intersección. Una luz amarilla intermitente (Flashing Yellow) indica reducir la velocidad y avanzar con extrema precaución. Una señal octagonal roja indica ALTO (STOP), un triángulo invertido indica CEDA EL PASO (YIELD), una señal amarilla en forma de diamante advierte peligros y una señal naranja indica zona de obras.'
          },
          {
            heading: 'Estacionamiento y Colores de la Acera (Curb Colors)',
            body: 'Acera roja: prohibido detenerse o estacionarse en cualquier caso; amarilla: carga y descarga de pasajeros o mercancías según horario; blanca: detención breve solo para subir o bajar pasajeros o depositar correo; verde: estacionamiento por tiempo limitado según indique el letrero; azul: exclusivo para personas con discapacidad con placa o cartel autorizado. Además, está prohibido estacionarse a menos de 15 pies de una boca de incendios (hidrante).'
          }
        ]
      },
      {
        id: 'ch6',
        title: 'Capítulo 6: Alcohol, Drogas y Responsabilidad Legal',
        blocks: [
          {
            heading: 'Límite de Alcohol en la Sangre (BAC) y Ley de Cero Tolerancia',
            body: 'Los conductores de 21 años o más no pueden conducir con una concentración de alcohol en la sangre (BAC) de 0.08% o superior. Para menores de 21 años, California aplica la ley de Cero Tolerancia (Zero Tolerance), que prohíbe conducir con un BAC de 0.01% o superior. Las leyes por conducir bajo la influencia (DUI) aplican igualmente a ciclomotores (mopeds), motor-driven cycles y patinetes motorizados, así como a conducir bajo los efectos del cannabis o medicamentos que causen somnolencia.'
          },
          {
            heading: 'Ley de Consentimiento Implícito (Implied Consent)',
            body: 'Al conducir un vehículo motorizado en las vías públicas de California, usted otorga su consentimiento implícito para someterse a una prueba química de alcohol o drogas (aliento, sangre u orina) si es arrestado por DUI. Negarse a realizar la prueba conlleva la suspensión o revocación inmediata de su licencia de manejar por al menos 1 año.'
          },
          {
            heading: 'Seguro de Responsabilidad Civil y Reporte de Accidentes (SR-1)',
            body: 'Los conductores de vehículos que requieren registro (incluidos los ciclomotores/mopeds) deben llevar consigo comprobante de responsabilidad financiera (seguro mínimo exigido por ley) mientras conducen. Si ocurre un accidente con heridos, fallecidos o daños a la propiedad superiores a $1,000, debe presentar el formulario SR-1 ante el DMV dentro de un plazo de 10 días.'
          }
        ]
      }
    ]
  };

  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('m2', 'es', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['m2'] = window.DMV_HANDBOOK_I18N['m2'] || {};
    window.DMV_HANDBOOK_I18N['m2']['es'] = data;
  }
})();
