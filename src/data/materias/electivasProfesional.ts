import type { Materia } from './types';

export const ELECTIVAS_PROFESIONAL_MATERIAS: Materia[] = [
  // ELECTIVAS FORMACIÓN PROFESIONAL
  // Área Educacional
  // 1. Psicopedagogía Clínica (Cód. 085)
  {
    id: 'psicopedagogia-clinica',
    nombre: 'Psicopedagogía Clínica',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 1,
    correlativas: ['Psicología del Desarrollo: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos'],
    descripcion: 'Materia electiva del Ciclo de Formación Profesional que aborda la constitución psíquica, la organización de la actividad representativa y los procesos de simbolización en niños y adolescentes con restricciones en el aprendizaje, capacitando en el diagnóstico y tratamiento psicopedagógico clínico.',
    objetivos: [
      'Profundizar en las problemáticas de simbolización actuales relacionadas con las dificultades de aprendizaje de niños y adolescentes y caracterizar las modalidades singulares que cada sujeto elabora.',
      'Conocer y aplicar un modelo de intervención clínica específico para el diagnóstico y tratamiento psicopedagógico de niños y adolescentes con dificultades escolares.',
      'Analizar las formas de actividad representativa y de tramitación pulsional en las producciones gráficas, discursivas, cognitivas (WISC-IV), leídas y escritas.',
      'Apropiarse de los aportes del psicoanálisis contemporáneo y de las líneas de investigación de la cátedra para la transferencia e innovación institucional y comunitaria.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 085)',
        titular: 'Patricia Álvarez',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=85&anio=2026&cuatrimestre=2',
        enfoque: 'Articula de manera interdependiente Docencia, Investigación (proyectos UBACyT desde 1988, ANPCyT y cooperación internacional) y Extensión (Servicio de Asistencia Psicopedagógica con derivaciones de Equipos de Orientación Escolar de CABA y talleres de simbolización con TIC en escuelas en situación de vulnerabilidad). Se inscribe en el psicoanálisis contemporáneo (André Green, Piera Aulagnier, Cornelius Castoriadis, Donald Winnicott, Julia Kristeva y la escuela clínico-investigativa fundada por Silvia Schlemenson junto a Patricia Álvarez, Gustavo Cantú, José Grunin y María Victoria Rego), pensando las dificultades de aprendizaje como restricciones heterogéneas en la producción simbólica. Recorre cuatro ejes: los fundamentos metapsicológicos de la simbolización, el proceso diagnóstico (transmisiones parentales, gráfica, discursiva/CAT-A, lectura/escritura y modalidad cognitiva en WISC-IV), el tratamiento psicopedagógico grupal y la investigación clínica. Se dicta en 1° y 2° cuatrimestre con 4 horas cátedra teórico-prácticas obligatorias semanales y tiene como eje distintivo la observación en Cámara Gesell (Sede Independencia) o videograbada de un proceso diagnóstico real sobre el que se supervisan y construyen hipótesis clínicas.',
        evaluacion: 'Asignatura de Promoción Directa (sin examen final) con 4 horas cátedra semanales teórico-prácticas obligatorias. Consta de 2 evaluaciones parciales: 1) Un examen parcial escrito individual de elaboración teórica al finalizar el módulo conceptual (Clase 6); 2) Un trabajo escrito grupal y defensa oral (coloquio en Clase 15) sobre la interpretación clínica del proceso diagnóstico de un niño con problemas de aprendizaje a partir de material provisto por la cátedra. Promoción Directa: 75% de asistencia a clases teórico-prácticas + mínimo 7 puntos en cada una de las dos evaluaciones. Promoción con examen final: quienes no alcancen la promoción directa pero aprueben las instancias con 4 o más (recuperatorio habilitado por aplazo inferior a 4 o ausencia debidamente justificada) acceden al examen final.',
        bibliografia: [
          // Eje 1 (Clases 1 a 5): Fundamentos conceptuales, constitución psíquica y simbolización
          { autor: 'Álvarez, P. y Cantú, G.', titulo: '¿Por qué aprendemos? Psicoanálisis contemporáneo y problemáticas clínicas actuales (en A. Taborda, comp., Complejidades subjetivas del aprender, pp. 61–120)', editorial: 'NEU · UNSL', año: '2024', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Álvarez, P. y Grunin, J.', titulo: 'Función encuadrante y problemáticas actuales de simbolización (pp. 15–34)', editorial: 'Revista Universitaria de Psicoanálisis, 10', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Green, A.', titulo: 'Introducción al pensamiento clínico (en El pensamiento clínico, pp. 11–33)', editorial: 'Amorrortu', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Urribarri, F. y Green, A.', titulo: 'El pensamiento clínico (en Del pensamiento clínico al paradigma contemporáneo, pp. 13–19)', editorial: 'Amorrortu', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Winnicott, D.', titulo: 'Objetos transicionales y fenómenos transicionales (en Realidad y juego, pp. 17–45)', editorial: 'Gedisa', año: '1986', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Álvarez, P.', titulo: 'Definiciones teóricas de las dimensiones psíquicas (en Los trabajos psíquicos del discurso, pp. 49–70)', editorial: 'Teseo', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Castoriadis, C.', titulo: 'Lógica, imaginación y reflexión (en R. Dorey, ed., El inconsciente y la ciencia, pp. 21–50)', editorial: 'Amorrortu', año: '1994', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Green, A.', titulo: 'La pulsión y el objeto (pp. 21–44), La representación de cosa (pp. 135–153) y Notas sobre los procesos terciarios (pp. 185–189) (en La metapsicología revisitada)', editorial: 'Eudeba', año: '1996', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Green, A.', titulo: 'Una teoría general de la representación (en A. Fine et al., Interrogaciones psicosomáticas, pp. 48–63)', editorial: 'Amorrortu', año: '2000', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Álvarez, P. y Cantú, G.', titulo: 'Nuevas tecnologías: compromiso psíquico y producción simbólica (pp. 153–160)', editorial: 'Anuario de Investigaciones · UBA, 18', año: '2011', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Aulagnier, P.', titulo: 'El espacio al que el Yo puede advenir (en La violencia de la interpretación, pp. 158–176)', editorial: 'Amorrortu', año: '1989', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Castoriadis, C.', titulo: 'Psicoanálisis y política (en El mundo fragmentado, pp. 91–102)', editorial: 'Altamira', año: '1993', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Álvarez, P. y Sverdlik, M.', titulo: 'El pensamiento clínico en la investigación psicoanalítica (pp. 995–1009)', editorial: 'Revista Psicoanálisis Latinoamericano Contemporáneo, 1', año: '2018', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Cantú, G. y Diéguez, A.', titulo: 'Acerca de la investigación en psicopedagogía clínica: algunos supuestos filosóficos (pp. 9–15)', editorial: 'Perspectivas en Psicología, 5(1)', año: '2008', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Morin, E.', titulo: 'El paradigma de la complejidad (en Introducción al pensamiento complejo)', editorial: 'Gedisa', año: '2000', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },
          { autor: 'Patiño, Y. et al.', titulo: 'Ejes de análisis en el diagnóstico clínico psicopedagógico', editorial: 'Actas II Congreso de Investigación · UBA', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 1 (Clases 1–5) · Fundamentos conceptuales, psiquismo y simbolización' },

          // Eje 2 (Clases 7 a 10): Proceso diagnóstico — Transmisiones parentales, gráfica, discursiva y lectoescritura
          { autor: 'Green, A.', titulo: 'La verdad histórica (en El tiempo fragmentado, pp. 45–50)', editorial: 'Amorrortu', año: '2001', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Iribarren, M. L.', titulo: 'Transmisiones parentales', editorial: 'Ficha interna de Cátedra · UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Rego, M. V.', titulo: 'Aprendizaje y subjetividad (en Transformaciones en niños con problemas de aprendizaje, pp. 21–29)', editorial: 'Entreideas', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Ali, S.', titulo: 'Teoría. Metapsicología de la proyección (pp. 181–204) y Apéndice 2: El concepto de la proyección y la teoría de la distorsión aperceptiva de Bellak (pp. 219–229) (en De la proyección)', editorial: 'Petrel / Paidós', año: '1982', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Green, A.', titulo: 'Proyección (en De locuras privadas, pp. 120–126)', editorial: 'Amorrortu', año: '1994', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Wald, A.', titulo: 'Nuevas dimensiones de los procesos de simbolización en niños', editorial: 'Acta Psiquiátrica y Psicológica de América Latina, 56(1)', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Wald, A.', titulo: 'La proyección en la teoría y en la clínica', editorial: 'Depto. de Publicaciones · UBA', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Álvarez, P.', titulo: 'Acerca de la producción discursiva (en S. Schlemenson, comp., Niños que no aprenden, pp. 63–74)', editorial: 'Paidós', año: '2001', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Álvarez, P.', titulo: 'Análisis de las dimensiones discursivas (pp. 100–125) y Análisis del material (pp. 155–274) (en Los trabajos psíquicos del discurso)', editorial: 'Teseo', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Cantú, G.', titulo: 'Notas para una metapsicología de la lectura (pp. 31–62), La lectura en el encuadre clínico (pp. 63–78) y Análisis e interpretación de las producciones del niño (pp. 79–98) (en Lectura y subjetividad en la clínica psicopedagógica)', editorial: 'Noveduc', año: '2011', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Di Scala, M. y Cantú, G.', titulo: 'Diagnóstico psicopedagógico en lectura y escritura', editorial: 'Noveduc', año: '2003', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },
          { autor: 'Schlemenson, S. y Grunin, J.', titulo: 'Adolescencia, escritura y procesos de construcción identitaria (en Adolescentes y problemas de aprendizaje, pp. 69–81)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Eje 2 (Clases 7–10) · Proceso diagnóstico: transmisiones parentales, gráfica, discurso y lectoescritura' },

          // Eje 3 (Clases 11 a 13): Síntesis diagnóstica y producción cognitiva (WISC-IV)
          { autor: 'Schlemenson, S.', titulo: 'La clínica en el tratamiento psicopedagógico', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Eje 3 (Clases 11–13) · Síntesis diagnóstica y producción cognitiva (WISC-IV)' },
          { autor: 'Schlemenson, S.', titulo: 'Procesos de simbolización y transformaciones psíquicas durante el tratamiento psicopedagógico: Presentación de un modelo de análisis teórico-clínico (pp. 191–198)', editorial: 'Anuario de Investigaciones · UBA, XVII', año: '2011', tipo: 'Obligatoria', unidad: 'Eje 3 (Clases 11–13) · Síntesis diagnóstica y producción cognitiva (WISC-IV)' },
          { autor: 'Cantú, G.', titulo: 'La producción cognitiva en el diagnóstico psicopedagógico: análisis clínico del WISC-IV (pp. 43–52)', editorial: 'Perspectivas en Psicología, 11(2)', año: '2013', tipo: 'Obligatoria', unidad: 'Eje 3 (Clases 11–13) · Síntesis diagnóstica y producción cognitiva (WISC-IV)' },
          { autor: 'Cantú, G.', titulo: 'El trabajo psíquico en la producción de conocimientos: aproximaciones para una metapsicología de la "inteligencia" (pp. 52–77)', editorial: 'Querencia. Revista de Psicoanálisis, 15', año: '2013', tipo: 'Obligatoria', unidad: 'Eje 3 (Clases 11–13) · Síntesis diagnóstica y producción cognitiva (WISC-IV)' },
          { autor: 'Cantú, G.', titulo: 'Interpretación clínica de los subtests de Comprensión Verbal en el WISC-IV. Algunas hipótesis metapsicológicas preliminares (pp. 78–98)', editorial: 'Psicologia em Revista, 25(1)', año: '2019', tipo: 'Obligatoria', unidad: 'Eje 3 (Clases 11–13) · Síntesis diagnóstica y producción cognitiva (WISC-IV)' },

          // Eje 4 (Clase 14): Tratamiento grupal, intervenciones institucionales e investigación
          { autor: 'Adinolfi Greco, S. e Iglesias, A.', titulo: 'Modalidad de trabajo e intervenciones clínicas en el primer grupo de tratamiento del Servicio de Psicopedagogía Clínica del Hospital de Clínicas (pp. 10–13)', editorial: 'Memorias VIII Congreso · UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Adinolfi Greco, S., Iglesias, A., Maneffa, M., Stigliano, D. y Álvarez, P.', titulo: 'Sobre la importancia de la noción de encuadre, estructura y función encuadrante en el trabajo psicopedagógico con un adolescente en contexto de pandemia (pp. 11–16)', editorial: 'Memorias XIII Congreso · UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Grunin, J.', titulo: 'Escribir en la adolescencia (pp. 114–128)', editorial: 'Traslaciones · UNCuyo, 8(16)', año: '2022', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Hamuy, E. y Milano, M.', titulo: 'Intervenciones en la clínica de niños con problemas de aprendizaje (pp. 53–61)', editorial: 'Revista Chilena de Psicoanálisis, 32(1)', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Milano, M.', titulo: 'La invitación a escribir en el ámbito clínico (pp. 98–113)', editorial: 'Traslaciones · UNCuyo, 8(16)', año: '2022', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Rego, M. V.', titulo: 'Transformaciones en niños con problemas de aprendizaje', editorial: 'Entreideas', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Álvarez, P. et al.', titulo: 'Imaginando (en) la escuela. Experiencias de producción simbólica con niños y adolescentes', editorial: 'Entreideas', año: '2017', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Diéguez, A. y Durán, A.', titulo: 'Diálogos entre salud y educación en un taller de cine para pensar las conflictivas adolescentes en el ámbito escolar', editorial: 'Premio Facultad de Psicología · UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Franco, P. y Álvarez, P.', titulo: 'Intervenciones subjetivantes y transformaciones simbólicas en un taller de aprendizaje en el ámbito comunitario (pp. 107–112)', editorial: 'Anuario de Investigaciones · UBA, XXIX', año: '2023', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },
          { autor: 'Franco, P., López, C., Barrio, M. y Cantú, G.', titulo: 'Entre lo intrapsíquico, lo intersubjetivo y lo institucional: análisis de las transicionalidades en un Taller de Aprendizaje (pp. 67–75)', editorial: 'Anuario de Investigaciones · UBA, XXX(2)', año: '2024', tipo: 'Obligatoria', unidad: 'Eje 4 (Clase 14) · Tratamiento grupal, intervenciones institucionales e investigación' },

          // Complementaria destacada (de la bibliografía general de fundamentación)
          { autor: 'Freud, S.', titulo: 'Trabajos sobre metapsicología (Obras Completas, Vol. XIV)', editorial: 'Amorrortu', año: '1915', tipo: 'Complementaria' },
          { autor: 'Laplanche, J.', titulo: 'Nuevos fundamentos para el psicoanálisis', editorial: 'Amorrortu', año: '1989', tipo: 'Complementaria' },
          { autor: 'Green, A.', titulo: 'Ideas directrices para un psicoanálisis contemporáneo. Desconocimiento y reconocimiento del inconsciente', editorial: 'Amorrortu', año: '2005', tipo: 'Complementaria' },
          { autor: 'Aulagnier, P.', titulo: 'Los destinos del placer. Alienación–Amor–Pasión', editorial: 'Paidós', año: '1994', tipo: 'Complementaria' },
          { autor: 'Kristeva, J.', titulo: 'Sentido y sinsentido de la revuelta', editorial: 'Eudeba', año: '1998', tipo: 'Complementaria' },
          { autor: 'Kaës, R.', titulo: 'Las teorías psicoanalíticas del grupo', editorial: 'Amorrortu', año: '2000', tipo: 'Complementaria' },
          { autor: 'Schlemenson, S. y Grunin, J.', titulo: 'Psicopedagogía Clínica. Propuestas para un modelo teórico e investigativo', editorial: 'Eudeba', año: '2013', tipo: 'Complementaria' },
          { autor: 'Bellak, L.', titulo: 'Manual del test de apercepción infantil con figuras animales (CAT-A)', editorial: 'Paidós', año: '1975', tipo: 'Complementaria' },
          { autor: 'Barthes, R.', titulo: 'Variaciones sobre la escritura', editorial: 'Paidós', año: '2003', tipo: 'Complementaria' },
          { autor: 'Derrida, J.', titulo: 'La escritura y la diferencia', editorial: 'Anthropos', año: '1989', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Orientación Vocacional y Ocupacional (Cód. 086)
  {
    id: 'orientacion-vocacional',
    nombre: 'Orientación Vocacional y Ocupacional',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 2,
    correlativas: ['Psicología del Desarrollo: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos'],
    descripcion: 'Materia electiva del Ciclo de Formación Profesional (incluida en las áreas Educacional y Trabajo) dedicada a los modelos teóricos clásicos y contemporáneos de la Psicología de la Orientación, las transiciones educación-trabajo, la construcción de proyectos de vida y el entrenamiento supervisado en escuelas medias.',
    objetivos: [
      'Identificar y explicar los modelos teóricos y de intervención clásicos y actuales de la Orientación Vocacional y Ocupacional (rasgos y factores, desarrollo de carrera, Life Designing y enfoque emancipatorio-comunitario).',
      'Analizar las dimensiones psicosociales, educativas y laborales de las problemáticas vocacionales y ocupacionales, atendiendo a la desigualdad social, las transiciones y el acceso a trabajos decentes.',
      'Aprender a utilizar herramientas metodológicas e intervenciones —entrevista individual, talleres grupales, dispositivos de información y registros— en contextos educativos, laborales y comunitarios.',
      'Integrar teoría y práctica mediante un trabajo de campo supervisado y producir insumos académicos transferibles a la elaboración de la tesis de licenciatura.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 086)',
        titular: 'Gabriela Aisenson',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=86&anio=2026&cuatrimestre=2',
        enfoque: 'Se fundamenta en el paradigma de la prevención de la salud con un enfoque psicoeducativo y socio-comunitario, integrando el construccionismo social, las teorías narrativas (paradigma Life Designing de Savickas, Guichard, Duarte), el enfoque emancipatorio-comunitario y del trabajo decente (Blustein) y aportes sociológicos (Bourdieu, Dubet, Bauman, Jacinto) junto a la larga trayectoria de investigación UBA de Diana y Gabriela Aisenson. En el Plan de Estudios pertenece tanto al Área Educacional como al Área Trabajo, y articula tres instancias: clases teóricas, comisiones de trabajos prácticos y un Trabajo de Campo supervisado obligatorio con tres salidas a escuelas medias de CABA y Conurbano (Servicio de Orientación Vocacional y Ocupacional), complementado por el Aula Virtual y la participación en el proyecto UBANEX con jóvenes de orquestas infanto-juveniles. Además prepara explícitamente para la Tesis de Licenciatura ofreciendo seguimiento de registros, informes y tutores de tesis. Se dicta en 1° y 2° cuatrimestre.',
        evaluacion: 'Exige la entrega en fecha de registros de campo y la aprobación de 2 informes escritos (1° informe dividido en una pregunta teórica individual previa al campo + análisis grupal e hipótesis de la 1ª entrevista; 2° informe individual integrador sobre todo el proceso de trabajo de campo con articulación bibliográfica), más un coloquio individual metacognitivo al finalizar la cursada. Promoción Sin Examen Final: 75% de asistencia a teóricos y prácticos + 100% de asistencia al Trabajo de Campo (3 entrevistas) + mínimo 7 puntos en cada uno de los dos informes. Promoción Con Examen Final: mismos requisitos de asistencia (75% teóricos/prácticos y 100% Trabajo de Campo) + mínimo 4 puntos en cada informe + examen final.',
        bibliografia: [
          // Eje Temático 1: Enfoques teóricos y prácticas a lo largo del siglo XX
          { autor: 'Chaves, M.', titulo: 'Juventud negada y negativizada: Representaciones y formaciones discursivas vigentes en la Argentina contemporánea (pp. 9–32)', editorial: 'Última Década, 13(23)', año: '2005', tipo: 'Obligatoria', unidad: 'Eje 1 · Enfoques teóricos y prácticas en Orientación durante el siglo XX' },
          { autor: 'Aisenson, D.', titulo: 'Enfoques, objetivos y prácticas de la Psicología de la Orientación. Las transiciones de los jóvenes (en Aprendizajes, sujetos y escenarios, pp. 71–95)', editorial: 'UBA–Noveduc', año: '2007', tipo: 'Obligatoria', unidad: 'Eje 1 · Enfoques teóricos y prácticas en Orientación durante el siglo XX' },
          { autor: 'Guichard, J.', titulo: 'Los dos pilares de las prácticas en orientación: fundamentos conceptuales y finalidades sociales (en D. Aisenson, Después de la escuela, pp. 37–63)', editorial: 'Eudeba', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 1 · Enfoques teóricos y prácticas en Orientación durante el siglo XX' },
          { autor: 'Holland, J.', titulo: 'La elección vocacional: Teoría de las carreras (Caps. I–II, pp. 11–40)', editorial: 'Trillas', año: '1975', tipo: 'Obligatoria', unidad: 'Eje 1 · Enfoques teóricos y prácticas en Orientación durante el siglo XX' },
          { autor: 'Salvador, A. y Peiró, J.', titulo: 'La madurez vocacional', editorial: 'Alhambra Universidad', año: '1986', tipo: 'Obligatoria', unidad: 'Eje 1 · Enfoques teóricos y prácticas en Orientación durante el siglo XX' },
          { autor: 'Super, D. y Bohn, M.', titulo: 'Psicología ocupacional', editorial: 'CECSA', año: '1973', tipo: 'Obligatoria', unidad: 'Eje 1 · Enfoques teóricos y prácticas en Orientación durante el siglo XX' },

          // Eje Temático 2: Enfoques actuales en Orientación Vocacional y Ocupacional
          { autor: 'Aisenson, D. y Equipo', titulo: 'Representaciones sociales de los jóvenes sobre estudio y trabajo (en Después de la escuela, pp. 133–141)', editorial: 'Eudeba', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Aisenson, D., Aisenson, G., Legaspi, L., Batlle, S., Valenzuela, V. y Polastri, G.', titulo: 'Concepciones sobre el estudio y el trabajo, apoyo social percibido y actividades de tiempo libre en jóvenes que finalizan la escuela media (pp. 71–82)', editorial: 'Anuario de Investigaciones · UBA, 14', año: '2007', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Blustein, D. L., McWhirter, E. H. y Perry, J. C.', titulo: 'An emancipatory communitarian approach to vocational development: Theory, research, and practice (pp. 141–179 · Trad. L. Legaspi)', editorial: 'The Counseling Psychologist, 33(2)', año: '2005', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Campbell, C. y Ungar, M.', titulo: 'Constructing a life that works: Part 1 – Blending postmodern family therapy and career counseling (pp. 16–27 · Trad. G. Aisenson)', editorial: 'The Career Development Quarterly, 53(1)', año: '2004', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Guichard, J.', titulo: 'La escuela y las representaciones de futuro de los adolescentes (Cap. 3, 2ª parte, pp. 15–28)', editorial: 'Laertes', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Guichard, J.', titulo: 'Life- and working-design interventions for constructing a sustainable human(e) world (pp. 179–190 · Trad. cátedra)', editorial: 'Journal of Counsellogy, 5', año: '2016', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Kann, U.', titulo: 'La orientación vocacional y el mercado del trabajo: ¿Orientar para transformar o para domesticar? (pp. 509–519)', editorial: 'Perspectivas · UNESCO, 18(4)', año: '1988', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Krumboltz, J. D.', titulo: 'A learning theory of career counseling (en Savickas y Walsh, eds., Handbook of career counseling theory and practice, pp. 55–80 · Trad. cátedra)', editorial: 'Davies-Black', año: '1996', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Savickas, M. L., Nota, L., Rossier, J., Guichard, J. et al.', titulo: 'Life designing: A paradigm for career construction in the 21st century (pp. 239–250 · Trad. D. y G. Aisenson)', editorial: 'Journal of Vocational Behavior, 75(3)', año: '2009', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },
          { autor: 'Valenzuela, V. y Aisenson, G.', titulo: 'Construcción de proyectos desde la Psicología de la Orientación: Una aproximación conceptual (pp. 97–108)', editorial: 'Anuario de Investigaciones · UBA, 28', año: '2022', tipo: 'Obligatoria', unidad: 'Eje 2 · Enfoques actuales: Life Designing, narrativas y enfoque emancipatorio' },

          // Eje Temático 3: Dimensiones sociales y contextuales
          { autor: 'Aisenson, G., Legaspi, L., Valenzuela, V. et al.', titulo: 'Temporalidad y configuración subjetiva: Reflexiones acerca de los proyectos de vida de jóvenes en situaciones de alta vulnerabilidad social (pp. 83–92)', editorial: 'Anuario de Investigaciones · UBA, 22', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 3 · Dimensiones sociales y contextuales de la orientación' },
          { autor: 'Aisenson, G., Legaspi, L., Valenzuela, V. et al.', titulo: 'Jóvenes en la calle: Temporalidad y anticipaciones de futuro', editorial: 'IV Reunión Investigadores en Juventudes', año: '2014', tipo: 'Obligatoria', unidad: 'Eje 3 · Dimensiones sociales y contextuales de la orientación' },
          { autor: 'Bauman, Z.', titulo: 'La sociedad individualizada (pp. 11–24)', editorial: 'Cátedra', año: '2001', tipo: 'Obligatoria', unidad: 'Eje 3 · Dimensiones sociales y contextuales de la orientación' },
          { autor: 'Bourdieu, P.', titulo: 'Capital cultural, escuela y espacio social (Caps. 2 y 7, pp. 23–40 y 108–124)', editorial: 'Siglo XXI', año: '1998', tipo: 'Obligatoria', unidad: 'Eje 3 · Dimensiones sociales y contextuales de la orientación' },
          { autor: 'Bronfenbrenner, U.', titulo: 'La ecología del desarrollo humano (Caps. 1–2, pp. 23–61)', editorial: 'Paidós', año: '1979', tipo: 'Obligatoria', unidad: 'Eje 3 · Dimensiones sociales y contextuales de la orientación' },

          // Eje Temático 4: Orientación vocacional en contextos educativos
          { autor: 'Aisenson, D. y Equipo', titulo: 'Trayectorias educativas y laborales de jóvenes en transición de la escuela al estudio y/o el trabajo (en Después de la escuela, pp. 175–188)', editorial: 'Eudeba', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 4 · La orientación vocacional en contextos educativos' },
          { autor: 'Aisenson, G., Legaspi, L., Valenzuela, V. et al.', titulo: 'Construcción de trayectorias educativas y anticipaciones de futuro en jóvenes vulnerables', editorial: 'III Reunión Investigadores en Juventudes', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 4 · La orientación vocacional en contextos educativos' },
          { autor: 'Aisenson, G., Valenzuela, V., Celeiro, R., Bailac, K. y Legaspi, L.', titulo: 'El significado del estudio y la motivación escolar de jóvenes que asisten a circuitos educativos diferenciados socioeconómicamente (pp. 109–119)', editorial: 'Anuario de Investigaciones · UBA, 17', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 4 · La orientación vocacional en contextos educativos' },
          { autor: 'Dubet, F. y Martuccelli, D.', titulo: 'En la escuela: Sociología de la experiencia escolar (pp. 11–22 y 447–460)', editorial: 'Losada', año: '1998', tipo: 'Obligatoria', unidad: 'Eje 4 · La orientación vocacional en contextos educativos' },
          { autor: 'Migliavacca, A., Saguier, M. y Medela, P.', titulo: 'Escuela de reingreso: Miradas de docentes, directivos y alumnos (Informe final)', editorial: 'GCBA', año: '2007', tipo: 'Obligatoria', unidad: 'Eje 4 · La orientación vocacional en contextos educativos' },
          { autor: 'Pelletier, D. y Dumora, B.', titulo: 'Fundamentos y postulados para una concepción educativa de la orientación (en Pour une approche éducative en orientation, pp. 27–37 · Trad. G. Aisenson)', editorial: 'Gaétan Morin', año: '1984', tipo: 'Obligatoria', unidad: 'Eje 4 · La orientación vocacional en contextos educativos' },

          // Eje Temático 5: Orientación vocacional en contextos laborales
          { autor: 'Aisenson, G., Legaspi, L., Czerniuk, R., Valenzuela, V. et al.', titulo: 'Trabajo decente, representaciones de trabajo y anticipaciones de futuro en jóvenes en situación de vulnerabilidad social (pp. 73–80)', editorial: 'Anuario de Investigaciones · UBA, 26', año: '2019', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Batlle, S. y Aisenson, D.', titulo: 'Jóvenes: El significado del trabajo frente a situaciones de cambio (pp. 57–63)', editorial: 'Acta Psiquiátrica y Psicológica de América Latina, 44(2)', año: '1998', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Blustein, D. L., Olle, C., Connors-Kellgren, A. y Diamonti, A.', titulo: 'Decent work: A psychological perspective (Art. 407 · Trad. V. Valenzuela)', editorial: 'Frontiers in Psychology, 7', año: '2016', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Jacinto, C.', titulo: 'Elementos para un marco analítico de los dispositivos de inserción laboral de jóvenes y su incidencia en las trayectorias (pp. 15–49)', editorial: 'Teseo / IDES', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Jacinto, C.', titulo: 'Formación para el trabajo en escuela secundaria (Clase 2)', editorial: 'PREJET · IDES–CONICET', año: '2019', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Legaspi, L., Duro, L., Lavatelli, L., Moulia, L., De Marco, M., Schwartzer, M. y Aisenson, G.', titulo: 'Visiones y expectativas sobre el trabajo: Estudio de jóvenes de circuitos educativos diferenciados (pp. 181–190)', editorial: 'Anuario de Investigaciones · UBA, 17', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Millenaar, V. y Jacinto, C.', titulo: 'Desigualdad social y género en las trayectorias laborales de jóvenes de sectores populares (en Socialización escolar, pp. 73–100)', editorial: 'CLACSO / Abya Yala', año: '2015', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },
          { autor: 'Peiró, J. M., Prieto, F., Bravo, M. J. et al.', titulo: 'Los jóvenes ante el primer empleo: El significado del trabajo y su medida (pp. 55–68, 111–116 y 215–222)', editorial: 'Nau Llibres', año: '1993', tipo: 'Obligatoria', unidad: 'Eje 5 · La orientación vocacional en contextos laborales' },

          // Eje Temático 6: Intervenciones en Orientación Vocacional y Ocupacional
          { autor: 'Aisenson, D. et al.', titulo: 'La transición de los jóvenes que finalizan la escuela secundaria y los adultos mayores jubilados: proyectos y recursos personales (en Después de la escuela, pp. 89–110)', editorial: 'Eudeba', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 6 · Intervenciones, entrevista y deontología en orientación' },
          { autor: 'Berg, M.', titulo: 'Algunos aspectos de la entrevista como método de producción de conocimiento (pp. 5–10)', editorial: 'Historia y Fuente Oral, 4', año: '1990', tipo: 'Obligatoria', unidad: 'Eje 6 · Intervenciones, entrevista y deontología en orientación' },
          { autor: 'Bleger, J.', titulo: 'La entrevista psicológica (en Temas de psicología, Cap. 1, pp. 9–43)', editorial: 'Nueva Visión', año: '1973', tipo: 'Obligatoria', unidad: 'Eje 6 · Intervenciones, entrevista y deontología en orientación' },
          { autor: 'IAEVG / AIOSP y AOUNAR', titulo: 'Declaración de Principios y Código de Ética en Orientación Vocacional y Educativa', editorial: 'IAEVG / AOUNAR', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 6 · Intervenciones, entrevista y deontología en orientación' },
          { autor: 'Hough, M.', titulo: 'Técnicas de orientación psicológica (Caps. 1 y 4, pp. 13–31 y 83–98)', editorial: 'Narcea', año: '1996', tipo: 'Obligatoria', unidad: 'Eje 6 · Intervenciones, entrevista y deontología en orientación' },

          // Eje Temático 7: Recursos, técnicas e instrumentos
          { autor: 'Aisenson, D.', titulo: 'Programa de talleres de orientación vocacional y ocupacional (en Elizalde y Rodríguez, comps., Creando proyectos en tiempos de incertidumbre, pp. 145–157)', editorial: 'Psicolibros-Waslala', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 7 · Recursos, talleres, técnicas e instrumentos' },
          { autor: 'Aisenson, D., Aisenson, G., Flores, C., Imbroscia, F. y Siniuk, D.', titulo: 'Manual para el psicólogo orientador: Programa de educación para la orientación ("Construyendo mis proyectos de educación y trabajo")', editorial: 'DOE · UBA / MECyT', año: '2006', tipo: 'Obligatoria', unidad: 'Eje 7 · Recursos, talleres, técnicas e instrumentos' },
          { autor: 'Ander-Egg, E. y Aguilar, J. M.', titulo: 'Cómo elaborar un proyecto: Guía para diseñar proyectos sociales y culturales', editorial: 'Lumen / Humanitas', año: '1997', tipo: 'Obligatoria', unidad: 'Eje 7 · Recursos, talleres, técnicas e instrumentos' },

          // Complementaria destacada
          { autor: 'Parsons, F.', titulo: 'Choosing a vocation (Trad. y síntesis de cátedra)', editorial: 'Gay & Hancock', año: '1909', tipo: 'Complementaria' },
          { autor: 'Super, D. E.', titulo: 'A life-span, life-space approach to career development (pp. 282–298)', editorial: 'Journal of Vocational Behavior, 16', año: '1980', tipo: 'Complementaria' },
          { autor: 'Savickas, M. L.', titulo: 'Career construction theory (en Brown y Lent, eds., Career development and counseling, pp. 42–70)', editorial: 'Wiley', año: '2005', tipo: 'Complementaria' },
          { autor: 'Bohoslavsky, R.', titulo: 'Orientación vocacional: La estrategia clínica (Caps. 1–3)', editorial: 'Nueva Visión', año: '1978', tipo: 'Complementaria' },
          { autor: 'Sennett, R.', titulo: 'La corrosión del carácter: Las consecuencias personales del trabajo en el nuevo capitalismo', editorial: 'Anagrama', año: '2000', tipo: 'Complementaria' },
          { autor: 'Pichon-Rivière, E.', titulo: 'El proceso grupal (Caps. 1–3)', editorial: 'Nueva Visión', año: '1975', tipo: 'Complementaria' },
          { autor: 'Bruner, J.', titulo: 'Life as narrative (pp. 11–32)', editorial: 'Social Research, 54(1)', año: '1987', tipo: 'Complementaria' },
          { autor: 'Erikson, E. H.', titulo: 'Identidad, juventud y crisis', editorial: 'Paidós', año: '1971', tipo: 'Complementaria' },
          { autor: 'Castel, R.', titulo: 'La metamorfosis de la cuestión social', editorial: 'Paidós', año: '1999', tipo: 'Complementaria' },
          { autor: 'Freire, P.', titulo: 'Pedagogía de la autonomía', editorial: 'Siglo XXI', año: '1997', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 3. Psicología de la Discapacidad Cát. I (Cód. 136)
  {
    id: 'psico-discapacidad',
    nombre: 'Psicología de la Discapacidad',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 1,
    correlativas: ['Psicología del Desarrollo: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos'],
    descripcion: 'Materia electiva del Ciclo de Formación Profesional orientada a comprender la discapacidad y la diversidad funcional como objeto complejo, articulando la clínica psicoanalítica del sujeto con el modelo social y el enfoque de derechos humanos a lo largo del ciclo vital.',
    objetivos: [
      'Conocer la evolución histórica y social del concepto de discapacidad —del modelo de prescindencia y rehabilitador al modelo social y de derechos humanos— y sus clasificaciones internacionales (OMS, CIDDM, CIF) y normativa nacional.',
      'Apropiarse de herramientas teórico-prácticas plurales para abordar la primera y segunda infancia, la adolescencia, la sexualidad, la adultez, la inclusión escolar/laboral y las discapacidades sensoriales.',
      'Determinar el posicionamiento ético-clínico del psicólogo en equipos inter y transdisciplinarios y caracterizar los dispositivos del sistema de prestaciones (Ley 24.901, Ley 26.206 y Ley 26.378).',
      'Adquirir criterios para planificar, implementar y evaluar respuestas psicológicas en el marco del desarrollo psicoafectivo, educativo, laboral y social de las personas con diversidad funcional.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 136)',
        titular: 'Andrés Febbraio',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=136&anio=2026&cuatrimestre=2',
        enfoque: 'Articula dos pilares complementarios: la teoría psicoanalítica para comprender al «sujeto con discapacidad» (procesos psíquicos singulares, duelo parental, imagen inconsciente del cuerpo, patologías mentales agregadas, con referentes locales como Alicia Fainblum, Andrés Febbraio, Liliana Edgar, Beatriz Janin y Marta Schorn) y el modelo social y de derechos humanos (Agustina Palacios, Miguel Ángel Verdugo, Michael Wehmeyer, Convención ONU / Ley 26.378) para situar a la persona con discapacidad en su contexto social, educativo y laboral. Recorre diacrónicamente cinco unidades: perspectiva histórico-social y legislación; primera infancia, estructuración psíquica y familia; segunda infancia, inclusión escolar, arte y trabajo en equipo; adolescencia, sexualidad, ESI, adultez e inclusión laboral; y discapacidad sensorial (ceguera, baja visión, sordera, lengua de señas e implante coclear). Se dicta únicamente en el 1° cuatrimestre con clases teóricas y trabajos prácticos articulados mediante guías de lectura, viñetas clínicas, notas periodísticas y material audiovisual.',
        evaluacion: 'Se evalúa mediante 2 exámenes parciales escritos individuales (1° parcial en Semana 7 sobre Unidades 1 y 2 con 3 preguntas teóricas de relación y elaboración; 2° parcial en Semana 12 sobre Unidades 3, 4 y 5 incluyendo una pregunta práctica), con derecho a 1 recuperatorio a los 15 días en caso de desaprobar una instancia. Promoción Sin Examen Final: 75% de asistencia a clases teóricas y prácticas + mínimo 7 puntos en cada parcial. Promoción Con Examen Final (alumno regular): completar el 70% de las actividades prácticas propuestas + aprobar ambos parciales con un mínimo de 4 puntos (el recuperatorio por aplazo califica para regularizar) + examen final.',
        bibliografia: [
          // Unidad 1: Perspectiva histórico-social, clasificaciones y legislación
          { autor: 'Eroles, C. y Fiamberti, H.', titulo: 'Los derechos de las personas con discapacidad', editorial: 'Eudeba', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 1 · Perspectiva histórico-social, clasificaciones y legislación' },
          { autor: 'Fainblum, A.', titulo: 'Las marcas del orden social (en Discapacidad, una perspectiva clínica desde el psicoanálisis, 2ª ed., pp. 87–92)', editorial: 'La Nave de los Locos', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 1 · Perspectiva histórico-social, clasificaciones y legislación' },
          { autor: 'García, C. y Sarabia Sánchez, A.', titulo: 'Clasificaciones de la OMS sobre discapacidad (pp. 15–30)', editorial: 'Boletín del RPD, 50', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 1 · Perspectiva histórico-social, clasificaciones y legislación' },
          { autor: 'Palacios, A.', titulo: 'El modelo social de la discapacidad: Orígenes, caracterización y plasmación en la Convención sobre los derechos de las personas con discapacidad', editorial: 'Colección CINCA', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 1 · Perspectiva histórico-social, clasificaciones y legislación' },
          { autor: 'Verdugo Alonso, M. A. y Schalock, R. L.', titulo: 'Últimos avances en el enfoque y concepción de las personas con discapacidad intelectual (pp. 7–21)', editorial: 'Siglo Cero, 41(4)', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 1 · Perspectiva histórico-social, clasificaciones y legislación' },

          // Unidad 2: Primera infancia, estructuración psíquica y entramado familiar
          { autor: 'Febbraio, A.', titulo: '¿La inclusión social disminuye la presencia de patología mental agregada? (en C. Steckler, coord., Cuadernos Tópica 22)', editorial: 'Ediciones Tópica', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Fainblum, A.', titulo: 'Del organismo al cuerpo subjetivado; La familia: el hijo esperado – el hijo nacido (pp. 25–48); y Un enfoque crítico de las concepciones iatrogénicas (en Discapacidad, una perspectiva clínica desde el psicoanálisis)', editorial: 'La Nave de los Locos', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Janin, B.', titulo: 'La construcción de la subjetividad: entre la violencia y la esperanza (en ¿Niños o síndromes? La patologización de la infancia, pp. 35–48)', editorial: 'Noveduc', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Maidagan, C.', titulo: 'Estimulación temprana: diferentes lecturas y El lugar de la angustia (en C. Baraldi, ed., Clínica interdisciplinaria en los trastornos del desarrollo)', editorial: 'Homo Sapiens', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Schorn, M. E.', titulo: 'Familia y discapacidad intelectual (en Vínculos y discapacidad, pp. 9–18)', editorial: 'Lugar Editorial', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Steckler, C.', titulo: 'Constitución subjetiva y discapacidad (en A. Febbraio, comp., Actualizaciones en discapacidad, pp. 13–21)', editorial: 'Maipué', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Verdugo, M. A.', titulo: 'Autodeterminación y calidad de vida de las personas con discapacidad. Propuestas de actuación', editorial: 'INICO · Univ. de Salamanca', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },
          { autor: 'Wehmeyer, M.', titulo: 'Autodeterminación y la tercera generación de prácticas de inclusión (pp. 45–67)', editorial: 'Revista de Educación, 349', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 2 · Primera infancia: estructuración psíquica y entramado familiar' },

          // Unidad 3: Segunda infancia, inclusión escolar y social, trabajo en equipo
          { autor: 'Baraldi, C.', titulo: 'Aprender: la aventura de soportar el equívoco (Primera parte)', editorial: 'Homo Sapiens', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Booth, T., Ainscow, M., Black-Hawkins, K., Vaughan, M. y Shaw, L.', titulo: 'Índice de inclusión. Desarrollando el aprendizaje y la participación en las escuelas', editorial: 'CSIE / UNESCO', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Edgar, L.', titulo: 'Obstáculos a la interdisciplina en la clínica de la discapacidad (en A. Febbraio, comp., Actualizaciones en discapacidad)', editorial: 'Maipué', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Fainblum, A.', titulo: 'Cuando la discapacidad oculta la subjetividad en escena (en Discapacidad intelectual y adultez, pp. 17–41)', editorial: 'La Nave de los Locos', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Febbraio, A.', titulo: 'La compleja tarea de inclusión social-escolar de niños y niñas con discapacidad (en Actualizaciones en discapacidad)', editorial: 'Maipué', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Filidoro, N.', titulo: 'Nuevas formas de exclusión (pp. 46–60)', editorial: 'Ensayos y Experiencias, 49', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Llompart, P. y Zellis, O.', titulo: 'El valor del arte para el desarrollo subjetivo: Talleres de expresión artística en salud mental y educación especial', editorial: 'Letra Viva', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Martínez Contini, V. y Bernadsky, M.', titulo: 'Restituyendo la experiencia de ser niños a partir de la práctica interdisciplinaria con niños con múltiples necesidades de apoyo (en A. Febbraio, comp., Actualizaciones en discapacidad, pp. 57–69)', editorial: 'Maipué', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },
          { autor: 'Schorn, M. E.', titulo: '¿Problemas de aprendizaje?, ¿problemas en el aprendizaje? o ¿fracaso escolar? (en Capacidad en la discapacidad, pp. 97–108)', editorial: 'Lugar Editorial', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Segunda infancia, inclusión escolar/social y trabajo en equipo' },

          // Unidad 4: Adolescencia, sexualidad, adultez e inclusión laboral
          { autor: 'Cantis, J.', titulo: 'La sexualidad y sus vicisitudes en adolescentes con retardo mental y discapacidad motriz (en Discapacidad: Reflexiones psicoanalíticas e intervenciones posibles)', editorial: 'Lugar Editorial', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Donozo, S. y Edgar, L.', titulo: 'Sexualidades, diversidad funcional e instituciones: entre el libre vuelo y la mirada obscena (en A. Febbraio, comp., Actualizaciones en discapacidad)', editorial: 'Maipué', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Edgar, L.', titulo: 'Proyecto propio y habilitación subjetiva en adultos con discapacidad intelectual; y Trabajo, dinero y discapacidad intelectual (pp. 107–120) (en A. Fainblum, comp., Discapacidad intelectual y adultez)', editorial: 'La Nave de los Locos', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Fainblum, A., Edgar, L. y Luongo, C.', titulo: 'Discapacidad y proceso adolescente: La rebelión del eterno niño (en Discapacidad intelectual y adultez)', editorial: 'La Nave de los Locos', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Fainblum, A. y Edgar, L.', titulo: 'Sexualidad y discapacidad intelectual: Cuando se habla de eso que no se habla (en Discapacidad intelectual y adultez)', editorial: 'La Nave de los Locos', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Miguel, V. y Edgar, L.', titulo: 'Centros de día. Hacia la construcción de una nueva apuesta (en A. Fainblum, comp., Discapacidad intelectual y adultez, pp. 79–91)', editorial: 'La Nave de los Locos', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Pallisera Díaz, M.', titulo: 'La planificación centrada en la persona (PCP): una vía para la construcción de proyectos personalizados con personas con discapacidad intelectual', editorial: 'Revista Iberoamericana de Educación', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Ripollés, M. S.', titulo: '¿Sexualidad en la diversidad o diversidad en la sexualidad? Nuevos retos para una cultura sexual (pp. 27–36)', editorial: 'Journal of Feminist, Gender and Women Studies, 7', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },
          { autor: 'Verdugo, M. A. y Jordán de Urríes, B.', titulo: 'Hacia la integración plena mediante el empleo (Actas VI Simposio Internacional de Empleo con Apoyo, pp. 13–51)', editorial: 'Universidad de Salamanca', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 4 · Adolescencia, sexualidad, adultez e inclusión laboral' },

          // Unidad 5: La discapacidad sensorial
          { autor: 'Benito, J., Veiga, P. y González, R.', titulo: 'Psicología y ceguera. Manual para la intervención psicológica en el ajuste a la deficiencia visual', editorial: 'ONCE', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · La discapacidad sensorial (ceguera y sordera)' },
          { autor: 'Edgar, L.', titulo: 'Estimulación temprana y visión subnormal: ¿Un puente al desencuentro de miradas? y Adolescencia, sexualidad y sordera (pp. 103–107) (en A. Febbraio, comp., Actualizaciones en discapacidad)', editorial: 'Maipué', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 5 · La discapacidad sensorial (ceguera y sordera)' },
          { autor: 'Kazez, R.', titulo: 'Familia, desvalimiento y sordera (en A. Jodar, comp., Sordera y singularidad, pp. 49–66)', editorial: 'Ricardo Vergara Ediciones', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 5 · La discapacidad sensorial (ceguera y sordera)' },
          { autor: 'Oyarzabal, C.', titulo: 'La percepción de los objetos, la percepción de los obstáculos (en Ciegos. El maravilloso mundo de la percepción, pp. 101–111)', editorial: 'Letra Viva', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 5 · La discapacidad sensorial (ceguera y sordera)' },
          { autor: 'Schorn, M.', titulo: 'Implante coclear y fantasías infantiles (en Vínculos y discapacidad, pp. 89–99)', editorial: 'Lugar Editorial', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 5 · La discapacidad sensorial (ceguera y sordera)' },

          // Complementaria destacada
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.378: Aprobación de la Convención sobre los Derechos de las Personas con Discapacidad y su protocolo facultativo', editorial: 'Boletín Oficial', año: '2008', tipo: 'Complementaria' },
          { autor: 'Febbraio, A.', titulo: 'Procesos de evaluación psicológica en discapacidad (en Actualizaciones en discapacidad, pp. 29–47)', editorial: 'Maipué', año: '2021', tipo: 'Complementaria' },
          { autor: 'OMS y UNICEF', titulo: 'El desarrollo del niño en la primera infancia y la discapacidad: Un documento de debate', editorial: 'OMS / UNICEF', año: '2013', tipo: 'Complementaria' },
          { autor: 'Pantano, L., Núñez, B. y Arenaza, A.', titulo: 'Las necesidades de las familias de personas con discapacidad (en ¿Qué necesitan las familias?, pp. 187–201)', editorial: 'Lugar Editorial', año: '2012', tipo: 'Complementaria' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.901 (Sistema de Prestaciones Básicas) y Ley 26.206 (Ley de Educación Nacional)', editorial: 'Boletín Oficial', año: '1997 / 2006', tipo: 'Complementaria' },
          { autor: 'López, D. (Coord.)', titulo: 'Educación Especial, una modalidad del sistema educativo en Argentina: orientaciones I', editorial: 'Ministerio de Educación', año: '2009', tipo: 'Complementaria' },
          { autor: 'Ministerio de Educación de la Nación', titulo: 'Es parte de la vida: Material de apoyo sobre educación sexual integral y discapacidad para compartir en familia', editorial: 'Ministerio de Educación', año: '2013', tipo: 'Complementaria' },
          { autor: 'COPIDIS', titulo: 'Manual de inclusión laboral de personas con discapacidad', editorial: 'GCBA', año: '2016', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Psicología de la Discapacidad Cát. II (Cód. 831)
  {
    id: 'psico-discapacidad-2',
    nombre: 'Psicología de la Discapacidad Cát. II',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 2,
    correlativas: ['Psicología del Desarrollo: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos'],
    descripcion: 'Cátedra II de Psicología de la Discapacidad (dictado en 2° cuatrimestre) centrada en la intervención psicoanalítica temprana e interdisciplinaria en la discapacidad y los problemas complejos del desarrollo humano, articulando lo real orgánico, la estructura subjetiva y el trabajo del juego.',
    objetivos: [
      'Analizar e indagar las principales cuestiones conceptuales y éticas de la intervención psicoanalítica temprana, oportuna e interdisciplinaria en la discapacidad y los problemas del desarrollo humano.',
      'Diferenciar los campos de la discapacidad, los trastornos del desarrollo y los problemas en el desarrollo infantil, así como sus bordes con el autismo y las psicosis en la infancia.',
      'Identificar la función del juego y sus límites en transferencia como articulador central entre lo real orgánico, el desarrollo y la constitución del sujeto psíquico.',
      'Conocer los principales factores y cuadros orgánicos de discapacidad infantil, los indicadores tempranos de riesgo psíquico y las posiciones éticas para la inclusión escolar, laboral, jurídica y social.'
    ],
    catedras: [
      {
        nombre: 'Cátedra II (Cód. 831)',
        titular: 'Norma Berta Bruner',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=831&anio=2026&cuatrimestre=2',
        enfoque: 'Propuesta de orientación psicoanalítica (Lacan, Freud y tradición interdisciplinaria rioplatense de Lydia y Elsa Coriat, Alfredo Jerusalinsky, Norma Bruner, Héctor Yankelevich, Alba Flesler y Clemencia Baraldi) en diálogo crítico con la epigenética, la neuroplasticidad cerebral (Ansermet y Magistretti) y el modelo social/derechos (CUD, Convención ONU). Se articula directamente con la electiva clínica Cód. 808 y la práctica profesional Cód. 722 de la misma titular, y aunque en el plan figura en Área Educacional cruza clínica, salud, educación, trabajo y justicia. Sitúa la primera infancia como tiempo lógico-cronológico decisivo y al juego («el juego en los límites» y los juegos unarios) como principal articulador entre lo real orgánico y el deseo del Otro, enfatizando el trabajo con padres y el rol del psicólogo que aboga por la subjetividad en equipos interdisciplinarios. Se dicta en 2° cuatrimestre con 4 horas cátedra semanales (2 hs teóricos presenciales con especialistas invitados + 2 hs prácticos con discusión de casos clínicos) y ofrece un Taller de Repaso y Taller de Tesina optativo virtual.',
        evaluacion: 'Se rinden 2 evaluaciones parciales (1ª al promediar el cuatrimestre y 2ª integradora hacia el final: una individual presencial y la otra domiciliaria, orientable como base para la tesina de grado). Promoción Sin Examen Final: 75% de asistencia a teóricos y prácticos + mínimo 7 puntos en cada una de las dos evaluaciones. Promoción Con Examen Final: 75% de asistencia a teóricos y prácticos + mínimo 4 puntos en cada evaluación (con posibilidad de 1 recuperatorio en caso de desaprobar alguna de las dos) + examen final.',
        bibliografia: [
          // Unidad 1: La discapacidad y/o los problemas del desarrollo infantil
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Cap. 1: El juego en los límites; Cap. 2: Clínica de la discapacidad en los problemas de desarrollo infantil)', editorial: 'Eudeba', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 1 · La discapacidad y/o los problemas del desarrollo infantil' },
          { autor: 'Jerusalinsky, A.', titulo: 'Desarrollo y psicoanálisis (en Psicoanálisis en problemas del desarrollo infantil, Cap. 3)', editorial: 'Nueva Visión', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 1 · La discapacidad y/o los problemas del desarrollo infantil' },
          { autor: 'Joly, E.', titulo: 'El lugar de la persona sujetada por la discapacidad. Pensar y construir desde la incertidumbre (en N. Bruner, El juego en los límites II, Cap. 14)', editorial: 'Eudeba', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 1 · La discapacidad y/o los problemas del desarrollo infantil' },

          // Unidad 2: El diagnóstico como construcción
          { autor: 'Bercherie, P.', titulo: 'La clínica psiquiátrica del niño (N° 26)', editorial: 'Ornicar?', año: '1983', tipo: 'Obligatoria', unidad: 'Unidad 2 · El diagnóstico como construcción y detección temprana' },
          { autor: 'APA', titulo: 'DSM-IV. Breviario. Criterios Diagnósticos: Trastornos de inicio en la infancia, niñez o la adolescencia', editorial: 'Masson', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 2 · El diagnóstico como construcción y detección temprana' },
          { autor: 'Jáuregui, M. y Marchevsky, M.', titulo: 'Enfoque histórico de la discapacidad. Definiciones', editorial: 'Ficha de Cátedra · UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 2 · El diagnóstico como construcción y detección temprana' },
          { autor: 'Congreso de la Nación Argentina y ONU', titulo: 'Ley Nacional de Discapacidad (Ley 24.901), Convención Internacional sobre los Derechos de las Personas con Discapacidad (ONU Res. 60/232) y Ley 26.378', editorial: 'ONU / Infoleg', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · El diagnóstico como construcción y detección temprana' },
          { autor: 'OMS', titulo: 'Definiciones de discapacidad según CIF / CIE-9 / CIE-10 y CIF-IA para la Infancia y la Adolescencia', editorial: 'OMS', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 2 · El diagnóstico como construcción y detección temprana' },
          { autor: 'Verdugo, M. y Jenaro, C.', titulo: 'Definición y explicación del Retraso Mental y Diagnóstico y dimensiones de la clasificación (AAMR)', editorial: 'Alianza Editorial', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 2 · El diagnóstico como construcción y detección temprana' },

          // Unidad 3: El nacimiento del sujeto
          { autor: 'Bruner, N.', titulo: 'El trabajo del juego (Palabras preliminares y Caps. 1 y 3)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Cordié, A.', titulo: 'Condiciones mínimas para que se produzca un sujeto (en Un niño psicótico, Parte III)', editorial: 'Nueva Visión', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Foster, O.', titulo: 'Psiquiatría, psicoanálisis y neurociencias en la clínica de la primera infancia hoy (en N. Bruner, El juego en los límites)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Jerusalinsky, A.', titulo: 'Desarrollo y maduración (en Psicoanálisis en problemas en el desarrollo infantil)', editorial: 'Nueva Visión', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Jerusalinsky, A.', titulo: 'El juego en los límites: las monerías (en N. Bruner, El juego en los límites)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Jerusalinsky, A.', titulo: 'Función materna y feminidad (en Psicoanálisis del autismo, Cap. 5)', editorial: 'Nueva Visión', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Taratuto, N.', titulo: 'Factores de riesgo de discapacidad y/o problemas en el desarrollo en la gestación, embarazo y primeros tiempos de vida', editorial: 'Ficha de Cátedra · UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },
          { autor: 'Yankelevich, H.', titulo: '¿Qué es una madre? (Cap. 3, 1998) y La función materna (2010) (en Ensayos sobre el autismo y psicosis)', editorial: 'Kline / Letra Viva', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 3 · El nacimiento del sujeto, lenguaje y cuerpo' },

          // Unidad 4: Estimulación temprana e intervenciones psicoanalíticas en interdisciplina
          { autor: 'Coriat, E.', titulo: 'El lugar del psicoanalista en un equipo interdisciplinario (en N. Bruner, El juego en los límites)', editorial: 'Eudeba', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 4 · Estimulación temprana e intervenciones en interdisciplina' },
          { autor: 'Coriat, E.', titulo: 'Aportes del psicoanálisis a la clínica de bebés (en El psicoanálisis en la clínica de bebés y niños pequeños)', editorial: 'De la Campana', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 4 · Estimulación temprana e intervenciones en interdisciplina' },
          { autor: 'País, A.', titulo: 'De una tragedia a la construcción de un destino (Escritos de la infancia, N° 5)', editorial: 'FEPI', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 4 · Estimulación temprana e intervenciones en interdisciplina' },

          // Unidad 5: El juego en los límites
          { autor: 'Bruner, N.', titulo: 'El trabajo del juego (Cap. 3: Los juegos unarios infantiles; Cap. 4: Autismo y psicosis; Cap. 5: Las formaciones del juego; Cap. 8: El juego del vacío; Cap. 9: Los nombres del juego)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 5 · El juego en los límites y configuraciones de la transferencia' },
          { autor: 'Jerusalinsky, A.', titulo: 'La educación ¿es terapéutica? (Escritos de la infancia, N° 4)', editorial: 'FEPI', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 5 · El juego en los límites y configuraciones de la transferencia' },
          { autor: 'Peaguda, S.', titulo: '¿A qué jugamos con los bebés? Precursores del fort-da (Escritos de la infancia, N° 8)', editorial: 'FEPI', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 5 · El juego en los límites y configuraciones de la transferencia' },

          // Unidad 6: El lugar y el trabajo con los padres
          { autor: 'Coriat, E.', titulo: 'Problemas de los padres, problemas de los psicoanalistas (en El psicoanálisis en la clínica de bebés y niños pequeños)', editorial: 'De la Campana', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 6 · El lugar y el trabajo con los padres' },
          { autor: 'Flesler, A.', titulo: 'Los padres y la transferencia (en El niño en análisis y el lugar de los padres)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 6 · El lugar y el trabajo con los padres' },
          { autor: 'Freud, S.', titulo: 'Conferencia 34: Esclarecimientos, aplicaciones, orientaciones (Obras Completas, Tomo XXII)', editorial: 'Amorrortu', año: '1933', tipo: 'Obligatoria', unidad: 'Unidad 6 · El lugar y el trabajo con los padres' },
          { autor: 'Jerusalinsky, A.', titulo: 'La dirección de la cura que no se cura (en Psicoanálisis en problemas del desarrollo infantil)', editorial: 'Nueva Visión', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 6 · El lugar y el trabajo con los padres' },

          // Unidad 7: Finalidad y finales
          { autor: 'Baraldi, C.', titulo: 'De la psicopedagogía al psicoanálisis (en Aprender, la aventura de soportar el equívoco, Primera parte)', editorial: 'Homo Sapiens', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Bruner, N.', titulo: 'El juego del vacío (en El trabajo del juego, Cap. 7)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Canizza de Páez, S.', titulo: 'Educación para la independencia. Educación para la autonomía y el trabajo (en Desafíos para la escuela inclusiva)', editorial: 'Noveduc', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Cocoz, V.', titulo: 'Una puerta de entrada (en La práctica lacaniana en instituciones. Otra manera de trabajar con niños y jóvenes)', editorial: 'Grama', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Echeita, G.', titulo: '¿Por qué hablamos de educación inclusiva? La inclusión educativa como prevención para la exclusión social (en Educación para la inclusión o educación sin inclusiones)', editorial: 'Narcea', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Jerusalinsky, A. y Yankelevich, H.', titulo: 'Qué nos enseña la clínica del autismo, hoy (en N. Bruner, El juego en los límites)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Marchevsky, M.', titulo: 'Inclusión e interdisciplina: ¿Quién va a la escuela?', editorial: 'Ficha de Cátedra · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Mannoni, M.', titulo: 'La relación fantasmática del niño con su madre (en El niño retrasado y su madre)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },
          { autor: 'Lefort, R. y Lefort, R.', titulo: 'Contribución al estudio de las psicosis infantiles con una referencia al Edipo (en Infancia alienada)', editorial: 'Saltes', año: '1967', tipo: 'Obligatoria', unidad: 'Unidad 7 · Finalidad, inclusión escolar/laboral y finales' },

          // Complementaria destacada
          { autor: 'Bruner, N.', titulo: 'Duelos en juego', editorial: 'Letra Viva', año: '2008', tipo: 'Complementaria' },
          { autor: 'Ansermet, F. y Magistretti, P.', titulo: 'A cada cual su cerebro. Plasticidad neuronal e inconsciente (Caps. 1 y 5)', editorial: 'Katz', año: '2006', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Más allá del principio del placer (Obras Completas, Tomo XVIII)', editorial: 'Amorrortu', año: '1920', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Tyché y automaton)', editorial: 'Paidós', año: '1964', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Dos notas sobre el niño y Conferencia de Ginebra sobre el síntoma (en Intervenciones y textos II)', editorial: 'Manantial', año: '1988', tipo: 'Complementaria' },
          { autor: 'Agamben, G.', titulo: 'El país de los juguetes (en Infancia e historia, Cap. 7)', editorial: 'Adriana Hidalgo', año: '2011', tipo: 'Complementaria' },
          { autor: 'Winnicott, D.', titulo: 'Objetos transicionales y fenómenos transicionales (en Realidad y juego, Cap. 1)', editorial: 'Gedisa', año: '1971–1972', tipo: 'Complementaria' },
          { autor: 'Piaget, J.', titulo: 'La clasificación de los juegos y su evolución a partir de la aparición del lenguaje (en La formación del símbolo en el niño)', editorial: 'FCE', año: '1961', tipo: 'Complementaria' },
          { autor: 'Mathelin, C.', titulo: 'Clínica psicoanalítica con niños. Uvas verdes y dentera (Introducción y Cap. 1)', editorial: 'Nueva Visión', año: '1994', tipo: 'Complementaria' },
          { autor: 'Rosato, A.', titulo: 'Discapacidad e ideología de la normalidad. Desnaturalizar el déficit (Prólogo)', editorial: 'Noveduc', año: '2009', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Informática, Educación y Sociedad (Cód. 660)
  {
    id: 'informatica-educacion-sociedad',
    nombre: 'Informática, Educación y Sociedad',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 2,
    correlativas: ['Psicología del Desarrollo: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional que analiza críticamente la dialéctica sujeto-sociedad-tecnología: desde la epistemología de la computación, la inteligencia artificial y el transhumanismo hasta la educación virtual, la hipermedia, el big data, la usabilidad y la accesibilidad web.',
    objetivos: [
      'Comprender las implicancias epistemológicas y subjetivas de la relación sujeto-computador, la tensión entre lenguaje natural y código, lo formalizable y no formalizable, y la irrupción de la Inteligencia Artificial y el transhumanismo.',
      'Analizar críticamente el modelo educacional industrialista y evaluar las transformaciones de la lectoescritura, hipermedia, transmedia, gamificación, MOOC y entornos virtuales de aprendizaje.',
      'Indagar el impacto psicosocial y biopolítico de las redes sociales, el big data, el data mining, el «yo cuantificado» y las problemáticas vinculares mediadas por tecnología.',
      'Incorporar criterios de accesibilidad, diseño universal, usabilidad (UX), informática para la salud y competencias de escritura académica orientadas al plan de tesis de licenciatura.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 660)',
        titular: 'Diana Fernández Zalazar',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=660&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta una mirada epistemológica y compleja con aportes del constructivismo (Rolando García, Jerome Bruner, cognición distribuida), la teoría social y filosófica contemporánea (Castells, Foucault, Bauman, Cortina, Kate Crawford, Sherry Turkle) y la producción investigativa de la propia cátedra (proyectos UBACyT, PROINPSI y UBANEX de Diana Fernández Zalazar, Carlos Neri y Cristian Jofre). Concibe a la computadora y las TIC como una «tecnología definitoria» transversal a la educación, la salud (informática biomédica), el diseño inclusivo (usabilidad y accesibilidad web / UX) y la subjetividad contemporánea (IA generativa, algoritmos, data mining, vínculos en red y duelos digitales). Se organiza en 4 Módulos y 6 Bloques distribuidos en 12 encuentros teórico-prácticos más 3 semanas (13 a 15) de taller de escritura académica para el trabajo final y el plan de tesis, bajo modalidad de clase invertida (flipped classroom) apoyada en la plataforma virtual propia de la cátedra. Se dicta en 1° y 2° cuatrimestre.',
        evaluacion: 'Propone un innovador sistema de créditos por tareas (escala de 100 créditos convertibles a la nota numérica tradicional, p. ej. 90 créditos = 9) dividido en Actividades Obligatorias (hasta 80 créditos; el estudiante elige 1 de 3 opciones: a) artículo de investigación individual, b) Tesina Final Individual, o c) Trabajo de Investigación Grupal con relevamiento de campo) y Actividades Electivas (mínimo 20 créditos, sin límite máximo: charla TED, documental/cortometraje, podcast, reseña Booktuber o infografía interactiva). Promoción Sin Examen Final: 75% de asistencia + más de 70 créditos totales (equivalente a 7 o más en cada instancia) y al menos 52 créditos en la Actividad Obligatoria (con posibilidad de recuperar una instancia obligatoria). Promoción Con Examen Final: 75% de asistencia + calificación equivalente entre 4 y 6 puntos + examen final.',
        bibliografia: [
          // Módulo 1 (Bloques 1 y 2): Epistemología de la tecnología computacional, código, IA y transhumanismo
          { autor: 'Aterenzani, E.', titulo: 'Manifiesto transhumanista', editorial: 'Ciberestética', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },
          { autor: 'Castells, M.', titulo: 'La era de la información. Vol. 1: La sociedad red (Introducción y Caps. 1 y 5)', editorial: 'Alianza', año: '1998', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },
          { autor: 'Cortina, A. y Serra, M. A.', titulo: '¿Humanos o Posthumanos? Singularidad tecnológica y mejoramiento humano', editorial: 'Fragmenta', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },
          { autor: 'Crawford, K.', titulo: 'Atlas de Inteligencia Artificial. Poder, política y costos planetarios (Introducción y Cap. 3)', editorial: 'FCE', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },
          { autor: 'Ferrante, E. (Ed.)', titulo: '¿Aprendizaje automágico? Un viaje al corazón de la inteligencia artificial contemporánea (Introducción y Cap. 1)', editorial: 'Vera Editorial Cartonera', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },
          { autor: 'Franganillo, J.', titulo: 'Contenido generado por inteligencia artificial: oportunidades y amenazas', editorial: 'Anuario ThinkEPI, 16', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },
          { autor: 'Intercom', titulo: 'El impacto de las nuevas tecnologías en la sociedad: conceptos y características de la Sociedad de la información y de la Sociedad digital', editorial: 'Congreso Brasilero de Cs. de la Comunicación', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 1 · Epistemología de la tecnología computacional, lenguaje, IA y transhumanismo' },

          // Módulo 2 · Bloque 3: Educación y nuevas tecnologías
          { autor: 'Benbenaste, N.', titulo: 'Modelo educativo para el desarrollo de la democracia (Educación: Del mercado a la democracia)', editorial: 'Eudeba', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Benbenaste, N. y Neri, C.', titulo: 'Videojuegos: Un análisis psicoepistemológico. El sujeto del conocimiento válido', editorial: 'Ediciones Cooperativas · FCE UBA', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Fernández Zalazar, D. C., Jofre, C. M. y Pisani, P.', titulo: 'Prácticas de enseñanza y nuevos contextos', editorial: 'VII Congreso Internacional · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Fernández Zalazar, D. C., Jofre, C. M., Fiotti, J. y Odeón, L.', titulo: 'Proceso de definición de las competencias digitales para su evaluación en la educación superior en estudiantes de psicología', editorial: 'XI Congreso Internacional · UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Fernández Zalazar, D. C.', titulo: 'Usos y apropiación de las TIC en función de las competencias digitales en la construcción de conocimiento de los estudiantes de psicología de la UBA', editorial: 'XI Congreso Internacional · UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Fernández Zalazar, D. y Neri, C.', titulo: 'Intervenciones didácticas (en Telarañas de conocimiento)', editorial: 'Libros y Bytes', año: '2008', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Fernández Zalazar, D. C. y Jofre, C. M. (Comps.)', titulo: 'Una propuesta para los nuevos entornos. De las clases magistrales a la sesión de Jazz (en Sujetos, Aprendizajes y TIC, Cap. 7)', editorial: 'Engranajes de la Cultura', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'García, R.', titulo: 'Sistemas complejos. Conceptos, métodos y fundamentación epistemológica de la investigación interdisciplinaria (Introducción general, pp. 13–34)', editorial: 'Gedisa', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Mitra, S.', titulo: 'Aprendizajes mínimamente invasivos. Un hueco en la pared', editorial: 'FEDUN', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Soto, R.', titulo: 'Realidad virtual y gamificación: Lugar de empalme entre el entretenimiento y la educación (en Del Entretenimiento al Conocimiento)', editorial: 'Engranajes de la Cultura', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },
          { autor: 'Zapata-Ros, M.', titulo: 'La universidad inteligente: La transición de los LMS a los Sistemas Inteligentes de Aprendizaje en Educación Superior', editorial: 'Revista de Educación a Distancia, 57(10)', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 3) · Educación, TIC, videojuegos y universidad inteligente' },

          // Módulo 2 · Bloque 4: Del texto al hipertexto
          { autor: 'Bruner, J.', titulo: 'Más allá de la revolución cognitiva (en Actos de significado)', editorial: 'Alianza', año: '1998', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 4) · Del texto al hipertexto y lectoescritura digital' },
          { autor: 'Fernández Zalazar, D. C. y Jofre, C. M. (Comps.)', titulo: 'De inteligencia, máquinas y psicólogos (en Sujetos, Aprendizajes y TIC, Cap. 1)', editorial: 'Engranajes de la Cultura', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 4) · Del texto al hipertexto y lectoescritura digital' },
          { autor: 'Fernández Zalazar, D.', titulo: 'Aproximaciones sobre la lectura en la actualidad (en Del Entretenimiento al Conocimiento)', editorial: 'Engranajes de la Cultura', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 4) · Del texto al hipertexto y lectoescritura digital' },
          { autor: 'Neri, C.', titulo: 'Textos, tramas y dígitos (Prólogo y Cap. 1)', editorial: 'Bytes y Papel', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo 2 (Bloque 4) · Del texto al hipertexto y lectoescritura digital' },

          // Módulo 3 · Bloque 4: La sociedad digital y el sujeto digital
          { autor: 'Bauman, Z.', titulo: 'Modernidad líquida (Prólogo)', editorial: 'FCE', año: '2005', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Benbenaste, N.', titulo: 'Psicología del mercado y del tipo de sujeto que produce', editorial: 'Eudeba', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'De Ugarte, D.', titulo: 'Breve historia de las redes sociales', editorial: 'Academia.edu', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Neri, C.', titulo: 'Singularidad en la red / Escenas del Chat', editorial: 'Bytes y Papel', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Neri, C.', titulo: 'Editando la interacción. Lectoescritura y participación a la luz de la web 2.0', editorial: 'Revista Espacios', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Rheingold, H.', titulo: 'Multitudes inteligentes (Prólogo, Caps. 1 y 2)', editorial: 'Gedisa', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Soto, R. y Fiotti, J.', titulo: 'El duelo en la pantalla: Nuevas formas de significar la pérdida', editorial: 'X Congreso Internacional · UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Turkle, S.', titulo: 'La vida en la pantalla (Introducción y Cap. I)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },
          { autor: 'Turkle, S.', titulo: 'En defensa de la conversación (Caps. Los diarios de la empatía y La huída de la conversación)', editorial: 'Ático de los Libros', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 4) · La sociedad digital, redes sociales y vínculos mediados' },

          // Módulo 3 · Bloque 5: Big data, poder biopolítico y Yo cuantificado
          { autor: 'Fernández Zalazar, D. C. y Guralnik, G.', titulo: 'El fenómeno del data mining. Efectos psicosociales y en la subjetividad', editorial: 'Engranajes de la Cultura', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 5) · Big data, poder biopolítico y el Yo cuantificado' },
          { autor: 'Foucault, M.', titulo: 'Microfísica del poder (Cap. 10, pp. 156–165)', editorial: 'La Piqueta', año: '1992', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 5) · Big data, poder biopolítico y el Yo cuantificado' },
          { autor: 'Jofre, C.', titulo: 'Fragmentos de la vida cotidiana: Hacia la cuantificación del Yo (en Del Entretenimiento al Conocimiento)', editorial: 'Engranajes de la Cultura', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 5) · Big data, poder biopolítico y el Yo cuantificado' },
          { autor: 'Rodríguez, N.', titulo: 'El fenómeno del Yo Cuantificado: ¿Una nueva tecnología del Yo? (pp. 37–41)', editorial: 'Comunicación, 171', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 5) · Big data, poder biopolítico y el Yo cuantificado' },
          { autor: 'Ruiz, M. A., Gómez-Zúñiga, B., Encuentra, E. H. y Pousada, M.', titulo: 'Big Data y Psicología: ¿Una oportunidad para el Internet de las Personas?', editorial: 'Aloma, 33(2)', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 3 (Bloque 5) · Big data, poder biopolítico y el Yo cuantificado' },

          // Módulo 4 · Bloque 6: Usabilidad, accesibilidad y experiencia de usuario (UX)
          { autor: 'Casado, D.', titulo: 'Comunicación social en discapacidad. Cuestiones éticas y de estilo', editorial: 'Real Patronato sobre Discapacidad', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },
          { autor: 'Greca, I. M. y Moreira, M. A.', titulo: 'Modelos mentales, modelos conceptuales y modelización (pp. 107–120)', editorial: 'Caderno Catarinense de Ensino de Física, 15(2)', año: '1998', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },
          { autor: 'Gutiérrez y Restrepo, E.', titulo: 'El concepto de visitabilidad', editorial: 'Fundación Sidar', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },
          { autor: 'Harari, Y. N.', titulo: '21 lecciones para el siglo XXI (Punto 18: Ciencia ficción)', editorial: 'Debate', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },
          { autor: 'Neri, C.', titulo: 'El concepto de usabilidad y sus avatares; La conectividad de la gente: Enredando minorías (en No todo es Click) y Metodología para un estudio de usabilidad con niños', editorial: 'Papeles y Bytes', año: '2005', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },
          { autor: 'Nielsen, J.', titulo: 'Usabilidad. Diseño de sitios Web (Introducción y Caps. 1, 2 y 3)', editorial: 'Prentice Hall', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },
          { autor: 'Fernández Zalazar, D. y Jofre, C. M.', titulo: 'Sociedad del conocimiento y accesibilidad para la educación inclusiva (en Sujeto, Aprendizajes y TIC)', editorial: 'Engranajes de la Cultura', año: '2017', tipo: 'Obligatoria', unidad: 'Módulo 4 (Bloque 6) · Usabilidad, accesibilidad, UX e informática para la salud' },

          // Complementaria destacada
          { autor: 'Jenkins, H.', titulo: 'Convergence culture. La cultura de la convergencia de los medios de comunicación', editorial: 'Paidós', año: '2008', tipo: 'Complementaria' },
          { autor: 'Scolari, C.', titulo: 'Media Evolution: Emergence, Dominance, Survival, and Extinction in the Media Ecology (pp. 1418–1441)', editorial: 'International Journal of Communication, 7', año: '2013', tipo: 'Complementaria' },
          { autor: 'Deleuze, G.', titulo: 'Las sociedades de control', editorial: 'Ajoblanco', año: '1993', tipo: 'Complementaria' },
          { autor: 'Harvey, D.', titulo: 'La condición de la posmodernidad (pp. 17–134)', editorial: 'Amorrortu', año: '1990', tipo: 'Complementaria' },
          { autor: 'Moscovici, S.', titulo: 'El psicoanálisis, su imagen y su público (pp. 197–205)', editorial: 'Huemul', año: '1979', tipo: 'Complementaria' },
          { autor: 'Žižek, S.', titulo: 'The Matrix, o las dos caras de la perversión', editorial: 'Acción Paralela, 5', año: 's/f', tipo: 'Complementaria' },
          { autor: 'Norman, D.', titulo: 'El ordenador invisible (en G. Salomon, Cogniciones distribuidas)', editorial: 'Paidós', año: '2004', tipo: 'Complementaria' },
          { autor: 'Bolter, D. J.', titulo: 'Turing\'s man: Western culture in the computer age', editorial: 'Univ. of North Carolina Press', año: '1984', tipo: 'Complementaria' },
          { autor: 'Eco, H.', titulo: 'Epílogo (en G. Nunberg, El futuro del libro)', editorial: 'Paidós', año: '1998', tipo: 'Complementaria' },
          { autor: 'Resnick, M.', titulo: 'Tortugas, termitas y atascos de tráfico: exploraciones sobre micromundos masivamente paralelos (Introducción y Cap. 1)', editorial: 'Gedisa', año: '2002', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Área Clínica
  // 1. Clínica de Niños y Adolescentes (Cód. 043)
  {
    id: 'clinica-ninos-adolescentes',
    nombre: 'Clínica de Niños y Adolescentes',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Clínica del Ciclo de Formación Profesional dedicada a la clínica psicoanalítica con bebés, niños y adolescentes en el momento mismo de la constitución subjetiva. Aborda los tiempos del desarrollo psíquico, las nuevas configuraciones familiares, la impronta tecnológica y el manejo de las múltiples escrituras (juego, dibujo y palabra) y transferencias en consultorio, instituciones y derechos humanos.',
    objetivos: [
      'Adquirir un conocimiento integral sobre los tiempos decisivos de la constitución del psiquismo y la subjetividad en el bebé, el niño y el adolescente, reconociendo sus especificidades clínicas y diagnósticas.',
      'Comprender y operar con la tríada fundamental de juego, dibujo y palabra, evaluando cuándo iniciar un tratamiento y definiendo el dispositivo y encuadre adecuados para cada caso singular.',
      'Capacitarse para el diagnóstico diferencial, los movimientos de apertura, el trabajo con padres, las distintas modalidades de interpretación y la iniciación, desarrollo y finalización de tratamientos.',
      'Reconocer las especificidades de la práctica clínica en el ámbito privado, hospitalario, escolar y judicial, incluyendo las internaciones y la intervención en situaciones de vulneración de derechos.',
      'Sostener una posición ética respecto del secreto profesional, la protección ante maltrato y abuso sexual infantil, y los tres pilares de la formación clínica: formación teórica, análisis personal y supervisión.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 043)',
        titular: 'Paul Douglas Yorston',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=43&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta una clínica psicoanalíticamente orientada con niños y adolescentes que toma cuidadosa distancia de posiciones adultocéntricas y articula ejes históricos del psicoanálisis (Donald Winnicott, Piera Aulagnier, Daniel Stern, Jessica Benjamin, Maud Mannoni) con una sólida producción local y contemporánea (Ricardo Rodulfo, Marisa Punta Rodulfo, Silvia Bleichmar, Julio Moreno, Adriana Franco, Claudia Steckler, Daniel García Reinoso y Mario Waserman). Se apoya en la tríada indisociable juego, dibujo y palabra —ampliando la lectura clínica a lo mimo-gestual, lo musical, la voz, las secuencias lúdicas y gráficas, y las marcas corporales en la adolescencia— para evaluar la estructuración subjetiva desde bebés hasta adolescentes tardíos. Además de la clínica tradicional en consultorio privado, obras sociales e instituciones asistenciales, integra intervenciones en prevención, consultas puntuales, interconsulta hospitalaria, escolar y judicial, exclusión social, violencia familiar, abuso sexual y derechos humanos (identidad, apropiación y restitución). Se dicta en 1° y 2° cuatrimestre con 2 horas cátedra semanales obligatorias de Seminarios Teóricos (en dos bandas horarias) y 2 horas cátedra semanales obligatorias de Prácticos en Facultad centrados en articulación teórico-clínica sobre historiales y viñetas. Ofrece de manera optativa Prácticas Institucionales de aproximadamente ocho encuentros semanales en instituciones de referencia —Hospital Garrahan, Hospital Gutiérrez, Hospital Elizalde, AEAPG, Centro de Atención por el Derecho a la Identidad de Abuelas de Plaza de Mayo, Gabinete Central de Educación Especial y ADOS— además de un Taller de orientación para tesis de grado, Ateneos, la Jornada Anual de noviembre y un Conversatorio cuatrimestral con autores del programa.',
        evaluacion: 'Se rinden dos evaluaciones principales: la primera es un parcial escrito de preguntas sobre temas y bibliografía de Teóricos y Prácticos en Facultad; la segunda consta de dos partes: (a) una instancia presencial de articulación teórico-clínica mediante el análisis de dos materiales (uno de niños y otro de adolescentes) provistos con anticipación por la Cátedra, y (b) un informe domiciliario individual sobre temáticas y materiales clínicos aportados por la Cátedra. Promoción sin examen final: 75% de asistencia a las actividades obligatorias (teórico semanal y prácticos en Facultad) y calificación mínima de 7 puntos en cada una de las evaluaciones. Promoción con examen final: 75% de asistencia a las actividades obligatorias y calificación mínima de 4 puntos en las tres evaluaciones.',
        bibliografia: [
          // U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños
          { autor: 'Benjamin, J. D.', titulo: 'Introducción y Cap. 1 (en Los lazos del amor, pp. 13–21 y 23–69)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Bleichmar, S.', titulo: 'El concepto de infancia en psicoanálisis (prerrequisitos para una teoría de la clínica) (en La fundación de lo inconciente, pp. 177–216)', editorial: 'Amorrortu', año: '1993', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Bleichmar, S.', titulo: 'Los alcances de lo novedoso. Producción de subjetividad y constitución del psiquismo. Acerca de la subjetividad (en El desmantelamiento de la subjetividad, pp. 27–62)', editorial: 'Topía Editorial', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Moreno, J.', titulo: 'Conexión y asociación. Lo infantil (en Ser Humano. La inconsistencia, los vínculos, la crianza, pp. 73–89, 173–199 y 201–223)', editorial: 'Libros del Zorzal', año: '2002', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Moreno, J.', titulo: 'Cambios actuales en la familia y su impacto en la infancia y el psicoanálisis (Cap. 4) y La impronta mediática en el discurso infantil (Cap. 8) (en La infancia y sus bordes. Un desafío para el psicoanálisis)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Rodulfo, R.', titulo: 'Línea y posición en psicoanálisis (en Estudios Clínicos, pp. 23–39)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Rodulfo, R.', titulo: 'Prólogo. Introducción: La apertura del psicoanálisis al acontecimiento. Segunda parte: La introducción del niño en el psicoanálisis. Asombro y experiencia (en Futuro Porvenir, pp. 7–11, 13–34 y 179–186)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Stern, D.', titulo: 'La constelación maternal (en La constelación maternal, pp. 209–231)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },
          { autor: 'Winnicott, D.', titulo: 'Establecimiento de la relación con la realidad externa. Integración (en La naturaleza humana, pp. 145–164 y 165–172)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'U.T. I · La formación y el desarrollo histórico del psicoanálisis con niños' },

          // U.T. II · El estatuto del jugar en los procesos de subjetivación
          { autor: 'García Reinoso, D.', titulo: 'Juego, creación, ilusión (en Revista de la Asociación de Psicólogos de Buenos Aires, pp. 27–41)', año: '1980', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Levin, C.', titulo: 'Un hilo de continuidad para la estructuración psíquica (en A. Franco y C. Steckler, Comps., La intimidad de la clínica con niños, niñas y adolescentes. Recorrido de una cátedra)', editorial: 'Maipue', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Marty, F.', titulo: 'El juego y sus implicaciones en la adolescencia (en M. Ulriksen Viñar, Ed., Pensar la adolescencia, pp. 43–56)', editorial: 'Trilce', año: '2002', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Rodulfo, R.', titulo: 'Las tesis sobre el jugar (I a V). Donde el jugar era, el trabajar debe advenir. Las condiciones de una metamorfosis (en El niño y el significante, pp. 120–236)', editorial: 'Paidós', año: '1989', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Rodulfo, R.', titulo: '¿Cómo se cuida una experiencia? Invención de lo viviente. El paso de lo exploratorio a lo narrativo. Criterios para leer juegos (en Padres e hijos, pp. 57–70 y 161–204)', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Rodulfo, R.', titulo: 'El juego del humor. Un nuevo acto psíquico: la inscripción o la escritura del nosotros en la adolescencia. El segundo deambulador (en El psicoanálisis de nuevo, pp. 115–124)', editorial: 'Eudeba', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Rodulfo, R.', titulo: 'La torre en guardia (Cap. 5, en Curvaturas. Ensayos psicoanalíticos, pp. 107–113)', editorial: 'Lugar', año: '2016', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Rodulfo, R.', titulo: 'Introducción, Caps. 1 y 2 (en En el juego de los niños, pp. 15–56)', editorial: 'Paidós', año: '2019', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Steckler, C.', titulo: '¿Qué tiene de terapéutico jugar? (Cap. 11) y Cuerpo y experiencia. Sobre una secuencia que acontece durante el posquirúrgico de una niña pequeña (Cap. 12) (en Jugando con un analista. Variaciones de la clínica psicológica con niños)', editorial: 'Lugar', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Tagle, A.', titulo: 'El juego (Cap. 1, en Del juego a Winnicott)', editorial: 'Lugar', año: '2016', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Winnicott, D.', titulo: 'Objetos transicionales y fenómenos transicionales. El juego. Conceptos contemporáneos sobre el desarrollo adolescente (en Realidad y juego, pp. 17–45, 61–77, 117–127 y 179–193)', editorial: 'Gedisa', año: '1971', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Winnicott, D.', titulo: 'El juego en la situación analítica. El destino del objeto transicional. Notas sobre el juego. El jugar y la cultura (en Exploraciones psicoanalíticas, Vol. 1, pp. 43–45, 72–83, 246–249 y 261–293)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },
          { autor: 'Winnicott, D.', titulo: 'La capacidad para estar a solas (en El proceso de maduración en el niño, pp. 31–40)', editorial: 'Gedisa', año: '1991', tipo: 'Obligatoria', unidad: 'U.T. II · El estatuto del jugar en los procesos de subjetivación' },

          // U.T. III · Análisis del grafismo
          { autor: 'Punta Rodulfo, M.', titulo: 'Prólogo, Introducción, Caps. 1, 2, 3, 4, 7 y 8 (en El niño del dibujo. Estudio psicoanalítico del grafismo y sus funciones en la construcción temprana del cuerpo, pp. 11–72 y 110–154)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'U.T. III · Análisis del grafismo' },
          { autor: 'Rodríguez, M.', titulo: 'De historias, de fantasías y fantaseos. Sobre el estatuto de lo ficcional (en A. Franco y C. Steckler, Comps., La intimidad de la clínica con niños, niñas y adolescentes. Recorrido de una cátedra)', editorial: 'Maipue', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. III · Análisis del grafismo' },
          { autor: 'Rodulfo, R.', titulo: 'Problemáticas de escritura. De la caricia I y II. Las escenas de escritura. Ligazones y mamarrachos (en Dibujos fuera del papel, pp. 11–112)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'U.T. III · Análisis del grafismo' },

          // U.T. IV · La consulta por el niño
          { autor: 'Aulagnier, P.', titulo: 'Introducción. Primera parte: Las entrevistas preliminares y los movimientos de apertura (en El aprendiz de historiador y el maestro brujo, pp. 13–48 y 168–185)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'U.T. IV · La consulta por el niño' },
          { autor: 'García Reinoso, D.', titulo: 'El discurso familiar como escritura transindividual (en Diarios Clínicos N° 5, pp. 17–32)', año: '1992', tipo: 'Obligatoria', unidad: 'U.T. IV · La consulta por el niño' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Introducción. Primera parte: Problemáticas de apertura (en La clínica del niño y su interior. Un estudio en detalle, pp. 21–28 y 35–49)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'U.T. IV · La consulta por el niño' },
          { autor: 'Roudinesco, E.', titulo: 'La familia venidera (Cap. 8, en La familia en desorden)', editorial: 'Fondo de Cultura Económica', año: '2010', tipo: 'Obligatoria', unidad: 'U.T. IV · La consulta por el niño' },
          { autor: 'Steckler, C.', titulo: 'El valor terapéutico de trabajar con padres en el psicoanálisis con niños (en Jugando con un analista. Variaciones de la clínica psicológica con niños)', editorial: 'Lugar', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. IV · La consulta por el niño' },

          // U.T. V · Iniciación del tratamiento
          { autor: 'Franco, A.', titulo: 'Lo público y lo privado en la adolescencia (Jornada Anual de la Cátedra · Ficha de cátedra)', año: '2001', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },
          { autor: 'Franco, A.', titulo: 'Más allá del dispositivo clásico (Jornada Anual de la Cátedra · Ficha de cátedra)', año: '2005', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },
          { autor: 'Franco, A.', titulo: 'Paradojas de la virtualidad en púberes y adolescentes durante la pandemia (en A. Franco y C. Steckler, Comps., La intimidad de la clínica con niños, niñas y adolescentes. Recorrido de una cátedra)', editorial: 'Maipue', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },
          { autor: 'Rodulfo, R.', titulo: 'No comunicarse. Transición (en Trabajos de la lectura, lecturas de la violencia, pp. 27–36 y 73–86)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },
          { autor: 'Winnicott, D.', titulo: 'Introducción. La paciente. Primera a cuarta consulta (en Psicoanálisis de una niña pequeña: The Piggle, pp. 21–80)', editorial: 'Gedisa', año: '1980', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },
          { autor: 'Winnicott, D.', titulo: 'El juego del garabato. El valor de la consulta terapéutica (en Exploraciones psicoanalíticas, Vol. II, pp. 24–50)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },
          { autor: 'Winnicott, D.', titulo: 'Capítulos 3 y 4 (en Realidad y juego, pp. 61–91)', editorial: 'Gedisa', año: '1982', tipo: 'Obligatoria', unidad: 'U.T. V · Iniciación del tratamiento' },

          // U.T. VI · Especificidades de la interpretación
          { autor: 'Aulagnier, P.', titulo: 'El trabajo de la interpretación. La función del placer en el trabajo analítico (en L. Hornstein, Comp., Cuerpo, historia, interpretación, pp. 317–341)', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Franco, A.', titulo: 'Las marcas actuales de adolescencia (Jornadas de Actualización en Clínica y Psicopatología Infanto-Juvenil · Ficha de cátedra)', año: '2001', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Primera parte: El doble tiempo de la interpretación (I y II) (en La clínica del niño y su interior. Un estudio en detalle, pp. 51–84)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Rodrigué, E.', titulo: 'La interpretación lúdica (Revista de Psicoanálisis XX, Vol. 33, pp. 217–236)', año: '1963', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Rodulfo, R.', titulo: 'Palabras de la resistencia. Estudio para un estudio (en Futuro porvenir, pp. 119–130)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Rodulfo, R.', titulo: 'No comunicarse (en Trabajos de la lectura, lecturas de la violencia, pp. 27–36)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Winnicott, D.', titulo: 'La interpretación en psicoanálisis (en Exploraciones psicoanalíticas, Vol. I, pp. 250–255)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },
          { autor: 'Winnicott, D.', titulo: 'El odio en la contratransferencia (en Escritos de pediatría y psicoanálisis, pp. 267–279)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'U.T. VI · Especificidades de la interpretación' },

          // U.T. VII · La reducción del material a lo lingüístico como obstáculo en la clínica con niños
          { autor: 'Moreno, J.', titulo: 'El juego, el tiempo, el juguete. Cambios actuales en la familia y su impacto en la infancia y el psicoanálisis. La impronta mediática en el discurso infantil (en La infancia y sus bordes, pp. 11–25, 57–69 y 115–129)', editorial: 'Libros del Zorzal', año: '2014', tipo: 'Obligatoria', unidad: 'U.T. VII · La reducción del material a lo lingüístico como obstáculo' },
          { autor: 'Rodulfo, R.', titulo: 'Vida, no vida, muerte: dejando la niñez (en M. C. Rother de Hornstein, Comp., Adolescencia: trayectorias turbulentas, pp. 99–116)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'U.T. VII · La reducción del material a lo lingüístico como obstáculo' },
          { autor: 'Rodulfo, R.', titulo: 'Desadultorizaciones. Un pequeño estudio. El estudio del juego del niño y el porvenir del psicoanálisis (en El psicoanálisis de nuevo, pp. 37–50 y 299–314)', editorial: 'Eudeba', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. VII · La reducción del material a lo lingüístico como obstáculo' },
          { autor: 'Rodulfo, R.', titulo: 'Tercera parte: Cantocuento (en Futuro porvenir, pp. 105–118 y 187–192)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. VII · La reducción del material a lo lingüístico como obstáculo' },
          { autor: 'Rodulfo, R.', titulo: 'Pulsar punzar puntuar (Cap. 2, en Curvaturas. Ensayos psicoanalíticos)', editorial: 'Lugar', año: '2016', tipo: 'Obligatoria', unidad: 'U.T. VII · La reducción del material a lo lingüístico como obstáculo' },

          // U.T. VIII · La formación del psicólogo clínico en la universidad para el trabajo con niños y adolescentes
          { autor: 'Mannoni, M.', titulo: 'Prefacio (en El niño, su enfermedad y los otros, pp. 7–24)', editorial: 'Nueva Visión', año: '1995', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Moreno, J.', titulo: 'Cambios actuales en la familia y su impacto en la infancia y el psicoanálisis (Cap. 4) y La impronta mediática en el discurso infantil (Cap. 8) (en La infancia y sus bordes. Un desafío para el psicoanálisis)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Moreno, J.', titulo: 'El análisis de niños entre lo inmanente y lo trascendente (2das Jornadas Internacionales de Clínica Psicoanalítica con Niños y Adolescentes en el Siglo XXI)', año: '2007', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Rodulfo, R.', titulo: 'De vuelta por Winnicott. Para un estudio sobre la inercia de los principios del psicoanálisis (en El psicoanálisis de nuevo, pp. 275–288)', editorial: 'Eudeba', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Rodulfo, R.', titulo: 'Dar por terminado (en Futuro porvenir, pp. 37–51)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Splívalo, G.', titulo: 'Transferencia y resistencias en el campo de la interconsulta pediátrico psicológica (Ficha de cátedra)', año: '1995', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Splívalo, G.', titulo: 'Resiliencia, en los marcos del jugar (en A. Franco y C. Steckler, Comps., La intimidad de la clínica con niños, niñas y adolescentes. Recorrido de una cátedra)', editorial: 'Maipue', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },
          { autor: 'Waserman, M.', titulo: 'Vicisitudes transferenciales en el proceso de supervisión en instituciones (Diarios Clínicos, Vol. 4, pp. 139–148)', año: '1992', tipo: 'Obligatoria', unidad: 'U.T. VIII · La formación del psicólogo clínico para el trabajo con niños y adolescentes' },

          // U.T. IX · La ética del analista y sus especificidades
          { autor: 'Bianchedi, E. T. et al.', titulo: 'Acerca de los orígenes: verdad, mentira, transmisión generacional (en A. Lo Giúdice, Comp., Restitución de niños. Abuelas de Plaza de Mayo, pp. 299–307)', editorial: 'Eudeba', año: '1997', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },
          { autor: 'Bleichmar, S.', titulo: 'El traumatismo en la apropiación y restitución (en A. Lo Giúdice, Comp., Restitución de niños. Abuelas de Plaza de Mayo, pp. 311–319)', editorial: 'Eudeba', año: '1997', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },
          { autor: 'Bleichmar, S.', titulo: 'Primera parte: Intervención analítica y neogénesis. Transformación, traumatismo y metábola. Traumatismo y fundación (en Clínica psicoanalítica y neogénesis, pp. 17–41, 43–75 y 135–163)', editorial: 'Amorrortu', año: '1999', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },
          { autor: 'Casanova, E. et al.', titulo: 'Algunas consideraciones sobre los duelos en la infancia (Diarios Clínicos, Vol. 6, pp. 11–22)', año: '1993', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },
          { autor: 'Franco, A. et al.', titulo: 'Abuso sexual infantil y el investimento/desinvestimento libidinal del cuerpo sexuado genitalmente (Anuario de Investigaciones, Vol. 20, N° 1)', año: '2012', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },
          { autor: 'Montero, G.', titulo: 'Mateo y su estrella, el trabajo con lo traumático (en A. Franco y C. Steckler, Comps., La intimidad de la clínica con niños, niñas y adolescentes. Recorrido de una cátedra)', editorial: 'Maipue', año: '2022', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },
          { autor: 'Roudinesco, E.', titulo: 'La familia venidera (Cap. 8, en La familia en desorden)', editorial: 'Fondo de Cultura Económica', año: '2010', tipo: 'Obligatoria', unidad: 'U.T. IX · La ética del analista y sus especificidades' },

          // Prácticos · Módulo 1
          { autor: 'Aulagnier, P.', titulo: 'Primera parte: La actividad de representación, sus objetos y su meta. El proceso originario y el pictograma (en La violencia de la interpretación, pp. 23–70)', editorial: 'Amorrortu', año: '1977', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · Constitución del aparato psíquico y clínica con bebés e infantes' },
          { autor: 'Bleichmar, S.', titulo: 'Primeras inscripciones, primeras ligazones (en La fundación de lo inconciente, pp. 177–216)', editorial: 'Amorrortu', año: '1993', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · Constitución del aparato psíquico y clínica con bebés e infantes' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Segunda parte: El trabajo actual en los trastornos del desarrollo. Caso Martina (en Bocetos psicopatológicos. El psicoanálisis y los debates actuales en psicopatología, pp. 51–74)', editorial: 'Paidós', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · Constitución del aparato psíquico y clínica con bebés e infantes' },
          { autor: 'Rodulfo, R.', titulo: 'Serie y suplemento (en El psicoanálisis de nuevo, pp. 21–36)', editorial: 'Eudeba', año: '2008', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · Constitución del aparato psíquico y clínica con bebés e infantes' },
          { autor: 'Rodulfo, R.', titulo: 'La pregunta por el niño y la clínica psicoanalítica. ¿Dónde viven los niños? Significante del sujeto/significante del súper yo (en El niño y el significante, pp. 17–76)', editorial: 'Paidós', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · Constitución del aparato psíquico y clínica con bebés e infantes' },

          // Prácticos · Módulo 2
          { autor: 'Punta Rodulfo, M.', titulo: 'Primera parte: El doble tiempo de la interpretación (I). Quinta parte: Un estudio de la inhibición (en La clínica del niño y su interior. Un estudio en detalle, pp. 51–67)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 2 · El niño del psicoanálisis y el psicoanálisis del niño' },
          { autor: 'Winnicott, D.', titulo: 'El uso de un objeto y su relación por medio de identificaciones (en Realidad y juego, pp. 117–127)', editorial: 'Gedisa', año: '1972', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 2 · El niño del psicoanálisis y el psicoanálisis del niño' },

          // Prácticos · Módulo 3
          { autor: 'Benjamin, J. D.', titulo: 'El primer vínculo. El deseo de la mujer. El enigma edípico (en Los lazos de amor, pp. 23–70, 111–166 y 167–224)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · Del otro como segundo adulto a la triangulación' },
          { autor: 'Benjamin, J. D.', titulo: 'Padre e hija, identificación con la diferencia: una contribución a la heterodoxia genérica (en Sujetos iguales, objetos de amor, pp. 141–166)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · Del otro como segundo adulto a la triangulación' },
          { autor: 'Rodulfo, R.', titulo: 'La deconstrucción del (complejo de) Edipo (en El psicoanálisis de nuevo, pp. 253–264)', editorial: 'Eudeba', año: '2008', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · Del otro como segundo adulto a la triangulación' },

          // Prácticos · Módulo 4
          { autor: 'Franco, A.', titulo: 'La niña púber: Material de Flavia (Jornadas Anuales de la Fundación de Estudios Clínicos en Psicoanálisis · Ficha de cátedra)', año: '1995', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · Los trabajos psíquicos puberales y de adolescencia' },
          { autor: 'Franco, A.', titulo: 'Los espacios de (en) la adolescencia (Ficha de cátedra)', año: '2001', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · Los trabajos psíquicos puberales y de adolescencia' },
          { autor: 'Rodulfo, R.', titulo: 'El segundo deambulador. Un nuevo acto psíquico: la inscripción o la escritura del nosotros en la adolescencia (en El psicoanálisis de nuevo, pp. 115–125 y 159–175)', editorial: 'Eudeba', año: '2004', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · Los trabajos psíquicos puberales y de adolescencia' },
          { autor: 'Sternbach, S.', titulo: 'Adolescencias, tiempo y cuerpo en la cultura actual (en M. C. Rother de Hornstein, Comp., Adolescencia: trayectorias turbulentas, pp. 51–79)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · Los trabajos psíquicos puberales y de adolescencia' },

          // Complementaria destacada
          { autor: 'Aberastury, A.', titulo: 'Teoría y técnica del psicoanálisis de niños', editorial: 'Paidós', año: '1972', tipo: 'Complementaria' },
          { autor: 'Botella, C. y Botella, S.', titulo: 'Primera parte: El objeto transformacional. El trisexual (en La figurabilidad psíquica, pp. 29–48 y 107–123)', editorial: 'Amorrortu', año: '1991', tipo: 'Complementaria' },
          { autor: 'Dolto, F.', titulo: 'Personología e imagen del cuerpo (en En el juego del deseo, pp. 60–93)', editorial: 'Siglo XXI', año: '2006', tipo: 'Complementaria' },
          { autor: 'Freud, A.', titulo: 'Indicaciones para el análisis. La terminación del análisis (en El psicoanálisis infantil y la clínica, pp. 71–96 y 107–120)', editorial: 'Paidós', año: '1977', tipo: 'Complementaria' },
          { autor: 'Gutton, P.', titulo: 'Lo homónimo y lo anónimo (en Lo puberal, pp. 109–159)', editorial: 'Paidós', año: '1993', tipo: 'Complementaria' },
          { autor: 'Klein, M.', titulo: 'La técnica psicoanalítica del juego: su historia y significado (Obras Completas, Vol. III, pp. 129–146)', editorial: 'Paidós', año: '1988', tipo: 'Complementaria' },
          { autor: 'Stern, D.', titulo: 'Explorando la experiencia subjetiva del infante. El sentido del sí-mismo emergente (en El mundo interpersonal del infante, pp. 17–54 y 57–92)', editorial: 'Paidós', año: '1991', tipo: 'Complementaria' },
          { autor: 'Waserman, M.', titulo: 'Pensando en jugar (en Aproximaciones psicoanalíticas al juego y al aprendizaje, pp. 23–60)', editorial: 'Noveduc', año: '2008', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Fisiopatología y Enfermedades Psicosomáticas (Cód. 081)
  {
    id: 'fisiopatologia-psicosomatica',
    nombre: 'Fisiopatología y Enfermedades Psicosomáticas',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Materia electiva del Área Clínica del Ciclo de Formación Profesional que brinda herramientas teórico-clínicas para el abordaje del padecer psicosomático desde una perspectiva psicoanalítica/psicodinámica integradora, incorporando nociones de fisiopatología del estrés y del eje psico-inmuno-neuroendócrino. Capacita en el diagnóstico, seguimiento, investigación e interconsulta interdisciplinaria con médicos clínicos y especialistas para que el cuerpo no quede excluido de la formación del psicólogo.',
    objetivos: [
      'Identificar, conocer y aplicar a la clínica psicosomática los conceptos freudianos y posfreudianos relativos al cuerpo, sus síntomas y las consecuencias de cada enfermedad.',
      'Conocer y contrastar críticamente las principales corrientes psicosomáticas actuales (Escuela Inglesa, Escuela Francesa, Psicosomática de París y desarrollos locales).',
      'Incorporar nociones básicas de fisiopatología del estrés, sistema nervioso autónomo y eje psico-inmuno-neuroendócrino para articularlas en la práctica clínica e institucional.',
      'Aprender a trabajar interdisciplinariamente y efectuar interconsultas con médicos generales y especialistas en áreas como dermatología, cardiología, neumonología, ginecología y oncología.',
      'Identificar en casos clínicos reales los dinamismos inconscientes, conflictos afectivos y configuraciones vinculares asociados a la enfermedad somática.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 081)',
        titular: 'Raúl Roberto Patrono',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=81&anio=2026&cuatrimestre=2',
        enfoque: 'Articula transversalmente la metapsicología freudiana (neurosis actuales, histeria, duelo, superyó y pulsiones) con las principales corrientes posfreudianas de la clínica psicosomática —Donald Winnicott, Jacques Lacan, Juan David Nasio, Wilfred Bion, Mahmoud Sami-Ali, Luis Chiozza, Pierre Marty, Joyce McDougall, David Liberman y Jorge Ulnik— promoviendo una confrontación crítica que evite clichés o explicaciones lineales causa-efecto. Integra el estudio del cuerpo erógeno, el cuerpo biológico y el esquema corporal con nociones de fisiopatología básica (eje hipotálamo-hipófiso-suprarrenal, estrés, inmunología, endocrinología y sistema nervioso autónomo). En el plano clínico recorre problemáticas transversales (alexitimia, simbiosis, separaciones, duelo, superyó corporal y sobreadaptación) y su abordaje en especialidades médicas de alta incidencia social: psicodermatología (psoriasis, dermatitis atópica, vitíligo), psicocardiología, enfermedad respiratoria (asma y alergia), ginecología psicosomática y temáticas de género, y psicooncología. Se dicta en 1° y 2° cuatrimestre en clases teóricas (3 unidades) y trabajos prácticos (9 unidades con casos clínicos, viñetas, videos, role playing y técnica de portfolio para el armado del trabajo final). Como recursos pedagógicos distintivos, utiliza cartoncitos de tres colores al cierre de cada teórico para retroalimentación inmediata tipo múltiple choice sin nota, y ofrece una actividad electiva voluntaria con tutores en el Hospital Muñiz (servicios de psicopatología y dermatología) para presenciar entrevistas, interconsultas y supervisiones con médicos especialistas.',
        evaluacion: 'Incluye dos evaluaciones individuales obligatorias: un examen parcial escrito (cuestionario sobre contenidos teóricos y prácticos desarrollado en la 12ª semana de cursada) y un trabajo final individual orientado a integrar los contenidos y aplicarlos a un caso clínico (entregado en la 13ª semana). Promoción sin examen final (PSE): 75% de asistencia a prácticos y teóricos y calificación mínima de 7 puntos (no promediable) en cada evaluación. Regularidad con examen final: 75% de asistencia a prácticos y teóricos y calificación mínima de 4 puntos en cada instancia.',
        bibliografia: [
          // Teóricos · Unidad I · Introducción a lo psicosomático
          { autor: 'Freud, S.', titulo: 'Sobre tratamiento psíquico – tratamiento del alma (Obras Completas, Vol. I · orig. 1890)', editorial: 'Amorrortu', año: '1890', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },
          { autor: 'Freud, S.', titulo: 'Estudios sobre la histeria. Epicrisis del historial de Elisabeth von R. (Obras Completas, Vol. II, pp. 174–194 · orig. 1893–1895)', editorial: 'Amorrortu', año: '1979', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },
          { autor: 'Freud, S.', titulo: 'Tres ensayos de teoría sexual. Fuentes de la sexualidad infantil (Obras Completas, Vol. VII, pp. 182–188 · orig. 1905)', editorial: 'Amorrortu', año: '1905', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },
          { autor: 'Patrono, R. y Fernández, A.', titulo: 'Stress: Claves para interpretar su fisiopatología (Publicación interna de la Cátedra)', editorial: 'Facultad de Psicología, UBA', año: '2010', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },
          { autor: 'Ulnik, J. C.', titulo: 'Psicosomática: Definiciones, la formación del médico y el lugar del psicoanalista (en Monográfico de medicina psicosomática, Vol. 8, pp. 123–142 y 146–151)', editorial: 'Fundación Virgen de las Nieves', año: '2002', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },
          { autor: 'Ulnik, J. C.', titulo: 'Esquema corporal y patrones psicosomáticos de la infancia. La publicidad médica sobre la piel (Cap. 8, en El psicoanálisis y la piel)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },
          { autor: 'Ulnik, J. et al.', titulo: 'Corrientes actuales del pensamiento psicosomático (Dossier, pp. 182–231, en Vertex, 30, 145)', editorial: 'Polemos', año: '2019', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · Introducción a lo psicosomático' },

          // Teóricos · Unidad II · Problemas comunes de la clínica psicosomática
          { autor: 'Bleger, J.', titulo: 'Estudio de la parte psicótica de la personalidad (Cap. 4, pp. 154–157, en Simbiosis y ambigüedad)', editorial: 'Paidós', año: '1978', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },
          { autor: 'Freud, S.', titulo: 'Duelo y melancolía (Obras Completas, Vol. XIV · orig. 1917)', editorial: 'Amorrortu', año: '1979', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },
          { autor: 'Freud, S.', titulo: 'El yo y el ello (Obras Completas, Vol. XIV · orig. 1923)', editorial: 'Amorrortu', año: '1979', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },
          { autor: 'Ulnik, J. C.', titulo: 'Duelo en psicosomática (Publicación interna de la Cátedra)', editorial: 'Facultad de Psicología, UBA', año: '2002', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },
          { autor: 'Ulnik, J. C.', titulo: 'Lo ominoso, el superyó y la enfermedad somática (Manuscrito inédito)', año: '2002', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },
          { autor: 'Ulnik, J. C.', titulo: 'El encuentro entre lo psíquico y lo somático. Afectos y psicosomática en el campo psicoanalítico (en Monográfico de medicina psicosomática, Vol. 8, pp. 142–171)', editorial: 'Fundación Virgen de las Nieves', año: '2002', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },
          { autor: 'Ulnik, J. C.', titulo: 'La configuración del espacio y los procesos de separación en el campo psicosomático (IV International Conference "The Body in Psychoanalysis: History and Prospects", Moscú)', año: '2020', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · Problemas comunes de la clínica psicosomática' },

          // Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas
          { autor: 'Freud, S.', titulo: 'Pulsiones y destinos de la pulsión (Obras Completas, Vol. XIV, pp. 107–112 · orig. 1915)', editorial: 'Amorrortu', año: '1979', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas' },
          { autor: 'Linietsky, J.', titulo: 'Psicoanálisis y feminidad (Ficha de la Cátedra)', editorial: 'Facultad de Psicología, UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas' },
          { autor: 'Tajer, C.', titulo: 'El infarto: Aspectos biológicos y una hipótesis (Caps. 1–3, pp. 15–42, en El corazón enfermo: Puentes entre las emociones y el infarto)', editorial: 'Libros del Zorzal', año: '2008', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas' },
          { autor: 'Tausk, F.', titulo: 'Psychoneuro-oncology: How chronic stress grows cancer (Clinics in Dermatology, 41(1), pp. 95–104)', año: '2023', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas' },
          { autor: 'Ulnik, J. C.', titulo: 'El paciente oncológico y su partenaire: Análisis de un caso de linfoma cutáneo (Actualidad Psicológica, 36, 398)', editorial: 'Científica Interamericana', año: '1988', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas' },
          { autor: 'Ulnik, J. C.', titulo: '“It works for me” (a mí me funciona): La eficacia simbólica y el efecto placebo (pp. 135–148); La relación entre lo que el psicoanalista escucha y el dermatólogo ve (pp. 247–268); Psoriasis: Padre, ¿no ves que estoy ardiendo? La piel y la mirada (pp. 269–275) (en El psicoanálisis y la piel)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · Función del psicólogo entre los médicos y especialidades médicas' },

          // Prácticos · Unidad I · Neurosis actuales y neurosis de transferencia
          { autor: 'Freud, S.', titulo: 'Conferencia XXIV (Obras Completas, Vol. XVI, pp. 344–356 · orig. 1916–1917)', editorial: 'Amorrortu', año: '1979', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · Neurosis actuales y neurosis de transferencia' },
          { autor: 'Ulnik, J. C.', titulo: 'Psicosomática y neurosis actuales (Ficha inédita del CEPA)', editorial: 'Facultad de Psicología, UBA', año: '1996', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · Neurosis actuales y neurosis de transferencia' },

          // Prácticos · Unidad II · Introducción a la Escuela Inglesa
          { autor: 'Castro, L.', titulo: 'Conceptos básicos de la escuela inglesa (Manuscrito no publicado)', editorial: 'Facultad de Psicología, UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · Introducción a la Escuela Inglesa y Joyce McDougall' },
          { autor: 'McDougall, J.', titulo: 'Estados psicosomáticos, neurosis de angustia e histeria (en Teatros de la mente, pp. 107–123 · orig. 1982)', editorial: 'Julián Yébenes', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · Introducción a la Escuela Inglesa y Joyce McDougall' },
          { autor: 'McDougall, J.', titulo: 'Mater (en Teatros del cuerpo, pp. 23–25)', editorial: 'Julián Yébenes', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · Introducción a la Escuela Inglesa y Joyce McDougall' },
          { autor: 'McDougall, J.', titulo: 'La matriz del psicosoma (en Teatros del cuerpo, pp. 41–50)', editorial: 'Julián Yébenes', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · Introducción a la Escuela Inglesa y Joyce McDougall' },

          // Prácticos · Unidad III · Sobreadaptación
          { autor: 'Liberman, D. et al.', titulo: 'Observaciones psicoanalíticas y consideraciones metapsicológicas acerca del paciente sobreadaptado que somatiza y Tesis y conclusiones teóricas (en Del cuerpo al símbolo, pp. 13–54 y 317–432 · orig. 1962)', editorial: 'Trieb', año: '1982', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Sobreadaptación, relación madre-niño y familia de origen' },
          { autor: 'Cátedra de Psicosomática', titulo: 'Caso clínico: Sesión de la serie En terapia – semana 9: “El padre de Gastón”', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Sobreadaptación, relación madre-niño y familia de origen' },

          // Prácticos · Unidad IV · Enfermo respiratorio
          { autor: 'Canteros, N.', titulo: 'Winnicott y la psicosomática: El holding y el handling en la clínica con pacientes asmáticos y alérgicos (Encuentros: Espacio Winnicott, 1, pp. 105–124)', editorial: 'APA', año: '1997', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Abordaje psicosomático del enfermo respiratorio: asma y alergia' },
          { autor: 'Marty, P.', titulo: 'The allergic object relationship (International Journal of Psychoanalysis, 39(2), 1958; en M. Tenorio de Calatroni, Pierre Marty y la psicosomática)', editorial: 'Amorrortu', año: '1998', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Abordaje psicosomático del enfermo respiratorio: asma y alergia' },
          { autor: 'Ponte, A.', titulo: 'Caso Raquel (Manuscrito no publicado)', editorial: 'Facultad de Psicología, UBA', año: '2010', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Abordaje psicosomático del enfermo respiratorio: asma y alergia' },

          // Prácticos · Unidad V · Especificidades de la clínica
          { autor: 'McDougall, J.', titulo: 'Caso Georgette. Un cuerpo para dos (Cap. 10, en Teatros del cuerpo, pp. 159–180)', editorial: 'Julián Yébenes', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad V · Especificidades de la clínica en afecciones psicosomáticas' },

          // Prácticos · Unidad VI · Escuela Francesa
          { autor: 'Heinrich, H.', titulo: 'Cuando la neurosis no es de transferencia (Caps. 2 y 3)', editorial: 'Homo Sapiens', año: '1995', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VI · Escuela Francesa, forclusión parcial y psicosomática' },
          { autor: 'Nasio, J. D.', titulo: 'La forclusión local: Contribución a la teoría lacaniana de la forclusión (en Los ojos de Laura, pp. 86–107 · orig. 1987)', editorial: 'Amorrortu', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VI · Escuela Francesa, forclusión parcial y psicosomática' },
          { autor: 'Peskin, L.', titulo: 'Aportes de Lacan a la psicosomática (en Los orígenes del sujeto y su lugar en la clínica psicoanalítica, pp. 341–359)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VI · Escuela Francesa, forclusión parcial y psicosomática' },
          { autor: 'Ulnik, J. C.', titulo: 'Forclusión parcial y psicosomática (Ficha de la Cátedra)', editorial: 'Facultad de Psicología, UBA', año: '2004', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VI · Escuela Francesa, forclusión parcial y psicosomática' },

          // Prácticos · Unidad VII · Psicosomática y piel
          { autor: 'Ulnik, J. C.', titulo: 'La piel en la obra de Freud (Cap. 1); El caso del Sr. Quirón (Cap. 7); Lo que el psicoanalista escucha y el dermatólogo ve (Cap. 11); Psoriasis: Padre, ¿no ves que estoy ardiendo? La piel y la mirada (Cap. 12) (en El psicoanálisis y la piel)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VII · Psicosomática y piel' },

          // Prácticos · Unidad VIII · Psicosomática y cáncer
          { autor: 'Fernández, A.', titulo: 'Una mirada posible sobre la psiconcología (Manuscrito no publicado)', editorial: 'Facultad de Psicología, UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VIII · Psicosomática y cáncer' },
          { autor: 'Ulnik, J. C.', titulo: 'El paciente oncológico y su partenaire: Análisis de un caso de linfoma cutáneo (Actualidad Psicológica, 36, 398)', editorial: 'Científica Interamericana', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad VIII · Psicosomática y cáncer' },

          // Prácticos · Unidad IX · Ginecología psicosomática
          { autor: 'Castro, L., Meilerman, D. y Ponte, A.', titulo: 'Ginecología psicosomática (Ficha de la Cátedra)', editorial: 'Facultad de Psicología, UBA', año: '2010', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IX · Ginecología psicosomática' },
          { autor: 'McDougall, J.', titulo: 'Violencia somática: El viaje psicoanalítico de una paciente con cáncer de seno (Conferencia presentada en la Sociedad Psicoanalítica de Caracas)', año: '1999', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IX · Ginecología psicosomática' },
          { autor: 'Puga, M.', titulo: 'Ginecología psicosomática (Página web de la Cátedra de Psicosomática)', editorial: 'Facultad de Psicología, UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IX · Ginecología psicosomática' },

          // Complementaria destacada
          { autor: 'Freud, S.', titulo: 'Lo inconsciente (Obras Completas, Vol. XIV, Cap. III pp. 173–176, Cap. VII pp. 193–201 y Apéndice C pp. 207–213 · orig. 1915)', editorial: 'Amorrortu', año: '1915', tipo: 'Complementaria' },
          { autor: 'Casullo, M. M.', titulo: 'Alexitimia: Consideraciones teóricas y empíricas', editorial: 'Tekné', año: '1989', tipo: 'Complementaria' },
          { autor: 'Ulnik, J. C.', titulo: 'Revisión crítica de la teoría psicosomática de Pierre Marty. La simbolización y el pensamiento operatorio (Cap. 3, Aperturas Psicoanalíticas, 5)', año: '2000', tipo: 'Complementaria' },
          { autor: 'Canteros, N.', titulo: 'Winnicott y la clínica psicosomática. La susceptibilidad narcisista y sus vicisitudes (Encuentros: Espacio Winnicott, 1, pp. 77–83)', editorial: 'APA', año: '1997', tipo: 'Complementaria' },
          { autor: 'Schavelzon, J.', titulo: 'Paciente con cáncer: Psicología y psicofarmacología', editorial: 'Científica Interamericana', año: '1988', tipo: 'Complementaria' },
          { autor: 'McDougall, J.', titulo: 'Sexualidad y soma (en Las mil y una caras del Eros, pp. 159–220)', editorial: 'Paidós', año: '1995', tipo: 'Complementaria' },
          { autor: 'Courel, R.', titulo: 'La cuestión psicosomática (Caps. 5, 6 y 10)', editorial: 'Manantial', año: '1996', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Conferencia de Ginebra sobre el síntoma (en Intervenciones y textos · orig. 1975)', editorial: 'Manantial', año: '1975', tipo: 'Complementaria' },
          { autor: 'Guir, J.', titulo: 'Los fenómenos psicosomáticos (en Psicosomática y cáncer, pp. 14–24 · orig. 1983)', editorial: 'Catálogos–Paradiso', año: '1984', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 3. Neuropsicología (Cód. 091)
  {
    id: 'neuropsicologia',
    nombre: 'Neuropsicología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Neurofisiología'],
    descripcion: 'Asignatura electiva con orientación clínica y de investigación que estudia las relaciones normales y patológicas entre cerebro y conducta a partir de las alteraciones cognitivas causadas por lesiones del sistema nervioso. Completa la formación en evaluación, rehabilitación e investigación neuropsicológica en los confines entre las neurociencias, la psicología cognitiva y las ciencias de la conducta.',
    objetivos: [
      'Adquirir conocimientos sobre las alteraciones de las funciones cognitivas (lenguaje, praxias, gnosias, memoria, atención y función ejecutiva) provocadas por lesiones cerebrales y sus diagnósticos diferenciales.',
      'Comprender la estructura interna de la actividad mental a partir del estudio de cómo las lesiones afectan los distintos componentes de la organización cerebral de las funciones complejas.',
      'Conocer el papel del psicólogo en el diagnóstico, la evaluación neuropsicológica y el tratamiento o rehabilitación de estas afecciones.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 091)',
        titular: 'Daniel Politis',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=91&anio=2026&cuatrimestre=2',
        enfoque: 'Se inscribe en el marco interdisciplinario de las neurociencias cognitivas, articulando la neuropsicología clásica con la neuropsicología cognitiva como campo de verificación de los modelos de la psicolingüística y la psicología cognitiva (modularidad, estudio de caso aislado frente a grupos, asociaciones y disociaciones). Recorre sistemáticamente diez unidades temáticas que abarcan las agnosias y la vía ventral (Lissauer, Marr, Ellis y Young), las apraxias y la vía dorsal (Liepmann, Rothi-Ochipa-Heilman, Buxbaum), memoria y síndromes amnésicos, rehabilitación neuropsicológica y compensación cognitiva, memoria y conocimiento semántico, síndrome disejecutivo y lóbulos frontales, cognición social y teoría de la mente, Trastorno del Espectro Autista (criterios DSM-5 y modelos explicativos) y demencias (deterioro cognitivo leve, Alzheimer, demencia vascular, frontotemporal y cuerpos de Lewy). Tiene como única correlativa Neurofisiología y se dicta en 1° y 2° cuatrimestre. La cursada articula estrechamente cada clase teórica con un cronograma de 14 Trabajos Prácticos en los que se entrena la evaluación neuropsicológica e instrumentación clínica de cada función: historia clínica, Figura Compleja de Rey, Dígitos y Vocabulario del WAIS, Memoria Lógica, Test de Denominación de Boston, Pirámides y Palmeras, WCST, TMT, Stroop, Faux Pas, IGT, IDEA, CHAT, MMSE, ADAS y confección del informe neuropsicológico.',
        evaluacion: 'Se rinden dos exámenes parciales escritos presenciales bajo modalidad multiple choice (en el Práctico 6 y en el Práctico 13), con recuperatorio por ausencia del 1° parcial en el Práctico 7 y recuperatorio por ausencia del 2° parcial o por aplazo del 1° o 2° parcial en el Práctico 14. Promoción sin examen final: 75% de asistencia a teóricos, 75% de asistencia a trabajos prácticos y nota mínima de 7 puntos en cada uno de los dos parciales. Promoción con examen final: 75% de asistencia a teóricos, 75% de asistencia a trabajos prácticos y nota mínima de 4 puntos en ambos parciales.',
        bibliografia: [
          // Unidad 1 · Introducción a la neuropsicología
          { autor: 'Escera, C.', titulo: 'Aproximación histórica y conceptual a la Neurociencia Cognitiva (Cognitiva, 16(2), pp. 141–161)', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción a la neuropsicología' },
          { autor: 'Drake, M.', titulo: 'Introducción a la evaluación neuropsicológica (en D. Burin, M. Drake y P. Harris, Eds., Evaluación neuropsicológica en adultos, pp. 27–62)', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción a la neuropsicología' },
          { autor: 'Ellis, A. y Young, A.', titulo: '¿Qué es la Neuropsicología Cognitiva? (en Neuropsicología Cognitiva Humana, pp. 1–25)', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción a la neuropsicología' },

          // Unidad 2 · Agnosias
          { autor: 'Chávez, S. et al.', titulo: 'Procesamiento cortical de la visión: interacción de subsistemas parietales (Revista Chilena de Neuropsicología, 7(3), pp. 102–107)', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 2 · Agnosias' },
          { autor: 'Ellis, A. y Young, A.', titulo: 'Reconocimiento de objetos (en Neuropsicología Cognitiva Humana, pp. 27–60)', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad 2 · Agnosias' },
          { autor: 'Tabernero, E. y Politis, D. G.', titulo: 'Agnosias (Ficha de la cátedra)', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 2 · Agnosias' },

          // Unidad 3 · Apraxia
          { autor: 'Politis, D. y Rubinstein, W.', titulo: 'Evaluación de las praxias (en D. Burin, M. Drake y P. Harris, Eds., Evaluación neuropsicológica en adultos, pp. 187–212)', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3 · Apraxia' },
          { autor: 'Buxbaum, L. J.', titulo: 'Ideomotor apraxia: a call to action (Neurocase, 7(6), pp. 445–458 · Traducción libre de cátedra por C. Cuesta)', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 3 · Apraxia' },

          // Unidad 4 · Memoria y amnesia
          { autor: 'Ustárroz, T. y Grandi, F.', titulo: 'Sobre la memoria de trabajo y la memoria declarativa: propuesta de una clarificación conceptual (Cuadernos de Neuropsicología / Panamerican Journal of Neuropsychology, 10(3))', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 4 · Memoria y amnesia' },
          { autor: 'Pinel, J.', titulo: 'Aprendizaje, memoria y amnesia (en Biopsicología, pp. 289–319)', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 4 · Memoria y amnesia' },
          { autor: 'Harris, P.', titulo: 'Evaluación de la memoria (en D. Burin, M. Drake y P. Harris, Eds., Evaluación neuropsicológica en adultos, pp. 261–297)', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 4 · Memoria y amnesia' },
          { autor: 'Fontán, L.', titulo: 'Semiología de la memoria (en J. F. Dalmás, Ed., La memoria desde la neuropsicología, pp. 133–166)', editorial: 'Roca Viva', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 4 · Memoria y amnesia' },

          // Unidad 5 · Rehabilitación en neuropsicología
          { autor: 'Muñoz Céspedes, J. M. y Tirapu Ustárroz, J.', titulo: 'Aspectos históricos y conceptuales (en Rehabilitación Neuropsicológica, pp. 9–36)', editorial: 'Síntesis', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 5 · Rehabilitación en neuropsicología' },
          { autor: 'Fernández-Guinea, S.', titulo: 'Estrategias a seguir en el diseño de los programas de rehabilitación neuropsicológica para personas con daño cerebral (Revista de Neurología, 33(4), pp. 373–377)', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 5 · Rehabilitación en neuropsicología' },
          { autor: 'Mateer, C.', titulo: 'Introducción a la rehabilitación cognitiva (Avances en Psicología Clínica Latinoamericana, 21(10))', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Rehabilitación en neuropsicología' },

          // Unidad 6 · Conocimiento semántico
          { autor: 'Peraita, H. y Moreno, F. J.', titulo: 'Revisión del estado actual del campo de la memoria semántica (Anuario de Psicología / The UB Journal of Psychology, 34(3), pp. 321–336)', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 6 · Conocimiento semántico' },
          { autor: 'Patterson, K.', titulo: 'Neurociencia cognitiva de la memoria semántica (Revista Argentina de Neuropsicología, 5, pp. 25–36)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 6 · Conocimiento semántico' },
          { autor: 'Cuitiño, M. M.', titulo: 'Teorías de organización y procesamiento de la Memoria Semántica (Perspectivas en Psicología, 12(2), pp. 67–76)', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 6 · Conocimiento semántico' },
          { autor: 'Martínez-Cuitiño, M. M. y Jaichenco, V. I.', titulo: 'Evaluación de la memoria semántica (Revista de Psicología, 8(16))', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 6 · Conocimiento semántico' },

          // Unidad 7 · Síndrome disejecutivo
          { autor: 'Gómez Beldarrain, M.', titulo: 'Síndromes disejecutivos: bases, clínica y evaluación', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 7 · Síndrome disejecutivo' },
          { autor: 'Pineda, D.', titulo: 'La función ejecutiva y sus trastornos (Revista de Neurología, 30, pp. 764–768)', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 7 · Síndrome disejecutivo' },
          { autor: 'Verdejo-García, A. y Bechara, A.', titulo: 'Neuropsicología de las funciones ejecutivas (Psicothema, 22, pp. 227–235)', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 7 · Síndrome disejecutivo' },

          // Unidad 8 · Cognición social y teoría de la mente
          { autor: 'Tirapu-Ustárroz, J. et al.', titulo: '¿Qué es la teoría de la mente? (Revista de Neurología, 44(8), pp. 479–489)', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 8 · Cognición social y teoría de la mente' },
          { autor: 'Moyano, P.', titulo: 'Evaluación de la Cognición Social (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Unidad 8 · Cognición social y teoría de la mente' },

          // Unidad 9 · Trastorno del Espectro Autista
          { autor: 'Asociación Estadounidense de Psiquiatría', titulo: 'Trastorno del espectro autista (en Manual diagnóstico y estadístico de los trastornos mentales, 5ª ed., pp. 50–59)', editorial: 'Editorial Médica Panamericana', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 9 · Trastorno del Espectro Autista' },
          { autor: 'Grañana, N.', titulo: 'Capítulo 2: Autismo y trastornos del espectro autista (en N. Grañana, Ed., Manual de intervención para trastornos del espectro autista, pp. 37–86)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 9 · Trastorno del Espectro Autista' },
          { autor: 'Rivière, A.', titulo: 'El inventario del Espectro Autista (en IDEA: Inventario de Espectro Autista, pp. 101–114)', editorial: 'Fundec', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 9 · Trastorno del Espectro Autista' },
          { autor: 'Cátedra de Neuropsicología', titulo: 'ADI-R y ADOS (Ficha de la Cátedra)', tipo: 'Obligatoria', unidad: 'Unidad 9 · Trastorno del Espectro Autista' },
          { autor: 'Cátedra de Neuropsicología', titulo: 'Check List de autismo para niños pequeños (CHAT)', tipo: 'Obligatoria', unidad: 'Unidad 9 · Trastorno del Espectro Autista' },

          // Unidad 10 · Demencia
          { autor: 'Arizaga, R. L.', titulo: 'Epidemiología de la Demencia (en C. A. Mangone et al., Eds., Demencia. Enfoque multidisciplinario, 1ª ed., pp. 7–17)', editorial: 'Polemos', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Arizaga, R. L.', titulo: 'Factores de riesgo y protección asociados con la edad tardía (en C. A. Mangone et al., Eds., Demencia. Enfoque multidisciplinario, 1ª ed., pp. 17–48)', editorial: 'Polemos', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Allegri, R. F. et al.', titulo: 'La Memoria en el envejecimiento, el deterioro cognitivo leve y la enfermedad de Alzheimer (en C. A. Mangone et al., Eds., Demencia. Enfoque multidisciplinario, 1ª ed., pp. 71–97)', editorial: 'Polemos', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Genovese, O.', titulo: 'Demencia. Concepto, clasificación, criterios, diagnóstico (en C. A. Mangone et al., Eds., Demencia. Enfoque multidisciplinario, 1ª ed., pp. 271–285)', editorial: 'Polemos', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Mangone, C. A.', titulo: 'Enfermedad de Alzheimer (en C. A. Mangone et al., Eds., Demencia. Enfoque multidisciplinario, 1ª ed., pp. 287–311)', editorial: 'Polemos', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Allegri, R., Harris, P. y Drake, M.', titulo: 'Evaluación Neuropsicológica (en P. Quiroga y G. Rohde, Eds., Psicogeriatría. Bases conceptuales. Clínica y Terapéutica Integral)', editorial: 'Soc. Neurol. Psiq. Neuroc.', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Grupo de trabajo de Neuropsicología Clínica (SNA)', titulo: 'El "Mini Mental State Examination" en la Argentina: Instrucciones para su administración (Revista Neurológica Argentina, 24, pp. 31–35)', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },
          { autor: 'Grupo de trabajo de Neuropsicología Clínica (SNA)', titulo: 'La escala de evaluación de enfermedad de Alzheimer en la Argentina: instrucciones para su administración (Revista Neurológica Argentina, 24(3), pp. 139–145)', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 10 · Demencia' },

          // Complementaria (Recomendada y Consulta General)
          { autor: 'Estévez González, A., García-Sánchez, C. y Barraquer-Bordas, L.', titulo: 'Los lóbulos frontales: el cerebro ejecutivo (Revista de Neurología, 31(6), pp. 566–577)', año: '2000', tipo: 'Complementaria' },
          { autor: 'Politis, D. G.', titulo: 'Modelo de la Neuropsicología Cognitiva para Praxias (Rothi, Ochipa y Heilman) (Ficha de Cátedra)', tipo: 'Complementaria' },
          { autor: 'Butman, J.', titulo: 'La Cognición Social y la Corteza Cerebral (Revista de Neurología Argentina, 26, pp. 117–122)', año: '2001', tipo: 'Complementaria' },
          { autor: 'Heilman, K. M. y Valenstein, E.', titulo: 'Clinical Neuropsychology (4th ed.)', editorial: 'Oxford University Press', año: '2003', tipo: 'Complementaria' },
          { autor: 'Gazzaniga, M. S., Ivry, R. B. y Mangun, F. R.', titulo: 'Cognitive Neuroscience (2nd ed.)', editorial: 'Norton', año: '2002', tipo: 'Complementaria' },
          { autor: 'Goodglass, H. y Damasio, A. R.', titulo: 'Handbook of Neuropsychology (2nd ed.)', editorial: 'Elsevier', año: '1989', tipo: 'Complementaria' },
          { autor: 'Lezak, M. D. et al.', titulo: 'Neuropsychological assessment (5th ed.)', editorial: 'Oxford University Press', año: '2012', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Teoría y Técnica de la Clínica Sistémica (Cód. 158)
  {
    id: 'clinica-sistemica',
    nombre: 'Teoría y Técnica de la Clínica Sistémica',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Clínica del Ciclo de Formación Profesional que introduce el paradigma de la comunicación, la complejidad y los modelos sistémicos-cognitivos-conductuales aplicados a individuos, parejas, familias y organizaciones. Entiende los problemas humanos como emergentes de las interacciones, el lenguaje y los sistemas de creencias, orientando el diagnóstico y la intervención hacia los recursos, el cambio y la calidad de vida.',
    objetivos: [
      'Conocer y reflexionar sobre los fundamentos epistemológicos y conceptuales del pensamiento sistémico y la perspectiva de la complejidad.',
      'Articular el paradigma sistémico con la psicología clínica en general y con la teoría y técnica de la clínica sistémica en particular.',
      'Integrar herramientas de entrevista y organizadores clínicos para formular un diagnóstico sistémico (de circuito y de estructura familiar) y diseñar estrategias de tratamiento.',
      'Conocer las aplicaciones del modelo sistémico a tratamientos específicos, protocolos basados en evidencia y problemáticas contemporáneas en individuos, parejas, familias y redes.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 158)',
        titular: 'Valeria Wittner',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=158&anio=2026&cuatrimestre=2',
        enfoque: 'Se posiciona desde el constructivismo, el construccionismo social y la psicología de la salud —evitando descripciones centradas en el déficit— para indagar cómo se organizan y significan el contexto interpersonal, las conductas y los sistemas de creencias actuales de los consultantes. Recorre seis unidades que van desde los fundamentos de la Teoría General de los Sistemas, la Cibernética y la Teoría de la Comunicación Humana (Gregory Bateson, Paul Watzlawick, Martín Wainstein, Valeria Wittner) hasta la entrevista clínica, el diagnóstico sistémico (genogramas, ciclo vital, alianza terapéutica, estrés y psicopatología relacional), las estrategias de intervención (terapia breve centrada en soluciones, modelos estratégicos, estructurales, narrativos, ericksonianos y psicodrama), el entrenamiento y el self del terapeuta (Jay Haley, Cámara Gesell, supervisión) y aplicaciones clínicas específicas (adolescencia, TEA, conductas disruptivas, familias multiproblemáticas, ansiedad, depresión, trastornos de personalidad, telepsicología y contextos de encierro). Se dicta en 1° y 2° cuatrimestre con teóricos y un programa de 15 Trabajos Prácticos concebidos como entrenamiento operativo con entrevistas simuladas, role playing, videos de películas y sesiones reales, y trabajo en equipo terapéutico. Además, promueve Prácticas Profesionales Supervisadas optativas tutoradas por docentes de la cátedra en la Fundación Gregory Bateson, la Asociación de Psicoterapia Sistémica de Buenos Aires (ASIBA) y la Secretaría de Niñez y Adolescencia de Vicente López.',
        evaluacion: 'Se rinden dos exámenes parciales domiciliarios (que integran y aplican los contenidos teóricos y prácticos a situaciones cotidianas o de la práctica profesional, pudiendo servir de base para la tesis de grado); en caso de confección grupal se califica individualmente mediante informe personal. Para cada parcial domiciliario es requisito obligatorio aprobar un coloquio oral presencial en la fecha de entrega. Promoción sin examen final: 75% de asistencia obligatoria a trabajos prácticos y teóricos y calificación mínima de 7 puntos en cada una de las dos instancias de evaluación. Promoción con examen final: 75% de asistencia obligatoria a prácticos y teóricos y calificación mínima de 4 puntos en cada evaluación parcial (debiendo rendir examen final si no se alcanza 7 en alguna o ambas instancias).',
        bibliografia: [
          // Unidad I · Pensamiento sistémico
          { autor: 'Cátedra de Clínica Sistémica', titulo: 'Glosario de Autores (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Unidad I · Pensamiento sistémico' },
          { autor: 'Watzlawick, P., Beavin, J. y Jackson, D.', titulo: 'Teoría de la comunicación humana (Cap. 1)', editorial: 'Herder', año: '1967', tipo: 'Obligatoria', unidad: 'Unidad I · Pensamiento sistémico' },
          { autor: 'Wittner, V.', titulo: 'Psicología y Complejidad (Selección de capítulos)', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad I · Pensamiento sistémico' },

          // Unidad II · Entrevista en Psicología Clínica
          { autor: 'Midori Hanna, S. y Brown, J. H.', titulo: 'La práctica de la terapia de familia. Elementos claves en diferentes modelos', editorial: 'Desclée De Brouwer', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad II · Entrevista en psicología clínica' },
          { autor: 'Wittner, V.', titulo: 'El contexto de la Psicología Clínica actual (Selección de capítulos)', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad II · Entrevista en psicología clínica' },

          // Unidad III · Diagnóstico en Psicología Clínica Sistémica
          { autor: 'Corbella, S. y Botella, L.', titulo: 'La alianza terapéutica: historia, investigación y evaluación (Anales de Psicología, 19(2), pp. 205–221)', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad III · Diagnóstico en psicología clínica sistémica' },
          { autor: 'Linares, J. L. y Soriano, J.', titulo: 'Pasos hacia una psicopatología relacional (Revista Mexicana de Investigación en Psicología, 5(2), pp. 119–146)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad III · Diagnóstico en psicología clínica sistémica' },
          { autor: 'Sale, S.', titulo: 'Familia y Ciclo Vital Familiar (en M. Wainstein, Escritos de Psicología Social, pp. 101–126)', editorial: 'JCE Ediciones', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad III · Diagnóstico en psicología clínica sistémica' },
          { autor: 'Wainstein, M.', titulo: 'Intervenciones para el cambio', editorial: 'JCE Ediciones', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad III · Diagnóstico en psicología clínica sistémica' },
          { autor: 'Wittner, V.', titulo: 'El contexto de la Psicología Clínica actual (Selección de capítulos)', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad III · Diagnóstico en psicología clínica sistémica' },

          // Unidad IV · Estrategias de Tratamiento e Intervenciones
          { autor: 'Beyebach, M.', titulo: 'Terapia breve centrada en soluciones (en A. Moreno, Manual de terapia sistémica. Principios y herramientas de intervención)', editorial: 'Desclée De Brouwer', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad IV · Estrategias de tratamiento e intervenciones' },
          { autor: 'Wainstein, M.', titulo: 'Intervenciones para el cambio', editorial: 'JCE Ediciones', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad IV · Estrategias de tratamiento e intervenciones' },
          { autor: 'Wainstein, M. y Wittner, V.', titulo: '¿Qué es una familia? (en M. Wainstein, Escritos de Psicología Social, pp. 93–100)', editorial: 'JCE Ediciones', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad IV · Estrategias de tratamiento e intervenciones' },
          { autor: 'Wittner, V.', titulo: 'El contexto de la Psicología Clínica actual (Selección de capítulos)', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad IV · Estrategias de tratamiento e intervenciones' },

          // Unidad V · El entrenamiento del Terapeuta en terapias breves
          { autor: 'Haley, J.', titulo: 'Aprender y enseñar psicoterapia (Selección de capítulos · orig. 1997)', editorial: 'Amorrortu', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad V · El entrenamiento del terapeuta en terapias breves' },
          { autor: 'Szmulewicz, T.', titulo: 'La persona del terapeuta: eje fundamental de todo proceso terapéutico (Revista Chilena de Neuropsiquiatría, 51(1), pp. 61–69)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad V · El entrenamiento del terapeuta en terapias breves' },
          { autor: 'Wittner, V.', titulo: 'El contexto de la Psicología Clínica actual (Selección de capítulos)', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad V · El entrenamiento del terapeuta en terapias breves' },

          // Unidad VI · Aplicaciones del pensamiento sistémico a la clínica
          { autor: 'Castiñeira, P.', titulo: 'Terapia Familiar en la adolescencia', editorial: 'Ed. Fundación IGB', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Caviglia, F. y Salem Martínez, T.', titulo: 'La epistemología sistémica en el Trastorno del Espectro Autista: Una revisión teórica de los aportes de la Terapia Familiar (Sistemas Familiares y Otros Sistemas Humanos, 36(1), pp. 112–128)', editorial: 'ASIBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Ceresato, F. A. y Rosado Pacherres, R. A.', titulo: 'Estrategias para estudiar y trabajar en jóvenes universitarios durante el aislamiento social preventivo obligatorio. Desde una mirada sistémica (XII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Constantino, I.', titulo: 'El trabajo en psicoterapia con problemáticas del ciclo vital: 20–30', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Constantino, I. D.', titulo: 'Orientación a padres con hijos adolescentes. El desarrollo de la autonomía desde un abordaje virtual (XIV Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Constantino, I. D.', titulo: 'Tratamiento de adolescentes con desregulación emocional. El uso de la telepsicología como herramienta de trabajo clínico durante la pandemia (Sistemas Familiares y Otros Sistemas Humanos, 37(1), pp. 9–23)', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Constantino, I. D.', titulo: 'Efectos de la pandemia en la regulación emocional de los adolescentes y sus familias. Abordajes desde la terapia familiar sistémica (XIII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Rosado Pacherres, R.', titulo: 'Enfoque centrado en la Familia en miembros con condiciones del espectro autista. Aportes desde la Psicoterapia sistémica', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Rosado Pacherres, R.', titulo: 'Elementos de Terapia Multisistémica para niños y adolescentes que presentan conductas disruptivas', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Rosado Pacherres, R.', titulo: 'El abordaje familiar desde modelos Contextuales de trabajo para familias con miembros con condiciones del espectro autista', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Rosado Pacherres, R.', titulo: 'La alianza terapéutica en la intervención psicológica sistémica para fomentar conductas prosociales en familias con niños con conductas disruptivas', editorial: 'Ed. Fundación IGB', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Rosado Pacherres, R.', titulo: 'Enfoque centrado en la familia en miembros con condiciones del espectro autista, aportes desde la psicoterapia sistémica (XII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Sale, S.', titulo: 'Duelo de mascotas y animales de compañía (Revista Intersecciones N° 47)', editorial: 'Facultad de Psicología, UBA', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wainstein, M. y Wittner, V.', titulo: 'El concepto de familia multiproblemática y la medición de su funcionalidad/disfuncionalidad (Anuario de Investigaciones, Vol. XXIV, pp. 193–198)', editorial: 'Facultad de Psicología, UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wainstein, M. y Wittner, V.', titulo: 'Evaluación de una guía de intervenciones para el tratamiento del Trastorno de Angustia (VII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wainstein, M. y Wittner, V.', titulo: 'Terapia sistémica de pareja en depresión moderada (VI Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wainstein, M. y Wittner, V.', titulo: 'Aplicación de un modelo de resolución de problemas y desarrollo de habilidades sociales en parejas jóvenes que consultan por dificultades para afrontar el primer hijo (XIV Jornadas de Investigación)', editorial: 'Facultad de Psicología, UBA', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wainstein, M., Wittner, V. y Barutta, P.', titulo: 'Trastornos de la personalidad: una discusión desde la psicología social construccionista (en A. Trímboli et al., Comps., Lecturas de la memoria. Ciencia, clínica y política)', editorial: 'AASM', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Walsh, S. y Petetta Goñi, S. P.', titulo: 'Abordajes en terapia familiar en el trastorno de Ansiedad en niños. Ejemplo de caso clínico (XII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wittner, V.', titulo: 'Salud mental entre rejas. Un enfoque psicosocial y de género', editorial: 'JCE Ediciones', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wittner, V. y Traverso, G.', titulo: 'Exploración del significado atribuido a la experiencia de estar detenida: percepción de los efectos de vivir en la cárcel (VII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },
          { autor: 'Wittner, V. y Traverso, G.', titulo: 'Exploración del significado atribuido a la experiencia de estar detenida en mujeres que han estado privadas de su libertad: percepción de los efectos de vivir en la cárcel (VI Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad VI · Aplicaciones del pensamiento sistémico a la clínica' },

          // Complementaria destacada (de Profundización y General Recomendada)
          { autor: 'Bateson, G.', titulo: 'Las categorías lógicas del aprendizaje y la comunicación / La cibernética del “sí mismo” (self) (en Pasos hacia una Ecología de la Mente, pp. 309–368 · orig. 1972)', editorial: 'Lohlé-Lumen', año: '1998', tipo: 'Complementaria' },
          { autor: 'Bertalanffy, L. von', titulo: 'Teoría general de los sistemas (orig. 1968)', editorial: 'Fondo de Cultura Económica', año: '1992', tipo: 'Complementaria' },
          { autor: 'Minuchin, S.', titulo: 'Familias y Terapia Familiar (9ª ed. · orig. 1974)', editorial: 'Gedisa', año: '2005', tipo: 'Complementaria' },
          { autor: 'Fisch, R., Weakland, J. H. y Segal, L.', titulo: 'La táctica del cambio (1ª ed.)', editorial: 'Herder', año: '1984', tipo: 'Complementaria' },
          { autor: 'De Shazer, S.', titulo: 'Claves para una solución en terapias breves', editorial: 'Paidós', año: '1991', tipo: 'Complementaria' },
          { autor: 'Boscolo, L. et al.', titulo: 'Paradoja y contra paradoja', editorial: 'Paidós', año: '1991', tipo: 'Complementaria' },
          { autor: 'White, M. y Epston, D.', titulo: 'Guías para una Terapia Familiar Sistémica', editorial: 'Gedisa', año: '1994', tipo: 'Complementaria' },
          { autor: 'Berger, P. y Luckmann, T.', titulo: 'La construcción social de la realidad', editorial: 'Amorrortu', año: '1986', tipo: 'Complementaria' },
          { autor: 'Maturana, H. y Varela, F.', titulo: 'El árbol del conocimiento', editorial: 'Editorial Universitaria', año: '1986', tipo: 'Complementaria' },
          { autor: 'Watzlawick, P.', titulo: 'El Lenguaje del Cambio', editorial: 'Herder', año: '1986', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Psicofarmacología (Cód. 616)
  {
    id: 'psicofarmacologia',
    nombre: 'Psicofarmacología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional que provee los conocimientos esenciales de psicofarmacología básica y aplicada necesarios para el accionar interdisciplinario del psicólogo en los campos clínico, laboral y forense. Aborda la psicofarmacología en su doble vertiente biopsicopatológica y clínica, integrando los avances de las neurociencias y las prácticas basadas en la evidencia con los tratamientos psicoterapéuticos.',
    objetivos: [
      'Analizar de manera crítica y reflexiva los conceptos generales, la clasificación y los mecanismos de acción de los principales grupos de psicofármacos utilizados en los trastornos mentales.',
      'Evaluar en qué situaciones clínicas resulta pertinente efectuar una interconsulta para una eventual intervención psicofarmacológica con enfoque interdisciplinario.',
      'Distinguir con precisión entre síntomas psicopatológicos y síntomas o efectos adversos inducidos por la acción de psicofármacos.',
      'Integrar el conocimiento psicofarmacológico con las estrategias de psicoterapia para comprender su acción conjunta en tratamientos combinados.',
      'Desarrollar un lenguaje clínico operativo que facilite la interconsulta, la atención en emergencias y la colaboración en equipos interdisciplinarios de salud mental.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 616)',
        titular: 'Silvia Leonor Herlyn',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=616&anio=2026&cuatrimestre=2',
        enfoque: 'Construye su marco conceptual a partir de las Neurociencias, la Psicofarmacología y la Psicopatología en apertura hacia la clínica, concibiendo a la Psicofarmacología desde una triple visión: biopsicológica (en el seno de las neurociencias), farmacológica especializada (interacción de drogas con el Sistema Nervioso Central) y clínica terapéutica (fundada en evidencia científica y efectividad clínica). Distingue cuidadosamente entre droga (principio activo), fármaco (producto farmacotécnico) y medicamento (entidad compleja que integra señal química molecular, canal relacional de expectativas y símbolo social), inscribiendo el acto de medicar en un proceso terapéutico global. Organiza sus nueve unidades temáticas (UT1 a UT9) en tres bloques progresivos: Bloque I (bases farmacocinéticas, farmacodinámicas y neurotransmisión), Bloque II (grandes grupos: ansiolíticos, antipsicóticos y antiparkinsonianos, antidepresivos —incluyendo esketamina— y antirrecurrenciales o anticíclicos) y Bloque III (psicofarmacología en etapas evolutivas, cuadros específicos como pánico, TOC, sueño, trastornos alimentarios y TLP, trastornos neurocognitivos y epilepsias, adicciones, y perspectivas contemporáneas: violencia, impacto sanitario post-COVID-19, bioética, uso racional y Agenda 2030). Se dicta en 1° y 2° cuatrimestre (adaptado a modalidad presencial, virtual o mixta) mediante clases teóricas y 12 trabajos prácticos (2 en Bloque I, 4 en Bloque II y 6 en Bloque III) basados en Técnica de Taller, análisis de casos clínicos y discusión de videos. Dada la especificidad del campo para psicólogos, la cátedra elabora guías de estudio, fichas y videos propios en el Campus Virtual complementados por un corpus actualizado de textos de consulta de referencia internacional y nacional (Stephen Stahl, Silvia Herlyn et al., Goodman & Gilman, Julio Moizeszowicz, DSM-5-TR y CIE-11).',
        evaluacion: 'Se rinden dos evaluaciones parciales individuales y escritas: la primera al promediar el curso (Bloques I y II, UT1–UT4) y la segunda al finalizarlo (Bloque III, UT5–UT9). Promoción sin examen final: 75% de asistencia a las actividades obligatorias y calificación mínima de 7 puntos en cada evaluación parcial. Quienes obtengan un puntaje entre 4 y 6,99 puntos regularizan la materia y rinden examen final (sin recuperatorio para promocionar). En caso de aplazo o ausencia se ofrece una instancia de recuperación.',
        bibliografia: [
          // Material obligatorio elaborado por la Cátedra (Bloques I, II y III · UT1–UT9)
          { autor: 'Cátedra de Psicofarmacología', titulo: 'Fichas de Cátedra y guías de estudio (Bloques I, II y III · UT1–UT9)', editorial: 'Facultad de Psicología, UBA', tipo: 'Obligatoria', unidad: 'Bloques I, II y III · Material de estudio de la Cátedra (UT1–UT9)' },
          { autor: 'Cátedra de Psicofarmacología', titulo: 'Videos de Cátedra (Campus Virtual)', editorial: 'Facultad de Psicología, UBA', tipo: 'Obligatoria', unidad: 'Bloques I, II y III · Material de estudio de la Cátedra (UT1–UT9)' },

          // Complementaria destacada (Bibliografía de consulta y ampliación del programa)
          { autor: 'Herlyn, S., Seidmann, S., Ferrali, J. y Lahitou, D.', titulo: 'Depresiones. Historia, psicopatología y tratamiento', editorial: 'Teseo', año: '2025', tipo: 'Complementaria' },
          { autor: 'Stahl, S.', titulo: 'Psicofarmacología esencial de Stahl (5ª ed.)', editorial: 'Aula Médica', año: '2023', tipo: 'Complementaria' },
          { autor: 'American Psychiatric Association', titulo: 'Manual diagnóstico y estadístico de los trastornos mentales. DSM-5-TR', editorial: 'Editorial Médica Panamericana', año: '2022', tipo: 'Complementaria' },
          { autor: 'Goldberg, J. y Stahl, S.', titulo: 'Practical Psychopharmacology. Translating findings from evidence-based trials to Real World Clinical practice', editorial: 'Cambridge University Press', año: '2021', tipo: 'Complementaria' },
          { autor: 'Brunton, L.', titulo: 'Goodman & Gilman: Las bases farmacológicas de la terapéutica (13ª ed.)', editorial: 'McGraw-Hill Interamericana', año: '2019', tipo: 'Complementaria' },
          { autor: 'Organización Mundial de la Salud', titulo: 'Clasificación Internacional de Enfermedades, 11.ª revisión (CIE-11)', año: '2019', tipo: 'Complementaria' },
          { autor: 'De Oliveira, I., Schwartz, T. y Stahl, S.', titulo: 'Integrating Psychotherapy and Psychopharmacology. A Handbook for Clinicians', editorial: 'Routledge', año: '2014', tipo: 'Complementaria' },
          { autor: 'Moizeszowicz, J.', titulo: 'Psicofarmacología psicodinámica IV. Actualización 2009', editorial: 'Ed. Roche', año: '2009', tipo: 'Complementaria' },
          { autor: 'Moizeszowicz, J. y Moizeszowicz, M.', titulo: 'Psicofarmacología y Territorio Freudiano', editorial: 'Paidós', año: '2000', tipo: 'Complementaria' },
          { autor: 'Kaplan, H. y Sadock, B.', titulo: 'Sinopsis de Psiquiatría. Ciencias de la conducta. Psiquiatría clínica (10ª ed.)', editorial: 'Lippincott Williams & Wilkins', año: '2009', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 6. Diagnóstico y Abordaje de las Crisis Infanto Juveniles (Cód. 635)
  {
    id: 'crisis-infanto-juveniles',
    nombre: 'Diagnóstico y Abordaje de las Crisis Infanto Juveniles',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Clínica del Ciclo de Formación Profesional centrada en el diagnóstico y abordaje psicoanalítico de las crisis esperables e impredecibles durante la infancia y la adolescencia. Articula la lógica del significante, la posición ética del practicante y una interrogación epistemológica crítica para operar sobre los momentos críticos diferenciándolos de cuadros psicopatológicos consolidados y de la urgencia.',
    objetivos: [
      'Comprender y evaluar las crisis infanto-juveniles —tanto en sus desarrollos esperables como impredecibles— para orientar intervenciones clínicas eficaces.',
      'Reconocer las problemáticas clínicas que se presentan en niños y adolescentes a la luz de las características esperables de cada momento etario.',
      'Diferenciar la noción de crisis de la de urgencia y del cuadro psicopatológico consolidado, ponderando el malestar y el valor pronóstico de cada presentación.',
      'Apreciar el uso ético del diagnóstico como parte intrínseca del abordaje clínico en transferencia.',
      'Reflexionar críticamente sobre la posición del analista en el acto clínico y sobre la premisa de “obstaculizar el obstáculo” en la práctica con niños, jóvenes e instituciones.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 635)',
        titular: 'María Eugenia Saavedra',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=635&anio=2026&cuatrimestre=2',
        enfoque: 'Anclada centralmente en el psicoanálisis de orientación freudiana y lacaniana (Sigmund Freud, Jacques Lacan, Jacques-Alain Miller, Éric Laurent, Oscar Masotta, Massimo Recalcati, Ana Ruth Najles) junto a aportes de Donald Winnicott y producciones de la propia cátedra (María Eugenia Saavedra, Ricardo Ojeda y equipo), incorpora un fuerte eje epistemológico y sociohistórico (Gaston Bachelard, Georges Canguilhem, Michel Foucault, Umberto Eco, Jean Clavreul, Zygmunt Bauman) para articular saberes sin caer en el eclecticismo. Examina la tensión entre diacronía y sincronía, tiempo cronológico y tiempo lógico, normalidad, patología y desarrollos esperables, orientando al practicante en la clínica de motivo, pedido y demanda, la supervisión y el lugar del analista. Sus siete unidades temáticas recorren los fundamentos epistemológicos y la clínica significante de las crisis, las crisis de la primera infancia (alimentación, control de esfínteres, sueño, juego, lenguaje), la segunda infancia y la norma escolar, las transformaciones puberales y los trastornos de la imagen corporal (anorexia y bulimia), la exogamia adolescente, impulsiones, tendencia antisocial y consumos problemáticos, y el papel de las instituciones sociales, hospitalizaciones, judicialización, consumismo y redes sociales como facilitadores de crisis. Se dicta únicamente en el 2° cuatrimestre con una clase teórica semanal (que incluye invitados practicantes de distintos dispositivos clínicos públicos y privados de CABA y alrededores) y una clase semanal de Trabajos Prácticos (15 encuentros) centrada en lectura de textos y análisis de viñetas clínicas. Además ofrece una actividad optativa de práctica en un dispositivo clínico en instituciones públicas o privadas con convenio vigente.',
        evaluacion: 'Se rinden dos evaluaciones parciales escritas obligatorias que evalúan información, elaboración y articulación teórico-clínica: el primer parcial en el 7° práctico y/o teórico, y el segundo en la penúltima clase (Práctico 14 y/o teórico). Solo puede recuperarse una de las dos instancias parciales por aplazo o ausencia debidamente justificada, en la última clase del cuatrimestre (Práctico 15). Promoción sin examen final: calificación mínima de 7 puntos en cada evaluación obligatoria y 75% de asistencia a cada actividad obligatoria. Régimen con examen final: calificación mínima de 4 puntos en cada evaluación obligatoria y 75% de asistencia a cada actividad obligatoria.',
        bibliografia: [
          // Unidades Temáticas 1 y 2
          { autor: 'Ajuriaguerra, J. y Marcelli, D.', titulo: 'Manual de Psicopatología del niño (Cap. V: Psicopatología de las conductas motoras)', editorial: 'Masson', año: '1987', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Bachelard, G.', titulo: 'La formación del espíritu científico (Caps. I, II, III, V y XII · orig. 1948)', editorial: 'Siglo XXI', año: '2007', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Bercherie, P.', titulo: 'Los fundamentos de la clínica: Historia y estructura del saber psiquiátrico (Introducción)', editorial: 'Manantial', año: '1986', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Braunstein, N. (Ed.)', titulo: 'Psicología, ideología y ciencia (Caps. 5 y 6)', editorial: 'Siglo XXI', año: '1975', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Canguilhem, G.', titulo: 'Lo normal y lo patológico (La historia epistemológica de Georges Canguilhem; Caps. II y III · orig. 1978)', editorial: 'Siglo XXI', año: '2009', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Clavreul, J.', titulo: 'El Orden Médico (Caps. 12, 13 y 18 · orig. 1978)', editorial: 'Argot', año: '1983', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Eco, U.', titulo: 'Semiótica y filosofía del lenguaje (Introducción, Caps. 1, 12, 13 y 14)', editorial: 'Lumen', año: '1990', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Ferreyra, N.', titulo: 'La dimensión clínica del análisis (Cap. 1: La dimensión clínica del análisis y su efectividad)', editorial: 'Kliné', año: '1997', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Gariglio, N. B. et al.', titulo: 'Psicoanálisis de los derechos de las personas', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Lacan, J.', titulo: 'Escritos 1 (orig. 1966)', editorial: 'Siglo XXI', año: '1998', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Lacan, J.', titulo: 'Escritos II (orig. 1966)', editorial: 'Siglo XXI', año: '1985', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Lacan, J.', titulo: 'El Seminario de Jacques Lacan (orig. 1952–1979)', editorial: 'Paidós', año: '2013', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Miller, J.-A.', titulo: 'Introducción al método psicoanalítico', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Monod, J.', titulo: 'El azar y la necesidad (Caps. Evolución; El reino y las tinieblas · orig. 1970)', editorial: 'Tusquets', año: '2016', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Rubistein, A.', titulo: 'Algunas cuestiones relativas al diagnóstico en psicoanálisis (Revista de Psicoanálisis, I, pp. 119–127)', editorial: 'Facultad de Psicología, UBA', año: '1999', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Ruse, M.', titulo: 'Evolución y Progreso: crónica de dos conceptos (en J. Wagensberg y J. Agusti, Eds., El progreso: un concepto acabado o emergente, pp. 67–106)', editorial: 'Tusquets', año: '1998', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Saavedra, M. E.', titulo: 'Orientación para los casos clínicos: Motivo, Pedido y Demanda (en M. E. Saavedra, Comp., Diagnóstico y Abordaje de las Crisis Infanto-juveniles)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Saavedra, M. E. y Ojeda, R. A.', titulo: 'Crisis y urgencia (Partes 1 y 2) (en M. E. Saavedra, Comp., Diagnóstico y Abordaje de las Crisis Infanto-juveniles)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Saavedra, M. E. et al.', titulo: 'El dispositivo de la supervisión y su práctica. Conversación (en M. E. Saavedra, Comp., Diagnóstico y Abordaje de las Crisis Infanto-juveniles)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },
          { autor: 'Simpson, G.', titulo: 'El Sentido de la Evolución (Cap. El concepto de progreso en la evolución)', editorial: 'Eudeba', año: '1966', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 1 y 2 · Epistemología y clínica significante de las crisis infanto-juveniles' },

          // Unidad Temática 3
          { autor: 'Ajuriaguerra, J. y Marcelli, D.', titulo: 'Manual de Psicopatología del niño (Caps. VI, VII, VIII, IX, Trastornos del comportamiento y XI)', editorial: 'Masson', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Alemán, J.', titulo: 'Impresiones sobre el niño freudiano (Dispar, 2, pp. 78–81)', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Azcoaga, J.', titulo: 'Los Retardos del Lenguaje en el Niño (Cap. 2: Ontogenia del lenguaje)', editorial: 'Paidós Ibérica', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Benveniste, E.', titulo: 'Problemas de Lingüística General (Cap. Comunicación animal y lenguaje humano)', editorial: 'Siglo XXI', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Freud, S.', titulo: 'La organización genital infantil (Obras Completas, Vol. XIX, pp. 141–150 · orig. 1923)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Freud, S.', titulo: 'El sepultamiento del complejo de Edipo (Obras Completas, Vol. XIX, pp. 177–188 · orig. 1924)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Freud, S.', titulo: 'Algunas consecuencias psíquicas de la diferencia anatómica entre los sexos (Obras Completas, Vol. XIX, pp. 259–276 · orig. 1925)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Freud, S.', titulo: 'Tres ensayos de teoría sexual (Obras Completas, Vol. VII, pp. 109–224 · orig. 1905)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Freud, S.', titulo: 'Sobre la sexualidad femenina (Obras Completas, Vol. XXI, pp. 223–244 · orig. 1931)', editorial: 'Amorrortu', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Jakobson, R.', titulo: 'Lenguaje Infantil y Afasia (Cap. I: La evolución fónica del lenguaje infantil y de la afasia como problema lingüístico)', editorial: 'Ayuso', año: '1974', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Lacan, J.', titulo: 'El estadio del espejo como formador de la función del Yo (Je) tal como se nos revela en la experiencia psicoanalítica (en Escritos, Vol. I, pp. 99–106 · orig. 1966)', editorial: 'Siglo XXI', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Lacan, J.', titulo: 'Dos notas sobre el niño (en Intervenciones y textos, Vol. 2, pp. 55–57 · orig. 1988)', editorial: 'Manantial', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Laurent, E.', titulo: 'Hay un fin de análisis para los niños', editorial: 'Colección Diva', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Estructuras elementales del parentesco (orig. 1969)', editorial: 'Paidós Ibérica', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Masotta, O.', titulo: 'Ensayos Lacanianos (Cap. Edipo, castración, perversión)', editorial: 'Anagrama', año: '1976', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Masotta, O.', titulo: 'El modelo pulsional', editorial: 'Catálogos', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Masotta, O.', titulo: 'Introducción a la lectura de Jacques Lacan', editorial: 'Corregidor', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Najles, A. R.', titulo: 'Una política del psicoanálisis con niños', editorial: 'Plural', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Najles, A. R.', titulo: 'El niño globalizado: Segregación y violencia', editorial: 'Plural', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Saavedra, M. E.', titulo: 'Materiales clínicos: Caso J. Puntualizaciones en el tratamiento con un niño (Segundas Jornadas Psicoanalíticas de Presentaciones Clínicas, Colegio de Psicólogos Distrito XV, pp. 48–51)', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Saavedra, M. E. y Ojeda, R. A.', titulo: 'Psicoanálisis y Ciclo Vital. Volumen I. Aportes para la clínica psicoanalítica de la época', editorial: 'Ricardo Vergara', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Saavedra, M. E. et al.', titulo: 'La incidencia de la época actual en la precarización de la subjetividad. Un aporte desde el psicoanálisis a la clínica con niños (Anuario de Investigaciones, Vol. XXIV, pp. 203–206)', editorial: 'Facultad de Psicología, UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },
          { autor: 'Saavedra, M. E. et al.', titulo: 'La función del juego en la construcción de recursos subjetivos en la infancia. Una contribución desde la teoría psicoanalítica (Anuario de Investigaciones, Vol. XXV, pp. 261–265)', editorial: 'Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad Temática 3 · Las crisis en la primera infancia' },

          // Unidad Temática 4
          { autor: 'Ajuriaguerra, J. y Marcelli, D.', titulo: 'Manual de Psicopatología del niño (Cap. XXIII: El niño y la escuela)', editorial: 'Masson', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Camporero, C. et al.', titulo: 'El fracaso escolar en el discurso analítico (en M. Berkoff, A. Dumas y S. Golder, Comps., Sexuación y otras investigaciones, pp. 119–126)', editorial: 'Pequeño Hans / Tres Américas', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Freud, S.', titulo: 'Sobre la psicología del colegial (Obras Completas, Vol. XIII, pp. 243–248 · orig. 1914)', editorial: 'Amorrortu', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Lefort, R. y Lefort, R.', titulo: 'Diálogos sobre clínica de la infancia', editorial: 'Paraíso', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Levis, D.', titulo: 'Los videojuegos, un fenómeno de masas (Cap. Qué impacto produce sobre la infancia y la juventud la industria más próspera del sistema audiovisual)', editorial: 'Paidós Ibérica', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Miller, J.-A.', titulo: 'El niño entre la mujer y la madre (Colloque L’enfant entre la femme et la mère · Virtualia)', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Saavedra, M. E. y Ojeda, R. A.', titulo: 'Psicoanálisis y Ciclo Vital. Volumen I. Aportes para la clínica psicoanalítica de la época', editorial: 'Ricardo Vergara', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Saavedra, M. E. et al.', titulo: 'Las implicancias del juego para el período de latencia (Anuario de Investigaciones, Vol. XXVI, pp. 289–293)', editorial: 'Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Saavedra, M. E. et al.', titulo: 'El quehacer del psicoanalista en el equipo de orientación escolar (Conversación y Ejemplo clínico) (en M. E. Saavedra, Comp., Diagnóstico y Abordaje de las Crisis Infanto-juveniles)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Silvestre, M.', titulo: 'Mañana el Psicoanálisis (Cap. La neurosis infantil según Freud)', editorial: 'Manantial', año: '1983', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Widlöcher, D.', titulo: 'Los Dibujos de los Niños (Introducción, Caps. 3 y 4)', editorial: 'Herder', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },
          { autor: 'Winnicott, D. W.', titulo: 'Realidad y Juego (Caps. 1, 2 y 4 · orig. 1971)', editorial: 'Gedisa', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad Temática 4 · La crisis en la segunda infancia y la norma social' },

          // Unidades Temáticas 5 y 6
          { autor: 'Delgado, O.', titulo: 'El lugar del analista en la dirección de la cura: el goce y el cuerpo', editorial: 'Grama', año: '2006', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Erikson, E.', titulo: 'Identidad, Juventud y Crisis', editorial: 'Paidós', año: '1974', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Firpo, S. M. et al.', titulo: 'Clínica psicoanalítica con adolescentes (Primera parte Caps. II y III; Segunda parte Cap. I)', editorial: 'Homo Sapiens', año: '2000', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Tres ensayos de teoría sexual. Las metamorfosis de la pubertad (Obras Completas, Vol. VII, pp. 109–224 · orig. 1905)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Personajes psicopáticos en el escenario (Obras Completas, Vol. VII, pp. 273–282 · orig. 1942)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Conferencia 26: La teoría de la libido y el narcisismo (Obras Completas, Vol. XVI, pp. 375–391 · orig. 1916)', editorial: 'Amorrortu', año: '1994', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Introducción del narcisismo (Obras Completas, Vol. XIV, pp. 65–98 · orig. 1914)', editorial: 'Amorrortu', año: '1995', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Duelo y Melancolía (Obras Completas, Vol. XIV, pp. 235–256 · orig. 1917)', editorial: 'Amorrortu', año: '1995', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Fetichismo (Obras Completas, Vol. XXI, pp. 141–152 · orig. 1927)', editorial: 'Amorrortu', año: '2004', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Dostoievski y el Parricidio (Obras Completas, Vol. XXI, pp. 171–191 · orig. 1928)', editorial: 'Amorrortu', año: '2004', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'El Malestar en la Cultura (Obras Completas, Vol. XXI, pp. 57–140 · orig. 1930)', editorial: 'Amorrortu', año: '2004', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Sobre la más generalizada degradación de la vida amorosa (Obras Completas, Vol. XI, pp. 169–184 · orig. 1912)', editorial: 'Amorrortu', año: '2005', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Freud, S.', titulo: 'Tótem y Tabú (Obras Completas, Vol. XIII, pp. 1–164 · orig. 1913)', editorial: 'Amorrortu', año: '2008', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Jerusalinsky, A. et al.', titulo: 'Psicoanálisis en problemas del desarrollo infantil. Una clínica transdisciplinaria (Cap. 3: Desarrollo: Lugar y tiempo del organismo vs. lugar y tiempo del sujeto)', editorial: 'Nueva Visión', año: '1988', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Lauru, D.', titulo: 'La locura adolescente', editorial: 'Nueva Visión', año: '2005', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Mannoni, M.', titulo: 'El niño, su “enfermedad” y los otros (Prefacio y Primera parte Cap. II · orig. 1967)', editorial: 'Nueva Visión', año: '2007', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Mannoni, O.', titulo: '¿Es analizable la adolescencia? (en A. Deluz et al., Crisis de la Adolescencia, pp. 17–30)', editorial: 'Gedisa', año: '1985', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Millán, E. y Wainsztein, S.', titulo: 'Adolescencia. Una lectura psicoanalítica (Caps. I, II y VIII)', editorial: 'El Megáfono', año: '2005', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Pommier, G.', titulo: 'Transferencia y estructuras clínicas (Cap. 5: ¿Por qué la anorexia es más frecuente en las mujeres?)', editorial: 'Kliné', año: '1996', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Pommier, G.', titulo: 'Los cuerpos angélicos de la posmodernidad', editorial: 'Nueva Visión', año: '2002', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Rassial, J.-J.', titulo: 'El pasaje adolescente. De la familia al vínculo social', editorial: 'Del Serbal', año: '1999', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Recalcati, M.', titulo: 'La última cena: anorexia y bulimia', editorial: 'Mondadori', año: '1997', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Saavedra, M. E. y Ojeda, R. A.', titulo: 'Psicoanálisis y Ciclo Vital. Volumen I. Aportes para la clínica psicoanalítica de la época', editorial: 'Ricardo Vergara', año: '2017', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Sinatra, E.', titulo: 'La función toxicómana (El Caldero de la Escuela, EOL, 10, pp. 9–13)', año: '1993', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Sinatra, E.', titulo: '¿Todo sobre las drogas?', editorial: 'Grama', año: '2010', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Umérez, O.', titulo: 'Acerca de la diferencia en el amor (en D. Fleischer, Comp., Las presencias de la compulsión, pp. 49–52)', editorial: 'Grama', año: '2008', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Winnicott, D. W.', titulo: 'Deprivación y Delincuencia (Segunda parte: Naturaleza y orígenes de la tendencia antisocial · orig. 1984)', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },
          { autor: 'Winnicott, D. W.', titulo: 'Realidad y Juego (Cap. 11: Conceptos contemporáneos sobre el desarrollo adolescente · orig. 1971)', editorial: 'Gedisa', año: '2009', tipo: 'Obligatoria', unidad: 'Unidades Temáticas 5 y 6 · Transformaciones puberales, el cuerpo y la exogamia' },

          // Unidad Temática 7
          { autor: 'Bauman, Z.', titulo: 'Vida de consumo', editorial: 'Fondo de Cultura Económica', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Castro Rey, I.', titulo: 'La depresión informativa del sujeto. Esencialismo e indiferencia', editorial: 'Grama', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Esqué, X. y Brousse, M.-H.', titulo: '¿Amar al padre o al sinthome? Seminarios en Caracas', editorial: 'Grama', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Foucault, M.', titulo: 'Vigilar y Castigar', editorial: 'Siglo XXI', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Fryd, A.', titulo: 'Otra vez el padre', editorial: 'Grama', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Goldenberg, M. et al.', titulo: 'Temas de frontera entre psicoanálisis y medicina. La sorpresa en la particularidad del caso', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Howlett, M. V.', titulo: 'III Función del saber: El concepto de iniciación (Ornicar?, 2, pp. 129–148)', año: '1981', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Margulis, M. (Ed.)', titulo: 'La Juventud es más que una Palabra (Caps. Televisión e imaginarios sociales; Moda y juventud)', editorial: 'Biblos', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Laurent, E.', titulo: 'Las nuevas inscripciones del sufrimiento en el niño (en S. Goldber y E. Stoisa, Comps., Psicoanálisis con niños y adolescentes. Lo que aporta la enseñanza de Lacan, pp. 37–48)', editorial: 'Grama', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Ons, S.', titulo: 'Violencia/s', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Saavedra, M. E. y Ojeda, R. A.', titulo: 'Psicoanálisis y Ciclo Vital. Volumen I. Aportes para la clínica psicoanalítica de la época', editorial: 'Ricardo Vergara', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Saavedra, M. E. et al.', titulo: 'Las redes sociales y la construcción de recursos subjetivos en la pubertad (Intersecciones PSI, 9(31))', editorial: 'Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Saavedra, M. E., Ojeda, R. A. y Hasan, M. F.', titulo: 'Tiempos de Coronavirus. El Psicoanálisis como posibilidad de un porvenir vital (Memorias del XII Congreso Internacional de Investigación y Práctica Profesional en Psicología, Tomo 2, pp. 740–743)', editorial: 'Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Sarlo, B.', titulo: 'Escenas de la Vida Posmoderna', editorial: 'Ariel', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },
          { autor: 'Seynaheve, B.', titulo: 'La adolescencia en el siglo del objeto (en V. Coccoz, Comp., La práctica lacaniana en instituciones I, pp. 119–141)', editorial: 'Grama', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad Temática 7 · Instituciones sociales y ritualización cultural como facilitadores de crisis' },

          // Trabajos Prácticos · Textos específicos adicionales (TP 1–13)
          { autor: 'Lacan, J.', titulo: 'Seminario 1: Los escritos técnicos de Freud (Caps. I–IV: El momento de la resistencia · TP 4)', editorial: 'Paidós Ibérica', año: '1981', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },
          { autor: 'Freud, S.', titulo: 'Algunas notas adicionales a la interpretación de los sueños en su conjunto: Apartado A (Los límites de la interpretabilidad) y Apartado B (La responsabilidad moral por el contenido de los sueños) (Obras Completas, Vol. XIX, pp. 129–136 · orig. 1925 · TP 5 y 13)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },
          { autor: 'Clavreul, J.', titulo: 'El Orden Médico (Caps. 7, 11 y 12 · orig. 1978 · TP 6)', editorial: 'Argot', año: '1983', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },
          { autor: 'Saavedra, M. E.', titulo: 'Las entrevistas con los padres. Un interrogante (III Congreso Internacional de Investigación y Práctica Profesional en Psicología · TP 8)', editorial: 'Facultad de Psicología, UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },
          { autor: 'Recalcati, M.', titulo: 'Clínica del vacío. Anorexias, dependencias, psicosis (Introducción · TP 10)', editorial: 'Síntesis', año: '2003', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },
          { autor: 'Saavedra, M. E.', titulo: 'La actualidad de la práctica clínica: cuestiones que se presentan con los adolescentes y con los niños II (IV Congreso Internacional de Investigación y Práctica Profesional en Psicología · TP 12)', editorial: 'Facultad de Psicología, UBA', año: '2012', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },
          { autor: 'Freud, S.', titulo: 'Construcciones en análisis (Obras Completas, Vol. XXII, pp. 255–270 · orig. 1937 · TP 13)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Textos específicos adicionales (TP 1–13)' },

          // Complementaria destacada (de Bibliografía Optativa)
          { autor: 'Klimovsky, G. e Hidalgo, C.', titulo: 'La Inexplicable Sociedad: Cuestiones de Epistemología de las Ciencias Sociales (Caps. 1 y 11)', editorial: 'A–Z', año: '2001', tipo: 'Complementaria' },
          { autor: 'Porge, E.', titulo: 'Transmitir la clínica psicoanalítica', editorial: 'Nueva Visión', año: '2007', tipo: 'Complementaria' },
          { autor: 'Ricoeur, P.', titulo: 'Freud: una interpretación de la cultura (Libro Primero, Caps. 1, 2 y 3)', editorial: 'Siglo XXI', año: '1973', tipo: 'Complementaria' },
          { autor: 'Jerusalinsky, A.', titulo: 'Psicoanálisis del desarrollo infantil', editorial: 'Nueva Visión', año: '1988', tipo: 'Complementaria' },
          { autor: 'Piaget, J.', titulo: 'Psicología del niño (Cap. III: La función semiótica o simbólica)', editorial: 'Morata', año: '1997', tipo: 'Complementaria' },
          { autor: 'Safouan, M.', titulo: 'Estudios sobre el Edipo', editorial: 'Siglo XXI', año: '1985', tipo: 'Complementaria' },
          { autor: 'Mannoni, M.', titulo: 'La Educación Imposible', editorial: 'Siglo XXI', año: '1989', tipo: 'Complementaria' },
          { autor: 'Le Poulichet, S.', titulo: 'Toxicomanías y Psicoanálisis. Las narcosis del deseo', editorial: 'Amorrortu', año: '1996', tipo: 'Complementaria' },
          { autor: 'Maldavsky, D.', titulo: 'Teoría y clínica de los procesos tóxicos: Adicciones, afecciones psicosomáticas, epilepsias', editorial: 'Amorrortu', año: '1992', tipo: 'Complementaria' },
          { autor: 'Roudinesco, E.', titulo: 'La familia en desorden', editorial: 'Fondo de Cultura Económica', año: '2003', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 7. Clínica Psicoanalítica Cát. I (Cód. 654)
  {
    id: 'clinica-psicoanalitica-1',
    nombre: 'Clínica Psicoanalítica Cát. I',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Clínica del Ciclo de Formación Profesional que profundiza el estudio del psicoanálisis como teoría de una praxis, centrada en la lógica de la clínica bajo transferencia, la posición y ética del analista, las intervenciones analíticas y los límites del campo de lo analizable. Articula los conceptos fundamentales de Freud y Lacan con los referentes clínicos clásicos y observaciones en instituciones hospitalarias.',
    objetivos: [
      'Abordar los conceptos fundamentales (inconciente, transferencia, repetición y pulsión) que recortan y delimitan el campo de la praxis analítica.',
      'Comprender la lógica que determina la aplicabilidad de la clínica analítica, las operaciones del dispositivo (interpretación, manejo de la transferencia y construcción) y la ética del analista.',
      'Identificar las formas particulares de entrada en el dispositivo y la función de la transferencia en las diversas modalidades subjetivas de presentación del padecimiento.',
      'Situar las incidencias clínicas de la pulsión de muerte, el masoquismo erógeno primario, el fantasma y la angustia en la dirección de la cura y la terminación del análisis.',
      'Abordar modalidades actuales del padecimiento que no se organizan al modo de las formaciones del inconciente y que interrogan los bordes del campo analítico.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 654)',
        titular: 'David Laznik',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=654&anio=2026&cuatrimestre=2',
        enfoque: 'Concibe la clínica psicoanalítica como una «clínica bajo transferencia», recorriendo sistemáticamente la obra de Sigmund Freud y Jacques Lacan junto con las elaboraciones clínicas de la cátedra (David Laznik, Elena Lubián y equipo). Su programa de cinco unidades en teóricos y cinco en prácticos despliega: la delimitación del campo y lo «no-analizable» en Freud; la instalación del dispositivo, la rectificación subjetiva y el sujeto-supuesto-saber; la pulsión, el amor y lo hostil en la transferencia; el cuerpo, la disyunción cuerpo-goce, el masoquismo erógeno, alienación-separación, el fantasma y la transferencia de angustia; y las configuraciones «salvajes» de la transferencia (impulsiones, urgencias, acting out, pasaje al acto) junto a las interrupciones, detenciones y finales de análisis. Cada unidad práctica se articula con un referente clínico freudiano clásico (Anna O., Elizabeth von R., la joven homosexual, el pequeño Hans y el Hombre de los Lobos) y con testimonios de observaciones clínicas hospitalarias. Se dicta únicamente en el 1° cuatrimestre con 1 hora y media semanal obligatoria de Teóricos (que incluyen 2 presentaciones de observaciones hospitalarias) y 1 hora y media semanal obligatoria de Trabajos Prácticos. Como actividades optativas y no evaluables ofrece: (a) Prácticas en instituciones asistenciales (6 observaciones clínicas de 2 horas, directas o en Cámara Gesell, en Residencias y Concurrencias de los hospitales de Clínicas, Alvear, Borda, Ramos Mejía, Álvarez, Moyano, Tornú, Piñero, Zubizarreta e Instituto Roffo); (b) un Taller de Escritura para la Tesis de grado (3 encuentros de 1 h 30 min); y (c) el Seminario «Estructura y transferencia en las psicosis» (3 encuentros de 1 h 30 min).',
        evaluacion: 'Se rinden dos exámenes parciales a lo largo del cuatrimestre. Promoción sin examen final: cumplir con al menos 75% de asistencia obligatoria a los trabajos prácticos, cursar el teórico y obtener 7 puntos o más en cada uno de los dos parciales, sin poder registrar aplazos en ningún caso. Promoción con examen final (regularidad): cumplir con la asistencia obligatoria a prácticos, cursar el teórico y aprobar los dos parciales con una nota mínima de 4 puntos, no pudiendo tener más de un aplazo aun habiendo aprobado el recuperatorio correspondiente (de suceder, se pierde la regularidad), y luego rendir examen final en los turnos correspondientes.',
        bibliografia: [
          // Teóricos · Unidad I
          { autor: 'Freud, S.', titulo: '24ª Conferencia: El estado neurótico común (Obras Completas, Vol. XVI, p. 344 · orig. 1915)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · La delimitación del campo de la clínica psicoanalítica' },
          { autor: 'Freud, S.', titulo: 'Presentación autobiográfica (Obras Completas, Vol. XX, pp. 23–25, 49–51 y 55–57 · orig. 1924)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · La delimitación del campo de la clínica psicoanalítica' },
          { autor: 'Freud, S.', titulo: 'Esquema del psicoanálisis (Cap. VI, Obras Completas, Vol. XXIII, p. 173 · orig. 1938)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · La delimitación del campo de la clínica psicoanalítica' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (Caps. I y II, puntos 7 y 8, en Escritos II, pp. 565 y 576–578 · orig. 1958)', editorial: 'Siglo XXI', año: '1984', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · La delimitación del campo de la clínica psicoanalítica' },
          { autor: 'Laznik, D. et al.', titulo: 'Las nosografías freudianas y lo “no-analizable” (Ficha de la cátedra)', año: '2007', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad I · La delimitación del campo de la clínica psicoanalítica' },

          // Teóricos · Unidad II
          { autor: 'Freud, S.', titulo: 'Lo inconciente (Cap. VII, Obras Completas, Vol. XIV, pp. 193–194 · orig. 1915)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },
          { autor: 'Freud, S.', titulo: 'Estudios sobre la histeria: Srta. Elizabeth von R. (Obras Completas, Vol. II, pp. 151–175 y 177–182 · orig. 1895)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },
          { autor: 'Freud, S.', titulo: 'Sobre la iniciación del tratamiento (Obras Completas, Vol. XII, p. 121 · orig. 1913)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },
          { autor: 'Lacan, J.', titulo: 'Seminario I: Los escritos técnicos de Freud (Cap. XXI, pp. 385–392 · orig. 1953–1954)', editorial: 'Paidós', año: '1981', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },
          { autor: 'Lacan, J.', titulo: 'Proposición del 9 de octubre de 1967 acerca del psicoanalista de la Escuela (en Momentos cruciales de la experiencia analítica, pp. 11–14 · orig. 1967)', editorial: 'Manantial', año: '1987', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },
          { autor: 'Laznik, D.', titulo: 'Elizabeth von R.: del padecimiento a la queja y de la queja a la producción del síntoma analítico (Ficha de la cátedra)', año: '2007', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },
          { autor: 'Laznik, D. y Lubián, E.', titulo: 'La transferencia: de la suposición a lo no domesticado (en Actualidad de la clínica psicoanalítica, pp. 33–43)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad II · El dispositivo analítico' },

          // Teóricos · Unidad III
          { autor: 'Freud, S.', titulo: 'Tres ensayos de teoría sexual (Cap. II, puntos 4, 6 y 7, Obras Completas, Vol. VII, pp. 164–166, 168–176 y 179–188 · orig. 1905)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Sobre la dinámica de la transferencia (Obras Completas, Vol. XII, p. 93 · orig. 1912)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Puntualizaciones sobre el amor de transferencia (Obras Completas, Vol. XII, pp. 169–170 · orig. 1914)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Freud, S.', titulo: 'El chiste y su relación con lo inconciente (Obras Completas, Vol. VIII, pp. 89–97 · orig. 1905)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Sobre un tipo particular de elección de objeto en el hombre (Obras Completas, Vol. XI, p. 155 · orig. 1910)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Sobre la más generalizada degradación de la vida amorosa (Obras Completas, Vol. XI, p. 169 · orig. 1912)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Freud, S.', titulo: '33ª Conferencia: La feminidad (Obras Completas, Vol. XXII, pp. 118–119 · orig. 1933)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Laznik, D.', titulo: 'Configuraciones de la transferencia: masoquismo y separación (en Actualidad de la clínica psicoanalítica, pp. 73–83)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Laznik, D. et al.', titulo: 'Del ideal al objeto (en Actualidad de la clínica psicoanalítica, pp. 59–64)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },
          { autor: 'Cátedra I de Clínica Psicoanalítica', titulo: 'Referencias bibliográficas: Pulsión de apoderamiento, sadismo y constitución subjetiva (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad III · La pulsión y el amor en la transferencia' },

          // Teóricos · Unidad IV
          { autor: 'Freud, S.', titulo: 'Más allá del principio del placer (Caps. II, V y VI, Obras Completas, Vol. XVIII, pp. 14–17, 34–36, 48–53 y 59 n. 27 · orig. 1920)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Freud, S.', titulo: 'El malestar en la cultura (Cap. VI, Obras Completas, Vol. XXI, pp. 113–117 · orig. 1930)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Pegan a un niño (Obras Completas, Vol. XVII, p. 173 · orig. 1919)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Freud, S.', titulo: 'El problema económico del masoquismo (Obras Completas, Vol. XIX, pp. 168–171 y 174–175 · orig. 1924)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Seminario V: Las formaciones del inconciente (Caps. XIII y XXV, pp. 241–251 y 447–448 · orig. 1957–1958)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Freud, S.', titulo: '17ª Conferencia: El sentido de los síntomas (Obras Completas, Vol. XVI, pp. 241–249 · orig. 1917)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Laznik, D. et al.', titulo: 'Anudamientos de lo no ligado (en Actualidad de la clínica psicoanalítica, pp. 45–57 · orig. 2003)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Posición del inconciente (en Escritos II, pp. 818–823 · orig. 1962)', editorial: 'Siglo XXI', año: '1984', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Seminario XI: Los cuatro conceptos fundamentales del psicoanálisis (Cap. XVI, pp. 217–223 · orig. 1964)', editorial: 'Paidós', año: '1987', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Cap. XI punto C, Obras Completas, Vol. XX, pp. 158–161 · orig. 1925)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Laznik, D. y Lubián, E.', titulo: 'Separación y desamparo (en Actualidad de la clínica psicoanalítica, pp. 87–92)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Lubián, E.', titulo: 'El estatuto del fantasma (en Actualidad de la clínica psicoanalítica, pp. 93–106)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Cátedra I de Clínica Psicoanalítica', titulo: 'Referencias bibliográficas: Disyunción cuerpo/goce – Fantasma (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },
          { autor: 'Cátedra I de Clínica Psicoanalítica', titulo: 'Referencias bibliográficas: Alienación – Separación – Desamparo (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad IV · El cuerpo y el goce en la transferencia' },

          // Teóricos · Unidad V
          { autor: 'Freud, S.', titulo: '28ª Conferencia: La terapia analítica (Obras Completas, Vol. XVI, p. 408 · orig. 1915)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad V · Configuraciones salvajes de la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Seminario VII: La ética del psicoanálisis (Cap. XXIII punto 1, pp. 360–362 · orig. 1959–1960)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad V · Configuraciones salvajes de la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Seminario VI: El deseo y su interpretación (clase del 17/12/1958 · inédito)', año: '1958–1959', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad V · Configuraciones salvajes de la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Seminario X: La angustia (Cap. IX, pp. 135–136 y 139–141 · orig. 1962–1963)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad V · Configuraciones salvajes de la transferencia' },

          // Prácticos · Unidad I
          { autor: 'Freud, S.', titulo: 'El método psicoanalítico de Freud (Obras Completas, Vol. VII, pp. 237–242 · orig. 1903)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · La práctica analítica: soportes conceptuales' },
          { autor: 'Freud, S.', titulo: 'Sobre psicoterapia (Obras Completas, Vol. VII, pp. 247–257 · orig. 1905)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · La práctica analítica: soportes conceptuales' },
          { autor: 'Freud, S.', titulo: 'Consejos al médico sobre el tratamiento psicoanalítico (Obras Completas, Vol. XII, p. 107 · orig. 1912)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · La práctica analítica: soportes conceptuales' },
          { autor: 'Freud, S.', titulo: 'Sobre la iniciación del tratamiento (Obras Completas, Vol. XII, p. 121 · orig. 1913)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · La práctica analítica: soportes conceptuales' },
          { autor: 'Freud, S.', titulo: 'Estudios sobre la histeria: Srta. Anna O. (Obras Completas, Vol. II, pp. 47–54 · orig. 1895)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · La práctica analítica: soportes conceptuales' },
          { autor: 'Lacan, J.', titulo: 'Conferencia en Ginebra sobre el síntoma (en Intervenciones y textos II, pp. 119–120)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad I · La práctica analítica: soportes conceptuales' },

          // Prácticos · Unidad II
          { autor: 'Freud, S.', titulo: '28ª Conferencia: La terapia analítica (Obras Completas, Vol. XVI, pp. 408–421 · orig. 1916–1917)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · El dispositivo analítico' },
          { autor: 'Freud, S.', titulo: 'Estudios sobre la histeria: Srta. Elizabeth von R. (Obras Completas, Vol. II, pp. 151–174 · orig. 1895)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · El dispositivo analítico' },
          { autor: 'Lacan, J.', titulo: 'Seminario VII: La ética del psicoanálisis (Cap. I, pp. 17–20 · orig. 1959–1960)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · El dispositivo analítico' },
          { autor: 'Lacan, J.', titulo: 'Seminario XI: Los cuatro conceptos fundamentales del psicoanálisis (Caps. XVIII y XIX, pp. 238–243 y 260–263 · orig. 1964)', editorial: 'Paidós', año: '1987', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · El dispositivo analítico' },
          { autor: 'Laznik, D.', titulo: 'Elizabeth von R.: del padecimiento a la queja y de la queja a la producción del síntoma analítico (Ficha de la cátedra)', año: '2007', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad II · El dispositivo analítico' },

          // Prácticos · Unidad III
          { autor: 'Freud, S.', titulo: 'Puntualizaciones sobre el amor de transferencia (Obras Completas, Vol. XII, p. 159 · orig. 1911)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Obstáculos en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Recordar, repetir, reelaborar (Obras Completas, Vol. XII, pp. 151–154 · orig. 1914)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Obstáculos en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Sobre la psicogénesis de un caso de homosexualidad femenina (Obras Completas, Vol. XVIII, p. 137 · orig. 1920)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Obstáculos en la transferencia' },
          { autor: 'Lacan, J.', titulo: 'Seminario X: La angustia (Cap. IX, pp. 137–138 · orig. 1962–1963)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Obstáculos en la transferencia' },
          { autor: 'Freud, S.', titulo: 'Más allá del principio de placer (Caps. III y IV, Obras Completas, Vol. XVIII, pp. 18–23 y 24–33 · orig. 1920)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Obstáculos en la transferencia' },
          { autor: 'Laznik, D. et al.', titulo: 'Las patologías actuales y los diques pulsionales (en Actualidad de la clínica psicoanalítica, pp. 19–32)', editorial: 'JVE Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad III · Obstáculos en la transferencia' },

          // Prácticos · Unidad IV
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Caps. VII, VIII y IX, Obras Completas, Vol. XX, pp. 118, 125 y 136 · orig. 1925)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Lugar y función de la angustia en la dirección de la cura' },
          { autor: 'Freud, S.', titulo: 'Análisis de la fobia de un niño de cinco años (Obras Completas, Vol. X, pp. 21–26 · orig. 1909)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Lugar y función de la angustia en la dirección de la cura' },
          { autor: 'Lacan, J.', titulo: 'Seminario X: La angustia (Cap. IV, pp. 60–64 · orig. 1962–1963)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Lugar y función de la angustia en la dirección de la cura' },
          { autor: 'Cátedra I de Clínica Psicoanalítica', titulo: 'Referencias bibliográficas: Disyunción cuerpo-goce. Fantasma (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Lugar y función de la angustia en la dirección de la cura' },
          { autor: 'Cátedra I de Clínica Psicoanalítica', titulo: 'Referencias bibliográficas: Alienación – Separación – Desamparo (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad IV · Lugar y función de la angustia en la dirección de la cura' },

          // Prácticos · Unidad V
          { autor: 'Freud, S.', titulo: 'Las perspectivas futuras de la terapia analítica (Obras Completas, Vol. XI, p. 129 · orig. 1910)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad V · Interrupciones, detenciones y finales de análisis' },
          { autor: 'Freud, S.', titulo: 'El yo y el ello (Cap. V, Obras Completas, Vol. XIX, p. 49 · orig. 1923)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad V · Interrupciones, detenciones y finales de análisis' },
          { autor: 'Freud, S.', titulo: 'Análisis terminable e interminable (Caps. I, VII y VIII, Obras Completas, Vol. XXIII, pp. 219–222 y 248–254 · orig. 1937)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad V · Interrupciones, detenciones y finales de análisis' },
          { autor: 'Freud, S.', titulo: 'De la historia de una neurosis infantil (Obras Completas, Vol. XVII, pp. 9–18 · orig. 1914)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · Unidad V · Interrupciones, detenciones y finales de análisis' },

          // Complementaria destacada (de Bibliografía electiva)
          { autor: 'Freud, S.', titulo: 'La perturbación psicógena de la visión según el psicoanálisis (Obras Completas, Vol. XI, p. 205 · orig. 1910)', editorial: 'Amorrortu', año: '1986', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'La predisposición a la neurosis obsesiva (Obras Completas, Vol. XII, p. 329 · orig. 1913)', editorial: 'Amorrortu', año: '1986', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Proyecto de psicología (Caps. 13, 14, 17 y 18, Obras Completas, Vol. I, pp. 366, 368, 375 y 378 · orig. 1895)', editorial: 'Amorrortu', año: '1986', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Pulsiones y destinos de pulsión (Obras Completas, Vol. XIV, pp. 122–127 · orig. 1915)', editorial: 'Amorrortu', año: '1986', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Seminario X: La angustia (Cap. I p. 11 y Cap. VIII · orig. 1962–1963)', editorial: 'Paidós', año: '2006', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Seminario XIV: La lógica del fantasma (clases del 8/3/67, 7/6/67, 14/6/67 y 21/6/67 · inédito)', año: '1966–1967', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Seminario XV: El acto psicoanalítico (clase del 3/1/68 · inédito)', año: '1967–1968', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Seminario VI: El deseo y su interpretación (clases del 14/1/59, 21/1/59 y 28/1/59 · inédito)', año: '1958–1959', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 1. Metodología Psicoanalítica Cát. II (Cód. 658)
  {
    id: 'metodologia-psicoanalitica-2',
    nombre: 'Metodología Psicoanalítica Cát. II',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional centrada en la estructura, delimitación y transformaciones históricas del método psicoanalítico en Freud y Lacan. Aborda las diversas concepciones de la cura, la transferencia, el deseo del psicoanalista y las patologías del acto frecuentes en la clínica contemporánea.',
    objetivos: [
      'Adquirir herramientas conceptuales y prácticas inherentes a la especificidad del método psicoanalítico.',
      'Desarrollar un espíritu crítico y de interrogación permanente en relación con los textos originales y las articulaciones clínicas propias de la asignatura.',
      'Comprender cómo el método analítico se modifica a lo largo de la historia y asume diferentes formas en las conceptualizaciones de Freud y Lacan.',
      'Adquirir recursos metodológicos y de lectura clínica que capaciten a los estudiantes para trabajos de investigación.'
    ],
    catedras: [
      {
        nombre: 'Cátedra II (Cód. 658)',
        titular: 'Juan de Olaso',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=658&anio=2026&cuatrimestre=2',
        enfoque: 'Propone un abordaje riguroso de las fuentes originales de Freud y Lacan en su lógica propia y momento específico de elaboración, evitando lecturas dogmáticas y ejercitando la capacidad de lectura tanto textual como clínica en el tramo final de la carrera. En el programa de teóricos recorre la relación entre acto, lenguaje y afectos —con eje en el cuadro de los afectos del Seminario 10 (inhibición, impedimento y embarazo)—, las patologías del acto (caracteropatías, impulsiones, inhibiciones, acting-out y pasaje al acto), las vicisitudes del objeto a, el grupo de Klein y una introducción a la teoría lacaniana de los cuatro discursos. En los trabajos prácticos examina el método psicoanalítico y su relación con la ciencia y el sujeto, el concepto de objeto desde el Proyecto freudiano y el Nebenmensch, la transferencia en Freud y en Lacan (amor de transferencia, repetición, metáfora del amor, ágalma y Sujeto supuesto al Saber), la contratransferencia, la docta ignorancia y el deseo del psicoanalista. Se dicta en el 2° cuatrimestre a lo largo de 15 clases estructuradas en espacios de Teóricos y Trabajos Prácticos, complementados por Ateneos Clínicos optativos en modalidad virtual donde el plantel docente presenta y discute fragmentos clínicos vinculados al programa.',
        evaluacion: 'Se rinden 2 exámenes parciales escritos y presenciales (en las semanas 6 y 13), con requisito obligatorio de 75% de asistencia a las actividades obligatorias. Promoción Sin Examen Final: aprobar cada uno de los dos parciales con una calificación mínima de 7 (siete) puntos. Promoción Con Examen Final: obtener una nota mínima de 4 (cuatro) e inferior a 7 (siete) puntos en los parciales y aprobar un examen final oral con una nota mínima de 4 (cuatro) puntos.',
        bibliografia: [
          // Teóricos · Clases 1 a 5
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Cap. 1, en Obras Completas, Vol. XX)', editorial: 'Amorrortu', año: '1926', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 1 a 5 · Acto, lenguaje, afectos y el cuadro de los afectos' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (Clases 1 y 2)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 1 a 5 · Acto, lenguaje, afectos y el cuadro de los afectos' },
          { autor: 'de Olaso, J.', titulo: 'La inhibición en el Seminario "La Angustia" (en Paradojas de la inhibición)', editorial: 'Manantial', año: '2015', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 1 a 5 · Acto, lenguaje, afectos y el cuadro de los afectos' },

          // Teóricos · Clases 7 a 12
          { autor: 'Freud, S.', titulo: 'Algunos tipos de carácter dilucidados por el trabajo psicoanalítico (en Obras Completas, Vol. XIV)', editorial: 'Amorrortu', año: '1916', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 7 a 12 · Patologías del acto, objeto a, carácter e impulsiones' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (Clases 8 y 9)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 7 a 12 · Patologías del acto, objeto a, carácter e impulsiones' },
          { autor: 'Rabinovich, D. S.', titulo: 'Una clínica de la pulsión: las impulsiones (Caps. 1, 3 y 4)', editorial: 'Manantial', año: '1989', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 7 a 12 · Patologías del acto, objeto a, carácter e impulsiones' },
          { autor: 'Albornoz, E.', titulo: 'El grupo de Klein (en Pensar con los pies. El psicoanálisis como crítica de la razón kantiana)', editorial: 'Letra Viva', año: '2013', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 7 a 12 · Patologías del acto, objeto a, carácter e impulsiones' },

          // Teóricos · Clases 14 y 15
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 17: El reverso del psicoanálisis (Clases 1 y 2)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Teóricos · Clases 14 y 15 · Introducción a los cuatro discursos' },

          // Prácticos · Clases 1 a 3
          { autor: 'Freud, S.', titulo: 'Consejos al médico sobre el tratamiento psicoanalítico (en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1912', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 1 a 3 · Método psicoanalítico, sujeto y ciencia' },
          { autor: 'Lacan, J.', titulo: 'Función y campo de la palabra y el lenguaje en psicoanálisis (Introducción, ptos. 1 y 2, en Escritos, Tomo I)', editorial: 'Siglo XXI', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 1 a 3 · Método psicoanalítico, sujeto y ciencia' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Clase 1)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 1 a 3 · Método psicoanalítico, sujeto y ciencia' },
          { autor: 'de Olaso, J.', titulo: 'El concepto de sujeto: avatares y mutaciones (en Revista Universitaria de Psicoanálisis, N° 22)', editorial: 'Secretaría de Investigaciones, Facultad de Psicología, UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 1 a 3 · Método psicoanalítico, sujeto y ciencia' },

          // Prácticos · Clases 4 y 5
          { autor: 'Freud, S.', titulo: 'Proyecto de psicología para neurólogos (Vivencia de satisfacción y Vivencia de dolor, en Obras Completas, Vol. I)', editorial: 'Amorrortu', año: '1950', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 4 y 5 · Concepto de objeto y complejo del Nebenmensch' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 7: La ética del psicoanálisis (Caps. 3 y 4)', editorial: 'Paidós', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 4 y 5 · Concepto de objeto y complejo del Nebenmensch' },

          // Prácticos · Clases 7 y 8
          { autor: 'Freud, S.', titulo: 'Sobre la dinámica de la transferencia (en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1912', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 7 y 8 · El concepto de transferencia en Freud' },
          { autor: 'Freud, S.', titulo: 'Recordar, repetir y reelaborar (Nuevos consejos sobre la técnica del psicoanálisis, II, en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1914', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 7 y 8 · El concepto de transferencia en Freud' },
          { autor: 'Freud, S.', titulo: 'Puntualizaciones sobre el amor de transferencia (Nuevos consejos sobre la técnica del psicoanálisis, III, en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1915', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 7 y 8 · El concepto de transferencia en Freud' },
          { autor: 'Freud, S.', titulo: 'Conferencia 27: La transferencia (Conferencias de introducción al psicoanálisis, en Obras Completas, Vol. XVI)', editorial: 'Amorrortu', año: '1916–1917', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 7 y 8 · El concepto de transferencia en Freud' },
          { autor: 'Freud, S.', titulo: 'Construcciones en el análisis (en Obras Completas, Vol. XXIII)', editorial: 'Amorrortu', año: '1937', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 7 y 8 · El concepto de transferencia en Freud' },

          // Prácticos · Clases 9 y 10
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 8: La transferencia (Caps. 3 pto. I, 9, 10, 11, 12 y 27)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 9 y 10 · El concepto de transferencia en Lacan' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Caps. 18 pto. 1 y 19 pto. 2)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 9 y 10 · El concepto de transferencia en Lacan' },
          { autor: 'Rabinovich, D. S.', titulo: 'Modos lógicos del amor de transferencia (Cap. 5)', editorial: 'Manantial', año: '1992', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 9 y 10 · El concepto de transferencia en Lacan' },

          // Prácticos · Clases 11 y 12
          { autor: 'Lacan, J.', titulo: 'Variantes de la cura-tipo (apartado "Lo que el psicoanalista debe saber: ignorar lo que sabe", en Escritos, Tomo I)', editorial: 'Siglo XXI', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Clase 24)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 8: La transferencia (Clase 13)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (Clase 11)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Cap. 10)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },
          { autor: 'Rabinovich, D. S.', titulo: 'El deseo del psicoanalista. Libertad y determinación en psicoanálisis (Caps. 1 y 2)', editorial: 'Manantial', año: '1999', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },
          { autor: 'Tower, L.', titulo: 'La contratransferencia (en Me cayó el veinte, N° 3)', año: '1956', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 11 y 12 · Contratransferencia y deseo del psicoanalista' },

          // Prácticos · Clases 14 y 15
          { autor: 'Rabinovich, D. S.', titulo: 'El deseo del psicoanalista. Libertad y determinación en psicoanálisis (Caps. 5 y 6)', editorial: 'Manantial', año: '1999', tipo: 'Obligatoria', unidad: 'Prácticos · Clases 14 y 15 · El deseo del analista y sus vicisitudes' },

          // Complementaria destacada (lecturas optativas del programa)
          { autor: 'Cottet, S.', titulo: 'Freud y el deseo del psicoanalista (Cap. 2)', editorial: 'Manantial', año: '1984', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Carácter y erotismo anal (en Obras Completas, Vol. IX)', editorial: 'Amorrortu', año: '1908', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Carta a Romain Rolland (Una perturbación del recuerdo en la Acrópolis, en Obras Completas, Vol. XXII)', editorial: 'Amorrortu', año: '1936', tipo: 'Complementaria' },
          { autor: 'Rabinovich, D. S.', titulo: 'Topología de la Cosa y angustia (en Puntuaciones freudianas de Lacan: Acerca del más allá del principio de placer)', editorial: 'Manantial', año: '1992', tipo: 'Complementaria' },
          { autor: 'Leff, G.', titulo: 'Juntos en la chimenea. La contratransferencia, las "mujeres analistas" y Lacan (Caps. 7 y 8)', editorial: 'Epeele', año: '2011', tipo: 'Complementaria' },
          { autor: 'de Olaso, J.', titulo: 'El operador (en Asuntos del deseo)', editorial: 'Manantial', año: '2024', tipo: 'Complementaria' },
          { autor: 'de Olaso, J.', titulo: 'El carácter y sus vicisitudes (en El método freudiano y sus destinos. Siete ensayos sobre la transferencia y el deseo del analista)', editorial: 'Manantial', año: '2025', tipo: 'Complementaria' },
          { autor: 'Platón', titulo: 'El Banquete', editorial: 'Gredos', tipo: 'Complementaria' },
          { autor: 'Fuentes Esparza, M.', titulo: 'Transferencia en Freud (en de Olaso, J. et al., El método freudiano y sus destinos)', editorial: 'Manantial', año: '2025', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Clínica de las Toxicomanías y el Alcoholismo (Cód. 770)
  {
    id: 'clinica-toxicomanias',
    nombre: 'Clínica de las Toxicomanías y el Alcoholismo',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Materia electiva del Área Clínica del Ciclo de Formación Profesional que aborda sistemáticamente el campo de las toxicomanías y el alcoholismo desde el psicoanálisis de orientación lacaniana y en articulación interdisciplinaria. Recorre sus antecedentes históricos, los dispositivos institucionales, la dirección de la cura según las estructuras clínicas y los aspectos médicos, legales y preventivos.',
    objetivos: [
      'Tomar conocimiento sobre la problemática de las toxicomanías y el alcoholismo, el rol específico del psicólogo, los diferentes enfoques terapéuticos y sus consecuencias clínicas.',
      'Reconocer la especificidad de los cuadros clínicos, sus manifestaciones y sus problemáticas en términos de la práctica clínica.',
      'Reconocer los aspectos legales, sociales y preventivos de la problemática y la inserción del psicólogo en equipos interdisciplinarios.',
      'Discriminar entre consumidores esporádicos y drogodependientes, advirtiendo los efectos orgánicos y psíquicos del consumo de sustancias.',
      'Analizar cuadros particulares y diferenciar las distintas presentaciones clínicas de las toxicomanías y el alcoholismo según su estructura psicopatológica.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 770)',
        titular: 'Fabián Naparstek',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=770&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta el psicoanálisis de orientación lacaniana para delimitar la especificidad de las toxicomanías y el alcoholismo frente a la multiplicidad de abordajes terapéuticos, preventivos, médicos y legales actuales. A lo largo de seis unidades temáticas recorre la historia de los usos de las drogas y la aparición del adicto moderno; los dispositivos institucionales (internación, granjas, grupos, terapias de sustitución como la metadona y el papel del analista en salud mental); las tesis freudiana y lacaniana sobre la droga, el goce autoerótico, la droga como partenaire y la función paterna; la demanda de tratamiento, el diagnóstico estructural en neurosis y psicosis ordinarias y el pasaje de la a-dicción al dispositivo de la palabra; temas culturales, segregación y relación con la sexualidad; y finalmente los aspectos médicos, psicofarmacológicos, legales y preventivos. Se dicta en el 1° cuatrimestre con una carga horaria total de 60 horas cátedra (4 horas cátedra semanales divididas en 2 horas de clases teóricas —con participación eventual de especialistas médicos, abogados y jueces— y 2 horas de comisiones de trabajos prácticos). Los prácticos se dedican semanalmente a la presentación, comentario y discusión de historiales clínicos actuales de analistas contemporáneos, e incluyen guías de lectura reflexiva, participación en ateneos y articulación con proyectos de investigación de la cátedra.',
        evaluacion: 'Se realizan 2 evaluaciones parciales presenciales y escritas (en las semanas 7 y 12, con instancias de recuperatorio por ausentes en las semanas 8 y 13, y recuperatorio por aplazo en la semana 14). Asistencia mínima obligatoria del 75% tanto a clases teóricas como a trabajos prácticos. Promoción Sin Examen Final: aprobar ambos parciales con una nota igual o superior a 7 puntos en cada uno (no se promedian). Promoción Con Examen Final: aprobar ambos parciales con un puntaje mínimo de 4 puntos en cada uno (no son promediables) y rendir examen final.',
        bibliografia: [
          // Unidad 1
          { autor: 'Escohotado, A.', titulo: 'Historia de las drogas', editorial: 'Alianza Editorial', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad 1 · Antecedentes históricos y delimitación del campo' },
          { autor: 'Naparstek, F.', titulo: 'Relación histórica entre la droga y el sujeto (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 9–21)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 1 · Antecedentes históricos y delimitación del campo' },
          { autor: 'Naparstek, F.', titulo: 'La droga en la cultura de hoy y de ayer (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 21–29)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 1 · Antecedentes históricos y delimitación del campo' },

          // Unidad 2
          { autor: 'Laurent, E.', titulo: 'La institución, la regla y lo particular (en Psicoanálisis y salud mental, pp. 139–144)', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 2 · El tratamiento y los otros dispositivos' },
          { autor: 'Laurent, E.', titulo: 'Posición del psicoanalista en el campo de la salud mental (en Psicoanálisis y salud mental, pp. 33–45)', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 2 · El tratamiento y los otros dispositivos' },
          { autor: 'Laurent, E.', titulo: 'Usos actuales posibles e imposibles del psicoanálisis (en Psicoanálisis y salud mental, pp. 45–60)', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 2 · El tratamiento y los otros dispositivos' },
          { autor: 'Miller, J.-A.', titulo: 'Salud mental y orden público (en Pharmakon, N° 6/7, pp. 91–102)', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 2 · El tratamiento y los otros dispositivos' },
          { autor: 'Naparstek, F.', titulo: 'La dirección de la cura en la toxicomanía y el alcoholismo; su efectividad en instituciones (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 123–141)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 2 · El tratamiento y los otros dispositivos' },
          { autor: 'Salamone, L.', titulo: 'Un alcohólico empedernido (en Pharmakon, N° 6/7, pp. 113–117)', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 2 · El tratamiento y los otros dispositivos' },

          // Unidad 3
          { autor: 'Abello, M.', titulo: 'El agua tóxica de Mario (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 27–53)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Freud, S.', titulo: 'Carta 79 (en Obras Completas, Vol. I, pp. 314–316)', editorial: 'Amorrortu', año: '1897', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Freud, S.', titulo: 'Las fantasías histéricas y su relación con la bisexualidad (en Obras Completas, Vol. IX, pp. 137–149)', editorial: 'Amorrortu', año: '1908', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (en Escritos, Vol. II, pp. 565–627)', editorial: 'Siglo XXI', año: '1958', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Lacan, J.', titulo: 'Clausura de las jornadas de carteles de la E.F.P. (inédito)', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Laurent, E.', titulo: 'Tres observaciones sobre la toxicomanía (en Sinatra, E., comp., Sujeto, Goce y Modernidad, Vol. II, pp. 15–23)', editorial: 'Atuel', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Miller, J.-A.', titulo: 'Para una investigación sobre el goce auto-erótico (en Sinatra, E., comp., Sujeto, Goce y Modernidad, Vol. I, pp. 13–23)', editorial: 'Atuel', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Naparstek, F.', titulo: 'La tesis freudiana sobre la adicción (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 29–39)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Naparstek, F.', titulo: 'La tesis lacaniana sobre la droga (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 39–51)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Naparstek, F.', titulo: 'Los goces y la toxicomanía (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 51–63)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Naparstek, F.', titulo: 'La función paterna en las toxicomanías y el alcoholismo I (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 63–75)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Naparstek, F.', titulo: 'La función paterna en las toxicomanías y el alcoholismo II (en Introducción a la clínica con toxicomanías y alcoholismo, pp. 75–91)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Naparstek, F.', titulo: 'Despistado (en Pharmakon, N° 2, pp. 43–48)', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Tarrab, M.', titulo: 'La droga como partenaire (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 39–45)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },
          { autor: 'Wolodarsky, D.', titulo: 'La droga-partenaire (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 45–53)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 3 · La dirección de la cura' },

          // Unidad 4
          { autor: 'Freud, S.', titulo: 'Sobre la iniciación del tratamiento (Nuevos consejos sobre la técnica del psicoanálisis, I, en Obras Completas, Vol. XII, pp. 121–145)', editorial: 'Amorrortu', año: '1913', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },
          { autor: 'Freud, S.', titulo: 'Recordar, repetir y reelaborar (Nuevos consejos sobre la técnica del psicoanálisis, II, en Obras Completas, Vol. XII, pp. 145–159)', editorial: 'Amorrortu', año: '1914', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (en Escritos, Vol. II, pp. 565–627)', editorial: 'Siglo XXI', año: '1958', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },
          { autor: 'Naparstek, F.', titulo: 'Psicosis ordinarias y toxicomanías (en AA.VV., El Psicoanálisis aplicado a las toxicomanías, pp. 39–52)', editorial: 'ICdeBA/TyA', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },
          { autor: 'Naparstek, F.', titulo: 'Toxicomanía y el diagnóstico actual (en Pharmakon, N° 10, pp. 9–16)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },
          { autor: 'Zaffore, C.', titulo: 'Toxicomanía y psicosis (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, pp. 91–109)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },
          { autor: 'Zaffore, C.', titulo: 'Droga y elección sexual (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 103–109)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 4 · La demanda, el comienzo y el final del tratamiento' },

          // Unidad 5
          { autor: 'Bousoño, N.', titulo: 'Comerse sus palabras (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 109–117)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Bousoño, N.', titulo: 'La función del tóxico en un caso de psicosis (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 77–83)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Doti, G.', titulo: 'Paz y amor en tiempo de desborde (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 71–77)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Freud, S.', titulo: 'Sobre la más generalizada degradación de la vida amorosa (Contribuciones a la psicología del amor, II, en Obras Completas, Vol. XI, pp. 169–185)', editorial: 'Amorrortu', año: '1912', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Freud, S.', titulo: 'Tótem y tabú. Algunas concordancias en la vida anímica de los salvajes y de los neuróticos (en Obras Completas, Vol. XIII, pp. 1–165)', editorial: 'Amorrortu', año: '1913', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Freud, S.', titulo: 'El malestar en la cultura (en Obras Completas, Vol. XXI, pp. 57–141)', editorial: 'Amorrortu', año: '1930', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'González, J. L.', titulo: 'Caso Armando L. (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 53–61)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Karpel, P. y Carew, P.', titulo: 'Las dos caras del tiempo en una toxicomanía (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 61–71)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Lejbowicz, J.', titulo: 'Saber leer (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 83–91)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Naparstek, F.', titulo: 'La droga en la cultura de hoy y de ayer (en Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 21–29)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Salamone, L.', titulo: 'Un alcohólico empedernido (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 91–97)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Sinatra, E.', titulo: 'La función del alcohol (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 97–103)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Sinatra, E.', titulo: 'El empuje al olvido: tres nombres del goce (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, Vol. II, pp. 27–39)', editorial: 'Grama Ediciones', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },
          { autor: 'Silliti, D.', titulo: 'La droga como respuesta a la culpa (Ficha de cátedra)', tipo: 'Obligatoria', unidad: 'Unidad 5 · Temas especiales: cultura, segregación y sexo' },

          // Unidad 6
          { autor: 'González, J. L.', titulo: 'Cuestiones legales sobre la toxicomanía y el alcoholismo (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, pp. 173–189)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 6 · Aspectos médicos, legales y preventivos' },
          { autor: 'Miller, J.-A.', titulo: 'La era del hombre sin cualidades (en Revista Freudiana, N° 45, pp. 7–43)', año: '2005–2006', tipo: 'Obligatoria', unidad: 'Unidad 6 · Aspectos médicos, legales y preventivos' },
          { autor: 'Skiadaressis, R.', titulo: 'Aspectos médicos en toxicomanías y alcoholismo (en Naparstek, F., Introducción a la clínica con toxicomanías y alcoholismo, pp. 163–173)', editorial: 'Grama Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 6 · Aspectos médicos, legales y preventivos' },
          { autor: 'Yellati, N.', titulo: '¿Qué curan los psicofármacos? (en Pharmakon, N° 6/7, pp. 64–71)', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 6 · Aspectos médicos, legales y preventivos' },

          // Complementaria destacada
          { autor: 'De Clérambault, G. G.', titulo: 'A propósito del destete brusco de una morfinómana (en Pharmakon, N° 3, pp. 55–59)', año: '1995', tipo: 'Complementaria' },
          { autor: 'Freda, H.', titulo: 'La introducción de la Metadona en el CAST: consecuencias clínicas (en Pharmakon, N° 8, pp. 7–12)', año: '2000', tipo: 'Complementaria' },
          { autor: 'Naparstek, F.', titulo: 'La toxicomanía un síntoma: salvaje (en Pharmakon, N° 6/7, pp. 58–64)', año: '1998', tipo: 'Complementaria' },
          { autor: 'Beneti, A.', titulo: 'Psicosis y kakon: el uso de drogas (en Pharmakon, N° 8, pp. 143–146)', año: '2000', tipo: 'Complementaria' },
          { autor: 'Freiría, M. J., Dobry, H. y Lairisa, R.', titulo: '"Patología dual": Diagnóstico y segregación (en Pharmakon, N° 8, pp. 119–123)', año: '2000', tipo: 'Complementaria' },
          { autor: 'Furst, P.', titulo: 'Alucinógenos y cultura', editorial: 'Fondo de Cultura Económica', año: '1980', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Los complejos familiares en la formación del individuo (en Otros escritos, pp. 19–33)', editorial: 'Paidós', año: '1938', tipo: 'Complementaria' },
          { autor: 'Laurent, E.', titulo: 'Pluralización de las clínicas y orientación hacia el síntoma (en Psicoanálisis y salud mental, pp. 15–32)', editorial: 'Tres Haches', año: '2000', tipo: 'Complementaria' },
          { autor: 'Morrone, S. et al.', titulo: 'Sobre la toxicomanía: penalizar o despenalizar (en Sinatra, E., Sujeto, Goce y Modernidad. Del hacer al decir, pp. 41–51)', editorial: 'Plural', año: '1998', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 3. Teoría y Técnica de la Clínica Cognitivo Comportamental (Cód. 771)
  {
    id: 'clinica-cognitivo-comportamental',
    nombre: 'Teoría y Técnica de la Clínica Cognitivo Comportamental',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Materia electiva del Ciclo de Formación Profesional que introduce los fundamentos teóricos, los recursos técnicos y las áreas de aplicación de la familia de psicoterapias cognitivo-comportamentales clásicas y contextuales. Abarca desde la conceptualización de caso y el abordaje de los trastornos emocionales hasta los tratamientos para trastornos de la personalidad y la práctica basada en la evidencia.',
    objetivos: [
      'Conocer los principios teóricos y empíricos que sustentan las diferentes psicoterapias cognitivo-comportamentales, así como sus técnicas de tratamiento más representativas.',
      'Conocer las principales áreas de aplicación clínica del enfoque cognitivo-comportamental, incluyendo trastornos emocionales, trastornos alimentarios y trastornos de la personalidad.',
      'Apropiarse de herramientas metodológicas de seguimiento y evaluación de resultados terapéuticos y reflexionar acerca de los principios éticos propios de esta práctica.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 771)',
        titular: 'Eduardo Keegan',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=771&anio=2026&cuatrimestre=2',
        enfoque: 'Ofrece un panorama actualizado e introductorio de la familia de las terapias cognitivo-conductuales (TCC), abarcando tanto los modelos clásicos como las terapias contextuales, transdiagnósticas y basadas en procesos (DBT, RO-DBT, terapia de esquemas, terapia focalizada en la compasión y mindfulness). Se organiza en seis módulos que desarrollan: el surgimiento histórico, las teorías conductistas del aprendizaje y los sistemas cognitivo y emocional (Módulo I); la evaluación diagnóstica, el análisis funcional y la conceptualización de caso (Módulo II); las estrategias e intervenciones conductuales, cognitivas y emocionales para depresión, ansiedad y trastornos alimentarios (Módulo III); las limitaciones del modelo estándar ante trastornos de la personalidad y las tecnologías de aceptación y cambio —validación, compasión, mindfulness y sobrecontrol en RO-DBT— (Módulo IV); el apoyo empírico, estudios de resultados/procesos y prácticas basadas en la evidencia (Módulo V); y la formación, entrenamiento y supervisión de terapeutas (Módulo VI). Se dicta en el 1° cuatrimestre con una carga de 4 horas cátedra semanales (2 horas de clases teóricas y 2 horas de trabajos prácticos). Los trabajos prácticos articulan sistemáticamente los conceptos mediante mapas conceptuales, viñetas clínicas, hojas de trabajo y ejercicios de role play de entrevistas e intervenciones.',
        evaluacion: 'Se exige un mínimo del 75% de asistencia tanto a las clases teóricas como a los trabajos prácticos y aprobar 2 instancias de evaluación presenciales (una a mediados y otra al final del cuatrimestre). El primer parcial es presencial con formato de elección múltiple y el segundo parcial es presencial de carácter integrador, articulando contenidos teóricos con un caso clínico. Promoción Sin Examen Final: aprobar ambas instancias de evaluación con nota no inferior a 7 (siete) puntos en cada una. Promoción Con Examen Final: aprobar ambos parciales manteniendo la regularidad y rendir examen final.',
        bibliografia: [
          // Módulo I
          { autor: 'Hofmann, S. F. y Hayes, S. C.', titulo: 'The history and status of CBT as an evidence-based therapy (en Hayes, S. C. y Hofmann, S. F., eds., Process-based CBT, pp. 7–21)', editorial: 'Springer', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo I · Surgimiento histórico, teorías del aprendizaje y sistemas cognitivo y emocional' },
          { autor: 'Wenzel, A.', titulo: 'The therapeutic relationship (en Handbook of cognitive behavioral therapy: Overview and approaches, pp. 175–203)', editorial: 'American Psychological Association', año: '2021', tipo: 'Obligatoria', unidad: 'Módulo I · Surgimiento histórico, teorías del aprendizaje y sistemas cognitivo y emocional' },
          { autor: 'Tolin, D. F.', titulo: 'Doing CBT: A comprehensive guide to working with behaviors, thoughts, and emotions (Caps. 2–4)', editorial: 'The Guilford Press', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo I · Surgimiento histórico, teorías del aprendizaje y sistemas cognitivo y emocional' },
          { autor: 'Tolin, D. F.', titulo: 'Doing CBT: A comprehensive guide to working with behaviors, thoughts, and emotions (Cap. 1 · Prácticos)', editorial: 'The Guilford Press', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo I · Surgimiento histórico, teorías del aprendizaje y sistemas cognitivo y emocional' },

          // Módulo II
          { autor: 'Tolin, D. F.', titulo: 'Doing CBT: A comprehensive guide to working with behaviors, thoughts, and emotions (Cap. 5)', editorial: 'The Guilford Press', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo II · Conceptualización de caso y evaluación' },
          { autor: 'Beck, J. S.', titulo: 'Terapia cognitiva: conceptos básicos y profundización (Introducción, pp. 17–30)', editorial: 'Gedisa', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo II · Conceptualización de caso y evaluación' },
          { autor: 'Persons, J.', titulo: 'The case formulation approach to cognitive-behavior therapy (Cap. 3 · Prácticos)', editorial: 'The Guilford Press', año: '2008', tipo: 'Obligatoria', unidad: 'Módulo II · Conceptualización de caso y evaluación' },
          { autor: 'Beck, J. S.', titulo: 'Set de hojas de trabajo para terapia cognitivo-conductual (Prácticos)', editorial: 'Beck Institute for Cognitive Behavior Therapy', año: '2017', tipo: 'Obligatoria', unidad: 'Módulo II · Conceptualización de caso y evaluación' },

          // Módulo III
          { autor: 'Beck, A. T. y Clark, D. A.', titulo: 'Terapia cognitiva de los trastornos de ansiedad: ciencia y práctica (Caps. 1–2)', editorial: 'Desclée De Brouwer', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'Keegan, E.', titulo: 'Terapia y tratamiento cognitivo-conductual de la depresión (en Barenbaum, R. y Conti, N., eds., Programa de actualización en psiquiatría, pp. 149–184)', editorial: 'Panamericana', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'Keegan, E.', titulo: 'La salud mental en la perspectiva cognitivo-conductual (en Vertex: Revista Argentina de Psiquiatría, 23(105), pp. 52–56)', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'Rutsztein, G.', titulo: 'Teoría y terapia cognitiva de los trastornos alimentarios (en Diagnosis: Publicación científica de Fundación Prosam, 6(1), pp. 11–26)', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'Beck, A. T., Rush, A. J., Shaw, B. F. y Emery, G.', titulo: 'Visión general: El papel de las emociones en la terapia cognitiva (en Terapia cognitiva de la depresión, pp. 11–42 y 43–50 · Prácticos)', editorial: 'Desclée De Brouwer', año: '1979', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'Sacco, W. P. y Beck, A. T.', titulo: 'Teoría y terapia cognitiva (en Beckham, E. E. y Leber, W. R., eds., Handbook of depression, pp. 329–351 · Prácticos)', editorial: 'The Guilford Press', año: '1995', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'López, J., Tarruella, C. y Keegan, E.', titulo: 'Cuadernillo de viñetas (Ficha de cátedra · Prácticos)', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },
          { autor: 'Ruiz Fernández, M. Á., Díaz García, M. I. y Villalobos Crespo, A.', titulo: 'Terapia cognitiva (en Manual de técnicas de intervención cognitivo-conductuales, pp. 363–404 · Prácticos)', editorial: 'Desclée De Brouwer', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo III · Trastornos del estado de ánimo, ansiedad, trastornos alimentarios y técnicas de intervención' },

          // Módulo IV
          { autor: 'Beck, A. T., Freeman, A. y Davis, D. D.', titulo: 'Terapia cognitiva de los trastornos de la personalidad (Caps. 1–2)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Didonna, F.', titulo: 'Manual clínico de mindfulness (Cap. 1)', editorial: 'Desclée De Brouwer', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Keegan, E.', titulo: 'Abordaje cognitivo del trastorno límite de la personalidad (en Vertex: Revista Argentina de Psiquiatría, 15, pp. 287–294)', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Young, J. E., Klosko, J. S. y Weishaar, M. E.', titulo: 'Schema therapy: Conceptual model (en Schema therapy: A practitioner’s guide)', editorial: 'The Guilford Press', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Dimeff, L. A. y Linehan, M. M.', titulo: 'Dialectical behavior therapy in a nutshell [Terapia dialéctico-conductual: una síntesis] (en The California Psychologist, 34(3), pp. 10–13)', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Keegan, E.', titulo: 'Terapia focalizada en la compasión (en Garay, C. y Korman, G., comps., Innovaciones en los modelos cognitivo-conductuales, pp. 158–189)', editorial: 'Akadia', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Lynch, T. R.', titulo: 'Terapia dialéctico-conductual radicalmente abierta: Teoría y práctica (Caps. 1 y 2 · Prácticos)', editorial: 'Tres Olas Ediciones', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },
          { autor: 'Lynch, T. R.', titulo: 'Manual de habilidades de la terapia dialéctico-conductual radicalmente abierta (RO-DBT) (Cap. 1 · Prácticos)', editorial: 'Tres Olas Ediciones', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo IV · Terapia cognitiva de los trastornos de personalidad y terapias contextuales' },

          // Módulo V
          { autor: 'Hofmann, S. G., Asnaani, A., Vonk, I. J., Sawyer, A. T. y Fang, A.', titulo: 'The efficacy of cognitive-behavioral therapy: A review of meta-analyses (en Cognitive Therapy and Research, 36(5), pp. 427–440)', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo V · Apoyo empírico de las terapias cognitivo-comportamentales' },
          { autor: 'Kichik, R.', titulo: 'Introducción a las intervenciones psicológicas basadas en evidencia (Ficha de cátedra, Facultad de Psicología, UBA)', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo V · Apoyo empírico de las terapias cognitivo-comportamentales' },

          // Módulo VI
          { autor: 'Keegan, E.', titulo: 'Supervisión y desarrollo de competencias en terapia cognitivo-conductual (en AA.VV., Aportes del siglo XXI a las terapias cognitivas, pp. 69–92)', editorial: 'Catrec', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo VI · Formación, entrenamiento y supervisión' },

          // Complementaria destacada (bibliografía optativa del programa)
          { autor: 'Keegan, E.', titulo: 'Escritos de psicoterapia cognitiva', editorial: 'EUDEBA', año: '2007', tipo: 'Complementaria' },
          { autor: 'Barlow, D. y Durand, V.', titulo: 'Psicología anormal: Un enfoque integral', editorial: 'Thomson', año: '2001', tipo: 'Complementaria' },
          { autor: 'Leahy, R.', titulo: 'Técnicas de terapia cognitiva (2da ed.)', editorial: 'Akadia', año: '2018', tipo: 'Complementaria' },
          { autor: 'Leahy, R., Holland, S. y McGinn, L.', titulo: 'Treatment plans and interventions for depression and anxiety disorders (2nd ed.)', editorial: 'The Guilford Press', año: '2012', tipo: 'Complementaria' },
          { autor: 'Semerari, A.', titulo: 'Historia, teorías y técnicas de la psicoterapia cognitiva', editorial: 'Paidós', año: '2002', tipo: 'Complementaria' },
          { autor: 'Tolin, D. F.', titulo: 'Doing CBT: A comprehensive guide to working with behaviors, thoughts, and emotions (Caps. 9–19)', editorial: 'The Guilford Press', año: '2016', tipo: 'Complementaria' },
          { autor: 'Lynch, T. R.', titulo: 'Manual de habilidades de la terapia dialéctico-conductual radicalmente abierta (RO-DBT) (Cap. 4)', editorial: 'Tres Olas Ediciones', año: '2024', tipo: 'Complementaria' },
          { autor: 'Beck, A. T., Rush, A. J., Shaw, B. F. y Emery, G.', titulo: 'Terapia cognitiva de la depresión', editorial: 'Desclée De Brouwer', año: '1979', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Usos del Síntoma (Cód. 807)
  {
    id: 'usos-del-sintoma',
    nombre: 'Usos del Síntoma',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional que toma al síntoma como referencia clínica principal para la conducción y eficacia de los tratamientos desde el psicoanálisis de orientación lacaniana. Recorre las variaciones del concepto desde Freud hasta la última enseñanza de Lacan en articulación con casuística actual y testimonios del dispositivo del Pase.',
    objetivos: [
      'Diferenciar conceptualmente el síntoma de otras manifestaciones clínicas, reconociendo sus características formales y estructurales.',
      'Recortar y localizar el síntoma en materiales clínicos publicados, apreciando su relevancia como referente fundamental del acto analítico y de las decisiones en la dirección de la cura.',
      'Recorrer los distintos momentos de una cura en los que el síntoma varía y exige posiciones diversas del analista, reflexionando sobre sus efectos terapéuticos y propiamente analíticos.',
      'Incorporar las principales referencias conceptuales sobre los usos del síntoma en la clínica psicoanalítica y apreciar su implicancia y alcance ético.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 807)',
        titular: 'Marcelo Mazzuca',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=807&anio=2026&cuatrimestre=2',
        enfoque: 'Desarrolla un trabajo teórico-clínico desde el psicoanálisis de orientación lacaniana centrado en la noción de síntoma —no como mero padecimiento a eliminar sino como hecho necesario y manera singular de gozar del inconsciente— tomando referentes clave de la última enseñanza de Lacan. El espacio de teóricos se organiza en tres unidades: el conocimiento del síntoma y el método analítico (ruptura con el discurso médico, modelo histérico y diagnóstico por el síntoma); el sentido del síntoma y el discurso analítico (histerización, principio de abstinencia, los cuatro discursos y el síntoma como lo que viene de lo real); y el saber-hacer con el síntoma y el acto analítico (transformaciones en la cura, coordenadas freudianas y lacanianas del fin de análisis, identificación con el síntoma y práctica del Pase). En los trabajos prácticos se abordan casos clínicos actuales de instituciones públicas y consulta privada junto con testimonios del dispositivo del Pase, organizados en tres coordenadas sobre la presentación del síntoma, la estrategia de la transferencia y la táctica de la interpretación ante lo incurable. Se dicta en el 1° cuatrimestre con 4 horas cátedra semanales (2 horas de Teóricos y 2 horas de Trabajos Prácticos).',
        evaluacion: 'Consta de 2 exámenes parciales escritos e individuales, con un requisito del 75% de asistencia a las actividades obligatorias. El primer parcial es escrito y presencial y evalúa los contenidos del programa de teóricos; el segundo parcial es un escrito domiciliario basado en uno de los casos clínicos del programa de prácticos, diseñado metodológicamente para colaborar con la elaboración de la tesina de grado. Promoción Sin Examen Final: aprobar cada evaluación con un mínimo de 7 (siete) puntos. Promoción Con Examen Final: obtener una calificación mínima de 4 (cuatro) e inferior a 7 (siete) puntos en las evaluaciones y rendir examen final oral.',
        bibliografia: [
          // Bibliografía general de cátedra
          { autor: 'AA.VV.', titulo: 'Usos del síntoma en la clínica psicoanalítica', editorial: 'La Nave de los Locos', año: '2023', tipo: 'Obligatoria', unidad: 'Bibliografía general de cátedra' },
          { autor: 'AA.VV.', titulo: 'La lógica del caso en la clínica psicoanalítica', editorial: 'La Nave de los Locos', año: '2025', tipo: 'Obligatoria', unidad: 'Bibliografía general de cátedra' },

          // Unidad 1
          { autor: 'Freud, S.', titulo: 'Estudios sobre la histeria (Caps. 2 "Historiales clínicos", pp. 45–194, y 4 "Sobre la psicoterapia", pp. 261–310, en Obras Completas, Vol. II)', editorial: 'Amorrortu', año: '1893–1895', tipo: 'Obligatoria', unidad: 'Unidad 1 · El conocimiento del síntoma y el método analítico' },
          { autor: 'Freud, S.', titulo: 'Tres ensayos para una teoría sexual (Cap. 1, pto. 4, pp. 148–152, en Obras Completas, Vol. VII)', editorial: 'Amorrortu', año: '1905', tipo: 'Obligatoria', unidad: 'Unidad 1 · El conocimiento del síntoma y el método analítico' },
          { autor: 'Freud, S.', titulo: 'El uso de la interpretación de los sueños en el psicoanálisis (en Obras Completas, Vol. XII, pp. 83–92)', editorial: 'Amorrortu', año: '1911', tipo: 'Obligatoria', unidad: 'Unidad 1 · El conocimiento del síntoma y el método analítico' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Caps. 2, 3 y 4, pp. 87–97, en Obras Completas, Vol. XX)', editorial: 'Amorrortu', año: '1925', tipo: 'Obligatoria', unidad: 'Unidad 1 · El conocimiento del síntoma y el método analítico' },
          { autor: 'Lacan, J.', titulo: 'Psicoanálisis y medicina (en Intervenciones y textos I, pp. 86–99)', editorial: 'Manantial', año: '1966', tipo: 'Obligatoria', unidad: 'Unidad 1 · El conocimiento del síntoma y el método analítico' },
          { autor: 'Lacan, J.', titulo: 'Introducción a la edición alemana de un primer volumen de los Escritos (en Otros Escritos, pp. 582–585)', editorial: 'Paidós', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad 1 · El conocimiento del síntoma y el método analítico' },

          // Unidad 2
          { autor: 'Freud, S.', titulo: 'Psicopatología de la vida cotidiana (Cap. "El trastocar de las cosas confundido", ejemplo C, pp. 163–164, en Obras Completas, Vol. VI)', editorial: 'Amorrortu', año: '1901', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Freud, S.', titulo: '16ª Conferencia: Psicoanálisis y psiquiatría (en Obras Completas, Vol. XVI)', editorial: 'Amorrortu', año: '1916', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Freud, S.', titulo: '17ª Conferencia: El sentido de los síntomas (en Obras Completas, Vol. XVI, pp. 235–248)', editorial: 'Amorrortu', año: '1916', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Freud, S.', titulo: 'Nuevos caminos de la terapia psicoanalítica (en Obras Completas, Vol. XVII, pp. 155–161)', editorial: 'Amorrortu', año: '1919', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 3: Las psicosis (Clase 1, pto. 3)', editorial: 'Paidós', año: '1955–1956', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de la psicosis (Cap. 1, ptos. 2, 3 y 4, en Escritos 2)', editorial: 'Siglo XXI', año: '1958', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 17: El reverso del psicoanálisis (Clases 1, 2 y 3, pp. 9–56)', editorial: 'Paidós', año: '1969–1970', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },
          { autor: 'Lacan, J.', titulo: 'Conferencia de Ginebra sobre el síntoma (en Intervenciones y textos II, pp. 123–132)', editorial: 'Manantial', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 2 · El sentido del síntoma y el discurso analítico' },

          // Unidad 3
          { autor: 'Freud, S.', titulo: 'Psicología de las masas y análisis del yo (Caps. 7, 8 y 10, en Obras Completas)', editorial: 'Amorrortu', año: '1921', tipo: 'Obligatoria', unidad: 'Unidad 3 · El saber-hacer con el síntoma y el acto analítico' },
          { autor: 'Freud, S.', titulo: 'Análisis terminable e interminable (Caps. 1, 2, 3, 7 y 8, pp. 219–233 y 248–254, en Obras Completas, Vol. XXIII)', editorial: 'Amorrortu', año: '1937', tipo: 'Obligatoria', unidad: 'Unidad 3 · El saber-hacer con el síntoma y el acto analítico' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (Cap. V, ptos. 13, 15, 16 y 17, pp. 610–620, en Escritos II)', editorial: 'Siglo XXI', año: '1958', tipo: 'Obligatoria', unidad: 'Unidad 3 · El saber-hacer con el síntoma y el acto analítico' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 24: El fracaso del inconsciente es el amor (Clase del 16/11/1976, inédito)', año: '1976–1977', tipo: 'Obligatoria', unidad: 'Unidad 3 · El saber-hacer con el síntoma y el acto analítico' },

          // Prácticos · Casos clínicos y testimonios del Pase
          { autor: 'AA.VV.', titulo: 'Casos clínicos (Ficha de cátedra · Prácticos)', año: '2014', tipo: 'Obligatoria', unidad: 'Prácticos · Casos clínicos y testimonios del Pase (Coordenadas 1 a 3)' },
          { autor: 'AA.VV.', titulo: 'Lo que pasa en el pase (Publicación N° 2, Asociación América Latina Norte · Foro del Campo Lacaniano de Medellín · Prácticos)', año: '2011', tipo: 'Obligatoria', unidad: 'Prácticos · Casos clínicos y testimonios del Pase (Coordenadas 1 a 3)' },
          { autor: 'Grinbaum, G.', titulo: 'Testimonios de pase (Ficha de cátedra · Prácticos)', año: '2015', tipo: 'Obligatoria', unidad: 'Prácticos · Casos clínicos y testimonios del Pase (Coordenadas 1 a 3)' },
          { autor: 'Assef, J.', titulo: 'Testimonio 1 (Ficha de cátedra · Prácticos)', año: '2021', tipo: 'Obligatoria', unidad: 'Prácticos · Casos clínicos y testimonios del Pase (Coordenadas 1 a 3)' },

          // Complementaria destacada (totalidad de lecturas optativas del programa)
          { autor: 'Freud, S.', titulo: 'Consejos al médico sobre el tratamiento psicoanalítico (en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1912', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Sobre la iniciación del tratamiento (en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1913', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Recordar, repetir, reelaborar (en Obras Completas, Vol. XII)', editorial: 'Amorrortu', año: '1914', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: '27ª Conferencia: La transferencia (en Obras Completas, Vol. XVI)', editorial: 'Amorrortu', año: '1916', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (Cap. I, en Escritos II)', editorial: 'Siglo XXI', año: '1958', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Clínica de la Discapacidad y Problemas en el Desarrollo Infantil (Cód. 808)
  {
    id: 'clinica-discapacidad-infantil',
    nombre: 'Clínica de la Discapacidad y Problemas en el Desarrollo Infantil',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Clínica del Ciclo de Formación Profesional orientada a la intervención clínica temprana, psicoanalítica e interdisciplinaria con bebés y niños con discapacidad y/o problemas en el desarrollo infantil. Problematiza el anudamiento entre lo real orgánico, el lenguaje y la constitución subjetiva, abarcando el juego, el lugar de los padres, el diagnóstico diferencial y los procesos de inclusión.',
    objetivos: [
      'Conocer e indagar las principales cuestiones de la intervención psicoanalítica temprana oportuna e interdisciplinaria en la discapacidad y los problemas del desarrollo infantil, diferenciando clínica de la discapacidad, trastornos y problemas del desarrollo.',
      'Estudiar las principales causas y factores de riesgo de discapacidad infantil y los cuadros orgánicos más frecuentes, articulando neurodesarrollo, neuroplasticidad cerebral y constitución subjetiva.',
      'Establecer la función central del juego y sus límites en transferencia como articulador entre estructura, desarrollo y lo real orgánico.',
      'Conceptualizar las relaciones y el diagnóstico diferencial entre discapacidad, autismo y psicosis en la infancia, precisando alcances, límites y principios éticos en la dirección de la cura.',
      'Analizar el lugar de los padres, el equipo interdisciplinario y el marco de derechos para la inclusión educativa, laboral y social de las personas con discapacidad.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 808)',
        titular: 'Norma Bruner',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=808&anio=2026&cuatrimestre=2',
        enfoque: 'Propone una clínica psicoanalítica e interdisciplinaria en problemas del desarrollo infantil que interroga la concepción del sujeto y la ética de la dirección de la cura, en diálogo con aportes contemporáneos de la genética humana (epigenética) y la neurología (neuroplasticidad cerebral). A través de doce ejes temáticos aborda la problematización de la discapacidad y el desarrollo; el debate crítico frente a la medicalización y las clasificaciones diagnósticas (DSM-IV/V, CIE-10, CIF-IA) junto a la Convención Internacional de Derechos (Ley 26.378); las bases neurofisiológicas y los factores de riesgo tempranos; la interdisciplina como posición ética; la constitución del sujeto psíquico, las funciones materna y paterna y la filiación; el diagnóstico diferencial y los bordes entre discapacidad, autismo y psicosis en la infancia; el estatuto clínico del juego y los juegos unarios infantiles; las configuraciones de la transferencia y el trabajo con padres; y la inclusión escolar, integración y vida independiente. Se dicta en el 1° cuatrimestre de manera presencial con apoyatura del campus virtual y una carga de 4 horas cátedra semanales (2 horas de teóricos con invitados especialistas y 2 horas de trabajos prácticos centrados en debate bibliográfico y articulación de casos clínicos). Forma parte del mismo proyecto pedagógico que la Práctica Profesional Cód. 722 ("El Juego en los Límites"), ofreciendo actividades optativas de articulación teórico-clínica en la facultad e instituciones vinculadas.',
        evaluacion: 'Se rinden 2 evaluaciones parciales: la primera de modalidad presencial hacia la semana 8 y la segunda de modalidad domiciliaria entregada por campus virtual hacia la semana 12, con un requisito de 75% de asistencia tanto a teóricos como a prácticos. Promoción Sin Examen Final: obtener un mínimo de 7 (siete) puntos en cada una de las dos evaluaciones. Promoción Con Examen Final: obtener un mínimo de 4 (cuatro) puntos en cada evaluación (con posibilidad de rendir un recuperatorio en caso de desaprobar alguna de las dos instancias) y aprobar examen final.',
        bibliografia: [
          // Eje 1
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Cap. 1: "El juego en los límites")', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 1 · La discapacidad y el desarrollo humano' },
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Cap. 2: "Clínica de la discapacidad en los problemas de desarrollo infantil")', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 1 · La discapacidad y el desarrollo humano' },
          { autor: 'Jerusalinsky, A.', titulo: 'Desarrollo y psicoanálisis (en Psicoanálisis en problemas del desarrollo infantil)', editorial: 'Nueva Visión', año: '1988', tipo: 'Obligatoria', unidad: 'Eje 1 · La discapacidad y el desarrollo humano' },
          { autor: 'Joly, E.', titulo: 'El lugar de la persona sujetada por la discapacidad. Pensar y construir desde la incertidumbre (en Bruner, N., comp., El juego en los límites II)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 1 · La discapacidad y el desarrollo humano' },

          // Eje 2
          { autor: 'APA', titulo: 'DSM-IV. Breviario. Criterios Diagnósticos: Trastornos de inicio en la infancia, niñez o la adolescencia', editorial: 'Masson', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },
          { autor: 'Bercherie, P.', titulo: 'La clínica psiquiátrica del niño (en Ornicar?, N° 26)', año: '1983', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },
          { autor: 'ONU', titulo: 'Convención Internacional de los Derechos de las Personas con Discapacidad (Resolución 60/232) y Ley 26.378 de ratificación en Argentina', año: '2005–2008', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },
          { autor: 'OMS', titulo: 'Definiciones de discapacidad según CIF, CIE-9, CIE-10 y CIF-IA (Clasificación Internacional del Funcionamiento de la Discapacidad y la Salud para la Infancia y la Adolescencia)', año: '2006–2012', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },
          { autor: 'Jáuregui, M. y Marchevsky, M.', titulo: 'Enfoque histórico de la discapacidad. Definiciones (Material de cátedra)', año: '2016', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },
          { autor: 'Karlen, H.', titulo: 'Sujeción o sumisión en niños con problemas en el desarrollo (en Bruner, N., comp., El juego en los límites II, Cap. 12)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },
          { autor: 'Levin, A.', titulo: '¿Qué determina la discapacidad en la infancia? Un estudio sobre la certificación estatal (en Bruner, N., comp., El juego en los límites II, Cap. 17)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 2 · El niño del diagnóstico y las clasificaciones actuales' },

          // Eje 3
          { autor: 'Foster, O.', titulo: 'Psiquiatría, psicoanálisis y neurociencias en la clínica de la primera infancia hoy (en Bruner, N., comp., El juego en los límites)', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 3 · Bases neurofisiológicas del desarrollo y el sujeto en la infancia' },
          { autor: 'Jerusalinsky, A.', titulo: 'Desarrollo y maduración (en Psicoanálisis en problemas en el desarrollo infantil)', editorial: 'Nueva Visión', año: '1988', tipo: 'Obligatoria', unidad: 'Eje 3 · Bases neurofisiológicas del desarrollo y el sujeto en la infancia' },
          { autor: 'Seda, J.', titulo: 'El derecho a la educación de los niños con discapacidad intelectual (en Bruner, N., comp., El juego en los límites II, Cap. 16)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 3 · Bases neurofisiológicas del desarrollo y el sujeto en la infancia' },
          { autor: 'Taratuto, N.', titulo: 'Factores de riesgo de discapacidad y/o problemas en el desarrollo en la gestación, embarazo y primeros tiempos de vida (Material de cátedra)', año: '2018', tipo: 'Obligatoria', unidad: 'Eje 3 · Bases neurofisiológicas del desarrollo y el sujeto en la infancia' },

          // Eje 4
          { autor: 'Coriat, E.', titulo: 'El lugar del psicoanalista en un equipo interdisciplinario (en Bruner, N., comp., El juego en los límites)', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 4 · Intervención clínica temprana e interdisciplinaria' },
          { autor: 'País, A.', titulo: 'De una tragedia a la construcción de un destino (en Escritos de la Infancia, N° 5)', editorial: 'FEPI', año: '1995', tipo: 'Obligatoria', unidad: 'Eje 4 · Intervención clínica temprana e interdisciplinaria' },
          { autor: 'Coriat, E.', titulo: 'Aportes del psicoanálisis a la clínica de bebés (en El psicoanálisis en la clínica de bebés y niños pequeños)', editorial: 'De la Campana', año: '1996', tipo: 'Obligatoria', unidad: 'Eje 4 · Intervención clínica temprana e interdisciplinaria' },
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Caps. 1 y 2)', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 4 · Intervención clínica temprana e interdisciplinaria' },

          // Eje 5
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Caps. 1 y 2)', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 5 · La constitución del sujeto psíquico como fin' },
          { autor: 'Jerusalinsky, A.', titulo: 'El juego en los límites: las monerías (en Bruner, N., comp., El juego en los límites)', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 5 · La constitución del sujeto psíquico como fin' },
          { autor: 'Jerusalinsky, A.', titulo: 'Función materna y feminidad (en Psicoanálisis del autismo)', editorial: 'Nueva Visión', año: '2011', tipo: 'Obligatoria', unidad: 'Eje 5 · La constitución del sujeto psíquico como fin' },
          { autor: 'Yankelevich, H.', titulo: 'Conclusiones Parte I: ¿Qué es una madre? (en Ensayos sobre el autismo y psicosis)', editorial: 'Kliné', año: '1998', tipo: 'Obligatoria', unidad: 'Eje 5 · La constitución del sujeto psíquico como fin' },
          { autor: 'Yankelevich, H.', titulo: 'La función materna (en Ensayos sobre el autismo y psicosis)', editorial: 'Letra Viva', año: '2010', tipo: 'Obligatoria', unidad: 'Eje 5 · La constitución del sujeto psíquico como fin' },

          // Eje 6
          { autor: 'Jerusalinsky, A.', titulo: 'Aspectos constitucionales del bebé y su influencia en la relación madre-hijo (en Psicoanálisis del autismo)', editorial: 'Nueva Visión', año: '2011', tipo: 'Obligatoria', unidad: 'Eje 6 · Aspectos constitucionales y relación madre-hijo' },
          { autor: 'Winnicott, D.', titulo: 'Papel del espejo de la madre y la familia en el desarrollo del niño (en Realidad y juego)', editorial: 'Gedisa', año: '1971', tipo: 'Obligatoria', unidad: 'Eje 6 · Aspectos constitucionales y relación madre-hijo' },
          { autor: 'Lacan, J.', titulo: 'Dos notas sobre el niño (en Intervenciones y textos II)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Eje 6 · Aspectos constitucionales y relación madre-hijo' },

          // Eje 7
          { autor: 'Bruner, N.', titulo: 'Cuando con ESO no se juega: discapacidad, autismo y psicosis en la infancia (en El juego en los límites II, Cap. 2)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 7 · Discapacidad, autismo y psicosis en la infancia' },
          { autor: 'Mannoni, M.', titulo: 'La relación fantasmática del niño con su madre (en El niño retrasado y su madre)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Eje 7 · Discapacidad, autismo y psicosis en la infancia' },
          { autor: 'Lefort, R. y Lefort, R.', titulo: 'Contribución al estudio de las psicosis infantiles con una referencia al Edipo (en Infancia alienada)', editorial: 'Saltés', año: '1967', tipo: 'Obligatoria', unidad: 'Eje 7 · Discapacidad, autismo y psicosis en la infancia' },
          { autor: 'Jerusalinsky, A. y Yankelevich, H.', titulo: 'Qué nos enseña la clínica del autismo hoy (en Bruner, N., comp., El juego en los límites)', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 7 · Discapacidad, autismo y psicosis en la infancia' },

          // Eje 8
          { autor: 'Bruner, N.', titulo: 'Los juegos unarios infantiles (en El juego en los límites II, Cap. 1)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 8 · El juego en la clínica: juego e infancia' },
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Cap. 1: "El juego en los límites")', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 8 · El juego en la clínica: juego e infancia' },
          { autor: 'Jerusalinsky, A.', titulo: 'La educación, ¿es terapéutica? (en Escritos de la Infancia, N° 4)', editorial: 'FEPI', año: '1994', tipo: 'Obligatoria', unidad: 'Eje 8 · El juego en la clínica: juego e infancia' },

          // Eje 9
          { autor: 'Bruner, N.', titulo: 'Cuando con ESO no se juega: discapacidad, autismo y psicosis en la infancia (en El juego en los límites II, Cap. 2)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 9 · El juego en las prácticas con niños con discapacidad y problemas en el desarrollo' },
          { autor: 'Bruner, N.', titulo: 'El juego en los límites (Cap. 1: "El juego en los límites")', editorial: 'EUDEBA', año: '2012', tipo: 'Obligatoria', unidad: 'Eje 9 · El juego en las prácticas con niños con discapacidad y problemas en el desarrollo' },
          { autor: 'Winnicott, D.', titulo: 'Objetos transicionales y fenómenos transicionales (en Realidad y juego)', editorial: 'Gedisa', año: '1971–1972', tipo: 'Obligatoria', unidad: 'Eje 9 · El juego en las prácticas con niños con discapacidad y problemas en el desarrollo' },
          { autor: 'Peaguda, S.', titulo: 'A qué jugamos con los bebés: precursores del fort-da (en Escritos de la Infancia, N° 8)', editorial: 'FEPI', año: '1997', tipo: 'Obligatoria', unidad: 'Eje 9 · El juego en las prácticas con niños con discapacidad y problemas en el desarrollo' },

          // Eje 10
          { autor: 'Jerusalinsky, A.', titulo: 'La dirección de la cura que no se cura (en Psicoanálisis en problemas del desarrollo infantil)', editorial: 'Nueva Visión', año: '1988', tipo: 'Obligatoria', unidad: 'Eje 10 · La transferencia y sus configuraciones' },
          { autor: 'Bruner, N.', titulo: 'La demanda parental y su relación con la historia (en Revista Intersecciones Psi, N° 31, Facultad de Psicología, UBA)', año: '2019', tipo: 'Obligatoria', unidad: 'Eje 10 · La transferencia y sus configuraciones' },

          // Eje 11
          { autor: 'Coriat, E.', titulo: 'Problemas de los padres, problemas de los psicoanalistas (en El psicoanálisis en la clínica de bebés y niños pequeños)', editorial: 'De la Campana', año: '1996', tipo: 'Obligatoria', unidad: 'Eje 11 · El lugar de los padres en el tratamiento' },
          { autor: 'Flesler, A.', titulo: 'Los padres y la transferencia (en El niño en análisis y el lugar de los padres)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Eje 11 · El lugar de los padres en el tratamiento' },
          { autor: 'Freud, S.', titulo: 'Conferencia 34: Esclarecimientos, aplicaciones, orientaciones (en Obras Completas, Tomo XXII)', editorial: 'Amorrortu', año: '1933', tipo: 'Obligatoria', unidad: 'Eje 11 · El lugar de los padres en el tratamiento' },

          // Eje 12
          { autor: 'Baraldi, C.', titulo: 'Primera parte: De la psicopedagogía al psicoanálisis (en Aprender, la aventura de soportar el equívoco)', editorial: 'Homo Sapiens', año: '2002', tipo: 'Obligatoria', unidad: 'Eje 12 · Inclusión, integración y vida independiente' },
          { autor: 'Canniza de Páez, S.', titulo: 'Educación para la independencia. Educación para la autonomía y el trabajo (en Desafíos para la escuela inclusiva)', editorial: 'Noveduc', año: '1998', tipo: 'Obligatoria', unidad: 'Eje 12 · Inclusión, integración y vida independiente' },
          { autor: 'Echeita, G.', titulo: '¿Por qué hablamos de educación inclusiva? La inclusión educativa como prevención para la exclusión social (en Educación para la inclusión o educación sin inclusiones)', editorial: 'Narcea', año: '2008', tipo: 'Obligatoria', unidad: 'Eje 12 · Inclusión, integración y vida independiente' },
          { autor: 'Karlen, H.', titulo: 'Sujeción o sumisión en niños con problemas en el desarrollo (en Bruner, N., comp., El juego en los límites II, Cap. 12)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 12 · Inclusión, integración y vida independiente' },
          { autor: 'Marchevsky, M.', titulo: 'Inclusión e interdisciplina: ¿quién va a la escuela? (Material de cátedra)', año: '2013', tipo: 'Obligatoria', unidad: 'Eje 12 · Inclusión, integración y vida independiente' },
          { autor: 'Páez, S.', titulo: 'El rol de la familia en la vida de las personas con discapacidad (en Bruner, N., comp., El juego en los límites II, Cap. 15)', editorial: 'EUDEBA', año: '2020', tipo: 'Obligatoria', unidad: 'Eje 12 · Inclusión, integración y vida independiente' },

          // Complementaria destacada
          { autor: 'Ansermet, F. y Magistretti, P.', titulo: 'A cada cual su cerebro. Plasticidad neuronal e inconsciente (Caps. 1 y 5)', editorial: 'Katz Editores', año: '2006', tipo: 'Complementaria' },
          { autor: 'Najmanovich, D.', titulo: 'La interdisciplina. Artes y riesgos del arte dialógico', año: '2013', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'El estadio del espejo como formador de la función del yo [je] tal como se nos revela en la experiencia psicoanalítica (en Escritos 1)', editorial: 'Siglo XXI', año: '1985', tipo: 'Complementaria' },
          { autor: 'Muñoz, P.', titulo: 'El goce autista y el goce del autista (en Bruner, N., comp., El juego en los límites II, Cap. 11)', editorial: 'EUDEBA', año: '2020', tipo: 'Complementaria' },
          { autor: 'Agamben, G.', titulo: 'El país de los juguetes (en Infancia e historia)', editorial: 'Adriana Hidalgo', año: '2011', tipo: 'Complementaria' },
          { autor: 'Flesler, A.', titulo: 'El juego y su función para la clínica psicoanalítica con niños (en Bruner, N., comp., El juego en los límites)', editorial: 'EUDEBA', año: '2012', tipo: 'Complementaria' },
          { autor: 'Mathelin, C.', titulo: 'Clínica psicoanalítica con niños. Uvas verdes y dentera', editorial: 'Nueva Visión', año: '1994', tipo: 'Complementaria' },
          { autor: 'Rosato, A.', titulo: 'Prólogo (en Discapacidad e ideología de la normalidad. Desnaturalizar el déficit)', editorial: 'Noveduc', año: '2009', tipo: 'Complementaria' },
          { autor: 'Booth, T.', titulo: 'Índice de inclusión. Desarrollando el aprendizaje y la participación en las escuelas (en Escritos de la Infancia, N° 2)', editorial: 'FEPI', año: '2002', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 6. Clínica del Autismo y la Psicosis en la Infancia (Cód. 814)
  {
    id: 'clinica-autismo-psicosis-infancia',
    nombre: 'Clínica del Autismo y la Psicosis en la Infancia',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Materia electiva del Área Clínica del Ciclo de Formación Profesional que profundiza en el diagnóstico diferencial, la conceptualización y la dirección de la cura del autismo y las psicosis en la infancia desde el psicoanálisis de orientación lacaniana. Recorre la historia de las clasificaciones psiquiátricas, los aportes post-freudianos y kleinianos, los desarrollos lacanianos contemporáneos y el análisis de casos clásicos y ateneos clínicos.',
    objetivos: [
      'Adquirir conocimientos teóricos y clínicos sobre el autismo y la psicosis en la infancia desde la perspectiva psicoanalítica.',
      'Establecer distinciones diagnósticas diferenciales entre el encapsulamiento autista y el fenómeno psicótico, analizando sus trastornos del lenguaje y modos de presentación.',
      'Conocer las distintas orientaciones dentro del ámbito psicoanalítico relativas al autismo y la psicosis en la infancia y examinar las puntuaciones de Lacan que orientan la dirección de la cura.',
      'Analizar el uso diferenciado del objeto (objeto autista), el cuerpo y la transferencia en niños autistas y psicóticos, incluyendo el trabajo con padres e instituciones.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 814)',
        titular: 'Mauricio Beltrán',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=814&anio=2026&cuatrimestre=2',
        enfoque: 'Aborda el autismo —entendido no como enfermedad o déficit cognitivo sino como un funcionamiento subjetivo singular caracterizado por el retorno del goce sobre un borde— y las psicosis en la infancia (esquizofrenia, paranoia y psicosis no desencadenadas) desde el psicoanálisis de orientación lacaniana. El programa de clases teóricas comprende siete módulos: el surgimiento del autismo en Kanner, Asperger y los manuales diagnósticos (TGD y TEA); las psicosis en la infancia (metáfora paterna, fenómeno elemental, objeto voz y mirada, y el niño condensador de goce); la constitución subjetiva (alienación, separación y holofrase) y la diferenciación estructural entre autismo y psicosis; los enfoques post-freudianos y kleinianos (Mahler, Bettelheim, Meltzer y Tustin); la clínica lacaniana de Rosine y Robert Lefort y los desarrollos contemporáneos de Jean-Claude Maleval (objeto voz), Éric Laurent (forclusión del agujero y desplazamiento del borde) y Jacques-Alain Miller (forclusión del Uno); y la dirección de la cura, la práctica entre varios y los testimonios de autistas de alto nivel (Temple Grandin y Donna Williams). Se dicta en el 2° cuatrimestre con clases teóricas y trabajos prácticos que alternan quincenalmente el estudio de casos clásicos (Dick, Stanley, Joey, Timmy, Juan y Marie-Françoise) con ateneos clínicos de pacientes presentados por psicólogos tratantes, cierre audiovisual ("Otras voces" de Iván Ruiz) y participación opcional en actividades hospitalarias e institucionales.',
        evaluacion: 'Se rinde un primer examen parcial escrito sobre temas desarrollados en prácticos y teóricos y un segundo trabajo práctico individual domiciliario vinculado con la segunda parte de la materia, con requisito de 75% de asistencia tanto en prácticos como en teóricos. Promoción Sin Examen Final: obtener una nota de 7 puntos o superior tanto en el primer parcial como en el trabajo práctico individual. Promoción Con Examen Final: obtener una nota mínima de 4 puntos en cada instancia para mantener la regularidad y acceder al examen final. Recuperatorios: se dispone de un recuperatorio en caso de reprobar una instancia para regularizar y acceder al examen final, y de recuperatorio por ausencia justificada con certificación (enfermedad, motivos laborales o superposición horaria).',
        bibliografia: [
          // Módulo 1
          { autor: 'Acero Ruiz, I.', titulo: 'Posición psicoanalítica contra el dogmatismo aplicado al autismo (Ficha de cátedra, Facultad de Psicología, UBA)', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'Beltrán, M.', titulo: 'La concepción del autismo problematizada (en Revista Consecuencias, N° 30)', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'Klein, M.', titulo: 'La importancia de la formación de símbolos en el desarrollo del yo (en Obras Completas, Tomo II, pp. 209–222 · Ficha de cátedra)', editorial: 'Paidós', año: '1979', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 1: Los escritos técnicos de Freud (Caps. 6, 7 y 8)', editorial: 'Paidós', año: '1981', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'Laurent, E.', titulo: 'Los autismos en la actualidad (en Estudios sobre el autismo, pp. 27–40)', editorial: 'Colección Diva', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'APA', titulo: 'Manual diagnóstico y estadístico de los trastornos mentales (DSM-IV, pp. 28–35 y 69–82 · Ficha de cátedra)', editorial: 'Masson', año: '1995', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'Miller, J.-A.', titulo: 'La matriz del análisis del niño lobo (en Estudios sobre el autismo, pp. 11–26)', editorial: 'Colección Diva', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Caps. 1 y 3)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 1 · Autismo' },

          // Módulo 2
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de la psicosis (en Escritos 2, pp. 513–564)', editorial: 'Siglo XXI', año: '1958', tipo: 'Obligatoria', unidad: 'Módulo 2 · La psicosis en la infancia' },
          { autor: 'Lacan, J.', titulo: 'Alocución sobre las psicosis en el niño (1967) y Nota sobre el niño (1969) (en Otros Escritos, pp. 381–394)', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo 2 · La psicosis en la infancia' },
          { autor: 'Miller, J.-A.', titulo: 'La invención psicótica (en Estudios sobre el autismo II, pp. 9–30)', editorial: 'Colección Diva', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 2 · La psicosis en la infancia' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Cap. 4)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 2 · La psicosis en la infancia' },

          // Módulo 3
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Caps. 9, 10 y 11)', editorial: 'Paidós', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 3 · Constitución subjetiva: diferencias entre autismo y psicosis' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Cap. 16)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Módulo 3 · Constitución subjetiva: diferencias entre autismo y psicosis' },
          { autor: 'Maleval, J.-C.', titulo: '¿Por qué la hipótesis de una estructura autista? (en Estudios sobre el autismo II, pp. 53–90)', editorial: 'Colección Diva', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 3 · Constitución subjetiva: diferencias entre autismo y psicosis' },
          { autor: 'Schejtman, F.', titulo: '¿Qué es un agujero? (en Estudios sobre el autismo, pp. 73–92)', editorial: 'Colección Diva', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo 3 · Constitución subjetiva: diferencias entre autismo y psicosis' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Caps. 2 y 5)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 3 · Constitución subjetiva: diferencias entre autismo y psicosis' },

          // Módulo 4
          { autor: 'Bettelheim, B.', titulo: 'La fortaleza vacía (pp. 297–426 · Ficha de cátedra)', editorial: 'Laia', año: '1987', tipo: 'Obligatoria', unidad: 'Módulo 4 · La clínica de los post-freudianos y de los kleinianos' },
          { autor: 'Mahler, M.', titulo: 'Simbiosis humana: las vicisitudes de la individuación (pp. 108–138 · Ficha de cátedra)', editorial: 'Joaquín Mortiz', año: '1972', tipo: 'Obligatoria', unidad: 'Módulo 4 · La clínica de los post-freudianos y de los kleinianos' },
          { autor: 'Meltzer, D.', titulo: 'Exploración del autismo (Introducción a la versión castellana, Cap. 3 y pp. 45–60 · Ficha de cátedra)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo 4 · La clínica de los post-freudianos y de los kleinianos' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Caps. 7 y 8)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La clínica de los post-freudianos y de los kleinianos' },
          { autor: 'Tustin, F.', titulo: 'Autismo y psicosis infantiles (Cap. 2 · Ficha de cátedra)', editorial: 'Paidós', año: '1972', tipo: 'Obligatoria', unidad: 'Módulo 4 · La clínica de los post-freudianos y de los kleinianos' },

          // Módulo 5
          { autor: 'Lefort, R. y Lefort, R.', titulo: 'El nacimiento del Otro (Caps. 1, 2, 5 y 7 · Ficha de cátedra)', editorial: 'Paidós', año: '1983', tipo: 'Obligatoria', unidad: 'Módulo 5 · La clínica lacaniana I: Rosine y Robert Lefort' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Cap. 8)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 5 · La clínica lacaniana I: Rosine y Robert Lefort' },

          // Módulo 6
          { autor: 'Beltrán, M.', titulo: 'Acontecimiento del cuerpo, también en el autismo (en Capraro, C., coord.)', editorial: 'Fundación Cultura Analítica Ediciones', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Lacan, J.', titulo: 'Conferencia en Ginebra sobre el síntoma (en Intervenciones y textos 2, p. 115)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Laurent, E.', titulo: 'La batalla del autismo. De la clínica a la política (Caps. 4 y 5)', editorial: 'Grama Ediciones', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Laurent, E.', titulo: 'Variedades del baño del lenguaje en el autismo (en Estudios sobre el autismo II, pp. 31–52)', editorial: 'Colección Diva', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Maleval, J.-C.', titulo: 'Más bien verbosos los autistas (en Revista Freudiana, N° 51)', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Maleval, J.-C.', titulo: 'Acerca de la estructura autista (Ficha de cátedra, Facultad de Psicología, UBA)', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Maleval, J.-C.', titulo: 'Clínica del espectro del autismo (en Estudios sobre el autismo, pp. 41–72)', editorial: 'Colección Diva', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Caps. 9 y 10)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },
          { autor: 'Tendlarz, S.', titulo: 'Actualización sobre el autismo desde el psicoanálisis (en Anuario de la Universidad de Buenos Aires)', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 6 · La clínica lacaniana II: Maleval, Laurent y Miller' },

          // Módulo 7
          { autor: 'Beltrán, M.', titulo: 'Agujerear las pantallas (en Revista L’atelier, N° 4: Aparatos del goce · Ficha de cátedra)', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 7 · La dirección de la cura' },
          { autor: 'Grandin, T.', titulo: 'Atravesando las puertas del autismo (Caps. 1 y 7 · Ficha de cátedra)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo 7 · La dirección de la cura' },
          { autor: 'Tendlarz, S.', titulo: 'Clínica del autismo y de la psicosis en la infancia (Caps. 11 y 12)', editorial: 'Colección Diva', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 7 · La dirección de la cura' },
          { autor: 'Tendlarz, S.', titulo: 'El tratamiento psicoanalítico con niños autistas (en Estudios sobre el autismo II, pp. 127–146)', editorial: 'Colección Diva', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 7 · La dirección de la cura' },
          { autor: 'Tendlarz, S. et al.', titulo: 'Casos clásicos del psicoanálisis de autismo y psicosis en la infancia (Caps. 2 y 3)', editorial: 'JVE', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 7 · La dirección de la cura' },
          { autor: 'Williams, D.', titulo: 'Alguien en algún lugar. Diario de una victoria contra el autismo (pp. 13–77 · Ficha de cátedra)', editorial: 'Nuevos Emprendimientos Editoriales', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo 7 · La dirección de la cura' },

          // Prácticos · Estudio de casos clásicos y ateneos clínicos
          { autor: 'Tendlarz, S. et al.', titulo: 'Casos clásicos del psicoanálisis de autismo y psicosis en la infancia (Caps. 4 a 9: casos Dick, Stanley, Joey, Timmy, Juan y Marie-Françoise · Prácticos)', editorial: 'JVE', año: '2015', tipo: 'Obligatoria', unidad: 'Prácticos · Estudio de casos clásicos y ateneos clínicos' },

          // Complementaria destacada (bibliografía optativa del programa)
          { autor: 'Kanner, L.', titulo: 'Autistic disturbances of affective contact (en Journal Nervous Child)', año: '1942', tipo: 'Complementaria' },
          { autor: 'Asperger, H.', titulo: 'Die Autistischen Psychopathen im Kindesalter (en Archiv für Psychiatrie und Nervenkrankheiten, N° 117)', año: '1944', tipo: 'Complementaria' },
          { autor: 'Laia, S.', titulo: 'El autismo: su dimensión espectral en el DSM V y la dimensión lacaniana del goce (en Estudios sobre el autismo II, pp. 101–116)', editorial: 'Colección Diva', año: '2015', tipo: 'Complementaria' },
          { autor: 'Laurent, E.', titulo: 'El sentimiento delirante de la vida (Autismo y psicosis; Los espectros del autismo, pp. 191–244)', editorial: 'Colección Diva', año: '2011', tipo: 'Complementaria' },
          { autor: 'Maleval, J.-C.', titulo: 'El autista y su voz (Caps. 1–3)', editorial: 'Gredos', año: '2011–2012', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'Esquizofrenia y paranoia (en AA.VV., Psicosis y psicoanálisis, pp. 7–30)', editorial: 'Manantial', año: '1985', tipo: 'Complementaria' },
          { autor: 'Tustin, F.', titulo: 'Estados autísticos en los niños', editorial: 'Paidós', año: '1987', tipo: 'Complementaria' },
          { autor: 'Álvarez Bayón, P.', titulo: 'El autismo, entre lalengua y la letra', editorial: 'Grama Ediciones', año: '2020', tipo: 'Complementaria' },
          { autor: 'Tammet, D.', titulo: 'Nacido en un día azul: un viaje por el interior de la mente y la vida de un genio autista', editorial: 'Sirio', año: '2007', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 7. Clínica de las Anorexias, las Bulimias y la Obesidad. Abordaje Interdisciplinario. (Cód. 815)
  {
    id: 'clinica-anorexias-bulimias',
    nombre: 'Clínica de las Anorexias, las Bulimias y la Obesidad. Abordaje Interdisciplinario.',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Clínica del Ciclo de Formación Profesional dedicada al estudio sistemático de las anorexias, las bulimias y la obesidad desde el psicoanálisis de perspectiva lacaniana en diálogo interdisciplinario con la psiquiatría, la medicina clínica, la nutrición y la salud pública. Integra el diagnóstico diferencial, la casuística clásica y actual, los dispositivos asistenciales y el marco legal argentino vigente (Leyes 26.396 y 26.657).',
    objetivos: [
      'Adquirir los conceptos fundamentales de la clínica de los desórdenes alimentarios y reconocer la especificidad del abordaje psicoanalítico frente a estas presentaciones.',
      'Aproximarse a una perspectiva interdisciplinaria que contemple los diversos enfoques terapéuticos, dispositivos institucionales e interconsultas médicas, psiquiátricas y nutricionales.',
      'Desarrollar una actitud ética en la evaluación diagnóstica personalizada y la toma de decisiones clínicas, discerniendo intervenciones que apunten a la implicación subjetiva de aquellas iatrogénicas y estigmatizantes.',
      'Adquirir dominio de la casuística clínica y del vocabulario de las distintas clasificaciones nosográficas (OMS/CIE-11, DSM-V y diagnóstico de estructura) para intervenir eficazmente en equipos interdisciplinarios.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 815)',
        titular: 'Rodrigo Abínzano',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=815&anio=2026&cuatrimestre=2',
        enfoque: 'Cubre un área de vacancia clínica de elevada morbilidad y mortalidad adoptando el psicoanálisis de orientación lacaniana sin desatender el diálogo crítico con las clasificaciones nosográficas (DSM-V, CIE-11) y con otras prácticas médicas, psiquiátricas, nutricionales y jurídico-sanitarias. Sus seis unidades temáticas recorren: los determinismos históricos de la alimentación, las lógicas del capitalismo tardío y los modos contemporáneos del síntoma; los fundamentos psicoanalíticos sobre cuerpo, duelo, pulsión, imagen especular y mecanismos de rechazo e impulsión; la genealogía y clínica de las anorexias (complejo de destete y "comer nada"); las bulimias, impulsiones y circuitos purgativos; la clínica de la obesidad (sujeción a la demanda del Otro, pasaje al acto, cirugía bariátrica y metamorfosis históricas de la gordura); y el panorama asistencial actual, la interdisciplina y el marco legal (Ley 26.396 de Prevención de los Trastornos Alimentarios y Ley 26.657 de Salud Mental). Se dicta en el 1° cuatrimestre con una carga horaria total de 60 horas cátedra (4 horas cátedra semanales: 2 horas de teóricos distribuidos en 14 clases y 2 horas de comisiones prácticas de lectura y discusión clínica). Las comisiones articulan autores contemporáneos (Recalcati, Cosenza, Soler, Soria, Rabinovich) con casos clásicos (Ellen West) y materiales de la práctica clínica de los docentes.',
        evaluacion: 'Requiere un 75% de asistencia a las actividades obligatorias y la aprobación de 2 evaluaciones parciales: la primera al promediar el cuatrimestre (semana 8) mediante un examen parcial presencial, y la segunda hacia el final (semana 13) consistente en un informe domiciliario (monografía) de articulación clínica basado en una obra literaria, cinematográfica o material brindado en la cursada. Promoción Sin Examen Final: aprobar cada evaluación parcial con nota mínima de 7 puntos. Promoción Con Examen Final: los alumnos regulares con calificaciones entre 4 y 6 puntos en dichas evaluaciones acceden a la instancia de examen final.',
        bibliografia: [
          // Unidad 1
          { autor: 'Abínzano, R.', titulo: 'Usos del síntoma en anorexias, bulimias y obesidad (disponible en usosdelsintoma.com.ar)', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 1 · Determinismos históricos, época y formas del síntoma' },
          { autor: 'Agamben, G.', titulo: '¿Qué es lo contemporáneo? (en Desnudez, pp. 17–30)', editorial: 'Adriana Hidalgo', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 1 · Determinismos históricos, época y formas del síntoma' },
          { autor: 'Freud, S.', titulo: 'El malestar en la cultura (Cap. 2, en Obras Completas, Vol. XXI)', editorial: 'Amorrortu', año: '1930', tipo: 'Obligatoria', unidad: 'Unidad 1 · Determinismos históricos, época y formas del síntoma' },

          // Unidad 2
          { autor: 'Freud, S.', titulo: 'Duelo y melancolía (en Obras Completas, Vol. XIV, pp. 241–255)', editorial: 'Amorrortu', año: '1917', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales y epistemología psicoanalítica' },
          { autor: 'Freud, S.', titulo: 'Pulsión y destinos de pulsión (en Obras Completas, Vol. XIV, pp. 105–122)', editorial: 'Amorrortu', año: '1915', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales y epistemología psicoanalítica' },
          { autor: 'Lacan, J.', titulo: 'El estadio del espejo como formador de la función del yo (je) tal como se nos revela en la experiencia analítica (en Escritos 1, pp. 99–106)', editorial: 'Siglo XXI', año: '1949', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales y epistemología psicoanalítica' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 2: El Yo en la teoría de Freud y en la técnica psicoanalítica (Clase XIX, parágrafo 3, pp. 364–370)', editorial: 'Paidós', año: '1954–1955', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales y epistemología psicoanalítica' },

          // Unidad 3
          { autor: 'Abínzano, R.', titulo: 'Del alimento a la pulsión. Genealogía de la anorexia lacaniana (Introducción y Caps. 1, 3, 6 y 7)', editorial: 'Escabel', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Anorexias' },
          { autor: 'Abínzano, R.', titulo: 'Pasión por la nada. La anorexia en la enseñanza de Lacan (Caps. 2, 3 y 4)', editorial: 'Letra Viva', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 3 · Anorexias' },
          { autor: 'Lacan, J.', titulo: 'Los complejos familiares en la formación del individuo (Cap. "Complejo de destete", en Otros escritos)', editorial: 'Paidós', año: '1938', tipo: 'Obligatoria', unidad: 'Unidad 3 · Anorexias' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 4: La relación de objeto (Clase XI)', editorial: 'Paidós', año: '1956–1957', tipo: 'Obligatoria', unidad: 'Unidad 3 · Anorexias' },

          // Unidad 4
          { autor: 'Agamben, G.', titulo: 'Hambre de buey (en Desnudez, pp. 153–166)', editorial: 'Adriana Hidalgo', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 4 · Bulimias' },
          { autor: 'Abínzano, R.', titulo: '¿Qué es la bulimia para el psicoanálisis? (en Revista Psicoanálisis en la Universidad, UNR)', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 4 · Bulimias' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (Clase 9, parágrafo 3)', editorial: 'Paidós', año: '1962–1963', tipo: 'Obligatoria', unidad: 'Unidad 4 · Bulimias' },

          // Unidad 5
          { autor: 'Abínzano, R.', titulo: 'Algunas problemáticas conceptuales y clínicas sobre la función del psicoanálisis de perspectiva lacaniana en la "clínica de la obesidad" (en Revista Affectio Societatis, Universidad de Antioquia)', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 5 · Obesidad' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Clase XV, parágrafo 3, pp. 201–203)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad 5 · Obesidad' },
          { autor: 'Vigarello, G.', titulo: 'Historia de la obesidad. Metamorfosis de la gordura (Introducción, pp. 9–14, y Conclusión, pp. 275–277)', editorial: 'Nueva Visión', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 5 · Obesidad' },

          // Unidad 6
          { autor: 'Abínzano, R. y López Giacoia, S.', titulo: 'Perspectivas clínicas y políticas de los trastornos de la conducta alimentaria en la República Argentina. Reflexiones sobre la Ley 26.396 a más de quince años de su sanción (Premio Facultad de Psicología, UBA)', editorial: 'Facultad de Psicología, UBA', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 6 · Panorama asistencial actual: marco legal e interdisciplina' },
          { autor: 'Winnicott, D.', titulo: 'El trastorno psicosomático (en Exploraciones psicoanalíticas I, pp. 130–148)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad 6 · Panorama asistencial actual: marco legal e interdisciplina' },

          // Trabajos Prácticos · Profundización conceptual y casuística clínica
          { autor: 'Abínzano, R.', titulo: 'El Otro cuerpo de la anorexia. Del laberinto de espejos al síntoma (Introducción, pp. 17–28, y Caso Catalina, pp. 94–101 · Prácticos)', editorial: 'Letra Viva', año: '2025', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Bilbao Ramírez, R.', titulo: 'Bypass del cuerpo simbólico: algunas consideraciones psicológicas de las cirugías bariátricas en obesidad mórbida (en Psicoperspectivas · Prácticos)', año: '2016', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Binswanger, L.', titulo: 'El caso de Ellen West (en May, R., Angel, R. y Ellenberger, H., comps., Existencia, pp. 288–434 · Prácticos)', editorial: 'Gredos', año: '1967', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Caiña, A.', titulo: 'Aportes del psicoanálisis al tratamiento quirúrgico de la obesidad en la prevención de comorbilidades psicopatológicas postoperatorias (Congreso SACO e IFSO · Prácticos)', año: '2023', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Cosenza, D.', titulo: 'La comida y el inconsciente. Psicoanálisis y trastornos alimentarios ("La obesidad en las nuevas formas del síntoma", pp. 35–68, y "Dimensiones del rechazo en la anorexia mental", pp. 69–84 · Prácticos)', editorial: 'Tres Haches', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Cristóbolo, C. y Chaves, M.', titulo: 'Cuerpo doliente: relato de una cura en la obesidad (Prácticos)', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Harraca, D. J. L. et al.', titulo: 'Consenso Argentino Intersociedades de Cirugía Bariátrica y Metabólica (en Revista Argentina de Cirugía, 113(1), pp. 52–55 · Prácticos)', año: '2021', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Hekier, M. y Miller, C.', titulo: 'Un viraje… del "Soy Bulímica" al "¿Quién soy?" (en Anorexia-bulimia: deseo de nada, pp. 99–107 · Prácticos)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Krauss, N.', titulo: 'Hambre y amor (Prácticos)', editorial: 'Letra Viva', año: '2016', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Muñoz, P.', titulo: 'Opacidades del diagnóstico en psicoanálisis (en Dilemas de la psicopatología, pp. 37–68 · Prácticos)', editorial: 'Brujas', año: '2016', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Laurent, E. et al.', titulo: 'Cuerpos que buscan escrituras: Otra marca posible (Prácticos)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Rabinovich, D. S.', titulo: 'Una clínica de la pulsión: las impulsiones (Cap. 3 · Prácticos)', editorial: 'Manantial', año: '1990', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Recalcati, M.', titulo: 'La última cena: Anorexia y bulimia (Introducción, pp. 29–36, y Caps. 1 y 2 · Prácticos)', editorial: 'Del Cifrado', año: '1997', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Recalcati, M.', titulo: 'Clínica del vacío. Anorexias, dependencias, psicosis (Introducción, "Las dos nada de la anorexia", "La boca y los huesos", "La pasión anoréxica por el espejo", "Los casos graves" y "El demasiado lleno de la obesidad" · Prácticos)', editorial: 'Síntesis', año: '2008', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Recalcati, M.', titulo: 'Las manos de la madre. Deseo, fantasmas y herencias de lo materno ("La herencia de la madre", pp. 151–193 · Prácticos)', editorial: 'Anagrama', año: '2018', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Soler, C.', titulo: 'La querella de los diagnósticos ("El diagnóstico en psicoanálisis", pp. 9–26 · Prácticos)', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Soler, C.', titulo: 'Síntoma y lazo social (en Revista Desde el Centro, N° 16, Hospital Ameghino, pp. 273–292 · Prácticos)', año: '2022', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },
          { autor: 'Soria, N.', titulo: 'Psicoanálisis de la anorexia y bulimia ("El refugio en el cuerpo", pp. 135–154, y "Las transformaciones del síntoma en la anorexia y bulimia", pp. 165–190 · Prácticos)', editorial: 'Del Bucle', año: '2001', tipo: 'Obligatoria', unidad: 'Prácticos · Profundización conceptual y casuística clínica' },

          // Complementaria destacada (bibliografía sugerida del programa)
          { autor: 'Canguilhem, G.', titulo: '¿Existen ciencias de lo normal y lo patológico? Introducción al problema (en Lo normal y lo patológico, pp. 83–90)', editorial: 'Siglo XXI', año: '1971', tipo: 'Complementaria' },
          { autor: 'Fisher, M.', titulo: 'Realismo capitalista ¿No hay alternativa? (Cap. 1, pp. 21–34)', editorial: 'Caja Negra', año: '2016', tipo: 'Complementaria' },
          { autor: 'Masotta, O.', titulo: 'El modelo pulsional (Caps. 1 y 2)', editorial: 'Argonautas', año: '2018', tipo: 'Complementaria' },
          { autor: 'Abraham, K.', titulo: 'Psicoanálisis clínico (Cap. XXIV)', editorial: 'Hormé', año: '1973', tipo: 'Complementaria' },
          { autor: 'Freud, S. y Breuer, J.', titulo: 'Estudios sobre la histeria (Historial clínico de Emmy von N., pp. 71–123, en Obras Completas, Vol. II)', editorial: 'Amorrortu', año: '1893–1895', tipo: 'Complementaria' },
          { autor: 'Lasègue, C.', titulo: 'La anorexia histérica (escrito original de 1873, en Vertex: Revista Argentina de Psiquiatría, I(2), pp. 58–64)', editorial: 'Polemos', año: '1990–1991', tipo: 'Complementaria' },
          { autor: 'Le Poulichet, S.', titulo: 'La bulimia y el tiempo canibálico (en La obra del tiempo en psicoanálisis, pp. 159–178)', editorial: 'Amorrortu', año: '1996', tipo: 'Complementaria' },
          { autor: 'Muñoz, P.', titulo: 'La invención lacaniana del pasaje al acto. De la psiquiatría al psicoanálisis (Cap. XII: "Pasaje al acto y acting out")', editorial: 'Manantial', año: '2009', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Introducción del narcisismo (en Obras Completas, Vol. XIV, pp. 71–88)', editorial: 'Amorrortu', año: '1914', tipo: 'Complementaria' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.396 (Prevención y control de trastornos alimentarios, 2008) y Ley 26.657 (Ley Nacional de Salud Mental, 2010)', año: '2008–2010', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Área Trabajo
  // 6. Selección e Incorporación de Personal (Cód. 662)
  {
    id: 'seleccion-personal',
    nombre: 'Selección e Incorporación de Personal',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Trabajo',
    cuatrimestre: 1,
    correlativas: ['Psicología del Trabajo'],
    descripcion: 'Materia electiva del Área Trabajo del Ciclo de Formación Profesional que entrena en todas las etapas del proceso de atracción, selección, evaluación psicolaboral e inducción de personas en las organizaciones contemporáneas, articulando gestión por competencias, selección inclusiva y ética del rol del psicólogo selector.',
    objetivos: [
      'Identificar el valor estratégico del proceso de reclutamiento y selección de personal en articulación con la cultura organizacional, los entornos VICA y la transformación digital del mercado laboral.',
      'Aplicar metodologías de gestión por competencias, diseño de perfiles de puesto, selección digital (redes, networking, head hunting) y técnicas de entrevista por competencias y Assessment Center.',
      'Seleccionar y administrar baterías de evaluación psicolaboral (técnicas psicométricas, proyectivas y situacionales), redactar informes psicotécnicos laborales y acompañar los procesos de inducción y seguimiento.',
      'Reflexionar sobre la ética profesional, la diversidad, la equidad, la inclusión y las nuevas prácticas (People Analytics y metodologías ágiles) en el ejercicio del psicólogo en organizaciones.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 662)',
        titular: 'María Santarsiero',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=662&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta un enfoque pluralista e integrador que conjuga Psicología del Trabajo, Psicología Cognitiva, aportes Sistémicos y del Psicoanálisis (resignificando los saberes de Exploración y Diagnóstico I y II y Teoría y Técnica de Grupos). Combina autores clásicos del campo organizacional y laboral (Schein, Chiavenato, Levy-Leboyer, Filippi, Richino, Ansorena Cao, Albajari y Mames, Cattaneo) con bibliografía muy actualizada sobre selección digital, selección inclusiva, diversidad, metodologías ágiles y People Analytics (Diego Martínez 2022, Federico Troilo 2022, Scarlato, Pilar Jericó). Se dicta únicamente en el 1° cuatrimestre con una dinámica teórico-práctica altamente aplicada (14 prácticos): los estudiantes entrevistan a un selector profesional, arman perfiles y avisos, entrenan entrevistas por competencias con role-playing, diseñan un Assessment Center grupal, analizan informes psicolaborales reales y elaboran un proceso completo de selección en una monografía integradora.',
        evaluacion: 'Se evalúa mediante 1) 1er parcial escrito individual en semana 8 (Práctico 7); 2) Monografía final integradora grupal (entrega en Práctico 11); y 3) Coloquio grupal de defensa de la monografía (Prácticos 13 y 14), junto con el cumplimiento de las actividades requeridas en los trabajos prácticos. Promoción Directa (sin examen final): 75% de asistencia a teóricos y prácticos + aprobar con un mínimo de 7 puntos el 1er parcial escrito, la monografía y el coloquio grupal. Promoción con examen final: 75% de asistencia a teóricos y prácticos + aprobar con un mínimo de 4 puntos cada una de las instancias + examen final.',
        bibliografia: [
          // Unidad 1: El contexto, la organización y las personas
          { autor: 'Filippi, G.', titulo: 'La Psicología del trabajo en el futuro (en El aporte de la psicología del trabajo a los procesos de mejora organizacional, Apéndice 3, pp. 81–92)', editorial: 'Eudeba', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },
          { autor: 'Filippi, G.', titulo: 'El nuevo sujeto laboral (pp. 16–19)', editorial: 'Revista de Recursos Humanos', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },
          { autor: 'Martínez, D.', titulo: 'Cambios en el mundo del trabajo: El nuevo rol del selector (en La selección de talentos en la era digital, Cap. 1, pp. 19–49)', editorial: 'Granica', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },
          { autor: 'Schein, E.', titulo: 'Cultura empresarial: una definición (en La cultura empresarial y el liderazgo, pp. 19–37)', editorial: 'Plaza & Janés', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },
          { autor: 'Schein, E.', titulo: 'Los problemas humanos en las organizaciones (en Psicología de las organizaciones, Cap. 2, pp. 11–33)', editorial: 'Prentice Hall', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },
          { autor: 'Troilo, F. et al.', titulo: 'El futuro en la gestión de personas (en Rediseñando Recursos Humanos, Cap. 1, pp. 1–77)', editorial: 'Errepar', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },
          { autor: 'Chiavenato, I.', titulo: 'La interacción entre personas y empresas (Caps. 1–2, pp. 5–75) y Reclutamiento de personal (Cap. 5, pp. 148–165) (en Administración de Recursos Humanos, 8ª ed. · Prácticos)', editorial: 'McGraw-Hill', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 1 · El contexto VICA, la organización y las personas' },

          // Unidad 2: Gestión del proceso de selección y desarrollo por competencias
          { autor: 'Jericó, P.', titulo: 'El profesional con talento (Cap. 4, pp. 67–97) y Atracción del talento (Cap. 6, pp. 127–144) (en La nueva gestión del talento)', editorial: 'Pearson', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Levy-Leboyer, C.', titulo: '¿Qué son las competencias? (en Gestión de las competencias, pp. 35–64)', editorial: 'Gestión 2000', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Scarlato, S.', titulo: 'El Cómo: las competencias (en Gestionando el desempeño, Cap. 3, pp. 36–43)', editorial: 'Temas Grupo Editorial', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Ansorena Cao, A.', titulo: 'Aplicación de pruebas de conocimientos técnicos y pruebas situacionales (en 15 pasos para la selección de personal con éxito, pp. 120–135 · Prácticos)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Atzori, F.', titulo: 'Networking: gestionando una red de contactos poderosa (en Herramientas para líderes del siglo XXI · Prácticos)', editorial: 'Temas Grupo Editorial', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Maristany, C.', titulo: 'El valor de las redes sociales en el proceso de selección de personal (Prácticos)', editorial: 'Ficha de Cátedra · UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Martínez, D.', titulo: 'Relevamiento del perfil por competencias (Cap. 3), Entrevistas por competencias (Cap. 4) y Assessment Center (Cap. 6) (en La selección de talentos en la era digital · Prácticos)', editorial: 'Granica', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Rico, M.', titulo: 'Entrevistas por competencias (2021) y Tipos de entrevista (con N. Martínez Lalis, 2017) (Prácticos)', editorial: 'Ficha de Cátedra · UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Albajari, V. y Mames, S.', titulo: 'La evaluación psicológica en Selección de Personal (Cap. 1, pp. 15–37 · Prácticos)', editorial: 'Paidós', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Boso, R. y Solís, C.', titulo: 'Qué, cómo y para qué realizar un informe psicolaboral (en Psicología laboral. Explorando prácticas actuales, pp. 268–305 · Prácticos)', editorial: 'Lugar Editorial', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Cattaneo, B.', titulo: 'El informe psicológico en el contexto de la búsqueda laboral e Informe laboral (en El informe psicológico · Prácticos)', editorial: 'Eudeba', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },
          { autor: 'Richino, S.', titulo: 'El seguimiento. ¿Qué pasó después? (en Selección de Personal, Cap. 11, pp. 126–137 · Prácticos)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 2 · Gestión por competencias, entrevistas, Assessment Center y psicotécnico' },

          // Unidad 3: Nuevas prácticas en selección y rol ético del psicólogo
          { autor: 'Alles, M.', titulo: 'Cuestiones éticas en Recursos Humanos. La ética en los procesos de selección', editorial: 'Academia.edu', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 3 · Nuevas prácticas en selección y el rol ético del psicólogo' },
          { autor: 'Martínez, D.', titulo: 'El nuevo paradigma en la selección de talentos (Cap. 2, pp. 51–94) y La selección inclusiva (Cap. 5, pp. 181–223) (en La selección de talentos en la era digital)', editorial: 'Granica', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 3 · Nuevas prácticas en selección y el rol ético del psicólogo' },
          { autor: 'Richino, S.', titulo: 'El rol del psicólogo en el proceso de selección. Desarrollo del rol profesional (en Selección de Personal, Cap. 2, pp. 30–45)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 3 · Nuevas prácticas en selección y el rol ético del psicólogo' },
          { autor: 'Troilo, F. et al.', titulo: 'Diversidad, equidad e inclusión (Cap. 2), People Analytics (Cap. 6) y Metodologías Ágiles para la gestión de personas y equipos (Cap. 7) (en Rediseñando Recursos Humanos)', editorial: 'Errepar', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 3 · Nuevas prácticas en selección y el rol ético del psicólogo' },

          // Complementaria destacada
          { autor: 'Alles, M.', titulo: 'Métodos para el desarrollo de competencias dentro del trabajo (en Desarrollo del talento humano basado en competencias, Cap. 4, pp. 156–205)', editorial: 'Granica', año: '2005', tipo: 'Complementaria' },
          { autor: 'Deloitte', titulo: 'La Empresa Social en acción: la paradoja como camino hacia adelante (Tendencias Globales de Capital Humano, pp. 1–50)', editorial: 'Deloitte', año: '2020', tipo: 'Complementaria' },
          { autor: 'Filippi, G.', titulo: 'El modelo de evaluación de potencial de desarrollo desde la gestión por competencias y desde la gestión del talento (pp. 111–132)', editorial: 'Laborde', año: '2018', tipo: 'Complementaria' },
          { autor: 'Goleman, D.', titulo: '¿Qué es la inteligencia social? (en Inteligencia social, pp. 118–147)', editorial: 'Kairós', año: '2007', tipo: 'Complementaria' },
          { autor: 'Santarsiero, M.', titulo: 'La ética del psicólogo en selección de personal (en Recursos Humanos en la Argentina, Tomo VI, pp. 260–263)', editorial: 'ADHRA / SESA Select', año: '2006', tipo: 'Complementaria' },
          { autor: 'Schuman, M. y Lousteau, L.', titulo: 'Seleccionando con éxito', editorial: 'Temas / Whalecom', año: '2017', tipo: 'Complementaria' },
          { autor: 'Celener, G.', titulo: 'Indicadores de las competencias psicológicas del perfil del puesto desde las técnicas proyectivas gráficas (Tomo 2, pp. 121–134)', editorial: 'Lugar Editorial', año: '2011', tipo: 'Complementaria' },
          { autor: 'Pérez Jáuregui, A. y Boso, R.', titulo: 'La evaluación psicolaboral (pp. 135–305)', editorial: 'Paidós', año: '2012', tipo: 'Complementaria' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 23.277 de Ejercicio Profesional de la Psicología', editorial: 'Boletín Oficial', año: '1985', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 7. Psicología Aplicada a las Organizaciones (Cód. 719)
  {
    id: 'psico-aplicada-organizaciones',
    nombre: 'Psicología Aplicada a las Organizaciones',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Trabajo',
    cuatrimestre: 2,
    correlativas: ['Psicología del Trabajo'],
    descripcion: 'Materia electiva del Área Trabajo (dictado en 2° cuatrimestre) orientada al análisis de los procesos psicosociales, culturales, políticos y estratégicos en las organizaciones —empresas, empresas familiares y Tercer Sector— y al diseño de intervenciones en gestión del cambio, agilidad, liderazgo, IA, gamificación y seguridad psicológica.',
    objetivos: [
      'Analizar críticamente la realidad organizacional —estructura, diseño, cultura, estrategia, contrato psicológico, poder, liderazgo, comunicación y conflicto— y el papel fundante del factor humano.',
      'Desarrollar herramientas para la gestión del cambio organizacional, las organizaciones abiertas al aprendizaje, las metodologías ágiles (Scrum), la gamificación y el impacto de la Inteligencia Artificial.',
      'Reflexionar sobre la diversidad generacional y de género, las empresas familiares y las organizaciones del Tercer Sector.',
      'Integrar competencias e instrumentos de intervención del psicólogo como consultor interno o externo (seguridad psicológica, gestión por competencias, coaching, creatividad y neurociencias aplicadas).'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 719)',
        titular: 'María Laura Napoli',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=719&anio=2026&cuatrimestre=2',
        enfoque: 'Concibe a la organización en sentido lewiniano como un espacio vital y punto de enlace entre la dinámica individual y la social (y escenario de sublimación), haciendo eje en la relación dialéctica individuo–grupo–organización. Combina un marco conceptual pluralista que integra clásicos de la psicología organizacional y el management (Schein, Mintzberg, Drucker, Senge, Kotter, Ulrich, Kaplan y Norton, Schvarstein, Coriat) con desarrollos de frontera en 2025–2026: Inteligencia Artificial y «Humanware» (Laens 2025), seguridad psicológica (Timothy Clark), psicología multifocal (Montenegro y Schroeder 2026), neurociencia del bienestar (Bondorevsky 2026), gamificación (Werbach y Hunter, Celia Hodent), Scrum (Sutherland), empresa familiar, Tercer Sector, coaching (Wolk) y pensamiento lateral (De Bono). Se dicta únicamente en el 2° cuatrimestre con 15 prácticos altamente interactivos que incluyen el Change Management Game, Ventana de Johari, FODA, Diagrama de Ishikawa, matriz PMI, role-playing de negociación y equipos, y un Trabajo de Campo organizacional.',
        evaluacion: 'Se rinden 2 evaluaciones parciales: 1) Un parcial domiciliario sobre los contenidos de los Módulos I y II (Práctico 7); y 2) Un parcial presencial sobre los contenidos de los Módulos III y IV (Práctico 14), junto con la entrega del Trabajo de Campo (Práctico 13) y el cumplimiento de las actividades prácticas. Promoción Directa (sin examen final): 75% de asistencia a teóricos y prácticos + mínimo 7 puntos en ambos parciales (domiciliario y presencial) + actividades de prácticos aprobadas. Promoción Con Examen Final: 75% de asistencia a teóricos y prácticos + mínimo 4 puntos en ambos parciales + actividades de prácticos aprobadas + examen final.',
        bibliografia: [
          // Módulo I: La Psicología Organizacional
          { autor: 'Schein, E.', titulo: 'El campo de la Psicología de la Organización (pp. 3–10), Los problemas humanos (pp. 11–34) y ¿Cómo aumentar la efectividad organizacional? (pp. 212–232) (en Psicología de la Organización)', editorial: 'Prentice Hall', año: '1982', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Mintzberg, H.', titulo: 'Diseño de organizaciones eficientes (Fundamentos del diseño, posiciones individuales y superestructura, pp. 5–63)', editorial: 'El Ateneo', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Kaplan, R. y Norton, D.', titulo: 'The execution premium. Integrando la estrategia y las operaciones (Introducción y Desarrollo de la estrategia, pp. 19–93)', editorial: 'Temas Grupo Editorial', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Coriat, B.', titulo: 'El espíritu Toyota (en Pensar al revés. Trabajo y organización en la empresa japonesa, pp. 19–38)', editorial: 'Siglo XXI', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Churi, M., Dominik, M. y Rivero, J.', titulo: 'Las organizaciones como sistemas (pp. 5–41) y Estructura organizacional (pp. 177–220) (en Teoría de las Organizaciones · Prácticos)', editorial: 'McGraw-Hill', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Appelo, J.', titulo: 'Del fracaso al furor y Danzar con el sistema (en Cómo cambiar el mundo. Gestión del cambio 3.0 · Prácticos)', editorial: 'Management 3.0', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Griffin, R. W. y Moorhead, G.', titulo: 'Cultura de la organización (en Comportamiento organizacional, pp. 465–492 · Prácticos)', editorial: 'Cengage Learning', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Mendoza, D. y López, D.', titulo: 'Pensamiento estratégico: centro neurálgico de la planificación estratégica que transforma la visión en acción (pp. 153–179 · Prácticos)', editorial: 'Económicas CUC, 36(1)', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },
          { autor: 'Hatum, A. y Marchiori, E.', titulo: 'Gestión internacional de personas (en Gestión de personas en organizaciones innovadoras, pp. 365–390 · Prácticos)', editorial: 'Granica', año: '2021', tipo: 'Obligatoria', unidad: 'Módulo I · La Psicología Organizacional: diseño, cultura y estrategia' },

          // Módulo II: Procesos psicosociales en las organizaciones
          { autor: 'Griffin, R. W. y Moorhead, G.', titulo: 'Comportamiento organizacional: Panorama (pp. 1–25), Equipos (pp. 251–275), Comunicación (pp. 276–305), Poder, política y justicia (pp. 353–379) y Conflicto y negociación (pp. 380–404)', editorial: 'Cengage Learning', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Schvarstein, L.', titulo: 'Dialéctica del contrato psicológico del sujeto con su organización (en Trabajo y Subjetividad)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Drucker, P.', titulo: 'El papel, las tareas y la prueba de la gerencia (en La gerencia de empresas, pp. 13–37)', editorial: 'Sudamericana', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'George, B., Sims, P., McLean, A. N. y Mayer, D.', titulo: 'Descubre tu auténtico liderazgo (en El auténtico liderazgo · Serie Inteligencia Emocional HBR)', editorial: 'Reverté', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Werbach, K. y Hunter, D.', titulo: 'Gamificación. Revoluciona tu negocio con las técnicas de los juegos (Introducción y Niveles 1–3, pp. 9–71 · Prácticos)', editorial: 'Pearson', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Sanguinetti, J. P.', titulo: 'Liderando equipos multigeneracionales (en P. Molinari, comp., Herramientas para líderes del siglo XXI, pp. 161–194 · Prácticos)', editorial: 'Temas Grupo Editorial', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Rodríguez-Díaz, R., Jiménez-Cortés, R. y Rebollo-Catalán, A.', titulo: 'Gestión y liderazgo empresarial con perspectiva de género (pp. 329–350 · Prácticos)', editorial: 'Cuestiones de Género, 11', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Tobar, F. y Fernández Pardo, C.', titulo: 'Definiendo al Tercer Sector y Hacia un marco teórico (en Organizaciones solidarias, pp. 39–66 · Prácticos)', editorial: 'Lugar Editorial', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Baron, J. y Lachenauer, R.', titulo: 'Gestión de la empresa familiar (Conoce mejor tu empresa familiar, El poder de la propiedad y El conflicto, pp. 17–46 y 230–248 · Prácticos)', editorial: 'Profit', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Senge, P.', titulo: 'Aprendizaje en equipo (en La quinta disciplina, pp. 293–340 · Prácticos)', editorial: 'Granica', año: '2008', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Sutherland, J.', titulo: 'Equipos (en Scrum, pp. 45–68 · Prácticos)', editorial: 'Océano', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Goleman, D.', titulo: 'Cómo ser un líder (pp. 11–70, 137–161 y 187–199 · Prácticos)', editorial: 'Ediciones B', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },
          { autor: 'Lazzati, S. y Sanguineti, E.', titulo: 'Orientación a los resultados y a la gente (en Gerencia y Liderazgo, pp. 46–56 · Prácticos)', editorial: 'Macchi', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo II · Procesos psicosociales: contrato psicológico, poder, liderazgo, diversidad y equipos' },

          // Módulo III: El cambio organizacional
          { autor: 'Griffin, R. W. y Moorhead, G.', titulo: 'El entorno cambiante (pp. 26–55) y Cambio y desarrollo organizacional (pp. 493–525) (en Comportamiento organizacional)', editorial: 'Cengage Learning', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Senge, P.', titulo: '"Dadme una palanca y moveré el mundo" y ¿Su organización tiene problemas de aprendizaje? (en La quinta disciplina, pp. 11–38)', editorial: 'Granica', año: '2008', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Guiot, J. M.', titulo: 'Tecnología y organización (en Organizaciones sociales y comportamientos, pp. 45–57)', editorial: 'Herder', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Zukerfeld, M.', titulo: 'El trabajo informacional y el sector información (en Obreros de los bits, pp. 29–154)', editorial: 'UNQ', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Laens, E.', titulo: 'El nuevo paradigma (pp. 15–22), Los riesgos inherentes (pp. 23–47) y Principios fundamentales de Humanware (pp. 77–124) (en Humanware. Inteligencia Artificial: buenas prácticas y efectos colaterales)', editorial: 'Temas Grupo Editorial', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Kotter, J. P.', titulo: 'Liderazgo y evolución (en Acelerar. Cómo desarrollar agilidad estratégica, pp. 71–123)', editorial: 'Conecta', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Senge, P.', titulo: 'Los primeros pasos (pp. 50–88) y Visiones compartidas (pp. 309–360) (en La quinta disciplina en la práctica · Prácticos)', editorial: 'Granica', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Appelo, J.', titulo: 'Ocuparse de las personas, Cambiar el entorno y Estimular la red (en Cómo cambiar el mundo. Gestión del cambio 3.0 · Prácticos)', editorial: 'Management 3.0', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Coriat, B.', titulo: 'Los talleres del posfordismo (en El taller y el robot, pp. 68–100 · Prácticos)', editorial: 'Siglo XXI', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Werbach, K. y Hunter, D.', titulo: 'Nivel 4: Herramientas de la gamificación (en Gamificación, pp. 73–87 · Prácticos)', editorial: 'Pearson', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'Gibson, J. L., Ivancevich, J. M. y Donnelly, J. H.', titulo: 'Comportamiento intergrupal, negociación y desarrollo de equipos de trabajo (en Las organizaciones, pp. 254–280 · Prácticos)', editorial: 'McGraw-Hill', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },
          { autor: 'De Bono, E.', titulo: 'El PMI (en Ideas para profesionales que piensan, pp. 105–118 · Prácticos)', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo III · Cambio organizacional, agilidad estratégica, tecnología e IA' },

          // Módulo IV: El rol del psicólogo en las organizaciones
          { autor: 'Montenegro, S. G. y Schroeder, I.', titulo: 'La mente más allá del cráneo. Psicología multifocal para el desarrollo de personas, vínculos y organizaciones (Parte I, pp. 39–105, y Parte II, pp. 183–305)', editorial: 'Bubok', año: '2026', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Kofman, F.', titulo: 'La empresa consciente. Cómo construir valor a través de valores (pp. 31–61)', editorial: 'Grito Sagrado', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Spreitzer, G. y Porath, C.', titulo: 'Crear un rendimiento sostenible (en Felicidad · Serie Inteligencia Emocional HBR, pp. 109–143)', editorial: 'Reverté', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Clark, T. R.', titulo: 'Introducción (en Las 4 etapas de la seguridad psicológica, pp. 11–49)', editorial: 'Empresa Activa', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Ulrich, D.', titulo: 'Recursos humanos champions (Múltiples roles, Socio estratégico y Agente del cambio, pp. 53–143 y 249–306)', editorial: 'Granica', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Bondorevsky, F.', titulo: 'Cerebro en calma, liderazgo en expansión (pp. 103–149) y Secretos para llevar nuestro cerebro a su alto rendimiento (pp. 151–209) (en Reset. La neurociencia del bienestar · Prácticos)', editorial: 'Temas Grupo Editorial', año: '2026', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Hodent, C.', titulo: 'Overview about the brain (en The Gamer\'s Brain. How neuroscience and UX can impact video game design, Part I · Prácticos)', editorial: 'CRC Press', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Levy-Leboyer, C.', titulo: '¿Qué son las competencias? (en Gestión de las competencias, pp. 35–64 · Prácticos)', editorial: 'Gestión', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Alles, M.', titulo: 'Dirección estratégica de RRHH (pp. 49–94 y 303–342), Desarrollo del talento basado en competencias (2005) y Construyendo el talento (2009, pp. 29–91) (Prácticos)', editorial: 'Granica', año: '2004–2009', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'De Bono, E.', titulo: 'Cómo introducir la creatividad en una organización y Qué espera que la creatividad haga por usted (en Ideas para profesionales que piensan, pp. 378–403 · Prácticos)', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Werbach, K. y Hunter, D.', titulo: 'Nivel 5 (Los seis pasos) y Nivel 6 (Fallos épicos) (en Gamificación, pp. 89–124 · Prácticos)', editorial: 'Pearson', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Wolk, L.', titulo: 'El arte de soplar brasas e Ideas fundacionales: aprendizaje y responsabilidad (en Coaching: el arte de soplar brasas, pp. 21–45 · Prácticos)', editorial: 'Gran Aldea Editores', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Carel, A.', titulo: 'Cómo dar un buen feedback. Gestionando el desempeño y el desarrollo (en P. Molinari, comp., Herramientas para líderes del siglo XXI, pp. 117–159 · Prácticos)', editorial: 'Temas Grupo Editorial', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },
          { autor: 'Cudicio, C.', titulo: 'El interlocutor creativo (en PNL y comunicación, pp. 101–149 · Prácticos)', editorial: 'Granica', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo IV · El rol del psicólogo: seguridad psicológica, competencias, creatividad y coaching' },

          // Complementaria destacada
          { autor: 'Etzioni, A.', titulo: 'Organizaciones modernas (Racionalidad y felicidad, El fin de la organización y Control y jefatura)', editorial: 'UTEHA', año: '1965', tipo: 'Complementaria' },
          { autor: 'Drucker, P.', titulo: 'La sociedad posempresarial y La organización basada en la información (en Las nuevas realidades, pp. 199–250)', editorial: 'Sudamericana', año: '1999', tipo: 'Complementaria' },
          { autor: 'Watzlawick, P., Beavin, J. y Jackson, D.', titulo: 'Teoría de la Comunicación Humana', editorial: 'Tiempo Contemporáneo', año: '1973', tipo: 'Complementaria' },
          { autor: 'Selvini Palazzoli, M.', titulo: 'Un psicólogo en una empresa (en Al frente de la organización. Estrategia y táctica, pp. 17–66)', editorial: 'Paidós', año: '1997', tipo: 'Complementaria' },
          { autor: 'Schön, D.', titulo: 'La preparación de profesionales para las demandas de la práctica (en La formación de profesionales reflexivos)', editorial: 'Paidós', año: '1991', tipo: 'Complementaria' },
          { autor: 'Clark, T. R.', titulo: 'Las 4 etapas de la seguridad psicológica: inclusión, aprendizaje, contribución y reto (pp. 51–187)', editorial: 'Empresa Activa', año: '2023', tipo: 'Complementaria' },
          { autor: 'De Bono, E.', titulo: 'Seis pares de zapatos para la acción (pp. 19–36)', editorial: 'Paidós', año: '1995', tipo: 'Complementaria' },
          { autor: 'Freyssenet, M.', titulo: 'Trabajo, automatización y modelos productivos (pp. 25–65)', editorial: 'Lumen', año: '2002', tipo: 'Complementaria' },
          { autor: 'Lazzati, S. y Sanguineti, E.', titulo: 'Liderazgo situacional (en Gerencia y Liderazgo, pp. 57–72)', editorial: 'Macchi', año: '2003', tipo: 'Complementaria' },
          { autor: 'Levy-Leboyer, C.', titulo: 'Identificar y evaluar las competencias (en Gestión de las competencias, pp. 65–95)', editorial: 'Gestión', año: '2000', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Área Justicia
  // 1. Intervenciones Psicológico-Forenses en Disfunciones y Patologías Familiares (Cód. 191)
  {
    id: 'intervenciones-forenses-familiares',
    nombre: 'Intervenciones Psicológico-Forenses en Disfunciones y Patologías Familiares',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del área de Psicología Jurídica orientada a la formación especializada en el abordaje psicolegal de disfunciones en los vínculos familiares, violencias familiares y violencias de géneros desde un enfoque de derechos humanos y perspectiva diferencial. Capacita para intervenir ética y técnicamente en situaciones de riesgo y vulnerabilidad que afectan a infancias y adolescencias, mujeres y diversidades sexo-genéricas, adultos mayores, personas neurodivergentes y personas con discapacidad psicosocial.',
    objetivos: [
      'Aplicar activamente conocimientos psicológicos y legales específicos para abordar problemáticas familiares e intervenir en contextos de violencia, integrando las perspectivas de género, diversidad y derechos humanos en toda la práctica psicoforense.',
      'Analizar las transformaciones sociohistóricas de las configuraciones familiares y la parentalidad, identificando los marcos regulatorios estatales y su incidencia en la construcción de subjetividades en contextos de vulneración de derechos.',
      'Detectar situaciones de violencia familiar valorando factores de riesgo y protección para emitir informes forenses y recomendar medidas de protección pertinentes.',
      'Comprender y aplicar la legislación vigente en violencia de género, protección integral de infancias y adolescencias y atención a poblaciones vulnerables en los fueros civiles y penales, desarrollando competencias de atención, prevención, evaluación y abordaje tanto con personas afectadas como con quienes ejercen violencia.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 191)',
        titular: 'Matilde A. De La Iglesia',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=191&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta un enfoque transdisciplinario arraigado en los derechos humanos —reconociendo a cada persona como sujeto de derechos inalienables y actor social pleno— junto con una perspectiva crítica de géneros y diversidades que interpela el paradigma patriarcal y binario. Articula la psicología jurídica con el derecho, la sociología y la antropología a lo largo de cinco módulos que recorren el modelo ecológico y las configuraciones familiares, los marcos regulatorios vigentes (Leyes 24.417, 26.061, 26.485, 27.360, 26.842 y 27.452), las modalidades de violencia (conyugal, en el noviazgo, vicaria, falso SAP, ciclo de la violencia, indefensión aprendida, ruta crítica y vulnerabilidad en adultos mayores y personas con discapacidad psicosocial), los delitos contra la integridad sexual y contra la vida (abuso sexual infantil, femicidio y trata de personas) y las intervenciones periciales y asistenciales (evaluación de riesgo, Cámara Gesell, testimonios, revinculación, intervención con ofensores y reparación del daño). Se dicta en el 1° cuatrimestre con clases teórico-prácticas que combinan exposición y contextualización docente inicial con trabajo en grupos operativos de discusión, análisis de casos prácticos y videofilmaciones. Los trabajos prácticos entrenan competencias específicas en trabajo interdisciplinario, abordaje diagnóstico, elaboración de informes y dictámenes periciales, confección de historias clínicas, asistencia a víctimas e intervenciones con personas que ejercen violencia.',
        evaluacion: 'Se rinden dos exámenes parciales bajo la modalidad de Opción Múltiple: el primero a mitad de la cursada (primera parte del programa) y el segundo hacia el final (contenidos restantes). Promoción Sin Examen Final: 75% de asistencia tanto a clases teóricas como a actividades prácticas y una calificación mínima de 7 puntos en cada instancia evaluativa. Promoción Con Examen Final: 75% de asistencia a clases teóricas y prácticas y una calificación mínima de 4 puntos en las evaluaciones, debiendo rendir examen final.',
        bibliografia: [
          // Módulo I
          { autor: 'Andriola, K. & López, C.', titulo: 'El derecho de las familias ante las nuevas formas de familia: Los desafíos ante la diversidad sexual y los vínculos afectivos (Ponencia, Congreso Internacional de Derecho de las Familias, Niñez y Adolescencia, Mendoza)', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'CELS', titulo: 'Género y diversidad sexual', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'De La Iglesia, M.', titulo: 'Evaluación psicoforense con perspectiva de género (en Memorias XVI Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'De La Iglesia, M.', titulo: 'Las violencias en la familia, perspectiva psicojurídica (en Actualizaciones en Psicología Jurídica)', editorial: 'APJRA', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'De La Iglesia, M., Marqués, R., Rojas Breu, G. & Vieyto, A.', titulo: 'La incidencia institucional en su dimensión sociocultural en la construcción de la subjetividad (Ficha de cátedra)', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'De La Iglesia, M., Izcurdia, M. & Puhl, S.', titulo: 'Perspectiva psicojurídica de la violencia familiar y de género (en Memorias XV Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'Puhl, S. & De La Iglesia, M.', titulo: 'Introducción a la perspectiva de géneros en la Justicia (en Actualizaciones en Psicología Jurídica)', editorial: 'APJRA', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },
          { autor: 'Velázquez, M. E.', titulo: 'Mujeres, varones y travestis: La construcción de los imaginarios sociales sexo-genéricos y su impacto en las subjetividades (Ejes de Economía y Sociedad, 9(17))', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción a la temática' },

          // Módulo II
          { autor: 'De La Iglesia, M. & Rojas Breu, G.', titulo: 'Implicancias psicojurídicas del abuso sexual infantil en tanto delito de instancia pública (apartado Constructo Infancia y Ley. Algunos Hitos en la Legislación, Anuario de Investigaciones, 29)', editorial: 'Facultad de Psicología, UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo II · Marcos regulatorios en violencia familiar' },
          { autor: 'Ortega, G. S. & Velázquez, M. E.', titulo: 'Entre ley de identidad de género y el acceso a los derechos del colectivo LGTBIQ+ (en Actas del III Congreso Internacional Instituciones e interdisciplina)', editorial: 'UNLPam', año: '2019', tipo: 'Obligatoria', unidad: 'Módulo II · Marcos regulatorios en violencia familiar' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.417 de Protección contra la Violencia Familiar', editorial: 'Boletín Oficial de la República Argentina', año: '1995', tipo: 'Obligatoria', unidad: 'Módulo II · Marcos regulatorios en violencia familiar' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.061 de Protección Integral de los Derechos de las Niñas, Niños y Adolescentes', editorial: 'Boletín Oficial de la República Argentina', año: '2005', tipo: 'Obligatoria', unidad: 'Módulo II · Marcos regulatorios en violencia familiar' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.485 de Protección Integral a las Mujeres', editorial: 'Boletín Oficial de la República Argentina', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo II · Marcos regulatorios en violencia familiar' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 27.360 de Aprobación de la Convención Interamericana sobre Protección de los Derechos Humanos de las Personas Mayores', editorial: 'Boletín Oficial de la República Argentina', año: '2017', tipo: 'Obligatoria', unidad: 'Módulo II · Marcos regulatorios en violencia familiar' },

          // Módulo III
          { autor: 'Bentovim, A.', titulo: 'Sistemas organizados por traumas. El abuso físico y sexual en las familias', editorial: 'Paidós', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },
          { autor: 'Cannizzaro, C.', titulo: 'Selección de publicaciones sobre hombres víctimas de violencia (Ficha de cátedra)', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },
          { autor: 'CELS', titulo: 'La práctica pericial respetuosa de los derechos de las personas con discapacidad psicosocial. Guía de trabajo para operadores del sistema de justicia', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },
          { autor: 'De La Iglesia, M. & Varela, O.', titulo: 'Adultos mayores. Vulnerabilidad. Factores de riesgo. Perspectiva psicojurídica en violencia familiar (en Memorias XV Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },
          { autor: 'De La Iglesia, M.', titulo: 'Las violencias en la familia, perspectiva psicojurídica (en Actualizaciones en Psicología Jurídica)', editorial: 'APJRA', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },
          { autor: 'Puhl, S. (Coord.)', titulo: 'Psicología Jurídica y disfunciones familiares', editorial: 'AAPJ', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },
          { autor: 'Puhl, S. & De La Iglesia, M.', titulo: 'Devenires de la violencia en la pareja y hacia los hijos (en Actualizaciones en Psicología Jurídica)', editorial: 'APJRA', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo III · Violencias y disfunciones familiares' },

          // Módulo IV
          { autor: 'Barbita, M.', titulo: 'Trata de personas (Clase magistral)', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'De La Iglesia, M. & Rojas Breu, G.', titulo: 'Implicancias psicojurídicas del abuso sexual infantil en tanto delito de instancia pública (Anuario de Investigaciones, 29)', editorial: 'Facultad de Psicología, UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'De La Iglesia, M. & Rojas Breu, G.', titulo: 'Abuso sexual infantil: Indicadores y valoración de riesgo (Anuario de Investigaciones, 31)', editorial: 'Facultad de Psicología, UBA', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'De La Iglesia, M., Melera, G., Silvestri, L. & Repossi, M.', titulo: 'Biopolítica del clítoris: análisis de un caso de protección jurídica del placer (Anuario de Investigaciones, 16)', editorial: 'Facultad de Psicología, UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'Izcurdia, M.', titulo: 'Figuras penales en las que interviene el perito psicólogo (en Actualizaciones en Psicología Jurídica)', editorial: 'APJRA', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.842 de Prevención y sanción de la trata de personas y asistencia a sus víctimas', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'Matera, K.', titulo: 'Femicidio y violencia de género. Su interrelación con la violencia simbólica (en O. Varela, Comp., Psicología Jurídica. 30 años construyendo saberes)', editorial: 'JCE Ediciones', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },
          { autor: 'Puhl, S. & De La Iglesia, M.', titulo: 'Delitos en contextos de violencia de géneros y niñeces (en Actualizaciones en Psicología Jurídica)', editorial: 'APJRA', año: '2025', tipo: 'Obligatoria', unidad: 'Módulo IV · Delitos contra la integridad sexual y delito contra la vida' },

          // Módulo V
          { autor: 'Colombo, M. (Coord.)', titulo: 'El testimonio de la víctima de trata de personas. Herramientas útiles para la recepción y valoración de la declaración testimonial', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'De La Iglesia, M. & Dupont, M.', titulo: 'Acerca de los dispositivos de intervención psicoterapéutica del ofensor sexual (Anuario de Investigaciones, 18)', editorial: 'Facultad de Psicología, UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'De La Iglesia, M., Dupont, M. & Silvestri, L.', titulo: 'La Psicología Jurídica en el Ámbito Hospitalario: Las prácticas profesionales y la dimensión simbólico-imaginaria en relación a los delitos/derechos sexuales (Anuario de Investigaciones, 16)', editorial: 'Facultad de Psicología, UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'FEPRA', titulo: 'Código de Ética de la Federación de Psicólogos de la República Argentina', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 27.452 "Ley Brisa". Reparación económica para niñas, niños y adolescentes víctimas de violencia', editorial: 'Boletín Oficial de la República Argentina', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'Puhl, S.', titulo: 'Intervención del Psicólogo Forense en Niños Víctimas de Violencia Intrafamiliar (Ficha de cátedra)', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'Puhl, S.', titulo: 'Intervención en Cámara Gesell (Ficha de cátedra)', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'Puhl, S. & De La Iglesia, M.', titulo: 'Prácticas de abordaje en infancias y adolescentes víctimas de malos tratos/violencia (en Memorias XVI Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' },
          { autor: 'Puhl, S., Izcurdia, M. & Oteyza, G.', titulo: 'El posicionamiento ético del perito psicólogo. Evaluación en psicología forense. La pericia psicológica en fuero penal (en Psicología jurídica y práctica pericial)', editorial: 'AAPJ', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo V · Intervenciones psicojurídicas en violencia familiar' }
        ]
      }
    ]
  },

  // 2. Niños y Adolescentes en Conflicto con la Ley Penal: Abordaje Integral (Cód. 691)
  {
    id: 'ninos-adolescentes-ley-penal',
    nombre: 'Niños y Adolescentes en Conflicto con la Ley Penal: Abordaje Integral',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional centrada en el abordaje integral de niños, niñas y adolescentes en conflicto con la ley penal y en situación de riesgo psicosocial, articulando el entramado jurídico nacional e internacional con sus dimensiones subjetivas, familiares, sociológicas e institucionales. Profundiza en el diagnóstico diferencial, la responsabilización subjetiva, las instituciones de encierro y los dispositivos socio-comunitarios y restaurativos de prevención y tratamiento.',
    objetivos: [
      'Identificar los distintos discursos que atraviesan la problemática del joven infractor a la ley penal y desarrollar capacidad reflexiva crítica sobre sus factores individuales, familiares y socioeconómicos.',
      'Construir una perspectiva integral y transversal sobre la responsabilización subjetiva en intersección con la responsabilidad penal juvenil y la relevancia de las redes socio-comunitarias en el marco de la corresponsabilidad.',
      'Adquirir herramientas para el diagnóstico integral y diferencial, distinguiendo las conductas adolescentes normales de las patologías con características antisociales y las modalidades de intervención judicial, en contexto de encierro y en el medio libre.',
      'Desarrollar recursos técnicos y metodológicos para elaborar estrategias de intervención y desempeñarse en equipos interdisciplinarios en dispositivos penales juveniles y redes de protección de derechos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 691)',
        titular: 'Claudio D. Ghiso',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=691&anio=2026&cuatrimestre=2',
        enfoque: 'Articula una vertiente teórica crítica con un enfoque eminentemente práctico orientado al desempeño profesional en el sistema de promoción y protección de derechos y en el sistema de responsabilidad penal juvenil. Recorre el pasaje histórico desde la Doctrina de la Situación Irregular y el Patronato de Menores (Ley 10.903) hasta el Paradigma de Protección Integral (Convención sobre los Derechos del Niño, Ley 26.061, Ley 13.634 de la Provincia de Buenos Aires, Reglas de Beijing, Directrices de Riad y la Ley Penal Juvenil 27.801), integrando aportes psicológicos y psicoanalíticos (Freud, Winnicott, Dolto, Berenstein, Haley, Blos, Guex, Tendlarz, Gerez Ambertín), sociológicos y criminológicos (anomia, subculturas, Platt, Basaglia, Middendorf, Marchiori, Neuman) y los desarrollos de la propia cátedra sobre modelos socioeducativos, justicia restaurativa y suspensión de juicio a prueba (probation). Se dicta en el 2° cuatrimestre bajo modalidad presencial, estructurada en 8 unidades de clases teóricas y 15 trabajos prácticos con apoyo asincrónico en el Campus Virtual. Las clases trabajan sistemáticamente con casos clínicos, historiales, expedientes y un cortometraje de cierre, e incorporan la participación de especialistas invitados como jueces, fiscales, defensores oficiales y psicólogos con inserción en dispositivos penales juveniles y programas de asistencia a la niñez y adolescencia.',
        evaluacion: 'Sistema de evaluación mixto con dos instancias obligatorias: 1) un primer examen parcial escrito, individual y presencial (en el Práctico 9) sobre la primera parte del programa y su articulación teórico-práctica; y 2) un segundo parcial grupal de modalidad domiciliaria (Práctico 13). Promoción Sin Examen Final: aprobar cada evaluación con un mínimo de 7 puntos y cumplir con el 75% de asistencia obligatoria a clases teóricas y prácticas. Regularidad (con examen final): cumplir con el 75% de asistencia a clases teóricas y prácticas y aprobar ambas evaluaciones con un mínimo de 4 puntos cada una, debiendo rendir examen final.',
        bibliografia: [
          // Teóricos · Unidad I
          { autor: 'Ariès, P.', titulo: 'La infancia (Revista Estudio, Vol. VI, pp. 1–8)', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción histórica y representación social de la niñez y adolescencia' },
          { autor: 'Ghiso, C.', titulo: 'Nuevas respuestas a un viejo problema: Introducción a la problemática de los jóvenes en conflicto con la ley penal (Ficha de cátedra)', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción histórica y representación social de la niñez y adolescencia' },
          { autor: 'Middendorf, W.', titulo: 'Qué es la criminalidad de la juventud (en Criminología de la juventud, pp. 19–30)', editorial: 'Ediciones Ariel', año: '1956', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción histórica y representación social de la niñez y adolescencia' },

          // Teóricos · Unidad II
          { autor: 'García Méndez, E.', titulo: 'Infancia: De los Derechos y de la Justicia (Cap. I)', editorial: 'Lerner Editora', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Ghiso, C.', titulo: 'Del Régimen del Patronato al Paradigma de la Promoción y Protección de los derechos del Niño, Niña y Adolescentes (Ficha de cátedra)', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 10.903. Ley de Patronato de Menores', año: '1919', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 22.278. Ley del Régimen Penal de Menores', año: '1983', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 27.801. Ley Penal Juvenil', año: '2026', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.417. Ley de Protección contra la Violencia Familiar', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Platt, A.', titulo: 'Los salvadores del niño (en Los salvadores del niño o la invención de la delincuencia, pp. 19–41)', editorial: 'Siglo XXI', año: '1982', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },
          { autor: 'Tendlarz, S. & García, C.', titulo: 'Tiempos violentos. Psicoanálisis y Criminología (en ¿A quién mata el asesino?, pp. 13–29)', editorial: 'Grama Ediciones', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad II · Doctrina de la Situación Irregular, Patronato y control social' },

          // Teóricos · Unidad III
          { autor: 'Ghiso, C.', titulo: 'Del Régimen del Patronato al Paradigma de la Promoción y Protección de los derechos del Niño, Niña y Adolescentes (Ficha de cátedra)', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad III · Normativa nacional y Paradigma de Protección Integral' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.061. Ley de Protección Integral de los Derechos de las Niñas, Niños y Adolescentes', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad III · Normativa nacional y Paradigma de Protección Integral' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 22.278. Ley del Régimen Penal de Menores', año: '1983', tipo: 'Obligatoria', unidad: 'Unidad III · Normativa nacional y Paradigma de Protección Integral' },
          { autor: 'Platt, A.', titulo: 'La nueva penología (en Los salvadores del niño o la invención de la delincuencia, pp. 70–91)', editorial: 'Siglo XXI', año: '1982', tipo: 'Obligatoria', unidad: 'Unidad III · Normativa nacional y Paradigma de Protección Integral' },
          { autor: 'Sajón, R.', titulo: 'Menores infractores (en Derecho de Menores, pp. 121–140)', editorial: 'Abeledo Perrot', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad III · Normativa nacional y Paradigma de Protección Integral' },
          { autor: 'Viñas, R.', titulo: 'La ejecución de medidas y penas. Resultados de los tratamientos (en Delincuencia juvenil y Derecho penal de menores, pp. 373–390)', editorial: 'Ediar', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad III · Normativa nacional y Paradigma de Protección Integral' },

          // Teóricos · Unidad IV
          { autor: 'Ghiso, C.', titulo: 'El Debido Proceso en la Justicia Penal Juvenil (Ficha de cátedra)', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad IV · Sistema de Responsabilidad Penal Juvenil y normativa internacional' },
          { autor: 'Legislatura de la Provincia de Buenos Aires', titulo: 'Ley 13.634. Ley de creación del Fuero Penal Juvenil en la Provincia de Buenos Aires', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad IV · Sistema de Responsabilidad Penal Juvenil y normativa internacional' },
          { autor: 'ONU', titulo: 'Reglas Mínimas de las Naciones Unidas para la Administración de la Justicia de Menores (Reglas de Beijing, A.G. Res. 40/33)', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad IV · Sistema de Responsabilidad Penal Juvenil y normativa internacional' },
          { autor: 'ONU', titulo: 'Reglas de las Naciones Unidas para la protección de los menores privados de libertad (A.G. Res. 45/113)', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad IV · Sistema de Responsabilidad Penal Juvenil y normativa internacional' },
          { autor: 'ONU', titulo: 'Directrices de las Naciones Unidas para la prevención de la delincuencia juvenil (Directrices de Riad, A.G. Res. 45/112)', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad IV · Sistema de Responsabilidad Penal Juvenil y normativa internacional' },

          // Teóricos · Unidad V
          { autor: 'Berenstein, I.', titulo: 'Estructura familiar inconsciente, ampliaciones hacia la psicopatología', editorial: 'Paidós', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'David, P.', titulo: 'Teorías de la delincuencia juvenil (en Sociología criminal juvenil, pp. 53–78)', editorial: 'Depalma', año: '1974', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Enríquez Rey, M.', titulo: 'Jóvenes adultos y Sistema Penal Juvenil. Doctrina y normativa internacional (pp. 89–109)', editorial: 'BdeF', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Freud, S.', titulo: 'Los que delinquen por conciencia de culpa (Obras Completas, Vol. XIV)', editorial: 'Amorrortu', año: '1976', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Grossman, C., Mesterman, S. & Adamo, M.', titulo: 'Reseña histórica del origen de la desigualdad entre los sexos (en Violencia en la familia, pp. 81–94)', editorial: 'Editorial Universidad', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Haley, J.', titulo: 'Control social y terapia (en Trastornos de la emancipación juvenil y terapia familiar, pp. 61–77)', editorial: 'Amorrortu', año: '1980', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Middendorf, W.', titulo: 'Bandas juveniles (en Criminología de la juventud, pp. 55–82)', editorial: 'Ediciones Ariel', año: '1956', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Sarmiento, A., Ghiso, C. & De Simone, C.', titulo: 'Adolescencia y transgresión a la ley penal. Intervenciones entre la teoría y la clínica (pp. 299–304)', editorial: 'Letra Viva', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Trimboli, A.', titulo: 'Bases para una clínica ambulatoria y de inclusión sociosanitaria (en Consumo problemático de drogas, pp. 144–151)', editorial: 'Noveduc', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },
          { autor: 'Winnicott, D.', titulo: 'Algunos aspectos psicológicos de la delincuencia juvenil (en Deprivación y delincuencia, pp. 77–81)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad V · Aspectos dinámicos, psicopatológicos, familiares y subculturas' },

          // Teóricos · Unidad VI
          { autor: 'Ghiso, C.', titulo: 'Jóvenes infractores y dualidad del encierro: Rejas materiales y prisión interior', editorial: 'Intersecciones Psi, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad VI · Abordaje terapéutico institucional' },
          { autor: 'Ghiso, C., De Simone, C. & Siderakis, M.', titulo: 'Modelos socioeducativos en el abordaje de jóvenes infractores a la ley penal (Ficha de cátedra)', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VI · Abordaje terapéutico institucional' },
          { autor: 'Hepp, O.', titulo: 'El mundo del interno (en La internación de menores y sus problemas sociales, pp. 1–27)', editorial: 'Depalma', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad VI · Abordaje terapéutico institucional' },

          // Teóricos · Unidad VII
          { autor: 'Di Nella, Y.', titulo: 'Culpa y castigo en las sociedades violentas. El psicólogo en la construcción de democracia participativa, seguridad humana y seguridad ciudadana (en Psicología Forense y Derechos Humanos)', editorial: 'Koyatun', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad VII · Abordaje integral, redes socio-comunitarias y medidas alternativas' },
          { autor: 'Ghiso, C.', titulo: 'La Suspensión de Juicio a Prueba y su aplicación en el Sistema de Responsabilidad Penal Juvenil (Ficha de cátedra)', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad VII · Abordaje integral, redes socio-comunitarias y medidas alternativas' },
          { autor: 'Ghiso, C., De Simone, C. & Siderakis, M.', titulo: 'Justicia Restaurativa y Sistema de Responsabilidad Penal Juvenil (Ficha de cátedra)', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VII · Abordaje integral, redes socio-comunitarias y medidas alternativas' },
          { autor: 'Lorenzo, R.', titulo: 'Resiliencia y adolescencia (en Resiliencia, pp. 59–64)', editorial: 'Andrómeda', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad VII · Abordaje integral, redes socio-comunitarias y medidas alternativas' },
          { autor: 'Vásquez González, C.', titulo: 'Predicción y prevención de la delincuencia juvenil según las teorías del desarrollo social (Revista de Derecho Valdivia, 14(1))', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad VII · Abordaje integral, redes socio-comunitarias y medidas alternativas' },

          // Teóricos · Unidad VIII
          { autor: 'Basaglia, F.', titulo: 'La ciencia y la criminalización de la necesidad (en Los crímenes de la paz, pp. 78–102)', editorial: 'Siglo XXI', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Dolto, F.', titulo: 'El concepto de adolescencia: puntos de referencia, puntos de ruptura (en La causa de los adolescentes, pp. 11–23)', editorial: 'Seix Barral', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Gerez Ambertín, M.', titulo: 'Culpa y castigo en las sociedades violentas (en Culpa, responsabilidad y castigo, pp. 39–47)', editorial: 'Letra Viva', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Guex, G.', titulo: 'Síndrome de abandono (en La neurosis de abandono, pp. 1–50)', editorial: 'Editorial Universitaria', año: '1980', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Moreno, J.', titulo: 'Historia de la familia en el Río de la Plata (Caps. II, III y IV)', editorial: 'Sudamericana', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Roudinesco, E.', titulo: 'La familia en desorden (pp. 7–48)', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Ghiso, C. & De Simone, C.', titulo: 'Un corte a los cortes: Un estudio acerca de las inscripciones en el cuerpo de los adolescentes infractores (en Memorias V Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Tendlarz, S. & García, C.', titulo: 'Crimen y castigo (en Psicoanálisis y Criminología: ¿A quién mata el asesino?, pp. 31–44)', editorial: 'Grama Ediciones', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },
          { autor: 'Winnicott, D.', titulo: 'La tendencia antisocial (en Deprivación y delincuencia, pp. 82–89)', editorial: 'Paidós', año: '1956', tipo: 'Obligatoria', unidad: 'Unidad VIII · Consecuencias psicosociales, diagnóstico diferencial y victimización' },

          // Trabajos Prácticos
          { autor: 'Sarmiento, A. & De Simone, C.', titulo: 'Centros de privación de libertad para adolescentes infractores a la ley penal, un abordaje posible (Ficha de cátedra · Prácticos 1 y 2)', año: '2005', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Dispositivos penales, contexto sociohistórico y derecho de menores' },
          { autor: 'García Méndez, E.', titulo: 'Infancia y ciudadanía en América Latina (Práctico 3)', editorial: 'Lerner Editora', año: '1993', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Dispositivos penales, contexto sociohistórico y derecho de menores' },
          { autor: 'Sarmiento, A. et al.', titulo: 'Violencia e instituciones (en La psicología en el campo jurídico, pp. 89–120 · Práctico 3)', editorial: 'ECUA', año: '2005', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Dispositivos penales, contexto sociohistórico y derecho de menores' },
          { autor: 'Sajón, R.', titulo: 'Derecho de Menores (Cap. VIII · Práctico 4)', editorial: 'Abeledo Perrot', año: '1995', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Dispositivos penales, contexto sociohistórico y derecho de menores' },
          { autor: 'UNICEF', titulo: 'Derechos. Normativa nacional e internacional (Práctico 4)', editorial: 'UNICEF', año: '2004', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Dispositivos penales, contexto sociohistórico y derecho de menores' },

          { autor: 'Blos, P.', titulo: 'Factores preedípicos en la etiología de la delincuencia femenina (en La transición adolescente, Cap. 11 · Práctico 5)', editorial: 'Amorrortu', año: '1981', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'De Simone, C. & Battafarano, S.', titulo: 'Acerca de las características psicopatológicas de los adolescentes infractores (Ficha de cátedra · Práctico 5)', año: '2002', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'Urra Portillo, J.', titulo: 'Adolescencia y violencia. Tópicos y realidades (Revista Estudios de Juventud, 62(03), pp. 11–21 · Práctico 5)', año: '2003', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'Marchiori, H.', titulo: 'Criminología: víctimas vulnerables (Revista Victimología N° 7, Centro de Asistencia a la Víctima del Delito, Córdoba · Práctico 6)', año: '1992', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'Neuman, E.', titulo: 'Victimología (Caps. III y IV · Práctico 6)', editorial: 'Editorial Universidad', año: '1994', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'Sarmiento, A. et al.', titulo: 'Abordaje de adolescentes con trastornos de personalidad (en La psicología en el campo jurídico, pp. 137–146 · Práctico 6)', editorial: 'ECUA', año: '2005', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'De Simone, C. & Battafarano, S.', titulo: 'El rol del psicólogo y las particularidades del psicodiagnóstico en centros de privación de libertad (Ficha de cátedra · Prácticos 7 y 8)', año: '2005', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'Grossman, C. & Mesterman, S.', titulo: 'El abuso sexual (en Maltrato al menor · Prácticos 7 y 8)', editorial: 'Editorial Universidad', año: '1992', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },
          { autor: 'Manzanero, A.', titulo: 'Credibilidad y exactitud de los recuerdos de menores víctimas de agresiones sexuales (Anuario de Psicología Jurídica, pp. 49–67 · Prácticos 7 y 8)', año: '2000', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Psicopatología, diagnóstico diferencial y evaluación pericial' },

          { autor: 'Hepp, O.', titulo: 'Experiencias en el Instituto Dr. Dalmacio Vélez Sarsfield (en La internación de menores y sus problemas sociales, Caps. I y II, pp. 1–59 · Prácticos 10 y 11)', editorial: 'Depalma', año: '1984', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Abordaje institucional y alternativas en el medio libre' },
          { autor: 'UNICEF', titulo: 'Organismos estatales nacionales e internacionales y organizaciones no gubernamentales (Práctico 14)', editorial: 'UNICEF', año: '2007', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Abordaje institucional y alternativas en el medio libre' }
        ]
      }
    ]
  },

  // 3. Psicología del Delito y del Delincuente (Cód. 692)
  {
    id: 'psico-delito-delincuente',
    nombre: 'Psicología del Delito y del Delincuente',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional que interroga el delito como hecho de discurso y la relación singular entre el crimen y su autor, articulando la psicología jurídica, el psicoanálisis, las ciencias penales y la antropología sociocultural. Analiza tanto las coordenadas sociopolíticas y epocales del fenómeno delictivo como los invariantes estructurales de la locura criminal, los crímenes seriales y la función simbólica del castigo.',
    objetivos: [
      'Situar el estatuto del delito en su complejidad discursiva, identificando los factores psicosociales y biopolíticos que intervienen en la trama subjetiva de la transgresión penal.',
      'Formular interrogantes precisos acerca de la opaca y enigmática relación entre el crimen y su autor, problematizando los lugares comunes en torno al delito y al delincuente.',
      'Adquirir herramientas conceptuales y prácticas para analizar las variantes e invariantes epocales del delito y pensar intervenciones posibles en el ámbito institucional y penitenciario.',
      'Desarrollar una perspectiva crítica para abordar la cuestión de la responsabilidad y el castigo en el entrecruzamiento entre el Derecho Penal y la Psicología.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 692)',
        titular: 'Verónica Llull Casado',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=692&anio=2026&cuatrimestre=2',
        enfoque: 'Propone un abordaje inter y transdisciplinario centrado en la psicología y el psicoanálisis en diálogo con el derecho penal, la criminología y la filosofía política, problematizando el delito como hecho de lenguaje ligado al lazo con el Otro y a la época. Las clases teóricas se organizan en cuatro ejes con módulos específicos: conceptualizaciones del delito y la culpabilidad (Sarrulle, Zaffaroni, Llull Casado); enfoques psicopatológicos contemporáneos desde el engranaje médico-legal (Foucault, Seguí) hasta la irrupción de la subjetividad en Lacan; aspectos biopolíticos y epocales —declinación de la función paterna y culpabilidad líquida (Legendre, Miller), vulnerabilidad juvenil, violencia de género, terrorismo de Estado (Agamben)— junto con invariantes criminales como el crimen psicótico, la serialidad criminal y el filicidio ante el duelo imposible (Allouch, Tendlarz y García, Disanto); y finalmente el tratamiento, la utilidad de la pena y las medidas alternativas (Degano, Gerez Ambertín, Varela). Los trabajos prácticos se estructuran en doce unidades enfocadas en el vínculo entre sujeto y acto a partir de viñetas clínico-criminológicas, noticias de actualidad y cine (como la película The Reader), abordando desde ley penal y ley intrasubjetiva (Freud) hasta el rol del psicólogo pericial y penitenciario, el narcomenudeo con perspectiva de género, los agresores sexuales y los delitos de lesa humanidad. En el programa oficial figura con dictado en el 1° cuatrimestre.',
        evaluacion: 'Se rinden dos exámenes parciales: el primero es presencial con preguntas de desarrollo teórico y conceptual que evalúan la capacidad crítica y de articulación; el segundo es un parcial integrador al final de la cursada orientado a articular los contenidos del cuatrimestre con un caso (recorte periodístico, viñeta clínico-criminológica, película o serie documental). Promoción Sin Examen Final: cumplir con el 75% de asistencia a clases prácticas y teóricas y aprobar cada instancia evaluativa con nota 7 o superior (no promediable).',
        bibliografia: [
          // Teóricos · Unidad 1
          { autor: 'Sarrulle, O.', titulo: 'Dogmática de la culpabilidad (Introducción y Cap. I)', editorial: 'Editorial Universidad', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 1 · Conceptualizaciones sobre el delito y entrecruzamiento de discursos' },
          { autor: 'Zaffaroni, E.', titulo: 'El desarrollo de la teoría criminológica (en Criminología, aproximación desde un margen, Cap. IV, p. 99)', editorial: 'Temis', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 1 · Conceptualizaciones sobre el delito y entrecruzamiento de discursos' },
          { autor: 'Llull Casado, V.', titulo: 'Las coordenadas del crimen. Entre época y estructura (Cap. 1)', editorial: 'Letra Viva', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 1 · Conceptualizaciones sobre el delito y entrecruzamiento de discursos' },
          { autor: 'Llull Casado, V.', titulo: 'Culpabilidad: inscripción o rechazo del reproche y el castigo (en Memorias XI Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 1 · Conceptualizaciones sobre el delito y entrecruzamiento de discursos' },

          // Teóricos · Unidad 2
          { autor: 'Foucault, M.', titulo: 'Los anormales (pp. 39–60)', editorial: 'Fondo de Cultura Económica', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 2 · Enfoques psicopatológicos contemporáneos sobre el delito y el delincuente' },
          { autor: 'Seguí, L.', titulo: 'Sobre la responsabilidad criminal (pp. 19–30)', editorial: 'Fondo de Cultura Económica', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 2 · Enfoques psicopatológicos contemporáneos sobre el delito y el delincuente' },
          { autor: 'Lacan, J.', titulo: 'Introducción teórica a las funciones del psicoanálisis en criminología (en Escritos 1)', editorial: 'Siglo XXI', año: '1977', tipo: 'Obligatoria', unidad: 'Unidad 2 · Enfoques psicopatológicos contemporáneos sobre el delito y el delincuente' },
          { autor: 'Llull Casado, V.', titulo: 'De la relación posible entre el castigo en la estructura subjetiva y la función clínica del Derecho. Incidencia de la época actual y crímenes del superyó (Premio Facultad de Psicología 2019)', editorial: 'Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 2 · Enfoques psicopatológicos contemporáneos sobre el delito y el delincuente' },

          // Teóricos · Unidad 3 (Módulos A–E: La época y su incidencia)
          { autor: 'Pavarini, M.', titulo: 'El grotesco de la penología contemporánea (en Un arte abyecto. Ensayo sobre el gobierno de la penalidad)', editorial: 'Ad-Hoc', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Simonetti, J. M. & Virgolini, E. S.', titulo: 'Criminología, política y mala conciencia (en Nueva Doctrina Penal)', editorial: 'Editores del Puerto', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Legendre, P.', titulo: 'La fábrica del hombre occidental (pp. 13–36)', editorial: 'Amorrortu', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Legendre, P.', titulo: 'Lo que Occidente no ve de Occidente (pp. 67–69, 88–94, 113–115 y 118–121)', editorial: 'Amorrortu', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Llull Casado, V.', titulo: 'Declinación de la función paterna (en Memorias VII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Miller, J.-A.', titulo: 'El Otro que no existe y sus comités de ética (pp. 82–84)', editorial: 'Paidós', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Llull Casado, V.', titulo: 'Las coordenadas del crimen. Entre época y estructura (Cap. 2)', editorial: 'Letra Viva', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Llull Casado, V.', titulo: 'Transgresión penal adolescente: entre acting y síntoma (en Memorias XI Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Lugano, M. J. & Quinteiro, A.', titulo: 'La interdisciplina como apoyo a la justicia juvenil de Ciudad (en Justicia Juvenil Restaurativa)', editorial: 'Jusbaires', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Sawicke, P. & Stillo, B.', titulo: 'Relaciones violentas: entre amor y tragedia', editorial: 'Grama Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Ons, S.', titulo: 'Amor, locura y violencia en el siglo XXI', editorial: 'Paidós', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Agamben, G.', titulo: 'El testigo (en Lo que queda de Auschwitz)', editorial: 'Pre-Textos', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },
          { autor: 'Seguí, L.', titulo: 'Los semblantes burocráticos del mal absoluto (en Sobre la responsabilidad criminal)', editorial: 'Fondo de Cultura Económica', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos A–E) · Aspectos biopolíticos y psicosociales: la época y el delito' },

          // Teóricos · Unidad 3 (Módulos F–H: Invariantes criminales y duelo imposible)
          { autor: 'Legendre, P.', titulo: 'El hombre homicida (en La fábrica del hombre occidental)', editorial: 'Amorrortu', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos F–H) · Invariantes criminales: psicosis, serialidad y duelo imposible' },
          { autor: 'Llull Casado, V.', titulo: '¿Enajenados? Responsabilidad en la locura criminal', editorial: 'Letra Viva', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos F–H) · Invariantes criminales: psicosis, serialidad y duelo imposible' },
          { autor: 'Disanto, L.', titulo: 'Firmar lo íntimo (en Lo público, lo privado, lo íntimo)', editorial: 'Letra Viva', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos F–H) · Invariantes criminales: psicosis, serialidad y duelo imposible' },
          { autor: 'Tendlarz, S. & García, D.', titulo: 'Serial Killer (en ¿A quién mata el asesino?)', editorial: 'Grama Ediciones', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos F–H) · Invariantes criminales: psicosis, serialidad y duelo imposible' },
          { autor: 'Allouch, J.', titulo: 'Marguerite o la Aimée de Lacan (Cap. IX)', editorial: 'El Cuenco de Plata', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos F–H) · Invariantes criminales: psicosis, serialidad y duelo imposible' },
          { autor: 'Llull Casado, V.', titulo: 'Las coordenadas del crimen: entre época y estructura', editorial: 'Letra Viva', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 3 (Módulos F–H) · Invariantes criminales: psicosis, serialidad y duelo imposible' },

          // Teóricos · Unidad 4
          { autor: 'Degano, J. A.', titulo: 'La problemática subjetiva del castigo (en La responsabilidad precluida)', editorial: 'Letra Viva', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 4 · Tratamiento y rehabilitación: enfoques y tipos de abordajes' },
          { autor: 'Gerez Ambertín, M.', titulo: 'La sanción penal: entre el acto y el sujeto del acto (en Culpa, responsabilidad y castigo, Vol. II)', editorial: 'Letra Viva', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 4 · Tratamiento y rehabilitación: enfoques y tipos de abordajes' },
          { autor: 'Varela, O. et al.', titulo: 'Consideraciones psicológicas al régimen de prueba (en Psicología Jurídica)', editorial: 'JCE Ediciones', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 4 · Tratamiento y rehabilitación: enfoques y tipos de abordajes' },

          // Trabajos Prácticos · Unidades I–III
          { autor: 'Freud, S.', titulo: 'El malestar en la cultura (Obras Completas, Vol. XXI · TP I)', editorial: 'Amorrortu', año: '1930', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Freud, S.', titulo: 'Tótem y Tabú (Obras Completas, Vol. XIII · TP I)', editorial: 'Amorrortu', año: '1913', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Bauman, Z.', titulo: 'Zygmunt Bauman: la crítica como llamado al cambio (Archivo de video, Informarn · TP I)', año: '2009', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Gerez Ambertín, M.', titulo: 'Ley, prohibición y culpabilidad (en Culpa, responsabilidad y castigo, pp. 37–56 · TP II)', editorial: 'Letra Viva', año: '2006', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Degano, J. A.', titulo: 'La responsabilidad precluida (pp. 70–73 · TP II)', editorial: 'Letra Viva', año: '2011', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Braunstein, N.', titulo: 'Los dos campos de la subjetividad: Derecho y psicoanálisis (en Culpa, responsabilidad y castigo · TP II)', editorial: 'Letra Viva', año: '2006', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Degano, J. A.', titulo: 'Las Psicologías y las Prácticas Penales (en La responsabilidad precluida, pp. 51–69 · TP III)', editorial: 'Letra Viva', año: '2011', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },
          { autor: 'Tendlarz, S. & García, C. D.', titulo: 'Las vestiduras del crimen (en ¿A quién mata el asesino? · TP III)', editorial: 'Grama Ediciones', año: '2008', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (I–III) · Ley penal, verdad subjetiva y campo pericial' },

          // Trabajos Prácticos · Unidades IV–VI (Institución penitenciaria)
          { autor: 'Rubio Hernández, H.', titulo: 'La prisión. Reseña histórica y conceptual (Revista Ciencia Jurídica, Año 1, N° 2, pp. 11–28 · TP IV)', año: '2012', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (IV–VI) · Ejecución penal, efectos de la cárcel y rol penitenciario' },
          { autor: 'Miquelarena Meritello, A.', titulo: 'Cárceles y sus orígenes (Revista Digital Pensamiento Penal · TP IV)', año: '2013', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (IV–VI) · Ejecución penal, efectos de la cárcel y rol penitenciario' },
          { autor: 'Berger, V. (Comp.)', titulo: 'A puertas cerradas con Lic. Héctor Daniel Olivera Villaseñor (en Contribuciones a la criminología · TP V)', editorial: 'Grama Ediciones', año: '2019', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (IV–VI) · Ejecución penal, efectos de la cárcel y rol penitenciario' },
          { autor: 'Míguez, D.', titulo: 'Taxonomías tumberas (en Delito y cultura. Los códigos de la ilegalidad en la juventud marginal urbana · TP V)', editorial: 'Biblos / Culturalia', año: '2008', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (IV–VI) · Ejecución penal, efectos de la cárcel y rol penitenciario' },
          { autor: 'Berger, V. (Comp.)', titulo: 'Las voces detrás de las paredes (en Contribuciones a la criminología · TP VI)', editorial: 'Grama Ediciones', año: '2019', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (IV–VI) · Ejecución penal, efectos de la cárcel y rol penitenciario' },
          { autor: 'Miceli, C.', titulo: 'El psicólogo en el ámbito penitenciario y la práctica psicoterapéutica en las cárceles federales (IX Congreso Internacional de Investigación y Práctica Profesional en Psicología · TP VI)', editorial: 'Facultad de Psicología, UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (IV–VI) · Ejecución penal, efectos de la cárcel y rol penitenciario' },

          // Trabajos Prácticos · Unidades VII–XI (Escenas delictivas específicas)
          { autor: 'Gerez Ambertín, M.', titulo: 'Vicisitudes del acto criminal: acting out y pasaje al acto (en Culpa, responsabilidad y castigo, Vol. III · TP VII)', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Gibilisco, A.', titulo: 'Pulsión de muerte: ¿un goteo incesante? (Revista de Estudios Criminológicos y Penitenciarios, N° 5, p. 19 · TP VII)', editorial: 'Ministerio de Justicia de Chile', año: '2002', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Sawicke, P. & Stillo, B.', titulo: 'Relaciones violentas: entre amor y tragedia (TP VIII)', editorial: 'Grama Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Seguí, L.', titulo: 'Los que saben están excluidos (Revista Virtualia, N° 18 · TP VIII)', año: '2008', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Seguí, L.', titulo: 'Los crímenes de la gente corriente (en Sobre la responsabilidad criminal. Psicoanálisis y criminología, pp. 117–122 · TP VIII)', editorial: 'Fondo de Cultura Económica', año: '2012', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Gerez Ambertín, M.', titulo: 'Crimen del abuso - crimen del incesto (en Culpa, responsabilidad y castigo, Vol. III · TP IX)', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Servicio Penitenciario Federal', titulo: 'Programa de Tratamiento Específico para el Abordaje de Violencias Sexuales y de Género en Establecimientos del SPF y Acta Compromiso Mutuo (Boletín Público Normativo N° 821 · TP IX)', año: '2023', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Dobón, J.', titulo: 'Disertación en el Seminario de Formación "Consecuencias actuales del terrorismo de Estado. Nuevos debates y desafíos teóricos" (TP X)', editorial: 'Secretaría de Derechos Humanos de la Nación', año: '2006', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Leicach, D.', titulo: 'Terapéutica y crímenes de lesa humanidad (en Delito, culpabilidad y locura · TP X)', editorial: 'Derecho Penal', año: '2013', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Ulloa, F.', titulo: 'La ética del analista ante lo siniestro (Revista Territorios · TP X)', año: '1985', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Giacomello, C.', titulo: 'Mujeres, delitos de drogas y sistemas penitenciarios en América Latina (TP XI)', editorial: 'Ministerio Público Fiscal, PROCUNAR', año: '2013', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },
          { autor: 'Mollo, J. P.', titulo: 'La droga no causa delincuencia (en La construcción del delincuente · TP XI)', editorial: 'Grama Ediciones', año: '2016', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos (VII–XI) · Escenas delictivas, violencias, delitos sexuales, lesa humanidad y drogas' },

          // Complementaria destacada
          { autor: 'Nietzsche, F.', titulo: 'Tratado segundo: Culpa, mala conciencia y similares (en La genealogía de la moral)', editorial: 'Alianza Editorial', año: '1986', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'De la psicosis paranoica en su relación con la personalidad (Cap. II)', editorial: 'Siglo XXI', año: '1971', tipo: 'Complementaria' },
          { autor: 'Kojève, A.', titulo: 'La noción de autoridad', editorial: 'Nueva Visión', año: '2005', tipo: 'Complementaria' },
          { autor: 'Mollo, J. P.', titulo: 'Psicoanálisis y Criminología. Estudios sobre la delincuencia (Parte I: Caps. II y III; Parte II: Corolario y XI)', editorial: 'Paidós', año: '2012', tipo: 'Complementaria' },
          { autor: 'Segato, R.', titulo: 'La estructura de género y el mandato de violación (en Las estructuras elementales de la violencia)', editorial: 'Prometeo', año: '2010', tipo: 'Complementaria' },
          { autor: 'Arendt, H.', titulo: 'Eichmann en Jerusalén', editorial: 'Debolsillo', año: '1963', tipo: 'Complementaria' },
          { autor: 'Legendre, P.', titulo: 'El crimen del cabo Lortie. Tratado sobre el padre', editorial: 'Siglo XXI', año: '1994', tipo: 'Complementaria' },
          { autor: 'Allouch, J.', titulo: 'Erótica del duelo en tiempos de la muerte seca (pp. 145–153)', editorial: 'El Cuenco de Plata', año: '2006', tipo: 'Complementaria' },
          { autor: 'Foucault, M.', titulo: 'La verdad y las formas jurídicas', editorial: 'Gedisa', año: '1973', tipo: 'Complementaria' },
          { autor: 'Basaglia, F.', titulo: 'La criminalización de las necesidades (en Los crímenes de la paz)', editorial: 'Siglo XXI', año: '1981', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Victimología (Cód. 781)
  {
    id: 'victimologia',
    nombre: 'Victimología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional dedicada a la atención, contención, diagnóstico y seguimiento de personas damnificadas por violencia delictual (contra la vida y la integridad sexual), violencia de género e institucional, trata de personas, delitos de lesa humanidad, accidentes y catástrofes. Integra la Victimología como ciencia autónoma con la psicología clínica, la psicopatología, la psicología jurídica, la criminología y la ética de los Derechos Humanos.',
    objetivos: [
      'Adquirir el marco teórico-práctico del campo victimológico, enfatizando la perspectiva psicológica en su entrecruzamiento con el ámbito jurídico y otras disciplinas.',
      'Incorporar herramientas básicas para la intervención psicológica en situaciones de crisis originadas por hechos de violencia, delitos graves, accidentes y catástrofes.',
      'Identificar los distintos discursos que atraviesan la problemática victimológica para favorecer el trabajo interdisciplinario y transdisciplinario.',
      'Desarrollar capacidad creativa ante las nuevas problemáticas victimológicas y consolidar una identidad profesional comprometida con la sociedad y los Derechos Humanos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 781)',
        titular: 'Flabia Rodríguez',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=781&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta un marco psicológico ecléctico e interdisciplinario orientado por la ética de los Derechos Humanos, recorriendo el nacimiento de la Victimología (Von Hentig, Mendelsohn, la Declaración de la ONU de 1985 y el pionero Centro de Asistencia a la Víctima creado por Hilda Marchiori en Córdoba) hasta su consolidación como disciplina autónoma. A lo largo de diez módulos temáticos (con un módulo específico adicional de desastres y catástrofes), aborda el impacto subjetivo de la violencia y el estrés postraumático, los marcos normativos y el ejercicio profesional (Ley 23.277, Códigos Penales y Procesales, Protocolo de Estambul), la clasificación de víctimas y procesos de victimización primaria, secundaria y terciaria (Neuman, Marchiori, Fattah, Rodríguez Manzanera), la trata de personas y personas desaparecidas o extraviadas, los delitos contra la vida y la integridad sexual (violencia de género, abuso sexual infantil), la violencia institucional y en las instituciones (mobbing, burnout, bullying y cyberbullying) y la macrovictimización en desastres y catástrofes. Se dicta en el 1° cuatrimestre con una duración prevista de 15 clases teóricas y 15 trabajos prácticos. Los prácticos incluyen trabajo con viñetas clínicas, abordaje de prejuicio social, delitos de lesa humanidad y terrorismo de Estado (efectos de la impunidad), además de un espacio de "Bonus Track" donde el alumnado elige una temática para profundizar.',
        evaluacion: 'Consta de dos instancias evaluativas: 1) un parcial escrito individual en el horario de teóricos sobre las primeras unidades, articulando contenidos teóricos y prácticos; y 2) un trabajo práctico domiciliario sobre las unidades posteriores al primer parcial, basado en el análisis de un disparador (film, serie, libro o artículo periodístico) articulado con la bibliografía. Se puede recuperar solo una instancia (en el Práctico 14). Promoción Sin Examen Final: 75% de asistencia a teóricos, 75% de asistencia a trabajos prácticos y aprobación del parcial escrito y del trabajo domiciliario con nota 7 o superior. Promoción Con Examen Final (Regularidad): 75% de asistencia a teóricos y prácticos y aprobación de ambas instancias con nota mínima de 4 puntos, rindiendo luego examen final. Alumnos libres: deben entregar un trabajo escrito de articulación teórica y relevamiento bibliográfico 15 días antes de la mesa de examen (su aprobación es requisito indispensable) y luego rendir un examen final escrito eliminatorio seguido de un examen oral.',
        bibliografia: [
          // Módulo 1
          { autor: 'Neuman, E.', titulo: 'Victimología. El rol de la víctima en los delitos convencionales y no convencionales', editorial: 'Editorial Universidad', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo 1 · La Victimología como campo de conocimiento' },
          { autor: 'Fattah, E.', titulo: 'Victimología, pasado, presente y futuro (RECPC, 16-r2)', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo 1 · La Victimología como campo de conocimiento' },
          { autor: 'Rodríguez Manzanera, L.', titulo: 'Victimología. Estudio de la víctima', editorial: 'Porrúa', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo 1 · La Victimología como campo de conocimiento' },

          // Módulo 2
          { autor: 'González Calderón, M. & Carrasco Ortiz, M.', titulo: 'Aspectos conceptuales de la agresión: definición y modelos explicativos (Acción Psicológica, 4(2), pp. 7–38)', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo 2 · El sujeto de nuestra práctica: hechos de violencia y subjetividad' },
          { autor: 'Pacheco, A.', titulo: 'La violencia. Conceptualización y elementos para su estudio (Política y Cultura, N° 46, México)', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 2 · El sujeto de nuestra práctica: hechos de violencia y subjetividad' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.485 de Protección Integral a las Mujeres (Art. 6)', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo 2 · El sujeto de nuestra práctica: hechos de violencia y subjetividad' },

          // Módulo 3
          { autor: 'Barros Leal, C. & García Mercader, E.', titulo: 'Victimología y Derechos Humanos. Desde la dimensión de la pobreza (Cap. Pobreza, pp. 42–63)', editorial: 'Ed. Fortaleza-CE', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo 3 · Victimología y Derechos Humanos' },
          { autor: 'ONU', titulo: 'Declaración Universal de los Derechos Humanos', año: '1948', tipo: 'Obligatoria', unidad: 'Módulo 3 · Victimología y Derechos Humanos' },

          // Módulo 4
          { autor: 'Congreso de la Nación Argentina', titulo: 'Código Penal y Código Procesal Penal de la República Argentina', tipo: 'Obligatoria', unidad: 'Módulo 4 · Victimología y ejercicio profesional' },
          { autor: 'Legislatura de la Provincia de Buenos Aires', titulo: 'Código Penal y Código Procesal Penal de la Provincia de Buenos Aires', tipo: 'Obligatoria', unidad: 'Módulo 4 · Victimología y ejercicio profesional' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 23.277 de Ejercicio Profesional de la Psicología', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo 4 · Victimología y ejercicio profesional' },
          { autor: 'Varios', titulo: 'Protocolos de Intervención en Violencia de Género, Escolar, en el Deporte y Laboral', tipo: 'Obligatoria', unidad: 'Módulo 4 · Victimología y ejercicio profesional' },

          // Módulo 5
          { autor: 'Marchiori, H.', titulo: 'Criminología. La víctima del delito', editorial: 'Porrúa', año: '1998', tipo: 'Obligatoria', unidad: 'Módulo 5 · Clasificación de las víctimas' },
          { autor: 'Neuman, E.', titulo: 'Victimología. El rol de la víctima en los delitos convencionales y no convencionales', editorial: 'Editorial Universidad', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo 5 · Clasificación de las víctimas' },

          // Módulo 6
          { autor: 'OMS', titulo: 'Manual de recomendaciones para las víctimas de trata', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 6 · Modalidades de intervención en casos de trata y personas desaparecidas y extraviadas' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 23.372/17 (Marco normativo sobre víctimas)', año: '2017', tipo: 'Obligatoria', unidad: 'Módulo 6 · Modalidades de intervención en casos de trata y personas desaparecidas y extraviadas' },
          { autor: 'Ministerio de Seguridad de la Nación', titulo: 'Protocolo de Actuación para casos de Personas Desaparecidas y Extraviadas', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 6 · Modalidades de intervención en casos de trata y personas desaparecidas y extraviadas' },
          { autor: 'Unidad Fiscal Especializada en Secuestros Extorsivos', titulo: 'Abordaje y tratamiento a las víctimas del secuestro (Cap. VI)', año: '2017', tipo: 'Obligatoria', unidad: 'Módulo 6 · Modalidades de intervención en casos de trata y personas desaparecidas y extraviadas' },

          // Módulo 7
          { autor: 'Blanes Cáceres (Comp.)', titulo: 'Manual de Evidencia Científica II', editorial: 'Sello Editorial Patagónico', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo 7 · Delitos contra la vida: homicidios, secuestros seguidos de muerte y desaparición' },
          { autor: 'Torres, R. O. & Silva, D. H.', titulo: 'Perfiles criminales', editorial: 'Dosyuna', año: '1987', tipo: 'Obligatoria', unidad: 'Módulo 7 · Delitos contra la vida: homicidios, secuestros seguidos de muerte y desaparición' },
          { autor: 'Simon, R.', titulo: 'Los hombres malos hacen lo que los hombres buenos sueñan', editorial: 'Polemos', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 7 · Delitos contra la vida: homicidios, secuestros seguidos de muerte y desaparición' },
          { autor: 'Rodríguez Manzanera, L.', titulo: '¿Cómo elige un delincuente a sus víctimas? Victimización sexual, patrimonial y contra la vida', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 7 · Delitos contra la vida: homicidios, secuestros seguidos de muerte y desaparición' },

          // Módulo 8
          { autor: 'Horno Goycochea, P.', titulo: 'Abuso sexual infantil: Manual de formación para profesionales', editorial: 'Save the Children', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo 8 · Delitos contra la integridad sexual, violencia de género y familiar' },
          { autor: 'Ministerio de Justicia y Derechos Humanos', titulo: 'Guía Violencia de Género', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 8 · Delitos contra la integridad sexual, violencia de género y familiar' },
          { autor: 'Mc Donald, F.', titulo: 'La violencia de género en la actualidad', editorial: 'SAIJ', año: '2019', tipo: 'Obligatoria', unidad: 'Módulo 8 · Delitos contra la integridad sexual, violencia de género y familiar' },
          { autor: 'Varela, O.', titulo: 'El delito intrafamiliar', editorial: 'Publicación CEP', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo 8 · Delitos contra la integridad sexual, violencia de género y familiar' },

          // Módulo 9
          { autor: 'Casero, M.', titulo: 'El mobbing en el trabajo. Su problemática', año: '2014', tipo: 'Obligatoria', unidad: 'Módulo 9 · Violencia institucional y en las instituciones I: acoso laboral (mobbing) y burnout' },
          { autor: 'Rodríguez, F.', titulo: 'Mobbing. Un mal de nuestra época', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 9 · Violencia institucional y en las instituciones I: acoso laboral (mobbing) y burnout' },

          // Módulo 10 (Acoso escolar)
          { autor: 'Rodríguez, F.', titulo: 'Bullying - acoso escolar: una mirada desde la psicología jurídica (en Con-conciencia Criminal. Criminología, psicología jurídica y perfilación criminal, Cap. 9)', editorial: 'Manual Moderno', año: '2017', tipo: 'Obligatoria', unidad: 'Módulo 10 · Violencia institucional y en las instituciones II: acoso escolar (bullying)' },
          { autor: 'Rodríguez, F.', titulo: 'Cyberbullying, ¿de quién es el problema?', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo 10 · Violencia institucional y en las instituciones II: acoso escolar (bullying)' },

          // Módulo 10 bis (Desastres y catástrofes)
          { autor: 'Bambarén Alatrista, C.', titulo: 'Salud mental en desastres naturales (Revista de Psicología Herediana, 6(1–2))', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 10 (bis) · Desastres y catástrofes' },
          { autor: 'Gaborit, M.', titulo: 'Desastres y trauma psicológico (Pensamiento Psicológico, 2(7), pp. 15–39)', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo 10 (bis) · Desastres y catástrofes' },
          { autor: 'Labras, O. & Maltais, D.', titulo: 'Consecuencias de los desastres naturales en la vida de las personas: síntesis de la literatura y orientaciones para la intervención psicosocial (Revista Trabajo Social, N° 85, pp. 53–67)', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo 10 (bis) · Desastres y catástrofes' },
          { autor: 'Tobal, J. J. et al.', titulo: 'Consecuencias psicológicas de los atentados terroristas del 11-M en Madrid. Planteamiento general de los estudios y resultados en la población general', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo 10 (bis) · Desastres y catástrofes' },

          // Trabajos Prácticos (bibliografía específica de prácticos)
          { autor: 'Benyakar, M.', titulo: 'Lo disruptivo. Amenazas individuales y colectivas: el psiquismo ante guerras, terrorismos y catástrofes sociales (Práctico 2)', editorial: 'Biblos', año: '2003', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'ONU', titulo: 'Protocolo de Estambul (Práctico 3)', año: '1999', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'OMS', titulo: 'Manual de recomendaciones para las víctimas de trata (Práctico 3)', año: '2005', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'Ungaretti, J.', titulo: 'La evaluación del prejuicio sutil y manifiesto hacia colectivos indígenas e inmigrantes de países limítrofes (Calidad de Vida y Salud, 10(1), pp. 57–68 · Práctico 7)', año: '2017', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'Müller, M., Ungaretti, J. & Etchezahar, E.', titulo: 'Validación argentina de la Escala de Prejuicio Sutil y Manifiesto hacia villeros (Revista de Psicología, 26(1), pp. 1–13 · Práctico 7)', año: '2017', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'Rubins, C.', titulo: 'Abuso sexual infantil: las secuelas en adultos (Práctico 9)', año: '2005', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'González González, J. L.', titulo: 'Los delitos de lesa humanidad (Revista de la Facultad de Derecho, N° 30, pp. 153–170 · Prácticos 10 y 11)', año: '2011', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },
          { autor: 'Aguiar, E.', titulo: 'Efectos psicosociales de la impunidad (Prácticos 10 y 11)', año: '1993', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Lo disruptivo, Protocolo de Estambul, prejuicios, ASI y lesa humanidad' },

          // Complementaria destacada (Optativa / de Consulta)
          { autor: 'Prieto, M.', titulo: 'Manual de Criminología (Cap. V: Victimología)', editorial: 'Ediar', año: '2004', tipo: 'Complementaria' },
          { autor: 'UNESCO', titulo: 'La violencia y sus consecuencias', editorial: 'Editorial de la UNESCO', año: '1981', tipo: 'Complementaria' },
          { autor: 'Corte Penal Internacional', titulo: 'Garantías de un papel eficaz para las víctimas (Memorándum para el seminario de París)', año: '1999', tipo: 'Complementaria' },
          { autor: 'Maier, J. B.', titulo: 'De los delitos y de las víctimas', editorial: 'Ad-Hoc', año: '1992', tipo: 'Complementaria' },
          { autor: 'Cohen, R. & Ahearn, F.', titulo: 'Manual de salud mental en desastres naturales', año: '1990', tipo: 'Complementaria' },
          { autor: 'Navarro Olasagasti, N.', titulo: 'Aspectos psicológicos básicos para la atención a las víctimas por parte de los cuerpos de seguridad', editorial: 'Trama Editorial', año: '2007', tipo: 'Complementaria' },
          { autor: 'De la Fuente, R.', titulo: 'Las consecuencias del desastre en la salud mental (Salud Mental, Vol. 9)', año: '1986', tipo: 'Complementaria' },
          { autor: 'Varela, O., Sarmiento, A., Puhl, S. & Izcurdia, M.', titulo: 'Psicología jurídica', editorial: 'JCE Ediciones', año: '2005', tipo: 'Complementaria' },
          { autor: 'Edelman, L. & Kordon, D.', titulo: 'Efectos psicosociales de la impunidad', editorial: 'Sudamericana', año: '1995', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Técnicas Psicológicas en el Ámbito Jurídico (Cód. 782)
  {
    id: 'tecnicas-ambito-juridico',
    nombre: 'Técnicas Psicológicas en el Ámbito Jurídico',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva de carácter eminentemente operativo del Ciclo de Formación Profesional (Área Justicia) orientada a la formación técnica y ética para realizar evaluaciones psicológicas periciales en los distintos fueros judiciales y ámbitos administrativos. Brinda criterios para seleccionar baterías proyectivas y psicométricas, analizar indicadores específicos, responder puntos de pericia y redactar dictámenes periciales adecuados a los plazos procesales.',
    objetivos: [
      'Desarrollar una comprensión crítica de las tareas, obligaciones y coordenadas éticas que enmarcan el ejercicio del psicólogo en el ámbito jurídico.',
      'Gestionar apropiadamente el proceso de evaluación psicológico-forense, adquiriendo habilidades de selección e integración de técnicas en función del requerimiento judicial o administrativo.',
      'Identificar indicadores específicos en el material obtenido mediante entrevistas y pruebas proyectivas y psicométricas aplicadas a casos de los distintos fueros.',
      'Manejar las competencias necesarias para la redacción de dictámenes e informes periciales profesionales y su defensa en el ámbito jurídico.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 782)',
        titular: 'José Rodriguez',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=782&anio=2026&cuatrimestre=2',
        enfoque: 'Sostiene una posición integradora y holística de los marcos teóricos y procedimentales que confluyen en las prácticas psicológicas en el Área Justicia, entendiendo la intervención profesional a partir de situaciones de afectación de derechos reguladas por decisiones judiciales y administrativas. Se articula en seis unidades que cubren el rol, las obligaciones procesales y deontológicas del perito y del consultor técnico (CPCCN, CPPF, Código de Ética de FEPRA, Echeburúa, Puhl, Talarico Pinto, Witthaus); la planificación de baterías proyectivas y psicométricas forenses (técnicas gráficas como HTP, DFH, PBLL, Familia Kinética, Bender, Desiderativo, TRO, CAT, MMPI-2-RF, PAI, SCL-90-R, tests neuropsicológicos y evaluación de simulación/disimulación); el Fuero Civil y Laboral (daño psíquico, baremos, Decretos 478/98 y 659/96, mobbing); inhabilitaciones, capacidad civil restringida y discapacidad (Ley 26.657, WHODAS 2.0, Convención sobre los Derechos de las Personas con Discapacidad); el Fuero Penal (imputabilidad, juicio oral, delitos sexuales y ASI, violencia de género, prisión domiciliaria, psicopatía con PCL-R de Hare, perfiles criminales de Garrido y autopsia psicológica); y el Fuero de Familia (interacción familiar, Hora de Juego diagnóstica, Cámara Gesell, responsabilidad parental y violencia familiar). Se dicta en el 1° cuatrimestre con 15 clases de trabajos prácticos centradas en el análisis grupal de protocolos y casos periciales reales, modelos de informe pericial, respuesta a puntos de pericia y un coloquio grupal de defensa en la clase 14.',
        evaluacion: 'Se organiza en tres instancias: 1) elaboración grupal de un informe pericial sobre un caso dado integrando los contenidos de trabajos prácticos; 2) desarrollo escrito grupal sobre un tema asignado del espacio de teóricos; y 3) coloquio grupal de defensa final de los trabajos presentados (Práctico 14), con instancia de recuperatorio en el Práctico 15. Regularidad: asistencia mínima del 75% a las clases teóricas y prácticas. Promoción Sin Examen Final: aprobar los trabajos escritos y el coloquio de defensa final con un mínimo de 7 puntos. Promoción Con Examen Final (PCE): alcanzar un mínimo de 4 puntos en cada instancia de evaluación en condición regular y rendir examen final.',
        bibliografia: [
          // Unidad 1
          { autor: 'Congreso de la Nación Argentina', titulo: 'Código Procesal Civil y Comercial de la Nación (CPCCN, Prueba de peritos, Arts. 457–478)', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Código Procesal Penal Federal (CPPF, Peritos, Arts. 253–267)', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'FEPRA', titulo: 'Código de Ética de la Federación de Psicólogos de la República Argentina', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Echeburúa, E., Muñoz, M. & Loinaz, I.', titulo: 'La evaluación psicológica forense frente a la evaluación clínica: propuestas y retos de futuro (International Journal of Clinical and Health Psychology, 11(1), pp. 141–159)', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Puhl, S., Oteyza, G. & Izcurdia, M.', titulo: 'Aspectos procesales y psicológicos de la práctica pericial (en Psicología Jurídica y Práctica Pericial)', editorial: 'APJRA / Pablo Zamorano Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Rodríguez, J. A.', titulo: 'Estructuras de la relación profesional del psicólogo (en Memorias V Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Rodríguez, J. A.', titulo: 'Los peritos psicólogos ¿deben presentar sus protocolos? (en Memorias XVII Congreso Internacional de Investigación y Práctica Profesional en Psicología)', editorial: 'Facultad de Psicología, UBA', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Talarico Pinto, I.', titulo: 'Pericia Psicológica (Cap. 9)', editorial: 'La Rocca', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },
          { autor: 'Witthaus, R.', titulo: 'Prueba Pericial (Caps. 2 y 4)', editorial: 'Editorial Universidad', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad 1 · Obligaciones profesionales y proceso de evaluación forense' },

          // Unidad 2
          { autor: 'Brenlla, E., Diuk, W. & Maristany, M. P.', titulo: 'Evaluación de la personalidad. Aportes del MMPI-2', editorial: 'Psicoteca Editorial', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Casullo, M. M.', titulo: 'Aplicaciones del MMPI-2 en los ámbitos clínico, forense y laboral', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Celener, G. & Braude, M.', titulo: 'El Cuestionario Desiderativo', editorial: 'Lugar Editorial', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Colombo, E. & Gurvich', titulo: 'Evaluación Psicológica. Actualización de la Prueba Gráfica HTP (Cap.: Cuadro Comparativo y Anexo)', editorial: 'Cauquén', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'García Arzeno, M. E., Grassano, E. & Siquier de Ocampo, M. L.', titulo: 'Técnicas proyectivas y el proceso psicodiagnóstico', editorial: 'Nueva Visión', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'González Llaneza, F.', titulo: 'Instrumentos de evaluación psicológica', editorial: 'Editorial Ciencias Médicas', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Hammer, E.', titulo: 'Los tests proyectivos gráficos', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Phillipson, H.', titulo: 'Test de Relaciones Objetales (TRO). Manual de aplicación', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Querol, M. & Chávez Paz, I.', titulo: 'Adaptación y aplicación del test de la Persona bajo la lluvia', editorial: 'JVE Psiqué', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },
          { autor: 'Talarico Pinto, I.', titulo: 'Pericia Psicológica (Cap. 5)', editorial: 'La Rocca', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 2 · Técnicas proyectivas y psicométricas aplicadas al ámbito forense' },

          // Unidad 3
          { autor: 'Castelao, S.', titulo: 'El daño psíquico: delimitación conceptual y su especificidad en casos de accidentes de tránsito, mala praxis médica y duelos (Cuadernos de Medicina Forense Argentina, Año 3, N° 1, pp. 79–98)', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 3 · Fuero Civil y Laboral' },
          { autor: 'Poder Ejecutivo Nacional', titulo: 'Decreto 478/98. Normas para la Evaluación, Calificación y Cuantificación del Grado de Invalidez de los Trabajadores (Sistema Integrado de Jubilaciones y Pensiones)', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 3 · Fuero Civil y Laboral' },
          { autor: 'Poder Ejecutivo Nacional', titulo: 'Decreto 659/96. Tabla de Evaluación de Incapacidades Laborales (Riesgos del Trabajo)', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 3 · Fuero Civil y Laboral' },
          { autor: 'Franklin, E. & Krieger, M.', titulo: 'Violencia laboral (en Comportamiento Organizacional. Enfoque para América Latina, Cap. 2)', editorial: 'Pearson Educación', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 3 · Fuero Civil y Laboral' },
          { autor: 'García, A. & Piñuel, I.', titulo: 'La evaluación del mobbing (Caps. 1 y 10)', editorial: 'Editorial SB', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3 · Fuero Civil y Laboral' },
          { autor: 'Muñoz, J. M.', titulo: 'La evaluación psicológica forense del daño psíquico: propuesta de un protocolo de actuación pericial (Anuario de Psicología Jurídica, Madrid)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 3 · Fuero Civil y Laboral' },

          // Unidad 4
          { autor: 'Agencia Nacional de Discapacidad / Servicio Nacional de Rehabilitación', titulo: 'Normativa para la certificación de personas con discapacidad con deficiencia intelectual y mental', tipo: 'Obligatoria', unidad: 'Unidad 4 · Inhabilitaciones, capacidad civil restringida y discapacidad' },
          { autor: 'OMS', titulo: 'Escala para la Evaluación de la Discapacidad de la Organización Mundial de la Salud (WHODAS 2.0)', tipo: 'Obligatoria', unidad: 'Unidad 4 · Inhabilitaciones, capacidad civil restringida y discapacidad' },
          { autor: 'ONU', titulo: 'Convención sobre los Derechos de las Personas con Discapacidad', tipo: 'Obligatoria', unidad: 'Unidad 4 · Inhabilitaciones, capacidad civil restringida y discapacidad' },
          { autor: 'Rodríguez, J. A.', titulo: 'Comentarios a la Ley 26.657 de Salud Mental (Ficha de cátedra)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 4 · Inhabilitaciones, capacidad civil restringida y discapacidad' },

          // Unidad 5
          { autor: 'Busqued, C.', titulo: 'Magnetizado', editorial: 'Anagrama', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Cejas de Scaglia, A. & Gravenhorst, M. C.', titulo: 'Alcances y limitaciones de las peritaciones psicológicas en los delitos contra la integridad sexual (Ficha de cátedra)', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'García Pérez, T.', titulo: 'Pericia en autopsia psicológica', editorial: 'La Rocca', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Garrido, V.', titulo: 'Perfiles criminales (Caps. 2 y 3)', editorial: 'Ariel', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Garrido, V.', titulo: 'Cara a cara con el psicópata', editorial: 'Epublibre', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Hare, R.', titulo: 'Escala de calificación de la psicopatía (PCL-R)', editorial: 'University of British Columbia', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Herrera Rodríguez et al.', titulo: 'Propuesta de un protocolo para la ejecución de autopsia psicológica empleando sociometría conductual', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Código Penal de la Nación (Arts. 34, 76–78 y 81)', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.270 de Impedimento de contacto de los hijos menores con sus padres no convivientes', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.660 de Ejecución de la Pena Privativa de la Libertad (Arts. 12 al 33)', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Miotto, N.', titulo: 'Delitos contra la integridad sexual', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'Rodríguez', titulo: 'Autopsia psicológica. Una herramienta útil para el peritazgo psicológico', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },
          { autor: 'UNICEF', titulo: 'Guía de buenas prácticas para el abordaje de niños/as víctimas o testigos de abuso sexual y otros delitos', editorial: 'UNICEF', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 5 · Fuero Penal' },

          // Unidad 6
          { autor: 'Abelleira, H. & Delucca, N.', titulo: 'Clínica forense en familias (Caps. 5 y 6)', editorial: 'Lugar Editorial', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 6 · Fuero de Familia' },
          { autor: 'Barudy, J. & Dantagnan, M.', titulo: 'Los buenos tratos a la infancia. Parentalidad, apego y resiliencia', editorial: 'Gedisa', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 6 · Fuero de Familia' },
          { autor: 'Gómez Hermoso, R. et al.', titulo: 'Guía de buenas prácticas para la evaluación psicológica forense del riesgo de violencia contra la mujer en las relaciones de pareja (VMRP)', editorial: 'Colegio Oficial de Psicólogos de Madrid', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 6 · Fuero de Familia' },
          { autor: 'Fraccia', titulo: 'Asambleas de grupo (Ficha de cátedra)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 6 · Fuero de Familia' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Código Civil y Comercial de la Nación (CCCN, Arts. 518–522 y 594–704)', tipo: 'Obligatoria', unidad: 'Unidad 6 · Fuero de Familia' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 24.417. Régimen de protección contra la violencia familiar', tipo: 'Obligatoria', unidad: 'Unidad 6 · Fuero de Familia' }
        ]
      }
    ]
  },

  // 6. Criminología Cát. II (Cód. 803)
  {
    id: 'criminologia-2',
    nombre: 'Criminología Cát. II',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Área Justicia del Ciclo de Formación Profesional que analiza la cuestión criminal en su doble dimensión: las conductas tipificadas como delito y la legitimidad institucional del sistema jurídico-penal de criminalización. Articula la teoría criminológica, la sociología, la filosofía jurídico-política y el psicoanálisis para dotar al futuro psicólogo de herramientas conceptuales y de análisis del riesgo delictivo.',
    objetivos: [
      'Adquirir habilidades analíticas y técnicas para el desempeño del psicólogo en el campo jurídico-penal, la práctica criminológica actual y la evaluación de riesgo delictivo.',
      'Articular las problemáticas jurídico-penales con los distintos discursos criminológicos históricos y contemporáneos.',
      'Conocer el funcionamiento de las instituciones jurídico-penales y totales y sus procesos de institucionalización.',
      'Reflexionar sobre el rol del psicólogo jurídico frente a las nuevas criminalidades (inseguridad urbana, impunidad sistémica, criminalidad organizada transnacional y riesgo) y las relaciones entre criminalidad compleja y psicoanálisis.'
    ],
    catedras: [
      {
        nombre: 'Cátedra II (Cód. 803)',
        titular: 'Juan Félix Marteau',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=803&anio=2026&cuatrimestre=2',
        enfoque: 'Aborda la criminología como parte de un saber penal multidisciplinario junto con la política criminal y la dogmática penal, focalizando en la legitimidad del sistema penal, el monopolio estatal de la violencia legítima, la dialéctica entre ética de la convicción y ética de la responsabilidad, y el lugar de la subjetividad en el castigo. El programa se organiza en tres bloques a lo largo de trece unidades: 1) Introducción a la teoría criminológica (Unidades I–III: epistemología criminológica, racionalidad jurídico-penal moderna y teorías absolutas y relativas de la pena, con autores como García-Pablos de Molina, Pires, Marteau, Beccaria, Weber, Jakobs, Lesch, Hobbes, Kant y Hegel); 2) El itinerario de la teoría criminológica (Unidades IV–IX: positivismo criminológico italiano y argentino con Ferri, Garófalo, Ingenieros y Ramos Mejía; funcionalismo de Durkheim; lecturas psicoanalíticas de Freud; interaccionismo simbólico e instituciones totales con Becker, Berger y Luckmann y Goffman; criminología crítica y gubernamentalidad con Foucault y Lea y Young; y criminología del orden concreto con Hauriou, Schmitt y Jakobs); y 3) Problemáticas actuales (Unidades X–XIII: inseguridad urbana y sociedad del riesgo con Beck y Robert, criminalidad organizada transnacional y lavado de activos con Serrano, medición del delito y encuestas de victimización con Aebi, y psicoanálisis y peritación forense con Freud). Se dicta en el 2° cuatrimestre durante 16 semanas con clases teóricas y prácticas que utilizan guías de lectura, líneas de tiempo, material audiovisual, estudio de casos y diseño de un proyecto de evaluación de riesgos. Como actividad formativa distintiva, la cátedra propone visitas institucionales como al Centro Universitario Devoto (Complejo Penitenciario Federal de CABA).',
        evaluacion: 'Se deben aprobar dos parciales que evalúan los contenidos teóricos y prácticos: el primero en el Práctico 7 (parcial presencial individual) y el segundo en la etapa final de la cursada (con posibilidad de formato individual o grupal, entrega y coloquio en semana 15, incluyendo siempre una instancia presencial individual incluso para trabajos domiciliarios). Promoción Sin Examen Final: 75% de asistencia a clases teóricas, 75% de asistencia a trabajos prácticos y obtención de 7 puntos o más en cada uno de los dos parciales. Regularidad (con examen final): 75% de asistencia a teóricos y prácticos y calificaciones entre 4 y 6 puntos en las evaluaciones, debiendo rendir examen final.',
        bibliografia: [
          // Primera Parte · Unidad I
          { autor: 'García-Pablos de Molina, A.', titulo: 'Tratado de criminología (Caps. 1 y 2)', editorial: 'Tirant lo Blanch', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad I · La formación de la investigación criminológica' },
          { autor: 'Pires, A.', titulo: 'Consideraciones preliminares para una teoría del crimen como objeto paradojal (Cuadernos de Doctrina y Jurisprudencia Penal, 7(13), pp. 191–235 · Trabajo Práctico)', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad I · La formación de la investigación criminológica' },

          // Primera Parte · Unidad II
          { autor: 'Marteau, J. F.', titulo: 'Itinerario (en Las palabras del orden. Proyecto republicano y cuestión criminal en la Argentina, Buenos Aires: 1880–1930)', editorial: 'Editores del Puerto', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad II · La racionalidad jurídico-penal moderna' },
          { autor: 'Beccaria, C.', titulo: 'Origen de las penas. Derecho de castigar. Consecuencias (en De los delitos y las penas · Trabajo Práctico)', editorial: 'Alianza Editorial', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad II · La racionalidad jurídico-penal moderna' },
          { autor: 'Kramer, H. & Sprenger, J.', titulo: 'Parte 1: Que trata de los tres concomitantes necesarios de la brujería (en El martillo de las brujas · Trabajo Práctico)', editorial: 'Ediciones Orión', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad II · La racionalidad jurídico-penal moderna' },

          // Primera Parte · Unidad III
          { autor: 'Jakobs, G.', titulo: 'La pena estatal: significado y finalidad', editorial: 'Civitas', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },
          { autor: 'Lesch, H.', titulo: 'El concepto de delito. Lineamientos de una revisión funcional (Cap. 1)', editorial: 'Marcial Pons', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },
          { autor: 'Weber, M.', titulo: 'La política como vocación (en El político y el científico)', editorial: 'Alianza Editorial', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },
          { autor: 'Feuerbach, A.', titulo: 'Tratado de Derecho Penal (Trabajo Práctico)', editorial: 'Hammurabi', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },
          { autor: 'Hegel, G. W. F.', titulo: 'Rasgos fundamentales de una filosofía del derecho (Trabajo Práctico)', editorial: 'Biblioteca Nueva', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },
          { autor: 'Hobbes, T.', titulo: 'De los delitos, eximentes y atenuantes (en Leviatán · Trabajo Práctico)', editorial: 'Alianza Editorial', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },
          { autor: 'Kant, I.', titulo: 'Metafísica de las costumbres. El Derecho Privado (Trabajo Práctico)', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad III · La criminología y las teorías de la pena' },

          // Segunda Parte · Unidad IV
          { autor: 'Ferri, E.', titulo: 'Introducción (en Sociología criminal)', editorial: 'BdeF', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad IV · El positivismo criminológico' },
          { autor: 'Garófalo, R.', titulo: 'La criminología', editorial: 'BdeF', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad IV · El positivismo criminológico' },
          { autor: 'Ingenieros, J.', titulo: 'El delito y la defensa social (Archivos de Psiquiatría, Criminología, Medicina Legal y Ciencias Afines, 8, pp. 207–220 · Trabajo Práctico)', año: '1909', tipo: 'Obligatoria', unidad: 'Unidad IV · El positivismo criminológico' },
          { autor: 'Ramos Mejía, J.', titulo: 'Las multitudes argentinas (Trabajo Práctico)', editorial: 'Linkgua', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad IV · El positivismo criminológico' },

          // Segunda Parte · Unidad V
          { autor: 'Durkheim, É.', titulo: 'Las reglas del método sociológico (pp. 91–124)', editorial: 'Fondo de Cultura Económica', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad V · El positivismo sociológico funcionalista' },

          // Segunda Parte · Unidad VI
          { autor: 'Freud, S.', titulo: 'El malestar en la cultura (Obras Completas, Caps. 3 y 7)', editorial: 'Biblioteca Nueva', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad VI · Las lecturas psicoanalíticas del problema criminal' },
          { autor: 'Freud, S.', titulo: 'Tótem y tabú (Obras Completas, Caps. 2 y 4)', editorial: 'Biblioteca Nueva', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad VI · Las lecturas psicoanalíticas del problema criminal' },

          // Segunda Parte · Unidad VII
          { autor: 'Becker, H.', titulo: 'Los extraños. Sociología de la desviación (pp. 13–45)', editorial: 'Tiempo Argentino', año: '1971', tipo: 'Obligatoria', unidad: 'Unidad VII · El interaccionismo simbólico' },
          { autor: 'Berger, P. & Luckmann, T.', titulo: 'Los fundamentos del conocimiento en la vida cotidiana (en La construcción social de la realidad)', editorial: 'Amorrortu', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad VII · El interaccionismo simbólico' },
          { autor: 'Goffman, E.', titulo: 'Introducción. Sobre las características de las instituciones totales (en Internados. Ensayos sobre la situación de los enfermos mentales · Trabajo Práctico)', editorial: 'Amorrortu', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad VII · El interaccionismo simbólico' },

          // Segunda Parte · Unidad VIII
          { autor: 'Foucault, M.', titulo: 'Vigilar y castigar. Nacimiento de la prisión', editorial: 'Siglo XXI', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad VIII · La criminología crítica' },
          { autor: 'Lea, J. & Young, J.', titulo: 'Un enfoque realista sobre la ley y el orden (en ¿Qué hacer con la ley y el orden?)', editorial: 'Editores del Puerto', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad VIII · La criminología crítica' },
          { autor: 'Foucault, M.', titulo: 'La gubernamentalidad (en Seguridad, territorio, población · Trabajo Práctico)', editorial: 'Fondo de Cultura Económica', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad VIII · La criminología crítica' },

          // Segunda Parte · Unidad IX
          { autor: 'Hauriou, M.', titulo: 'En las fuentes del derecho: poder, orden y libertad', año: '1933', tipo: 'Obligatoria', unidad: 'Unidad IX · La criminología del orden concreto' },
          { autor: 'Schmitt, C.', titulo: 'Los tres modos del pensamiento jurídico', editorial: 'Tecnos', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad IX · La criminología del orden concreto' },
          { autor: 'Jakobs, G.', titulo: 'Derecho penal del enemigo (Trabajo Práctico)', editorial: 'Civitas', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad IX · La criminología del orden concreto' },

          // Tercera Parte · Unidad X
          { autor: 'Beck, U.', titulo: 'La sociedad del riesgo mundial. En busca de la seguridad perdida', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad X · La inseguridad urbana en la sociedad del riesgo' },
          { autor: 'Robert, P.', titulo: 'Introducción (en La constitución de un Estado de la seguridad. El ciudadano, el delito y el Estado)', editorial: 'Atelier', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad X · La inseguridad urbana en la sociedad del riesgo' },

          // Tercera Parte · Unidad XI
          { autor: 'Serrano, M.', titulo: 'Crimen transnacional organizado y seguridad internacional: cambio y continuidad (en M. Berdal & M. Serrano, Comps., Crimen transnacional organizado y seguridad internacional, pp. 27–62)', editorial: 'Siglo XXI', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad XI · La criminalidad organizada transnacional' },

          // Tercera Parte · Unidad XII
          { autor: 'Aebi, M.', titulo: 'Los indicadores de la criminalidad: sus limitaciones, su complementariedad y su influencia sobre las teorías criminológicas (en Temas de criminología)', editorial: 'Dykinson', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XII · La medición del delito y la inseguridad' },

          // Tercera Parte · Unidad XIII
          { autor: 'Freud, S.', titulo: 'El psicoanálisis y el diagnóstico de los hechos en los procedimientos judiciales (Obras Completas)', editorial: 'Biblioteca Nueva', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad XIII · El psicoanálisis y la peritación forense' },

          // Complementaria destacada (Bibliografía de consulta)
          { autor: 'Pires, A.', titulo: 'La criminología de ayer y de hoy (en Historia del saber sobre el crimen y la pena)', editorial: 'Presses de l’Université', año: '1995', tipo: 'Complementaria' },
          { autor: 'Weber, M.', titulo: 'Economía y sociedad. Esbozo de sociología comprensiva', editorial: 'Fondo de Cultura Económica', año: '1980', tipo: 'Complementaria' },
          { autor: 'Merton, R.', titulo: 'Teoría y estructuras sociales (pp. 209–239)', editorial: 'Fondo de Cultura Económica', año: '1995', tipo: 'Complementaria' },
          { autor: 'Alexander, F. & Staub, H.', titulo: 'El delincuente y sus jueces desde el punto de vista psicoanalítico', editorial: 'Biblioteca Nueva', año: '1963', tipo: 'Complementaria' },
          { autor: 'Reik, T.', titulo: 'El criminal desconocido. Psicoanálisis del crimen', editorial: 'Hormé', año: '1971', tipo: 'Complementaria' },
          { autor: 'Baratta, A.', titulo: 'Criminología crítica y política criminal alternativa (en Criminología crítica y crítica del derecho penal)', editorial: 'Siglo XXI', año: '1989', tipo: 'Complementaria' },
          { autor: 'Schmitt, C.', titulo: 'El concepto de lo político', editorial: 'Alianza Editorial', año: '1993', tipo: 'Complementaria' },
          { autor: 'Luhmann, N.', titulo: 'Sociología del riesgo', editorial: 'Universidad Iberoamericana', año: '1991', tipo: 'Complementaria' },
          { autor: 'O’Malley, P.', titulo: 'Riesgo, neoliberalismo y justicia penal', editorial: 'Ad-Hoc', año: '2006', tipo: 'Complementaria' },
          { autor: 'Canguilhem, G.', titulo: '¿Qué es la psicología? (en Estudios de historia y de filosofía de las ciencias)', editorial: 'Amorrortu', año: '2009', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Área Social Comunitaria
  // 1. Psicología Preventiva (Cód. 067)
  {
    id: 'psico-preventiva',
    nombre: 'Psicología Preventiva',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    correlativas: [
      'Psicología del Desarrollo: Adolescencia',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos'
    ],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional (Área Social Comunitaria) que aborda la Psicología Preventiva como un espacio crítico de saberes y prácticas sobre las determinaciones materiales, simbólicas e ideológicas de la Salud Colectiva y la subjetividad. Interroga dispositivos, programas y políticas públicas de promoción, prevención y cuidado en contextos sociohistóricos de incertidumbre, precarización y vulneración de derechos.',
    objetivos: [
      'Adquirir conocimientos para el análisis crítico de las situaciones problemáticas de la salud colectiva —en particular de la salud mental— desde un enfoque de prevención hermenéutico-crítico.',
      'Comprender el debate epistémico actual sobre la tensión entre lo singular y lo colectivo en el marco de la globalización capitalista y el pensamiento complejo, articulando la psicología crítica, la psicología social comunitaria y la planificación estratégica.',
      'Reflexionar sobre territorios y situaciones de precarización psicosocial y vulneración de derechos de niñeces y adolescencias, mujeres y disidencias, personas con consumos problemáticos y población manicomializada.',
      'Reconocer espacios, dispositivos y estrategias de prevención y promoción de la salud en sus dimensiones científicas, técnicas, políticas y éticas, identificando prácticas de ciudadanías activas para la exigibilidad de derechos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 067)',
        titular: 'Malena Lenta',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=67&anio=2026&cuatrimestre=2',
        enfoque: 'Articula teoría y métodos de la Psicología Crítica y de la Liberación, la Psicología Social Comunitaria, la Epidemiología Crítica del Modo de Vida y la Planificación Estratégica Participativa como alternativa a las orientaciones funcionalistas y pragmáticas. Trabaja en torno a cuatro módulos —Salud Colectiva y Subjetividades; Problemas Actuales y Dispositivos Preventivos (violencias de género, salud sexual y reproductiva, ESI, consumos problemáticos y reducción de daños, infancias y vejeces); Trabajo y Salud Mental (psicodinámica del trabajo, precarización, burnout, plataformas digitales); y La Praxis Preventivista (desmanicomialización, cuidados paliativos, catástrofes sociales, evaluación y monitoreo participativo)— con referentes como Jaime Breilh, Cornelius Castoriadis, Nancy Fraser, Ian Parker, Maritza Montero, Ignacio Martín-Baró, Christophe Dejours, Byung-Chul Han, Ricardo Antunes y el equipo de investigación de la cátedra encabezado por Graciela Zaldúa y Malena Lenta. Se dicta en 1° y 2° cuatrimestre combinando clases teóricas, trabajos prácticos (con análisis de textos, estudios de caso, aprendizaje basado en problemas y recursos audiovisuales, literarios y plásticos) y un Trabajo de Campo grupal con tutoría docente que inicia alrededor del tercer práctico en instituciones públicas o comunitarias del AMBA. El proceso culmina con un informe monográfico, un póster electrónico y un Plenario de cierre en el espacio de teóricos. Además, la cátedra ofrece participación optativa en el Programa de Extensión Observatorio de Prevención y Promoción de la Salud Comunitaria, en proyectos UBACyT y en un Taller de Tesis cuatrimestral.',
        evaluacion: 'Se rinden dos instancias evaluativas: 1) un examen parcial individual escrito presencial en la clase 8; y 2) un informe escrito grupal monográfico (10 a 15 páginas más anexos con entrevistas desgrabadas y observaciones) sobre el Trabajo de Campo, entregado en la clase 12 y acompañado de un póster electrónico expuesto en el Plenario de cierre de la clase 15. Promoción Sin Examen Final: cumplir 75% de asistencia a las actividades teórico-prácticas, cumplir satisfactoriamente las actividades de seguimiento previstas por la cátedra y obtener 7 o más puntos en cada una de las dos evaluaciones. Promoción Con Examen Final: cumplir 75% de asistencia a trabajos prácticos y actividades obligatorias, cumplir con el seguimiento docente y obtener un mínimo de 4 puntos en cada evaluación.',
        bibliografia: [
          // Módulo 1: Salud colectiva y subjetividades
          { autor: 'Breilh, J. E.', titulo: 'Hacia una construcción emancipatoria de la salud (en Programa Andino de Derechos Humanos, comp., ¿Estado constitucional de derechos?, pp. 263–283)', editorial: 'Ediciones Abya-Yala', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Castoriadis, C.', titulo: 'La democracia como régimen o como procedimiento (en El avance de la insignificancia, pp. 267–291)', editorial: 'Eudeba', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Crenshaw, K. W.', titulo: 'Cartografiando los márgenes: interseccionalidad, políticas identitarias, y violencia contra las mujeres de color (en R. Platero Méndez, comp., Intersecciones: cuerpos y sexualidades en la encrucijada, pp. 87–122)', editorial: 'Bellaterra', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'De Carvalho Mesquita Ayres, J. R., França Junior, I., Junqueira Calazans, G. y Saletti Filho, H. C.', titulo: 'El concepto de vulnerabilidad y las prácticas de salud: nuevas perspectivas y desafíos (en D. Czeresnia y C. Machado de Freitas, eds., Promoción de la Salud. Conceptos, reflexiones, tendencias, pp. 135–162)', editorial: 'Lugar Editorial', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Fraser, N.', titulo: 'Omnívoro: porqué es necesario ampliar nuestra concepción de capitalismo (en Capitalismo caníbal, pp. 23–56)', editorial: 'Siglo XXI', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Hazaki, C.', titulo: 'Mundo cyborg (en Modo cyborg. Niños, adolescentes y familia en un mundo virtual, pp. 11–30)', editorial: 'Topía', año: '2021', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Parker, I.', titulo: 'Psicología crítica ¿Qué es y no es? (Revista Venezolana de Psicología Clínica Comunitaria, 8, pp. 130–159)', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Zaldúa, G.', titulo: 'Introducción y Prevención y promoción de la salud comunitaria. Tensiones, paradojas y desafíos (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 9–12 y 15–41)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Žižek, S.', titulo: 'SOS violencia (en Sobre la violencia. Seis reflexiones marginales, pp. 19–43)', editorial: 'Fondo de Cultura Económica', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Baró, M.', titulo: 'Hacia una psicología de la liberación (en Psicología de la liberación, pp. 115–132 · Prácticos)', editorial: 'Trotta', año: '1998', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Castoriadis, C.', titulo: 'La crisis del proceso identificatorio (en El avance de la insignificancia, pp. 155–172 · Prácticos)', editorial: 'Eudeba', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Montero, M.', titulo: 'La investigación acción participativa: orígenes, definición y fundamentación epistemológica y teórica (en Hacer para transformar. El método en la psicología comunitaria, pp. 121–158 · Prácticos)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Morin, E.', titulo: 'El paradigma de la complejidad (en Introducción al pensamiento complejo, pp. 7–22 · Prácticos)', editorial: 'Gedisa', año: '1995', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Sopransi, M. B.', titulo: 'Criticidad y relación: dimensiones necesarias de la ética en la psicología comunitaria (en G. Zaldúa, comp., Epistemes y prácticas en Psicología Preventiva, pp. 113–120 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },
          { autor: 'Zaldúa, G.', titulo: 'Políticas sociales, ciudadanía y subjetividades (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 43–78 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 1 · Salud colectiva y subjetividades' },

          // Módulo 2: Problemas actuales y dispositivos preventivos
          { autor: 'Leale, H.', titulo: 'Consumos de sustancias psico-activas: Prevención crítica y Reducción de Daños', editorial: 'Ficha de cátedra', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Leale, H.', titulo: 'Punitivismo y reducción de daños', editorial: 'Ficha de cátedra', año: '2019', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Lenta, M. M., Maldonado, S. E., Longo, R. G. y Zaldúa, G.', titulo: 'Intersecciones entre psicología social comunitaria y feminismos: reflexiones a partir de experiencias de Investigación Acción Participativa (Revista Puertorriqueña de Psicología, 31(2), pp. 238–252)', año: '2021', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Lenta, M., Longo, R. y Zaldúa, G.', titulo: 'Estrategias de mujeres ferroviarias frente a las violencias de género. Una experiencia desde la Psicología Social Comunitaria (Interamerican Journal of Psychology, 53(2), pp. 194–207)', año: '2019', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Maruzza, C.', titulo: '(Des)patologización trans* en la formación de psicología (en E. Sustas, S. Tapia y M. Venturiello, coords., Investigación e intervención en salud, pp. 277–306)', editorial: 'Teseo', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Zaldúa, G., Longo, R., Lenta, M. y Sopransi, M. B.', titulo: 'Diversidades sexuales y derecho a la salud (en G. Zaldúa, ed., Intervenciones en Psicología Social Comunitaria: territorios, actores y políticas sociales, pp. 159–176)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Lenta, M.', titulo: 'Niños, niñas y adolescentes. Entre la retórica de los derechos y la realidad de la exclusión (en M. Lenta et al., eds., Dispositivos instituyentes en infancias y derechos, pp. 23–44 · Prácticos)', editorial: 'Teseo', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Longo, R., Lenta, M. y Zaldúa, G.', titulo: 'Violencias de género: actoras, prácticas y dispositivos de prevención y asistencia (en G. Zaldúa et al., eds., Dispositivos instituyentes sobre géneros y violencias, pp. 45–62 · Prácticos)', editorial: 'Teseo', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Longo, R., Lenta, M., Tortosa, P. y Zaldúa, G.', titulo: 'Nuevos escenarios y desafíos de la salud sexual integral en la Ciudad Autónoma de Buenos Aires (Anuario de Investigaciones, 29, pp. 417–424 · Prácticos)', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Moschella, R. e Ibañez, A.', titulo: 'Diversidades y gestaciones: desafíos en contextos críticos (Memorias del XVI Congreso Internacional de Investigación y Práctica Profesional en Psicología · Prácticos)', año: '2024', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Pawlowicz, M. P.', titulo: 'Ley de Salud Mental. Apuesta a un cambio de paradigma y oportunidades para una reforma en las políticas de drogas (Voces en el Fénix · Prácticos)', año: '2015', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Peirano, R.', titulo: 'Los desafíos de la prevención en la vejez. Viejas narrativas (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 259–267 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Pipo, V.', titulo: 'Desafiando al destino. Chicos y chicas en situaciones de calle y vulnerabilidad (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 235–258 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Sopransi, M. B.', titulo: 'Pornografía y violencia de género: un abordaje posible desde la educación sexual integral (en G. Zaldúa, M. Bottinelli y M. Lenta, comps., Salud mental comunitaria y pandemia, pp. 87–98 · Prácticos)', editorial: 'Teseo', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Zaldúa, G.', titulo: 'Hacia una epidemiología de la violentación (Cuadernos de Prevención Crítica Nº 1, pp. 13–35 · Prácticos)', editorial: 'Eudeba', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },
          { autor: 'Zaldúa, G.', titulo: 'Vulnerabilidades, turbulencias y posibilidades (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 315–324 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 2 · Problemas actuales y dispositivos preventivos' },

          // Módulo 3: Trabajo y salud mental
          { autor: 'Dejours, C.', titulo: '¿Cómo tolerar lo intolerable? y El trabajo entre el sufrimiento y el placer (en La banalización de la injusticia social, pp. 15–33)', editorial: 'Topía', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Han, B.', titulo: 'La sociedad del cansancio', editorial: 'Herder', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Molinier, P.', titulo: 'Los establos de Augias: mito de la performance y negación de la vulnerabilidad (Revista Latinoamericana de Antropología del Trabajo, 7(15), pp. 1–16)', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Pérez Chávez, K. y Lenta, M.', titulo: 'Trabajo, praxis y salud (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 81–112)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Zaldúa, G.', titulo: 'Escenarios contemporáneos de subjetivación. El trabajo y el género en la perspectiva de la Psicología Social Comunitaria (Investigaciones en Psicología, 16(1), pp. 41–59)', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Zaldúa, G., Bottinelli, M., Pawlowicz, M. P. y Nabergoi, M.', titulo: 'El trabajo bancario en contextos críticos: un estudio de caso (en G. Zaldúa y M. Bottinelli, comps., Praxis psicosocial comunitaria en Salud, pp. 161–168)', editorial: 'Eudeba', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Zaldúa, G., Koloditzky, D., Funes, F., Gaillard, P. y Brasco, N.', titulo: 'La violencia en el mundo del trabajo. Estudio en un hospital general de la CABA (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 147–154)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Antunes, R.', titulo: 'Trabajo y superfluidad (Herramienta. Revista de debate y crítica marxista, 22(3), pp. 22–25 · Prácticos)', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Antunes, R.', titulo: 'Icebergs a la deriva. El trabajo en las plataformas digitales (Herramienta, 10, pp. 1–38 · Prácticos)', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Auyero, M. y Servián, S.', titulo: 'Acción colectiva, política y estrategias de subsistencia (en ¿Cómo hacen los pobres para sobrevivir?, pp. 49–88 · Prácticos)', editorial: 'Siglo XXI', año: '2023', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Dessors, D. y Molinier, P.', titulo: 'De la psicología del trabajo a la psicodinámica del trabajo (en Psicopatología y psicodinámica del trabajo, pp. 1–11 · Prácticos)', editorial: 'PIETTE-CONICET', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Lenta, M. y Pérez Chávez, K.', titulo: 'Herramientas para la evaluación de la salud de y con los trabajadores (en G. Zaldúa, comp., Epistemes y Prácticas de Psicología Preventiva, pp. 121–136 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Lenta, M., Longo, R. G., Zaldúa, G. y Veloso, V.', titulo: 'La salud de las trabajadoras de la salud en contexto de pandemia (Anuario de Investigaciones, 27, pp. 147–154 · Prácticos)', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Pawlowicz, M. P., Riveros, B., Lenta, M. y Muñoz, I.', titulo: 'Nudos críticos ante la precarización de las políticas de infancia y los desafíos de los dispositivos (en M. Lenta et al., eds., Dispositivos instituyentes en infancias y derechos, pp. 23–44 · Prácticos)', editorial: 'Teseo', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },
          { autor: 'Pierri, C., Lenta, M., Longo, R. y Zaldúa, G.', titulo: 'Docencia universitaria: teletrabajo y cuidado en pandemia (Anuario de Investigaciones, 26, pp. 125–133 · Prácticos)', año: '2022', tipo: 'Obligatoria', unidad: 'Módulo 3 · Trabajo y salud mental' },

          // Módulo 4: La praxis preventivista
          { autor: 'Leale, H.', titulo: 'Intervenciones preventivas y promocionales en salud (en G. Zaldúa, comp., Intervenciones en Psicología Social Comunitaria: territorios, actores y políticas sociales, pp. 369–386)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Leale, H., Lenta, M. y Zaldúa, G.', titulo: 'La masacre del tren de Once y los trabajadores de la estación: una intervención de promoción de la salud (en T. Castillo, ed., Recuperación de experiencias universitarias en intervención en desastres)', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Tisera, A., Leale, H., Lohigorry, J., Pekarek, A. y Joskowicz, A.', titulo: 'Salud Mental y desinstitucionalización: resistencias y obstáculos en los procesos de externación en un hospital monovalente de la zona sur de la Ciudad de Buenos Aires (en G. Zaldúa, comp., Intervenciones en Psicología Social Comunitaria, pp. 291–312)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Zaldúa, G.', titulo: 'Algunas consideraciones sobre epidemiología en salud mental. Constricciones epistémicas del estado de la cuestión: interrogaciones y reconstrucciones (en G. Zaldúa y M. Bottinelli, comps., Praxis psicosocial comunitaria en Salud, pp. 11–24)', editorial: 'Eudeba', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Zaldúa, G., Bottinelli, M., Longo, R., Sopransi, M. B. y Lenta, M.', titulo: 'Exigibilidad y justiciabilidad desde la epidemiología territorial: una construcción inicial con actores/as comunales (en G. Zaldúa, comp., Intervenciones en Psicología Social Comunitaria, pp. 127–158)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Cohen, H. y Natella, G.', titulo: 'Contenido y dimensiones de la desmanicomialización (en La Desmanicomialización: crónica de la reforma del Sistema de Salud Mental en Río Negro, pp. 25–102 · Prácticos)', editorial: 'Lugar Editorial', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Lenta, M., Tisera, A. y Lohigorry, J.', titulo: 'Estrategias de inclusión socio-habitacional en el campo de la salud mental (en G. Zaldúa, comp., Territorios, equipos y narrativas en situación, pp. 61–72 · Prácticos)', editorial: 'Teseo', año: '2020', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Pawlowicz, M. P., Galante, A., Glotzman, P., Rossi, D., Cymerman, P. y Tousé, G.', titulo: 'Dispositivos de atención para usuarios de drogas: heterogeneidad y nudos problemáticos (en Ministerio Público Tutelar, comp., Panorámicas de salud mental, pp. 169–187 · Prácticos)', editorial: 'Eudeba', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Pipo, V.', titulo: 'Abriendo nuevos posibles (en G. Zaldúa, comp., Intervenciones en Psicología Social Comunitaria, pp. 323–434 · Prácticos)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Ruffa, E.', titulo: 'Estrategias creativas en salud mental (en G. Zaldúa, comp., Intervenciones en Psicología Social Comunitaria, pp. 435–446 · Prácticos)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Veloso, V.', titulo: 'Dignidad y cuidados paliativos (en G. Zaldúa, comp., Intervenciones en Psicología Social Comunitaria, pp. 387–404 · Prácticos)', editorial: 'Teseo', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },
          { autor: 'Zaldúa, G., Sopransi, M. B. y Veloso, V.', titulo: 'Dispositivo Taller: modalidad de construcción de saberes y prácticas autogestivas en salud (en G. Zaldúa y M. Bottinelli, comps., Praxis psicosocial comunitaria en Salud, pp. 55–77 · Prácticos)', editorial: 'Eudeba', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo 4 · La praxis preventivista' },

          // Complementaria destacada
          { autor: 'Breilh, J.', titulo: 'Epidemiología Crítica. Ciencia emancipadora e interculturalidad', editorial: 'Lugar Editorial', año: '2003', tipo: 'Complementaria' },
          { autor: 'Lugones, M.', titulo: 'Colonialidad y género (en Y. Espinosa Miñoso, K. Ochoa Muñoz y D. Gómez Correal, eds., Tejiendo de otro modo, pp. 57–73)', editorial: 'Universidad del Cauca', año: '2014', tipo: 'Complementaria' },
          { autor: 'Bauman, Z.', titulo: 'Introducción y Tiempo y clase (en La globalización. Consecuencias humanas, pp. 7–38)', editorial: 'Fondo de Cultura Económica', año: '2008', tipo: 'Complementaria' },
          { autor: 'Agamben, G.', titulo: 'Lo que queda de Auschwitz. El archivo y el testigo (en Homo Sacer III, pp. 29–50)', editorial: 'Pre-Textos', año: '2000', tipo: 'Complementaria' },
          { autor: 'Butler, J.', titulo: 'Sujetos de sexo/género/deseo (en El género en disputa)', editorial: 'Paidós', año: '2007', tipo: 'Complementaria' },
          { autor: 'Castel, R.', titulo: 'El ascenso de las incertidumbres', editorial: 'Fondo de Cultura Económica', año: '2010', tipo: 'Complementaria' },
          { autor: 'Benyakar, M.', titulo: 'Lo disruptivo: el impacto del entorno en el psiquismo (en Lo disruptivo, pp. 13–40)', editorial: 'Biblos', año: '2016', tipo: 'Complementaria' },
          { autor: 'Pierri, C.', titulo: 'Sobrevivir y morir en el manicomio', editorial: 'Topía', año: '2021', tipo: 'Complementaria' },
          { autor: 'Sluzki, C.', titulo: 'La Red Social: frontera de la práctica sistémica', editorial: 'Gedisa', año: '1998', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Estrategias de Intervención Comunitaria (Cód. 084)
  {
    id: 'estrategias-intervencion-comunitaria',
    nombre: 'Estrategias de Intervención Comunitaria',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    correlativas: [
      'Psicología del Desarrollo: Adolescencia',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos'
    ],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional (Área Social Comunitaria) que articula la construcción teórica del encuadre de intervención comunitaria con la transferencia de tecnología social para el cambio social planificado y participativo. Incorpora los procesos grupales, organizacionales y comunitarios en escenarios complejos e inciertos, integrando la perspectiva de género y el trabajo interdisciplinario.',
    objetivos: [
      'Identificar y analizar la metodología de intervención comunitaria aplicando un enfoque crítico en situaciones prácticas para el desempeño profesional en el campo.',
      'Desarrollar capacidades metodológicas y técnicas para identificar y analizar procesos grupales, organizacionales y comunitarios desde la Psicología Comunitaria, considerando el contexto sociohistórico y la perspectiva de género.',
      'Reflexionar críticamente sobre el rol del psicólogo en el ámbito comunitario y su articulación en equipos interdisciplinarios con otras disciplinas sociales.',
      'Identificar las etapas de construcción de un encuadre de intervención comunitaria —constitución del equipo, diagnóstico, diseño, planificación, ejecución y evaluación— y sistematizar herramientas técnicas básicas.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 084)',
        titular: 'Cora Pesiney',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=84&anio=2026&cuatrimestre=2',
        enfoque: 'Ubica la intervención comunitaria desde una Psicología Social plural y no reduccionista, centrada en el cambio social planificado participativo con niveles múltiples y sinérgicos de abordaje, la relación entre necesidades sociales, formas organizativas y actores sociales, y el trabajo desde la implicación subjetiva del profesional. Los teóricos se organizan en cinco módulos —Contextos e Intervención Comunitaria; Necesidades Sociales y Participación; Modelo Múltiple de Abordaje y Evaluación; La Organización Local; e Interdisciplinariedad y Rol del Psicólogo— recorriendo autores clave como Maritza Montero, Antonio Lapalma, Mario Robirosa, Manfred Max-Neef, Alipio Sánchez Vidal, Ronald Lippitt, Olga Nirenberg, Daniel Katz y Robert Kahn, Pablo Fernández Christlieb y Víctor Giorgi, además de aportes específicos de perspectiva de género. Se dicta en el 1° cuatrimestre vinculando tres espacios articulados: clases teóricas (marco conceptual y reflexión sobre la experiencia vivencial), trabajos prácticos (transferencia de tecnología social en tres módulos semanales mediante técnicas grupales de diagnóstico por graficación, contrato psicológico, modelo problemático integrado, mapa de influencia social, técnica grupal nominal, análisis de casos y técnica de la silueta) y seminarios optativos con docentes invitados sobre campos emergentes de inserción laboral.',
        evaluacion: 'Se rinden dos evaluaciones parciales durante la cursada (una primera evaluación individual presencial en la semana 7 y una segunda evaluación grupal domiciliaria con entrega en semana 13 y devolución/autoevaluación en semana 14), junto con una instancia de integración escrita entre teóricos y prácticos. Promoción Sin Examen Final: cumplir con el 75% de asistencia a teóricos y prácticos, obtener 7 o más puntos en cada una de las dos evaluaciones parciales y aprobar la instancia de integración escrita entre prácticos y teóricos (pudiendo apoyarse en el seminario optativo). Quienes no alcancen la promoción directa mantienen regularidad con examen final cumpliendo asistencia y aprobación de instancias.',
        bibliografia: [
          // Módulo I: Introducción - Contextos e Intervención comunitaria (Teóricos)
          { autor: 'Fuks, S. y Lapalma, A.', titulo: 'Panorama de la psicología comunitaria en la Argentina (en M. Montero e I. Serrano García, comps., Historias de la Psicología Comunitaria en América Latina, pp. 41–64)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Asún Hamel, M.', titulo: 'Introducción a la Psicología Comunitaria. Algunos presupuestos teóricos (en I. Fernández Sedano, J. F. Morales Domínguez y F. Molero Alonso, coords., Psicología de la intervención comunitaria, pp. 31–54)', editorial: 'Desclée', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Montero, M.', titulo: 'Psicología Social Comunitaria', editorial: 'Universidad de Guadalajara', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Montero, M.', titulo: 'Introducción a la Psicología Comunitaria. Desarrollo, conceptos y procesos', editorial: 'Paidós', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Artazcoz, L., Chilet, E., Escartín, P. y Fernández, A.', titulo: 'Incorporación de la perspectiva de género en la salud comunitaria (Informe SESPAS)', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Robirosa, M., Cardarelli, G. y Lapalma, A.', titulo: 'Turbulencia y Planificación Social', editorial: 'UNICEF / Siglo XXI', año: '1990', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Sánchez Vidal, A.', titulo: 'Psicología Comunitaria: bases conceptuales y operativas, métodos de intervención', editorial: 'PPU', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Hombrados Mendieta, M. A.', titulo: 'Sentido de comunidad (en I. Fernández Sedano, J. F. Morales Domínguez y F. Molero Alonso, coords., Psicología de la intervención comunitaria, pp. 97–126)', editorial: 'Desclée', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Estévez López, E., Jiménez Gutiérrez, T. y Musitu Ochoa, G.', titulo: 'Empowerment y desarrollo comunitario (en I. Fernández Sedano, J. F. Morales Domínguez y F. Molero Alonso, coords., Psicología de la intervención comunitaria, pp. 57–95)', editorial: 'Desclée', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Ander-Egg, E. y Aguilar Idáñez, M. J.', titulo: 'Cómo elaborar un proyecto: guía para diseñar proyectos sociales y culturales', editorial: 'Lumen/Humanitas', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'Roca Cortés, N. y Cárdenas Jiménez, M.', titulo: 'Intervención social con perspectiva de género (Revista de Treball Social)', editorial: 'Col·legi Oficial de Treball Social de Catalunya', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },
          { autor: 'González, M., Chacón Fuentes, F. y Martínez García, M.', titulo: 'Psicología Comunitaria', editorial: 'PPU', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: contextos e intervención comunitaria' },

          // Módulo II: Problemáticas de la intervención - Necesidades sociales y Participación (Teóricos)
          { autor: 'Max-Neef, M., Elizalde, A. y Hopenhayn, M.', titulo: 'Desarrollo a Escala Humana', editorial: 'Nordan-Redes', año: '1993', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Krmpotic, C.', titulo: 'El concepto de necesidad y políticas de bienestar', editorial: 'Espacios', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Montero, M.', titulo: 'Introducción a la Psicología Comunitaria. Desarrollo, conceptos y procesos (Participación)', editorial: 'Paidós', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Sánchez, E.', titulo: 'Todos con la esperanza. La continuidad de la participación comunitaria', editorial: 'CEP-FHE', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Ferullo de Parajón, A.', titulo: 'El triángulo de las tres P: Psicología, Participación y Poder', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Pliego Carrasco, F.', titulo: 'Participación comunitaria y cambio social', editorial: 'Plaza y Valdés', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Agüero, F., Hernández, L., Gutiérrez-Montes, I., Rivas Platero, G. G. y Castillo, D.', titulo: 'La perspectiva de género en los procesos de desarrollo comunitario y sostenible', editorial: 'CATIE', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },
          { autor: 'Ugalde, A.', titulo: 'Las dimensiones ideológicas de la participación comunitaria en los programas de salud de América Latina (en E. Menéndez y H. Spinelli, comps., Participación ¿para qué?)', editorial: 'Lugar Editorial', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo II · Problemáticas de la intervención: necesidades sociales y participación' },

          // Módulo III: Intervenciones en la comunidad - Modelo múltiple de abordaje y Evaluación (Teóricos)
          { autor: 'Lapalma, A.', titulo: 'El escenario de la Intervención Comunitaria (Revista de Psicología Universidad de Chile, 10(2), pp. 61–70)', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo III · Intervenciones en la comunidad: modelo múltiple y evaluación' },
          { autor: 'Lippitt, R., Watson, J. y Westley, B.', titulo: 'La dinámica del cambio planificado', editorial: 'Amorrortu', año: '1970', tipo: 'Obligatoria', unidad: 'Módulo III · Intervenciones en la comunidad: modelo múltiple y evaluación' },
          { autor: 'Mora-Ríos, J. y Flores Palacios, F.', titulo: 'Intervención comunitaria, género y salud mental (en N. Blazquez Graf, F. Flores Palacios y M. Ríos Everardo, comps., Investigación feminista: epistemología, metodología y representaciones sociales)', año: '2012', tipo: 'Obligatoria', unidad: 'Módulo III · Intervenciones en la comunidad: modelo múltiple y evaluación' },
          { autor: 'Nirenberg, O., Brawerman, J. y Ruiz, V.', titulo: 'Evaluar para la transformación: innovaciones en la evaluación de programas y proyectos sociales', editorial: 'Paidós', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo III · Intervenciones en la comunidad: modelo múltiple y evaluación' },

          // Módulo IV: Del grupo a la organización (Teóricos)
          { autor: 'Katz, D. y Kahn, R.', titulo: 'Psicología Social de las Organizaciones', editorial: 'Trillas', año: '1981', tipo: 'Obligatoria', unidad: 'Módulo IV · Del grupo a la organización local' },

          // Módulo V: Interdisciplinariedad y rol del psicólogo (Teóricos)
          { autor: 'Fernández Christlieb, P.', titulo: 'La Psicología colectiva un fin de siglo más tarde', editorial: 'Anthropos', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo V · Interdisciplinariedad y rol del psicólogo' },
          { autor: 'Giorgi, V.', titulo: 'Cruzando umbrales (en L. Giménez, comp., Cruzando umbrales)', editorial: 'Roca Viva', año: '1998', tipo: 'Obligatoria', unidad: 'Módulo V · Interdisciplinariedad y rol del psicólogo' },

          // Trabajos Prácticos - Módulo I: Intervención, conceptos e investigación
          { autor: 'Astaburuaga, P., Saborido, M. y Walker, E.', titulo: 'Cooperación técnica. Una forma de trabajo conjunto de profesionales y pobladores (en Planificación desde la comunidad. Ampliando el campo de lo posible · Prácticos)', editorial: 'CIPMA', año: '1987', tipo: 'Obligatoria', unidad: 'TP Módulo I · Relación inicial, influencias y representación social' },
          { autor: 'Kolb, D., Rubin, I. y McIntyre, J.', titulo: 'Psicología de las Organizaciones: experiencias (Prácticos)', editorial: 'Prentice-Hall', año: '1971', tipo: 'Obligatoria', unidad: 'TP Módulo I · Relación inicial, influencias y representación social' },
          { autor: 'Levine, J. y Pavelchak, M.', titulo: 'Conformidad y obediencia (en S. Moscovici, ed., Psicología social I, pp. 41–70 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'TP Módulo I · Relación inicial, influencias y representación social' },
          { autor: 'Doms, M. y Moscovici, S.', titulo: 'Innovación e influencias de las minorías (en S. Moscovici, ed., Psicología social I · Prácticos)', editorial: 'Paidós', año: '1985', tipo: 'Obligatoria', unidad: 'TP Módulo I · Relación inicial, influencias y representación social' },
          { autor: 'Montero, M.', titulo: 'Procesos de influencia social consciente e inconsciente en el trabajo psicosocial comunitario: la dialéctica entre mayorías y minorías activas (en M. Montero, comp., Psicología Social Comunitaria · Prácticos)', editorial: 'Universidad de Guadalajara', año: '1994', tipo: 'Obligatoria', unidad: 'TP Módulo I · Relación inicial, influencias y representación social' },
          { autor: 'Montero, M.', titulo: 'Teoría y práctica de la Psicología Comunitaria. La tensión entre comunidad y sociedad (Prácticos)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'TP Módulo I · Relación inicial, influencias y representación social' },

          // Trabajos Prácticos - Módulo II: Intervención y proceso
          { autor: 'Prieto, D.', titulo: 'El autodiagnóstico comunitario e institucional (Prácticos)', editorial: 'Humanitas', año: '1988', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Valdés, X.', titulo: 'Metodología de planificación. Una herramienta para las organizaciones de pobladores (en Planificación desde la comunidad, pp. 21–49 · Prácticos)', editorial: 'CIPMA', año: '1987', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Pesiney, C.', titulo: 'Planificación (Prácticos)', editorial: 'Ficha de cátedra', año: '2013', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Gastón, A. y Mendes, T.', titulo: 'Cómo hacerlo y hacerlo bien. Manual de Gestión de Proyectos de Organizaciones Privadas de Desarrollo (Prácticos)', editorial: 'Grupo de Tecnología Apropiada / Desarrollo Educativo Internacional', año: '1984', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Van De Ven, A., Delbecq, A. y Gustafson, D.', titulo: 'Técnicas grupales para la planeación (Prácticos)', editorial: 'Trillas', año: '1984', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'SOLIDARIOS', titulo: 'Planificación, Programación y Evaluación. Guía para Instituciones no Lucrativas (Prácticos)', editorial: 'Consejo de Fundaciones Americanas de Desarrollo', año: '1982', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Lapalma, A. y Pesiney, C.', titulo: 'Evaluación. Programa de Extensión Universitaria en Huertas Escolares y Comunitarias (Prácticos)', editorial: 'Ficha de cátedra', año: '2009', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Cortes, M. y Flores, J.', titulo: 'Monitoreo y Evaluación Participativa (Curso para el logro de los Objetivos del Milenio en lo Local · Prácticos)', editorial: 'Biblioteca Virtual PNUD/DRALC', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Pesiney, C.', titulo: 'Técnicas (Prácticos)', editorial: 'Ficha de cátedra', año: '2007', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Pesiney, C.', titulo: 'El rol del facilitador en los grupos (Prácticos)', editorial: 'Ficha de cátedra', año: '2010', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },
          { autor: 'Lapalma, A.', titulo: 'Psicología Comunitaria. Niveles múltiples en los procesos de intervención comunitaria (en A. Zambrano Costanzo y H. Berroeta Torres, comps., Teoría y práctica de la acción comunitaria · Prácticos)', editorial: 'Ril Editores', año: '2012', tipo: 'Obligatoria', unidad: 'TP Módulo II · Diagnóstico participativo, gestión de proyectos y toma de decisiones' },

          // Trabajos Prácticos - Módulo III: El rol profesional
          { autor: 'Quintal de Freitas, M. de A.', titulo: 'Prácticas en comunidad y Psicología Comunitaria (en M. Montero, coord., Psicología Social Comunitaria · Prácticos)', editorial: 'Universidad de Guadalajara', año: '1994', tipo: 'Obligatoria', unidad: 'TP Módulo III · El rol profesional e interdisciplina' },
          { autor: 'Zúñiga, R.', titulo: 'Crítica final. Disciplinándose: la construcción de objetos y de sujetos (en I. Serrano García, ed., Contribuciones puertorriqueñas a la Psicología Social Comunitaria · Prácticos)', editorial: 'Universidad de Puerto Rico', año: '1992', tipo: 'Obligatoria', unidad: 'TP Módulo III · El rol profesional e interdisciplina' },
          { autor: 'Follari, R.', titulo: 'Interdisciplinariedad (Prácticos)', editorial: 'Universidad Autónoma de México', año: '1982', tipo: 'Obligatoria', unidad: 'TP Módulo III · El rol profesional e interdisciplina' },

          // Complementaria destacada
          { autor: 'Saforcada, E.', titulo: 'Psicología Sanitaria. Análisis crítico de los sistemas de atención de la salud', editorial: 'Paidós', año: '1999', tipo: 'Complementaria' },
          { autor: 'Heller, A.', titulo: 'Una revisión de la teoría de las necesidades', editorial: 'Paidós', año: '1999', tipo: 'Complementaria' },
          { autor: 'Wolfe, M.', titulo: 'La Participación, una visión desde arriba (Revista de la CEPAL, Nº 29, pp. 159–184)', año: '1984', tipo: 'Complementaria' },
          { autor: 'Rebellato, L.', titulo: 'La dimensión ética en los procesos educativos (en L. Giménez, comp., Cruzando umbrales, pp. 153–194)', editorial: 'Roca Viva', año: '1998', tipo: 'Complementaria' },
          { autor: 'Jodelet, D.', titulo: 'La representación social: fenómenos, conceptos y teoría (en S. Moscovici, ed., Psicología social II, pp. 469–494)', editorial: 'Paidós', año: '1986', tipo: 'Complementaria' },
          { autor: 'Equipo Alforja', titulo: 'Técnicas participativas para la educación popular', editorial: 'Humanitas/CEDEPO', año: '1989', tipo: 'Complementaria' },
          { autor: 'Rovere, M.', titulo: 'Planificación estratégica de recursos humanos en salud (Serie Desarrollos de Recursos Humanos, Nº 96)', editorial: 'OPS', año: '1993', tipo: 'Complementaria' },
          { autor: 'Krause Jacob, M.', titulo: 'Representaciones sociales y psicología comunitaria (Memorias XXVI Congreso Interamericano de Psicología Comunitaria, Vol. 8, Nº 1, pp. 41–45)', año: '1999', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 3. Introducción a los Estudios del Género (Cód. 105)
  {
    id: 'estudios-genero',
    nombre: 'Introducción a los Estudios del Género',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    correlativas: [
      'Psicología del Desarrollo: Adolescencia',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos'
    ],
    descripcion: 'Asignatura electiva del Área Social Comunitaria que introduce en el campo multidisciplinario de los Estudios de Género, los estudios sobre masculinidades, los estudios queer y el enfoque interseccional. Propone la indagación crítica y re-conceptualización de las subjetividades generizadas, las disidencias sexuales e identitarias y las asimetrías de poder inscriptas en los discursos de la Psicología, el Psicoanálisis y la Salud Mental.',
    objetivos: [
      'Incorporar conocimientos actualizados acerca de las modalidades subjetivas generizadas y los existenciarios identitarios y sexuales diversos, conceptualizándolos como construcciones históricas desde un paradigma de derechos.',
      'Desarrollar capacidades para participar en equipos interdisciplinarios que aborden transformaciones en las familias y crianzas, educación sexual integral (ESI) y violencias basadas en género.',
      'Adquirir herramientas de salud integral y salud mental con perspectiva despatologizante para abordar problemáticas de género, disidencias y acompañamiento de transiciones en ámbitos clínicos, comunitarios, institucionales y de políticas públicas.',
      'Analizar críticamente las marcas patriarcales, heteronormadas y coloniales del psicoanálisis, así como las relaciones jerárquicas y generizadas entre el mundo del trabajo y las tareas de cuidado.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 105)',
        titular: 'Débora Tajer',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=105&anio=2026&cuatrimestre=2',
        enfoque: 'Parte de la genealogía de los Estudios de la Mujer, los Estudios de Género, las Masculinidades y la Teoría Queer para analizar cómo el orden patriarcal y la matriz heteronormada se inscriben históricamente en la producción de subjetividades, los vínculos, la salud y el trabajo. Recorre ocho bloques temáticos —La diferencia de los géneros y Teoría Queer; Femineidades; Masculinidades; Nuevos contratos y nuevas familias; Violencias y géneros; Salud, Salud Mental y Género; Género y Psicoanálisis; y Géneros y trabajo— integrando referentes como Ana María Fernández, Débora Tajer, Judith Butler, Pierre Bourdieu, Raewyn Connell, Jessica Benjamin, Emilce Dio Bleichmar, Silvia Federici, Lohana Berkins, Marlene Wayar, Mabel Burin y Graciela Morgade. La cátedra incorpora de manera sostenida resultados de su vasta trayectoria de proyectos de investigación UBACyT y multicéntricos (salud cardiovascular y género, ruta crítica de la salud de las mujeres, equidad de género en niñez y adolescencia, masculinidades y salud, violencias de género) y de extensión universitaria (talleres de ESI y relaciones de género en escuelas medias, implementación de la Ley Micaela). Se dicta en 1° y 2° cuatrimestre en dos espacios con bibliografía diferenciada: clases teóricas (con exposición conceptual, especialistas invitados, presentación de investigaciones UBACyT y un taller de monografías para apoyar la escritura académica) y trabajos prácticos con modalidad de taller y grupo de reflexión en pequeños grupos para articular la dimensión vivencial con los contenidos teórico-técnicos.',
        evaluacion: 'El sistema de evaluación incluye tres instancias: 1) un examen parcial individual presencial (semanas 6–7); 2) una monografía individual (semana 10) que se promedia con el parcial presencial para conformar la primera nota parcial; y 3) un coloquio final grupal (semanas 14–15) que actúa como segunda nota parcial. Promoción Sin Examen Final (PSE): 75% de asistencia a teóricos y 75% de asistencia a prácticos, nota promedio de 7 o más entre parcial individual y monografía individual, y nota mínima de 7 en el coloquio grupal. Condición de Regularidad con Examen Final: 75% de asistencia a teóricos y prácticos y nota mínima de 4 en el parcial individual, la monografía individual y el coloquio grupal. Se puede recuperar una de las dos instancias (parcial individual o monografía). Menos del 75% de asistencia a teóricos y prácticos implica condición de libre por faltas.',
        bibliografia: [
          // Bloque 1: La diferencia de los géneros, Estudios de Género y Teoría Queer
          { autor: 'Tajer, D. et al.', titulo: 'Deseo-bediencias en movimiento: 30 años de la Cátedra de Estudios de Género en la Facultad de Psicología de la UBA', editorial: 'Ficha de cátedra', año: '2019', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Wayar, M.', titulo: 'Disidencia sexo-genérica (en S. Gamba y T. Diz, coords., Nuevo Diccionario de Estudios de Género y Feminismos, pp. 169–175)', editorial: 'Biblos', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Gamba, S.', titulo: 'Feminismos: historias, oleadas y corrientes (en S. Gamba y T. Diz, coords., Nuevo Diccionario de Estudios de Género y Feminismos, pp. 260–268)', editorial: 'Biblos', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Gamba, S. y Diz, T.', titulo: 'Género y Queer (en Nuevo Diccionario de Estudios de Género y Feminismos, pp. 293–296 y 481–485)', editorial: 'Biblos', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Pérez, M.', titulo: 'Interseccionalidad (en S. Gamba y T. Diz, coords., Nuevo Diccionario de Estudios de Género y Feminismos, pp. 338–344)', editorial: 'Biblos', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Fernández, A. M.', titulo: 'La bella diferencia y Hombres públicos-mujeres privadas (en La mujer de la ilusión, pp. 27–58 y 133–158 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Siqueira Peres, W.', titulo: 'Políticas Queer y subjetividades (en A. M. Fernández y W. Siqueira Peres, comps., La diferencia desquiciada, pp. 27–40 · Prácticos)', editorial: 'Biblos', año: '2013', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Tajer, D.', titulo: 'Pensando con Silvia Bleichmar la relación entre subjetividad, poder, psicoanálisis y género (en Psicoanálisis para todxs, pp. 111–122 · Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },
          { autor: 'Costa, M. L.', titulo: 'Lo trans en el lenguaje (Prácticos)', editorial: 'Ficha de cátedra', año: '2019', tipo: 'Obligatoria', unidad: 'Bloque 1 · La diferencia de los géneros, Estudios de Género y Teoría Queer' },

          // Bloque 2: Femineidades
          { autor: 'Tajer, D.', titulo: 'Género y subjetivación: modos de vivir, de amar y de trabajar (en Psicoanálisis para todxs, pp. 27–37 · Teóricos y Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 2 · Femineidades' },
          { autor: 'Tajer, D.', titulo: 'Las anfibias: amor y sexo en mujeres contemporáneas y sus desafíos clínicos (elSigma)', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 2 · Femineidades' },
          { autor: 'Fernández, A. M.', titulo: 'Madres en más, mujeres en menos: los mitos sociales de la maternidad y La mujer de la ilusión (en La mujer de la ilusión, pp. 159–184 y 239–264 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Bloque 2 · Femineidades' },

          // Bloque 3: Masculinidades
          { autor: 'Bourdieu, P.', titulo: 'La violencia simbólica (en La dominación masculina y otros ensayos, pp. 48–62)', editorial: 'Página/12', año: '2010', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'Connell, R. W.', titulo: 'La organización social de la masculinidad (en T. Valdés y J. Olavarría, eds., Masculinidad/es. Poder y crisis, pp. 31–47)', editorial: 'Ediciones de las Mujeres Nº 24', año: '1997', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'Marqués, J. V.', titulo: 'Varón y patriarcado (en T. Valdés y J. Olavarría, eds., Masculinidad/es. Poder y crisis, pp. 17–30)', editorial: 'Ediciones de las Mujeres Nº 24', año: '1997', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'Tajer, D.', titulo: 'El fútbol como organizador de la masculinidad (La Ventana, Nº 5, pp. 248–268)', año: '2000', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'Tajer, D.', titulo: 'Género y subjetivación: modos de vivir, de amar y de trabajar (en Psicoanálisis para todxs, pp. 37–47 · Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'Tajer, D.', titulo: '¿Qué quiere un hombre? Hacia una clínica de varones con perspectiva de género (en Psicoanálisis para todxs, pp. 101–110 · Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'De Keijzer, B.', titulo: 'El varón como factor de riesgo: masculinidad, salud mental y salud reproductiva (Prácticos)', año: '2013', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },
          { autor: 'Tajer, D., Reid, G., Lavarello, M. L., Cuadra, M. E., Saavedra, L., Fernández Romeral, J. y Fabbio, R.', titulo: 'Masculinidades adolescentes y salud: un modelo para armar (en D. Tajer, org., Niñez, adolescencia y género, pp. 109–152 · Prácticos)', editorial: 'Noveduc', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 3 · Masculinidades' },

          // Bloque 4: ¿Nuevos contratos entre los géneros? ¿Nuevas familias?
          { autor: 'Butler, J.', titulo: '¿El parentesco siempre es de antemano heterosexual? (Debate Feminista)', año: '2009', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },
          { autor: 'Fernández, A. M.', titulo: 'Amores diversos. En-el-entre de los trabajos de campo y la clínica (en Psicoanálisis. De los lapsus fundacionales a los feminismos del siglo XXI, pp. 435–469)', editorial: 'Paidós', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },
          { autor: 'Tajer, D.', titulo: 'Actual diversidad amorosa: monogamia, poliamor y parejas abiertas (Ponencia en el Foro de Psicoanálisis y Género APBA)', año: '2022', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },
          { autor: 'Tajer, D.', titulo: 'El modelo familiar moderno y sus alternativas actuales: ¿normalidad o normalización? (en Psicoanálisis para todxs, pp. 49–64 · Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },
          { autor: 'Clerici, G. y Tajer, D.', titulo: 'Infancias, Psicoanálisis y Género. Conversaciones entre Débora Tajer y el equipo docente de Psicología Evolutiva: Niñez Cát. I (Prácticos)', editorial: 'Ficha de cátedra', año: '2024', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },
          { autor: 'Reid, G.', titulo: 'Biopolítica: cuerpos en pugna (en Maternidad en tiempos de des(e)obediencias, pp. 71–97 · Prácticos)', editorial: 'Noveduc', año: '2019', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },
          { autor: 'Blestcher, F.', titulo: 'Parentalidades disidentes: subjetividades y vínculos fuera del clóset (en I. Fischer, comp., De vínculos, subjetividades y malestares contemporáneos, pp. 97–105 · Prácticos)', editorial: 'Entreideas', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 4 · ¿Nuevos contratos entre los géneros? ¿Nuevas familias?' },

          // Bloque 5: Las violencias y los géneros
          { autor: 'Tajer, D., Reid, G. y Gaba, M.', titulo: 'Impacto de la violencia de género en la salud de las mujeres: una investigación en la Ciudad de Buenos Aires (Género y Salud en Cifras, 12(2), pp. 11–26)', año: '2014', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Fernández, A. M., Tajer, D. et al.', titulo: 'Estudio cuali-cuantitativo de la mortalidad femenina por causas externas y su relación con la violencia de género (Revista Argentina de Salud Pública, 1(3), pp. 18–23)', año: '2010', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Lo Russo, A.', titulo: 'Los procesos actuales de deslegitimación de las violencias basadas en el género y las vueltas del patriarcado (Symploké)', año: '2018', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Fernández, A. M.', titulo: 'Femicidios: la ferocidad del patriarcado (en A. M. Fernández y W. Siqueira Peres, comps., La diferencia desquiciada, pp. 171–195)', editorial: 'Biblos', año: '2013', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Tajer, D.', titulo: 'Violencia y salud mental de las mujeres (en Políticas Públicas, Mujer y Salud, pp. 181–195 · Prácticos)', editorial: 'Universidad Nacional del Cauca / RSMLAC', año: '2004', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Berkins, L.', titulo: 'Los existenciarios trans (en A. M. Fernández y W. Siqueira Peres, comps., La diferencia desquiciada, pp. 91–96 · Prácticos)', editorial: 'Biblos', año: '2013', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Bonino Méndez, L.', titulo: 'Micromachismos: la violencia invisible en la pareja (Prácticos)', año: '2003', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Tajer, D., De la Sovera, S. y Lavarello, M. L.', titulo: 'Hijxs y nietxs del #NiUnaMenos. Dispositivo de trabajo con malestares entre los géneros en una escuela secundaria (en D. Tajer, org., Niñez, adolescencia y género, pp. 153–176 · Prácticos)', editorial: 'Noveduc', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },
          { autor: 'Lo Russo, A.', titulo: 'Género en producción. Notas acerca del problema de la violencia y la subjetividad en la infancia (en D. Tajer, comp., Género y Salud. Las políticas en acción, pp. 185–199 · Prácticos)', editorial: 'Lugar Editorial', año: '2012', tipo: 'Obligatoria', unidad: 'Bloque 5 · Las violencias y los géneros' },

          // Bloque 6: Salud, salud mental y género
          { autor: 'Tajer, D.', titulo: 'Construyendo una agenda de género en las políticas públicas en salud (en D. Tajer, comp., Género y Salud. Las políticas en acción, pp. 27–39)', editorial: 'Lugar Editorial', año: '2012', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Tajer, D. y col.', titulo: 'Infancias generizadas en la atención de la salud y Salud adolescente: del dicho al hecho (en D. Tajer, org., Niñez, adolescencia y género, pp. 17–108)', editorial: 'Noveduc', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Tajer, D.', titulo: 'Construyendo una agenda de género en salud mental (Capacitación para la Dirección Nacional de Salud Mental)', editorial: 'Mimeo', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Tajer, D.', titulo: 'El aborto como problema de salud colectiva (en Fundación Soberanía Sanitaria, comp., Salud Feminista. Soberanía de los cuerpos, poder y organización · Prácticos)', editorial: 'Tinta Limón', año: '2019', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Tajer, D.', titulo: 'La ola verde argentina (Revista Global Health Watch, Nº 6 · Prácticos)', año: '2022', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Tajer, D.', titulo: 'Heridos corazones. Psicosomática, psicoanálisis y género: aportes para pensar la vulnerabilidad coronaria (en Psicoanálisis para todxs, pp. 153–160 · Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Tajer, D.', titulo: 'Género, Salud Mental y Derechos Humanos (Revista Topía · Prácticos)', año: '2018', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Morgade, G.', titulo: 'Consolidar la ESI como movimiento pedagógico (en D. Tajer, comp., Psicología Feminista · Prácticos)', editorial: 'Topía', año: '2022', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },
          { autor: 'Mazur, V., Otero, E., Sarlinga, M. y Bani, C.', titulo: 'ESI en las aulas, ¡con nosotres sí! (en D. Tajer, comp., Psicología Feminista · Prácticos)', editorial: 'Topía', año: '2022', tipo: 'Obligatoria', unidad: 'Bloque 6 · Salud, salud mental y género' },

          // Bloque 7: Género y psicoanálisis
          { autor: 'Tajer, D.', titulo: 'Género, Salud Mental y Psicoanálisis en la Argentina (en Psicoanálisis para todxs, pp. 11–26)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Benjamin, J.', titulo: 'El amo y el esclavo (en Los lazos del amor, pp. 71–110)', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Porchat, P.', titulo: 'Entre las teorías de género y el psicoanálisis: una clínica para una sociedad queer (en A. M. Fernández y W. Siqueira Peres, comps., La diferencia desquiciada, pp. 143–152)', editorial: 'Biblos', año: '2013', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Reitter, J.', titulo: 'Prólogo a la segunda edición y Edipo Gay (en Edipo Gay. Heteronormatividad y psicoanálisis, pp. 13–14 y 17–32)', editorial: 'Letra Viva', año: '2019', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Dio Bleichmar, E.', titulo: 'Histeria y género. El feminismo espontáneo de la histeria (en El feminismo espontáneo de la histeria, pp. 201–212 · Prácticos)', editorial: 'Adotraf', año: '1985', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Porchat, P.', titulo: 'Elementos para reflexionar acerca del trabajo psicoanalítico con familias que "salen del armario" (Coloquio Psicoanálisis, género y feminismos, USP · Prácticos)', año: '2017', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Tajer, D.', titulo: 'Género y diversidad en la teoría y en la clínica psicoanalítica (en Psicoanálisis para todxs, pp. 65–84 · Prácticos)', editorial: 'Topía', año: '2020', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },
          { autor: 'Tajer, D.', titulo: 'Algunas consideraciones éticas y clínicas sobre las infancias trans y Comentario al artículo de Facundo Blestcher (en I. Meler, comp., Psicoanálisis y Género, pp. 49–52 y 277–294 · Prácticos)', editorial: 'Paidós', año: '2017', tipo: 'Obligatoria', unidad: 'Bloque 7 · Género y psicoanálisis' },

          // Bloque 8: Los géneros y el trabajo
          { autor: 'Burin, M.', titulo: 'Precariedad laboral, masculinidad y paternidad (en M. Burin, comp., Nuevos escenarios laborales, pp. 87–117)', editorial: 'UCES', año: '2007', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'López, M.', titulo: 'Trabajo, formación profesional y género. Aportes para un debate', editorial: 'Mimeo', año: '2007', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'Federici, S.', titulo: 'Colonización y cristianización. Calibán y las brujas en el Nuevo Mundo (en Calibán y la bruja. Mujeres, cuerpo y acumulación originaria)', editorial: 'Traficantes de Sueños', año: '2004', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'Tajer, D.', titulo: 'Cuidados generizados en salud (Revista Symploké Estudios de Género, 2, pp. 5–16)', año: '2021', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'Bonino Méndez, L.', titulo: 'Los varones hacia la paridad en lo doméstico: discursos sociales y prácticas masculinas (Prácticos)', editorial: 'Mimeo', año: '2000', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'Esquivel, V.', titulo: 'El cuidado en los hogares y las comunidades (Informe de investigación · Prácticos)', editorial: 'OXFAM', año: '2013', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'Gaba, M.', titulo: 'Las organizaciones generizadas. La perspectiva de género en acción en el mundo de las organizaciones (en D. Tajer, comp., Género y Salud. Las políticas en acción, pp. 103–118 · Prácticos)', editorial: 'Lugar Editorial', año: '2012', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },
          { autor: 'Rueda, A.', titulo: 'Queremos trabajar: ¡CUPO LABORAL TRANS YA! A cuatro años de la ley en la Provincia de Buenos Aires (Descentrada, 3(2), e094 · Prácticos)', año: '2019', tipo: 'Obligatoria', unidad: 'Bloque 8 · Los géneros y el trabajo' },

          // Complementaria destacada
          { autor: 'De Beauvoir, S.', titulo: 'Introducción (en El segundo sexo, Tomo I)', editorial: 'Siglo Veinte', año: '1962', tipo: 'Complementaria' },
          { autor: 'Preciado, B.', titulo: 'Multitudes Queer: notas de una política para "los anormales" (Revista Topía)', año: '2010', tipo: 'Complementaria' },
          { autor: 'Donzelot, J.', titulo: 'Presentación, La conservación de los hijos y Gobernar a través de la familia (en La policía de las familias, pp. 7–98)', editorial: 'Pre-Textos', año: '1990', tipo: 'Complementaria' },
          { autor: 'Badinter, E.', titulo: 'Prólogo y Es el hombre quien engendra al hombre (en XY. La identidad masculina, pp. 15–56 y 119–161)', editorial: 'Alianza', año: '1993', tipo: 'Complementaria' },
          { autor: 'Roudinesco, E.', titulo: 'La familia venidera (en La familia en desorden, pp. 195–214)', editorial: 'Fondo de Cultura Económica', año: '2003', tipo: 'Complementaria' },
          { autor: 'Segato, R.', titulo: 'La estructura de género y el mandato de la violación (en Las estructuras elementales de la violencia, pp. 21–50)', editorial: 'Prometeo', año: '2010', tipo: 'Complementaria' },
          { autor: 'Langer, M.', titulo: 'La mujer, la locura y la sociedad. Coda al tema de la mujer. Feminismo y sexualidad (en J. C. Volnovich y S. Werthein, comps., Marie Langer, mujer, psicoanálisis y marxismo, pp. 207–240)', editorial: 'Contrapunto', año: '1989', tipo: 'Complementaria' },
          { autor: 'Butler, J.', titulo: 'Introducción (en Cuerpos que importan, pp. 17–49)', editorial: 'Paidós', año: '2002', tipo: 'Complementaria' },
          { autor: 'Bleichmar, S.', titulo: 'Paradojas en la constitución sexual masculina (en Paradojas de la sexualidad masculina, pp. 13–40)', editorial: 'Paidós', año: '2006', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Epidemiología (Cód. 189)
  {
    id: 'epidemiologia',
    nombre: 'Epidemiología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 2,
    correlativas: [
      'Psicología del Desarrollo: Adolescencia',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos'
    ],
    descripcion: 'Asignatura electiva del Área Social Comunitaria que brinda las bases conceptuales y metodológicas de la Epidemiología aplicada a la Salud Colectiva y la Salud Mental. Capacita al futuro psicólogo para estudiar la distribución y determinantes psicosociales de los procesos de salud-enfermedad, realizar diagnósticos comunitarios, evaluar servicios y programas sanitarios y participar en la vigilancia epidemiológica.',
    objetivos: [
      'Aprehender la visión epidemiológica del proceso salud-enfermedad, destacando la contribución específica de la Psicología al estudio de los factores de riesgo y protectores psicosociales.',
      'Comprender los usos de la Epidemiología en la Salud Colectiva, la formulación de políticas y planes sanitarios, el diagnóstico comunitario y la evaluación de servicios de salud.',
      'Manejar indicadores epidemiológicos básicos (medidas de frecuencia y asociación) y desarrollar habilidades metodológicas para distinguir y diseñar estudios descriptivos, analíticos y experimentales.',
      'Aplicar la perspectiva epidemiológica y el trabajo interdisciplinario a los principales problemas de salud y salud mental en Argentina y en el mundo.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 189)',
        titular: 'A designar (ex Virginia Corina Samaniego)',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=189&anio=2025&cuatrimestre=1',
        enfoque: 'Recorre la evolución de la Epidemiología desde el estudio clásico de enfermedades infecciosas hasta la Epidemiología Social y la perspectiva ecosocial de etiología multifactorial, donde factores psicosociales como el estrés, el apoyo social y los estilos de vida resultan centrales tanto en enfermedades no transmisibles como en salud mental. Recupera e integra contenidos de Estadística, Psicología General, Metodología de la Investigación, Salud Pública y Salud Mental, Evaluación Psicológica y Psicopatología, funcionando a su vez como insumo clave para el trabajo interdisciplinario y la Ley Nacional de Salud Mental Nº 26.657. El programa se organiza en cinco unidades —Introducción al campo de la Epidemiología; Mediciones epidemiológicas (prevalencia, incidencia, mortalidad, riesgo relativo); Estudios epidemiológicos (observacionales, experimentales y propiedades psicométricas); Perspectivas y campos de aplicación (APOC, epidemiología clínica, vigilancia epidemiológica); y Principales problemas de salud en Argentina (ENFR, ENNYS, consumos, dengue, COVID-19 y salud mental a lo largo del ciclo vital)— con referentes como Naomar Almeida Filho, Robert Beaglehole, Ana Diez Roux, Leon Gordis, Geoffrey Rose, Nancy Krieger, John Snow, OPS/MOPECE y estudios empíricos de Virginia Corina Samaniego y Juan Carlos Stagnaro. Se dicta en el 2° cuatrimestre con clases teóricas y trabajos prácticos que incluyen lectura guiada, debate de la película Casas de Fuego, cálculo de indicadores, análisis crítico de investigaciones, administración práctica de un cuestionario a padres de niños en edad escolar y la elaboración de una síntesis diagnóstica de una problemática sanitaria argentina.',
        evaluacion: 'El seguimiento es continuo mediante lecturas, búsqueda de datos y trabajos prácticos individuales y grupales. Promoción Directa (sin examen final): cumplir con 75% de asistencia a las clases, aprobar 1 examen parcial individual con nota mínima de 7 puntos, aprobar la actividad práctica de administración de un cuestionario empleado en investigación epidemiológica, y aprobar un informe individual con nota mínima de 7 puntos. Condición de Alumno Regular (con examen final individual): cumplir con 75% de asistencia a las clases, aprobar 1 examen parcial con nota mínima de 4 puntos y aprobar la actividad práctica de administración del cuestionario.',
        bibliografia: [
          // Unidad 1: Introducción al campo de la Epidemiología
          { autor: 'Almeida Filho, N.', titulo: 'Introducción y Bases Históricas de la Epidemiología (en Epidemiología sin números, Serie PALTEX Nº 28)', editorial: 'OPS/OMS', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción al campo de la Epidemiología' },
          { autor: 'Beaglehole, R., Bonita, R. y Kjellström, T.', titulo: 'Capítulo 5: Causalidad en Epidemiología (en Epidemiología Básica, Publicación Científica Nº 551)', editorial: 'OPS', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción al campo de la Epidemiología' },
          { autor: 'Diez Roux, A.', titulo: 'Genes, individuos, sociedad y epidemiología (en H. Spinelli, comp., Salud Colectiva. Cultura, instituciones y subjetividad)', editorial: 'Lugar Editorial', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción al campo de la Epidemiología' },
          { autor: 'Gordis, L.', titulo: 'Cap. 1: Introducción y Cap. 2: Dinámica de la transmisión de las enfermedades (en Epidemiología, 5ª ed. · Teóricos y Prácticos)', editorial: 'Elsevier Saunders', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción al campo de la Epidemiología' },
          { autor: 'Rose, G.', titulo: 'Individuos enfermos y poblaciones enfermas (en C. Buck et al., El desafío de la epidemiología, Publicación Científica Nº 505, pp. 900–909)', editorial: 'OPS/OMS', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción al campo de la Epidemiología' },
          { autor: 'Snow, J.', titulo: 'El cólera cerca de Golden Square (en C. Buck et al., El desafío de la epidemiología, Publicación Científica Nº 505, pp. 446–449 · Teóricos y Prácticos)', editorial: 'OPS', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción al campo de la Epidemiología' },

          // Unidad 2: Mediciones epidemiológicas
          { autor: 'Beaglehole, R., Bonita, R. y Kjellström, T.', titulo: 'Capítulo 2: Medición de la salud y la enfermedad (en Epidemiología Básica, Publicación Científica Nº 551)', editorial: 'OPS', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 2 · Mediciones epidemiológicas: medidas de frecuencia y de asociación' },
          { autor: 'OPS', titulo: 'Módulo de Principios de Epidemiología para el Control de Enfermedades (MOPECE), Unidad 3: Medición de las condiciones de salud y enfermedades en la población (Serie PALTEX Nº 24 · Teóricos y Prácticos)', editorial: 'OPS', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 2 · Mediciones epidemiológicas: medidas de frecuencia y de asociación' },
          { autor: 'Guerrero, R., González, C. y Medina, E.', titulo: 'Capítulo 4: Indicadores epidemiológicos (en Epidemiología · Prácticos)', editorial: 'Addison-Wesley Iberoamericana', año: '1981', tipo: 'Obligatoria', unidad: 'Unidad 2 · Mediciones epidemiológicas: medidas de frecuencia y de asociación' },

          // Unidad 3: Estudios epidemiológicos
          { autor: 'Beaglehole, R., Bonita, R. y Kjellström, T.', titulo: 'Capítulo 3: Tipos de estudio (en Epidemiología Básica, Publicación Científica Nº 551)', editorial: 'OPS', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Kouvonen, A., Oksanen, T., Vahtera, J., Stafford, M., Wilkinson, R., Schneider, J. et al.', titulo: 'Low workplace social capital as a predictor of depression: The Finnish Public Sector Study (American Journal of Epidemiology, 167(10), pp. 1143–1151)', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Samaniego, V. C.', titulo: 'Prevalencia de trastornos psíquicos en población escolar de 6 a 11 años de edad (VIII Congreso Argentino de Epidemiología)', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Samaniego, V. C.', titulo: 'Problemas comportamentales y sucesos de vida en niños de 6 a 11 años de edad (Revista Psykhe, 14(2), pp. 97–108)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Samaniego, V. C., Antivero, N., Bártolo, M., Bonzo, C., Btesh, E., Domínguez, C. et al.', titulo: 'Evaluación de una estrategia comunitaria de promoción del abandono de consumo de tabaco (en N. Varas e I. Serrano García, eds., Psicología Comunitaria: reflexiones, implicaciones y nuevos rumbos)', editorial: 'Publicaciones Puertorriqueñas', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Samaniego, V. C., Vázquez, N., Bonzo, C., Rodríguez, M. y García, A.', titulo: 'Prevalencia de consumo de tabaco y variables psicosociales en profesionales psicólogos de Argentina (Revista Argentina de Clínica Psicológica, Vol. XXII, pp. 229–238 · Teóricos y Prácticos)', editorial: 'Fundación AIGLE', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Antón-San-Martín, J. M. y col.', titulo: 'Factores de riesgo y protectores en el suicidio: un estudio de casos y controles mediante la autopsia psicológica (Anales de Psicología, 29(3), pp. 810–815 · Prácticos)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Fletcher-Watson, S., Petrou, A., Scott-Barrett, J., Dicks, P., Graham, C., O\'Hare, A., Pain, H. y McConachie, H.', titulo: 'A trial of an iPad intervention targeting social communication skills in children with autism (Autism, 20(7), pp. 771–782 · Prácticos)', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Gerstner, R. M. F. y col.', titulo: 'Epidemiología del suicidio de adolescentes y jóvenes en Ecuador (Revista Panamericana de Salud Pública, 42, 100 · Prácticos)', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Puska, P., Nissinen, A., Tuomilehto, J., Salonen, J. et al.', titulo: 'Estrategia basada en la comunidad para prevenir las cardiopatías isquémicas: conclusiones de los primeros 10 años del proyecto de Carelia del Norte (en Promoción de la Salud: una antología, Publicación Científica Nº 557 · Prácticos)', editorial: 'OPS', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },
          { autor: 'Samaniego, V. C., Bártolo, M., Berra, A., Bonzo, C., Btesh, E. et al.', titulo: 'Factores asociados al consumo de tabaco en una población de adultos (XII Anuario de Investigaciones, Facultad de Psicología UBA, pp. 145–152 · Prácticos)', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 3 · Estudios epidemiológicos' },

          // Unidad 4: Perspectivas y campos de aplicación
          { autor: 'Abramson, J. H. y Kark, S.', titulo: 'Capítulo 6: La Epidemiología en APOC (en S. Kark, E. Kark, J. H. Abramson y J. Gofin, Atención primaria orientada a la comunidad)', editorial: 'Doyma', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Beaglehole, R., Bonita, R. y Kjellström, T.', titulo: 'Capítulos 8, 9 y 10: Epidemiología clínica; Epidemiología laboral y ambiental; Epidemiología, servicios de salud y política sanitaria (en Epidemiología Básica, Publicación Científica Nº 551 · Teóricos y Prácticos)', editorial: 'OPS', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Gofin, J. y Levav, I.', titulo: 'Capítulo 5: Del examen preliminar al diagnóstico comunitario de salud mental (en J. Rodríguez, ed., Salud Mental en la Comunidad, 2ª ed.)', editorial: 'OPS', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Krieger, N.', titulo: 'Teorías para la epidemiología social en el siglo XXI: una perspectiva ecosocial (International Journal of Epidemiology, 30, pp. 668–677)', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Capítulo 1: ¿Qué es la vigilancia? (en Guía para el fortalecimiento de la vigilancia de la salud en el nivel local)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Manual de normas y procedimientos de vigilancia y control de enfermedades de notificación obligatoria (Revisión nacional)', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional de Salud Mental Nº 26.657', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'OPS', titulo: 'Módulo de Principios de Epidemiología para el Control de Enfermedades (MOPECE), Unidad 4: Vigilancia en salud pública (Serie PALTEX Nº 24)', editorial: 'OPS', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Samaniego, V. C.', titulo: 'Salud psíquica en niños/as que padecen enfermedades orgánicas crónicas, percepción de la relación con sus padres y tolerancia parental (Enciclopedia Argentina de Salud Mental)', editorial: 'Fundación AIGLE', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Alvarado, R., Vega, J., Sanhueza, G. y Muñoz, M. G.', titulo: 'Evaluación del programa para la detección, diagnóstico y tratamiento integral de la depresión en atención primaria en Chile (Revista Panamericana de Salud Pública, 18(4-5), pp. 278–286 · Prácticos)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },
          { autor: 'Vicente, B., Kohn, R., Saldivia, S., Rioseco, P. y Torres, S.', titulo: 'Patrones de uso de servicios entre adultos con problemas de salud mental en Chile (Revista Panamericana de Salud Pública, 18(4-5), pp. 263–270 · Prácticos)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 4 · Perspectivas y campos de aplicación en Salud Colectiva y Salud Mental' },

          // Unidad 5: Principales problemas de salud en Argentina
          { autor: 'Consorcio Internacional de Epidemiología Psiquiátrica (ICPE)', titulo: 'Comparación transnacional de la prevalencia de los trastornos mentales y los factores con ellos correlacionados (Boletín de la OMS, Recopilación de artículos Nº 3)', editorial: 'OMS', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Cuarta Encuesta Nacional de Factores de Riesgo 2019 (Informe ejecutivo)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Indicadores Básicos 2020', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Segunda Encuesta Nacional de Nutrición y Salud (Teóricos y Prácticos)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'SEDRONAR · Observatorio Argentino de Drogas', titulo: 'Estudio Nacional en población de 12 a 65 años sobre Consumo de Sustancias Psicoactivas (Informe de Resultados Nº 1 · Teóricos y Prácticos)', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Rodríguez, J., Kohn, R. y Levav, I.', titulo: 'Epidemiología de los trastornos mentales en América Latina y el Caribe (en J. Rodríguez, ed., Salud Mental en la Comunidad, 2ª ed. · Teóricos y Prácticos)', editorial: 'OPS', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Samaniego, V. C.', titulo: 'Prevalencia de trastornos psíquicos en población escolar de 6 a 11 años de edad (VIII Congreso Argentino de Epidemiología)', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Samaniego, V. C.', titulo: 'La tolerancia parental hacia las conductas infantiles: su relación con factores psicológicos y sociodemográficos (Memorias de las XIII Jornadas de Investigación, Facultad de Psicología UBA, Tomo II, pp. 84–86)', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Samaniego, V. C., Vázquez, N., Bonzo, C., Rodríguez, M. y García, A.', titulo: 'Prevalencia de consumo de tabaco y variables psicosociales en profesionales psicólogos de Argentina (Revista Argentina de Clínica Psicológica, Vol. XXII, pp. 229–238)', editorial: 'Fundación AIGLE', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Saraceno, B. y Fleischmann, A.', titulo: 'La salud mental desde una perspectiva mundial (en J. Rodríguez, ed., Salud Mental en la Comunidad, 2ª ed.)', editorial: 'OPS', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Vega García, E., González Picos, J. y Olivera Álvarez, J. A.', titulo: 'Salud mental en los adultos mayores (en J. Rodríguez, ed., Salud Mental en la Comunidad, 2ª ed. · Teóricos y Prácticos)', editorial: 'OPS', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Stagnaro, J. C., Cía, A., Vázquez, N., Vommaro, H., Nemirovsky, M. et al.', titulo: 'Estudio epidemiológico de salud mental en población general de la República Argentina (Vertex Revista Argentina de Psiquiatría, XXIX, pp. 275–299)', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Brizuela, V., Abalos, E., Ramos, S. y Romero, M.', titulo: 'El embarazo en la adolescencia (Hoja informativa Nº 10, Observatorio de Salud Sexual y Reproductiva · Prácticos)', editorial: 'CEDES-CREP', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Boletines Integrados de Vigilancia (Prácticos)', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 5 · Principales problemas de salud en Argentina' },

          // Complementaria destacada
          { autor: 'Almeida Filho, N. y Rouquayrol, M. Z.', titulo: 'Introducción a la Epidemiología (Caps. 1 y 2)', editorial: 'Lugar Editorial', año: '2008', tipo: 'Complementaria' },
          { autor: 'Susser, M. y Susser, E.', titulo: 'Choosing a future for Epidemiology. I. Eras and Paradigms (American Journal of Public Health, 86(5), pp. 668–673)', año: '1996', tipo: 'Complementaria' },
          { autor: 'Breilh, J.', titulo: 'Epidemiología Crítica. Ciencia emancipadora e interculturalidad', editorial: 'Lugar Editorial', año: '2003', tipo: 'Complementaria' },
          { autor: 'Alan Dever, G. E.', titulo: 'Epidemiología y Administración de Servicios de Salud (Cap. 3, Serie PALTEX)', editorial: 'OPS/OMS', año: '1991', tipo: 'Complementaria' },
          { autor: 'Almeida Filho, N.', titulo: 'La ciencia tímida. Ensayos de deconstrucción de la Epidemiología', editorial: 'Lugar Editorial', año: '2000', tipo: 'Complementaria' },
          { autor: 'Rothman, K.', titulo: 'Epidemiología moderna', editorial: 'Díaz de Santos', año: '1987', tipo: 'Complementaria' },
          { autor: 'Kessler, R., Angermeyer, M., Anthony, J. et al.', titulo: 'Lifetime prevalence and age-of-onset distributions of mental disorders in the WHO World Mental Health Survey Initiative (World Psychiatry, 6, pp. 168–176)', año: '2007', tipo: 'Complementaria' },
          { autor: 'Kohn, R., Levav, I., Caldas de Almeida, J. M., Vicente, B. et al.', titulo: 'Los trastornos mentales en América Latina y el Caribe: asunto prioritario para la salud pública (Revista Panamericana de Salud Pública, 18(4-5), pp. 229–240)', año: '2005', tipo: 'Complementaria' },
          { autor: 'Samaniego, V. C.', titulo: 'El Child Behavior Checklist: su estandarización en población urbana argentina (Revista de Psicología UCA, 4, pp. 113–130)', año: '2008', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Psicología Aplicada al Deporte (Cód. 607)
  {
    id: 'psico-deporte',
    nombre: 'Psicología Aplicada al Deporte',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 2,
    correlativas: [
      'Psicología del Desarrollo: Adolescencia',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos'
    ],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional orientada al estudio científico y basado en evidencia de las conductas y variables psicológicas en contextos del deporte y la actividad física, desde el ámbito recreativo hasta el alto rendimiento. Aborda el rendimiento deportivo, la promoción de la salud y la prevención y detección de problemáticas de salud mental en el trabajo multidisciplinario.',
    objetivos: [
      'Introducir al estudiantado en la Psicología del Deporte y de la Actividad Física como campo propio de la Psicología y de las Ciencias del Deporte, reconociendo el rol profesional en el asesoramiento a individuos, equipos e instituciones, la docencia y la investigación.',
      'Explorar las variables psicológicas presentes en deportistas y atletas asociadas tanto al rendimiento deportivo como a la salud mental.',
      'Abordar los modelos teóricos vigentes de la Psicología y de la Psicología del Deporte para comprender e intervenir sobre los comportamientos de deportistas, entrenadores y equipos deportivos.',
      'Conocer problemáticas específicas de salud mental en contextos deportivos —lesiones, retiro deportivo, trastornos alimentarios, burnout, consumo de sustancias y doping— y los aspectos éticos y legales del ejercicio profesional.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 607)',
        titular: 'Raúl Barrios',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=607&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta una perspectiva de práctica basada en evidencia sustentada en el Análisis y Modificación de la Conducta, el enfoque Cognitivo-Conductual, la Psicología de la Salud, la Psicología Social y la Neurofisiología. Se estructura en cinco módulos temáticos —Historia de la disciplina, juego, iniciación deportiva y rol del psicólogo deportólogo; Aptitudes mentales y emociones del deportista (motivación, atención, autoconfianza, activación, ansiedad y estrés); Grupos, equipos, comunicación y liderazgo (cohesión grupal, rol del entrenador y del capitán, sociogramas); Entrenamiento de habilidades psicológicas (ensayo mental, respiración, relajación, visualización y estrategias de afrontamiento); y Psicopatología, burnout, trastornos de la conducta alimentaria, doping, lesiones y trauma del retiro deportivo— trabajando con textos de Robert Weinberg y Daniel Gould, Richard Cox, Carlos Giesenow, Marcelo Roffé, Isabel Balaguer, Pierre Parlebás, Francisco García Ucha y Raúl Barrios. Se dicta en 1° y 2° cuatrimestre con una carga horaria total de 60 horas cuatrimestrales organizadas en clases teóricas y trabajos prácticos obligatorios. Las actividades áulicas combinan exposición teórico-práctica, ejercicios de aplicación sobre situaciones concretas del ámbito deportivo y la participación de un invitado del contexto deportivo y de las ciencias del deporte.',
        evaluacion: 'Se rinden dos exámenes parciales presenciales individuales escritos con modalidad multiple choice, uno a mitad de cuatrimestre (clase 8) y otro hacia el final (clases 13–14), con asistencia obligatoria a todos los espacios académicos. Promoción Sin Examen Final: obtener 7 puntos en el primer parcial, 7 puntos en el segundo parcial y cumplir con 75% de asistencia a teóricos y 75% de asistencia a prácticos. Promoción Con Examen Final: obtener 4 puntos en el primer parcial, 4 puntos en el segundo parcial y cumplir con 75% de asistencia a teóricos y 75% de asistencia a prácticos. Recuperatorios: se puede recuperar una de las instancias de parcial desaprobada siguiendo la reglamentación vigente.',
        bibliografia: [
          // Módulo I: Deporte, historia, juego y rol del psicólogo deportólogo
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Bienvenidos a la psicología del deporte y ejercicio (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 4–27)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Roffé, M. y Giesenow, C.', titulo: 'La psicología del deporte en Argentina: pasado, presente y futuro (Revista Iberoamericana de Psicología del Ejercicio y el Deporte, 4(2), pp. 123–134)', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Giesenow, C.', titulo: 'Rol del psicólogo del deporte (en Psicología de los equipos deportivos, pp. 277–300)', editorial: 'Claridad', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'De Diego, S. y Sagredo, C.', titulo: 'Un psicólogo... ¿para qué? (en Jugar con ventaja, pp. 271–286)', editorial: 'Alianza', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Parlebás, P.', titulo: 'Elementos de sociología del deporte (en Teoría de juegos y juegos deportivos, pp. 41–50)', editorial: 'Unisport', año: '1988', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Ursino, D. J., Cirami, L. y Barrios, R.', titulo: 'Aportes de la psicología del deporte para conceptualizar, operacionalizar y maximizar el rendimiento deportivo (Anuario de Investigaciones, 25, pp. 331–339)', año: '2018', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Blázquez Sánchez, D. y Batalla Flores, A.', titulo: 'Elegir el deporte más adecuado (en La iniciación deportiva y el deporte escolar, pp. 131–153)', editorial: 'INDE', año: '1995', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Blázquez Sánchez, D. y Batalla Flores, A.', titulo: 'La edad de iniciación: vísteme despacio que tengo prisa (en La iniciación deportiva y el deporte escolar, pp. 115–130)', editorial: 'INDE', año: '1995', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Carrasco Galán, I. y Espinar Fellmann, I.', titulo: 'Terapia racional-emotiva y reestructuración cognitiva (en Técnicas de modificación de conducta, pp. 617–640)', editorial: 'Pirámide', año: '2011', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Ejercicio y bienestar psicológico (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 398–413)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Comportamiento y mantenimiento del ejercicio (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 416–444)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo I · Deporte, historia, juego y rol del psicólogo deportólogo' },

          // Módulo II: El deportista - Aptitudes, actitudes y emociones
          { autor: 'Escartí, A. y Cervelló, E.', titulo: 'La motivación en el deporte (en Entrenamiento psicológico en el deporte, pp. 61–87)', editorial: 'Albatros', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Motivación (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 51–77)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },
          { autor: 'Guallar, A. y Pons, D.', titulo: 'Concentración y atención en el deporte (en Entrenamiento psicológico en el deporte, pp. 207–245)', editorial: 'Albatros', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Autoconfianza (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 321–345)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },
          { autor: 'García Ucha, F. E.', titulo: 'Las emociones relacionadas con el deporte (en Psicología de las emociones en el deporte, pp. 12–40)', editorial: 'Jorge A. Socin', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Relaciones entre la ansiedad, la activación y el estrés (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 77–101)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },
          { autor: 'Mannino, G. y Robazza, C.', titulo: 'Las emociones del deportista (en S. Tamorri, ed., Neurociencias y deporte, pp. 167–180)', editorial: 'Paidotribo', año: '2004', tipo: 'Obligatoria', unidad: 'Módulo II · El deportista: aptitudes, actitudes y emociones' },

          // Módulo III: Grupos, equipos y liderazgo
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Comunicación (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 229–245)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'De Diego, S. y Sagredo, C.', titulo: 'Habilidades para comunicar (en Jugar con ventaja, pp. 29–55)', editorial: 'Alianza', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Liderazgo (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 206–224)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Dinámica de grupos y equipos (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 160–178)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Cohesión de grupo (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 182–203)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'De Diego, S. y Sagredo, C.', titulo: 'Comportamiento de equipo (en Jugar con las claves psicológicas del éxito deportivo, pp. 223–240)', editorial: 'Alianza', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'Giesenow, C.', titulo: 'Química: más que la suma de las partes (en Psicología de los equipos deportivos, pp. 95–128)', editorial: 'Claridad', año: '2007', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },
          { autor: 'Balaguer, I.', titulo: 'Las relaciones entre el entrenador y los deportistas (en Entrenamiento psicológico en el deporte, pp. 13–56)', editorial: 'Albatros', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo III · Grupos, equipos y liderazgo' },

          // Módulo IV: Entrenamiento de habilidades psicológicas
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Introducción al entrenamiento de habilidades psicológicas (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 250–269)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo IV · Entrenamiento de habilidades psicológicas' },
          { autor: 'Cox, R.', titulo: 'Estrategias de afrontamiento e intervención en el deporte (en Psicología del deporte: conceptos y sus aplicaciones, pp. 241–271)', editorial: 'Médica Panamericana', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo IV · Entrenamiento de habilidades psicológicas' },

          // Módulo V: Nutrición, burnout, psicopatología, lesiones y retiro deportivo
          { autor: 'Rotella, R. J. y Heyman, S. R.', titulo: 'El estrés, las lesiones y la rehabilitación psicológica de los deportistas (en Psicología aplicada al deporte, pp. 495–520)', editorial: 'Biblioteca Nueva', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' },
          { autor: 'May, J., Capurro, C. y Stuopis, C.', titulo: 'Aspectos psicológicos de las lesiones del deportista (en C. Le Scanff y J. Bertsch, eds., Estrés y rendimiento, pp. 222–242)', editorial: 'INDE', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' },
          { autor: 'Weinberg, R. S. y Gould, D.', titulo: 'Conductas adictivas y patológicas (en Fundamentos de la psicología del deporte y el ejercicio físico, pp. 464–486)', editorial: 'Médica Panamericana', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' },
          { autor: 'Blasco, P. y Atienza, F.', titulo: 'Trastornos de la conducta alimentaria (en Entrenamiento psicológico en el deporte, pp. 349–373)', editorial: 'Albatros', año: '1994', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' },
          { autor: 'Garcés de los Fayos Ruiz, E. J. y Vives Benedicto, L.', titulo: 'Burnout y abandono del deportista de alto rendimiento (en Alto rendimiento. Psicología y deporte, pp. 161–173)', editorial: 'Lugar Editorial', año: '2006', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' },
          { autor: 'Ogilvie, B. G. y Howe, M.', titulo: 'El trauma de la finalización de la vida deportiva (en Psicología aplicada al deporte, pp. 523–549)', editorial: 'Biblioteca Nueva', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' },
          { autor: 'Villa, J.', titulo: 'La problemática del consumo de sustancias psicoactivas en el ámbito del deporte y la actividad física (Revista de Psicodeportes)', año: '2016', tipo: 'Obligatoria', unidad: 'Módulo V · Burnout, psicopatología, lesiones y retiro deportivo' }
        ]
      }
    ]
  },

  // 6. El Rol del Psicólogo en el Equipo Interdisciplinario de Salud (Cód. 816)
  {
    id: 'rol-psicologo-equipo-salud',
    nombre: 'El Rol del Psicólogo en el Equipo Interdisciplinario de Salud',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    correlativas: [
      'Psicología del Desarrollo: Adolescencia',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos'
    ],
    descripcion: 'Asignatura electiva del Ciclo de Formación Profesional (Área Social Comunitaria) orientada a la construcción crítica del rol de profesionales de la psicología en equipos interdisciplinarios de salud, especialmente en el primer nivel de atención. Integra aportes del psicoanálisis, la psicología de la salud y la psicología comunitaria para cuestionar el modelo médico hegemónico, tomando la salud sexual y reproductiva en clave de género, diversidad y derechos como eje modelo.',
    objetivos: [
      'Adquirir herramientas, conocimientos y actitudes para construir el rol del psicólogo/a en el equipo interdisciplinario de salud desde una posición crítica frente al modelo médico hegemónico.',
      'Articular los conceptos de primer nivel de atención, interdisciplina, participación comunitaria, programas de salud pública, prevención y promoción de la salud con el marco legal vigente de derechos humanos.',
      'Incluir la perspectiva de género y diversidad sexual y corporal en el abordaje de la salud sexual y reproductiva, reconociendo derechos fundamentales como el acceso a la información, la anticoncepción, la IVE/ILE, la identidad de género y una vida libre de violencias.',
      'Establecer la importancia de la investigación como herramienta para el trabajo en salud, reflexionar sobre experiencias concretas en equipos interdisciplinarios y adquirir lineamientos básicos para la escritura de una tesis de grado.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 816)',
        titular: 'Gabriela Perrotta',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=816&anio=2026&cuatrimestre=2',
        enfoque: 'Sostiene una posición integradora que desarma la supuesta oposición entre el psicoanálisis y los abordajes interdisciplinarios en salud pública, proponiendo la complementariedad entre el Psicoanálisis, la Psicología de la Salud y la Psicología Comunitaria para correrse del discurso médico hegemónico y restituir la palabra y el conflicto deseante de los sujetos. Toma a la salud sexual y reproductiva como modelo de intervención territorial e interdisciplinaria en clave de derechos humanos, género y diversidad sexual y corporal. Sus siete unidades recorren Salud Pública y APS (Alma-Ata, Carta de Ottawa, consejerías); Marco normativo y derechos de niñas, niños y adolescentes; Perspectiva de género, diversidad sexual y corporal y masculinidades; Interrupción Voluntaria y Legal del Embarazo (Ley 27.610); Violencias por motivos de género y abuso sexual infanto-juvenil; Intervenciones interdisciplinarias en ESI, Métodos Anticonceptivos (MAC) e ITS/VIH; y Herramientas para escribir una tesis de grado, combinando normativa nacional, protocolos ministeriales y referentes como Eduardo Menéndez, Michel Foucault, Nora Elichiry, Marta Lamas, Diana Maffía, Raewyn Connell, Rita Segato, Susana Toporosi, Carlos Rozanski y Gabriela Perrotta. Se dicta en 1° y 2° cuatrimestre con 4 horas semanales obligatorias (2 horas de teóricos a cargo de la titular e invitados referentes de distintas disciplinas, y 2 horas de trabajos prácticos centrados en experiencias concretas, análisis de situaciones problemáticas, talleres participativos y construcción de herramientas profesionales).',
        evaluacion: 'Se rinden dos evaluaciones obligatorias: 1) un examen parcial individual escrito presencial sobre los conceptos trabajados en la semana 6; y 2) un trabajo monográfico grupal que integra los contenidos en una propuesta de trabajo del psicólogo/a en un equipo interdisciplinario, entregado en la semana 12 y defendido en un coloquio grupal oral en la última semana de cursada. Promoción Sin Examen Final: obtener 7 o más puntos en cada una de las dos evaluaciones y cumplir con el 75% de asistencia mínima a clases teóricas y de trabajos prácticos. Promoción Con Examen Final: obtener 4 o más puntos en cada una de las dos evaluaciones y cumplir con el 75% de asistencia mínima a teóricos y prácticos.',
        bibliografia: [
          // Unidad 1: La Salud Pública, APS y Salud Sexual y Reproductiva
          { autor: 'Elichiry, N.', titulo: 'Importancia de la articulación interdisciplinaria para el desarrollo de metodologías transdisciplinarias (en Escuela y aprendizajes. Trabajos de psicología educacional)', editorial: 'Manantial', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Feltri, A., Arakaki, J., Justo, L., Maglio, F., Pinchún, F., Rosenberg, M. et al.', titulo: 'Salud reproductiva e interculturalidad (Salud Colectiva, 2(3), pp. 299–316)', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Foucault, M.', titulo: 'Capítulo 5: Derecho de muerte y poder sobre la vida (en Historia de la sexualidad, Tomo I: La voluntad de saber, pp. 80–95)', editorial: 'Siglo XXI', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Maglio, F.', titulo: 'El escuchatorio en la relación médico-paciente (IntraMed)', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Menéndez, E.', titulo: 'Modelo médico hegemónico y atención primaria (en Segundas Jornadas de Atención Primaria de la Salud, pp. 451–464)', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Consejerías en salud sexual y salud reproductiva. Propuesta de diseño, organización e implementación', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'ONU', titulo: 'Transformar nuestro mundo: la Agenda 2030 para el Desarrollo Sostenible', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'OPS/OMS', titulo: 'Declaración de Alma-Ata: Conferencia Internacional sobre Atención Primaria de Salud', año: '1978', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'OPS/OMS', titulo: 'Carta de Ottawa: Conferencia Internacional sobre la Promoción de la Salud', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Perrotta, G.', titulo: 'Aportes del psicoanálisis al trabajo interdisciplinario en salud sexual y reproductiva (Memorias XII Jornadas de Investigación, Facultad de Psicología UBA, pp. 214–216)', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Perrotta, G.', titulo: 'El rol del psicólogo en el equipo interdisciplinario de salud. Promoción de la salud y consejería: estrategias de la APS en salud sexual y reproductiva', editorial: 'Ficha de cátedra', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },
          { autor: 'Weiss, M.', titulo: 'Experiencias de promoción en salud', editorial: 'Ficha de cátedra', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 1 · Salud Pública, APS y Salud Sexual y Reproductiva' },

          // Unidad 2: La perspectiva de Derechos Humanos en salud
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 25.673: Salud Sexual y Procreación Responsable', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.130: Anticoncepción quirúrgica', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.378: Convención sobre los derechos de personas con discapacidad y su Protocolo Facultativo', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.529: Derechos del paciente en su relación con los profesionales e instituciones de la salud', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.657: Protección de la salud mental', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.743: Identidad de género', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.862: Acceso integral a procedimientos de reproducción médicamente asistida', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 27.360: Convención interamericana sobre protección de los derechos humanos de las personas mayores', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 27.499: Ley Micaela — Capacitación obligatoria en género', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 27.675: Respuesta integral al VIH, hepatitis virales, ITS y tuberculosis', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Experiencias para armar. Manual para talleres en salud sexual y salud reproductiva. Ficha conceptual 5: Marco legal', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Derechos personalísimos de niñas, niños y adolescentes: acceso autónomo a la atención en salud integral, sexual y reproductiva', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Rosende, M. y Altieri, S.', titulo: '¿Cómo leer las leyes?', editorial: 'Ficha de cátedra', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Suárez, N. y Cattaneo, V.', titulo: 'Ley Nacional de Salud Sexual y Procreación Responsable Nº 25.673 y Decreto Reglamentario 1282/2003', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Blanco, L. y Fernández Albamonte, V.', titulo: 'El cuidado del cuerpo en la niñez y adolescencia: salud y autonomía en el Código Civil y Comercial (Memorias XI Congreso Internacional de Investigación y Práctica Profesional en Psicología, UBA, pp. 74–78)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Famá, M. V.', titulo: 'Capacidad progresiva de niñas, niños y adolescentes en el Código Civil y Comercial (Revista La Ley)', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.061: Protección integral de los derechos de las niñas, niños y adolescentes', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.150: Educación Sexual Integral', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Resolución 65/2015: Marco interpretativo del Código Civil y Comercial adoptado (Secretaría de Salud Comunitaria)', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Perrotta, G.', titulo: 'Las adolescentes frente al embarazo (Memorias XIII Jornadas de Investigación, Facultad de Psicología UBA, pp. 81–83)', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },
          { autor: 'Perrotta, G.', titulo: 'Marco legal que garantiza derechos sexuales y derechos reproductivos de adolescentes en Argentina (en E. B. Ormart y O. E. Fernández, comps., Educación sexual integral en una sociedad hiperconectada, pp. 43–52)', editorial: 'Ed. SB', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 2 · Perspectiva de Derechos Humanos: derechos sexuales, reproductivos y de NNyA' },

          // Unidad 3: Perspectiva de género, diversidad sexual y corporal y masculinidades
          { autor: 'Fernández, J.', titulo: 'Los cuerpos del feminismo (en D. Maffia, comp., Sexualidades migrantes, género y transgénero)', editorial: 'Librería de Mujeres Editoras', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Foucault, M.', titulo: 'Cap. 4, par. 3: El dispositivo de sexualidad (en Historia de la sexualidad, Tomo I: La voluntad de saber, pp. 62–68)', editorial: 'Siglo XXI', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Lamas, M.', titulo: 'La perspectiva de género (Revista de Educación y Cultura de la Sección 47 del SNTE, 8, pp. 14–20)', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Maffía, D.', titulo: 'Contra las dicotomías: feminismo y epistemología crítica', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Experiencias para armar. Manual para talleres en salud sexual y salud reproductiva. Ficha conceptual Nº 1', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Otero, E.', titulo: 'Matrices de aprendizaje y género', editorial: 'Ficha de cátedra', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Perrotta, G.', titulo: 'Los profesionales de la salud mental y la perspectiva de género en el acceso de adolescentes a la salud sexual y reproductiva (en A. Trímboli et al., comps., Modernidad y síntomas contemporáneos, pp. 744–746)', editorial: 'AASM Serie Conexiones', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Perrotta, G.', titulo: 'La perspectiva de género en salud sexual y reproductiva (Memorias II Congreso Internacional de Investigación y Práctica Profesional en Psicología, UBA, pp. 289–290)', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.743: Identidad de género (Diversidad sexual y corporal)', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Poder Ejecutivo Nacional', titulo: 'Decreto 903/2015: Acceso al libre desarrollo personal', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Poder Ejecutivo Nacional', titulo: 'Decreto 476/2021: Registro Nacional de las Personas', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de las Mujeres, Géneros y Diversidad', titulo: 'Plan Nacional de Igualdad en la Diversidad: Resumen ejecutivo', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Atención de la salud integral de personas trans, travestis y no binarias. Guía para equipos de salud', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Salud y adolescencias LGBTI: herramientas de abordaje integral para equipos de salud', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Experiencias para armar. Manual para talleres en salud sexual y salud reproductiva. Ficha conceptual Nº 2: Los cuerpos y el funcionamiento de los genitales', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Perrotta, G., Oizerovich, S., García, D. y Ostropolsky, M.', titulo: 'Abordaje de la diversidad sexual y corporal: una mirada integral desde la clínica actual (en A. Trímboli et al., comps., Nuevas familias, nuevas infancias, pp. 445–446)', editorial: 'AASM Serie Conexiones', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Resolución 3159/2019: Incorporación al PMO de insumos hormonales e inhibidores de la pubertad con cobertura al 100%', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'De Keijzer, B.', titulo: 'El varón como factor de riesgo: masculinidad, salud mental y salud reproductiva (en E. Tuñón, coord., Género y salud en el sureste de México)', editorial: 'ECOSUR / UJAD', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Connell, R.', titulo: 'Capítulo 2 (en T. Valdés y J. Olavarría, eds., Masculinidad/es: poder y crisis, pp. 31–48)', editorial: 'Ediciones de las Mujeres Nº 24', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Kaufman, M.', titulo: 'El problema no son los hombres, sino las estructuras e ideologías del patriarcado', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Abordaje de la morbimortalidad adolescente por causas externas (MMACE): paquete de herramientas y lineamientos para la intervención integral', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },
          { autor: 'Rosende, M.', titulo: 'Género, salud y poder: una aproximación a la salud de los varones cis (Memorias XIV Congreso Internacional de Investigación y Práctica Profesional en Psicología, UBA, pp. 60–65)', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 3 · Perspectiva de género, diversidad sexual y corporal y masculinidades' },

          // Unidad 4: La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 27.610: Interrupción voluntaria del embarazo', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 4 · La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Nota técnica 3: Ley 27.610. Estándares legales para la atención de la interrupción del embarazo', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 4 · La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Nota técnica 4: Ley 27.610. Atención integral de las personas con derecho a la IVE/ILE. Aspectos médicos', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 4 · La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Protocolo para la atención integral de las personas con derecho a la interrupción voluntaria y legal del embarazo (IVE/ILE) (Actualización 2022)', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 4 · La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)' },
          { autor: 'Perrotta, G.', titulo: 'Interrupción legal del embarazo: política pública (Revista Argentina de Salud Pública, 10(39), pp. 31–34)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 4 · La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)' },
          { autor: 'Perrotta, G.', titulo: 'Rol del psicólogo/a frente a la interrupción legal del embarazo (Revista Intersecciones Psi, 8(28), Facultad de Psicología UBA)', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 4 · La Interrupción Voluntaria y Legal del Embarazo (IVE e ILE)' },

          // Unidad 5: Violencias por motivos de género y abuso sexual contra las infancias y adolescencias
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 25.929: Parto respetado', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.485: Protección integral para prevenir, sancionar y erradicar la violencia contra las mujeres', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 27.533: Modificatoria de la Ley 26.485 de protección integral contra la violencia hacia las mujeres', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Ministerio de las Mujeres, Políticas de Género y Diversidad Sexual PBA', titulo: 'Guía de orientaciones básicas para la prevención de las violencias por razones de género', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Ministerio de las Mujeres, Géneros y Diversidad', titulo: 'Plan Nacional de Acción contra las Violencias por Motivos de Género 2022–2024: Resumen ejecutivo', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Radi, B. y Sardá-Chandiramani, A.', titulo: 'Travesticidio / transfemicidio: coordenadas para pensar los crímenes de travestis y mujeres trans en Argentina (Boletín del Observatorio de Género)', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Segato, R.', titulo: 'La argamasa jerárquica: violencia moral, reproducción del mundo y la eficacia simbólica del derecho (en Las estructuras elementales de la violencia)', editorial: 'Prometeo / UNQ', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Abusos sexuales y embarazo forzado en la niñez y adolescencia: lineamientos para su abordaje interinstitucional', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Hoja de ruta ante situaciones de abuso sexual hacia niñas, niños y adolescentes', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Niñas y adolescentes menores de 15 años embarazadas: abordajes institucionales desde el sistema de salud y su articulación intersectorial', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Mundanas Agrupación Feminista', titulo: 'Manual para docentes: Abuso sexual en la infancia. A.S.I. NO. El silencio y la indiferencia son cómplices', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Rozanski, C. A.', titulo: 'Principales características del fenómeno (en Abuso sexual infantil: ¿denunciar o silenciar?, pp. 35–57)', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Rozanski, C. A.', titulo: 'Algunas consecuencias (en Abuso sexual infantil: ¿denunciar o silenciar?, pp. 59–72)', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Toporosi, S.', titulo: 'Clínica del abuso sexual en la infancia y la adolescencia (Archivos Argentinos de Pediatría, 101(6), pp. 507–509)', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },
          { autor: 'Toporosi, S.', titulo: 'Introducción (en Carne viva: abuso sexual infantojuvenil, pp. 15–21)', editorial: 'Topía', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 5 · Violencias por motivos de género y abuso sexual infanto-juvenil' },

          // Unidad 6: Intervenciones en ámbitos interdisciplinarios: ESI, MAC e ITS
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 27.675: Respuesta integral al VIH, hepatitis virales, otras ITS y tuberculosis (MAC e ITS)', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de las Mujeres, Géneros y Diversidad', titulo: 'Ciudadanía y derechos. Módulo 1: La perspectiva de géneros y discapacidad en clave interseccional', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de las Mujeres, Géneros y Diversidad', titulo: 'Ciudadanía y derechos. Módulo 2: Accesibilidad y derechos de las personas con discapacidad', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de las Mujeres, Géneros y Diversidad', titulo: 'Ciudadanía y derechos. Módulo 3: Violencia de género contra las mujeres y LGTBI+ con discapacidad', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Experiencias para armar. Manual para talleres en salud sexual y salud reproductiva. Fichas conceptuales 3 y 4: MAC e ITS', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Cómo comunicar sobre VIH y sida: guía de recomendaciones y fuentes de consulta', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Recomendaciones sobre el abordaje territorial de las infecciones de transmisión sexual: guía para agentes sanitarios', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto DIU', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto implante subdérmico', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto inyección anticonceptiva mensual', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto inyección anticonceptiva trimestral', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto minipíldora', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto pastillas anticonceptivas combinadas (cajas de 21 pastillas)', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto pastillas anticonceptivas combinadas (cajas de 28 pastillas)', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Folleto pastillas anticonceptivas de desogestrel', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Métodos anticonceptivos: guía práctica para profesionales de la salud (Actualización 2023)', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Resolución 2922/2019: Incorporación al PMO de los métodos anticonceptivos de larga duración', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Consejo Federal de Educación', titulo: 'Resolución 340/2018: Anexo — Ejes conceptuales de la Educación Sexual Integral', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Honorable Congreso de la Nación', titulo: 'Ley Nacional Nº 26.150: Educación Sexual Integral (ESI)', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Educación y Ministerio de Salud de la Nación', titulo: 'Cambios que se ven y se sienten: educación sexual integral para saber más sobre la pubertad', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Recomendaciones para la atención integral de la salud de niñeces y adolescencias trans, travestis y no binaries', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Educación de la Nación', titulo: 'ESI — Eje: Reconocer la perspectiva de género', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Educación de la Nación', titulo: 'ESI — Eje: Respetar la diversidad sexual', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Educación de la Nación', titulo: 'ESI — Eje: Ejercer nuestros derechos', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Educación de la Nación', titulo: 'ESI — Eje: Cuidar el cuerpo y la salud', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },
          { autor: 'Ministerio de Educación de la Nación', titulo: 'ESI — Eje: Valorar la afectividad', tipo: 'Obligatoria', unidad: 'Unidad 6 · Intervenciones interdisciplinarias: ESI, MAC e ITS' },

          // Unidad 7: Herramientas para escribir una tesis
          { autor: 'Rubio, I., Rodríguez, C. y Perrotta, G.', titulo: 'Instructivo para la escritura de una tesis de grado', editorial: 'Ficha de cátedra', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 7 · Herramientas para escribir una tesis' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Estudio de seguimiento y adherencia al implante subdérmico en adolescentes y jóvenes en la Argentina', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 7 · Herramientas para escribir una tesis' },
          { autor: 'Ostropolsky, M. y Perl, I.', titulo: 'Estrategias para el fortalecimiento de las perspectivas de derechos humanos, diversidad sexual, corporal y de género en las políticas de salud (XIV Jornadas Nacionales de Debate Interdisciplinario en Salud y Población)', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 7 · Herramientas para escribir una tesis' },
          { autor: 'Perrotta, G.', titulo: 'Informe UBACyT: Prevención y visibilización de situaciones de violencia contra las mujeres en la atención de la salud sexual y reproductiva en la Ciudad de Buenos Aires', editorial: 'Facultad de Psicología, UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 7 · Herramientas para escribir una tesis' },
          { autor: 'Perrotta, G. y Blanco, L.', titulo: 'Encuesta internacional sobre salud sexual y salud reproductiva durante COVID-19 (Memorias XII Congreso Internacional de Investigación y Práctica Profesional en Psicología, UBA, pp. 207–274)', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 7 · Herramientas para escribir una tesis' },
          { autor: 'Perrotta, G., Blanco, L., Lucas, M. B., Rubio, E. I. y Piccinini, D.', titulo: 'Resultados y reflexiones sobre la encuesta internacional sobre salud sexual y salud reproductiva durante COVID-19 (Memorias XIII Congreso Internacional de Investigación y Práctica Profesional en Psicología, UBA)', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 7 · Herramientas para escribir una tesis' },

          // Complementaria destacada
          { autor: 'Czeresnia, D.', titulo: 'El concepto de salud y la diferencia entre prevención y promoción (en D. Czeresnia y C. Machado de Freitas, orgs., Promoción de la salud: conceptos, reflexiones, tendencias)', editorial: 'Lugar Editorial', año: '2008', tipo: 'Complementaria' },
          { autor: 'Testa, M.', titulo: 'Atención ¿primaria o primitiva? (en Pensar en salud)', editorial: 'Lugar Editorial', año: '1996', tipo: 'Complementaria' },
          { autor: 'Butler, J.', titulo: 'Variaciones sobre sexo y género: Beauvoir, Wittig y Foucault (en M. Lamas, comp., El género: la construcción cultural de la diferencia sexual)', editorial: 'Porrúa', año: '1996', tipo: 'Complementaria' },
          { autor: 'Scott, J.', titulo: 'El género: una categoría útil para el análisis histórico (en M. Lamas, comp., El género: la construcción cultural de la diferencia sexual, pp. 265–302)', editorial: 'PUEG', año: '1996', tipo: 'Complementaria' },
          { autor: 'ONU', titulo: 'Principios de Yogyakarta: principios sobre la aplicación de la legislación internacional de derechos humanos en relación con la orientación sexual y la identidad de género', año: '2006', tipo: 'Complementaria' },
          { autor: 'Corte Suprema de Justicia de la Nación', titulo: 'Fallo "F., A. L. s/ medida autosatisfactiva"', año: '2012', tipo: 'Complementaria' },
          { autor: 'Barrancos, D.', titulo: 'Inferioridad jurídica y encierro doméstico (en Historia de las mujeres en la Argentina, Tomo I)', editorial: 'Alfaguara', año: '2000', tipo: 'Complementaria' },
          { autor: 'Checa, S. (comp.)', titulo: 'Género, sexualidad y derechos reproductivos en la adolescencia', editorial: 'Paidós', año: '2003', tipo: 'Complementaria' },
          { autor: 'Pecheny, M., Andía, A. M., Ariza, L., Brown, J., Epele, M., Luciani Conde, L. et al.', titulo: 'Anticoncepción después de... Barreras a la accesibilidad a la anticoncepción de emergencia en la Argentina', editorial: 'Teseo', año: '2010', tipo: 'Complementaria' }
        ]
      }
    ]
  }
];
