(function () {
  'use strict';

  var data = {
    title: 'Manual del Conductor Clase B No Comercial (Casas Rodantes Grandes)',
    subtitle: 'Resumen de 6 capítulos clave del Manual de Vehículos Recreativos y Remolques de California (DL 648)',
    chapters: [
      {
        id: 'ch1',
        title: 'Capítulo 1: Licencia Clase B No Comercial y Restricciones de Ruta',
        blocks: [
          {
            heading: 'Alcance de la Licencia Clase B No Comercial',
            body: 'La licencia de manejar Clase B No Comercial (Non-commercial Class B) en California es para conductores de una casa rodante (Housecar o Motorhome) de más de 40 pies de longitud pero que no exceda los 45 pies, para uso personal (no comercial). También permite remolcar un vehículo o remolque con una clasificación de peso bruto vehicular (GVWR) de hasta 10,000 libras.'
          },
          {
            heading: 'Requisitos y Cuestionario de Salud (DL 546A)',
            body: 'Los solicitantes deben tener al menos 18 años, aprobar el examen de la vista, el examen escrito y el examen práctico de manejo, y presentar un cuestionario de salud (Health Questionnaire, formulario DL 546A) para evaluar su aptitud física para operar vehículos grandes. Por lo general, la licencia tiene vigencia de 5 años y requiere actualizar la información médica al renovarla según indique el DMV.'
          },
          {
            heading: 'Restricciones de Ruta para Casas Rodantes de 45 Pies',
            body: 'Las casas rodantes de más de 40 pies (hasta 45 pies) no pueden circular libremente por todas las calles de California. Pueden transitar por carreteras autorizadas (como la red STAA y rutas designadas por el estado o autoridades locales) y desviarse distancias limitadas para acceder a combustible, alimentos, alojamiento o campamentos cercanos. Si encuentra señales de restricción de longitud, debe obedecerlas estrictamente.'
          }
        ]
      },
      {
        id: 'ch2',
        title: 'Capítulo 2: Dimensiones del Vehículo, Capacidad de Carga y Neumáticos',
        blocks: [
          {
            heading: 'Límites de Altura, Ancho y Longitud',
            body: 'La ley de California fija la altura máxima vehicular en 14 pies y el ancho máximo en 102 pulgadas (8.5 pies), sin incluir espejos retrovisores ni dispositivos laterales de seguridad. El conductor debe conocer la altura real de su casa rodante —incluyendo unidades de aire acondicionado y antenas en el techo— y vigilar siempre las señales de altura libre en puentes, pasos elevados, techos de gasolineras y ramas bajas.'
          },
          {
            heading: 'Clasificaciones de Peso GVWR, GAWR y GCWR',
            body: 'GVWR (Gross Vehicle Weight Rating) es el peso máximo total autorizado por el fabricante para el vehículo, incluidos pasajeros, agua, combustible y equipaje. GAWR (Gross Axle Weight Rating) es el peso máximo que soporta cada eje (delantero o trasero). GCWR (Gross Combined Weight Rating) es el peso combinado máximo de la casa rodante más cualquier remolque o vehículo remolcado. Nunca exceda estos límites.'
          },
          {
            heading: 'Cuidado de Neumáticos y Qué Hacer ante un Reventón',
            body: 'Revise la presión de los neumáticos en frío antes de cada viaje e inspeccione las paredes laterales en busca de grietas o daños. Si ocurre un reventón mientras conduce, no pise el freno de golpe: sujete el volante con firmeza para mantener el vehículo recto, suelte gradualmente el acelerador para que disminuya la velocidad por sí solo y luego frene suavemente para detenerse de forma segura en el acotamiento.'
          }
        ]
      },
      {
        id: 'ch3',
        title: 'Capítulo 3: Sistemas de Frenos Hidráulicos y Frenos de Aire (Air Brakes)',
        blocks: [
          {
            heading: 'Diferencias entre Frenos Hidráulicos y Frenos de Aire',
            body: 'Algunas casas rodantes grandes utilizan frenos hidráulicos similares a los de un automóvil pero de mayor tamaño, mientras que muchas unidades de 40–45 pies están equipadas con frenos de aire (Air Brakes), que usan aire comprimido a alta presión. Los frenos de aire presentan un breve retraso en su respuesta (Brake Lag) en comparación con los hidráulicos, por lo que el conductor debe prever una mayor distancia de frenado.'
          },
          {
            heading: 'Funcionamiento de los Frenos de Aire y Señales de Advertencia',
            body: 'Un sistema normal de frenos de aire mantiene una presión aproximada de 100–125 psi. Si la presión cae por debajo de unos 60 psi, se activará de inmediato la señal de advertencia de baja presión (luz y alarma sonora). Si desciende a un nivel crítico (aproximadamente 20–45 psi), los frenos de resorte (Spring Brakes) bloquearán automáticamente las ruedas. Debe drenar periódicamente el agua de los tanques de aire para evitar congelamiento y corrosión.'
          },
          {
            heading: 'Técnicas de Frenado y Prevención de Pérdida de Frenos (Brake Fade)',
            body: 'Mantener el freno presionado continuamente sobrecalienta las balatas y provoca pérdida de fricción (Brake Fade). Al descender pendientes pronunciadas, utilice una marcha baja para el freno de motor (Engine Braking) combinada con la técnica Snub Braking: aplique el freno para reducir la velocidad unos 5 mph por debajo de la velocidad segura y luego suéltelo para permitir que los frenos se enfríen, repitiendo el ciclo según sea necesario.'
          }
        ]
      },
      {
        id: 'ch4',
        title: 'Capítulo 4: Giros, Reversa y Control de Puntos Ciegos',
        blocks: [
          {
            heading: 'Barrido Trasero (Tail Swing) y Desplazamiento Lateral (Off-Tracking)',
            body: 'En casas rodantes con un voladizo trasero largo (overhang), al girar el volante la parte trasera se desplaza hacia el lado opuesto del giro, fenómeno conocido como Tail Swing, que puede golpear postes, muros o vehículos adyacentes. El Off-tracking ocurre cuando las ruedas traseras siguen un arco más cerrado que las delanteras; por ello, al girar a la derecha abra el giro con precaución sin dejar espacio para que un vehículo pequeño se meta por su lado derecho.'
          },
          {
            heading: 'Reversa y Uso de un Guía (Spotter)',
            body: 'Dar marcha atrás con una casa rodante grande es muy riesgoso debido a su enorme punto ciego trasero. Baje siempre a inspeccionar el área detrás del vehículo antes de retroceder y apóyese en un guía (spotter) ubicado en un lugar donde pueda verlo por el espejo en todo momento. Acuerde señales manuales claras y deténgase de inmediato si pierde de vista al guía.'
          },
          {
            heading: 'Ajuste de Espejos Retrovisores y Puntos Ciegos',
            body: 'Ajuste los espejos planos y convexos (Convex Mirrors) para visualizar los costados hasta la parte trasera del vehículo y los carriles adyacentes, minimizando los puntos ciegos. Compruebe que los espejos estén limpios y bien sujetos antes de conducir, y active la luz direccional al menos 100 pies antes de cambiar de carril o girar.'
          }
        ]
      },
      {
        id: 'ch5',
        title: 'Capítulo 5: Conducción en Pendientes, Vientos Laterales y Camiones Grandes',
        blocks: [
          {
            heading: 'Pendientes Pronunciadas y Rampas de Frenado de Emergencia (Runaway Truck Ramps)',
            body: 'Antes de iniciar un descenso largo, reduzca la velocidad y seleccione una marcha baja en la cima. Nunca baje en punto muerto (coasting). Si los frenos fallan al descender una montaña, busque una rampa de escape para camiones (Runaway Truck Ramp) cubierta de grava o arena para desacelerar y detener el vehículo con seguridad. Nunca obstruya ni estacione frente a la entrada de una rampa de escape.'
          },
          {
            heading: 'Vientos Laterales (Crosswinds) y Rebufo de Camiones Grandes',
            body: 'Debido a su gran superficie lateral, las casas rodantes son muy sensibles a los vientos cruzados, especialmente en puentes, áreas abiertas y cañones, así como a la ráfaga de aire al ser rebasadas por camiones pesados. Sujete el volante firmemente con ambas manos, reduzca ligeramente la velocidad y manténgase bien centrado en su carril para conservar la estabilidad.'
          },
          {
            heading: 'Distancia de Seguimiento y Rebase Seguro',
            body: 'Conserve una distancia mínima de 4 segundos respecto al vehículo de adelante en condiciones normales (o calcule 1 segundo por cada 10 pies de longitud del vehículo, sumando 1 segundo adicional si conduce a más de 40 mph), y duplíquela bajo lluvia, niebla o pavimento resbaloso. Evite rebasar en carreteras de dos carriles en doble sentido si no cuenta con visibilidad amplia y segura.'
          }
        ]
      },
      {
        id: 'ch6',
        title: 'Capítulo 6: Seguridad del Gas Propano (LPG) y Leyes de Tránsito de California',
        blocks: [
          {
            heading: 'Seguridad del Sistema de Gas Propano (LP Gas)',
            body: 'Cierre la válvula principal del tanque de gas propano y apague todas las llamas piloto (pilot lights) antes de entrar en una estación de servicio, abordar un ferri o cruzar túneles donde esté prohibido el gas. Nunca utilice estufas ni calentadores de llama abierta mientras el vehículo esté en movimiento, y revise periódicamente las mangueras y conexiones con agua jabonosa para detectar fugas.'
          },
          {
            heading: 'Monóxido de Carbono (CO) y Equipo de Emergencia',
            body: 'El monóxido de carbono es un gas incoloro e inodoro pero mortal. Mantenga instalados y en funcionamiento detectores de CO, detectores de humo y un extintor clase ABC dentro de la casa rodante. No encienda el generador en espacios cerrados ni cerca de ventanas abiertas, y lleve siempre calzos para ruedas (Wheel Chocks) y 3 triángulos reflectantes para paradas de emergencia.'
          },
          {
            heading: 'Leyes de Tránsito Específicas de California',
            body: 'En California, todo vehículo que remolque otro vehículo o remolque tiene un límite máximo de velocidad de 55 mph en todo el estado y debe circular por el carril derecho o los carriles designados para tránsito lento (en vías de 4 o más carriles en la misma dirección, puede usar los 2 carriles derechos cuando sea necesario). Además, según la ley Move Over, al aproximarse a vehículos de emergencia, policía o mantenimiento vial con luces intermitentes en el acotamiento, debe cambiar de carril para alejarse o reducir la velocidad de inmediato.'
          }
        ]
      }
    ]
  };

  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('nc-b', 'es', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['nc-b'] = window.DMV_HANDBOOK_I18N['nc-b'] || {};
    window.DMV_HANDBOOK_I18N['nc-b']['es'] = data;
  }
})();
