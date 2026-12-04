## Investigación de proyecto basado en mejorar el seguimiento y la seguridad de visitantes en los senderos de alta montaña del Parque Mahuida, en la comuna de La Reina, Santiago de Chile.

Proyecto de investigación aplicada que busca abordar la falta de trazabilidad en tiempo real de los visitantes que recorren los senderos de alta montaña del Parque Mahuida (La Reina, Santiago), zona con el porcentaje más alto de riesgo de deslizamientos de la Región Metropolitana. A partir de datos oficiales, entrevistas a guardaparques y registro en terreno, se analiza el sistema actual de control de acceso y seguimiento, y se exploran alternativas tecnológicas que permitan monitorear en tiempo real la ubicación y estado de las personas en ruta.

La propuesta resultante es un **Sistema de Trazabilidad y Alerta en Montaña** para el sendero Cerro La Cruz: el senderista lleva un dispositivo, a lo largo del sendero hay tótems solares que registran su paso y se comunican por LoRa (915 MHz), y en la caseta de guardaparques una base con un PC muestra por dónde va cada persona, calcula atrasos y recibe las alertas, sin depender de la señal celular.

## Integrantes

* Victoria Atala
* Valeria Cheetham
* Maximiliano Greve
* Laura Hoppe

## Contenido del repositorio

| Carpeta | Qué contiene |
|---|---|
| [`encargos/`](encargos) | Entregas del taller (Encargos 1, 3, 4, 5, 7 y 8), Certamen 1, recorrido de la solución y BOM |
| [`entrevista/`](entrevista) | Preguntas y audios de las entrevistas a guardaparques; videos y transcripción de las entrevistas a senderistas |
| [`imagenes/`](imagenes) | Registro fotográfico en terreno (20-08-2026 y 29-08-2026) |
| [`Referente/`](Referente) | Fichas de los 12 referentes del proyecto |
| [`Soluciones/`](Soluciones) | Cruce del caso con referentes y primera propuesta de solución |
| [`Prototipos/`](Prototipos) | Plantillas 1:10 de las maquetas de checkpoints y fotos de las maquetas y del dispositivo personal |
| [`bibliografia/`](bibliografia) | Enlaces consultados, agrupados por tema |

## Recorrido del proyecto

| Etapa | Qué se hizo | Resultado |
|---|---|---|
| Encargo 1 | Exploración de los 3 ámbitos propuestos por la Municipalidad de La Reina | Se elige el ámbito de patrimonio y turismo: los senderos del Parque Mahuida |
| Encargo 2 | Segunda exploración de los 3 ámbitos, con datos y enmarques nuevos | Envejecimiento de la comuna, Mahuida frente a Aguas de Ramón y canales de participación poco activos |
| Avance 20-08-2026 | Datos oficiales y entrevistas a dos guardaparques | No existe seguimiento en ruta: "no sabemos en vivo" |
| Encargos 3 y 4 | De dato a insight, entrevistas a 4 senderistas, datos nuevos y stakeholders | Problema definido |
| Caso y soluciones | Cruce con UTMB LiveTrail y Disney MagicBand | Primera idea: pulsera + tótems solo en Cerro La Cruz |
| Encargo 5 | Crazy 8, SCAMPER, seis sombreros y matriz de Pugh | Gana la red de trazabilidad por postes conectados por LoRa |
| Certamen 1 | Presentación de contexto a propuesta | Objetivos, referentes y genealogía de la propuesta |
| Encargo 7 + BOM | Arquitectura, flujo, fallas y lista de materiales | Arquitectura 1.1: clip BLE, SOS en el tótem y energía solar de 12 V |
| Encargo 8 + maquetas | Primera prueba electrónica, maquetas 1:10 y chequeo de viento | 7 checkpoints viables en aluminio y piedra del lugar |
| Dispositivo personal | 7 formatos probados sobre el cuerpo | Opciones para llevar el clip |
| Red LoRa (Rev. 3) | Ubicación final de los tótems según el terreno | 6 radios y ningún repetidor |
| Certamen 2 | Red de trazabilidad y check-in pasivo | Propuesta en tres partes (dispositivo, tótems y caseta) y primeros prototipos |
| Nuevo tótem | Maquetas de colihue con sombra y asiento | Tótem de paso y tótem de cumbre, que reemplazan a los 7 checkpoints |
| Encargos 9 y 10 | Planimetría Rev. 4, maqueta láser y prototipos estético y funcional | 14 radios (13 tótems y un repetidor); demostración con 2 tótems y la interfaz de la caseta |
| Encargo 11 | Maqueta láser final y página web | Maqueta en 22 piezas con cartela aparte; panel de la caseta publicado en GitHub Pages |
| Encargos 12 a 14 | Carcasas en 3D, firmware de la pulsera y web actualizada | Dispositivo con pantalla, GPS y SOS; la web ya lee los datos del Tótem 1 por USB |
| Examen | Lámina y presentación final | RAS · Red de Aviso en Senderos |

## Punto de partida · Encargo 1

Antes de elegir el tema se exploraron los tres ámbitos de acción propuestos por la Municipalidad de La Reina. Para cada uno se buscó una situación problemática, de 2 a 3 datos de evidencia y al menos dos enmarques, sin proponer todavía soluciones.

| Ámbito | Situaciones exploradas |
|---|---|
| Salud pública | Agendar hora en el CESFAM depende de llamar o ir presencialmente, mientras comunas como Vitacura y Recoleta ya tienen plataformas; las Huertas Urbanas funcionan en un solo terreno (Aldea del Encuentro) con cupos limitados |
| Patrimonio y turismo urbano | El ingreso a los senderos de Mahuida exige registro presencial en un único punto, con filas los fines de semana; la información digital de rutas está repartida en apps externas (AllTrails, Wikiloc) |
| Participación ciudadana | Los 3 puntos limpios municipales están sobre un mismo eje (Jorge Alessandri / Príncipe de Gales); las demandas de tránsito, señalética y ciclovías no tienen un canal claro de seguimiento |

De esta exploración se eligió el ámbito de **patrimonio y turismo urbano**, en particular los senderos de alta montaña del Parque Mahuida, que es el foco de todo lo que sigue.

* Acotación: el encargo se trabajó con los conceptos vistos en clase: situación problemática → problema → pregunta de investigación → objetivos; enmarques según *Frame Innovation* (Kees Dorst, 2015); y las cuatro etapas cognitivas dato → información → hallazgo → insight.
* Archivo: [`encargos/Encargo_1/Encargo_1.pdf`](encargos/Encargo_1/Encargo_1.pdf)

## Encargo 2 · Segunda exploración de situaciones

Se volvieron a recorrer los tres ámbitos de la Municipalidad de La Reina con situaciones nuevas, cada una con datos de evidencia y dos enmarques.

| Ámbito | Situación | Datos | Enmarques |
|---|---|---|---|
| Salud pública | La Reina envejece más rápido que sus comunas vecinas y que otras comunas de Santiago | El 17,1% de la población son adultos mayores (proyección INE 2024), más que en la Región Metropolitana (12,5%) y en el país (13,8%). El índice de adultos mayores subió de 83,5 en 2017 a 101,6 en 2024: hoy hay más adultos mayores que menores de 15 años. En junio de 2026 se eliminó la lista de espera de cirugías menores gracias al Servicio de Alta Resolutividad (SAR) | (1) El envejecimiento es sostenido y acelerado: el problema está en la población. (2) No se sabe si el sistema de salud está dimensionado para ese ritmo: el problema está en la capacidad de respuesta |
| Patrimonio y turismo urbano | Mahuida tiene más hectáreas y cobra menos que Aguas de Ramón, su comparable directo en la precordillera, pero no logra instalarse como un destino al que "hay que ir sí o sí" | Entrada de $1.000 en Mahuida frente a $1.500 en Aguas de Ramón; reseñas de visitantes llaman "fraude" al cobro adicional de $7.000 por el "zoológico" interno; calificación de 3,3/5 en plataformas de turismo | (1) Los cobros internos generan desconfianza: el problema está en la transparencia. (2) El parque no logra comunicar su valor frente a la competencia: el problema está en el posicionamiento externo |
| Participación ciudadana | La comuna tiene plataformas formales de participación (lareinaparticipa.cl), pero no parecen mantenerse activas ni actualizadas | Las consultas destacadas de la plataforma siguen siendo las de 2020-2021; el COSOC se renueva cada 4 años (período 2023-2027) y solo incluye a organizaciones ya constituidas; demandas recogidas en los talleres del PLADECO, como ampliar los tipos de reciclaje, seguían pendientes años después | (1) Los canales existen, pero pierden vigencia y visibilidad: el problema es la actualización. (2) Los mecanismos privilegian a quienes ya participan: el problema es quién queda dentro y quién queda fuera |

* Archivo: presentación en [`encargos/Encargo_2/`](encargos/Encargo_2)

## Avance 20-08-2026

### 1. Problemática y enmarque

#### Problemática

El Parque Mahuida reconoce oficialmente que su zona de alta montaña presenta riesgo de deslizamientos, pero no cuenta con un sistema que permita saber en tiempo real qué personas están recorriendo los senderos ni si alguien se atrasó en su retorno.

#### Contexto

La Reina tiene un 48,1% de su superficie en zonas de riesgo de deslizamiento, el porcentaje más alto de la Región Metropolitana, y el sector montañoso del Parque Mahuida está identificado dentro de esa zona. En rutas de alta dificultad como Cerro La Cruz (2.554 msnm, 14,2 km, hasta 10 horas de ascenso), el registro de visitantes sigue dependiendo de anotaciones manuales, planillas Excel recientes y llamadas telefónicas puntuales a media tarde, sin ningún mecanismo de trazabilidad continua durante el recorrido.

#### Enmarques

1. **Riesgo identificado, control básico** — el municipio reconoce el riesgo, pero el control de las personas en terreno depende de señalética y criterio humano, no de datos en tiempo real.
2. **Se sabe dónde está el peligro, no dónde están las personas** — existe mapa de zonas de riesgo, pero no información en tiempo real sobre quién está recorriendo esas zonas.

### 2. Datos cualitativos y cuantitativos provenientes de fuentes

#### Datos cuantitativos

##### PLADECO La Reina 2019-2025
La Reina tiene un 48,1% de su superficie en zonas con riesgo de deslizamientos de tierra, el porcentaje más alto de la Región Metropolitana. Entre 2014 y 2019 hubo 7 incendios forestales en la comuna, que afectaron aproximadamente 11,5 hectáreas, principalmente en la zona precordillera cercana al parque.
* Fuente: PLADECO La Reina 2019-2025

##### Parque Mahuida / Municipalidad de La Reina (información oficial)
El sendero Cerro La Cruz llega a 2.554 msnm, con 14,2 km y hasta 10 horas de duración — la ruta de mayor riesgo del parque. Para señalizar solo 10 km de senderos de montaña, el parque trasladó 80 estacas (800 kilos) en 3 viajes de helicóptero.
* Fuente: Parque Mahuida y Municipalidad de La Reina (información oficial)

##### Entrevistas propias a guardaparques (20-08-2026)
Según los guardaparques Leo y Fernanda Barrios, los rescates bajaron de un promedio de 2 a 3 casos por mes (con guardaparque único, antes del equipo actual) a 1-2 casos cada 3 meses tras la incorporación de un equipo completo hace un año.
* Acotación: Este es un dato observacional recogido en entrevista, no una cifra oficial publicada por el parque.

#### Datos cualitativos

##### Entrevista Leo, guardaparque Parque Mahuida (20-08-2026)
Leo explicó el funcionamiento actual del registro de visitantes y del seguimiento en ruta. Según el profesional, el registro varía según el día y la dificultad del sendero: en senderos de baja dificultad solo se anotan datos básicos, mientras que en rutas de alta montaña (Cerro La Cruz, Morro La Reina, Cerro San Ramón) se exige además registro en Socorro Andino y se establece una hora límite de bajada, verificada mediante una llamada telefónica entre la 1 y 2 PM.

