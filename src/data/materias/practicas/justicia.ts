import type { Materia } from '../types';

export const PRACTICAS_JUSTICIA_MATERIAS: Materia[] = [
  // Área Justicia
  // PRÁCTICAS PROFESIONALES — ÁREA JUSTICIA
  // 1. Instituciones Forenses (Cód. 119)
  {
    id: 'instituciones-forenses',
    nombre: 'Instituciones Forenses',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Justicia',
    cuatrimestre: 1,
    correlativas: ['Psicología Jurídica'],
    descripcion: 'Práctica profesional del Área Justicia orientada a la inserción supervisada de estudiantes avanzados en instituciones del campo psi-jurídico —salud mental, consumos problemáticos, niñez y adolescencia judicializada, medicina laboral y gabinete pericial—, capacitando en el diagnóstico, abordaje terapéutico e informes dirigidos a instancias judiciales.',
    objetivos: [
      'Adquirir conocimientos relativos al ámbito institucional específico donde se desarrolla la práctica profesional.',
      'Llevar a cabo instancias de práctica de rol con el seguimiento y la supervisión correspondientes.',
      'Articular teoría y práctica en el contexto del entrecruzamiento discursivo «Psicología–Ley».',
      'Desarrollar habilidades de integración, análisis crítico y reflexión en torno a problemáticas del campo psi-jurídico y la comunicación interdisciplinaria.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 119)',
        titular: 'Gustavo Matías Laursen',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=119&anio=2026&cuatrimestre=2',
        enfoque: 'Se fundamenta en los postulados de la Psicología Jurídica como campo de entrecruzamiento discursivo entre Psicología y Ley, articulando teorías psicoanalíticas y otros abordajes terapéuticos con aportes de la psicopatología, psicología del desarrollo, psicología social, organizacional e institucional y técnicas de exploración diagnóstica, priorizando la eficiencia, legibilidad y comunicación interdisciplinaria. Ofrece 8 comisiones con inserción institucional diferenciada: Centro Carlos Gardel de Asistencia en Adicciones (Cochabamba 2622, CABA; RMSA/Hospital Ramos Mejía), Dirección de Medicina del Trabajo del GCBA (Av. Amancio Alcorta 1502, CABA; licencias y apto psíquico), Secretaría Nacional de Niñez, Adolescencia y Familia – Sede Crescencia Boado de Garrigós (Paz Soldán 5200, CABA; adolescentes judicializados), Defensoría de Niños de San Fernando (Cordero 3491, Virreyes, PBA), Hospital Interzonal «Dr. Domingo Cabred» (Open Door, Luján, PBA; atención en crisis y familias), Gabinete Pericial de la Facultad de Psicología UBA (Hipólito Yrigoyen 3242, CABA; concurrencia a juzgados, expedientes y observación de pericias), Hospital Psicoasistencial Interdisciplinario «José T. Borda» (Av. R. Carrillo 375, CABA; talleres terapéuticos en Servicios 3, 23, Admisión, Emergencias 1, 25 y 31) y Hospital Nacional en Red Especializado en Salud Mental y Adicciones (Combate de los Pozos 2133, CABA). Se dicta en 1° y 2° cuatrimestre con una carga total de 90 horas cuatrimestrales (5 horas reloj semanales cursadas una o dos veces por semana a lo largo de 15 semanas), distribuidas en instancias teóricas, instancias prácticas y espacios específicos de articulación teórico-práctica. El recorrido se organiza en etapas de Preparación, Desarrollo y Cierre: conocimiento del organigrama y lectura de legajos, historias clínicas y expedientes; observación no participante (semanas 6–7) y participación progresiva acompañada en entrevistas, administración de baterías de tests y encuadres de taller (semanas 11–14). Todas las intervenciones se sostienen mediante supervisión continua del tutor, reuniones de equipo interdisciplinario y espacios grupales de reflexión y análisis de casos.',
        evaluacion: 'Promoción sin examen final. Requiere 75% de asistencia a las actividades programadas en la institución (1 o 2 veces por semana, completando 5 horas reloj semanales). Consta de dos evaluaciones individuales domiciliarias: 1) Primera evaluación (semana 8): trabajo escrito individual (avance del informe final); 2) Segunda evaluación (semana 13): informe final escrito individual (elaborado según las pautas conceptuales del tutor y el formato de monografía de la Facultad), que debe defenderse en un coloquio integrador en la última semana de cursada (semana 15). Se exige una calificación mínima de 7 puntos en cada evaluación, con derecho a 1 instancia de recuperatorio (semana 14) en caso de no alcanzar los 7 puntos en una de ellas.',
        bibliografia: [
          // Bibliografía obligatoria · Psicología jurídica, instituciones y práctica pericial
          { autor: 'Álvarez, H., Greif, D. y Varela, O.', titulo: 'La actividad pericial en psicología forense', editorial: 'Ed. del Eclipse', año: '1992', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Camargo, L.', titulo: 'Encrucijadas del campo psi-jurídico. Diálogos entre el derecho y el psicoanálisis', editorial: 'Letra Viva', año: '2005', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Daray, H.', titulo: 'Daño psíquico', editorial: 'Astrea', año: '1995', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Degano, J.', titulo: 'El sujeto y la ley', editorial: 'Homo Sapiens', año: '1993', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Donzelot, J.', titulo: 'La policía de las familias', editorial: 'Pre-Textos', año: '1979', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Foucault, M.', titulo: 'La verdad y las formas jurídicas', editorial: 'Gedisa', año: '1995', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Gardiner, G.', titulo: 'Construir puentes en Psicología Jurídica', editorial: 'JVE Ediciones', año: '2003', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Gerez Ambertín, M.', titulo: 'Culpa, responsabilidad y castigo (Vol. 1)', editorial: 'Letra Viva', año: '2006', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Goffman, E.', titulo: 'Internados', editorial: 'Amorrortu', año: '1973', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Greiser, I.', titulo: 'Psicoanálisis sin diván. Los fundamentos de la práctica analítica en los dispositivos jurídico asistenciales', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Laursen, G.', titulo: 'Entrecruzamientos discursivos en el ámbito de la salud mental. Un comentario de la ley 26.657 y de la práctica profesional psicológica', editorial: 'Ficha de cátedra', año: '2024', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Laursen, G. y Marqués, R.', titulo: 'Actualizaciones en el abordaje psicológico de los adolescentes infractores a la ley penal', editorial: 'Ficha de cátedra', año: '2015', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Raffo, H.', titulo: 'La protección y formación integral del menor', editorial: 'Plus Ultra', año: '1986', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Varela, O.', titulo: 'Psicología Jurídica. 30 años construyendo saberes', editorial: 'JCE Ediciones', año: '2020', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },
          { autor: 'Witthaus, R.', titulo: 'Prueba pericial', editorial: 'Ed. Universidad', año: '1991', tipo: 'Obligatoria', unidad: 'Psicología jurídica, instituciones y práctica pericial' },

          // Bibliografía obligatoria · Psicopatología forense, psicoanálisis, familias y consumos
          { autor: 'Andolfi, M.', titulo: 'Detrás de la máscara familiar', editorial: 'Amorrortu', año: '1985', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Betta, J.', titulo: 'Manual de Psiquiatría', editorial: 'Universitaria', año: '1967', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Blos, P.', titulo: 'Los comienzos de la adolescencia', editorial: 'Amorrortu', año: '1973', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Ciafardo, R.', titulo: 'Psicopatología Forense', editorial: 'El Ateneo', año: '1972', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Ey, H., Bernard, P. y Brisset, C.', titulo: 'Tratado de Psiquiatría', editorial: 'Masson', año: '1998', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Fischman, C.', titulo: 'Tratamiento de adolescentes con problemas: un enfoque familiar', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Freda, H.', titulo: 'Adicciones', editorial: 'JVE Ediciones', año: '2000', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Freud, S.', titulo: 'Obras Completas', editorial: 'Amorrortu', año: '1979', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'García, G.', titulo: 'Actualidad del trauma', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Geberovich, F.', titulo: 'Un dolor irresistible: toxicomanía y pulsión de muerte', editorial: 'Letra Viva', año: '1998', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Green, A.', titulo: 'De locuras privadas', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Lacan, J.', titulo: 'Las psicosis', editorial: 'Paidós', año: '1972', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Lacan, J.', titulo: 'De la psicosis paranoica y su relación con la personalidad', editorial: 'Siglo XXI', año: '1976', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Lacan, J.', titulo: 'Los cuatro conceptos fundamentales del psicoanálisis', editorial: 'Paidós', año: '1976', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Lacan, J.', titulo: 'Escritos 2', editorial: 'Siglo XXI', año: '1977', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Marietán, H.', titulo: 'Curso de Semiología Psiquiátrica', editorial: 'Ananké', año: '1977', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Masotta, O.', titulo: 'Ensayos lacanianos', editorial: 'Anagrama', año: '1976', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Miller, J.', titulo: 'Psicosis y psicoanálisis', editorial: 'Manantial', año: '1993', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Urribarri, R.', titulo: 'Adolescencia, familia y sociedad', editorial: 'Eudeba', año: '1996', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Winnicott, D.', titulo: 'Deprivación y delincuencia', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },
          { autor: 'Zazzali, J.', titulo: 'Manual de Psicopatología Forense', editorial: 'La Rocca', año: '2000', tipo: 'Obligatoria', unidad: 'Psicopatología forense, psicoanálisis, familias y consumos' },

          // Bibliografía obligatoria · Entrevista y exploración psicodiagnóstica
          { autor: 'Bleger, J.', titulo: 'La entrevista psicológica', editorial: 'Paidós', año: '1968', tipo: 'Obligatoria', unidad: 'Entrevista y exploración psicodiagnóstica' },
          { autor: 'Celener, G.', titulo: 'Técnicas proyectivas. Actualización e interpretación en los ámbitos clínico, laboral y forense', editorial: 'Lugar Editorial', año: '2002', tipo: 'Obligatoria', unidad: 'Entrevista y exploración psicodiagnóstica' },
          { autor: 'García Arzeno, M., Ocampo, M. y Grassano, E.', titulo: 'Las técnicas proyectivas y el proceso psicodiagnóstico', editorial: 'Nueva Visión', año: '1987', tipo: 'Obligatoria', unidad: 'Entrevista y exploración psicodiagnóstica' },
          { autor: 'Rorschach, H.', titulo: 'Psicodiagnóstico', editorial: 'Kapelusz', año: '1974', tipo: 'Obligatoria', unidad: 'Entrevista y exploración psicodiagnóstica' },

          // Bibliografía obligatoria · Marco normativo
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 22.803: Régimen penal de la minoridad', editorial: 'Boletín Oficial', año: '1983', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 23.277: Ejercicio profesional de la Psicología', editorial: 'Boletín Oficial', año: '1985', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 23.737: Sobre tenencia y tráfico de estupefacientes', editorial: 'Boletín Oficial', año: '1989', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.417: Protección contra la violencia familiar', editorial: 'Boletín Oficial', año: '1994', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Legislatura de la CABA', titulo: 'Ley 114: Protección Integral de los Derechos de los niños, niñas y adolescentes de la Ciudad de Buenos Aires', editorial: 'Boletín Oficial CABA', año: '1998', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Legislatura de la CABA', titulo: 'Ley 448: Ley de Salud Mental de la Ciudad Autónoma de Buenos Aires', editorial: 'Boletín Oficial CABA', año: '2000', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.061: Protección Integral de Derechos de Niños, Niñas y Adolescentes', editorial: 'Boletín Oficial', año: '2005', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.485: Ley de protección integral para prevenir, sancionar y erradicar la violencia contra las mujeres en los ámbitos en que desarrollen sus relaciones interpersonales', editorial: 'Boletín Oficial', año: '2009', tipo: 'Obligatoria', unidad: 'Marco normativo' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.657: Ley Nacional de Salud Mental', editorial: 'Boletín Oficial', año: '2010', tipo: 'Obligatoria', unidad: 'Marco normativo' }
        ]
      }
    ]
  },

  // 2. El Trabajo con Familias en el Ámbito Jurídico (Cód. 601)
  {
    id: 'trabajo-familias-ambito-juridico',
    nombre: 'El Trabajo con Familias en el Ámbito Jurídico',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Justicia',
    cuatrimestre: 2,
    correlativas: ['Psicología Jurídica'],
    descripcion: 'Práctica profesional del Área Justicia centrada en el abordaje sistémico, ecológico y dialógico de familias en crisis atravesadas por el sistema judicial, promoviendo el pasaje desde una psicología subordinada hacia la co-construcción interdisciplinaria de opciones en la interfase psico-socio-jurídica.',
    objetivos: [
      'Entrenarse en el abordaje familiar-social (ecológico) de problemas vinculados con el ámbito jurídico, incluyendo la presencia del operador como parte no neutral y discriminando ciencia de cientificismo.',
      'Capacitarse para el trabajo interdisciplinario e interinstitucional en la interfase psico-socio-jurídica, utilizando un lenguaje articulador en instancias prejudiciales y judiciales.',
      'Desarrollar modalidades de acción y resolución alternativa de disputas que faciliten la superación de crisis presentadas por consultantes individuales o institucionales (juzgados, escuelas, servicios sociales).',
      'Aprender un enfoque profesional orientado a pensar en pequeños cambios, co-definir problemas junto al grupo familiar dentro de su ciclo vital, planificar estrategias y evaluar resultados en función de objetivos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 601)',
        titular: 'Melina Siderakis',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=601&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta un marco sistémico, ecosistémico y dialógico/generativo centrado en el rol del operador de interfase psico-socio-jurídica (desplazando el modelo lineal de culpables/inocentes hacia la co-construcción de alternativas en crisis familiares). Aborda teoría de la crisis, divorcio difícil (discriminando subsistemas marital y parental y funciones nutritivas/normativas), violencia familiar y de género, maltrato y abuso sexual infantil, insania e internación, peritaje sistémico, mediación y cuidado del operador frente al burn out, en articulación con el Código Civil y Comercial (2015), la Ley Nacional de Salud Mental N° 26.657, la Ley 448 y la Ley N° 26.485. Articula con 10 instituciones judiciales y de salud mental: Juzgados Nacionales de Familia N° 83, 8, 86 y 88 (Lavalle 1220, CABA), Juzgado 7 (Talcahuano 490, CABA), Juzgado 92 (Lavalle 1212, CABA), Juzgado 1 de San Isidro (Bilbao 912, San Isidro), Defensorías de Menores e Incapaces N° 6 y N° 7 (Cerrito 536, CABA) y el Centro de Salud Mental «Dr. Hugo Rosarios» (Manuela Pedraza 1558, CABA). Se dicta en 1° y 2° cuatrimestre bajo un diseño de tutoría integral con dos espacios semanales: un encuentro teórico de articulación teórico-práctica los lunes de 12:30 a 14:00 hs —que integra supervisión de casos, análisis bibliográfico, ejercicios de familia simulada, análisis de contextos institucionales, diseño de redes profesionales y autorreflexión del operador— y los trabajos prácticos en la institución seleccionada. En terreno los estudiantes acceden a expedientes judiciales e historias clínicas, presencian entrevistas familiares (en Cámara Gesell o transmitidas) y audiencias junto a psicólogos, trabajadores sociales, médicos y abogados, participan en reuniones de consulta, supervisión y planificación, y realizan seguimiento de redes interinstitucionales.',
        evaluacion: 'Exige la presentación continua de punteos y crónicas de entrevistas/actividades y dos instancias escritas individuales más defensa oral: 1) En la semana 7, un primer informe escrito individual con el recorte de un caso elegido o asignado, lectura del contexto, observación personal y detección de incongruencias entre el expediente y la observación directa de audiencias o entrevistas en Cámara Gesell (tras su corrección se asigna bibliografía específica); 2) En la semana 13, un informe escrito final individual con aplicación de la bibliografía recomendada, estructura familiar, red social, institucional y profesional, soluciones intentadas, estrategia de abordaje, evaluación de resultados e hipótesis intermedias; 3) En la semana 14, defensa del segundo informe en un coloquio (evaluando claridad textual, experiencia vivencial en prácticos y aprendizaje teórico-práctico), complementada con una evaluación grupal de la práctica y breve evaluación escrita personal. Requiere al menos 7 puntos en cada una de las dos instancias; en caso de no alcanzar el puntaje en la evaluación final, se habilita un recuperatorio en la fecha de examen inmediatamente posterior.',
        bibliografia: [
          // Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes
          { autor: 'Anderson, H.', titulo: 'Conversación, lenguaje y posibilidades: Un enfoque posmoderno de la terapia', editorial: 'Amorrortu', año: '1999', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Campoamor, N. y Samatán, M.', titulo: 'Con el tribunal en coterapia', editorial: 'VIII Encuentro Nacional de Magistrados y Funcionarios de la Justicia de Menores', año: '1988', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Cárdenas, E. J.', titulo: 'La mediación en los conflictos familiares', editorial: 'Lumen Humanitas', año: '1998', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Cirillo, S. y Di Blasio, P.', titulo: 'El cambio en los contextos no terapéuticos', editorial: 'Paidós', año: '1994', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Crescini, S. et al.', titulo: 'El juez como organizador de redes (en E. Dabas y D. Najmanovich, comps., Redes: El lenguaje de los vínculos)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Crescini, S. y Vidal, L.', titulo: 'Acerca de la medida judicial adecuada aplicada oportunamente', editorial: 'I Jornadas Violencia y Desamparo · HCDN', año: '1998', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Crescini, S.', titulo: 'El trabajo en la interfase psico-socio-jurídica (pp. 101–116)', editorial: 'Sistemas Familiares, 25(2)', año: '2009', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Crescini, S., López Fernández, G. y Vidal, L.', titulo: 'Impacto del trabajo de interfase psicojurídica en familias con conflictos judiciales (Tomo I, pp. 533–535)', editorial: 'Memorias I Congreso Internacional · UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Dabas, E.', titulo: 'Redes sociales y restitución comunitaria: ¿Quién sostiene a las familias que tienen que sostener a los niños? (en E. Dabas, comp., Viviendo redes)', editorial: 'Ciccus', año: '2006', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Gergen, K. J.', titulo: 'La comunicación terapéutica como relación (pp. 11–24)', editorial: 'Sistemas Familiares, 13(3)', año: '1997', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Haber, R.', titulo: 'Miembros familiares y de la red social como consultores legos (pp. 45–58)', editorial: 'Sistemas Familiares, 9(3)', año: '1993', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Label, H.', titulo: 'Un juicio salomónico', editorial: 'Psiché, 20–21', año: '1988', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Label, H. y Husni, A.', titulo: 'Grupos operativos en los tribunales de Quilmes', editorial: 'Boletín Temas de Psicología Social, (1) · Ediciones Cinco', año: '1990', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Label, H. et al.', titulo: 'Estado, minoridad y familia (en Teoría y técnica de la psicoterapia sistémica)', editorial: 'Nadir Editores / ECUA', año: '1991', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Label, H. y Arias, A. M.', titulo: 'Un peritaje sistémico', editorial: 'Perspectivas Sistémicas, 23', año: '1992', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Label, H.', titulo: 'Mayoría de edad y familia', editorial: 'Perspectivas Sistémicas, 23', año: '1992', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Label, H.', titulo: 'Diseñando estrategias de intervención en el ámbito jurídico: Una perspectiva sistémica en psicología forense (pp. 76–100)', editorial: 'Sistemas Familiares, 25(2)', año: '2009', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Minuchin, S.', titulo: 'Un día en los tribunales (en Caleidoscopio familiar)', editorial: 'Paidós', año: '1985', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Perrone, R.', titulo: 'Interacción del individuo y la Ley (pp. 65–76)', editorial: 'Sistemas Familiares, 5(1)', año: '1989', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },
          { autor: 'Sluzki, C. E.', titulo: 'La red social: Frontera de la práctica sistémica', editorial: 'Gedisa', año: '1996', tipo: 'Obligatoria', unidad: 'Interfase psico-socio-jurídica, peritaje sistémico, mediación y redes' },

          // Crisis familiares, divorcio difícil y dinámicas vinculares
          { autor: 'Andolfi, M.', titulo: 'El abuso afectivo del niño en situaciones de separación familiar hostil', editorial: 'Perspectivas Sistémicas, (51)', año: '1998', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Glasserman, M. R. et al.', titulo: 'Familias gravemente perturbadas: Una clínica sin clausura', editorial: 'Lugar Editorial', año: '2008', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Haley, J.', titulo: 'Trastornos de la emancipación juvenil y terapia familiar', editorial: 'Amorrortu', año: '1995', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Herscovici, P.', titulo: 'Padres que hacen la diferencia (pp. 57–68)', editorial: 'Sistemas Familiares, 18(3)', año: '2002', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Herscovici, P.', titulo: 'Terapia de la pareja parental: Después del divorcio marital (pp. 44–58)', editorial: 'Sistemas Familiares, 23(2)', año: '2007', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Isaacs, M., Montalvo, B. y Abelsohn, D.', titulo: 'Divorcio difícil: Terapia para los hijos y la familia', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Jelin, E.', titulo: 'Familia: Crisis y después (en C. Wainerman, comp., Vivir en familia, Cap. 1)', editorial: 'UNICEF–Losada', año: '1994', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Jelin, E.', titulo: 'Pan y afectos: La transformación de las familias', editorial: 'Fondo de Cultura Económica', año: '2000', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Montalvo, B.', titulo: 'Entrevista a Braulio Montalvo', editorial: 'Perspectivas Sistémicas', año: '1989', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Pittman III, F.', titulo: 'Momentos decisivos: Tratamiento de familias en situaciones de crisis', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Roudinesco, E.', titulo: 'La familia en desorden', editorial: 'Fondo de Cultura Económica', año: '2003', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Selvini Palazzoli, M. et al.', titulo: 'Los juegos psicóticos en la familia', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },
          { autor: 'Sluzki, C. E.', titulo: 'La presencia de la ausencia: Terapia con familias y fantasmas', editorial: 'Gedisa', año: '2011', tipo: 'Obligatoria', unidad: 'Crisis familiares, divorcio difícil y dinámicas vinculares' },

          // Violencia familiar, maltrato, abuso sexual infantil y género
          { autor: 'Barudy, J.', titulo: 'El dolor invisible de la infancia: Una lectura ecosistémica del maltrato infantil', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Barudy, J.', titulo: 'Maltrato infantil: Ecología social: Prevención y reparación (Caps. X y XI)', editorial: 'Galdoc', año: '1999', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Biscotti, O., Cano, M., Castañeda, M. y Quiñe Castro, E.', titulo: 'Violencia, empobrecimiento y práctica terapéutica (pp. 75–81)', editorial: 'Sistemas Familiares, 22(1–2)', año: '2006', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Bowlby, J.', titulo: 'La violencia en la familia (en Una base segura)', editorial: 'Paidós', año: '1989', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Cárdenas, E. J.', titulo: 'Resolviendo situaciones violentas en contextos no terapéuticos', editorial: 'Perspectivas Sistémicas, 11(53)', año: '1998', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Cárdenas, E. J.', titulo: 'Reseña bibliográfica: Violencia y abusos sexuales en la familia. Un abordaje sistémico y comunicacional (de R. Perrone y M. Nannini) (pp. 113–122)', editorial: 'Sistemas Familiares, 14(3)', año: '1998', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Cárdenas, E. J.', titulo: 'Violencia en la pareja: Intervenciones desde la paz para la paz', editorial: 'Granica', año: '1999', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Cirillo, S. y Di Blasio, P.', titulo: 'Niños maltratados', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Crescini, S., Vidal, L. y Droeven, J.', titulo: 'Violencia y poder: La familia con miembros desaparecidos. Impacto de la violencia represiva en la familia (en Más allá de pactos y traiciones..., pp. 177–191)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Eliacheff, C.', titulo: 'Del niño rey al niño víctima: Violencia familiar e institucional', editorial: 'Nueva Visión', año: '1997', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Giberti, E. (dir.), Lamberti, S., Viar, J. P. y Yantorno, Y.', titulo: 'Incesto paterno-filial: Una visión multidisciplinaria. Perspectivas históricas, psicológicas, jurídicas y forenses', editorial: 'Ed. Universidad', año: '1998', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Grosman, C., Mesterman, S. y Adamo, M. T.', titulo: 'Violencia en la familia: La relación de pareja. Aspectos sociales, psicológicos y jurídicos', editorial: 'Ed. Universidad', año: '1989', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Grosman, C. y Mesterman, S.', titulo: 'Maltrato al menor: El lado oscuro de la escena familiar', editorial: 'Ed. Universidad', año: '1992', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Label, H.', titulo: 'Un caso de violencia familiar: El sistema de salud y el sistema de justicia', editorial: 'Revista Argentina de Psiquiatría Forense, Sexología y Praxis, 3(1)', año: '1996', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Orlando, S., Ravazzola, M. C., Villar, C. E. y Crescini, S.', titulo: 'Operaciones clínicas en situaciones de violencia social/familiar', editorial: 'Sistemas Familiares, 18(3)', año: '2002', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Pakman, M.', titulo: 'La marca de Caín: Conciencia y testimonio en la epistemología de la violencia (pp. 9–23)', editorial: 'Sistemas Familiares, 16(2)', año: '2000', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Perrone, R.', titulo: 'Violencia familiar y abuso sexual', editorial: 'Perspectivas Sistémicas, (15)', año: '1991', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Perrone, R.', titulo: 'Violencia y abuso sexual en la familia: Un enfoque sistémico', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Ravazzola, M. C.', titulo: 'Historias infames: Los maltratos en las relaciones', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Ravazzola, M. C.', titulo: 'Violencia familiar: El abuso familiar como un ataque a los derechos humanos (pp. 29–42)', editorial: 'Sistemas Familiares, 14(3)', año: '1998', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Ravazzola, M. C.', titulo: 'El poder de las mujeres, la autoridad de las madres: Un tema ético (en E. Dabas, comp., Viviendo redes)', editorial: 'Ciccus', año: '2010', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Rosenfeld, L.', titulo: 'El (no) poder de las mujeres: La autoridad que las mujeres se niegan a sí mismas (pp. 82–95)', editorial: 'Sistemas Familiares, 22(1–2)', año: '2006', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Sluzki, C. E.', titulo: 'Violencia familiar y violencia política: Implicaciones terapéuticas de un modelo general (en D. Fried Schnitman, ed., Nuevos paradigmas, cultura y subjetividad)', editorial: 'Paidós', año: '1994', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Sluzki, C. E.', titulo: 'Humillación, crisis y red social (pp. 5–18)', editorial: 'Sistemas Familiares, 18(3)', año: '2002', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Sluzki, C. E.', titulo: 'Victimización, recuperación y las historias "con mejor forma" (pp. 5–20)', editorial: 'Sistemas Familiares, 22(1–2)', año: '2006', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Sullivan Everstine, D. y Everstine, L.', titulo: 'El sexo que se calla: Dinámica y tratamiento del abuso y traumas en niños y adolescentes', editorial: 'Pax', año: '1997', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Visir, P., Bringiotti, M. I., Peroni, G., Anders, N., Tablado, A., Label, H. y Crescini, S.', titulo: 'Diálogo entre profesionales: Abuso sexual infantil (pp. 119–133)', editorial: 'Sistemas Familiares, 20(1–2)', año: '2004', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Volnovich, J. (comp.)', titulo: 'Abuso sexual en la infancia', editorial: 'Lumen Humanitas', año: '2006', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },
          { autor: 'Vrignaud, D.', titulo: 'Las cuentas del incesto ordinario (en Del incesto)', editorial: 'Nueva Visión', año: '1995', tipo: 'Obligatoria', unidad: 'Violencia familiar, maltrato, abuso sexual infantil y género' },

          // Infancia, derechos, salud mental, políticas sociales y resiliencia
          { autor: 'Bokser, M. E.', titulo: 'Atributos y derechos de niños y jóvenes: Victimización, protección integral, políticas sociales y aporte jurídico a la interdisciplina', editorial: 'Lumen Humanitas', año: '1996', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Colapinto, J.', titulo: 'El laberinto de los sistemas de protección al menor', editorial: 'Perspectivas Sistémicas, (7)', año: '1989', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Colapinto, J.', titulo: 'La dilución del proceso familiar en los servicios sociales: Implicaciones para el tratamiento de las familias negligentes', editorial: 'Redes, 1(2)', año: '1996', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Colapinto, J.', titulo: 'Los patrones que desconectan: Acerca del sistema de hogares de guarda', editorial: 'Perspectivas Sistémicas, (50)', año: '1998', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Crescini, S.', titulo: 'Ampliando los límites de la infancia', editorial: 'Jornadas Relates', año: '2007', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Cyrulnik, B.', titulo: 'Los patitos feos: La resiliencia: Una infancia infeliz no determina la vida', editorial: 'Gedisa', año: '2002', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Duschatzky, S. (comp.)', titulo: 'Tutelados y asistidos: Programas sociales, políticas públicas y subjetividad', editorial: 'Paidós', año: '2000', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Duschatzky, S. y Corea, C.', titulo: 'Chicos en banda: Los caminos de la subjetividad en el declive de las instituciones', editorial: 'Paidós', año: '2004', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Galende, E. y Kraut, A. J.', titulo: 'El sufrimiento mental (prólogo de E. R. Zaffaroni)', editorial: 'Lugar Editorial', año: '2006', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'García Méndez, E.', titulo: 'Infancia: De los derechos y de la justicia', editorial: 'Ediciones del Puerto', año: '2004', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Grosman, C.', titulo: 'Los derechos del niño en la familia (en C. Wainerman, comp., Vivir en familia, Cap. 3)', editorial: 'UNICEF–Losada', año: '1994', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Kearny, P., O’Reilly Byrne, N. y Colgan McCarthy, I.', titulo: 'Sólo metáforas: Iluminaciones marginales en un refugio colonial (pp. 29–46)', editorial: 'Sistemas Familiares, 10(1)', año: '1994', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Label, H.', titulo: 'Internación, insania y salud mental', editorial: 'Perspectivas Sistémicas, 11–12', año: '1990', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Label, H.', titulo: 'La salud mental en la legislación argentina', editorial: 'Perspectivas Sistémicas, 32', año: '1994', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Label, H. y Perrupato, A.', titulo: 'Internación psiquiátrica, insania e inhabilitación (pp. 65–76)', editorial: 'Sistemas Familiares, 14(3)', año: '1998', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Luna, M.', titulo: 'Menores en riesgo y acogimiento familiar', editorial: 'Humanitas', año: '1994', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Luna, M.', titulo: 'Qué hacer con menores y familias', editorial: 'Lumen–Humanitas', año: '1998', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Minuchin, P., Colapinto, J. y Minuchin, S.', titulo: 'Pobreza, institución, familia', editorial: 'Amorrortu', año: '2000', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Munist, M. et al. (comps.)', titulo: 'Adolescencia y resiliencia', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Pakman, M.', titulo: 'Micropolítica de la clase social en la vida familiar: La terapia como práctica social crítica (pp. 39–46)', editorial: 'Sistemas Familiares, 12(2)', año: '1996', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Ravazzola, M. C.', titulo: 'Resiliencias familiares (en A. Melillo y N. Suárez Ojeda, comps., Resiliencia: Descubriendo las propias fortalezas)', editorial: 'Paidós', año: '2001', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' },
          { autor: 'Walsh, F.', titulo: 'El concepto de resiliencia familiar: Crisis y desafío (pp. 11–34)', editorial: 'Sistemas Familiares, 14(1)', año: '1998', tipo: 'Obligatoria', unidad: 'Infancia, derechos, salud mental, políticas sociales y resiliencia' }
        ]
      }
    ]
  },

  // 3. La Actividad Pericial en Psicología Jurídica (Cód. 718)
  {
    id: 'actividad-pericial-psicologia-juridica',
    nombre: 'La Actividad Pericial en Psicología Jurídica',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Justicia',
    cuatrimestre: 1,
    correlativas: ['Psicología Jurídica'],
    descripcion: 'Práctica profesional electiva del Área Justicia orientada a la capacitación práctica y científica en evaluación psicoforense, mediante la observación en Cámara Gesell, el análisis psicodiagnóstico de casos reales y la confección de informes periciales y respuestas a impugnaciones en el marco del Poder Judicial de la Nación.',
    objetivos: [
      'Comprender los alcances, límites y especificidad de la función del psicólogo en la práctica pericial y desplegar actividades periciales articulando teoría y praxis.',
      'Determinar los instrumentos de evaluación psicológica pertinentes según cada caso judicial y desarrollar destrezas en su administración, evaluación e interpretación.',
      'Responder adecuadamente a los puntos de pericia solicitados por las partes y a pedidos procesales de impugnación o explicación.',
      'Confeccionar informes psicológicos periciales válidos como prueba judicial, respetando los criterios científicos, éticos y las formalizaciones de la escritura académica y procesal.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 718)',
        titular: 'María de los Ángeles Izcurdia',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=718&anio=2026&cuatrimestre=2',
        enfoque: 'Brinda entrenamiento específico en evaluación psicoforense dentro del entrecruzamiento entre el discurso legal (orientado a la objetividad) y el discurso psicológico (orientado a la subjetividad), promoviendo un ejercicio ético como auxiliar del Poder Judicial. Desarrolla 10 ejes temáticos: roles procesales del perito (oficial, de oficio, de parte y consultor técnico); fueros del Poder Judicial de la Nación (Trabajo, Civil, Civil con competencia en Familia, Comercial, Penal, Seguridad Social, Contencioso Administrativo y Federal); diferencias con la clínica y secreto profesional; entrevista psicológico-pericial y psicodiagnóstico; psicología del testimonio (simulación, disimulación, sobresimulación y verosimilitud); conflictivas de familia, violencia familiar y de género, abuso sexual infanto-juvenil y adopción; confección del informe pericial y respuesta a puntos de pericia; daño psíquico y baremos; juicios de restricción y rehabilitación de capacidad civil; y evaluación en accidentes laborales. Se desarrolla en articulación con tres ámbitos: la Cámara Gesell de la Facultad de Psicología UBA (Av. Independencia 3065, CABA), la Cámara Nacional del Trabajo (Diagonal Roque Sáenz Peña 760, CABA) y la Cámara Nacional en lo Civil (Lavalle 1220, CABA), sumando el manejo del sistema informático del Poder Judicial de la Nación y la opción optativa de concurrir a juzgados o navegar expedientes de consulta pública. Se dicta en 1° y 2° cuatrimestre a lo largo de 15 encuentros estructurados en 3 reuniones de preparación (marco jurídico, rol pericial y estrategias de evaluación), 9 reuniones de desarrollo (observación de entrevistas periciales individuales y multifamiliares en Cámara Gesell, aplicación e interpretación de técnicas y redacción de informes) y 3 reuniones de cierre (diseño y confección de respuestas a pedidos de impugnación/explicación y coloquio integrador). El trabajo se realiza constituyendo un grupo pericial con análisis, reflexión y supervisión continua de los casos observados.',
        evaluacion: 'Requiere 75% de asistencia a las actividades obligatorias (15 encuentros). Consta de: 1) Presentación de un registro escrito / informe de los casos observados a mediados del cuatrimestre (Reunión 7, adecuado al Código de Procedimientos y a los puntos solicitados por el juez); 2) Confección de un informe pericial sobre uno de los casos trabajados a elección del alumno, con su correspondiente exposición coloquial al finalizar el período académico (Reunión 15). Promoción directa con calificación mínima de 7 (siete) puntos en el informe pericial presentado.',
        bibliografia: [
          // Bibliografía obligatoria · Práctica pericial y técnicas en psicología jurídica
          { autor: 'Puhl, S., Izcurdia, M. y Varela, O.', titulo: 'La actividad pericial en psicología jurídica', editorial: 'ECUA', año: '2014', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Práctica pericial y evaluación psicoforense' },
          { autor: 'Puhl, S., Izcurdia, M. y Varela, O.', titulo: 'Psicología Jurídica. Aportes desde la subjetividad', editorial: 'JCE', año: '2017', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Práctica pericial y evaluación psicoforense' },
          { autor: 'Puhl, S., Izcurdia, M. y Oteyza, G.', titulo: 'Psicología jurídica y práctica pericial', editorial: 'P. Zamorano', año: '2018', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Práctica pericial y evaluación psicoforense' },
          { autor: 'Puhl, S., Oteyza, G. y Colaboradores', titulo: 'Guía de Técnicas Psicológicas para la Práctica Pericial', editorial: 'A.P.J.R.A.', año: '2020', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Práctica pericial y evaluación psicoforense' },

          // Complementaria destacada (sugerida según los casos abordados)
          { autor: 'Sierra, J., Jiménez, E. y Buela-Casal, G.', titulo: 'Psicología forense: manual de técnicas y aplicaciones', editorial: 'Biblioteca Nueva', año: '2006', tipo: 'Complementaria' },
          { autor: 'Cayssials, A.', titulo: '¿Cuali y/o cuanti? Aportes para elaborar informes integrativos en psicología', editorial: 'Paidós', año: '2010', tipo: 'Complementaria' },
          { autor: 'Cohen, R. J. y Swerdlik, M. E.', titulo: 'Pruebas y Evaluación Psicológicas', editorial: 'McGraw-Hill', año: '2000', tipo: 'Complementaria' },
          { autor: 'Siquier de Ocampo, M., García Arzeno, M. y Grassano de Píccolo, E.', titulo: 'Las técnicas proyectivas y el proceso psicodiagnóstico', editorial: 'Nueva Visión', año: '1995', tipo: 'Complementaria' },
          { autor: 'Beck, A. T., Steer, R. A. y Brown, G. K.', titulo: 'Inventario de Depresión de Beck (BDI-II). Manual', editorial: 'Paidós', año: '2006', tipo: 'Complementaria' },
          { autor: 'Buela-Casal, G., Guillén-Riquelme, A. y Seisdedos Cubero, N.', titulo: 'STAI. Cuestionario de Ansiedad Estado-Rasgo', editorial: 'TEA Ediciones', año: '2015', tipo: 'Complementaria' },
          { autor: 'Millon, T.', titulo: 'El inventario de Estilos de Personalidad (MIPS)', editorial: 'Paidós', año: '1997', tipo: 'Complementaria' },
          { autor: 'Bender, L.', titulo: 'Test guestáltico visomotor', editorial: 'Paidós', año: '1974', tipo: 'Complementaria' },
          { autor: 'Koppitz, E.', titulo: 'El test guestáltico visomotor para niños', editorial: 'Ed. Guadalupe', año: '2005', tipo: 'Complementaria' },
          { autor: 'Haslop, A.', titulo: 'Test House, Tree and Person', editorial: 'ECUA', año: '2000', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Acogimiento y Adopción. Intervenciones con Infancias Deprivadas y Evaluación Parental. (Cód. 847)
  {
    id: 'acogimiento-adopcion-infancias-deprivadas',
    nombre: 'Acogimiento y Adopción. Intervenciones con Infancias Deprivadas y Evaluación Parental.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Justicia',
    cuatrimestre: 2,
    correlativas: ['Salud Pública y Salud Mental'],
    descripcion: 'Práctica profesional del Área Justicia orientada al trabajo en instituciones públicas del Sistema de Protección Integral de la Infancia —hogares convivenciales, acogimiento familiar, adopción y organismos tutelares—, formando en la detección del sufrimiento infantil, la evaluación de idoneidad parental y la elaboración de informes técnicos para la justicia.',
    objetivos: [
      'Construir herramientas teóricas para la detección temprana del sufrimiento infantil y de situaciones de riesgo de vulneración de derechos, interviniendo con empatía frente a emergencias subjetivas.',
      'Desarrollar recursos técnicos específicos para el abordaje institucional de niñas, niños y adolescentes privados del cuidado parental y generar estrategias de intervención con familias.',
      'Incorporar conocimientos y herramientas metodológicas para la realización de evaluaciones de idoneidad parental y terapia de coparentalidad en contextos atravesados por lo jurídico.',
      'Entrenarse en la presentación de materiales clínico-institucionales en ateneos y espacios de supervisión interdisciplinaria.',
      'Elaborar informes profesionales que respondan a requerimientos judiciales y de organismos de protección, resguardando la subjetividad de las infancias.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 847)',
        titular: 'Fabiana Alejandra Isa',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=847&anio=2025&cuatrimestre=2',
        enfoque: 'Se inscribe en el psicoanálisis en extensión («Psicoanálisis Extramuros», Silvia Bleichmar) aplicado a contextos no tradicionales de protección a la infancia, integrado con perspectiva de género, enfoque de derechos de niños, niñas y adolescentes (Convención Internacional, Ley 26.061 y Ley 26.657) y diálogo interdisciplinario con el Derecho, el Trabajo Social y la Medicina. Organiza sus contenidos en cinco unidades temáticas: Adopción (Ruaga, postulantes, vinculaciones, fraternidades, convocatorias públicas y guardas interrumpidas), Acogimiento Familiar (equipos acompañantes, Escala EAIS y Terapia de Reanimación Vincular), Evaluaciones de Parentalidad e informes como consultor externo universitario, Terapia de Coparentalidad en disputas judiciales y detección de violencia de género, y Construcción de Micropolíticas de Cuidado y desinstitucionalización. Las actividades prácticas se desarrollan en ocho instituciones oficiales (con alternativa vía Zoom en caso de cursada virtual): Consejo de Derechos de Niños, Niñas y Adolescentes (CABA), RUAGA (CABA), Ministerio Público Tutelar (CABA), Hogares Convivenciales Monoliso (0–3 años), Alalata (3–12 años) y Trulalá (13–17 años) en San Martín (PBA), Centro de la Niñez – Adopción (Vicente López, PBA) y Fundación Ainelen – Acogimiento Familiar (Lomas de Zamora, PBA). La cursada dura 15 semanas y se estructura en tres espacios obligatorios: 1) Articulación Teórico-Práctica en la Facultad (sede Hipólito Yrigoyen) con la coordinadora e invitados; 2) Práctica en la Institución, observando entrevistas a familias de acogimiento, adoptantes y niños/as (incluyendo Cámara Gesell), administración de técnicas psicométricas y proyectivas, talleres, reuniones de equipos técnicos, armado de legajos, líneas temporales y genogramas, y el diseño de una Convocatoria Pública para la Adopción; 3) Tutoría grupal con el docente tutor y asistencia a supervisiones externas a partir de relatos semanales. Sugiere haber cursado Psicología Institucional y Psicología Jurídica, exige acuerdo de confidencialidad y admite graduados (Res. 841/85).',
        evaluacion: 'Práctica de promoción directa sin examen final con cursada de 15 semanas (tres espacios obligatorios: articulación teórico-práctica en Facultad, práctica institucional y tutoría grupal), 75% de asistencia, firma de acuerdo de confidencialidad y entrega semanal de breves relatos de la práctica. Cuenta con dos instancias evaluativas escritas e individuales: 1) Semana 7: informe preliminar de análisis de un material clínico-institucional utilizando las herramientas técnicas y los relatos semanales (considerando además el compromiso y desempeño actitudinal); 2) Semana 13: trabajo monográfico individual de articulación teórico-clínica sobre un tema o caso abordado en la práctica, acompañado del cierre institucional (semana 14) y coloquio de cierre (semana 15). Requiere calificación igual o mayor a 7 puntos en cada instancia (pudiendo promediar ambas notas para promocionar sin final); en caso de obtener una nota menor a 7, se arbitra una instancia compensatoria mediante un coloquio final de evaluación.',
        bibliografia: [
          // Adopción, acogimiento familiar e infancias deprivadas
          { autor: 'Giberti, E.', titulo: 'Adopción Siglo XXI. Leyes y deseos', editorial: 'Sudamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F. A.', titulo: 'El tiempo y la subjetividad: dos variables a considerar en el abordaje de niños maltratados', editorial: 'Revista Psicoanálisis y el Hospital, Nº 13', año: '1998', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F. y Guasti, S.', titulo: 'Deslizamientos ideológicos. Apuntes de una práctica', editorial: 'Revista del Consejo Profesional de Graduados en Servicio Social, Nº 24', año: '1999', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F. y Guasti, S.', titulo: 'El derecho a un cuidado familiar alternativo', editorial: 'Revista Familia y Adopción, Nº 3 · Fundación Adoptare', año: '2000', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F. y Ferrari', titulo: 'Efectos de una intervención negativa en niños víctimas de desamparo', editorial: 'Revista Psicoanálisis y el Hospital, Nº 21', año: '2002', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F., Guasti, S. y Ferrari', titulo: 'Infancia: la fuerza de lo instituido. Mandamiento de secuestro y vulneración de derechos', editorial: 'Revista Regional de Trabajo Social, Nº 35 / Fort-Da', año: '2005', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F. A.', titulo: 'El concepto de hermano en psicoanálisis y su incidencia en el ámbito jurídico', editorial: 'Revista Psicoanálisis y el Hospital, Nº 31–32 / Página 12', año: '2007', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F.', titulo: 'Acogimiento familiar y adopción: el impacto de las prácticas de protección estatal en el niño privado del cuidado parental', editorial: 'III Jornadas Abiertas de Psicoanálisis y Comunidad · Fundación San Javier', año: '2008', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F.', titulo: 'La dimensión terapéutica del psicoanálisis en las instituciones de la infancia. Hacia una clínica de lo social', editorial: 'Revista Psicoanálisis y el Hospital', año: '2008', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F. y Guasti, S.', titulo: 'Acogimiento y adopción. Una mirada interdisciplinaria en materia de infancia', editorial: 'Espacio', año: '2009', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F.', titulo: 'La actualidad de lo traumático. Violencia, abuso y silencio en la adopción de niños', editorial: 'VIII Jornadas Abiertas de Psicoanálisis y Comunidad · Fundación San Javier', año: '2012', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F.', titulo: 'La dimensión terapéutica de la familia en el tratamiento de niños víctimas de abuso intrafamiliar. Nuevos desafíos del Acogimiento Familiar y la Adopción', editorial: 'IX Jornadas Abiertas de Psicoanálisis y Comunidad · Fundación San Javier', año: '2013', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Isa, F.', titulo: 'Adopción: la paradoja de una espera', editorial: 'Revista Clepios, Nº 69', año: '2016', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Minnicelli, M.', titulo: 'Infancias en estado de excepción', editorial: 'Noveduc', año: '2010', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Minnicelli, M.', titulo: 'Fraternidades y parentalidades malheridas', editorial: 'Homo Sapiens', año: '2019', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Tewel, C. (comp.)', titulo: 'Infancias judicializadas', editorial: 'Ricardo Vergara', año: '2021', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },
          { autor: 'Winnicott, D.', titulo: 'Deprivación y delincuencia', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Adopción, acogimiento familiar e infancias deprivadas' },

          // Apego, primera infancia, parentalidades y psicoanálisis en extensión
          { autor: 'Alkolombre, P.', titulo: 'Deseo de hijo. Pasión de hijo. Esterilidad y técnicas reproductivas a la luz del psicoanálisis', editorial: 'Letra Viva', año: '2008', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Bleichmar, S.', titulo: 'La subjetividad en riesgo', editorial: 'Topía', año: '2005', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Bowlby, J.', titulo: 'El apego y la pérdida', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Colombo, R.', titulo: 'Competencias parentales. Estudio sobre competencias en adultos protectores de niños que sufrieron maltrato infantil', editorial: 'Cauquén', año: '2018', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Cyrulnik, B.', titulo: 'Me acuerdo… El exilio de la infancia', editorial: 'Gedisa', año: '2010', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Di Bartolo, I.', titulo: 'El apego. Cómo nuestros vínculos nos hacen quienes somos', editorial: 'Lugar Editorial', año: '2015', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Dio Bleichmar, E.', titulo: 'Manual de psicoterapia de la relación padres e hijos', editorial: 'Paidós Ibérica', año: '2013', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Dolto, F.', titulo: 'Seminario de Psicoanálisis de Niños (Tomos 1–3)', editorial: 'Siglo XXI', año: '2004', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Duschatzky, S.', titulo: 'Tutelados y asistidos. Programas sociales, políticas públicas y subjetividad', editorial: 'Paidós', año: '2000', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Eliacheff, C.', titulo: 'El cuerpo y la palabra. Ser psicoanalistas con los más pequeños', editorial: 'Nueva Visión', año: '1994', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Eliacheff, C.', titulo: 'Del niño rey al niño víctima. Violencia familiar e institucional', editorial: 'Nueva Visión', año: '1997', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Lebovici, S.', titulo: 'La psicopatología del bebé', editorial: 'Siglo XXI', año: '1995', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Masotti, A.', titulo: 'Epidemiología epigenética, psicoanálisis y medicina forense', editorial: 'Letra Viva', año: '2017', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Oiberman, A., Mansilla, M. y Paolini, C.', titulo: 'Cómo piensan los bebés en el siglo XXI', editorial: 'Lugar Editorial', año: '2020', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Recalcati, M.', titulo: 'Las manos de la madre', editorial: 'Anagrama', año: '2018', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Schejtman, C. R. (comp.)', titulo: 'Primera infancia. Psicoanálisis e investigación', editorial: 'Akadia', año: '2015', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },
          { autor: 'Tewel, C. (comp.)', titulo: 'Crisis en las parentalidades', editorial: 'Ricardo Vergara', año: '2020', tipo: 'Obligatoria', unidad: 'Apego, primera infancia, parentalidades y psicoanálisis en extensión' },

          // Marco normativo y derechos de la infancia
          { autor: 'UNICEF', titulo: 'Convención Internacional de los Derechos del Niño', editorial: 'UNICEF', año: '1989', tipo: 'Obligatoria', unidad: 'Marco normativo y derechos de la infancia' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.061 de Protección Integral de los Derechos de las Niñas, los Niños y los Adolescentes', editorial: 'Boletín Oficial', año: '2005', tipo: 'Obligatoria', unidad: 'Marco normativo y derechos de la infancia' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.657 Nacional de Salud Mental y Adicciones', editorial: 'Boletín Oficial', año: '2010', tipo: 'Obligatoria', unidad: 'Marco normativo y derechos de la infancia' },

          // Complementaria destacada
          { autor: 'Assoun, P.', titulo: 'Lecciones psicoanalíticas sobre hermanos y hermanas', editorial: 'Nueva Visión', año: '2000', tipo: 'Complementaria' },
          { autor: 'Cyrulnik, B.', titulo: 'Los patitos feos. La resiliencia: una infancia infeliz no determina la vida', editorial: 'Gedisa', año: '2002', tipo: 'Complementaria' },
          { autor: 'Chatel, M.', titulo: 'El malestar en la procreación', editorial: 'Nueva Visión', año: '1996', tipo: 'Complementaria' },
          { autor: 'Dolto, F.', titulo: 'La dificultad de vivir (1. Familia y sentimientos · 2. Psicoanálisis y sociedad)', editorial: 'Gedisa', año: '2005', tipo: 'Complementaria' },
          { autor: 'Donzelot, J.', titulo: 'La policía de las familias', editorial: 'Pre-Textos', año: '1998', tipo: 'Complementaria' },
          { autor: 'Duschatzky, S. y Corea, C.', titulo: 'Chicos en banda. Los caminos de la subjetividad en el declive de las instituciones', editorial: 'Paidós', año: '2004', tipo: 'Complementaria' },
          { autor: 'Giberti, E. (dir.), Lamberti, S., Viar, J. P. y Yantorno, Y.', titulo: 'Incesto paterno-filial. Una visión multidisciplinaria', editorial: 'Ed. Universidad', año: '1998', tipo: 'Complementaria' },
          { autor: 'Isa, F. A.', titulo: 'La deprivación de un lugar', editorial: 'Revista Psicoanálisis y el Hospital, Nº 7', año: '1995', tipo: 'Complementaria' },
          { autor: 'Isa, F. A. y Ferrari', titulo: 'Insania y vínculo paterno-filial: una mirada jurídico-clínica', editorial: 'Revista Psicoanálisis y el Hospital, Nº 10', año: '1996', tipo: 'Complementaria' },
          { autor: 'Roudinesco, E.', titulo: 'La familia en desorden', editorial: 'Fondo de Cultura Económica', año: '2003', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. El Rol del Psicólogo en el Ministerio Público Fiscal (Cód. 858)
  {
    id: 'rol-psicologo-ministerio-publico-fiscal',
    nombre: 'El Rol del Psicólogo en el Ministerio Público Fiscal',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Justicia',
    cuatrimestre: 1,
    correlativas: ['Psicología Jurídica'],
    descripcion: 'Práctica profesional del Área Justicia desarrollada en el Ministerio Público Fiscal de la CABA que integra a los estudiantes en equipos interdisciplinarios abocados al abordaje de la violencia de género y al control de la suspensión del proceso a prueba («probation»), desde una perspectiva transversal de Derechos Humanos.',
    objetivos: [
      'Adquirir conocimientos teóricos, técnicos y normativos sobre violencia de género y suspensión del proceso a prueba («probation»).',
      'Alcanzar una praxis situada en el entrecruzamiento discursivo psi-jurídico e incorporar el lenguaje técnico y los tipos de informes propios del ámbito fiscal.',
      'Desarrollar recursos y una dinámica resolutiva para el abordaje de situaciones concretas en la práctica institucional del Ministerio Público Fiscal.',
      'Aprender y ejercer el trabajo en equipo interdisciplinario y transdisciplinario (psicología, trabajo social y derecho), valorando la grupalidad como instancia formativa.',
      'Incorporar conocimientos sobre el trabajo interinstitucional en red, las derivaciones, el armado de recurseros y el seguimiento conjunto.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 858)',
        titular: 'Roxana Laura Marqués',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=858&anio=2026&cuatrimestre=2',
        enfoque: 'Se fundamenta en el entrecruzamiento discursivo de la Psicología Jurídica con el Derecho y perspectivas transversales de Derechos Humanos y enfoque de género, articulando teorías psicoanalíticas, abordajes terapéuticos alternativos, teoría y técnicas de grupos, psicopatología, psicología evolutiva, social e institucional, exploración diagnóstica y criminología. La práctica se desarrolla íntegramente en el Ministerio Público Fiscal de la Ciudad Autónoma de Buenos Aires (MPF), sede Av. Paseo Colón 1333 (CABA, Unidades Fiscales Este y Sur), rotando por dos áreas estratégicas a lo largo de 15 semanas (con cronograma flexible sujeto a la dinámica institucional). En la primera mitad del cuatrimestre (semanas 2–7) los estudiantes se insertan en la Oficina de Asistencia a la Víctima y Testigos (OFAVyT), orientada a fortalecer el rol de la víctima en el sistema acusatorio, evitar la revictimización, asistir de manera integral en violencia de género, valorar riesgo y elevar informes técnicos a Fiscalías. En la segunda mitad (semanas 8–14) trabajan en la Oficina de Control de Suspensión del Proceso a Prueba («Probation»), enfocada en medidas alternativas a la pena privativa de libertad, entrevistas de actuaciones previas para proponer reglas de conducta, seguimiento personalizado y derivaciones a instituciones de bien público, talleres o dispositivos tanto en libertad como en encierro. En terreno los cursantes participan como observadores no participantes junto a equipos interdisciplinarios (psicólogos, trabajadores sociales y abogados) en entrevistas telefónicas y presenciales de diagnóstico, lectura de legajos, valoraciones de riesgo, reuniones de equipo y de recursero, análisis de ayudas económicas de emergencia, supervisiones del equipo y elaboración de informes técnicos. La experiencia se complementa con un espacio semanal de Tutoría (análisis, reflexión y supervisión grupal de lo trabajado en terreno) y espacios teórico-prácticos dedicados al marco normativo internacional, nacional y porteño y su articulación conceptual.',
        evaluacion: 'Adopta el régimen de promoción sin examen final, requiriendo 75% de asistencia a las actividades obligatorias y una calificación mínima de 7 puntos en cada una de las dos instancias evaluativas: 1) Primera evaluación (entrega en semana 13): informe escrito individual domiciliario sobre una entrevista presenciada en la OFAVyT o en la Oficina de Control de Suspensión del Proceso a Prueba del MPF; 2) Segunda evaluación (semana 15): coloquio grupal integrador presencial eligiendo uno de los casos observados y trabajados e integrándolo a la dinámica del trabajo en equipo e institucional desde el rol profesional. Solo puede recuperarse una de las dos instancias (el informe a los 7 días corridos de comunicada la nota y el coloquio a los 10 días); quienes no promocionen podrán rendir examen por única vez en el turno inmediato al cuatrimestre cursado (marzo o septiembre).',
        bibliografia: [
          // Marco Normativo Internacional
          { autor: 'ONU · Comité CEDAW', titulo: 'Convención sobre la eliminación de todas las formas de discriminación contra la mujer (CEDAW)', editorial: 'ONU / Refworld', año: '2007', tipo: 'Obligatoria', unidad: 'Marco Normativo Internacional' },
          { autor: 'Cumbre Judicial Iberoamericana', titulo: 'Reglas de Brasilia sobre acceso a la justicia de las personas en condición de vulnerabilidad (XIV Cumbre Judicial Iberoamericana)', editorial: 'Refworld', año: '2008', tipo: 'Obligatoria', unidad: 'Marco Normativo Internacional' },
          { autor: 'Asociación Iberoamericana de Ministerios Públicos', titulo: 'Guías de Santiago sobre Protección de Víctimas y Testigos', editorial: 'AIAMP', año: '2020', tipo: 'Obligatoria', unidad: 'Marco Normativo Internacional' },

          // Marco Normativo Nacional
          { autor: 'Congreso de la Nación Argentina', titulo: 'Código Penal de la Nación Argentina (Ley N° 11.179)', editorial: 'Boletín Oficial', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 23.277: Ejercicio Profesional de la Psicología (B.O. Nº 25.806)', editorial: 'Boletín Oficial', año: '1985', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 24.316: Código Penal — Incorpora la Suspensión de Juicio a Prueba (B.O. Nº 27.895)', editorial: 'Boletín Oficial', año: '1994', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 24.417: Protección contra la violencia familiar (B.O. Nº 28.052)', editorial: 'Boletín Oficial', año: '1994', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 24.632: Convención Interamericana para Prevenir, Sancionar y Erradicar la Violencia contra la Mujer («Convención de Belém do Pará») (B.O. Nº 28.370)', editorial: 'Boletín Oficial', año: '1996', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 26.485: Protección Integral para prevenir, sancionar y erradicar la violencia contra las mujeres en los ámbitos en que desarrollen sus relaciones interpersonales (B.O. Nº 31.632)', editorial: 'Boletín Oficial', año: '2009', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 26.743: Identidad de Género (B.O. Nº 32.404)', editorial: 'Boletín Oficial', año: '2012', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 27.533: Modificación de la Ley N° 26.485 de Protección Integral a las Mujeres (B.O. Nº 34.266)', editorial: 'Boletín Oficial', año: '2019', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley N° 27.736: Ley Olimpia — Modificatoria de la Ley N° 26.485 (B.O. Nº 85.200)', editorial: 'Boletín Oficial', año: '2023', tipo: 'Obligatoria', unidad: 'Marco Normativo Nacional' },

          // Marco Normativo de C.A.B.A.
          { autor: 'Legislatura de la CABA', titulo: 'Ley N° 1.265: Violencia familiar y doméstica (B.O. Nº 2.118)', editorial: 'Boletín Oficial CABA', año: '2003', tipo: 'Obligatoria', unidad: 'Marco Normativo de C.A.B.A.' },
          { autor: 'Legislatura de la CABA', titulo: 'Ley N° 1.688: Violencia familiar. Prevención. Asistencia a las víctimas. Régimen (B.O. Nº 2.207)', editorial: 'Boletín Oficial CABA', año: '2005', tipo: 'Obligatoria', unidad: 'Marco Normativo de C.A.B.A.' },
          { autor: 'Legislatura de la CABA', titulo: 'Código Procesal Penal de la CABA — Ley N° 2.303 (B.O. Nº 2.679)', editorial: 'Boletín Oficial CABA', año: '2007', tipo: 'Obligatoria', unidad: 'Marco Normativo de C.A.B.A.' },

          // Marco Conceptual
          { autor: 'Ulloa, F.', titulo: 'Psicología de las instituciones: Una aproximación psicoanalítica (pp. 5–37)', editorial: 'Revista de Psicoanálisis · APA, 26(1)', año: '1969', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Varela, O., Sarmiento, A., Puhl, E. M. e Izcurdia, M.', titulo: 'Consideraciones psicológicas al Régimen de Prueba (en Psicología Jurídica, pp. 133–160)', editorial: 'JCE Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Greiser, I.', titulo: 'Derecho y psicoanálisis (en Delito y transgresión. Un abordaje psicoanalítico de la relación del sujeto con la ley, pp. 50–55)', editorial: 'Grama Ediciones', año: '2008', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Elichiry, N.', titulo: 'Importancia de la articulación interdisciplinaria para el desarrollo de metodologías transdisciplinarias (en Escuela y aprendizajes. Trabajos de Psicología Educacional, Cap. 9)', editorial: 'Manantial', año: '2009', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Gerez Ambertín, M.', titulo: 'Culpa, responsabilidad y castigo en el discurso jurídico y psicoanalítico (Vol. III)', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Segato, R. L.', titulo: 'Las estructuras elementales de la violencia. Ensayos sobre género entre la antropología, el psicoanálisis y los derechos humanos', editorial: 'Prometeo Libros', año: '2010', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Velázquez, S.', titulo: 'Sobre el equipo de trabajo: escuchar, comprender, ayudar (en Violencias cotidianas, violencias de género, Segunda parte, pp. 223–240)', editorial: 'Paidós', año: '2010', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Rosenfeld, N. y Avrutin, H.', titulo: 'La entrevista psicológica / El informe escrito (en G. Celener, comp., Técnicas Proyectivas. Actualización e interpretación en los ámbitos clínico, laboral y forense, Tomo II, pp. 15–59 y 71–78)', editorial: 'Lugar Editorial', año: '2011', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Velázquez, S.', titulo: 'Nudos críticos de la práctica en violencia (en Violencias y familias. Implicancias del trabajo profesional: el cuidado de quienes cuidan, Primera parte, pp. 23–32)', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Velázquez, S.', titulo: 'Trabajar en violencia (en Violencias y familias. Implicancias del trabajo profesional: el cuidado de quienes cuidan, Segunda parte, pp. 105–128)', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Cooperación Española · AECID', titulo: 'Marco conceptual (en Guía de la AECID para la transversalización del enfoque de género, Punto 2, pp. 13–20)', editorial: 'AECID', año: '2015', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Segato, R. L.', titulo: 'La guerra contra las mujeres', editorial: 'Prometeo Libros', año: '2018', tipo: 'Obligatoria', unidad: 'Marco Conceptual' },
          { autor: 'Pizzarello, F. y Mendes García, M. P.', titulo: 'Atravesamiento de la práctica psicológica en la Oficina de Control de Suspensión del Proceso a Prueba', editorial: 'Ficha de cátedra', año: '2024', tipo: 'Obligatoria', unidad: 'Marco Conceptual' }
        ]
      }
    ]
  }
];
