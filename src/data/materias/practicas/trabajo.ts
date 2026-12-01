import type { Materia } from '../types';

export const PRACTICAS_TRABAJO_MATERIAS: Materia[] = [
  // Área Trabajo
  // PRÁCTICAS PROFESIONALES — ÁREA TRABAJO
  // 1. Orientación Vocacional y Ocupacional (Cód. 100)
  {
    id: 'orientacion-vocacional-trabajo',
    nombre: 'Orientación Vocacional y Ocupacional',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Trabajo',
    cuatrimestre: 1,
    correlativas: ['Psicología del Desarrollo: Adolescencia', 'Salud Pública y Salud Mental'],
    descripcion: 'Práctica Profesional ubicada conjuntamente en las áreas de Educación y Trabajo que forma a los estudiantes en el diseño, planificación, implementación y evaluación de intervenciones en orientación vocacional, ocupacional e inserción laboral. Promueve un aprendizaje progresivo y supervisado en roles de observación, moderación y coordinación de talleres con jóvenes en transición escuela-trabajo.',
    objetivos: [
      'Conocer, analizar y comprender las problemáticas vocacionales y ocupacionales planteadas por los jóvenes en el contexto de la transición escuela–trabajo y en la inserción laboral.',
      'Formarse en el diseño, planificación, implementación y evaluación de intervenciones en orientación vocacional y ocupacional, integrando los aportes teóricos con las prácticas concretas.',
      'Iniciar el aprendizaje de los recursos e instrumentos técnicos del área —entrevista, coordinación de grupos, dispositivos de información y evaluación— a través de prácticas de entrenamiento supervisadas.',
      'Adquirir destrezas en observación, diseño de dispositivos, construcción de hipótesis y elaboración de informes, transferibles a la elaboración de la tesis de licenciatura.',
      'Trabajar sistemáticamente en la formación y reflexión crítica sobre el rol profesional del psicólogo orientador, sus funciones en distintos ámbitos y sus aspectos deontológicos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 100)',
        titular: 'Gabriela Aisenson',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=100&anio=2026&cuatrimestre=2',
        enfoque: 'Se inscribe simultáneamente en el Área Educacional y en el Área Trabajo del Plan de Estudios, abordando los modelos actuales de la Psicología de la Orientación (teoría de los rasgos y factores, desarrollo vocacional, paradigma Life Designing, enfoque social-comunitario y preventivo, centralidad del trabajo y trabajo decente) desde un diálogo pluridisciplinario con la psicología del trabajo, educacional, del desarrollo, comunitaria y la sociología del trabajo y de la educación. Las prácticas se desarrollan en convenio con la Dirección de Orientación al Estudiante de la UBA (DOE, Uriburu 950, Entrepiso, CABA), el Servicio de Orientación Vocacional y Ocupacional de la Facultad de Psicología y seis escuelas medias públicas del Partido de Avellaneda (EES N.º 2 y N.º 32 de Wilde, EES N.º 3 y N.º 11 de Sarandí, EES N.º 9 de Villa Domínico y EES N.º 18 de Avellaneda). Las actividades obligatorias comprenden Talleres de Orientación para la Inserción Laboral de Jóvenes (POCIL) y Talleres de reflexión e información sobre la transición a los estudios superiores y el trabajo, complementados con instancias optativas en la DOE y el Servicio de OVO (entrevista individual de historia vocacional, grupos de orientación vocacional y el proyecto de extensión UBANEX con jóvenes de orquestas infanto-juveniles). Tiene duración cuatrimestral (dictado en 1° y 2° cuatrimestre) con 6 horas semanales: 4 horas de Tutoría dedicadas al diseño, entrenamiento en roles de observador, moderador y coordinador y supervisión continua, y 2 horas de Articulación Teórico-Práctica (coordinadas por Gabriela Aisenson en el 1° cuatrimestre y Leandro Legaspi en el 2°). Incorpora el Aula Virtual para estudios de caso y simulaciones, y acompaña el desarrollo de insumos y tutorías para la Tesis de Licenciatura.',
        evaluacion: 'Evaluación procesual, continua e integral sobre una carga de 6 horas semanales (4 hs de Tutoría + 2 hs de Articulación Teórico-Práctica). Exige 75% de asistencia al espacio de Tutoría, 75% al espacio de Articulación Teórico-Práctica y 100% de asistencia a las actividades prácticas programadas por la DOE y el Servicio de Orientación Vocacional y Ocupacional (las inasistencias por fuerza mayor pueden recuperarse mediante los recursos y registros del Aula Virtual). Contempla dos instancias parciales y un coloquio final integrador: 1) Primer parcial: fundamentación y diseño (semana 6) + análisis (semana 8); 2) Segundo parcial: trabajo completo (semana 13); 3) Coloquio final integrador (semana 15). Requisitos de aprobación: cumplir los porcentajes de asistencia, presentar los informes en tiempo y forma y aprobar las instancias parciales y el coloquio final con calificación mínima de 7 (siete) puntos.',
        bibliografia: [
          // Eje 1: Introducción al campo de la Psicología de la Orientación y modelos teóricos
          { autor: 'Aisenson, D.', titulo: 'Enfoques, objetivos y prácticas de la Psicología de la Orientación: Las transiciones de los jóvenes desde la Psicología de la Orientación (en D. Aisenson, J. A. Castorina, N. Elichiry, A. Lenzi y S. Schlemenson, eds., Aprendizajes, sujetos y escenarios: Investigaciones y prácticas en Psicología Educacional, pp. 71–95)', editorial: 'UBA–Noveduc', año: '2007', tipo: 'Obligatoria', unidad: 'Eje 1 · Introducción al campo de la Psicología de la Orientación y modelos teóricos' },
          { autor: 'Guichard, J.', titulo: 'Problemáticas sociales, modelizaciones teóricas y finalidades de la orientación (en D. Aisenson y A. M. Rodríguez, comps., Creando proyectos en tiempos de incertidumbre: Desarrollos teóricos y técnicos en orientación vocacional y ocupacional, pp. 12–39)', editorial: 'Psicolibros–Waslala', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 1 · Introducción al campo de la Psicología de la Orientación y modelos teóricos' },
          { autor: 'Savickas, M. L., Nota, L., Rossier, J., Dauwalder, J. P., Duarte, M. E., Guichard, J., Soresi, S., Van Esbroeck, R. y Vianen, A.', titulo: 'Life designing: A paradigm for career construction in the 21st century (pp. 239–250)', editorial: 'Journal of Vocational Behavior, 75(3)', año: '2009', tipo: 'Obligatoria', unidad: 'Eje 1 · Introducción al campo de la Psicología de la Orientación y modelos teóricos' },

          // Eje 2: La orientación vocacional y ocupacional desde enfoques social-comunitarios y preventivos
          { autor: 'Guichard, J.', titulo: 'La escuela y las representaciones de futuro de los adolescentes (pp. 15–28)', editorial: 'Laertes Editores', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques social-comunitarios, educativos y preventivos' },
          { autor: 'Pelletier, D. y Dumora, B.', titulo: 'Fundamentos y postulados para una concepción educativa de la orientación (en D. Pelletier y C. Bujold, eds., Pour une approche éducative en orientation, pp. 27–37; trad. interna G. Aisenson)', editorial: 'Gaétan Morin', año: '1984', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques social-comunitarios, educativos y preventivos' },
          { autor: 'Valenzuela, V. y Aisenson, G.', titulo: 'Construcción de proyectos desde la Psicología de la Orientación: Una aproximación conceptual (pp. 97–108)', editorial: 'Anuario de Investigaciones · UBA, 28', año: '2022', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques social-comunitarios, educativos y preventivos' },

          // Eje 3: Intervenciones del psicólogo en la institución educativa y en la comunidad
          { autor: 'Aisenson, D.', titulo: 'Orientación vocacional y ocupacional en grupos de pares a través de programas comunitarios (en Career Guidance Services for the 90\'s: Actas de la Conferencia Internacional, pp. 105–113)', editorial: 'International Association for Educational and Vocational Guidance', año: '1991', tipo: 'Obligatoria', unidad: 'Eje 3 · Intervenciones en la institución educativa y programas comunitarios' },
          { autor: 'Aisenson, D.', titulo: 'Abordaje de la orientación vocacional desde la promoción de la salud (en D. Aisenson y Equipo de Investigación, Después de la escuela: Transición, construcción de proyectos, trayectorias e identidad de los jóvenes, pp. 19–23)', editorial: 'Eudeba', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 3 · Intervenciones en la institución educativa y programas comunitarios' },
          { autor: 'Aisenson, D., Virgili, N., Rivarola, R., Rivero, L., Polastri, G., Siniuk, D. y Scharwcz, J.', titulo: 'Seguimiento de los estudiantes que participaron en un programa de orientación vocacional en grupo (pp. 101–108)', editorial: 'Anuario de Investigaciones · UBA, 17', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 3 · Intervenciones en la institución educativa y programas comunitarios' },
          { autor: 'Bertolote, J.', titulo: 'Planificación y administración de acciones en salud mental en la comunidad (en Temas de salud mental en la comunidad, Serie Paltex N.º 19)', editorial: 'Organización Panamericana de la Salud', año: '1992', tipo: 'Obligatoria', unidad: 'Eje 3 · Intervenciones en la institución educativa y programas comunitarios' },
          { autor: 'Bronfenbrenner, U.', titulo: 'La ecología del desarrollo humano: Experimentos en entornos naturales y diseñados (Caps. 1–2)', editorial: 'Paidós', año: '1979', tipo: 'Obligatoria', unidad: 'Eje 3 · Intervenciones en la institución educativa y programas comunitarios' },

          // Eje 4: La inserción laboral de los jóvenes
          { autor: 'Claes, R.', titulo: 'La centralidad del trabajo en la vida de los jóvenes (en J. Salvador y J. Peiró, comps., Los jóvenes frente al primer empleo: El significado del trabajo y su medida, pp. 83–100)', editorial: 'Nau Llibres', año: '1993', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Jacinto, C.', titulo: 'Introducción: Elementos para un marco analítico de los dispositivos de inserción laboral de jóvenes y su incidencia en las trayectorias (en C. Jacinto, comp., La construcción social de las trayectorias laborales de jóvenes: Políticas, instituciones, dispositivos y subjetividades, pp. 15–49)', editorial: 'Teseo / IDES', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Jacinto, C.', titulo: 'Formación para el trabajo en escuela secundaria', editorial: 'PREJET · IDES–CIS–CONICET', año: '2019', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Legaspi, L. y Aisenson, D.', titulo: 'Juventud y pobreza: Las representaciones sociales sobre formación y trabajo (en L. Legaspi, comp., Psicología comunitaria: Reflexiones, implicaciones y nuevos rumbos, pp. 169–215)', editorial: 'Publicaciones Puertorriqueñas Editores', año: '2005', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Legaspi, L., Duro, L., Lavatelli, L., Moulia, L., De Marco, M., Schwartzer, L. y Aisenson, G.', titulo: 'Visiones y expectativas sobre el trabajo: Estudio de jóvenes de circuitos educativos diferenciados (pp. 181–190)', editorial: 'Anuario de Investigaciones · UBA, 17', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Peiró, J. M.', titulo: 'El significado del trabajo: Una revisión de la literatura (en A. Salvador y J. M. Peiró, comps., Los jóvenes ante el primer empleo: El significado del trabajo y su medida, pp. 21–39)', editorial: 'Nau Llibres', año: '1993', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Roberts, K.', titulo: 'El acceso de los jóvenes al mercado de trabajo y la orientación vocacional: Lo que está en juego', editorial: 'Perspectivas · UNESCO, 18(4)', año: '1988', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },
          { autor: 'Vargas Zúñiga, F.', titulo: '40 preguntas sobre competencia laboral (Sección A, pp. 9–34)', editorial: 'CINTERFOR · OIT', año: '2004', tipo: 'Obligatoria', unidad: 'Eje 4 · La inserción laboral de los jóvenes' },

          // Eje 5: La intervención psicológica en orientación vocacional y ocupacional. Aspectos técnicos y éticos
          { autor: 'Anzieu, D. y Martin, I.', titulo: 'La dinámica de los pequeños grupos (pp. 53–100)', editorial: 'Kapelusz', año: '1971', tipo: 'Obligatoria', unidad: 'Eje 5 · La intervención psicológica: aspectos técnicos y éticos' },
          { autor: 'Bion, W. R.', titulo: 'Experiencias en grupos', editorial: 'Paidós', año: '1980', tipo: 'Obligatoria', unidad: 'Eje 5 · La intervención psicológica: aspectos técnicos y éticos' },
          { autor: 'Bleger, J.', titulo: 'Temas de psicología: Entrevista y grupos', editorial: 'Nueva Visión', año: '1976', tipo: 'Obligatoria', unidad: 'Eje 5 · La intervención psicológica: aspectos técnicos y éticos' },
          { autor: 'AIOSP / IAEVG (adoptado por AOUNAR)', titulo: 'Código de Ética de la Asociación Internacional de Orientación Escolar y Profesional', editorial: 'AIOSP / AOUNAR', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 5 · La intervención psicológica: aspectos técnicos y éticos' },
          { autor: 'Hough, M.', titulo: 'Técnicas de orientación psicológica (pp. 13–37 y 157–180)', editorial: 'Narcea', año: '1999', tipo: 'Obligatoria', unidad: 'Eje 5 · La intervención psicológica: aspectos técnicos y éticos' },
          { autor: 'Pichon-Rivière, E.', titulo: 'Técnica de grupos operativos (en El proceso grupal: Del psicoanálisis a la psicología social, 2.ª ed., pp. 107–120)', editorial: 'Nueva Visión', año: '2007', tipo: 'Obligatoria', unidad: 'Eje 5 · La intervención psicológica: aspectos técnicos y éticos' },

          // Eje 6: Información y orientación
          { autor: 'Aisenson, G., Valenzuela, V., Celeiro, R., Bailac, K. y Legaspi, L.', titulo: 'El significado del estudio y la motivación escolar de jóvenes que asisten a circuitos educativos diferenciados socioeconómicamente (pp. 109–119)', editorial: 'Anuario de Investigaciones · UBA, 17', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 6 · Información y orientación' },
          { autor: 'Guichard, J.', titulo: 'El tema de la pertinencia cognoscitiva en la información de los adolescentes acerca de las profesiones (pp. 24–38)', editorial: 'Psicología Iberoamericana, 5(1)', año: '1997', tipo: 'Obligatoria', unidad: 'Eje 6 · Información y orientación' },
          { autor: 'Schlossberg, N. K.', titulo: 'A model for analyzing human adaptation to transition (pp. 2–18)', editorial: 'The Counseling Psychologist, 9(2)', año: '1981', tipo: 'Obligatoria', unidad: 'Eje 6 · Información y orientación' },

          // Eje 7: Las transiciones psicosociales desde la Psicología de la Orientación
          { autor: 'Aisenson, D., Monedero, F., Legaspi, L., Aisenson, G., Vidondo, M., Batlle, S., Sarmiento, G., Nicotra, D., Kaliman, F., Cataife, M. y Tofanin, L.', titulo: 'Trayectorias educacionales y laborales en jóvenes egresados de la escuela media (pp. 61–70)', editorial: 'Anuario de Investigaciones · UBA, 10', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 7 · Transiciones psicosociales y proyectos de vida' },
          { autor: 'Aisenson, G., Legaspi, L., Valenzuela, V., Bailac, K. S., Czerniuk, R., Vidondo, M., Virgili, N., Moulia, L., De Marco, M. y Gómez González, M. N.', titulo: 'Temporalidad y configuración subjetiva: Reflexiones acerca de los proyectos de vida de jóvenes en situaciones de alta vulnerabilidad social (pp. 83–92)', editorial: 'Anuario de Investigaciones · UBA, 22', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 7 · Transiciones psicosociales y proyectos de vida' }
        ]
      }
    ]
  },

  // 2. Proceso de Reinserción Laboral (Cód. 657)
  {
    id: 'proceso-reinsercion-laboral',
    nombre: 'Proceso de Reinserción Laboral',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Trabajo',
    cuatrimestre: 2,
    correlativas: ['Psicología del Trabajo'],
    descripcion: 'Práctica Profesional del Área Trabajo orientada al abordaje psicológico del desempleo y al acompañamiento de personas desocupadas en su reconversión y reinserción en el mercado laboral contemporáneo. Capacita a los estudiantes en el diseño, difusión, admisión y coordinación supervisada de talleres comunitarios de reinserción laboral desde un enfoque sistémico.',
    objetivos: [
      'Comprender el mercado laboral actual, los procesos de empleabilidad en el entorno 3.0 y el funcionamiento del ámbito comunitario al que acuden personas con dificultades para reinsertarse laboralmente.',
      'Desarrollar competencias para la programación, coordinación y realización de talleres de reinserción laboral desde una mirada creativa, autónoma y flexible.',
      'Reconocer los marcos conceptuales de la psicología del trabajo y reflexionar sobre el rol del psicólogo laboral en dispositivos de outplacement, evaluación y reinserción.',
      'Integrar los niveles conceptual, procedimental y actitudinal para elaborar instrumentos, técnicas y estrategias de abordaje acordes a cada escenario y demanda.',
      'Ejercitar los conocimientos adquiridos en asignaturas previas y reflexionar críticamente sobre la propia trayectoria académica y profesional.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 657)',
        titular: 'Arnaldo Martín Sandoval',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=657&anio=2026&cuatrimestre=2',
        enfoque: 'Surgió en el contexto posterior a la crisis de 2001 para dar respuesta desde la Psicología del Trabajo a la problemática del desempleo, adoptando el enfoque sistémico para intervenir sobre las pautas de interacción presentes (aquí y ahora) entre el sujeto, el mercado laboral flexible (entorno 3.0) y su red social. Articula conocimientos de Psicología del Trabajo, Psicología Social y Técnicas de Exploración y Diagnóstico Psicológico (Módulo II) en cuatro ejes simultáneos: rol profesional (outplacement, selección y evaluación psicolaboral), programación de talleres (difusión, admisión, grupos de autoayuda y gamificación), autoconocimiento y desarrollo personal (zona de confort, propósito, objetivos SMART y FODA) y estrategias de búsqueda laboral (CV, LinkedIn, marca empleadora, entrevistas, psicotécnico y microemprendimiento). Tanto los espacios teóricos como los prácticos se desarrollan en las aulas de la Comunidad Parroquia Nuestra Señora de las Victorias (Paraguay 1204, CABA). Se dicta en 1° y 2° cuatrimestre con una carga de 6 horas semanales distribuidas en 2 horas prácticas de taller, 2 horas de trabajo con el tutor (supervisión, reflexión y elaboración de hipótesis) y 2 horas de articulación teórico-práctica. Los estudiantes llevan adelante el dispositivo completo: campaña de difusión comunitaria, entrevistas de admisión supervisadas, coordinación rotativa (coordinador, co-coordinador y observadores participantes) de ocho talleres progresivos con los participantes, devolución personalizada, evaluación 360° y un ateneo/coloquio final en formato de panel.',
        evaluacion: 'Implementa una evaluación integral, formativa y permanente con calificación numérica de 1 a 10 en todas sus instancias, exigiendo 75% de asistencia a las clases teóricas y prácticas y la realización en tiempo y forma de todas las tareas propuestas. Contempla cuatro instancias obligatorias: 1) Primer examen parcial domiciliario individual (semanas 6 a 8, entrega en semana 9): informe teórico-práctico sobre la coordinación del Grupo de Reinserción Laboral (con instancia de recuperación); 2) Segundo examen parcial domiciliario individual (semanas 11 a 13, entrega en semana 13): informe teórico-práctico con elaboración de caso de un participante del taller (con instancia de recuperación); 3) Nota de desempeño que engloba los espacios teóricos, prácticos y de coordinación de taller; 4) Coloquio final oral y grupal en formato de panel (semana 15) donde se integran los casos elegidos. Régimen de promoción y acreditación: para aprobar la materia es requisito alcanzar 7 (siete) o más puntos en cada una de las evaluaciones y en el coloquio final obligatorio.',
        bibliografia: [
          // Bibliografía obligatoria (Ejes 1 a 4 simultáneos)
          { autor: 'Filippi, G.', titulo: 'El nuevo sujeto laboral (pp. 16–19)', editorial: 'Decisiones en RRHH, (1)', año: '2000', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'González Lebrero, A.', titulo: 'Coordinación de Talleres de Reinserción Laboral', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', año: '2003', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Huertas Muñoz, L. V. M.', titulo: 'Gamificación: ¿Nueva tendencia en los procesos de gestión de Recursos Humanos? (pp. 19–24)', editorial: 'InnovaG, 7', año: '2021', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Martínez Lalis, N.', titulo: 'LinkedIn como herramienta de búsqueda laboral', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Martínez Lalis, N., Rico, M., Echezarreta, M. F., Urdiros, M., Puleio, J., Álvarez Insúa, B. y Pérez Marexiano, A.', titulo: 'Guía de Espacio Práctico', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Richino, S.', titulo: 'El rol del psicólogo en el proceso de selección. Desarrollo del rol profesional (en Selección del personal, pp. 30–45)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Sandoval, M.', titulo: '¿Busca Trabajo? Venda sus Servicios', editorial: 'Lugar Editorial', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Sandoval, M.', titulo: 'Cómo buscar trabajo en el Siglo 21', editorial: 'Lugar Editorial', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },
          { autor: 'Urdiros, M.', titulo: 'Video Currículum y las nuevas tendencias en el proceso de reclutamiento', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria · Rol profesional, Talleres, Autoconocimiento y Búsqueda laboral' },

          // Complementaria destacada (de la Bibliografía ampliatoria)
          { autor: 'Alles, M.', titulo: 'Diccionario de competencias (pp. 197–267)', editorial: 'Granica', año: '2017', tipo: 'Complementaria' },
          { autor: 'Alonzo, C.', titulo: 'Roles, prácticas e intervenciones profesionales del Psicólogo del Trabajo (en Cuadernos de Psicología del Trabajo, Cátedra II)', editorial: 'JCE Ediciones', año: '2006', tipo: 'Complementaria' },
          { autor: 'Alonzo, C.', titulo: 'La práctica del coaching y el rol del Psicólogo laboral (en Cuadernos de Psicología del Trabajo, Cátedra II)', editorial: 'JCE Ediciones', año: '2011', tipo: 'Complementaria' },
          { autor: 'Asam, S.', titulo: 'El proceso de entrevista en reinserción laboral', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', tipo: 'Complementaria' },
          { autor: 'Blank, S. y Dorf, B.', titulo: 'Manual del emprendedor', editorial: 'Centro Libros PAPF', año: '2013', tipo: 'Complementaria' },
          { autor: 'Candelo, C.', titulo: 'Hacer talleres. Una guía práctica para capacitadores', editorial: 'WWF', año: '2003', tipo: 'Complementaria' },
          { autor: 'Filippi, G.', titulo: 'El aporte de la Psicología del Trabajo a los procesos de Mejora Organizacional (pp. 19–44 y 67–92)', editorial: 'Eudeba', año: '1998', tipo: 'Complementaria' },
          { autor: 'Freytes, A.', titulo: 'Contexto hiperdinámico actual (en C. Weigle, B. Benditto, N. González y G. Vera, Psicología laboral. Explorando prácticas actuales, pp. 364–372)', editorial: 'Lugar Editorial', año: '2017', tipo: 'Complementaria' },
          { autor: 'Martínez Lalis, N.', titulo: 'Empleabilidad en la era 3.0', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', año: '2018', tipo: 'Complementaria' },
          { autor: 'Urdiros, M. y Martínez Lalis, N.', titulo: 'Brand Story, la nueva estrategia para buscar trabajo', editorial: 'Ficha de Cátedra · Facultad de Psicología UBA', año: '2020', tipo: 'Complementaria' }
        ]
      }
    ]
  }
];