El guardaparque confirmó explícitamente que no existe seguimiento en tiempo real: "no sabemos en vivo, no tenemos seguimiento en vivo." También describió un sistema informal de puntos de corte por tiempo en rutas de alta dificultad (por ejemplo, un máximo de 45 minutos para llegar a un punto de control), que actualmente está "en marcha blanca" y aún no ha sido publicado formalmente por el parque.

Respecto a la cobertura de señal, indicó que varía según la compañía telefónica: WOM tendría la mejor cobertura dentro del parque, mientras que Movistar sería la más deficiente, con visitantes que pierden señal desde el inicio de algunos senderos. La comunicación con quienes están en ruta depende exclusivamente de llamadas desde un celular exclusivo del equipo de guardaparques.

Sobre la exigencia de grupos mínimos de dos personas y mayoría de edad para Cerro La Cruz, Leo señaló que no se trata de una obligación formal sino de una recomendación de precaución, y que el 100% de los incidentes atendidos correspondió a personas que iban acompañadas.

##### Entrevista Fernanda Barrios, guardaparque Parque Mahuida (20-08-2026)
Fernanda confirmó de manera independiente varios de los puntos señalados por Leo. Indicó que el sistema de registro cambió de papel a una planilla Excel hace aproximadamente un mes, y que anteriormente solo se aplicaba un registro más riguroso a quienes iban a senderos de altas cumbres. Señaló textualmente que "sería lo ideal tener también un sistema, una plataforma", mientras el equipo intenta automatizar manualmente la planilla con apoyo de herramientas de inteligencia artificial genéricas.

Respecto al seguimiento en ruta, coincidió en que "no sabemos dónde está hasta que sale", y describió que en el sendero Guayacán —donde la gente tiende a perderse con mayor frecuencia— el único método de apoyo disponible es que los visitantes envíen fotografías de su ubicación para ser guiados telefónicamente.

Sobre la cobertura de comunicación, indicó que la señal celular es intermitente y varía por compañía, y añadió un dato adicional relevante: incluso las radios internas del equipo de guardaparques pierden cobertura dentro del bosque, lo que dificulta la comunicación entre el personal en terreno y la administración del parque.

* Acotación: Ambas entrevistas fueron realizadas en terreno como parte del levantamiento propio del equipo, y se complementan con registro fotográfico del parque (cuaderno de registro, señalética y puntos de control) disponible en la carpeta [`imagenes/`](imagenes). Los audios y las preguntas están en [`entrevista/Entrevistas_Guardaparques/`](entrevista/Entrevistas_Guardaparques).

##### Reglamento del Parque Mahuida (información oficial)
El parque exige credencial presencial e intransferible para el ingreso, con límite de un acompañante sin costo adicional. Se prohíbe pernoctar, encender fuego, arrancar vegetación y abandonar mascotas; estas deben portar correa y su acceso está limitado hasta el punto conocido como "la antena". El horario general de funcionamiento es de 8:00 a 19:00 horas, con horarios de ascenso diferenciados según sendero (por ejemplo, Cerro La Cruz hasta las 9:00 AM).
* Acotación: El reglamento evidencia un control riguroso sobre el acceso al parque, que contrasta con la ausencia de seguimiento una vez que el visitante ya se encuentra en el sendero.

### 3. Desglose de entrevistas por pregunta, con clasificación cuali/cuanti

Aplicando la clasificación de datos vista en clase (separar cada dato en cuantitativo o cualitativo antes de analizar), se desglosan a continuación ambas entrevistas pregunta por pregunta.

#### Entrevista a Leo, guardaparque Parque Mahuida

**Pregunta 1 — Frecuencia de extravíos y rescates**

¿Con qué frecuencia se pierde o se atrasa gente en los senderos, sobre todo en Cerro La Cruz? ¿Han tenido que salir a buscar a alguien en el último tiempo?

El equipo actual de guardaparques lleva un año completo trabajando; antes hubo un período de prueba con un solo guardaparque. En esa etapa previa, los rescates/extravíos ocurrían entre 2 y 3 veces por mes. Desde que está el equipo completo, la cifra bajó a 1-2 casos cada 3 meses. Las causas actuales suelen ser fortuitas: torceduras de tobillo, caídas o deshidratación en época estival por mal manejo del agua.

| Dato | Tipo |
|---|---|
| Antigüedad del equipo actual (1 año) | Cuanti |
| Rescates antes del equipo completo: 2-3/mes | Cuanti |
| Rescates actuales: 1-2 cada 3 meses | Cuanti |
| Causas típicas (torcedura, caída, deshidratación) | Cuali |
| Explicación de por qué bajó (mejores indicaciones al ingreso) | Cuali |

**Pregunta 2 — Registro actual de entrada y salida**

¿Cómo funciona hoy el control de quién entra y sale? ¿Queda registrado en papel, en el QR, o de alguna otra forma?

El flujo de visitantes es muy desigual: de jueves a domingo llegan entre 300 y 400 personas, mientras que de lunes a miércoles a veces no se superan las 50. En días de baja afluencia, los porteros logran hacer un registro manual completo. En días de alta afluencia, hay 1 a 2 personas dedicadas al registro. En senderos de baja dificultad solo se anota nombre y sendero; en senderos de alta dificultad (Cerro La Cruz, Morro La Reina, Cerro San Ramón) se exige además registro en Socorro Andino, hora límite de bajada y una llamada de verificación entre la 1 y 2 PM.

| Dato | Tipo |
|---|---|
| Visitantes fin de semana: 300-400 | Cuanti |
| Visitantes entre semana: menos de 50 | Cuanti |
| Personal dedicado al registro (1 entre semana, 2 fin de semana) | Cuanti |
| Horario de llamada de verificación (1-2 PM) | Cuanti |
| Diferencia de exigencia de registro según dificultad del sendero | Cuali |
| Explicación del porqué del registro diferenciado | Cuali |

**Pregunta 3 — Seguimiento en ruta**

Una vez que la persona ya entró al sendero, ¿tienen alguna forma de saber dónde va o si sigue el ritmo normal, o solo se sabe cuando vuelve a la entrada?

El guardaparque afirmó explícitamente: "no sabemos en vivo, no tenemos seguimiento en vivo." Solo se sabe a qué sendero fue cada persona por el registro de entrada. Existe un sistema informal de "puntos de corte por tiempo" en senderos de alta dificultad: por ejemplo, un máximo de 45 minutos para llegar al punto conocido como "la antena"; si el visitante se demora más, se asume que no está en condiciones de completar la ruta. Este sistema está "en marcha blanca" y aún no se ha publicado en la página web del parque.

| Dato | Tipo |
|---|---|
| Punto de corte de 45 minutos hasta "la antena" | Cuanti |
| Tiempo promedio de Cerro La Cruz (5-6 horas) | Cuanti |
| "No sabemos en vivo, no tenemos seguimiento en vivo" (cita textual) | Cuali |
| Sistema de puntos de corte está "en marcha blanca", no publicado | Cuali |
| Apoyo actual: mapas físicos, señalética, presencia en app SUDA | Cuali |

**Pregunta 4 — Cobertura de señal y comunicación**

¿Cómo es la cobertura de señal (celular/radio) en la zona alta? ¿Cómo se comunican con alguien que está en la montaña si pasa algo?

El uso de radios es muy bajo (aproximadamente 1 de cada 100 personas). La cobertura celular varía por compañía: WOM tendría la mejor cobertura (llega incluso más allá de Morro La Reina hacia Cerro La Cruz), Entel sería regular, y Movistar la peor, con visitantes que pierden señal desde el inicio mismo de los senderos. La comunicación con quienes están en ruta se hace exclusivamente por teléfono, desde un celular exclusivo del equipo de guardaparques. De aproximadamente 500 visitantes un sábado, solo 20 a 40 van a senderos de alta dificultad, lo que representa un máximo de 40 llamadas de verificación en un día.

| Dato | Tipo |
|---|---|
| Uso de radios: ~1 de cada 100 personas | Cuanti |
| Ranking de cobertura por compañía (WOM > Entel > Movistar) | Cuanti (categórico) |
| Visitantes a senderos de alta dificultad: 20-40 de 500 | Cuanti |
| Llamadas de verificación por día: hasta 40 | Cuanti |
| Explicación de por qué Movistar falla desde el inicio del sendero | Cuali |
| Único canal de comunicación: teléfono del equipo | Cuali |

**Pregunta 5 — Regla de grupo mínimo y mayoría de edad**

Lo de los grupos mínimos de 2 personas y el requisito de mayoría de edad para Cerro La Cruz, ¿de dónde salió esa regla? ¿Ha habido algún incidente que la haya motivado?

Según Leo, no es una obligación formal, sino una recomendación de precaución que probablemente surgió de un criterio informal de una administración anterior del parque, cuya página web no se actualiza hace años. Si una persona con experiencia llega sola, no se le impide el ingreso. El 100% de los incidentes atendidos por el equipo correspondió a personas que iban acompañadas, y el aviso siempre llegó a través de un acompañante, familiar o amigo cercano.

| Dato | Tipo |
|---|---|
| 100% de los incidentes atendidos fue con personas acompañadas | Cuanti |
| La regla no es obligación, es sugerencia (aclaración explícita) | Cuali |
| Página web del parque no se actualiza hace años | Cuali |
| Lógica detrás de la sugerencia (tener apoyo en primeros auxilios) | Cuali |

---

#### Entrevista a Fernanda Barrios, guardaparque Parque Mahuida

**Pregunta 1 — Frecuencia de extravíos y rescates**

¿Con qué frecuencia se pierde o se atrasa gente en los senderos, sobre todo en Cerro La Cruz? ¿Has tenido que salir a buscar a alguien en el último tiempo?

Según Fernanda, la frecuencia de personas perdidas es baja, porque el sendero está bien señalizado y se dan indicaciones al ingreso, además de pedir a los visitantes llevar la ruta descargada. A ella personalmente no le ha tocado hacer un rescate. En incidentes graves de altas cumbres, el parque no realiza la evacuación: da aviso a Socorro Andino, que es quien evacúa; el equipo del parque solo apoya con primeros auxilios mientras llega ese apoyo externo.

| Dato | Tipo |
|---|---|
| A Fernanda no le ha tocado hacer rescates directamente | Cuanti (frecuencia nula en su experiencia) |
| Práctica de pedir ruta descargada a los visitantes | Cuali |
| Protocolo: Socorro Andino evacúa, el parque solo asiste | Cuali |
| Explicación de por qué la frecuencia es baja (señalética + indicaciones) | Cuali |

**Pregunta 2 — Registro actual de entrada y salida**

¿Cómo funciona hoy el control de quién entra y sale? ¿Queda registrado en papel, en el QR, o de alguna otra forma?

El sistema cambió hace aproximadamente un mes. Antes todo se anotaba en hoja de papel, y solo a quienes iban a rutas de altas cumbres (Tascún) se les hacía un registro más riguroso, con declaración jurada y aviso a Socorro Andino. Ahora todos los senderos se registran en una planilla Excel. Fernanda señaló textualmente: "sería lo ideal que tuviésemos también un sistema, una plataforma", y comentó que el equipo intenta automatizar manualmente el Excel con apoyo de herramientas de inteligencia artificial genéricas, pero sin contar con un sistema real.

| Dato | Tipo |
|---|---|
| Cambio de papel a Excel: hace ~1 mes | Cuanti (temporalidad) |
| Registro previo diferenciado solo para altas cumbres | Cuali |
| "Sería lo ideal tener una plataforma" (cita textual) | Cuali |
| Uso de IA genérica para intentar automatizar el Excel | Cuali |

**Pregunta 3 — Seguimiento en ruta**

Una vez que la persona ya entró al sendero, ¿tienen alguna forma de saber dónde va o si sigue el ritmo normal, o solo se sabe cuando vuelve a la entrada?

Fernanda confirmó, de forma independiente a Leo: "no sabemos dónde está hasta que sale." Dependen del teléfono del visitante, a quien se le pide anotar el número del parque. En el sendero Guayacán, donde la gente tiende a perderse con más frecuencia, el único apoyo disponible es que los visitantes envíen fotos de su ubicación para ser guiados. A quienes van a altas cumbres se les pide comunicarse a partir de la 1 PM, con un horario máximo de retorno; desde la tarde el equipo llama para verificar estado y ubicación.

