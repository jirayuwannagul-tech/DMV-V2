(function () {
  'use strict';

  var data = {
    title: 'Manual del Conductor Comercial CDL Clases A y B',
    subtitle: 'Resumen de 6 capítulos clave del Manual del Conductor Comercial de California (DL 650)',
    chapters: [
      {
        id: 'ch1',
        title: 'Capítulo 1: Clases de Licencia CDL y Requisitos Básicos en California',
        blocks: [
          {
            heading: 'Diferencias entre CDL Clase A y Clase B',
            body: 'La CDL Clase A autoriza a conducir vehículos combinados (Combination Vehicles) con una clasificación de peso bruto combinado (GCWR) de 26,001 libras o más, siempre que el vehículo remolcado tenga un peso bruto vehicular (GVWR) superior a 10,000 libras. La CDL Clase B autoriza a conducir un vehículo individual con un GVWR de 26,001 libras o más, o remolcar un vehículo cuyo GVWR no supere las 10,000 libras.'
          },
          {
            heading: 'Endosos Especiales (Endorsements) y Restricciones',
            body: 'Además de la Clase A o B, los conductores pueden requerir endosos adicionales como T (remolques dobles o triples), P (pasajeros, para vehículos diseñados para 16 o más personas incluido el conductor), N (vehículos cisterna/tanque), H (materiales peligrosos) y S (autobús escolar). Quienes realicen el examen práctico en un vehículo con transmisión automática recibirán la restricción E, que prohíbe operar vehículos de transmisión manual.'
          },
          {
            heading: 'Reglas de DUI y Límite de Velocidad en California',
            body: 'Al operar un vehículo motorizado comercial (CMV), el conductor con CDL tiene prohibido manejar con una concentración de alcohol en la sangre (BAC) de 0.04% o superior (más estricto que el 0.08% para vehículos particulares). Una primera infracción implica la inhabilitación de la CDL por al menos 1 año (o 3 años si transportaba materiales peligrosos). Además, el límite máximo de velocidad en carreteras de California para camiones de 3 o más ejes o cualquier vehículo con remolque es de 55 millas por hora (mph).'
          }
        ]
      },
      {
        id: 'ch2',
        title: 'Capítulo 2: Inspección Previa al Viaje en 7 Pasos (7-Step Pre-Trip Inspection)',
        blocks: [
          {
            heading: 'Método Sistemático de los 7 Pasos',
            body: '1) Vista general del vehículo (buscar fugas o inclinación). 2) Compartimiento del motor (niveles de aceite, refrigerante, líquido de dirección asistida, correas y mangueras). 3) Arranque del motor e inspección dentro de la cabina (manómetros de presión de aire, luces de advertencia, bocinas, limpiaparabrisas y espejos). 4) Luces exteriores. 5) Recorrido de inspección alrededor del vehículo (neumáticos, cubos de rueda, suspensión, frenos y chasis). 6) Verificación de luces y sistema de frenos del remolque. 7) Prueba de frenos (freno de servicio, freno de estacionamiento y freno del remolque).'
          },
          {
            heading: 'Profundidad del Dibujo de Neumáticos y Ruedas (Tires & Wheels)',
            body: 'Los neumáticos delanteros de dirección (Steer Tires) deben tener al menos 4/32 de pulgada de profundidad de dibujo, y todos los demás neumáticos al menos 2/32 de pulgada. Está prohibido usar neumáticos recauchutados o regrabados (recapped/regrooved) en las ruedas delanteras de autobuses, y no se deben mezclar neumáticos radiales con diagonales (bias-ply) en el mismo eje. Revise que las tuercas de rueda estén ajustadas y sin rastros de óxido que indiquen aflojamiento.'
          },
          {
            heading: 'Juego del Volante y Equipo de Emergencia',
            body: 'El juego libre del volante (Steering Wheel Play) no debe exceder 10 grados, o aproximadamente 2 pulgadas en un volante de 20 pulgadas. Todo vehículo comercial debe llevar equipo de emergencia obligatorio: un extintor debidamente cargado, fusibles de repuesto (si el vehículo usa fusibles reemplazables) y 3 triángulos reflectantes rojos (o bengalas/fusibles de advertencia), que en una parada de emergencia se colocan a 10 pies, 100 pies y 200 pies.'
          }
        ]
      },
      {
        id: 'ch3',
        title: 'Capítulo 3: Sistema de Frenos de Aire (Air Brakes)',
        blocks: [
          {
            heading: 'Funcionamiento del Compresor de Aire y el Regulador (Governor)',
            body: 'El compresor de aire (Air Compressor) bombea aire a los tanques de almacenamiento, mientras el regulador (Air Compressor Governor) controla cuándo se detiene el bombeo (cut-out) alrededor de 125 psi (rango de 120–135 psi) y cuándo vuelve a bombear (cut-in) cuando la presión baja a unos 100 psi (rango de 85–100 psi). Además, una válvula de seguridad (Safety Valve) está calibrada para liberar aire si la presión alcanza 150 psi.'
          },
          {
            heading: 'Advertencia de Baja Presión y Frenos de Resorte (Spring Brakes)',
            body: 'La señal de advertencia de baja presión de aire (luz y alarma sonora) debe activarse antes de que la presión en los tanques caiga por debajo de 60 psi (aproximadamente entre 55 y 60 psi). Si la presión continúa bajando hasta el rango de 20–45 psi, la válvula de protección del tractor (Tractor Protection Valve) y la válvula del freno de estacionamiento (Parking Brake Valve) saltarán automáticamente, activando los frenos de resorte (Spring Brakes) para detener el vehículo.'
          },
          {
            heading: 'Prueba de Fuga de Aire (Air Leakage Test) y Técnicas de Frenado',
            body: 'En la prueba de fuga con freno aplicado (Applied Leakage Test: motor apagado, freno de estacionamiento liberado y pedal de freno pisado durante 1 minuto tras estabilizarse la presión), un vehículo individual no debe perder más de 3 psi/minuto y un vehículo combinado no más de 4 psi/minuto (sin pisar el freno: máximo 2 psi/minuto en vehículo individual y 3 psi/minuto en combinado). Para frenado de emergencia utilice Controlled Braking (frenar con la máxima fuerza sin bloquear las ruedas) o Stab Braking (pisar a fondo hasta bloquear, soltar de inmediato y volver a pisar al rodar las ruedas).'
          }
        ]
      },
      {
        id: 'ch4',
        title: 'Capítulo 4: Vehículos Combinados y Acoplamiento (Combination Vehicles)',
        blocks: [
          {
            heading: 'Acoplamiento (Coupling) y Desacoplamiento (Uncoupling)',
            body: 'Antes de retroceder el tractor hacia la quinta rueda (Fifth Wheel), verifique que las mordazas estén abiertas para recibir el perno rey (Kingpin) y que el remolque esté ligeramente más bajo que la placa de la quinta rueda para que esta lo levante suavemente. Tras acoplar, realice una prueba de tracción (Tug Test) jalando suavemente hacia adelante con la válvula de suministro de aire del remolque (Trailer Air Supply Valve) aplicada, y luego baje a inspeccionar visualmente que las mordazas (Locking Jaws) rodeen por completo el vástago del Kingpin y que no quede espacio entre la quinta rueda y la plataforma (Apron).'
          },
          {
            heading: 'Línea de Servicio (Service Line) y Línea de Emergencia (Emergency Line)',
            body: 'Los remolques utilizan dos mangueras de aire conectadas mediante acopladores Glad Hands: la línea azul es la Service Line (envía aire al pisar el freno de pie) y la línea roja es la Emergency/Supply Line (suministra aire a los tanques del remolque y controla los frenos de emergencia). Si la línea roja se rompe en marcha, la pérdida de aire activa la Tractor Protection Valve y aplica de inmediato los frenos de emergencia del remolque.'
          },
          {
            heading: 'Prevención del Efecto Tijera (Jackknife) y Balanceo del Remolque',
            body: 'Los vehículos combinados tienen un centro de gravedad más alto y mayor riesgo de vuelco. Girar bruscamente o frenar con fuerza en pavimento resbaloso puede bloquear las ruedas del tractor causando un Tractor Jackknife (se corrige soltando el freno y corrigiendo la dirección) o bloquear las del remolque provocando Trailer Swing. Prevéngalo reduciendo la velocidad antes de las curvas, manteniendo una distancia de seguimiento de al menos 1 segundo por cada 10 pies de longitud (más 1 segundo si circula a más de 40 mph) y evitando usar la válvula manual del remolque (Trailer Hand Valve) para frenar en vías resbalosas.'
          }
        ]
      },
      {
        id: 'ch5',
        title: 'Capítulo 5: Distribución y Sujeción de la Carga (Cargo Securement)',
        blocks: [
          {
            heading: 'Distribución del Peso y Centro de Gravedad',
            body: 'La carga pesada debe colocarse lo más abajo posible y equilibrada entre los lados izquierdo y derecho, así como de adelante hacia atrás. Sobrecargar la parte delantera excede la capacidad del eje de dirección (Steering Axle) y dificulta maniobrar; sobrecargar la parte trasera reduce el peso sobre las ruedas delanteras, comprometiendo el control de la dirección y aumentando el riesgo de balanceo.'
          },
          {
            heading: 'Amarres (Tie-downs) y Bloqueo y Refuerzo (Blocking & Bracing)',
            body: 'La resistencia combinada de trabajo (Working Load Limit) de los amarres debe ser al menos la mitad del peso total de la carga. Se requiere al menos 1 amarre para carga de hasta 5 pies de largo (2 amarres si pesa más de 1,100 libras) y al menos 2 amarres para carga de más de 5 hasta 10 pies, agregando 1 amarre adicional por cada 10 pies extras. Utilice también bloqueo y refuerzo (Blocking & Bracing) para impedir desplazamientos hacia adelante, atrás o los costados, e inspeccione los amarres dentro de las primeras 50 millas y después cada 3 horas o 150 millas.'
          }
        ]
      },
      {
        id: 'ch6',
        title: 'Capítulo 6: Horas de Servicio (HOS), Pendientes y Cruces Ferroviarios',
        blocks: [
          {
            heading: 'Reglas de Horas de Servicio (Hours of Service - Transporte de Carga)',
            body: 'Los conductores de carga pueden manejar un máximo de 11 horas después de 10 horas consecutivas fuera de servicio, dentro de una ventana máxima de 14 horas consecutivas desde el inicio de la jornada (14-hour window). Deben tomar un descanso mínimo de 30 minutos tras 8 horas acumuladas de conducción, y no pueden superar las 60 horas en 7 días consecutivos ni las 70 horas en 8 días consecutivos (el ciclo semanal puede reiniciarse con un descanso de 34 horas: 34-hour restart).'
          },
          {
            heading: 'Conducción en Pendientes Pronunciadas (Mountain Driving)',
            body: 'Antes de bajar una pendiente prolongada, seleccione una marcha baja que le permita controlar la velocidad casi sin usar el freno. Emplee la técnica Snub Braking: presione el freno con firmeza para bajar unos 5 mph por debajo de la velocidad segura (Safe Speed) y suéltelo para que los frenos se enfríen. Nunca mantenga el pie apoyado continuamente sobre el freno (riding the brakes), pues provoca sobrecalentamiento y pérdida de frenado (Brake Fade).'
          },
          {
            heading: 'Seguridad en Cruces Ferroviarios (Railroad Crossings)',
            body: 'Nunca cambie de marcha mientras cruza las vías del tren para evitar que el motor se apague o la transmisión se trabe sobre los rieles. Antes de cruzar, verifique que haya espacio suficiente al otro lado para que todo el vehículo pase por completo. Los autobuses de pasajeros y los camiones con materiales peligrosos deben detenerse entre 15 y 50 pies antes de las vías, abrir la puerta o bajar la ventanilla para escuchar si se acerca un tren y mirar a ambos lados antes de avanzar.'
          }
        ]
      }
    ]
  };

  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('cdl-ab', 'es', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['cdl-ab'] = window.DMV_HANDBOOK_I18N['cdl-ab'] || {};
    window.DMV_HANDBOOK_I18N['cdl-ab']['es'] = data;
  }
})();