| Dato | Tipo |
|---|---|
| Horario de inicio de llamadas de verificación (1 PM) | Cuanti |
| "No sabemos dónde está hasta que sale" (cita textual) | Cuali |
| Guayacán identificado como el sendero donde más se pierde la gente | Cuali |
| Método improvisado: visitantes envían fotos para ser guiados | Cuali |

**Pregunta 4 — Cobertura de señal y comunicación**

¿Cómo es la cobertura de señal, como celular o radio, en la zona alta? ¿Cómo se comunican con alguien que está en la montaña?

La señal es intermitente y varía según compañía; Fernanda usa Claro y la describe como no muy buena, mientras que WOM andaría mejor (coincide con lo señalado por Leo). Agregó un dato nuevo: ni siquiera las radios internas del equipo de guardaparques funcionan bien dentro del bosque — incluso el personal de la administración, ubicado más abajo, puede no recibir las comunicaciones de radio desde el sendero.

| Dato | Tipo |
|---|---|
| Comparación de cobertura por compañía (Claro deficiente, WOM mejor) | Cuanti (categórico) |
| Fallas de radio interna dentro del bosque | Cuali |
| La administración (abajo) a veces no recibe las radios del sendero | Cuali |

**Pregunta 5 — Regla de grupo mínimo y mayoría de edad**

Lo de los grupos mínimos de dos personas y el requisito de mayoría de edad para Cerro La Cruz, ¿de dónde salió esa regla? ¿Ha habido algún incidente que la haya motivado?

Fernanda coincidió con Leo: no es una regla formal, sino una recomendación de precaución, pensada sobre todo para personas sin experiencia. Si el guardaparque evalúa que la persona tiene las capacidades y conocimientos necesarios, no se le pone problema para ir sola. La única exigencia real y más estricta aplica a menores de edad, quienes sí deben ir acompañados de un adulto responsable por temas de responsabilidad ante un eventual accidente.

| Dato | Tipo |
|---|---|
| Confirmación cruzada con Leo: no es obligación, es sugerencia | Cuali |
| Exigencia real y distinta para menores de edad (adulto responsable) | Cuali |
| Criterio de evaluación caso a caso por parte del guardaparque | Cuali |

## Encargos 3 y 4 · Iteración y profundización

### 1. De dato a insight

Aplicando las cuatro etapas cognitivas vistas en clase al dato principal de la investigación:

| Etapa | Contenido |
|---|---|
| Dato | "El 48,1% de la superficie de La Reina está amenazada por remoción en masa" (PLADECO) |
| Información | Al cruzar ese dato con el Plan Regulador Metropolitano de Santiago (PRMS), la zona de mayor riesgo geofísico de la comuna, el Área Montañosa Quebrada O-16, queda justo al oriente del Parque Mahuida, donde están los senderos de alta montaña |
| Hallazgo | El parque ha invertido en motos eléctricas, cámaras de vigilancia autónomas y señalética, pero todas esas inversiones vigilan el terreno o la infraestructura, nunca a las personas que caminan por los senderos |
| Insight | Existe una desconexión entre el nivel de riesgo que el propio municipio reconoce en su planificación y la capacidad de saber, en cualquier momento, dónde está cada persona expuesta a ese riesgo |

### 2. Metodología aplicada

**Método 1 — Entrevista en terreno.** Ir al lugar donde ocurre el problema y preguntarle a quien lo vive a diario. Se aplicó a los guardaparques Leo y Fernanda Barrios en la Plaza de los Senderos (20-08-2026), por separado, para triangular los datos (ver Avance 20-08-2026).

**Método 2 — Entrevista de evocación.** Sacar a la persona de la situación real y hacerla imaginar un escenario hipotético, para obtener respuestas más honestas y menos condicionadas por lo que "se supone" que debe responder. Se aplicó a 4 senderistas (Pablo, Nemesio, José y Gonzalo) al terminar su caminata por la Quebrada de Guayacán. Preguntas:

1. ¿El recorrido tiene suficiente seguridad? ¿Sientes que hay vigilancia, o en caso de un problema estarías solo?
2. ¿Conocías algo relevante de la ruta antes de subir? ¿Tuviste algún problema de señalética?
3. ¿Alguien te dio una referencia de cuánto dura la subida?
4. Si te hubiera pasado algo, ¿tu primera opción sería llamar a alguien?
5. Los guardaparques llaman por teléfono para hacer seguimiento. Si no tuvieras señal, ¿qué crees que pasaría?
6. Si el parque supiera aproximadamente por qué tramo vas, ¿te daría más tranquilidad?
7. ¿Dirías que este sendero es seguro? ¿Por qué?

### 3. Entrevistas a senderistas (Quebrada de Guayacán)

#### Hallazgos generales

* Ninguno percibió vigilancia activa, pero la mayoría se sintió seguro igual.
* Ninguno conocía de antemano el sistema de llamadas de control de los guardaparques.
* 3 de 4 reaccionaron de forma positiva a la idea de un "punto de control".
* Contrapunto: Gonzalo prefiere la autonomía antes que el monitoreo; no todos reciben la propuesta igual.

#### Respuestas por senderista

| Senderista | Percepción de seguridad | Sin señal | Punto de control |
|---|---|---|---|
| Pablo | No vio vigilancia; confía en ir con precaución y bastones de trekking. Recomienda descargar el mapa porque al inicio hay varias bifurcaciones | Se guía con AllTrails, que sigue registrando por GPS sin señal | Valora más su app con GPS |
| Nemesio | Se sintió seguro porque el sendero estaba concurrido: "había gente cerca mío, siempre". Vio señaléticas caídas | "No reaccionaría porque no me llegaría nada... me extrañaría" | "Igual estaría bueno" |
| José | Seguro, pero no libre de riesgo; hay un tramo donde se escala con manos y pies y no hay señalética | "Estaría bastante nervioso y complicado", aunque lo asume como parte del riesgo | "Sentiría mucha más tranquilidad si es que tuviera un punto de referencia" |
| Gonzalo | "Bastante seguro"; la señalética hace difícil perderse | Se orienta con referencias visuales, como ver Santiago; el teléfono es su tercera o cuarta opción | Le daría "más lo mismo": "es un poco de responsabilidad de cada uno" |

| Dato | Tipo |
|---|---|
| 4 senderistas entrevistados al terminar la ruta | Cuanti |
| 3 de 4 valoran positivamente un punto de control | Cuanti |
| Ninguno conocía de antemano el sistema de llamadas | Cuanti |
| Estacas caídas o retiradas y un tramo de trepada sin señalética | Cuali |
| Uso de apps propias (AllTrails) como respaldo sin señal | Cuali |
| La seguridad entendida como responsabilidad personal (Gonzalo) | Cuali |

* Acotación: José además trabaja en el parque y conoce el sistema desde dentro, por lo que su respuesta tiene más peso. Los videos y la transcripción están en [`entrevista/Entrevistas_Senderistas/`](entrevista/Entrevistas_Senderistas).

### 4. Datos nuevos

| Dato | Tipo |
|---|---|
| Mahuida es, junto al Cerro Manquehue y El Carbón, una de las cumbres más visitadas de la Región Metropolitana | Cuanti |
| La superficie del parque cambia según la fuente: 140 ha (PLADECO), 160 ha (La Tercera) y 170 ha (sitios turísticos) | Cuanti |
| El acceso es solo en vehículo particular o en 3 líneas de bus (403, D02 y 422) que dejan a 600 m | Cuanti |
| La RENAMU Mahuida es la tercera Reserva Natural Municipal de Chile, después de Arica y Cartagena | Cuanti |
| El Gobierno de Santiago destinó cerca de $45.000 millones a equipos de rescate para Socorro Andino, UNIREM y Bomberos | Cuanti |
| SENAPRED identificó 405 puntos críticos en la Región Metropolitana (falta confirmar si Mahuida está entre ellos) | Cuanti |
| El PRMS identifica el sector montañoso cercano al parque como zona de riesgo geofísico por remoción en masa | Cuali |
| El parque recibe regularmente a colegios completos y agrupaciones de adultos mayores | Cuali |
| Existe un protocolo formal para subir a las altas cumbres fuera del horario normal, pero el control sigue siendo manual | Cuali |
| Desde 2025 el parque usa motos eléctricas Gogoro y cámaras autónomas: ya está en modo de modernización tecnológica | Cuali |
| SENAPRED tiene un mapa público, el Visor Chile Preparado, que cruza datos de SERNAGEOMIN, CONAF, el IGM y los municipios | Cuali |

* Fuentes: PLADECO La Reina 2019-2025, La Tercera (2025), Radio Universidad de Chile (2025), Gobierno de Santiago (2026), SENAPRED, parquemahuida.cl, Tripadvisor y Andeshandbook.
* Acotación: buscar también en fuentes de turismo y reseñas, no solo institucionales, reveló el dato de posicionamiento (una de las cumbres más visitadas de la RM), que no aparecía en ningún documento oficial. La diferencia en la superficie es en sí un hallazgo: ni siquiera el tamaño del parque está centralizado.

### 5. Stakeholders

| Actor | Tipo | Rol en el problema |
|---|---|---|
| Senderistas de alta montaña | Usuario primario | Usan el sistema; están expuestos al riesgo |
| Visitantes ocasionales (familias, colegios, adultos mayores) | Usuario secundario | Circulan por las rutas fáciles; no necesitan el dispositivo, pero sí información |
| Guardaparques Mahuida | Usuario operador | Hoy hacen el control manual; usarían el panel de monitoreo |
| Corporación Parque Mahuida | Institución municipal | Administra la reserva desde 2020; es dueña del problema y decide si implementar |
| Dirección de Seguridad (MLR) | Institución municipal | Ya gestiona la vigilancia tecnológica del parque (motos, cámaras) |
| Unidad de Gestión del Riesgo de Desastres y Emergencias (MLR) | Institución municipal | Protocolo de emergencias comunal; coordinaría la respuesta si alguien no vuelve |
| Cuerpo de Socorro Andino | Institución externa | Responde los rescates reales en montaña en la RM |
| UNIREM (Bomberos) | Institución externa | Unidad de rescate especializada, que ya recibe inversión regional |
| SENAPRED | Institución estatal | Gestión de riesgo a nivel nacional, con mapas de amenaza públicos |

* Acotación: el parque también lo usan el Club de Equitación, la SOECH (escultores) y el Museo Campesino. Mahuida es multiuso, por lo que el dispositivo es solo para quien va a las rutas de riesgo, no para todo el parque.

### 6. Problema definido

Mahuida es una de las cumbres más visitadas de la Región Metropolitana y la tercera Reserva Natural Municipal del país, con inversión tecnológica activa en vigilancia del espacio (motos eléctricas y cámaras autónomas, 2025). El municipio también reconoce oficialmente, en su PLADECO, que la zona montañosa colindante es la de mayor riesgo geofísico de la Región Metropolitana. Pese a ese doble reconocimiento, como destino relevante y como zona de riesgo, el control de las personas que ingresan a los senderos de alta montaña sigue siendo un registro presencial (en papel o Excel), sin ningún mecanismo de trazabilidad en tiempo real ni diferenciación clara entre el visitante ocasional y quien va a la zona de riesgo real.

* Acotación: un sistema de trazabilidad por puntos no solo ayudaría al parque. En un rescate real, podría entregar a Socorro Andino o UNIREM el último punto conocido de la persona, reduciendo el tiempo de búsqueda; hoy esos equipos llegan a ciegas a una montaña donde el único registro es la planilla de entrada.
* Archivos: [`encargos/Encargo_3/Encargo_3.pdf`](encargos/Encargo_3/Encargo_3.pdf) y [`encargos/Encargo_4/Encargo4.pdf`](encargos/Encargo_4/Encargo4.pdf)

## Caso y soluciones

### 1. Cruce del caso con referentes

| | Parque Mahuida (caso) | UTMB LiveTrail (referente directo) | Disney MagicBand (referente indirecto) |
|---|---|---|---|
| Contexto | Rutas de alta montaña sin cobertura celular garantizada | Carreras de montaña | Parques temáticos extensos |
| Identificación | Registro en la entrada | Pulsera con chip por corredor | Pulsera con chip |
| Ubicación | Desconocida hasta que la persona vuelve | Paso registrado automáticamente en checkpoints; la organización ve el recorrido | Paso registrado automáticamente en puntos determinados, sin GPS en vivo |
| Qué detecta | Solo el no-retorno, con llamadas | Cuando alguien no aparece donde debería | Dónde estuvo la persona, aproximadamente |
| Emergencia | Llamada del visitante o de su acompañante | Canal SOS | — |

**Contexto en común:** controlar el recorrido de personas en zonas de montaña y detectar a tiempo cuando alguien se desvía, se atrasa o no llega (directo), y conocer la ubicación aproximada de una persona dentro de un espacio amplio mediante puntos de control, sin que tenga que hacer acciones constantemente (indirecto).

### 2. Primera propuesta: pulsera + tótems para Cerro La Cruz

1. **Al entrar:** el senderista elige el sendero, dice cuántas personas van con él y recibe una pulsera.
2. **En el camino:** hay tótems en puntos por donde la gente ya pasa. Al acercar la pulsera queda registrado hasta dónde llegó y a qué hora. El tótem funciona solo, sin señal de celular.
3. **Guardaparques:** ven en una pantalla por qué tótems pasó cada grupo, si alguien se demora más de lo normal entre un punto y otro y cuánta gente hay en el sendero.
4. **Al salir:** se devuelve la pulsera y se cierra el registro.

La idea evita a propósito el seguimiento en tiempo real, que es demasiado difícil de lograr: se basa en el paso por puntos clave y en el conteo de pulseras entregadas. Solo se aplica a Cerro La Cruz, porque en el sendero fácil (3 km) nadie se pierde ni necesita rescate, mientras que Cerro La Cruz sí es riesgoso (14,2 km, cerca de 5 horas de subida, grupo y mayoría de edad recomendados). Los senderos fácil y medio se quedan con el código QR de información, porque ahí lo que faltaba era un mapa digital, no seguridad.

* Archivo: [`Soluciones/Caso y Soluciones.pdf`](Soluciones/Caso%20y%20Soluciones.pdf)

## Encargo 5 · Recorrido a la solución

**Problema de partida:** el Parque Mahuida no puede hacer un seguimiento continuo de los senderistas en sus rutas de alta montaña. Es especialmente crítico en Cerro La Cruz (2.554 msnm, 14,2 km y hasta 10 horas), en una comuna con el 48,1% de su superficie en riesgo de deslizamiento. El parque depende de registros manuales, Excel y llamadas puntuales, sin poder detectar a tiempo atrasos o la falta de retorno de un visitante.

### 1. Crazy 8

Cada integrante generó 8 ideas en 8 minutos (32 en total). Agrupadas:

| Familia | Ideas |
|---|---|
| Dispositivo personal | Baliza satelital con SOS, pulsera NFC/RFID, pulsera con GPS, pulsera biométrica que detecta inmovilidad, reloj con pulso y detección de caídas, llavero con GPS, GPS + SOS tipo Garmin |
| Puntos en el sendero | Puntos de check-in físicos, postes con lectores, tótems o estacas con botón SOS, botón de pánico cada 2 km, red de repetidores LoRa, red Bluetooth de largo alcance |
| Software y control | App que funciona sin internet y sincroniza en puntos con señal, "modo montaña" con track GPS, geocercas, aforo digital de entradas y salidas, central de monitoreo en la Plaza de los Senderos, códigos QR por tramo, Life360 |
| Otras | Compañero de ruta con check-in cruzado, drone de patrullaje, bengalas, silbato de infrasonido, chalecos por color de ruta, luces nocturnas, puntos de encuentro numerados, kit con radio, panel de información |

Lo más importante a recalcar fue la **falta de señal en las zonas de riesgo** y la **necesidad de detectar atrasos o no-retornos**. La mezcla de ideas fue una pulsera o dispositivo GPS con botón SOS, geocercas y registro de entrada y salida.

### 2. SCAMPER

| Letra | Pregunta | Respuesta |
|---|---|---|
| S · Sustituir | ¿Qué podemos reemplazar? | La señal celular por comunicación satelital o una red LoRa de bajo consumo entre postes |
| C · Combinar | ¿Qué podemos unir? | La pulsera con el registro de entrada y salida: el mismo dispositivo es "ticket" y rastreador |
| A · Adaptar | ¿Qué podemos traer de otro contexto? | El monitoreo de pulso y ritmo y la detección de impactos fuertes (como Crash Detection de Apple), aplicada a caídas en la montaña |
| M · Modificar | ¿Qué podemos aumentar, reducir o alterar? | Transmitir la ubicación cada 10-15 min en vez de en vivo, para que la batería dure las 10 horas |
| P · Proponer otros usos | ¿Qué otra función podría tener? | Mapas de calor de afluencia y de los tramos más usados o riesgosos |
| E · Eliminar | ¿Qué podemos quitar? | El registro manual en papel o Excel |
| R · Reorganizar | ¿Qué pasa si cambiamos la lógica? | Alertar solo por excepción: cuando alguien no vuelve a la hora estimada o sale de la geocerca |

### 3. Seis sombreros

| Sombrero | Respuesta |
|---|---|
| Blanco · Evidencia | Se sabe que el 48,1% de La Reina tiene riesgo de deslizamiento y que Cerro La Cruz llega a 10 horas sin señal; falta el costo real de un dispositivo y saber si el parque tiene presupuesto o convenios |
| Rojo · Intuición | Da confianza y tranquilidad a guardaparques, familias y senderistas, como se vio en las entrevistas de evocación |
| Negro · Riesgo | Costo de implementación, resistencia a llevar un dispositivo adicional y falta de mantenimiento de la red |
| Amarillo · Valor | Funciona si se integra al registro que ya existe en la caseta, sin pasos extra, con un registro digital centralizado |
| Verde · Alternativas | Un "llavero SOS" simple solo para emergencias, con el GPS continuo como opción |
| Azul · Proceso | Monitoreo por excepción: más liviano, barato de mantener y fácil de escalar a otras rutas |

### 4. Matriz de Pugh

* **A · Sistema satelital adaptativo:** pulsera con GPS, botón SOS, detección de caídas y geocercas; transmite por satélite cada 10-15 min.
* **B · Red de trazabilidad por postes:** tótems con lectores que registran el paso de cada senderista (como en el trail running), conectados por LoRa hasta un punto con señal, con botón SOS en cada poste y aforo digital en portería.
* **C · App offline + monitoreo biométrico:** app con "modo montaña" que guarda el track GPS sin internet y un smartwatch que detecta inmovilidad.

| Criterio | Datum | A | B | C |
|---|---|---|---|---|
| Detección de emergencia sin señal (F) | S | + | + | S |
| Autonomía de batería | S | − | + | − |
| Costo de implementación | S | + | − | + |
| Facilidad de uso para el senderista | S | S | S | S |
| Integración con el proceso de portería | S | S | + | + |
| Escalabilidad a otras rutas | S | S | + | + |

**Resultado:** la B es la mejor puntuada. Es la más robusta en el criterio factor (detección sin señal), tiene la mejor autonomía porque los tótems no dependen de la batería del senderista y escala fácil a otras rutas; su debilidad es el costo inicial de la infraestructura fija. La A destaca en innovación por la detección de caídas, pero depende de la batería personal. La C es la más económica y fácil de integrar, pero depende del smartwatch del usuario.

* Acotación: quedó fuera la idea de sumar una detección de caídas al estilo de Apple, que llame sola a emergencias pero se pueda anular si no fue grave, junto con signos vitales y ritmo en tiempo real. No se logró integrar a la propuesta.
* Archivos: [`encargos/Encargo_5/Encargo_5.pdf`](encargos/Encargo_5/Encargo_5.pdf) y [`encargos/Recorrido de la solución.pdf`](encargos/Recorrido%20de%20la%20soluci%C3%B3n.pdf)

## Certamen 1 · Presentación de la propuesta

La presentación recorre contexto, problemática, levantamiento en terreno, enmarque, objetivos, referentes, genealogía de la propuesta y bibliografía.

### 1. Enmarque

| Lo que se tiene | Lo que falta |
|---|---|
| Señalética, vigilancia, tecnología y un mapa oficial de riesgo | Saber dónde está la gente una vez que entra |

### 2. Objetivos

#### Objetivo general
Diseñar un sistema de trazabilidad y monitoreo para senderistas de alta montaña en el Parque Mahuida, que permita registrar sus recorridos, detectar atrasos en los tiempos estimados y facilitar una respuesta oportuna ante situaciones de emergencia.

#### Objetivos específicos
1. Identificar las principales brechas de seguimiento y monitoreo de senderistas durante sus recorridos en las rutas de alta montaña, considerando los procesos actuales de registro y supervisión.
2. Determinar los puntos críticos, tiempos de recorrido y momentos de riesgo de las rutas seleccionadas, para establecer criterios de alerta y seguimiento.
3. Diseñar un sistema de trazabilidad que integre la información relevante del senderista y de los equipos de respuesta, permitiendo detectar atrasos y comunicar oportunamente situaciones de riesgo.

### 3. Referentes

La ficha completa de cada uno está en [`Referente/Referentes.pdf`](Referente/Referentes.pdf).

| Referente | Tipo | Qué aporta a Mahuida | Límite o diferencia |
|---|---|---|---|
| [UTMB LiveTrail](https://montblanc.utmb.world/es/races-runners/other-information/LiveTrail) | Directo · registro en puntos de control | Conocer el último punto de paso y registrar tiempos | Es una competición deportiva |
| [Garmin inReach](https://www.garmin.com/) | Directo · comunicación de emergencia | Una vía de aviso independiente del celular | Usa red satelital, no LoRa |
| [Safety Passport](https://play.google.com/store/apps/details?id=com.duomo.pasaportetdp) | Directo · itinerarios y último punto conocido | Asociar identidad, recorrido y último punto informado | No es localización continua ni comunicación de emergencia |
| [TickTalk](https://www.myticktalk.com/) | Indirecto · aviso a terceros | Alertar a una persona encargada cuando ocurre un evento | Depende de la señal celular |
| [Disney MagicBand](https://disneyworld.disney.go.com/guest-services/magicband-plus/) | Indirecto · identificación sencilla | Pocos pasos y puntos de interacción reconocibles | Otra tecnología, alcance y propósito |
| [Cyclers](https://mwm.ai/es/apps/cyclers-bike-route-planner/1213867271) | Indirecto · información por tramos | Diferenciar tramos por riesgo, no solo por dificultad | No es una solución de rescate |
| [Eco-Counter PYRO-Box Evo](https://es.eco-counter.com/soluciones/productos/piro-box-evo) | Contador automático de personas | Detección sin botón y autonomía en exterior | Cuenta personas, pero no las identifica |
| [Talkaphone Wireless Blue Light Tower](https://www.talkaphone.com/products/blue-light-phones/wireless-tower/) | Tótem de asistencia | Botón de emergencia, aviso luminoso y electrónica dentro de un poste | Usa celular o IP, no LoRa |
| [Milesight EM300-TH](https://www.milesight.com/iot/product/lorawan-sensor/em300-th) | Sensor ambiental inalámbrico | Encapsulado resistente, autonomía y envío inalámbrico de mediciones | LoRaWAN no es compatible con cualquier enlace LoRa; no mide lluvia |
| [U.S. Forest Service](https://www.fs.usda.gov/) | Constructivo · postes y orientación | Preguntas sobre postes, resistencia, ubicación y mantenimiento | No garantiza que el anclaje sirva en Mahuida |
| [National Park Service · Wayside Exhibits](https://www.nps.gov/features/hfc/guidelines/) | Constructivo · paneles de exterior | Escala humana, legibilidad y adaptación al paisaje | En cumbres requiere evaluación adicional |
| [New York State Parks](https://parks.ny.gov/) | Constructivo · sistemas de señalización | Dimensiones, señalética por puntos y coherencia formal | Criterios de otro territorio |

### 4. Genealogía de la propuesta

Ideas del Crazy 8 que se mantienen en la propuesta:

| Idea | Qué aporta |
|---|---|
| Tótems con lector | Registro automático del paso |
| Red LoRa | Conecta los tótems sin señal celular |
| Detección de salida y aforo digital | Alerta si alguien no vuelve a tiempo, sin acción manual |
| Botón SOS | En el tótem y en el dispositivo |
| Central de monitoreo | Recibe todas las alertas |
| Monitoreo de pulso | Detecta inmovilidad temprana |
| App "modo montaña" | GPS offline como respaldo |

* Archivos: [`encargos/Certamen_1/Presentación certamen_1.pdf`](encargos/Certamen_1/Presentaci%C3%B3n%20certamen_1.pdf) y enlace a la presentación en Canva en [`encargos/link ppt y avance.pdf`](encargos/link%20ppt%20y%20avance.pdf)

## Encargo 7 · Arquitectura, flujo y BOM

El **Sistema de Trazabilidad y Alerta en Montaña** tiene tres partes: un dispositivo personal, los tótems del sendero y la base en la caseta de guardaparques.

### 1. Qué hace el sistema

| Función | Descripción |
|---|---|
| Registro en la caseta | El guardaparque asocia el nombre del senderista con el ID de su dispositivo |
| Paso por los tótems | Al pasar cerca se registra solo: hora, tiempo total y tiempo entre tótems, al subir y al bajar |
| Avisos al senderista | Luz e ícono si pasa la hora límite o si el tótem detecta que viene lluvia |
| SOS | Llega al PC a través del tótem más cercano y se confirma de vuelta |
| Vista del cerro | El último tótem envía una foto liviana cada cierto tiempo |

### 2. Inputs, procesador y outputs

| Capa | Qué incluye |
|---|---|
| Inputs | ID del dispositivo (BLE / ESP-NOW al pasar cerca del tótem); botón SOS; clima con el sensor BME280 (presión, temperatura y humedad); cámara del último tótem; nombre, ID y hora límite en la interfaz web |
| Procesador | ESP32 del dispositivo (lee el botón y recibe avisos); Heltec LoRa V3 del tótem (registra hora, ID y clima, decide el aviso de lluvia y envía por LoRa); Heltec receptor + PC (calculan tiempos, comparan con la hora límite y generan alertas) |
| Outputs | Dispositivo: luz e ícono; tótem: LED y buzzer; guardaparque: interfaz web con tiempos, clima, fotos y alertas SOS; rescatistas: llamada si hay SOS |

### 3. Flujo

**Recorrido normal:** (1) en la caseta se registran nombre e ID → (2) en cada tótem, al subir y al bajar, el dispositivo envía su ID → (3) el tótem manda hora, ID y clima al PC → (4) el PC muestra los tiempos al guardaparque → (5) el último tótem envía una foto liviana → (6) al volver se cierra el registro.

**Alerta y SOS:** si se pasa la hora límite o viene lluvia, el senderista recibe un ícono y una luz. Si presiona SOS, la alerta pasa por el tótem cercano hasta el PC, el guardaparque la confirma y la confirmación vuelve como luz verde.

### 4. Fallas y límites

| Si falla | Qué pasa | Respuesta de diseño |
|---|---|---|
| No hay tótem cerca del dispositivo | No salen el SOS ni los avisos | Tótems más juntos en tramos críticos |
| Enlace LoRa | No llegan datos al PC | El tótem guarda el registro y lo reenvía después |
| Sensor BME280 | No hay dato de clima | Aviso de "sin lectura" en el PC |
| Batería o panel solar | El tótem puede apagarse | Aviso de batería baja al PC |
| PC o gateway caído | No hay monitoreo remoto | El tótem sigue avisando localmente con LED y buzzer |

Para el dispositivo personal se bocetaron cinco formas: llavero con mosquetón, pin, pulsera con banda elástica, clip y tarjeta.

### 5. Arquitectura 1.1 y BOM v1.1 (01-10-2026)

Al cotizar y revisar la compatibilidad de los componentes aparecieron barreras que cambiaron la arquitectura entre el BOM_v01 (28-09-2026) y el BOM_v1.1 (01-10-2026):

| Barrera detectada | Cambio en la arquitectura 1.1 |
|---|---|
| LoRa no sirve para enviar imágenes | Se descarta la cámara |
| El RFID alcanza solo centímetros y no puede avisarle al senderista | La pulsera RFID pasiva se reemplaza por un clip BLE activo (Seeed XIAO ESP32-C3 + batería + buzzer + interruptor) que emite su ID y pita si el tótem avisa una condición insegura |
| El clip no tiene LoRa | El SOS pasa al tótem, como botón físico |
| Un panel de 170 mA no alimenta BLE + LoRa | Panel de 20 W, controlador PWM y batería AGM de 12 V 7 Ah por tótem |
| La Heltec V3 no tolera 12 V | Convertidor LM2596 12 → 5 V y fusible |
| El GPIO de la Heltec no maneja un buzzer fuerte | Transistores 2N2222 |
| El BME280 dentro de la caja sellada mide mal | El sensor va fuera de la caja |
| La batería AGM no cabe en la caja | La batería va en una caja aparte |
| En Chile LoRa usa 915 MHz | Antenas de 915 MHz (los módulos de 433 MHz no sirven) |

Además se agregó un reloj de tiempo real DS3231 para poner la hora real en cada registro y reenviar si se corta LoRa, y se descartó la impresión 3D.

| Subsistema | Ítems | Costo (CLP) |
|---|---|---|
| Electrónica | 22 | $337.654 |
| Mecánica / estructura | 4 | $50.860 |
| Ensamblaje | 9 | $40.300 |
| Terminaciones | 1 | $3.500 |
| **Total** | **36** | **$432.314** |

La compra se divide en dos fases:

* **Fase 1 (11 ítems, $108.400):** un tótem de prueba, la base y un clip, para probar el alcance LoRa entre la caseta y Cerro La Cruz con las antenas incluidas, y la detección BLE. El tótem de prueba se alimenta con powerbank.
* **Fase 2 ($323.914):** solo si la fase 1 funciona. Segundo tótem, electrónica completa de ambos tótems (RTC, SOS, LED y buzzer), clips 2 y 3, cadena solar, antenas externas si hacen falta y montaje final.

* Acotación: dos funciones de la arquitectura no tienen BOM físico porque son software: la base de datos que calcula tiempos por tramo y detecta no-retornos, y el panel web de guardaparques con aforo, clima y alertas SOS.
* Archivos: [`encargos/encargo 7/encargo 7 Bom y flujo.pdf`](encargos/encargo%207/encargo%207%20Bom%20y%20flujo.pdf) y [`encargos/BOM_Parque_Mahuida_v1.1.xlsx`](encargos/BOM_Parque_Mahuida_v1.1.xlsx) (hojas BOM, Fases, Trazabilidad, Resumen e Historial)

## Encargo 8 · Exploración de prototipos

### 1. Primera prueba electrónica (ESP-NOW)

| Aspecto | Detalle |
|---|---|
| Objetivo | Comprobar la comunicación inalámbrica entre el dispositivo personal y el tótem |
| Estado | Prueba de mesa realizada |
| Funcionamiento logrado | Se presiona el botón del dispositivo → envía los datos del usuario al tótem → el tótem registra hora, ID y estado → el dispositivo emite 2 pitidos de recepción |
| Información registrada | Nombre, hora, dirección MAC, estado del evento y conteo acumulado |
| Próximo paso | Detección automática por proximidad e integración con la red LoRa |

### 2. Viabilidad constructiva

Cada prototipo se evaluó según cinco criterios:

* **Materialidad:** materiales y uniones resistentes a la intemperie.
* **Dimensiones:** alturas, diámetros y proporciones en relación con una persona.
* **Transporte:** peso y posibilidad de subir las piezas por el sendero.
* **Montaje:** ensamblaje, fijación al terreno y acceso para mantención.
* **Entorno:** viento, pendiente, radiación solar y paisaje del parque.

### 3. Maquetas de checkpoints

#### Evolución

1. **v1 · Pórtico de colihue (1:20):** inviable. Sumaba más de 190 kg de colihue (≈154 kg en los tótems y ≈40 kg en la viga), con piezas de 3,2 m y un momento de viento de ≈4 kN·m en la base. No había forma de subirlo a la cumbre.
2. **Revisión 2 (07-10-2026):** más simple de construir y transportar, con materiales del lugar, conectado con la historia del cerro y que cada checkpoint sea "la foto". Resultado: la v2, con 7 propuestas en aluminio color óxido y piedra del lugar.
3. **Revisión 3 (08-10-2026):** justificar por qué es viable cada prototipo, sus materiales, cómo se sube y cómo interactúa con el cerro. Se hizo un chequeo preliminar de viento y **6 de las 7 propuestas se corrigieron (v2.1)**.
4. **09-10-2026:** corrección de las plantillas (pestañas fuera de las piezas, cruz de 26 cm, barra de escala).

#### Los 7 checkpoints (v2.1)

| CP | Prototipo | Qué cuenta del cerro | Estructura | Chequeo de viento | Peso y transporte |
|---|---|---|---|---|---|
| 1 | Tótem Mawida (entrada) | La fauna del cerro: cóndor, zorro culpeo, vizcacha y lagartija | Tubo Ø100×3 enterrado 0,9 m con piedra del lugar, sin hormigón | 64 MPa a 100 km/h | 22,0 kg; llega en auto |
| 2 | Silueta del águila | El ave calada deja ver el cielo real | Placa de aluminio de 2 mm sobre dos postes 60×60×2 enterrados 0,8 m | 56 MPa a 100 km/h | 18,6 kg entre 2-3 personas, piezas de 0,9-1,4 m |
| 3 | El Caminante | Homenaje a incas, arrieros y excursionistas; es la foto típica | Tubo cuadrado apernado (sin soldar), piernas 50×50×3 enterradas 0,7 m y bastón de colihue | 39 MPa; ya no se vuelca de costado | 18,8 kg por el camino de servicio, o a pie en tramos de 1,33 m o menos |
| 4 | Hoja de guayacán | Marca el desvío a la Quebrada de Guayacán y presenta una especie endémica y vulnerable | Poste 70×70×3 en 3 tramos, enterrado 0,8 m, y placa con una rama grabada | 64 MPa a 130 km/h | 15,3 kg entre 2 personas, tramos de 0,93 m |
| 5 | Ventana al valle | No tapa la vista: la encuadra | Marco de tubos de aluminio, postes 50×50 enterrados 0,7 m con puntales traseros | 59 MPa | 16,9 kg entre 2-3 personas, piezas de 1 m o menos |
| 6 | Columna de piedras | Es una apacheta: no necesita hoyo y las piedras vuelven a su sitio al retirarla | Cono de malla galvanizada Ø0,7/0,4 × 1,0 m relleno con ≈365 kg de piedra del lugar, con mástil | Factor de seguridad al vuelco de 1,2 (cilindro) a 2,1 (cono) | 11,1 kg; la malla va enrollada en la mochila |
| 7 | Cruz de la cumbre | La pirca imita los muros incas; los cables se amarran a rocas sin perforar | Tubo de aluminio 50×50 sujeto por 3 vientos de cable inox de 3 mm | Cada cable resiste ≈5.000 N y toma ≈1.050 N | 13,5 kg entre 3 personas (4-5 kg cada una), piezas de 0,9 m o menos |

* Supuestos del chequeo: ráfaga de 100 km/h en los puntos bajos y de 130 km/h desde el cruce hacia arriba; aluminio 6063-T5 (fy 110 MPa), aceptando hasta 73 MPa; empotramiento por el método de Broms y vuelco en la columna.
* Acotación: es un chequeo preliminar. Falta validar las ráfagas de diseño y los cálculos con el profesor o un ingeniero (NCh 432).



### 4. Dispositivo personal

Se exploraron siete formas de llevar el dispositivo. Las maquetas a escala real se probaron sobre el cuerpo en dos versiones (fotos del 22-10-2026 en [`Prototipos/Fotos_Dispositivo/`](Prototipos/Fotos_Dispositivo)).

| Formato | Cómo se lleva | Por qué se exploró |
|---|---|---|
| Pulsera | Banda elástica ajustable, en la muñeca o el tobillo | Barata, fácil de fabricar y de revisar |
| Llavero | Cuerda o mosquetón, colgado de la mochila o el cinturón | Práctico de transportar y resistente a golpes |
| Collar | Cuerda al cuello | Fácil de usar; podría vibrar para dar alertas |
| Imán | Dos piezas magnéticas, una por dentro y otra por fuera de la prenda | Cada senderista elige dónde ponerlo |
| Cinturón | Cinta de mochila regulable a la cintura | Se adapta a distintas personas y prendas |
| Clip de ropa | Clip trasero, con luces en la parte superior | Visible en la oscuridad |
| Clip de cordón | Clip en los cordones de la zapatilla | Discreto y sin ocupar las manos; debe aguantar barro y polvo |

Todos deben resistir sudor, polvo, lluvia y golpes. Estos formatos exploran cómo llevar la electrónica definida en la arquitectura 1.1 (el clip BLE con XIAO ESP32-C3, batería, buzzer e interruptor en una caja pequeña).

* Archivo: [`encargos/Encargo_8/Encargo 8 exploración de prototipos.pdf`](encargos/Encargo_8/Encargo%208%20exploracio%CC%81n%20de%20prototipos.pdf)

## Red LoRa · Ubicación final de los tótems (Rev. 3, 22-10-2026)

Con los prototipos definidos, se estudió dónde poner cada tótem para que la señal LoRa llegue a la caseta según el perfil del terreno del sendero Cerro La Cruz.

**Nueva numeración:** CP1 pasa a ser la caseta de guardaparques, que funciona como base (gateway + PC, registro y entrega del clip). Los tótems son CP2 a CP6, de abajo hacia arriba, y corresponden a los antiguos CP3 a CP7. El antiguo CP1 (Tótem Mawida, en la entrada del parque) se eliminó porque esa zona es segura.

| Punto | Prototipo | Lugar | km por sendero | Altura (msnm) | Antena | Envía a |
|---|---|---|---|---|---|---|
| CP1 · Base | — | Caseta de guardaparques, Plaza de los Senderos | 0 | 906 | 4 m | — |
| CP2 | El Caminante | Mirador de la Antena | 1,18 | 1.098 | 2,5 m | CP1 (0,71 km) |
| CP3 | Hoja de guayacán | Mirador del Guayacán, 263 m antes del cruce | 1,71 | 1.283 | 2,5 m | CP1 (1,05 km) |
| CP4 | Ventana al valle | 42 m antes del Mirador del Filo | 3,21 | 1.870 | 3 m (mín. 2,5) | CP1 (2,20 km) |
| CP5 | Columna de piedras | 36 m antes de la Cumbre de las Antenas | 5,13 | 2.299 | 2,5 m (mástil) | CP4 (1,65 km) |
| CP6 | Cruz de la cumbre | 64 m antes de la cruz | 6,45 | 2.545 | 2,5 m | CP5 (1,19 km) |

De la caseta a la cruz hay 6,51 km por sendero y +1.662 m de desnivel. CP5 y CP6 no ven la caseta, así que su mensaje salta de tótem en tótem (CP6 → CP5 → CP4 → caseta).

| Dato | Tipo |
|---|---|
| Opción B: 6 radios (base + 5 tótems) y 0 repetidores | Cuanti |
| Opción C (sin CP2): 5 radios | Cuanti |
| Con los tótems en sus lugares originales hacían falta 3 repetidores (9 radios) | Cuanti |
| Enlace más justo: CP5 → CP4, 1.650 m, con 55 dB de margen (36 dB si el terreno fuera 5 m más alto) | Cuanti |
| CP4 es crítico: no tiene respaldos con vista limpia; hay que probar CP4 → CP3 y CP6 → CP4 | Cuali |
| Si el registro fuera en la portería, el número de radios es el mismo, pero CP3 queda 100 m bajo el cruce y CP5 76 m antes de la antecumbre | Cuali |

* Acotación: las distancias y alturas salen del perfil del terreno; los enlaces se confirman recién con las pruebas en terreno de la fase 1.


## Certamen 2 · Red de trazabilidad y check-in pasivo (30-10-2026)

La segunda presentación retoma el problema y el levantamiento en terreno, y presenta la propuesta con su arquitectura y los primeros prototipos del tótem, del dispositivo y de la planimetría.

### 1. Propuesta

Implementar un sistema autónomo de seguimiento por tramos para senderistas de alta montaña en el Parque Mahuida, que registre su avance en puntos críticos, detecte atrasos en los tiempos proyectados y alerte oportunamente ante emergencias sin depender de conectividad comercial ni celular.

| Pilar | Cómo funciona |
|---|---|
| Check-in pasivo | El visitante lleva un dispositivo liviano; al pasar junto a un tótem su paso se registra solo, sin usar el teléfono ni pantallas |
| Monitoreo por excepción | Los guardaparques no vigilan una pantalla todo el tiempo: el sistema alerta solo si alguien excede el tiempo estimado para llegar al siguiente punto |
| Canal de largo alcance | Los tótems y la caseta se comunican por radiofrecuencia LoRa, que supera los puntos ciegos de las quebradas |

### 2. Arquitectura

| Parte | Qué hace | Componentes |
|---|---|---|
| Senderista: dispositivo personal | Identificador liviano y de bajo consumo que emite una señal constante de proximidad, con botón físico de auxilio (SOS) | ESP32 de bajo consumo, botón SOS, indicador luminoso y batería LiPo recargable |
| Sendero: red de tótems autónomos | Instalados en puntos críticos; registran el paso y miden presión y temperatura | Heltec LoRa (915 MHz), sensor BME280 y respaldo solar |
| Central: caseta de guardaparques | Cruza los registros de entrada y salida, muestra la última ubicación conocida de cada persona y coordina con Seguridad Municipal o Socorro Andino ante emergencias | Antena receptora y computador con los registros y tiempos acumulados |

### 3. Detección pasiva y seguridad activa

* **Detección de paso sin contacto:** registro automático al acercarse a 2-3 m del tótem, confirmación con luz verde y sonido, y un filtro que evita registros duplicados durante los descansos.
* **Botón de emergencia (SOS):** se activa a mano desde el dispositivo, enciende luces rojas y una alerta sonora con la identificación del usuario, y la alarma sigue activa hasta que el personal atiende la emergencia.

### 4. Prototipos presentados

| Prototipo | Qué se mostró |
|---|---|
| Tótem | Maquetas de colihue con asiento (ver la sección siguiente) |
| Dispositivo portátil | Las maquetas a escala real probadas sobre el cuerpo (Encargo 8) |
| Planimetría | Mapa del sendero con los tótems y plano topográfico |

* Acotación: el esquema de arquitectura de la presentación todavía muestra la versión del Encargo 7 (pulsera, cámara en el último tótem y panel con batería 18650), anterior a los cambios del BOM v1.1. El SOS, que en la arquitectura 1.1 había pasado al tótem, vuelve al dispositivo.
* Archivo: [`encargos/Certamen_2/certamen 2.pdf`](encargos/Certamen_2/certamen%202.pdf)

## Tótem de paso y tótem de cumbre (30-10 al 09-11-2026)

Los 7 checkpoints del Encargo 8 se reemplazaron por un concepto nuevo: tótems que, además de registrar el paso, sirven para descansar a la sombra.

### 1. Maquetas de exploración (30-10-2026)

Se probaron cuatro formas en maquetas de colihue y madera, todas con asiento y sombra:

| Forma | Descripción |
|---|---|
| Abanico | Colihues que salen en radio desde un poste central, con una banca curva |
| Cúpula | Colihues curvados que se cruzan sobre una banca circular |
| Árbol | Un tronco de colihues que se abre arriba en arcos, con una banca curva al lado |
| Concha | Un muro curvo de colihues verticales que da sombra |

* Fotos: [`Prototipos/Fotos_Maquetas_3/`](Prototipos/Fotos_Maquetas_3)

### 2. Concepto elegido (09-11-2026)

* **Tótem de paso:** va a lo largo del sendero. Es una estructura curva de arcos de colihue en abanico, con troncos al medio para sentarse. Da sombra para descansar, o se pasa de largo.
* **Tótem de cumbre:** va en la cumbre. Son varios módulos unidos para descansar, pensado como un destino atractivo.
* Son elementos propios del proyecto: no se usan estructuras que ya existen en el cerro, como las antenas.

El render del prototipo v4 muestra los arcos de colihue en abanico y tres troncos cilíndricos como asientos.

### 3. Orientación según el sol

El cerro tapa el sol de la mañana en la parte baja del sendero, y en la tarde el sol llega desde el poniente, igual que la vista a Santiago. Por eso la mayoría de los tótems de paso abre hacia el S o el SE, y los miradores del filo (T7 y T10) abren al SO con un alero. La orientación de cada uno está en la tabla de la lámina Rev. 4.

| Dato | Tipo |
|---|---|
| En la parte baja, el sol directo llega desde las 8:40-9:20 en diciembre y desde las 9:40-10:20 en marzo | Cuanti |
| Un tótem de paso tipo (radio 2 m, altura 2,2 m) abierto al oeste da sombra solo el 34% del tiempo entre las 14:00 y las 19:00 en diciembre | Cuanti |
| Abierto al SE o al E, da sombra el 100% del tiempo en la bajada | Cuanti |
| Un alero de 1 m da sombra hasta las 17:00 mirando al oeste | Cuanti |
| Abierto al sur, la sombra es pareja durante el día | Cuali |

* Acotación: desde el 09-11-2026 se dice "tótem de paso" y "tótem de cumbre", y lo que lleva la persona ya no es un "clip" sino un **dispositivo** con botón SOS y pantalla.
* Archivos: render y modelos 3D (STL) del ensamble, los colihues y los asientos en [`Prototipos/Fotos_Maquetas_4/`](Prototipos/Fotos_Maquetas_4)

## Encargos 9 y 10 · Planimetría, maqueta y prototipos (09 al 13-11-2026)

### 1. Alcance y operación (decisiones del equipo, 09-11-2026)

* El proyecto se deja armado para presentarlo a la Municipalidad de La Reina, que decide si lo toma; no es una implementación directa.
* Se hacen **dos prototipos**: uno funcional, con toda la tecnología operando, y uno estético, que muestra cómo debería verse.
* Por ahora no es posible ir a terreno: se trabaja con un modelo de terreno (SRTM) y OpenStreetMap.
* El dispositivo se entrega solo en la caseta, donde se registra a todos; en la entrada principal solo se cobra.
* A Cerro La Cruz suben pocas personas, no más de 15 por semana, y solo a ellas se monitorea; a quienes hacen recorridos cortos, no.
* El guardaparque monitorea durante su turno y, ante una emergencia, avisa a Socorro Andino.
* Pendiente: las rutas cruzadas (gente que sube por Mahuida y baja por otro parque, o al revés). Todavía no se ha conversado con los otros parques.

* Acotación: las 20 a 40 personas por sábado que mencionaron los guardaparques corresponden a todos los senderos de alta dificultad (Cerro La Cruz, Morro La Reina y Cerro San Ramón), no solo a Cerro La Cruz.

### 2. Planimetría topográfica y red LoRa (Rev. 4.1, 09-11-2026)

Lámina A1 a escala 1:10.000 (impresa en A3 queda a 1:20.000) que reemplaza a la Rev. 3. Incluye curvas de nivel cada 25 m, el sendero con marcas cada 0,5 km, los tótems y sus enlaces, los caminos que llegan a Cerro La Cruz, el perfil longitudinal del sendero sin exageración vertical, la tabla de tótems con coordenadas UTM, el cuadro de enlaces, un esquema de accesos a 1:50.000 y los nortes.

**Por qué cambió:** el equipo acordó que el primer tótem estuviera en la caseta (en la Rev. 3 era solo la base), que más puntos es mejor y que los tótems pasaran a ser de paso y de cumbre.

| Dato del sendero | Valor |
|---|---|
| Largo caseta → cruz | 6,80 km (GPS) |
| Cota caseta / cumbre | 908 m / 2.552 m |
| Desnivel neto / subida acumulada | 1.644 m / ≈1.685 m |
| Tótems | 11 de paso + 1 de cumbre + T14 opcional |
| Repetidores | 1 (R1) |
| Saltos hasta la caseta | Máximo 3 |
| Radio | LoRa 915–928 MHz, 20 dBm, SF10 |

| Código | Ubicación | km | Cota (m) | Tipo | Envía a |
|---|---|---|---|---|---|
| T1 | Caseta de guardaparques | 0,00 | 908 | Caseta, bajo el alero (gateway y PC dentro) | — |
| T2 | Primera subida | 0,62 | 998 | Tótem de paso, abre al SE | T1 (0,49 km) |
| T3 | Mirador de la Antena | 1,20 | 1.093 | Tótem de paso, abre al S | T1 (0,69 km) |
| T4 | Mirador del Guayacán | 1,80 | 1.284 | Tótem de paso, abre al SE | T1 (1,06 km) |
| T5 | Cruce Morro La Reina / Q. Guayacán | 2,08 | 1.361 | Tótem de paso, abre al SE | T4 (0,22 km) |
| T6 | Media ladera hacia el Filo | 2,67 | 1.588 | Tótem de paso, abre al S | T1 (1,77 km) |
| T7 | Mirador del Filo | 3,25 | 1.867 | Tótem de paso, abre al SO, con alero | T1 (2,21 km) |
| T8 | Filo alto | 3,88 | 1.944 | Tótem de paso, abre al S | T9 (0,39 km) |
| T9 | Morro La Reina · cruce Sdo. La Cruz | 4,40 | 2.107 | Tótem de paso, abre al S | T4 (1,66 km) |
| T10 | Cumbre de las Antenas | 5,25 | 2.278 | Tótem de paso, abre al SO, con alero | T7 (1,64 km) |
| T11 | Tramo de roca (paso de cuerda) | 5,50 | 2.281 | Tótem simple (poste) | T12 (0,61 km) |
| T12 | Ladera final | 6,28 | 2.429 | Tótem de paso, abre al S | T1 (3,89 km) |
| T13 | Cumbre / cruz | 6,75 | 2.553 | Tótem de cumbre (módulos unidos) | T7 (2,86 km) |
| R1 | Repetidor de respaldo | 6,75 | 2.545 | Repetidor | T1 (4,22 km) |
| T14 | Filo este de la cumbre (opcional) | — | 2.491 | Tótem simple (poste) | T13 (0,35 km) |

| Dato | Tipo |
|---|---|
| 14 radios: el tótem de la caseta (T1), 11 tótems de paso, el tótem de cumbre y el repetidor R1; T14 es opcional | Cuanti |
| Seis tótems llegan directo a la caseta: T2, T3, T4, T6, T7 y T12 | Cuanti |
| Margen de los enlaces en el modelo: 52 a 77 dB, sin descontar vegetación (se exige ≥ 45 dB) | Cuanti |
| Enlaces más largos: R1 → caseta, 4,22 km (52 dB), y T12 → caseta, 3,89 km (53 dB) | Cuanti |
| Además del de Mahuida, 11 caminos llegan a Cerro La Cruz; se juntan con el sendero en los km 0,20, 0,28 y 1,15 y en la cumbre | Cuanti |
| La prueba de alcance empieza por los cinco enlaces de más de 2 km | Cuali |
| Hay gente que sube por Mahuida y baja por otra ruta (el dispositivo no vuelve) o que llega por otra ruta sin dispositivo | Cuali |

* Acotación: las curvas salen del modelo SRTM 1" (±10 m), así que es una lámina de anteproyecto, no apta para obra. Cada punto y cada enlace se valida en la prueba de alcance, y la posición final se ajusta en terreno a 10-25 m del sendero.
* Acotación: el 10-11-2026 se decidió que R1 sea un repetidor con estructura propia en el balcón poniente, 94 m al oeste de la cruz, y no vaya dentro del tótem de cumbre. La lámina todavía lo rotula como "dentro del tótem de cumbre".
* Archivo: [`encargos/Encargo_9-10/Planimetria_Topografica_Cerro_La_Cruz_Rev4_A1.pdf`](encargos/Encargo_9-10/Planimetria_Topografica_Cerro_La_Cruz_Rev4_A1.pdf)

### 3. Maqueta topográfica de corte láser (10-11-2026)

Maqueta de relieve en capas de MDF o terciado de 3 mm, tomando como referencia la maqueta de Pinnacle Peak Park.

| Dato | Valor |
|---|---|
| Medida | 56 × 37 cm, 3,3 cm de alto |
| Escala | 1:12.500 (1 cm = 125 m) |
| Capas | Base + 10 capas, una cada 200 m, de 900 a 2.700 m |
| Piezas | 65, en 5 planchas de 30 × 40 cm |
| Relieve | SRTM 1" suavizado, ±10 m |

* Capas huecas para ahorrar material: cada capa es solo la franja que queda a la vista más 10 mm donde se apoya la de arriba.
* Las juntas cambian de lugar entre una capa y otra, como ladrillos, para que cada pieza quede amarrada.
* Colores del archivo: rojo = cortar, azul = marcar, negro = grabar.
* Lleva grabados el sendero punteado, los tótems T1 a T13 en su coordenada exacta y las cotas; en la base, el título, la leyenda, la rosa de los vientos, la escala, el perfil del sendero, los integrantes y los profesores.
* Acotación: el relieve se ve más plano que el real, porque 200 m en horizontal son 16 mm y en vertical son 3 mm (una capa).
* Archivo: [`encargos/Encargo_9-10/Maqueta_Laser_Cerro_La_Cruz.zip`](encargos/Encargo_9-10/Maqueta_Laser_Cerro_La_Cruz.zip) (planchas en SVG y DXF, guía de armado en PDF y vista previa)

### 4. Prototipo estético del tótem

* Pruebas de material: colihue real cortado en trozos de 20 cm y láminas de madera curvadas que imitan los arcos de colihue.
* Modelos 3D (STL) del ensamble del tótem en dos versiones: `ENSAMBLE_MAHUIDA_V02.stl` y `ENSAMBLE_MAHUIDA_p01.stl`.
* Archivos: [`encargos/Encargo_9-10/`](encargos/Encargo_9-10) y fotos en [`encargos/Encargo_9-10/Fotos/`](encargos/Encargo_9-10/Fotos)

### 5. Prototipo funcional: electrónica e interfaz de la caseta

Demostración con dos tótems, un dispositivo físico y la interfaz de la caseta en el computador.

1. En la interfaz, el guardaparque registra a la persona y le asigna un dispositivo; la orden viaja por USB al Tótem 1 y de ahí al dispositivo.
2. El dispositivo envía su ID, posición GPS, altitud, número de satélites, hora, estado SOS, último tótem y sentido (ida o vuelta).
3. Al pasar cerca de un tótem, este le confirma el paso y los datos llegan a la interfaz, que actualiza el historial y el perfil del sendero.
4. Si la persona mantiene el botón SOS 3 s, la interfaz muestra la alerta con su posición. El guardaparque marca "ayuda en camino", luego "emergencia atendida" y al final vuelve el dispositivo a reposo; cada estado le llega al dispositivo.
5. Al terminar, se desasigna el dispositivo y se descarga el informe del día en CSV.

| Archivo | Qué hace |
|---|---|
| `temlora.ino` | Tótem 1, la base de la caseta, conectado por USB al computador. Recibe los datos del dispositivo, registra el paso cuando está a unos 30 cm (RSSI > −48 dBm, con 25 s de espera para no repetir) y entrega cada mensaje al computador como una línea JSON. Reenvía al dispositivo las órdenes de la interfaz: asignar, desasignar, confirmar paso, estados del SOS, encender y apagar |
| `totem2_XIAO.ino` | Tótem 2 (XIAO ESP32-S3, km 1,4). Detecta el dispositivo con un umbral de −85 dBm, le confirma el paso y reenvía sus datos al Tótem 1. Si el dispositivo está en SOS, lo reenvía aunque esté lejos |
| `casetaguarda/index.html` | Interfaz "Central Parque Mahuida" en el navegador. Se conecta al Tótem 1 por USB (Web Serial, en Chrome o Edge), registra a la persona (ID, nombre, RUT o pasaporte, teléfono, contacto de emergencia y alergias), asigna y devuelve dispositivos, enciende y apaga su pantalla, y muestra la flota (1 dispositivo físico y 3 simulados), el historial de paso por los tótems, el perfil del sendero y la alerta SOS |

* Acotación: en esta versión toda la comunicación es por ESP-NOW, de corto alcance, tanto entre el dispositivo y los tótems como entre el Tótem 2 y el Tótem 1. Todavía no están el enlace LoRa entre los tótems y la caseta ni el firmware del dispositivo, y el perfil de la interfaz usa 7 tótems de referencia en vez de los 13 de la lámina Rev. 4.
* Archivos: [`encargos/Encargo_9-10/temlora.ino.zip`](encargos/Encargo_9-10/temlora.ino.zip), [`encargos/Encargo_9-10/totem2_XIAO.ino.zip`](encargos/Encargo_9-10/totem2_XIAO.ino.zip) y [`encargos/Encargo_9-10/casetaguarda.zip`](encargos/Encargo_9-10/casetaguarda.zip)

### 6. Dispositivo

* Tiene botón SOS, con un pitido al activarlo, y una pantalla con el estado, la batería y el avance por el recorrido, que se actualiza al pasar por cada tótem.
* Usa ESP-NOW para registrarse en cada tótem y llevará LoRa para el SOS.
* Su carcasa se modeló en 3D en dos formas, ovalada y rectangular, y hay dos modelos 3D con textura del dispositivo completo.
* Archivos: [`Prototipos/Fotos_Dispositivo_3/`](Prototipos/Fotos_Dispositivo_3)

## Encargo 11 · Maqueta final y página web (20-11-2026)

### 1. Maqueta topográfica: versión para cortar

La maqueta de corte láser de los Encargos 9 y 10 se rearmó para planchas más grandes. Las capas ahora van casi enteras, en vez de en 65 trozos chicos, y los textos que iban grabados en la base pasaron a una cartela aparte.

| Dato | Valor |
|---|---|
| Base | 49 × 37 cm |
| Escala | 1:12.500; una capa cada 200 m, de 900 a 2.700 m, en MDF de 3 mm |
| Piezas | 22, incluida la cartela |
| Planchas | 5: 45 × 90, 60 × 45, dos de 60 × 40 y 40 × 40 cm |
| Capas del archivo | CORTE, GRABADO_LINEA y GRABADO_RELLENO |

* **Maqueta:** lleva grabados las cotas de cada capa, el sendero punteado, los tótems T1 a T13 y el norte.
* **Cartela (34,5 × 21 cm):** título "Sendero Cerro La Cruz", datos del sendero (caseta 908 m, cumbre 2.552 m, 6,80 km, desnivel neto 1.644 m), leyenda con los 13 tótems y su cota, rosa de los vientos, escala gráfica, perfil del sendero, integrantes, profesores, universidad, ramo y fuentes.
* Archivos: planchas en DXF y vistas previas en [`encargos/Encargo_11/`](encargos/Encargo_11)

### 2. Página web del panel de la caseta

La interfaz de la caseta se publicó como página web en GitHub Pages, siguiendo la guía del taller de vibecoding: [victoriaatala16.github.io/Lab-interdisciplinario-tecnologias-emergentes](https://victoriaatala16.github.io/Lab-interdisciplinario-tecnologias-emergentes/).

| Sección | Qué muestra |
|---|---|
| Inicio de turno | Guardaparque, cerro asignado (Cerro La Cruz; El Litre "próximamente") y modo de datos: simulación o hardware real |
| Resumen | Ingresos, salidas, personas en el cerro, recorridos completos e incompletos, atenciones y últimos movimientos |
| Mapa del cerro | Perfil del sendero con la cantidad de senderistas por tótem y el detalle de cada tótem |
| Senderistas | Lista con ingreso, último tótem, hora, sentido, salida, duración y estado, con filtros |
| Pulseras y caseta | Conexión con el Tótem 1, asignación y devolución de dispositivos, prueba de SOS y consola técnica |
| Reportes | Días anteriores, ingresos por franja horaria, tiempo promedio de la ruta y descarga en CSV |
| Cierre de jornada | Dispositivos devueltos y pendientes, observaciones y respaldo antes de cerrar el turno |

Archivos en la raíz del repositorio, como pide GitHub Pages:

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura de la página |
| `styles.css` | Colores, tipografía y forma (design system) |
| `script.js` | Simulación, conexión con el Tótem 1 y actualización de la vista |
| `config.js` | Dirección del Tótem 1, sin contraseñas |
| `firmware/` | Código de los tótems (`temlora.ino` y `totem2_XIAO.ino`); Pages no lo ejecuta |
| `.nojekyll` y `.gitignore` | Publicar todo tal cual y dejar fuera `secrets.h` |

* Acotación: la página publicada usa https, así que el navegador bloquea la conexión por WiFi con el Tótem 1 (`http://192.168.4.1`). Desde Pages la conexión real tiene que ser por USB (Web Serial, en Chrome o Edge); por ahora la página envía órdenes al tótem por USB, pero todavía no lee sus datos. La simulación funciona completa.
* Archivo original de la página: [`encargos/Encargo_11/página web.html`](encargos/Encargo_11/p%C3%A1gina%20web.html)

## Encargos 12, 13 y 14 · Prototipo final del dispositivo y de la red (03-12-2026)

### 1. Carcasas impresas en 3D

| Archivo | Pieza | Medidas (mm) |
|---|---|---|
| `Dispositivo.stl` | Modelo del dispositivo completo, con la ventana de la pantalla | 56 × 70 × 20 |
| `base_M.stl` y `tapa_M.stl` | Caja del dispositivo del prototipo funcional: base y tapa con ventana para la pantalla, unidas con pestañas | 90 × 110 × 55 y 90 × 110 × 25 |
| `boton_dispositivo.stl` | Botón SOS | 6 × 14 × 9 |
| `caja_base1.stl` y `caja_tapa1.stl` | Caja de la placa de un tótem, con perforaciones en la tapa | 96 × 51 × 42 y 96 × 51 × 8 |
| `xiao_base1.stl` y `xiao_tapa1.stl` | Caja de la XIAO ESP32-S3 del Tótem 2 | 91 × 36 × 27 y 91 × 36 × 8 |

* **Pantalla de acrílico:** `Pantalla_acrilico_2mm.dxf` trae tres ventanas de acrílico de 2 mm para cortar con láser, en tres medidas de prueba (37,1 × 57,1, 37,4 × 57,4 y 37,7 × 57,7 mm), para elegir la que calce justa en la carcasa.
* Archivos: [`encargos/Encargo_12-13-14/`](encargos/Encargo_12-13-14)

### 2. Firmware

| Archivo | Qué hace |
|---|---|
| `pulceraaa.ino` | Pulsera o dispositivo: ESP32 con pantalla ST7789 de 240 × 320, GPS y botón SOS. Envía su ID, posición, hora, estado SOS, último tótem y sentido por ESP-NOW cada 3 s. Para pedir ayuda se mantiene el botón 3 s, con cuenta regresiva en pantalla; en SOS la pantalla se pone roja y envía cada 1,5 s. Muestra la hora de Chile desde el GPS, un aviso al pasar por cada tótem y las respuestas de la caseta ("ayuda en camino" y "atendida") |
| `temlora.ino` | Tótem 1, en la caseta. Además de la conexión por USB, crea la red WiFi `CASETA_MAHUIDA` con un servidor (`/datos` y `/cmd`) para que la página lea los datos y envíe órdenes sin cable. Suena dos veces al registrar un paso |
| `totem2_XIAO.ino` | Tótem 2 (XIAO ESP32-S3). Registra la pulsera cuando está cerca (RSSI > −65 dBm, máximo una vez cada 15 s), le confirma el paso, suena y reenvía los datos al Tótem 1 |

Los tres trabajan en el mismo canal de radio (canal 1).

* Acotación: entre los tótems y la caseta la comunicación del prototipo sigue siendo por ESP-NOW; el enlace LoRa de 915 MHz es el que se propone para el sendero real.

### 3. Página web actualizada

La página publicada en GitHub Pages se actualizó con el panel nuevo:

| Sección | Qué cambió |
|---|---|
| Resumen diario | Emergencias SOS activas, estado de los tótems, personas en el cerro (subiendo y bajando), cimas del día, llegadas a T12 y registro del día con ingresos, cumbres y salidas |
| Ayuda al guardaparque | "Qué hacer ahora" y "Qué significa cada alerta" |
| Mapa del cerro | Cada pulsera aparece como un círculo con su número, según si sube, baja, está en atención o en SOS |
| Gateway LoRa · Tótem 1 | Estado del enlace, último paquete, cantidad de paquetes, RSSI, SNR y secuencia; conexión por WiFi o por USB |
| Reportes | Cimas, ruta media y tiempo medio de los recorridos completos |

* Acotación: la conexión por USB ahora sí lee los datos del Tótem 1, así que desde la página publicada se puede usar el hardware real en Chrome o Edge. La conexión por WiFi solo funciona abriendo la página desde el computador, porque GitHub Pages usa https y el navegador bloquea la dirección `http://192.168.4.1`.
* Archivos: en la raíz del repositorio (`index.html`, `styles.css`, `script.js`, `config.js` y `firmware/`), con una copia en [`encargos/Encargo_12-13-14/actualizacion_web/`](encargos/Encargo_12-13-14/actualizacion_web)

## Examen · RAS – Red de Aviso en Senderos (04-12-2026)

En la entrega final el proyecto toma el nombre **RAS – Red de Aviso en Senderos**: saber dónde va cada senderista del Cerro La Cruz, sin depender de la señal celular.

### 1. Descripción del proyecto

Hoy el Parque Mahuida no sabe en qué tramo del Cerro La Cruz va cada senderista: el control es una planilla Excel y llamadas que fallan sin señal. RAS es un wearable que se engancha a la mochila y una red de 12 tótems solares que registran el paso de forma automática. Por radio y sin internet, la caseta ve el avance de cada persona, recibe alertas de atraso y emergencias SOS, y le responde al senderista.

### 2. Lámina

| Parte | Contenido |
|---|---|
| Imagen principal | Render del tótem de paso en el sendero: arcos de colihue en abanico y troncos para sentarse |
| Vista isométrica | El wearable desarmado: botón SOS, carcasa superior, pantalla ST7789, placa ESP32, módulo GPS, batería LiPo y carcasa inferior |
| Arquitectura de sistemas | Recorrido completo de la información, desde el senderista hasta el guardaparque y los equipos de rescate |

### 3. Arquitectura final

| Parte | Componentes | Qué hace |
|---|---|---|
| Wearable (enganchado a la mochila) | ESP32, GPS, pantalla ST7789, botón SOS y batería LiPo | Envía su telemetría cada 3 s y, en SOS, cada 1,5 s, por ESP-NOW (2,4 GHz) |
| Sendero Cerro La Cruz · 12 tótems | Heltec LoRa V3, LED y buzzer, panel solar y batería 18650 | Registran el paso a 2-3 m, lo confirman con luz verde y sonido, y funcionan solos, sin red eléctrica. T12 está en la cumbre |
| Caseta · Plaza de los Senderos | Gateway T1 (Heltec LoRa V3 receptor) y plataforma web | Recibe por LoRa (915 MHz, atraviesa las quebradas) y pasa los datos por WiFi o USB a la plataforma: resumen, mapa, senderistas, asignación y reportes |
| Respuesta | Guardaparque | Recibe las alertas, asigna los wearables y responde al senderista ("ayuda en camino" y "atendido"). Si hay SOS, avisa a Seguridad Municipal y a Socorro Andino |

* Acotación: la lámina final usa 12 tótems, con T1 en la caseta y T12 en la cumbre. La planimetría Rev. 4 tenía 13 tótems más el repetidor R1.
* Archivos: [`encargos/Examen/LAMINA TALLER.jpg`](encargos/Examen/LAMINA%20TALLER.jpg) y presentación del examen en [Canva](https://canva.link/9l690eu16vbmnej)

## Bibliografía

La lista completa, agrupada por tema, está en [`bibliografia/bibliografias.pdf`](bibliografia/bibliografias.pdf). Principales fuentes:

#### Municipalidad de La Reina
* [PLADECO La Reina 2019-2025](https://www.lareina.cl/wp-content/uploads/2025/09/Pladeco-2019-2025-APROBADO.pdf)
* [Señalética en senderos (operativo en helicóptero)](https://www.lareina.cl/senaleticas-en-sendero/)
* [Parque Mahuida en el organigrama municipal](https://lareina.cl/la-reina-tiene-la-primera-reserva-natural-de-la-region-metropolitana/parque-mahuida-2/)

#### Parque Mahuida
* [Senderos](http://www.parquemahuida.cl/senderos/)
* [Información y protocolos de ingreso](http://www.parquemahuida.cl/informacion/)

#### Prensa y turismo
* [La Tercera: los senderos del Parque Mahuida](https://www.latercera.com/finde/noticia/los-senderos-del-parque-mahuida-que-te-permitiran-ver-la-ciudad-en-180/)
* [Radio Universidad de Chile: Mahuida como modelo de parque urbano sostenible](https://radio.uchile.cl/2025/12/11/parque-mahuida-de-la-reina-se-convierte-en-modelo-de-parque-urbano-sostenible-para-america-latina/)
* [Wikiexplora: Cerro La Cruz](https://www.wikiexplora.com/Cerro_La_Cruz)
* [AllTrails: Reserva Natural Municipal Mahuida](https://www.alltrails.com/es/parques/chile/reserva-natural-municipal-mahuida)
* [Andeshandbook: Sendero Loma Pelada](https://www.andeshandbook.org/senderismo/ruta/1795/Sendero_Loma_Pelada)

#### Rescate y emergencias
* [Gobierno de Santiago: Plan de Invierno 2026](https://www.gobiernosantiago.cl/2026/05/05/autoridades-revisan-plan-de-invierno-2026-y-anuncian-puntos-criticos-de-la-region-metropolitana-de-cara-al-sistema-frontal-que-llegara-este-miercoles-a-la-capital/)
* [SENAPRED: Región Metropolitana](https://www.senapred.cl/category/region-metropolitana/)
* [SENAPRED: Visor Chile Preparado](https://senapred.cl/visor-chile-preparado/)

#### Metodología
* Dorst, K. (2015). *Frame Innovation: Create New Thinking by Design*. MIT Press.

#### Agregadas en el Certamen 2
* [Conociendo Chile: visitar el Parque Mahuida](https://conociendochile.cl/visitar-el-parque-mahuida/)
* [Wikipedia: Parque Mahuida](https://es.wikipedia.org/wiki/Parque_Mahuida)
* [Wikiloc: Cerro La Cruz por Parque Mahuida](https://es.wikiloc.com/rutas-senderismo/cerro-la-cruz-por-parque-mahuida-28222234)
* [Garmin: informe anual de SOS de inReach](https://www.garmin.com/es-MX/blog/press-release/el-informe-anual-inreach-sos-destaca-el-valor-de-los-dispositivos-de-comunicacion-por-satelite-de-garmin/)

#### Cartografía (lámina Rev. 4 y maqueta)
* SRTM 1" (NASA/USGS), modelo de elevación del terreno
* © colaboradores de OpenStreetMap (ODbL): senderos, caminos, quebradas, construcciones y límites de parques
* Track GPS del sendero en Wikiloc
* Esri World Imagery
