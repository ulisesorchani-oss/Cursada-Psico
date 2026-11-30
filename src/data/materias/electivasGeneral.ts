import type { Materia } from './types';

export const ELECTIVAS_GENERAL_MATERIAS: Materia[] = [
  // MATERIAS ELECTIVAS · CICLO DE FORMACIÓN GENERAL
  // 1. Psicoanálisis: Escuela Inglesa Cát. I (Cód. 051)
  {
    id: 'psicoanalisis-inglesa-1',
    nombre: 'Psicoanálisis: Escuela Inglesa Cát. I',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion: 'Asignatura electiva del Ciclo de Formación General centrada en los fundamentos teóricos y clínicos de la Escuela Inglesa de Psicoanálisis —Melanie Klein, Wilfred Bion y Donald Winnicott—, sus aportes a partir de Freud y sus repercusiones en la clínica con niños, adolescentes, psicosis, grupos e instituciones.',
    objetivos: [
      'Sistematizar los desarrollos teóricos y clínicos que hicieron posible el psicoanálisis con niños, el abordaje de las psicosis y otras problemáticas a partir de los fundamentos de la Escuela Inglesa.',
      'Distinguir las referencias teóricas y los aportes de Melanie Klein, Wilfred Bion y Donald Winnicott, reconociendo sus diferencias conceptuales y clínicas.',
      'Articular los conceptos de la Escuela Inglesa con la clínica contemporánea y las transformaciones subjetivas propias de la época.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 051)',
        titular: 'Ignacio Lucas Balaguer',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=51&anio=2026&cuatrimestre=2',
        enfoque: 'Concibe el campo psicoanalítico desde Freud hasta la actualidad como un edificio conceptual en producción constante, interrogando la construcción de los conceptos y su incidencia directa en la práctica analítica. Recorre tres grandes ejes: Melanie Klein —su innovación en el análisis infantil mediante el juego sin reducirlo a una mera técnica, la ampliación del límite de lo analizable a pacientes infans y psicosis (casos Dick y Rita), la teoría de las posiciones esquizoparanoide y depresiva, y la envidia primaria ligada a la pulsión de muerte—; Wilfred Bion —su teoría del pensamiento, elementos alfa y beta, fenómenos bizarros, psicosis y dispositivos terapéuticos grupales (supuestos básicos)—; y Donald Winnicott —la provisión ambiental y la madre suficientemente buena, los fenómenos y objetos transicionales, el verdadero y falso self, la deprivación, la tendencia antisocial, la adolescencia y la experiencia cultural—. Destaca la inserción profesional en clínica infantil (detección precoz de autismo, esquizofrenia infantil y cuadros graves), educación, grupos e instituciones con adolescentes. Se dicta en 1° y 2° cuatrimestre con un mínimo de 6 horas semanales organizadas en 1 clase teórica semanal (bandas mañana, tarde y noche) y comisiones de trabajos prácticos de 2 horas cátedra divididas en lectura de textos e intercambio clínico. Además ofrece Actividades Electivas de Observaciones en la Práctica Clínica en hospitales públicos (HIGA Evita, Hospital Piñero, Hospital Álvarez, Hospital Ramos Mejía y Hospital Rivadavia) con puesta en común en prácticos.',
        evaluacion: 'Se rinden 2 exámenes parciales individuales escritos en el horario de las comisiones de trabajos prácticos, con requisito de 75% de asistencia mínima a las actividades obligatorias para mantener la regularidad. Promoción Sin Examen Final: obtener un mínimo de 7 puntos en cada una de las dos instancias evaluativas. Promoción Con Examen Final: obtener una nota mínima de 4 puntos en ambos parciales y aprobar examen final. Recuperatorios: se puede rendir recuperatorio en fecha establecida por el docente por aplazo o ausencia para regularizar la cursada y acceder al examen final.',
        bibliografia: [
          // Unidad I: Melanie Klein - Fundación del psicoanálisis con niños
          { autor: 'Klein, M.', titulo: 'Simposium sobre análisis infantil (Obras Completas, Vol. 1, pp. 148–178)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },
          { autor: 'Klein, M.', titulo: 'Estadios tempranos del conflicto edípico (Obras Completas, Vol. 1, pp. 193–205)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },
          { autor: 'Klein, M.', titulo: 'La personificación en el juego de los niños (Obras Completas, Vol. 1, pp. 205–216)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },
          { autor: 'Klein, M.', titulo: 'La importancia de la formación de símbolos en el desarrollo del yo (Obras Completas, Vol. 1, pp. 224–238)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },
          { autor: 'Klein, M.', titulo: 'Principios psicológicos del análisis infantil (Obras Completas, Vol. 1, pp. 137–148 · Prácticos)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },
          { autor: 'Klein, M.', titulo: 'El desarrollo temprano en la conciencia del niño (Obras Completas, Vol. 1, pp. 253–263 · Prácticos)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },
          { autor: 'Klein, M.', titulo: 'Algunas conclusiones sobre la vida emocional del lactante (Obras Completas, Vol. 3, pp. 70–102 · Prácticos)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad I · Melanie Klein: fundación del psicoanálisis con niños y técnica del juego' },

          // Unidad II: Del enfoque evolucionista a la perspectiva estructural
          { autor: 'Klein, M.', titulo: 'Notas sobre algunos mecanismos esquizoides (Obras Completas, Vol. 3, pp. 10–34)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad II · Del enfoque evolucionista a la perspectiva estructural: las posiciones' },
          { autor: 'Klein, M.', titulo: 'Contribución a la psicogénesis de los estados maníaco depresivos (Obras Completas, Vol. 1, pp. 267–296 · Prácticos)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad II · Del enfoque evolucionista a la perspectiva estructural: las posiciones' },
          { autor: 'Klein, M.', titulo: 'El duelo y su relación con los estados maníacos depresivos (Obras Completas, Vol. 1, pp. 346–372 · Prácticos)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad II · Del enfoque evolucionista a la perspectiva estructural: las posiciones' },

          // Unidad III: El resto inasimilable
          { autor: 'Klein, M.', titulo: 'Envidia y gratitud (Obras Completas, Vol. 3, caps. 1, 2, 5 y 6, pp. 181–195 y 209–226)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad III · El resto inasimilable: envidia primaria y pulsión de muerte' },

          // Unidad IV: Wilfred Bion
          { autor: 'Bion, W.', titulo: 'Una teoría del pensamiento (en Volviendo a pensar)', editorial: 'Hormé', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad IV · Wilfred Bion: teoría del pensamiento, psicosis y grupos' },
          { autor: 'Bion, W.', titulo: 'Aprendiendo de la experiencia (caps. I–VIII, pp. 23–51)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad IV · Wilfred Bion: teoría del pensamiento, psicosis y grupos' },
          { autor: 'Bion, W.', titulo: 'Revisión dinámica de grupo (en Experiencias en grupos, pp. 115–152)', editorial: 'Paidós', año: '1959', tipo: 'Obligatoria', unidad: 'Unidad IV · Wilfred Bion: teoría del pensamiento, psicosis y grupos' },
          { autor: 'Bion, W.', titulo: 'Ataques al vínculo (en Volviendo a pensar, pp. 128–158)', editorial: 'Paidós', año: '1959', tipo: 'Obligatoria', unidad: 'Unidad IV · Wilfred Bion: teoría del pensamiento, psicosis y grupos' },

          // Unidad V: Donald Winnicott - Función ambiental
          { autor: 'Winnicott, D.', titulo: 'Desarrollo emocional primitivo (en Escritos de pediatría y psicoanálisis, pp. 199–215)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad V · Donald Winnicott: la función ambiental en la constitución psíquica' },
          { autor: 'Winnicott, D.', titulo: 'Objetos transicionales y fenómenos transicionales (en Realidad y juego, pp. 17–47)', editorial: 'Gedisa', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad V · Donald Winnicott: la función ambiental en la constitución psíquica' },
          { autor: 'Winnicott, D.', titulo: 'La integración del yo en el desarrollo del niño (en Los procesos de maduración y el ambiente facilitador, pp. 73–83 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad V · Donald Winnicott: la función ambiental en la constitución psíquica' },
          { autor: 'Winnicott, D.', titulo: 'La capacidad para estar solo (en Los procesos de maduración y el ambiente facilitador, pp. 36–47 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad V · Donald Winnicott: la función ambiental en la constitución psíquica' },
          { autor: 'Winnicott, D.', titulo: 'El juego: exposición teórica (en Realidad y juego, cap. 3, pp. 61–79 · Prácticos)', editorial: 'Gedisa', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad V · Donald Winnicott: la función ambiental en la constitución psíquica' },
          { autor: 'Winnicott, D.', titulo: 'La ubicación de la experiencia cultural (en Realidad y juego, cap. 7, pp. 129–139 · Prácticos)', editorial: 'Gedisa', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad V · Donald Winnicott: la función ambiental en la constitución psíquica' },

          // Unidad VI: El ambiente en cuestión, el self y el dispositivo analítico
          { autor: 'Winnicott, D.', titulo: 'La tendencia antisocial (en Deprivación y delincuencia, pp. 144–157)', editorial: 'Paidós', año: '1956', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },
          { autor: 'Winnicott, D.', titulo: 'Muerte y asesinato en el proceso adolescente (en Realidad y juego, pp. 186–193)', editorial: 'Gedisa', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },
          { autor: 'Winnicott, D.', titulo: 'Variedades clínicas de la transferencia (en Escritos de pediatría y psicoanálisis, pp. 391–397)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },
          { autor: 'Winnicott, D.', titulo: 'Aspectos metapsicológicos y clínicos de la regresión dentro del marco psicoanalítico (en Escritos de pediatría y psicoanálisis, pp. 371–391)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },
          { autor: 'Winnicott, D.', titulo: 'El psicoanálisis y el sentimiento de culpa (en Los procesos de maduración y el ambiente facilitador, pp. 17–36 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },
          { autor: 'Winnicott, D.', titulo: 'La distorsión del yo en términos de self verdadero y falso (en Los procesos de maduración y el ambiente facilitador, pp. 182–200 · Prácticos)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },
          { autor: 'Winnicott, D.', titulo: 'El uso de un objeto y el relacionarse mediante identificaciones (en Exploraciones psicoanalíticas I, pp. 263–273 · Prácticos)', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad VI · El ambiente en cuestión, el self, el dispositivo analítico y lo social' },

          // Complementaria destacada
          { autor: 'Isaacs, S.', titulo: 'Naturaleza y función de la fantasía (en Desarrollos en psicoanálisis, pp. 71–114)', editorial: 'Hormé', año: '1943–1944', tipo: 'Complementaria' },
          { autor: 'Meltzer, D.', titulo: 'Exploración del autismo (Prólogo, pp. 11–18)', editorial: 'Paidós', año: '1975', tipo: 'Complementaria' },
          { autor: 'Langer, M.', titulo: 'Revisión de la literatura psicoanalítica sobre la femineidad (en Maternidad y sexo, pp. 35–81)', editorial: 'Paidós', año: '1951', tipo: 'Complementaria' },
          { autor: 'Klein, M.', titulo: 'Amor, culpa y reparación (Obras Completas, Vol. 1, pp. 310–346)', editorial: 'Paidós', año: '1990', tipo: 'Complementaria' },
          { autor: 'Bion, W.', titulo: 'Elementos de psicoanálisis', editorial: 'Lumen-Hormé', año: '2006', tipo: 'Complementaria' },
          { autor: 'Grinberg, L. et al.', titulo: 'Nueva introducción a las ideas de Bion', editorial: 'Tecnipublicaciones', tipo: 'Complementaria' },
          { autor: 'Winnicott, D.', titulo: 'Papel de espejo de la madre y la familia en el desarrollo del niño (en Realidad y juego, pp. 147–157)', editorial: 'Gedisa', año: '1994', tipo: 'Complementaria' },
          { autor: 'Winnicott, D.', titulo: 'El miedo al derrumbe (en Exploraciones psicoanalíticas I, pp. 111–122)', editorial: 'Paidós', año: '1993', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Psicoanálisis: Escuela Inglesa Cát. II (Cód. 052)
  {
    id: 'psicoanalisis-inglesa-2',
    nombre: 'Psicoanálisis: Escuela Inglesa Cát. II',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion: 'Materia electiva del área clínica del Ciclo de Formación General que recorre cronológica y sistemáticamente el corpus de Melanie Klein, W. R. Fairbairn, los autores post-kleinianos (Bion, Meltzer y Tustin), el Middle Group (Winnicott) y su profunda impronta en la Escuela Argentina y Rioplatense de Psicoanálisis.',
    objetivos: [
      'Conocer y articular los conceptos centrales de Melanie Klein con la clínica, estableciendo continuidades y discontinuidades críticas con la obra de Sigmund Freud.',
      'Integrar los desarrollos de W. R. Fairbairn, los autores post-kleinianos (Bion, Meltzer y Tustin) y el Middle Group (Winnicott) para comprender el trabajo con pacientes neuróticos, fronterizos, psicóticos y autistas, así como problemáticas de género y nuevas configuraciones familiares.',
      'Articular las teorizaciones de la Escuela Inglesa con los aportes de la Escuela Argentina de Psicoanálisis (Aberastury, Racker, Bleger, Liberman, Luzuriaga y Langer) en la clínica con niños, adolescentes y adultos.',
      'Contrastar las conceptualizaciones teóricas con historiales clínicos clásicos y con material clínico actual del Servicio de Psicología Clínica de Niños de la cátedra.'
    ],
    catedras: [
      {
        nombre: 'Cátedra II (Cód. 052)',
        titular: 'Fabiana Freidin',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=52&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta una lectura cronológica e histórico-conceptual de los textos cruciales de la Escuela Inglesa, reconstruyendo las circunstancias de génesis y consistencia interna de cada período en contraste permanente con historiales clásicos (Fritz, Rita, Dick) y material clínico actual debidamente anonimizado. Recorre los tres momentos de Melanie Klein (sistema protokleiniano 1919–1923, primer sistema 1923–1932 y sistema específicamente kleiniano 1932–1960 en contrapunto con W. R. Fairbairn), avanza hacia los desarrollos post-kleinianos de Wilfred Bion (grupos y pensamiento psicótico), Donald Meltzer (estados sexuales de la mente y autismo) y Frances Tustin (encapsulamiento autista y objetos de sensación), y estudia al Middle Group a través de Donald Winnicott. Se distingue por dedicar una unidad completa a la recepción y recreación de la Escuela Inglesa en la Escuela Argentina y Rioplatense: Arminda Aberastury, Heinrich Racker, David Liberman, Isabel Luzuriaga, José Bleger y Marie Langer. Se dicta en 1° y 2° cuatrimestre bajo modalidad presencial con 1 clase teórica obligatoria semanal (1 h 30 min, en las tres bandas horarias) y 2 trabajos prácticos semanales (1 h 30 min cada uno), con talleres de aplicación a material fílmico o literario y actividades optativas de visita al Servicio de Psicología Clínica de Niños (Regional Sur UBA, Avellaneda) y a reuniones de supervisión clínica en la Facultad.',
        evaluacion: 'Se requieren dos instancias de evaluación individual durante el cuatrimestre y 75% de asistencia a las actividades obligatorias: 1) un primer parcial escrito presencial individual (7ª semana, con recuperatorio por ausencia en la 8ª semana y por aplazo en la 9ª); y 2) una monografía domiciliaria individual de aplicación de conceptos teóricos de la segunda parte de la cursada a un film seleccionado entre dos opciones de la cátedra (entrega en la 13ª semana, recuperatorio por aplazo en la 15ª). Promoción Sin Examen Final: aprobar ambas instancias con calificación mínima de 7 puntos en cada una y 75% de asistencia. Promoción Con Examen Final: conservar la regularidad con 75% de asistencia y nota entre 4 y 6 puntos en alguna de las instancias, rindiendo luego examen final. Quienes no alcancen la asistencia o tengan promedio menor a 4 pierden la regularidad.',
        bibliografia: [
          // a.- Presentación de la materia
          { autor: 'Etchegoyen, H.', titulo: 'Notas sobre la historia de la Escuela Inglesa', editorial: 'Ficha CEP · UBA', año: '1981', tipo: 'Obligatoria', unidad: 'Unidad A · Presentación e historia de la Escuela Inglesa' },

          // b.1.- Sistema protokleiniano
          { autor: 'Klein, M.', titulo: 'El desarrollo de un niño (Obras Completas, Tomo I, pp. 15–65 · orig. 1921)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.1 · Melanie Klein: sistema protokleiniano (1919–1923)' },

          // b.2.- Primer sistema kleiniano
          { autor: 'Klein, M.', titulo: 'Principios psicológicos del análisis infantil (Obras Completas, Tomo I, pp. 137–147 · orig. 1926)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Klein, M.', titulo: 'Simposium sobre análisis infantil (Obras Completas, Tomo I, pp. 148–177 · orig. 1927)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Klein, M.', titulo: 'La personificación en el juego de los niños (Obras Completas, Tomo I, pp. 205–215 · orig. 1929)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Klein, M.', titulo: 'La técnica psicoanalítica del juego: su historia y significado (Obras Completas, Tomo III, pp. 129–146 · orig. 1955)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Klein, M.', titulo: 'Estadios tempranos del conflicto edípico (Obras Completas, Tomo I, pp. 193–204 · orig. 1928)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Klein, M.', titulo: 'La importancia de la formación de símbolos en el desarrollo del yo (Obras Completas, Tomo I, pp. 224–237 · orig. 1930)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Klein, M.', titulo: 'El complejo de Edipo a la luz de las ansiedades tempranas: Apartado d) Algunas comparaciones con el concepto clásico (Obras Completas, Tomo I, pp. 417–421 · orig. 1945)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },
          { autor: 'Segunda Cátedra de Psicoanálisis: Escuela Inglesa', titulo: 'Compendio de historiales clínicos de Melanie Klein: Casos "Rita" y "Dick" (Prácticos)', editorial: 'Dpto. de Publicaciones · Fac. Psicología UBA', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad B.2 · Melanie Klein: primer sistema kleiniano (1923–1932)' },

          // b.3.- Sistema específicamente kleiniano
          { autor: 'Klein, M.', titulo: 'El destete (Obras Completas, Tomo I, pp. 296–309 · orig. 1936)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },
          { autor: 'Klein, M.', titulo: 'El duelo y su relación con los estados maníaco-depresivos (Obras Completas, Tomo I, pp. 346–371 · orig. 1940)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },
          { autor: 'Klein, M.', titulo: 'Notas sobre algunos mecanismos esquizoides (Obras Completas, Tomo III, pp. 10–33 · orig. 1946)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },
          { autor: 'Klein, M.', titulo: 'Algunas conclusiones teóricas sobre la vida emocional del bebé (Obras Completas, Tomo III, pp. 70–101 · orig. 1952)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },
          { autor: 'Fairbairn, W. R.', titulo: 'Las estructuras endopsíquicas consideradas en términos de relaciones de objeto (en Estudio Psicoanalítico de la Personalidad, pp. 91–132 · orig. 1944)', editorial: 'Hormé', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },
          { autor: 'Klein, M.', titulo: 'Envidia y gratitud (Obras Completas, Tomo III, pp. 181–240 · orig. 1957)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },
          { autor: 'Klein, M.', titulo: 'Nuestro mundo adulto y sus raíces en la infancia (Obras Completas, Tomo III, pp. 256–284 · orig. 1959)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad B.3 · Melanie Klein: sistema específicamente kleiniano (1932–1960) y Fairbairn' },

          // c.- Desarrollos post-kleinianos: Bion, Meltzer y Tustin
          { autor: 'Bion, W.', titulo: 'Revisión dinámica de grupo (en Experiencias en grupos, pp. 115–152)', editorial: 'Paidós', año: '1959', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Bion, W.', titulo: 'Desarrollo del pensamiento esquizofrénico (en Volviendo a pensar, pp. 55–63 · orig. 1955)', editorial: 'Lumen-Hormé', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Bion, W.', titulo: 'Diferenciación de las personalidades psicóticas y no psicóticas (en Volviendo a pensar, pp. 64–91 · orig. 1957)', editorial: 'Lumen-Hormé', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Bion, W.', titulo: 'Ataques al vínculo (en Volviendo a pensar, pp. 128–158 · orig. 1959)', editorial: 'Lumen-Hormé', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Bion, W.', titulo: 'Una teoría del pensamiento (en Volviendo a pensar, pp. 159–164 · orig. 1962)', editorial: 'Lumen-Hormé', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Grinberg, L., Arbiser, A., de Arbiser, S., Rodríguez Pérez, J., Winocour, J. y Yampey, N.', titulo: 'Prólogo (en D. Meltzer, Estados sexuales de la mente, pp. 13–20)', editorial: 'Kargieman', año: '1968', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Meltzer, D.', titulo: 'Estados sexuales de la mente: Introducción y caps. 11–13 (Sexualidad adulta polimorfa, Sexualidad infantil polimorfa y Sexualidad infantil perversa, pp. 21–30 y 137–160)', editorial: 'Kargieman', año: '1968', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Etchegoyen, H.', titulo: 'Introducción a la versión castellana (en D. Meltzer et al., Exploración del Autismo, pp. 11–18)', editorial: 'Paidós', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Meltzer, D.', titulo: 'Exploración del Autismo: Objetivos, alcances y métodos; La psicología de los estados autistas y de la mentalidad postautista; La dimensionalidad como un parámetro del funcionamiento mental (pp. 19–39 y 197–209)', editorial: 'Paidós', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },
          { autor: 'Tustin, F.', titulo: 'El Cascarón Protector en niños y adultos: Prefacio, Lo que es y lo que no es autismo y Ser o no ser (pp. 13–78 · orig. 1990)', editorial: 'Amorrortu', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad C · Desarrollos post-kleinianos: Bion, Meltzer y Tustin' },

          // d.- Middle Group: Donald Winnicott
          { autor: 'Winnicott, D.', titulo: 'Mi punto de vista personal sobre la aportación kleiniana (en El proceso de maduración en el niño, pp. 207–216 · orig. 1962)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'La teoría de la relación paterno filial (en El proceso de maduración en el niño, pp. 41–64 · orig. 1960)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'Preocupación maternal primaria (en Escritos de Pediatría y Psicoanálisis, pp. 405–412 · orig. 1956)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'Deformación del ego en términos de ser verdadero y falso (en El proceso de maduración en el niño, pp. 169–184 · orig. 1960)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'La tendencia antisocial (en Deprivación y delincuencia, pp. 144–156 · orig. 1956)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'Psicología de la separación (en Deprivación y delincuencia, pp. 157–160 · orig. 1958)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'La integración del ego en el desarrollo del niño (en El proceso de maduración en el niño, pp. 65–74 · orig. 1962)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'Las psicosis y el cuidado de los niños (en Escritos de Pediatría y Psicoanálisis, pp. 301–312 · orig. 1952)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'Notas sobre el juego (en Exploraciones Psicoanalíticas I, pp. 79–83)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'Objetos transicionales y fenómenos transicionales (en Realidad y juego, Cap. 1, pp. 17–43 · Prácticos)', editorial: 'Gedisa', año: '1971', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },
          { autor: 'Winnicott, D.', titulo: 'El juego: exposición teórica (en Realidad y juego, Cap. 4, pp. 61–77 · Prácticos)', editorial: 'Gedisa', año: '1971', tipo: 'Obligatoria', unidad: 'Unidad D · Middle Group: Donald Winnicott' },

          // e.- Impronta de la Escuela Inglesa en la Escuela Argentina y Rioplatense
          { autor: 'Aberastury, A.', titulo: 'Técnica actual (en Teoría y Técnica del Psicoanálisis de Niños, pp. 75–144)', editorial: 'Paidós', año: '1962', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },
          { autor: 'Klein, M.', titulo: 'Los orígenes de la transferencia (Obras Completas, Vol. III, pp. 57–65)', editorial: 'Paidós', año: '1953', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },
          { autor: 'Racker, H.', titulo: 'Estudio VI, Punto II (en Estudios sobre técnica psicoanalítica, pp. 232–246)', editorial: 'Paidós', año: '1960', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },
          { autor: 'Liberman, D., Grassano, E., Neborak de Dimant, S., Pistiner, L. y Roitman de Woscoboinik, P.', titulo: 'Configuraciones evolutivas comunes en el paciente psicosomático (en Del Cuerpo al Símbolo, pp. 49–96)', editorial: 'Ananké', año: '1962', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },
          { autor: 'Luzuriaga, I.', titulo: 'Función y disfunción de la inteligencia (Revista de Psicoanálisis APA, 21(1–2), pp. 38–57)', editorial: 'APA', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },
          { autor: 'Bleger, J.', titulo: 'Psicoanálisis del encuadre psicoanalítico (en Simbiosis y ambigüedad, pp. 237–250)', editorial: 'Paidós', año: '1967', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },
          { autor: 'Langer, M.', titulo: 'La mujer y su conflicto actual (en Maternidad y sexo, pp. 13–27)', editorial: 'Paidós', año: '1951', tipo: 'Obligatoria', unidad: 'Unidad E · Impronta en la Escuela Argentina y Rioplatense de Psicoanálisis' },

          // Complementaria destacada
          { autor: 'Petot, J.-M.', titulo: 'Melanie Klein. Primeros descubrimientos y primer sistema (1919–1932) (pp. 18–27)', editorial: 'Paidós', año: '1982', tipo: 'Complementaria' },
          { autor: 'Isaacs, S.', titulo: 'Naturaleza y función de la fantasía (en Desarrollos en Psicoanálisis, pp. 71–114 · orig. 1943)', editorial: 'Hormé', año: '1971', tipo: 'Complementaria' },
          { autor: 'Bion, W.', titulo: 'Aprendiendo de la experiencia (orig. 1962)', editorial: 'Paidós', año: '1980', tipo: 'Complementaria' },
          { autor: 'Winnicott, D.', titulo: 'El odio en la contratransferencia (en Escritos de Pediatría y Psicoanálisis, pp. 267–280 · orig. 1947)', editorial: 'Laia', año: '1979', tipo: 'Complementaria' },
          { autor: 'Langer, M.', titulo: 'Revisión de la literatura psicoanalítica sobre la femineidad (en Maternidad y sexo, pp. 35–81)', editorial: 'Paidós', año: '1951', tipo: 'Complementaria' },
          { autor: 'Segal, H.', titulo: 'Introducción a la obra de Melanie Klein', editorial: 'Paidós', año: '1963', tipo: 'Complementaria' },
          { autor: 'Del Valle, E.', titulo: 'La obra de Melanie Klein (Tomos I y II)', editorial: 'Lugar', año: '1979', tipo: 'Complementaria' },
          { autor: 'Heimann, P.', titulo: 'Algunas funciones de introyección y proyección en la temprana infancia (en Desarrollos en Psicoanálisis)', editorial: 'Paidós', año: '1943–1944', tipo: 'Complementaria' },
          { autor: 'Ferenczi, S.', titulo: 'Ontogénesis del simbolismo (Obras Completas, Tomo II)', editorial: 'Espasa-Calpe', año: '1913', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 3. Psicoanálisis: Escuela Francesa Cát. I (Cód. 057)
  {
    id: 'psicoanalisis-francesa-1',
    nombre: 'Psicoanálisis: Escuela Francesa Cát. I',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion: 'Introducción rigurosa a la obra de Jacques Lacan y a su «retorno a Freud», abordando su lectura crítica de los impasses freudianos y la red interdisciplinaria —lingüística, filosofía, antropología y lógica— con la que formaliza el inconsciente, el deseo, la sexualidad y el objeto a.',
    objetivos: [
      'Introducir a los estudiantes en el conocimiento de los conceptos fundamentales de la obra de Jacques Lacan.',
      'Brindar herramientas para acceder a los textos de Lacan —en especial sus Escritos y Seminarios— con una actitud crítica y de interrogación permanente.',
      'Desarrollar la capacidad de articular la teoría psicoanalítica con otros discursos, disciplinas y campos del saber.',
      'Comenzar a ejercitar una lectura clínica privilegiando los articuladores lógicos que se despliegan en el discurso.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I (Cód. 057)',
        titular: 'Juan de Olaso',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=57&anio=2026&cuatrimestre=2',
        enfoque: 'Propone una lectura directa y rigurosa tanto de los Seminarios como de los Escritos de Jacques Lacan —práctica que la cátedra defiende expresamente para evitar la vulgarización de la teoría lacaniana—, incorporando además fuentes filosóficas y estructurales decisivas como Alexandre Kojève (lectura de Hegel), Saussure, Jakobson y Lévi-Strauss, junto con trabajos de Diana Rabinovich y Juan de Olaso. La cursada se organiza en dos series obligatorias entrecruzadas de 15 clases (Trabajos Prácticos y Teóricos) que articulan dimensiones complementarias: en Prácticos se recorre la función creadora de la palabra, el Gran Otro y el Esquema L, el estadio del espejo y lo imaginario, la lógica del significante (metáfora y metonimia), la reformulación del Edipo (metáfora paterna, Esquemas Z y R), la significación del falo y lecturas clínicas del Seminario 5; en Teóricos se trabajan los tres órdenes (RSI), la dialéctica hegeliana del deseo vía Kojève, la construcción completa del Grafo del deseo (enunciado/enunciación, necesidad/demanda/deseo, fantasma, pulsión y goce) y la introducción del objeto a en el Seminario 10. Se dicta en 1° y 2° cuatrimestre y ofrece además Talleres de Lectura optativos y un Seminario optativo sobre debates contemporáneos: psicoanálisis y ciencia, sexuación y teoría de género (Allouch, Butler, Le Gaufey), concepto de sujeto, teoría de los afectos y ética del psicoanálisis.',
        evaluacion: 'Se rinden dos exámenes parciales escritos presenciales (en las clases 6 y 13 de Trabajos Prácticos) y se exige 75% de asistencia a las actividades obligatorias. Promoción Sin Examen Final: aprobar cada parcial con una nota mínima de 7 puntos (sin rendir recuperatorio). Promoción Con Examen Final: obtener una nota entre 4 y 6 puntos en los parciales y rendir examen final oral (aprobación con mínimo 4). Recuperatorio: se puede recuperar uno de los dos parciales, en cuyo caso se pierde la Promoción Sin Examen Final.',
        bibliografia: [
          // Trabajos Prácticos - Clases 1 a 3
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 1: Los escritos técnicos de Freud (Cap. XIX · orig. 1953–54)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'TP Clases 1–3 · Palabra plena, Gran Otro y modo imaginario' },
          { autor: 'Rabinovich, D.', titulo: 'Sexualidad y significante (Cap. I)', editorial: 'Manantial', año: '1986', tipo: 'Obligatoria', unidad: 'TP Clases 1–3 · Palabra plena, Gran Otro y modo imaginario' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 2: El yo en la teoría de Freud y en la técnica psicoanalítica (Cap. XIX, punto III · orig. 1954–55)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'TP Clases 1–3 · Palabra plena, Gran Otro y modo imaginario' },
          { autor: 'Lacan, J.', titulo: 'Acerca de la causalidad psíquica (Punto 3: Los efectos psíquicos del modo imaginario · en Escritos, Tomo I · orig. 1946)', editorial: 'Siglo XXI', año: '1995', tipo: 'Obligatoria', unidad: 'TP Clases 1–3 · Palabra plena, Gran Otro y modo imaginario' },
          { autor: 'Lacan, J.', titulo: 'El estadio del espejo como formador de la función del yo tal como se nos revela en la experiencia psicoanalítica (en Escritos, Tomo I · orig. 1949)', editorial: 'Siglo XXI', año: '1995', tipo: 'Obligatoria', unidad: 'TP Clases 1–3 · Palabra plena, Gran Otro y modo imaginario' },

          // Trabajos Prácticos - Clases 4 y 5
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 3: Las psicosis (Cap. XIV, puntos 1 y 2 · orig. 1955–56)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'TP Clases 4–5 · La lógica del significante' },
          { autor: 'Lacan, J.', titulo: 'La instancia de la letra en el inconsciente o la razón desde Freud (en Escritos, Tomo I · orig. 1957)', editorial: 'Siglo XXI', año: '1995', tipo: 'Obligatoria', unidad: 'TP Clases 4–5 · La lógica del significante' },
          { autor: 'Rabinovich, D.', titulo: 'Sexualidad y significante (Cap. II)', editorial: 'Manantial', año: '1986', tipo: 'Obligatoria', unidad: 'TP Clases 4–5 · La lógica del significante' },

          // Trabajos Prácticos - Clases 7 a 10
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de la psicosis (Apartados 3 y 4 · en Escritos, Tomo II · orig. 1956)', editorial: 'Siglo XXI', año: '1988', tipo: 'Obligatoria', unidad: 'TP Clases 7–10 · Reformulación del Edipo freudiano' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Caps. VIII, IX pto. 3, X, XI ptos. 1–2, XII pto. 3, XV y XIX · orig. 1957–58)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'TP Clases 7–10 · Reformulación del Edipo freudiano' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 6: El deseo y su interpretación (Cap. 19, punto 2 · orig. 1958–59)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'TP Clases 7–10 · Reformulación del Edipo freudiano' },

          // Trabajos Prácticos - Clases 11 a 15
          { autor: 'Lacan, J.', titulo: 'La significación del falo (en Escritos, Tomo II · orig. 1958)', editorial: 'Siglo XXI', año: '1988', tipo: 'Obligatoria', unidad: 'TP Clases 11–15 · La sexualidad en los desfiladeros del significante y lecturas clínicas' },
          { autor: 'Rabinovich, D.', titulo: 'Lectura de La significación del falo', editorial: 'Manantial', año: '1995', tipo: 'Obligatoria', unidad: 'TP Clases 11–15 · La sexualidad en los desfiladeros del significante y lecturas clínicas' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Caps. XIX pto. 3, XXI y XXII pto. 2 · orig. 1957–58)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'TP Clases 11–15 · La sexualidad en los desfiladeros del significante y lecturas clínicas' },

          // Teóricos - Clases 1 a 3
          { autor: 'Rabinovich, D.', titulo: 'Lo imaginario, lo simbólico y lo real (Clase Teórica del 22/6/95)', editorial: 'Ficha de Cátedra · CEP UBA', año: '1995', tipo: 'Obligatoria', unidad: 'Teóricos Clases 1–3 · Tres órdenes y negatividad hegeliana' },
          { autor: 'de Olaso, J.', titulo: 'Hombre-del-Deseo (en Asuntos del deseo, Cap. 2)', editorial: 'Manantial', año: '2024', tipo: 'Obligatoria', unidad: 'Teóricos Clases 1–3 · Tres órdenes y negatividad hegeliana' },
          { autor: 'Kojève, A.', titulo: 'A modo de introducción (en La dialéctica del amo y del esclavo en Hegel · orig. 1933–38)', editorial: 'Leviatán', año: '1987', tipo: 'Obligatoria', unidad: 'Teóricos Clases 1–3 · Tres órdenes y negatividad hegeliana' },
          { autor: 'Kojève, A.', titulo: 'La idea de la muerte en Hegel (orig. 1933–34)', editorial: 'Leviatán', año: '1985', tipo: 'Obligatoria', unidad: 'Teóricos Clases 1–3 · Tres órdenes y negatividad hegeliana' },

          // Teóricos - Clases 4 a 8
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Cap. 18 · orig. 1957–58)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Teóricos Clases 4–8 · El deseo (Hegel, Freud y Lacan) y construcción del Grafo' },
          { autor: 'Rabinovich, D.', titulo: 'El deseo freudiano y su objeto (en El concepto de objeto en la teoría psicoanalítica)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Teóricos Clases 4–8 · El deseo (Hegel, Freud y Lacan) y construcción del Grafo' },
          { autor: 'de Olaso, J.', titulo: 'El tormento (en Asuntos del deseo, Cap. 1)', editorial: 'Manantial', año: '2024', tipo: 'Obligatoria', unidad: 'Teóricos Clases 4–8 · El deseo (Hegel, Freud y Lacan) y construcción del Grafo' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 6: El deseo y su interpretación (Cap. 1 · orig. 1958–59)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos Clases 4–8 · El deseo (Hegel, Freud y Lacan) y construcción del Grafo' },
          { autor: 'Lacan, J.', titulo: 'Subversión del sujeto y dialéctica del deseo en el inconsciente freudiano (en Escritos, Tomo II · Clases 6–13 · orig. 1960)', editorial: 'Siglo XXI', año: '1988', tipo: 'Obligatoria', unidad: 'Teóricos Clases 4–8 · El deseo (Hegel, Freud y Lacan) y construcción del Grafo' },

          // Teóricos - Clases 9 a 13
          { autor: 'de Olaso, J.', titulo: 'Escenas (en Asuntos del deseo, Cap. 5)', editorial: 'Manantial', año: '2024', tipo: 'Obligatoria', unidad: 'Teóricos Clases 9–13 · Función del fantasma y segundo piso del Grafo' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 6: El deseo y su interpretación (Caps. 20 y 21 · orig. 1958–59)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos Clases 9–13 · Función del fantasma y segundo piso del Grafo' },
          { autor: 'Rabinovich, D.', titulo: 'Inhibición, síntoma y angustia y el grafo del deseo (en La angustia y el deseo del Otro)', editorial: 'Manantial', año: '1993', tipo: 'Obligatoria', unidad: 'Teóricos Clases 9–13 · Función del fantasma y segundo piso del Grafo' },

          // Teóricos - Clases 14 y 15
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (Caps. I y II · orig. 1962–63)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Teóricos Clases 14–15 · La función del objeto a' },
          { autor: 'Rabinovich, D.', titulo: 'El deseo del Otro, de Hegel a Lacan (en La angustia y el deseo del Otro)', editorial: 'Manantial', año: '1993', tipo: 'Obligatoria', unidad: 'Teóricos Clases 14–15 · La función del objeto a' },

          // Complementaria destacada
          { autor: 'Lacan, J.', titulo: 'Función y campo de la palabra y el lenguaje en psicoanálisis (en Escritos, Tomo I · orig. 1953)', editorial: 'Siglo XXI', año: '1995', tipo: 'Complementaria' },
          { autor: 'Saussure, F.', titulo: 'Curso de lingüística general (orig. 1916)', editorial: 'Losada', año: '2008', tipo: 'Complementaria' },
          { autor: 'Jakobson, R.', titulo: 'Dos aspectos del lenguaje y dos tipos de trastornos afásicos (en Fundamentos del lenguaje · orig. 1956)', editorial: 'Ciencia Nueva', año: '1967', tipo: 'Complementaria' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Antropología estructural', editorial: 'Eudeba', año: '1958', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 20: Aún (orig. 1972–73)', editorial: 'Paidós', año: '1992', tipo: 'Complementaria' },
          { autor: 'Butler, J.', titulo: 'Deshacer el género', editorial: 'Paidós', año: '2004', tipo: 'Complementaria' },
          { autor: 'Allouch, J.', titulo: 'No hay relación heterosexual', editorial: 'Epeele-Literales', año: '2017', tipo: 'Complementaria' },
          { autor: 'Le Gaufey, G.', titulo: 'El notodo de Lacan', editorial: 'El cuenco de plata', año: '2007', tipo: 'Complementaria' },
          { autor: 'Milner, J.-C.', titulo: 'La obra clara (Caps. 1 y 2)', editorial: 'Manantial', año: '1996', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Psicoanálisis: Escuela Francesa Cát. II (Cód. 122)
  {
    id: 'psicoanalisis-francesa-2',
    nombre: 'Psicoanálisis: Escuela Francesa Cát. II',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion: 'Asignatura electiva del Ciclo de Formación General orientada al estudio directo y formalizado de los conceptos fundamentales de Jacques Lacan —en sus Seminarios, Escritos e intervenciones orales— y su articulación diferencial con la obra de Sigmund Freud.',
    objetivos: [
      'Aprehender los fundamentos básicos de la teoría de Jacques Lacan mediante el estudio detallado de sus conceptos centrales y su articulación no asimilativa con Freud.',
      'Valorar el aporte específico de la enseñanza lacaniana a la clínica psicoanalítica frente a las orientaciones posfreudianas.',
      'Utilizar los matemas, modelos ópticos, esquemas y grafos elaborados por Lacan como instrumentos de formalización conceptual.',
      'Desarrollar una modalidad de lectura crítica e interrogativa de los textos lacanianos evitando la transmisión dogmática.'
    ],
    catedras: [
      {
        nombre: 'Cátedra II (Cód. 122)',
        titular: 'Pablo Diego Muñoz',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=122&anio=2026&cuatrimestre=2',
        enfoque: 'Toma como hilo conductor el esfuerzo lacaniano de formalización en psicoanálisis a través de dos recursos centrales: el álgebra de los matemas ($, A, I(A), s(A), S(A/), i(a), i\'(a), $<>a, $<>D, NP, DM, φ, Φ) y la presentación sincrónica mediante modelos ópticos, esquemas (L, Z, R), el Grafo del deseo y el nudo borromeo. Con los tres registros (Real, Simbólico e Imaginario) como brújula y el abordaje directo de los Seminarios —pensamiento vivo en construcción— y los Escritos —rigor lógico matematizado—, organiza el programa en seis unidades: introducción a Lacan y su obra, los tres registros y el estructuralismo, la función paterna y los tres tiempos del Edipo, el inconsciente (aforismos, chiste y olvido de nombres), el sujeto (alienación, separación y tiempo lógico) y el entramado deseo-amor-goce-pulsión (incluyendo transferencia y objeto a). Se dicta en 1° y 2° cuatrimestre con 4 horas cátedra semanales obligatorias durante 15 semanas (2 hs de Teóricos + 2 hs de Comisiones de Trabajos Prácticos, sincronizados en dos cronogramas). Suma actividades optativas presenciales y virtuales vía Campus: Talleres de lectura «a la letra» (2 hs semanales a cargo de JTP), Ateneos clínicos luego del primer parcial, Teóricos optativos y la Jornada Anual Intercátedras junto con Psicología Fenomenológica y Existencial y Problemas Filosóficos en Psicología.',
        evaluacion: 'Se rinden dos exámenes parciales individuales escritos: un primer parcial en la 7ª semana y un segundo parcial domiciliario integrador en la 14ª semana, correspondientes a los dos cronogramas del curso. Promoción Directa Sin Final Obligatorio: 75% de asistencia a teóricos y prácticos + nota mínima de 7 puntos en cada parcial (sólo puede recuperarse por aplazo 1 examen parcial). Regularidad (con examen final): 75% de asistencia a teóricos y prácticos + nota mínima de 4 puntos en cada parcial. Cada parcial cuenta una semana después con un recuperatorio por inasistencia, y existe una fecha única de recuperatorio por aplazo para ambos parciales.',
        bibliografia: [
          // Unidad 1: Introducción a Lacan
          { autor: 'Lacan, J.', titulo: 'Mi enseñanza, su naturaleza y sus fines (en Mi enseñanza · orig. 1968)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción a Lacan' },

          // Unidad 2: Los tres registros
          { autor: 'Lacan, J.', titulo: 'El estadio del espejo como formador de la función del yo [je] tal como se nos revela en la experiencia psicoanalítica (en Escritos 1, pp. 99–105 · orig. 1949)', editorial: 'Siglo XXI', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 1: Los escritos técnicos de Freud (clases VII par. 1–2, X par. 2, XI par. 2 y XIX · orig. 1953–54)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'Función y campo de la palabra y del lenguaje en psicoanálisis (en Escritos 1, pp. 231–309 · orig. 1953)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'Lo simbólico, lo imaginario y lo real (en De los nombres del padre, pp. 13–64 · orig. 1953)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 2: El yo en la teoría de Freud (clase XIX · orig. 1954–55)', editorial: 'Paidós', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 3: Las psicosis (clases III par. 3, IV par. 3, V par. 2 y VII par. 2 · orig. 1955–56)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (clases I, II y III · orig. 1957–58)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de la psicosis (en Escritos 2, cap. 3 · orig. 1957–58)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'La instancia de la letra en el inconsciente, o la razón desde Freud (en Escritos 1, pp. 461–495 · orig. 1957)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (clase III, par. 1 y 3 · orig. 1962–63)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },
          { autor: 'Lacan, J.', titulo: 'El seminario de Caracas (en J.-A. Miller, Escisión, Excomunión, Disolución, pp. 264–267 · orig. 1980)', editorial: 'Manantial', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad 2 · Los tres registros' },

          // Unidad 3: Función paterna
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 3: Las psicosis (clase XXIII, par. 3 · orig. 1955–56)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 3 · Función paterna' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (clases VIII, IX, X y XI · orig. 1957–58)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 3 · Función paterna' },

          // Unidad 4: Inconsciente
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (clases I, II y III · orig. 1957–58)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 4 · Inconsciente' },

          // Unidad 5: Sujeto
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 2: El yo en la teoría de Freud (clase V, par. 1 · orig. 1954–55)', editorial: 'Paidós', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 5 · Sujeto' },
          { autor: 'Lacan, J.', titulo: 'Subversión del sujeto y dialéctica del deseo en el inconsciente freudiano (en Escritos 2, pp. 755–787 · orig. 1960)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 5 · Sujeto' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 9: La identificación (clase del 6 de diciembre de 1961)', editorial: 'Inédito', año: '1961–62', tipo: 'Obligatoria', unidad: 'Unidad 5 · Sujeto' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (clases II par. 3 y XIII par. 1 · orig. 1962–63)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 5 · Sujeto' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (clases XVI y XVII · orig. 1964)', editorial: 'Paidós', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad 5 · Sujeto' },
          { autor: 'Lacan, J.', titulo: 'Posición del inconsciente (en Escritos 2, pp. 509–557 · orig. 1964)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 5 · Sujeto' },

          // Unidad 6: Deseo y amor, goce y pulsión
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 6: El deseo y su interpretación (clase XX · orig. 1958–59)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 7: La ética del psicoanálisis (clase XVI, par. 1 · orig. 1959–60)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 8: La transferencia (clases XIV par. 2–3 y XV par. 1–2 · orig. 1960–61)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },
          { autor: 'Lacan, J.', titulo: 'Subversión del sujeto y dialéctica del deseo en el inconsciente freudiano (en Escritos 2, pp. 773–781 · orig. 1960)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 9: La identificación (clase del 28 de marzo de 1962)', editorial: 'Inédito', año: '1961–62', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (clases I, II y XIII · orig. 1962–63)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (clases XIII, XIV y XV · orig. 1964)', editorial: 'Paidós', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad 6 · Deseo y amor, goce y pulsión' },

          // Complementaria destacada
          { autor: 'Roudinesco, E. y Plon, M.', titulo: 'Diccionario de Psicoanálisis', editorial: 'Paidós', año: '1998', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'Acción de la estructura / La topología en la enseñanza de Lacan (en Matemas I, pp. 7–23 y 79–104)', editorial: 'Manantial', año: '1987', tipo: 'Complementaria' },
          { autor: 'Le Gaufey, G.', titulo: 'El lazo especular (Primera parte)', editorial: 'Edelp', año: '1998', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'La significación del falo (en Escritos 2, pp. 653–662 · orig. 1958)', editorial: 'Siglo XXI', año: '2008', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 4: Las relaciones de objeto (clases II, IV y XIII par. 1 · orig. 1956–57)', editorial: 'Paidós', año: '1994', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'Lectura del Seminario 5 de Jacques Lacan', editorial: 'Paidós', año: '2007', tipo: 'Complementaria' },
          { autor: 'Le Gaufey, G.', titulo: 'El sujeto según Lacan', editorial: 'El cuenco de plata', año: '2010', tipo: 'Complementaria' },
          { autor: 'Muñoz, P.', titulo: 'Psicopatología. En los desfiladeros del psicoanálisis (Caps. IX–XII)', editorial: 'Brujas', año: '2018', tipo: 'Complementaria' },
          { autor: 'Muñoz, P.', titulo: 'El goce y sus laberintos (Caps. I, II, IV y VIII)', editorial: 'Manantial', año: '2022', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Psicología Fenomenológica y Existencial (Cód. 078)
  {
    id: 'psico-fenomenologica-existencial',
    nombre: 'Psicología Fenomenológica y Existencial',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Psicoanálisis: Freud', 'Historia de la Psicología'],
    descripcion: 'Materia electiva que explora el fecundo (des)encuentro histórico y conceptual entre la fenomenología, el existencialismo y el psicoanálisis —desde Brentano, Husserl, Heidegger, Jaspers, Merleau-Ponty, Sartre y Kierkegaard hasta Freud y Lacan—, interrogando categorías decisivas para la clínica y la epistemología.',
    objetivos: [
      'Apropiarse de los conceptos fundamentales del método fenomenológico y comprender tópicos centrales de la corriente existencial.',
      'Conocer los fundamentos históricos y argumentativos de la relación entre fenomenología, existencialismo y psicoanálisis.',
      'Aprehender núcleos temáticos comunes en estas disciplinas en torno al sujeto, el cuerpo, la mirada, la libertad, la angustia y la locura.',
      'Valorar la incidencia de motivos fenomenológicos y existenciales en la constitución de conceptos psicoanalíticos y reflexionar sobre sus implicancias clínicas.',
      'Adquirir herramientas de lectura, reconstrucción argumentativa y escritura académica universitaria.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 078)',
        titular: 'Pablo Diego Muñoz',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=78&anio=2026&cuatrimestre=2',
        enfoque: 'Se fundamenta en una perspectiva histórica y conceptual que desarma prejuicios recíprocos entre fenomenología y psicoanálisis, partiendo de hitos como la formación brentaniana compartida por Husserl y Freud y la sólida impronta fenomenológico-existencial en Jacques Lacan (a quien sitúa como «hereje» y «post-fenomenólogo»). No presupone conocimientos previos de filosofía fenomenológica y combina una lectura sistemática —en torno a problemas como intencionalidad, existencia, mundo, cuidado, angustia, cuerpo, prójimo, locura y libertad— con un recorrido histórico que muestra cómo Lacan retoma y subvierte a Karl Jaspers (comprensión, desarrollo y proceso desde la Tesis de 1932 hasta el Seminario 3), Martin Heidegger (Ser y tiempo), Maurice Merleau-Ponty (cuerpo y percepción), Jean-Paul Sartre (mirada, prójimo, libertad y psicoanálisis existencial) y Søren Kierkegaard (angustia y universal singular). Se dicta en 1° y 2° cuatrimestre con 4 horas cátedra semanales (2 hs de Teóricos para articulación general y 2 hs de Trabajos Prácticos de lectura detenida con guías de lectura elaboradas por la cátedra y discusión en pequeños grupos). Sus 6 unidades se distribuyen en dos módulos sincronizados: la Unidad 1 en ambos espacios, las Unidades 2 y 4 en Trabajos Prácticos, y las Unidades 3, 5 y 6 en Teóricos.',
        evaluacion: 'Se requieren dos instancias de evaluación escrita individual y 75% de asistencia tanto a clases teóricas como prácticas: 1) un primer parcial escrito presencial (7ª semana) sobre lectura, análisis y apreciación de la bibliografía y las clases; y 2) un segundo parcial escrito domiciliario (consignas en semana 13, entrega en semana 14) que evalúa interpretación de textos, reconstrucción crítica de argumentos y pautas formales académicas. Promoción Sin Examen Final: 75% de asistencia en teóricos y prácticos + nota mínima de 7 puntos en ambos parciales. Promoción Con Examen Final: 75% de asistencia en teóricos y prácticos + nota mínima de 4 puntos en ambos parciales y examen final. Los estudiantes cuentan con la posibilidad de recuperar una de las instancias de evaluación.',
        bibliografia: [
          // Unidad 1: Temas introductorios
          { autor: 'Kripper, A. y Lutereau, L.', titulo: 'Introducción (en Introducción a la fenomenología, pp. 9–14)', editorial: 'Edición de circulación interna · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 1 · Temas introductorios: fenomenología y psicoanálisis' },
          { autor: 'Muñoz, P.', titulo: 'Introducción: Psicología Fenomenológica y Existencial. Fundamentación y orientación de la asignatura (en (Des)encuentros entre fenomenología y psicoanálisis, Vol. I, pp. 15–23)', editorial: 'Eudeba', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 1 · Temas introductorios: fenomenología y psicoanálisis' },
          { autor: 'Muñoz, P.', titulo: 'Capítulo 1: Psicoanálisis y fenomenología. Convergencias y divergencias (en (Des)encuentros entre fenomenología y psicoanálisis, Vol. I, pp. 25–31)', editorial: 'Eudeba', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 1 · Temas introductorios: fenomenología y psicoanálisis' },

          // Unidad 2: Conceptos fundamentales de fenomenología
          { autor: 'Sartre, J.-P.', titulo: 'Una idea fundamental de la fenomenología de Husserl: la intencionalidad (en El hombre y las cosas, pp. 26–28 · orig. 1939)', editorial: 'Losada', año: '1960', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales de fenomenología' },
          { autor: 'Kripper, A. y Lutereau, L.', titulo: 'Jean-Paul Sartre (en Introducción a la fenomenología, pp. 51–62)', editorial: 'Edición de circulación interna · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales de fenomenología' },
          { autor: 'Heidegger, M.', titulo: 'El tema de la analítica del Dasein (§ 9) (en Ser y tiempo, pp. 63–66 · orig. 1927)', editorial: 'Trotta', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales de fenomenología' },
          { autor: 'Kripper, A. y Lutereau, L.', titulo: 'Martin Heidegger (en Introducción a la fenomenología, pp. 27–38)', editorial: 'Edición de circulación interna · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales de fenomenología' },
          { autor: 'Heidegger, M.', titulo: 'Bosquejo del estar-en-el-mundo y la mundaneidad (§§ 12, 14, 15 y 16) (en Ser y tiempo, pp. 74–81, 85–88 y 89–98 · orig. 1927)', editorial: 'Trotta', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales de fenomenología' },
          { autor: 'Heidegger, M.', titulo: 'Totalidad estructural del Dasein, la angustia como modo eminente de aperturidad y el cuidado (§§ 39, 40 y 41) (en Ser y tiempo, pp. 199–214 · orig. 1927)', editorial: 'Trotta', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 2 · Conceptos fundamentales de fenomenología' },

          // Unidad 3: El método de relaciones de comprensión
          { autor: 'Jaspers, K.', titulo: 'Las manifestaciones subjetivas de la vida psíquica enferma (fenomenología) y Las relaciones comprensibles de la vida psíquica (psicología comprensiva) (en Psicopatología general, pp. 63–67 y 341–346 · orig. 1946)', editorial: 'Fondo de Cultura Económica', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Kripper, A. y Lutereau, L.', titulo: 'Karl Jaspers (en Introducción a la fenomenología, pp. 39–50)', editorial: 'Edición de circulación interna · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Jaspers, K.', titulo: 'Delirio celotípico, contribución al problema: ¿"Desarrollo de una personalidad" o "proceso"? (en Escritos psicopatológicos, pp. 111–118 y 143–159 · orig. 1910)', editorial: 'Gredos', año: '1963', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Lacan, J.', titulo: 'Crítica de la personalidad psicológica y Concepciones de la psicosis paranoica como determinada por un proceso orgánico (en De la psicosis paranoica en sus relaciones con la personalidad, pp. 29–49 y 126–134 · orig. 1932)', editorial: 'Siglo XXI', año: '1976', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Muñoz, P.', titulo: 'La influencia de la psiquiatría fenomenológica de Karl Jaspers en la obra psiquiátrica de Lacan (en (Des)encuentros entre fenomenología y psicoanálisis, Vol. I, pp. 45–67)', editorial: 'Eudeba', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Lacan, J.', titulo: 'Acerca de la causalidad psíquica (2. La causalidad esencial de la locura y 3. Los efectos del modo imaginario · en Escritos 1, pp. 152–183 · orig. 1946)', editorial: 'Siglo XXI', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Muñoz, P.', titulo: 'El fenómeno de la locura (en (Des)encuentros entre fenomenología y psicoanálisis, Vol. II, pp. 33–51)', editorial: 'Eudeba', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },
          { autor: 'Lanteri-Laura, G.', titulo: 'Proceso y psicogénesis en la obra de J. Lacan (Litoral, N° 16, pp. 25–43 · orig. 1984)', editorial: 'Litoral', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 3 · El método de relaciones de comprensión (Entre fenomenología y psicoanálisis)' },

          // Unidad 4: Fenomenología francesa
          { autor: 'Merleau-Ponty, M.', titulo: 'El mundo de la percepción. Siete conferencias (1. El mundo percibido y el mundo de la ciencia; 2. El espacio; 3. Las cosas sensibles · orig. 1948)', editorial: 'Península', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenomenología francesa: el cuerpo en Merleau-Ponty y el prójimo en Sartre' },
          { autor: 'Merleau-Ponty, M.', titulo: 'Fenomenología de la percepción (Parte I: Preámbulo, Cap. 1: El cuerpo como objeto y la fisiología mecanicista y Cap. 2: La experiencia del cuerpo y la psicología clásica, pp. 87–114 · orig. 1945)', editorial: 'Península', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenomenología francesa: el cuerpo en Merleau-Ponty y el prójimo en Sartre' },
          { autor: 'Kripper, A. y Lutereau, L.', titulo: 'Maurice Merleau-Ponty (en Introducción a la fenomenología, pp. 63–73)', editorial: 'Edición de circulación interna · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenomenología francesa: el cuerpo en Merleau-Ponty y el prójimo en Sartre' },
          { autor: 'Sartre, J.-P.', titulo: 'Las relaciones concretas con el prójimo (Tercera Parte, Cap. III · en El ser y la nada, pp. 495–562 · orig. 1943)', editorial: 'Losada', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenomenología francesa: el cuerpo en Merleau-Ponty y el prójimo en Sartre' },
          { autor: 'Lacan, J.', titulo: 'Más allá de la angustia de castración (Cap. IV · en El Seminario, Libro 10: La angustia, pp. 53–65 · orig. 1962–63)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenomenología francesa: el cuerpo en Merleau-Ponty y el prójimo en Sartre' },
          { autor: 'Muñoz, P.', titulo: 'El fenómeno del doble (en (Des)encuentros entre fenomenología y psicoanálisis, Vol. II, pp. 17–32)', editorial: 'Eudeba', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenomenología francesa: el cuerpo en Merleau-Ponty y el prójimo en Sartre' },

          // Unidad 5: El sujeto y la libertad
          { autor: 'Sartre, J.-P.', titulo: 'El existencialismo es un humanismo (orig. 1948)', editorial: 'Sur', año: '1957', tipo: 'Obligatoria', unidad: 'Unidad 5 · El sujeto y la libertad en la fenomenología y el psicoanálisis' },
          { autor: 'Lacan, J.', titulo: 'El sujeto y el otro: la alienación (Cap. XVI) y La afánisis (Cap. XVII) (en El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis, pp. 211–237 · orig. 1964)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 5 · El sujeto y la libertad en la fenomenología y el psicoanálisis' },
          { autor: 'Muñoz, P.', titulo: 'Paradojas de la libertad (en (Des)encuentros entre fenomenología y psicoanálisis, Vol. II, pp. 53–75)', editorial: 'Eudeba', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 5 · El sujeto y la libertad en la fenomenología y el psicoanálisis' },
          { autor: 'Muñoz, P.', titulo: 'Sujeto y libertad. Una lectura a partir del Seminario 11 de Jacques Lacan', editorial: 'Ficha de cátedra · UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 5 · El sujeto y la libertad en la fenomenología y el psicoanálisis' },

          // Unidad 6: El psicoanálisis y el existencialismo
          { autor: 'Sartre, J.-P.', titulo: 'El psicoanálisis existencial (en El ser y la nada, pp. 752–776 · orig. 1943)', editorial: 'Losada', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 6 · El psicoanálisis y el existencialismo' },
          { autor: 'Sartre, J.-P.', titulo: 'El universal singular (en J.-P. Sartre et al., Kierkegaard vivo, pp. 17–49 · orig. 1966)', editorial: 'Alianza', año: '1968', tipo: 'Obligatoria', unidad: 'Unidad 6 · El psicoanálisis y el existencialismo' },

          // Complementaria destacada
          { autor: 'Moran, D.', titulo: 'Introducción (en Introducción a la fenomenología, pp. 1–21 · orig. 2000)', editorial: 'Anthropos', año: '2011', tipo: 'Complementaria' },
          { autor: 'Lyotard, J.-F.', titulo: 'Fenomenología y psicología (en La fenomenología, pp. 67–91 · orig. 1954)', editorial: 'Paidós', año: '1989', tipo: 'Complementaria' },
          { autor: 'Masotta, O.', titulo: 'Jacques Lacan o el inconsciente en los fundamentos de la filosofía (en Conciencia y estructura, pp. 97–125 · orig. 1965)', editorial: 'Eterna Cadencia', año: '2010', tipo: 'Complementaria' },
          { autor: 'Walton, R.', titulo: 'La intencionalidad. Sus modos y desvelamiento (en N. Corona, La fenomenología, pp. 11–38)', editorial: 'Prometeo-UCA', año: '2009', tipo: 'Complementaria' },
          { autor: 'Dilthey, W.', titulo: 'Orígenes de la hermenéutica (en El mundo histórico, pp. 321–342 · orig. 1900)', editorial: 'Fondo de Cultura Económica', año: '1944', tipo: 'Complementaria' },
          { autor: 'Vasallo, S.', titulo: 'El otro entre lo imaginario y lo real / El acto (en Sartre/Lacan. El verbo ser: entre concepto y fantasma, pp. 177–210 y 249–279)', editorial: 'Catálogos', año: '2006', tipo: 'Complementaria' },
          { autor: 'Kierkegaard, S.', titulo: 'El concepto de la angustia (orig. 1844)', editorial: 'Alianza', año: '2013', tipo: 'Complementaria' },
          { autor: 'Ricoeur, P.', titulo: 'Freud: una interpretación de la cultura (orig. 1965)', editorial: 'Siglo XXI', año: '1970', tipo: 'Complementaria' },
          { autor: 'Dorfman, E.', titulo: 'Réapprendre à voir le monde: Merleau-Ponty face au miroir lacanien', editorial: 'Springer', año: '2008', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 6. Psicoanálisis: Psicología del Yo (Cód. 079)
  {
    id: 'psicoanalisis-psico-yo',
    nombre: 'Psicoanálisis: Psicología del Yo',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion: 'Materia electiva del Departamento de Psicoanálisis (Ciclo de Formación General) que traza el recorrido del concepto de Yo en Sigmund Freud y profundiza en los aportes teóricos, evolutivos y clínico-técnicos de la Psicología Psicoanalítica del Yo y la Psicología Psicoanalítica del Self.',
    objetivos: [
      'Acceder al conocimiento de los aportes teóricos, técnicos y clínicos más relevantes de la Psicología Psicoanalítica del Yo y sus desarrollos contemporáneos a través de textos originales.',
      'Conocer las modalidades de abordaje clínico —en prevención, diagnóstico y tratamiento— que se desprenden de estos modelos teóricos.',
      'Articular los conocimientos psicoanalíticos previos con las nuevas conceptualizaciones sobre adaptación, defensas, desarrollo temprano y estructuración del self.',
      'Ejercitar la transferencia de la teoría a situaciones clínicas concretas y desarrollar la escritura académica propia.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 079)',
        titular: 'Mabel Rosenvald',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=79&anio=2024&cuatrimestre=2',
        enfoque: 'Parte de un minucioso recorrido por la evolución de la noción de Yo en Freud hasta la segunda tópica y el modelo estructural para abordar los desarrollos postfreudianos evitando reduccionismos metodológicos. Organiza sus cinco módulos alrededor de dos ejes centrales —la estructuración y funcionamiento del Yo, y el desarrollo temprano en diálogo con la interdisciplina— trabajando los textos originales de Heinz Hartmann, Ernst Kris, Rudolph Loewenstein, David Rapaport, Anna Freud, Otto Fenichel, Charles Brenner, Bruno Bettelheim, René Spitz, Margaret Mahler, Erik Erikson y Ralph Greenson, e incorporando además la Psicología Psicoanalítica del Self de Heinz Kohut (narcisismo, objetos-self, empatía y patologías del déficit frente a las del conflicto). Se dicta en 1° y 2° cuatrimestre con 4 horas semanales obligatorias (2 hs de clases teóricas y 2 hs de trabajos prácticos acompañados por guías de lectura disponibles en psicoyouba.com). Como sello pedagógico distintivo, integra en los trabajos prácticos dos proyectos UBATIC: una simulación de toma de decisión clínica frente a la consulta de padres («Normalidad y patología en la niñez. En busca de la despatologización de la infancia») y la producción de videos divulgativos sobre René Spitz junto a un «juego serio» interactivo de autoevaluación («La génesis de las relaciones de objeto tempranas»).',
        evaluacion: 'Combina evaluación conceptual (participación y compromiso en las actividades propuestas) con evaluación cuantitativa mediante 2 exámenes parciales individuales presenciales (en los prácticos N° 7 y N° 14), incluyendo el segundo parcial una pregunta domiciliaria integradora. Promoción Sin Examen Final: 75% de asistencia a trabajos prácticos y clases teóricas + aprobación de ambos parciales con un mínimo de 7 puntos en cada uno. Promoción Con Examen Final: 75% de asistencia mínima a trabajos prácticos y clases teóricas + aprobación de ambos parciales con un mínimo de 4 puntos + aprobación del examen final.',
        bibliografia: [
          // Módulo I: Introducción - Ubicación histórica
          { autor: 'Breuer, J. y Freud, S.', titulo: 'Sobre la psicoterapia de la histeria (Obras Completas, Vol. 2: Estudios sobre la histeria)', editorial: 'Amorrortu', año: '1987', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Hartmann, H.', titulo: 'El desarrollo del concepto de Yo en la obra de Freud (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Rapaport, D.', titulo: 'Un examen histórico de la Psicología Psicoanalítica del Yo (en M. Gill y D. Rapaport, Aportaciones a la Teoría y Técnica Psicoanalítica)', editorial: 'PAX', año: '1962', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Rosenvald, M. y Antón, S.', titulo: 'Transcripción corregida de clases teóricas', editorial: 'Ficha de cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Freud, S.', titulo: 'La interpretación de los sueños (E: El proceso primario y el proceso secundario; F: Lo inconsciente y la conciencia. La realidad)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Freud, S.', titulo: 'Formulaciones sobre los dos principios del acaecer psíquico (Obras Completas, Vol. 12)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Freud, S.', titulo: 'El yo y el ello (Obras Completas, Vol. 19)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Freud, S.', titulo: 'Conferencia N° 26: La teoría de la libido y el narcisismo (Obras Completas, Vol. 15)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Obras Completas, Vol. 20)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Freud, S.', titulo: 'Conferencia N° 31: La descomposición de la personalidad psíquica y Conferencia N° 32: Angustia y vida pulsional (Obras Completas, Vol. 22)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },
          { autor: 'Klein, G.', titulo: '¿Dos teorías o una?: Perspectivas para el cambio de la teoría psicoanalítica (Revista de Psicoanálisis, 27, pp. 553–594)', editorial: 'APA', año: '1970', tipo: 'Obligatoria', unidad: 'Módulo I · Introducción: ubicación histórica y el Yo en Freud' },

          // Módulo II: Los postfreudianos - La Psicología del Yo
          { autor: 'De Duarte, A.', titulo: 'Apuntes para un recorrido de las cuestiones de las que se ocupa la Psicología del Yo', editorial: 'Material de cátedra · UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Hartmann, H.', titulo: 'La Psicología del Yo y el problema de la adaptación (Caps. 1, 2, 5, 8 y 9)', editorial: 'Paidós', año: '1987', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Hartmann, H., Kris, E. y Loewenstein, R.', titulo: 'Comentarios sobre la formación de la estructura psíquica (Revista de Psicoanálisis, 8(2), pp. 222–248)', editorial: 'APA', año: '1951', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Hartmann, H.', titulo: 'Comentarios sobre la Teoría Psicoanalítica del Yo (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Hartmann, H.', titulo: 'Mutuas influencias en el desarrollo del Yo y el Ello (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Hartmann, H.', titulo: 'Notas sobre el principio de realidad (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Bettelheim, B.', titulo: 'Comportamiento del individuo y de la masa en situaciones límite (en Sobrevivir: El holocausto una generación después)', editorial: 'Grijalbo', año: '1983', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Brenner, C.', titulo: 'Técnica psicoanalítica y conflictos psíquicos (Caps. 1 y 3)', editorial: 'Hormé', año: '1983', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Fenichel, O.', titulo: 'Teoría psicoanalítica de las neurosis (Caps. 8 y 9)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Freud, A.', titulo: 'El Yo y los mecanismos de defensa', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Rapaport, D.', titulo: 'La teoría de la autonomía del Yo: una generalización (en M. Gill y D. Rapaport, Aportaciones a la teoría y técnica psicoanalítica)', editorial: 'PAX', año: '1962', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Rapaport, D.', titulo: 'La autonomía del Ego (en El modelo psicoanalítico, la teoría del pensamiento y las técnicas proyectivas)', editorial: 'Hormé', año: '1978', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Freud, S.', titulo: '¿Pueden los legos ejercer el análisis? Diálogos con un juez imparcial', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Freud, S.', titulo: 'Esquema del psicoanálisis (Obras Completas, Vol. 23, Parte 3: caps. 8 y 9)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },
          { autor: 'Hartmann, H.', titulo: 'El psicoanálisis y el concepto de salud (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo II · Los postfreudianos: la Psicología del Yo' },

          // Módulo III: El desarrollo temprano
          { autor: 'Freud, S.', titulo: 'Tres ensayos de teoría sexual (Obras Completas, Vol. 7)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Hartmann, H.', titulo: 'Psicoanálisis y Psicología del Desarrollo (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Rosenvald, M. y Antón, S.', titulo: 'El tema del desarrollo', editorial: 'Apuntes de clase · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Stern, D.', titulo: 'El mundo interpersonal del niño (Cap. 2)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Freud, A.', titulo: 'La evaluación de la normalidad en la niñez (Cap. 3 · en Normalidad y patología en la niñez)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Freud, A.', titulo: 'Neurosis y sintomatología en la infancia', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Freud, A.', titulo: 'El psicoanálisis infantil y la clínica', editorial: 'Paidós', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Kaufman, S.', titulo: 'Apuntes sobre líneas de desarrollo', editorial: 'Notas de clase · UBA', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Kris, E.', titulo: 'Psicoanálisis del arte y del artista', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Kris, E.', titulo: 'Psicoanálisis de lo cómico y psicología de los procesos creadores', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Spitz, R.', titulo: 'Una teoría genética de campo sobre la formación del Yo', editorial: 'FCE', año: '1965', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Spitz, R.', titulo: 'El primer año de vida del niño (Caps. 1, 3 a 11)', editorial: 'FCE', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Mahler, M., Pine, F. y Bergman, A.', titulo: 'El nacimiento psicológico del infante humano (Caps. 1, 3, 4, 5, 6 y 7)', editorial: 'Marymar', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Erikson, E.', titulo: 'El problema de la identidad del Yo (Revista Uruguaya de Psicoanálisis, 5(2–3))', editorial: 'APU', año: '1963', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Erikson, E.', titulo: 'Identidad, juventud y crisis (Cap. 3)', editorial: 'Paidós', año: '1967', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Erikson, E.', titulo: 'Infancia y sociedad (Caps. 2, 6 y 7)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },
          { autor: 'Erikson, E.', titulo: 'El ciclo vital completado', editorial: 'Paidós', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo III · El desarrollo temprano: diálogo con la interdisciplina' },

          // Módulo IV: Aportes clínico-técnicos
          { autor: 'Arlow, J.', titulo: 'La génesis de la interpretación (en M. Mahler, O. Kernberg et al., Diez Años de Psicoanálisis en los Estados Unidos, pp. 195–204)', editorial: 'Alianza', año: '1983', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Brenner, C.', titulo: 'Alianza de trabajo, alianza terapéutica y transferencia (en M. Mahler, O. Kernberg et al., Diez Años de Psicoanálisis en los Estados Unidos, pp. 205–220)', editorial: 'Alianza', año: '1983', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Greenson, R.', titulo: 'Teoría y práctica del psicoanálisis (Caps. 1 y 2)', editorial: 'Siglo XXI', año: '1983', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Hartmann, H.', titulo: 'Implicaciones técnicas de la Psicología del Yo (en Ensayos sobre la Psicología del Yo)', editorial: 'FCE', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Kris, E.', titulo: 'La Psicología del Yo y la interpretación en la terapia psicoanalítica (Revista AEAPG, N° 17)', editorial: 'AEAPG', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Loewenstein, R.', titulo: 'El problema de la interpretación (The Psychoanalytic Quarterly, 20(1), pp. 1–14 · trad. de cátedra)', editorial: 'Ficha de cátedra · UBA', año: '1951', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Loewenstein, R.', titulo: 'Autonomía del Yo y técnica psicoanalítica (Revista AEAPG, N° 17)', editorial: 'AEAPG', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Rapaport, D.', titulo: 'La psicología del yo y su psicoterapia (en Aportaciones a la teoría y técnica psicoanalítica)', editorial: 'PAX', año: '1967', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Sandler, J., Dare, C. y Holder, A.', titulo: 'El paciente y el analista', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Erikson, E.', titulo: 'Infancia y sociedad (Cap. 2 · aportes clínicos en niños y adolescentes)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Freud, A.', titulo: 'Neurosis y sintomatología en la infancia (Caps. 2, 3, 4 y 5)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },
          { autor: 'Freud, A.', titulo: 'El psicoanálisis infantil y la clínica (Caps. 1–8)', editorial: 'Paidós', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo IV · Aportes clínico-técnicos de la Psicología Psicoanalítica del Yo' },

          // Módulo V: La Psicología Psicoanalítica del Self
          { autor: 'Antón, S.', titulo: 'Heinz Kohut: La psicología del Self', editorial: 'Notas de clase · UBA', año: '1997', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Hoffmann, M.', titulo: 'La psicología psicoanalítica del Self (Psicoanálisis APdeBA, 1(2), pp. 301–329)', editorial: 'APdeBA', año: '1979', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Hoffmann, M.', titulo: 'Desarrollo temprano del Self (Psicoanálisis APdeBA, 6(2–3), pp. 261–295)', editorial: 'APdeBA', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H.', titulo: 'Formas y transformaciones del narcisismo (Revista de Psicoanálisis, 26(2), pp. 371–401)', editorial: 'APA', año: '1969', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H.', titulo: 'Análisis del Self (Caps. 1, 2, 3, 5, 6 y 8)', editorial: 'Amorrortu', año: '1977', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H.', titulo: 'La restauración del Sí Mismo (Cap. 6)', editorial: 'Paidós', año: '1980', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H.', titulo: 'Reflexiones sobre el narcisismo y la furia narcisística (Revista de Psicoanálisis, 37(3), pp. 433–466)', editorial: 'APA', año: '1980', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H.', titulo: '¿Cómo cura el análisis? (Cap. 1)', editorial: 'Paidós', año: '1986', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H.', titulo: 'Los dos análisis del Sr. Z (Revista AEAPG, N° 17)', editorial: 'AEAPG', año: '1991', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },
          { autor: 'Kohut, H. y Wolf, E.', titulo: 'Los trastornos del Self y su tratamiento (Psicoanálisis APdeBA, 1(2), pp. 331–360)', editorial: 'APdeBA', año: '1979', tipo: 'Obligatoria', unidad: 'Módulo V · La Psicología Psicoanalítica del Self (Heinz Kohut)' },

          // Complementaria destacada
          { autor: 'Eagle, M.', titulo: 'Desarrollos contemporáneos recientes en psicoanálisis (Caps. 4, 8, 10 y 11)', editorial: 'Paidós', año: '1988', tipo: 'Complementaria' },
          { autor: 'Rapaport, D. y Gill, M.', titulo: 'Sobre la metapsicología (en Aportaciones a la teoría y técnica psicoanalítica)', editorial: 'PAX', año: '1962', tipo: 'Complementaria' },
          { autor: 'Hartmann, H., Kris, E. y Loewenstein, R.', titulo: 'Notas sobre la Teoría de la Agresión (Revista de Psicoanálisis, 8(3))', editorial: 'APA', año: '1951', tipo: 'Complementaria' },
          { autor: 'Sandler, J., Kennedy, H. y Tyson, R.', titulo: 'Conversaciones con Anna Freud. La técnica en psicoanálisis de niños', editorial: 'Gedisa', año: '1983', tipo: 'Complementaria' },
          { autor: 'Mahler, M.', titulo: 'Estudios 1: Psicosis infantiles y otros trabajos / Estudios 2: Separación', editorial: 'Paidós', año: '1990', tipo: 'Complementaria' },
          { autor: 'Paniagua, C.', titulo: 'Técnica en la psicología del yo contemporánea (Revista de Psicoanálisis APA, 64(1))', editorial: 'APA', año: '2009', tipo: 'Complementaria' },
          { autor: 'Smola, A.', titulo: 'La psicología del yo en la Argentina (Revista de Psicoanálisis APA, 66(1))', editorial: 'APA', año: '2009', tipo: 'Complementaria' },
          { autor: 'Kernberg, O.', titulo: 'Self, Yo, afectos y pulsiones (en Diez Años de Psicoanálisis en los Estados Unidos, pp. 358–376)', editorial: 'Alianza', año: '1983', tipo: 'Complementaria' },
          { autor: 'Kohut, H.', titulo: 'Introspección, empatía y el semicírculo de la salud mental', editorial: 'Herder', año: '1982', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 1. Psicología de la Tercera Edad y Vejez (Cód. 080)
  {
    id: 'psico-tercera-edad-vejez',
    nombre: 'Psicología de la Tercera Edad y Vejez',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['Psicopatología'],
    descripcion: 'Materia electiva del Ciclo de Formación General que introduce al campo de la psicogerontología desde una mirada integrativa de los aspectos biológicos, psicológicos y sociales del envejecimiento. Articula los desarrollos evolutivos con la clínica y la psicopatología en la mediana edad y la vejez, capacitando para problematizar prejuicios viejistas y desempeñar roles profesionales con adultos mayores.',
    objetivos: [
      'Adquirir conocimientos específicos y actualizados sobre la psicología del desarrollo aplicada a la mediana edad y la vejez.',
      'Analizar críticamente los significados sociales, las políticas de edades y los prejuicios viejistas relativos a esta etapa vital.',
      'Comprender el envejecimiento humano normal como un proceso dinámico, multidimensional y plástico, estableciendo fronteras entre envejecimiento normal y patológico.',
      'Incorporar herramientas teóricas y clínicas para abordar configuraciones vinculares, erotismo, cognición, dolor psíquico, deterioro cognitivo y estrategias terapéuticas o institucionales con personas mayores.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 080)',
        titular: 'Ricardo Iacub',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=80&anio=2026&cuatrimestre=2',
        enfoque: 'Propuesta interdisciplinaria anclada en la Psicogerontología, la lectura Post-Gerontológica (Iacub) y la Psicología del Ciclo Vital (Baltes, Neugarten), integrando aportes sociológicos, antropológicos, psicológicos, psicoanalíticos, cognitivos y biológicos. Concibe el envejecimiento como un proceso de diferenciación progresiva marcado por la multidireccionalidad, la multidimensionalidad, la plasticidad y las políticas de edades que moldean la subjetividad, el género y el viejismo implícito. Recorre las transformaciones identitarias desde la mediana edad (identidad narrativa, modelo SOC, teoría de la selectividad socioemocional, paradoja del bienestar), las configuraciones vinculares y redes de apoyo social, y la erótica en la vejez. Aborda luego los procesos cognitivos normales, el dolor psíquico (duelos, depresión, ansiedad, hipocondría, psicosis), el deterioro cognitivo y las demencias (DCL, Alzheimer, síndrome confusional agudo, evaluación neuropsicológica) y los distintos roles del psicólogo en ámbitos psicoterapéuticos, institucionales, sociorecreativos y geriátricos. Se dicta en ambos cuatrimestres con 15 clases teóricas obligatorias (1:30 hs semanales) y 15 clases de trabajos prácticos (1:30 hs semanales) articuladas mediante discusión de casos clínicos, textos literarios, viñetas y la realización obligatoria de una entrevista semi-estructurada individual a un adulto mayor que se trabaja a lo largo de la cursada.',
        evaluacion: 'Se cursa con 15 clases teóricas obligatorias (1:30 hs) y 15 prácticos (1:30 hs) y exige realizar una entrevista individual semi-estructurada a un adulto mayor como requisito de cursada (correlativa aprobada requerida: Psicopatología). Evaluación mediante 2 parciales presenciales, escritos e individuales (en Prácticos 7 y 14), con derecho a 1 recuperatorio por cuatrimestre por parcial reprobado (a los 15 días en horario dispuesto por la cátedra). Promoción sin examen final: 75% de asistencia a teóricos y 75% a prácticos + mínimo 7 puntos en cada uno de los 2 parciales. Alumno regular (con examen final): 75% de asistencia a prácticos + mínimo 4 puntos en cada parcial + examen final. Alumnos libres: examen escrito aprobado con mínimo 4 puntos, habilitante para un examen oral aprobado también con mínimo 4 puntos.',
        bibliografia: [
          // Unidad I: Identidad y envejecimiento
          { autor: 'Iacub, R.', titulo: 'Capítulo 1: La identidad social en el envejecimiento y la vejez (en Narrar el envejecimiento desde la identidad)', editorial: 'Portal do Envelhecimento Comunicação', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad I · Identidad y envejecimiento' },
          { autor: 'Levy, B. y Banaji, M.', titulo: 'Viejismo Implícito (en Viejismo, Estereotipos y Prejuicios contra las Personas Mayores, comp. T. D. Nelson)', editorial: 'The MIT Press', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad I · Identidad y envejecimiento' },
          { autor: 'Iacub, R., Arias, C. J., Mansinho, M., Winzeler, M. y Vázquez Jofré, R.', titulo: 'Sociocultural Changes and the Construction of Identity in Lesbian and Gay Elderly People in Argentina (Traducción)', editorial: 'The International Journal of Aging and Human Development, 88(4)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad I · Identidad y envejecimiento' },
          { autor: 'Iacub, R.', titulo: 'Masculinidades en la vejez (pp. 38–47)', editorial: 'Voces en el Fénix, Año 5 N° 36', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad I · Identidad y envejecimiento' },
          { autor: 'Freixas, A.', titulo: 'Envejecimiento y género: otras perspectivas necesarias (pp. 31–42)', editorial: 'Anuario de Psicología, N° 73', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad I · Identidad y envejecimiento' },

          // Unidad II: Transformaciones de la identidad en el envejecimiento
          { autor: 'Iacub, R.', titulo: 'Capítulo 2: La identidad psicológica en el envejecimiento (en Narrar el envejecimiento desde la identidad)', editorial: 'Portal do Envelhecimento Comunicação', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad II · Transformaciones de la identidad en el envejecimiento' },
          { autor: 'Iacub, R.', titulo: 'Capítulo 3: Teorías y perspectivas sobre la identidad en la vejez (en Narrar el envejecimiento desde la identidad)', editorial: 'Portal do Envelhecimento Comunicação', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad II · Transformaciones de la identidad en el envejecimiento' },
          { autor: 'Iacub, R.', titulo: 'Capítulo 4: El envejecimiento según la identidad narrativa (en Narrar el envejecimiento desde la identidad)', editorial: 'Portal do Envelhecimento Comunicação', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad II · Transformaciones de la identidad en el envejecimiento' },
          { autor: 'Iacub, R.', titulo: 'Las emociones en el curso de la vida. Un marco conceptual (pp. 15–39)', editorial: 'Revista Temática Kairós Gerontologia, 16(4)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad II · Transformaciones de la identidad en el envejecimiento' },
          { autor: 'Iacub, R., Machluk, L., Mansinho, M., Chiarello, F. y Val, S.', titulo: 'Impacto subjetivo de los cambios en el proceso de envejecimiento', editorial: 'Ficha de Cátedra · UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad II · Transformaciones de la identidad en el envejecimiento' },

          // Unidad III: Las configuraciones vinculares
          { autor: 'Iacub, R.', titulo: 'Capítulo 6: Configuraciones vinculares en las personas mayores (en Narrar el envejecimiento desde la identidad)', editorial: 'Portal do Envelhecimento Comunicação', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad III · Las configuraciones vinculares' },
          { autor: 'Arias, C.', titulo: 'El modelo teórico del apoyo social', editorial: 'Facultad de Psicología · UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad III · Las configuraciones vinculares' },
          { autor: 'Barros Lezaeta, C. y Muñoz Mickle, M.', titulo: 'Relaciones e Intercambios Familiares del Adulto Mayor (pp. 63–72)', editorial: 'Revista de Trabajo Social Perspectivas, Año 8 N° 12 · UCSH', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad III · Las configuraciones vinculares' },
          { autor: 'Iacub, R., Thumala, D. y Machluk, L.', titulo: 'Soledad y aislamiento (en Guía del envejecimiento y salud mental en personas mayores)', editorial: 'MinSal', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad III · Las configuraciones vinculares' },

          // Unidad IV: El erotismo
          { autor: 'Iacub, R.', titulo: 'Revolución sexual en la vejez. Discursos en torno al cuerpo y el sexo en la segunda mitad del siglo XX (en Erótica y Vejez. Perspectivas de Occidente)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad IV · El erotismo' },
          { autor: 'Iacub, R.', titulo: 'La corrección del sofisma. La nueva norma sexual (en Erótica y Vejez. Perspectivas de Occidente)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad IV · El erotismo' },
          { autor: 'Iacub, R.', titulo: 'De los mitos a los goces. El pluralismo sexual (en Erótica y Vejez. Perspectivas de Occidente)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad IV · El erotismo' },

          // Unidad V: Procesos cognitivos en el envejecimiento
          { autor: 'Park, D.', titulo: 'Mecanismos básicos que explican el declive del funcionamiento cognitivo con el envejecimiento (en Park y Schwarz, comp., Envejecimiento Cognitivo)', editorial: 'Editorial Médica Panamericana', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad V · Procesos cognitivos en el envejecimiento' },
          { autor: 'Jaskilevich, J.', titulo: 'Talleres de estimulación cognitiva y sus efectos en los Adultos mayores', editorial: 'Ficha de Cátedra · UBA', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad V · Procesos cognitivos en el envejecimiento' },

          // Unidad VI: Dolor psíquico en el envejecer
          { autor: 'Iacub, R.', titulo: 'Capítulo 7: Dolor psíquico en el envejecimiento (en Narrar el envejecimiento desde la identidad)', editorial: 'Portal do Envelhecimento Comunicação', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad VI · Dolor psíquico en el envejecer' },
          { autor: 'Olivera Pueyo, J. y Pérez Tausía, D.', titulo: 'La experiencia delirante en los ancianos', editorial: 'Servicio Aragonés de la Salud / Interpsiquis', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad VI · Dolor psíquico en el envejecer' },

          // Unidad VII: Deterioro cognitivo
          { autor: 'Bonifacio, A. y Jaskilevich, J.', titulo: 'Módulo sobre Deterioro Cognitivo', editorial: 'Ficha de Cátedra · UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad VII · Deterioro cognitivo' },
          { autor: 'Bonifacio, A.', titulo: 'Evaluación de la Cognición desde una perspectiva psicogerontológica', editorial: 'Ficha inédita de Cátedra · UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad VII · Deterioro cognitivo' },
          { autor: 'Iacub, R., Herrmann, B. y Tuchmann, C.', titulo: 'Capítulo 20: Lenguaje y comunicación en el deterioro cognitivo (en Allegri y Roqué, dirs., Deterioro cognitivo, Alzheimer y otras demencias, pp. 134–137)', editorial: 'Edición especial', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad VII · Deterioro cognitivo' },

          // Unidad VIII: El rol del psicólogo
          { autor: 'Baró, S., Petrongolo, M. y Rochman, E.', titulo: 'Estrategias desde la Psicología de la Salud con los Adultos Mayores', editorial: 'Ficha de Cátedra · UBA', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad VIII · El rol del psicólogo' },
          { autor: 'Castelli, J., Del Médico Zajac, N. y Walsh, I.', titulo: 'Políticas sociales y envejecimiento. El rol del psicólogo', editorial: 'Ficha de Cátedra · UBA', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad VIII · El rol del psicólogo' },
          { autor: 'Chapot, S., Jaskilevich, J., Badalucco, P. y otros', titulo: 'El Rol del Psicólogo en Mediana Edad y Vejez', editorial: 'Ficha de Cátedra · UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad VIII · El rol del psicólogo' },
          { autor: 'Dottori, K., Soliverez, C. y Arias, C.', titulo: 'La función socializadora de los talleres para mayores (en C. Arias, comp., Mediana edad y vejez. Perspectivas actuales desde la Psicología, pp. 283–303)', editorial: 'Ediciones Universidad Atlántida Argentina', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad VIII · El rol del psicólogo' },
          { autor: 'Iacub, R., Herrmann, B. y Tuchmann, C.', titulo: 'Capítulo 16: Intervenciones psicológicas y sociales con personas con Deterioro Cognitivo, parte 1 (en Allegri y Roqué, dirs., Deterioro cognitivo, Alzheimer y otras demencias)', editorial: 'Edición especial', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad VIII · El rol del psicólogo' },

          // Complementaria destacada
          { autor: 'Dulcey-Ruiz, E. y Uribe Valdivieso, C.', titulo: 'Psicología del Ciclo Vital: hacia una visión comprensiva de la vida humana', editorial: 'Revista Latinoamericana de Psicología, Vol. 43 N° 12', año: '2002', tipo: 'Complementaria' },
          { autor: 'Estes, C. y Binney, E.', titulo: 'The Biomedicalization of Aging: Dangers and Dilemmas (La Biomedicalización del Envejecimiento, en Critical Perspectives on Aging)', editorial: 'Baywood', año: '1991', tipo: 'Complementaria' },
          { autor: 'Erikson, E.', titulo: 'Gerotrascendencia y El noveno estadio (en El Ciclo Vital Completado)', editorial: 'Paidós', año: '2000', tipo: 'Complementaria' },
          { autor: 'Salvarezza, L.', titulo: 'Psicogeriatría: teoría y clínica (2ª ed. revisada y ampliada, Cap. 5)', editorial: 'Paidós', año: '2002', tipo: 'Complementaria' },
          { autor: 'Dixon, R.', titulo: 'El concepto de ganancia y sus mecanismos en el envejecimiento cognitivo (en Park y Schwarz, comp., Envejecimiento Cognitivo)', editorial: 'Editorial Médica Panamericana', año: '2002', tipo: 'Complementaria' },
          { autor: 'Krassoievitch, M.', titulo: 'Trastornos delirantes en el anciano (en L. Salvarezza, comp., La Vejez. Una Mirada Gerontológica Actual)', editorial: 'Paidós', año: '1998', tipo: 'Complementaria' },
          { autor: 'Schaie, W. y Willis, S.', titulo: 'Trastornos mentales: No poder afrontar la realidad (en Psicología de la Edad Adulta y Vejez, pp. 451–491)', editorial: 'Pearson Prentice Hall', año: '2003', tipo: 'Complementaria' },
          { autor: 'López, M. N. y Rovira, A.', titulo: 'La construcción narrativa en el encuentro clínico con pacientes con diagnóstico de demencia tipo Alzheimer (en Berriel y Pérez Fernández, Alzheimer y Psicoterapia, pp. 111–125)', editorial: 'Psicolibros Universitario', año: '2007', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Psicodiagnóstico: Rorschach (Cód. 082)
  {
    id: 'psicodiagnostico-rorschach',
    nombre: 'Psicodiagnóstico: Rorschach',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion: 'Asignatura electiva del Ciclo de Formación General centrada en la teoría, administración, clasificación, cómputo e interpretación del Test de Rorschach como técnica proyectiva y perceptual de alto grado de validez y confiabilidad. Prepara al estudiante para elaborar hipótesis diagnósticas y pronósticas y redactar informes psicológicos aplicables a los ámbitos clínico, laboral, educacional, jurídico y deportivo.',
    objetivos: [
      'Aprender el rol profesional a través de la utilización del Test de Rorschach dentro del proceso psicodiagnóstico en diversas áreas de incumbencia (clínica, jurídica, educacional, laboral, prevención e investigación).',
      'Adquirir y aplicar correctamente los procedimientos de administración (asociación libre, interrogatorio y examen de límites), codificación de localizaciones, determinantes, contenidos, frecuencia y detección de fenómenos especiales.',
      'Confeccionar el psicograma, la hoja de cómputos, las fórmulas vivenciales e índices (incluyendo las escalas EFYR y ESPA) integrando el análisis cuantitativo y el cualitativo.',
      'Elaborar hipótesis interpretativas consistentes sobre las áreas intelectual, afectiva y dinámica de la personalidad y sentar las bases para la redacción de un informe psicodiagnóstico.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 082)',
        titular: 'Ariana García',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=82&anio=2026&cuatrimestre=2',
        enfoque: 'Sigue los lineamientos de la Escuela Argentina de Psicodiagnóstico de Rorschach (tradición de Alicia Passalacqua, María Cristina Gravenhorst, Ana María Núñez y equipo), articulando las teorías de la percepción (leyes gestálticas y configuración visual de las láminas) con conceptualizaciones psicoanalíticas para la lectura clínica del discurso y la secuencia de respuestas. Integra en todo momento el análisis cuantitativo (psicograma, tipo aperceptivo, fórmulas vivenciales, porcentajes formales e índices, escalas EFYR de Funciones Yoicas de Realidad y ESPA de Prevención de Riesgo Suicida) con el cualitativo (fenómenos especiales asociados a administración, memoria, pensamiento lógico, inhibición neurótica y deterioro). El programa abarca siete unidades temáticas —del método clínico y la administración hasta el psicograma, la interpretación, el informe y las series paralelas como el Test de Zulliger y la serie de Parisi-Pes—. Se dicta en ambos cuatrimestres con 60 hs cátedra totales (2 hs teóricas + 2 hs prácticas semanales), con trabajos prácticos eminentemente experienciales que incluyen role-playing, práctica personalizada con el ATP y registro individual de seguimiento. La cátedra ofrece clases de consulta optativas previas a los parciales, tres tutoriales propios, un CD para entrenar el interrogatorio, Cuadernillos de Ejercitación, Casos y Autocorrección, y un grupo de comunicación con Guías semanales.',
        evaluacion: 'Evaluación continua mediante ficha de seguimiento cualitativa y cuantitativa elaborada por el docente, con ejercitación domiciliaria y 2 instancias parciales principales: 1) Parcial presencial a libro abierto sobre clasificación de respuestas seleccionadas de distintos protocolos Rorschach; 2) Parcial domiciliario consistente en la administración completa de Rorschach a un sujeto adulto no consultante (incluyendo Consentimiento informado, breve Entrevista semiestructurada, técnica gráfica con interrogatorio, registro según pautas de la cátedra y localizador, sin clasificar), complementado en el cronograma de prácticos con entregas domiciliarias de hoja de cómputos e informe completo. Todos los parciales desaprobados tienen recuperatorio (la nota resulta del promedio entre el aplazo y el recuperatorio; si el promedio es menor a 4 pero el recuperatorio es 4, el parcial queda aprobado). Promoción sin examen final: 75% de asistencia a teóricos y prácticos + nota de 7 o superior en cada parcial. Con notas entre 4 y 6 puntos: examen final con presentación de un caso completo distinto al entregado (Administración, Clasificación, Hoja de cómputos y Test de límites) aplicado a un adulto no consultante, más evaluación sobre aspectos generales del programa.',
        bibliografia: [
          // Unidades 1 a 3: Fundamentos, Administración y Clasificación
          { autor: 'Rorschach, H.', titulo: 'Psicodiagnóstico', editorial: 'Paidós', año: '1948', tipo: 'Obligatoria', unidad: 'Unidades 1 a 3 · Fundamentos, Administración y Clasificación' },
          { autor: 'Alcock, T.', titulo: 'La prueba de Rorschach en la Práctica', editorial: 'Fondo de Cultura Económica', año: '1965', tipo: 'Obligatoria', unidad: 'Unidades 1 a 3 · Fundamentos, Administración y Clasificación' },
          { autor: 'Klopfer, B. y Kelly, D.', titulo: 'Técnicas del Psicodiagnóstico de Rorschach', editorial: 'Paidós', año: '1972', tipo: 'Obligatoria', unidad: 'Unidades 1 a 3 · Fundamentos, Administración y Clasificación' },
          { autor: 'Passalacqua, A. M., Alessandro, M., Alonso, H. L., Codarini, M. S., Gravenhorst, M. C. y Herrera, M. T.', titulo: 'El Psicodiagnóstico de Rorschach. Sistematización y nuevos aportes', editorial: 'Klex', año: '2014', tipo: 'Obligatoria', unidad: 'Unidades 1 a 3 · Fundamentos, Administración y Clasificación' },

          // Unidad 4: Fenómenos especiales
          { autor: 'Passalacqua, A. y Gravenhorst, M. C.', titulo: 'Los fenómenos especiales en el Rorschach', editorial: 'J.V.E. / Psiqué', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 4 · Fenómenos especiales' },

          // Unidad 5: Psicograma y cuadro síntesis
          { autor: 'Orcoyen, D. y Ruiz, S.', titulo: 'El Psicodiagnóstico de Rorschach. Nuevos aportes para la comprensión del psicograma y la secuencia', editorial: 'Dunken', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 5 · Psicograma y cuadro síntesis' },

          // Unidad 6: Interpretación
          { autor: 'Alessandro de Colombo, M., Alonso, H., Barreira, R. B., Codarini, M. S., Gravenhorst, M. C., Herrera, M. T. et al.', titulo: 'El psicodiagnóstico de Rorschach. Interpretación', editorial: 'Klex', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 6 · Interpretación e Informe' },

          // Trabajos Prácticos y Aplicación (Unidades 1 a 7)
          { autor: 'Núñez, A. M., Simonotto, T., Boustoure, M. A., Mussoni, A. M., Piccone, A., Guzmán, L. et al.', titulo: 'Cuadernillo de casos', editorial: 'Ficha de Cátedra · UBA', año: '2010', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Ejercitación, Casos y Aplicación (Unidades 1 a 7)' },
          { autor: 'Núñez, A. M., Simonotto, T., Boustoure, M. A., Mussoni, A. M., Piccone, A., Guzmán, L. et al.', titulo: 'Cuadernillo de ejercitación', editorial: 'Ficha de Cátedra · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Ejercitación, Casos y Aplicación (Unidades 1 a 7)' },
          { autor: 'Núñez, A. M., Simonotto, T., Boustoure, M. A., Mussoni, A. M., Piccone, A., Guzmán, L. et al.', titulo: 'Cuadernillo de corrección de ejercitación', editorial: 'Ficha de Cátedra · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Trabajos Prácticos · Ejercitación, Casos y Aplicación (Unidades 1 a 7)' },

          // Complementaria destacada (Bibliografía Optativa)
          { autor: 'Bohm, E.', titulo: 'Manual del Psicodiagnóstico de Rorschach', editorial: 'Editorial Científico Médica', año: '1970', tipo: 'Complementaria' },
          { autor: 'Exner, J.', titulo: 'Manual de Codificación del Rorschach para el Sistema Comprehensivo', editorial: 'Psimática', año: '2007', tipo: 'Complementaria' },
          { autor: 'Orlando, I.', titulo: 'La Interpretación Dinámica del Test de Rorschach', editorial: 'Paidós', año: '1972', tipo: 'Complementaria' },
          { autor: 'Portuondo, J.', titulo: 'El Rorschach Psicoanalítico', editorial: 'Biblioteca Nueva', año: '1970', tipo: 'Complementaria' },
          { autor: 'Weigle, M. C.', titulo: 'Cómo Interpretar el Rorschach', editorial: 'Editorial del Atlántico', año: '1988', tipo: 'Complementaria' },
          { autor: 'Weigle, M. C.', titulo: 'El Rorschach y las Estructuras Narcisísticas', editorial: 'Editorial Roca', año: '1991', tipo: 'Complementaria' },
          { autor: 'Zulliger, H.', titulo: 'El Test Z, un Test Individual y Colectivo', editorial: 'Kapelusz', año: '1979', tipo: 'Complementaria' },
          { autor: 'Núñez, A. M., Passalacqua, A., Menestrina, N., Simonotto, T. R., García, A. et al.', titulo: 'Series paralelas al Rorschach: Validación en nuestro medio de la serie de Parisi-Pes y del Test de Zulliger (pp. 375–382)', editorial: 'Anuario de Investigaciones · UBA, Vol. XVI Tomo I', año: '2009', tipo: 'Complementaria' },
          { autor: 'Rausch, N., Bloch-Laine, F., Duplant, N., Martín, M. y Poggionovo, M. P.', titulo: 'El Rorschach en la Adolescencia: Clínica de lo Normal (pp. 71–96)', editorial: 'Revista Psicodiagnosticar · ADEIP', año: '1994', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 3. Problemas Sociológicos en Psicología (Cód. 087)
  {
    id: 'problemas-sociologicos',
    nombre: 'Problemas Sociológicos en Psicología',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['CBC'],
    descripcion: 'Electiva del Ciclo de Formación General orientada a acercar al estudiante de Psicología a los enfoques teóricos y metodológicos de la sociología moderna y contemporánea. Proporciona modelos explicativos y comprensivos en niveles macro, meso y microsocial para analizar las relaciones entre poder, discurso, cultura, trabajo, comunidad y subjetividad en diálogo con la psicología social, grupal, institucional y laboral.',
    objetivos: [
      'Conocer y contextualizar los fundamentos histórico-conceptuales del surgimiento de la sociología moderna y sus reformulaciones contemporáneas, comparando críticamente sus construcciones de objeto y método.',
      'Reflexionar sobre las interrelaciones entre poder, discurso, dominación, ideología y cultura en la formación de identidades y órdenes sociales en el continuo sujeción-emancipación.',
      'Explorar cómo las sociologías clásicas y contemporáneas abordan el vínculo entre trabajo, capitalismo, globalización y producción de subjetividad.',
      'Introducir a los estudiantes en la investigación científica en Ciencias Sociales, promoviendo la lectura crítica de textos, el fichaje bibliográfico y el análisis articulado de conflictos sociales históricos y contemporáneos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 087)',
        titular: 'Liliana Ferrari',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=87&anio=2026&cuatrimestre=2',
        enfoque: 'Estructura el programa en torno a un doble eje: uno temporal —que recorre las discontinuidades entre la sociología moderna clásica y las orientaciones contemporáneas y posmodernas— y otro sincrónico que articula los niveles de análisis macrosociológico, mesosociológico y microsociológico. La Unidad 1 trabaja a los clásicos fundadores desde esa triple escala: Durkheim (hecho social, solidaridad, educación y relectura actual del suicidio adolescente), Marx y Engels (trabajo alienado, ideología y clases), Weber (comprensivismo, dominación, burocracia y espíritu capitalista), Simmel (interacción, tipos sociales: el pobre y el extranjero) y Schutz (fenomenología de la vida cotidiana). La Unidad 2 aborda poder, biopolítica, control, ideología, hegemonía y capitalismo de plataformas a través de Foucault, Deleuze, Althusser, Hardt y Negri, De Giorgi, Laclau y Mouffe, Butler, Žižek y Srnicek. La Unidad 3 examina las tensiones contemporáneas sobre comunidad, consumo, respeto, género, sujeción y sociedad paliativa (Bauman, Sennett, Butler, Castoriadis, Agamben, Rose, de Marinis, Billig y Ferrari). Se dicta en 1° y 2° cuatrimestre (15 semanas); en las clases prácticas se trabaja con 17 guías de lectura compiladas por la cátedra en dos tomos de EUDEBA (Ferrari, coord., 2012), fichaje de textos y análisis grupal de dos casos de conflictos sociales mediante prensa y materiales audiovisuales.',
        evaluacion: 'Se evalúa mediante 2 parciales a libro abierto: 1° Parcial presencial (rendido en el horario del teórico correspondiente) sobre la bibliografía obligatoria de teóricos y prácticos hasta la octava sesión pedagógica; 2° Parcial a libro abierto de articulación e interpretación comparativa de la totalidad de la bibliografía obligatoria de teóricos y prácticos. Posibilidad de 1 recuperatorio por aplazo (en un solo parcial), siempre en modalidad presencial a libro abierto. Promoción sin examen final: aprobación de cada parcial con 7 o más puntos + 75% de asistencia a clases teóricas y prácticas. Condición de alumno regular (con examen final): aprobación de ambos parciales con mínimo 4 puntos cada uno (y cumplimiento de asistencia reglamentaria).',
        bibliografia: [
          // Unidad 1: Contexto de surgimiento de la sociología moderna, modelos teórico-metodológicos y problemáticas relevantes
          { autor: 'Durkheim, E.', titulo: '¿Qué es un hecho social? (en Las reglas del método sociológico, pp. 30–40)', editorial: 'Dédalo', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Durkheim, E.', titulo: 'La familia conyugal (trad. P. Peusner, en Fonctions sociales et institutions. Textes III)', editorial: 'Éditions de Minuit', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Durkheim, E.', titulo: 'Sociología y Educación (selección de cátedra)', editorial: 'Península', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Durkheim, E.', titulo: 'Dos clases de solidaridad positiva. Conclusiones (en La División del Trabajo Social, Vol. 1 pp. 151–155 y Vol. 3 pp. 465–480)', editorial: 'Planeta-Agostini', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Durkheim, E.', titulo: 'Consecuencias prácticas (en El Suicidio, Vol. 3, Cap. 3, pp. 464–473)', editorial: 'Centro Editor de América Latina', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Durkheim, E.', titulo: 'Representaciones individuales y representaciones sociales. Determinación del hecho moral (en Sociología y Filosofía, pp. 27–86)', editorial: 'Miño y Dávila Editores', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Fondo de las Naciones Unidas para la Infancia (UNICEF)', titulo: 'El suicidio en la adolescencia: La situación en la Argentina', editorial: 'UNICEF Argentina', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Marx, K.', titulo: 'El trabajo alienado (en Manuscritos de 1844. Economía, Política y Filosofía, Vol. 1, pp. 103–119)', editorial: 'Alianza', año: '1968', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Marx, K.', titulo: 'Prefacio (en Contribución a la crítica de la economía política, pp. 7–11)', editorial: 'Ediciones Estudio', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Marx, K. y Engels, F.', titulo: 'Feuerbach. La ideología general (en La Ideología Alemana, pp. 15–38)', editorial: 'Pueblos Unidos / Cartago', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Weber, M.', titulo: 'Conceptos Sociológicos Fundamentales. Los tipos de dominación. Sociología del Estado (en Economía y sociedad, pp. 5–11, 16–21, 170–183, 193–197, 1056–1076)', editorial: 'Fondo de Cultura Económica', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Weber, M.', titulo: 'La Ideología Capitalista (en Historia Económica General, selección)', editorial: 'Fondo de Cultura Económica', año: '1978', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Weber, M.', titulo: 'La política como profesión (en Ciencia y política)', editorial: 'CEAL', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Weber, M.', titulo: 'Parlamento y gobierno en una Alemania reorganizada. Poder burocrático y liderazgo político (en Escritos Políticos, pp. 126–156)', editorial: 'Alianza', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Weber, M.', titulo: 'Introducción. La relación entre la ascesis y el espíritu del capitalismo (en La ética protestante y el espíritu del capitalismo, selección)', editorial: 'Península', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Schutz, A.', titulo: 'El forastero. Ensayo de psicología social. La vuelta al hogar. El ciudadano bien informado (en Estudios sobre teoría social. Escritos II, apdos. 4–6)', editorial: 'Amorrortu', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Simmel, G.', titulo: 'Cuestiones Fundamentales de Sociología (selección)', editorial: 'Gedisa', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Simmel, G.', titulo: '¿Cómo es posible la sociedad? El problema de la sociología (en Sobre la individualidad y las formas sociales, Pt. 1, pp. 94–105)', editorial: 'Universidad Nacional de Quilmes', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },
          { autor: 'Simmel, G.', titulo: 'El extranjero. El pobre (en Sobre la individualidad y las formas sociales, Pt. 3, ptos. 10 y 11)', editorial: 'Universidad Nacional de Quilmes', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 1 · Sociología moderna: enfoques macro, meso y microsociológicos' },

          // Unidad 2: Poder, soberanía, sujeción y política en la nueva globalización
          { autor: 'Althusser, L.', titulo: 'Ideología y Aparatos Ideológicos de Estado (selección)', editorial: 'Nueva Visión', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Butler, J., Laclau, E. y Žižek, S.', titulo: 'Contingencia, hegemonía, universalidad. Diálogos contemporáneos en la izquierda (selección)', editorial: 'Fondo de Cultura Económica', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Deleuze, G.', titulo: 'Post-scriptum sobre las sociedades de control (en Conversaciones 1972–1990)', editorial: 'Pre-Textos', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Foucault, M.', titulo: 'Clases del 7 y 14 de enero y 17 de marzo; Resumen y Situación del Curso (en Defender la Sociedad. Curso 1975–1976)', editorial: 'Fondo de Cultura Económica', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'De Giorgi, A.', titulo: 'L\'eccedenza postfordista e il lavoro della moltitudine. Governo dell\'eccedenza e controllo della moltitudine (trad. A. Logiudice, en Il governo dell\'eccedenza, Caps. 2 y 3)', editorial: 'Ombre Corte', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Hardt, M. y Negri, A.', titulo: 'Prefacio. El orden mundial. La producción biopolítica. La Multitud contra el Imperio (en Imperio, pp. 11–16, 19–33, 35–50, 341–357)', editorial: 'Paidós', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Laclau, E.', titulo: 'Del post-marxismo al radicalismo democrático (en Materiales para el debate contemporáneo)', editorial: 'CLAEH', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Laclau, E. y Mouffe, C.', titulo: 'Hegemonía y Estrategia Socialista. Hacia una radicalización de la Democracia (Cap. III)', editorial: 'Siglo XXI', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Laclau, E.', titulo: '¿Por qué los significantes vacíos son importantes para la política? (en Emancipación y diferencia)', editorial: 'Ariel', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Laclau, E.', titulo: 'La Democracia y el Problema del Poder (en Actuel Marx: ¿Pensamiento Único en Filosofía Política?, N° 1)', editorial: 'K&AI', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Laclau, E.', titulo: 'Comentarios Finales (en La razón populista, pp. 297–303)', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Laclau, E.', titulo: 'Demandas sociales e identidades políticas (Conferencia)', editorial: 'Revista de Trabajo, 4(5)', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },
          { autor: 'Srnicek, N.', titulo: 'Capitalismo de plataformas', editorial: 'Caja Negra', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 2 · Poder, soberanía, sujeción y política en la nueva globalización' },

          // Unidad 3: Tensiones teóricas contemporáneas en torno a la heterogeneidad y homogeneidad de lo social
          { autor: 'Agamben, G.', titulo: 'Cualsea. CollantsDim. Sin clases (en La Comunidad que viene, apdos. I, XII y XV)', editorial: 'Pre-Textos', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Bauman, Z.', titulo: 'Rearraigar lo desarraigado. Dos fuentes de comunitarismo. Derecho al reconocimiento, derecho a la redistribución (en Comunidad. En busca de seguridad en un mundo hostil, pp. 29–47, 71–105)', editorial: 'Siglo XXI', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Bauman, Z.', titulo: 'Una sociedad de consumidores (en Vida de Consumo, pp. 77–114)', editorial: 'Fondo de Cultura Económica', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Billig, M.', titulo: 'Una Psicología discursiva psicoanalítica: desde la conciencia de la inconsciencia (trad. L. Ceva)', editorial: 'Discourse Studies, 8(1) · SAGE', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Butler, J.', titulo: 'Introducción. Circuitos de la mala conciencia: Nietzsche y Freud (en Mecanismos Psíquicos del Poder. Teorías sobre la sujeción, pp. 11–41, 75–93)', editorial: 'Cátedra', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Butler, J.', titulo: 'Prefacio (1999) y Prefacio (1990) (en El género en disputa. El feminismo y la subversión de la identidad, pp. 7–43)', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Canales Fernández, J. C.', titulo: 'Sobre La sociedad paliativa de Byung-Chul Han (en Entre miopía y presbicia: Aportes epistemológicos a la investigación en Ciencias Sociales y Humanidades, pp. 257–268)', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Castoriadis, C.', titulo: 'La crisis del proceso identificatorio (en El Avance de la Insignificancia)', editorial: 'Eudeba', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'de Marinis, P.', titulo: 'Comunidad: estudios de teoría sociológica (selección)', editorial: 'Prometeo', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Ferrari, L.', titulo: 'Emancipaciones y diferencias: acerca de la afirmación "yo puedo" y de la productividad social de la vergüenza', editorial: 'Inédito · Cátedra UBA', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Rose, N.', titulo: 'La muerte de lo social', editorial: 'Revista Argentina de Sociología, 5(8) · CPS', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Sennett, R.', titulo: 'Una indagación sobre el respeto. Una discusión sobre el estado del bienestar (en El Respeto. Sobre la dignidad del hombre en un mundo de desigualdad, pp. 161–179, 185–209)', editorial: 'Anagrama', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },
          { autor: 'Sennett, R.', titulo: 'Capitalismo social en nuestro tiempo (en La cultura del nuevo capitalismo, pp. 153–167)', editorial: 'Anagrama', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 · Tensiones teóricas contemporáneas: comunidad, identidad y vínculos' },

          // Complementaria destacada (Bibliografía Ampliatoria)
          { autor: 'Bourdieu, P., Chamboredon, J. y Passeron, J.', titulo: 'El oficio del Sociólogo', editorial: 'Siglo XXI', año: '1999', tipo: 'Complementaria' },
          { autor: 'Boltanski, L. y Chiapello, E.', titulo: 'El nuevo espíritu del capitalismo', editorial: 'Akal', año: '2002', tipo: 'Complementaria' },
          { autor: 'Bauman, Z.', titulo: 'Modernidad Líquida', editorial: 'Fondo de Cultura Económica', año: '2002', tipo: 'Complementaria' },
          { autor: 'Foucault, M.', titulo: 'Nacimiento de la Biopolítica', editorial: 'Fondo de Cultura Económica', año: '2007', tipo: 'Complementaria' },
          { autor: 'Giddens, A.', titulo: 'La constitución de la sociedad. Bases para la teoría de la estructuración', editorial: 'Amorrortu', año: '1984', tipo: 'Complementaria' },
          { autor: 'Han, B.-C.', titulo: 'Psicopolítica: Neoliberalismo y nuevas técnicas de poder', editorial: 'Herder', año: '2014', tipo: 'Complementaria' },
          { autor: 'Verón, E.', titulo: 'La Semiosis Social. Fragmentos de una teoría de la discursividad (Pts. I y II)', editorial: 'Gedisa', año: '1987', tipo: 'Complementaria' },
          { autor: 'Svampa, M.', titulo: 'La sociedad excluyente. La Argentina bajo el signo del neoliberalismo', editorial: 'Taurus', año: '2005', tipo: 'Complementaria' },
          { autor: 'Butler, J.', titulo: 'Introducción y Política de Género y el derecho a aparecer (en Cuerpos aliados y lucha política. Hacia una teoría performativa de la asamblea)', editorial: 'Paidós', año: '2015', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Problemas Antropológicos en Psicología (Cód. 089)
  {
    id: 'problemas-antropologicos',
    nombre: 'Problemas Antropológicos en Psicología',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['CBC'],
    descripcion: 'Materia electiva del Ciclo de Formación General que aborda la construcción histórico-cultural de la condición humana y la producción de subjetividades desde una perspectiva antropológica crítica e interdisciplinaria. Indaga la problemática de la mismidad y la diferencia, el "mito de Occidente", la antropología estructural, los maestros de la sospecha y los debates contemporáneos sobre comunidad, interculturalidad y escrituras etnográficas y clínicas.',
    objetivos: [
      'Reflexionar sobre el campo psico-social desde una perspectiva antropológica, integrando distintos enfoques sobre la cultura, la diversidad y los modos de subjetivación.',
      'Comprender la subjetivación como construcción histórica y analizar críticamente la constitución del "mito de Occidente", el etnocentrismo y la relación con la otredad.',
      'Dominar los fundamentos de la antropología estructural (parentesco, mito, lenguaje e intercambio) y evaluar la relevancia actual del campo etnográfico y la producción comunitaria.',
      'Reconocer en Marx, Nietzsche y Freud ("maestros de la sospecha") dispositivos críticos de deconstrucción del sujeto moderno, articulándolos con los debates contemporáneos sobre comunidad, interculturalidad y clínica.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 089)',
        titular: 'Fernando Gabriel Montañez',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=89&anio=2026&cuatrimestre=2',
        enfoque: 'Aborda los problemas antropológicos en el cruce entre antropología, filosofía, historia, lingüística y psicoanálisis, con el propósito de visibilizar y deconstruir cómo los discursos hegemónicos y el "mito de Occidente" han subsumido la diversidad cultural, sexual y comunitaria bajo formas de etnocentrismo y globalización. El programa recorre cinco ejes progresivos: la antropología como discurso occidental y concepto de cultura (Lévi-Strauss, Geertz, Mairet, Deleuze); la genealogía del paso del mito al logos en Grecia y los relatos modernos y coloniales (Vernant, Châtelet, Clastres, Foucault); la antropología estructural, el parentesco, el mito y la etnografía contemporánea (Lévi-Strauss, Derrida, Agamben, Virno); la deconstrucción de la subjetividad moderna por los maestros de la sospecha (Marx, Nietzsche y Freud); y los debates actuales sobre comunidad, biopolítica, interculturalidad y escrituras clínicas y etnográficas (Nancy, Esposito, Deleuze, Bauman, Laclau, Cassin y el estudio de caso sobre la etnopsiquiatría argentina). Se dicta en 1° y 2° cuatrimestre con 4 horas obligatorias semanales (2 hs de teóricos expositivos + 2 hs de trabajos prácticos orientados a la lectura articulada y la escritura de informes), y ofrece además dos Seminarios Optativos de 4 encuentros cada uno cuyas temáticas pueden emplearse como ejes para la monografía final.',
        evaluacion: 'Regularidad de la cursada: 75% de asistencia a clases teóricas y prácticas + aprobación de la instancia de trabajos prácticos, compuesta por 1 evaluación presencial individual y 1 evaluación domiciliaria individual. Promoción sin examen final: además de cumplir con la asistencia y aprobar ambas evaluaciones de prácticos con 7 o más puntos cada una, los estudiantes deben aprobar una monografía grupal correspondiente a la instancia de teóricos con una calificación mínima de 7 puntos. Quienes alcancen la regularidad sin promocionar rinden examen final.',
        bibliografia: [
          // Unidad 1: La Antropología como discurso en la construcción de occidente como mito
          { autor: 'Deleuze, G.', titulo: '¿Qué es un concepto? (en ¿Qué es la filosofía?, pp. 7–38)', editorial: 'Anagrama', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 1 · La Antropología y la construcción de Occidente como mito' },
          { autor: 'Geertz, C.', titulo: 'Descripción densa: hacia una teoría interpretativa de la cultura (en La interpretación de las culturas, pp. 19–40)', editorial: 'Gedisa', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad 1 · La Antropología y la construcción de Occidente como mito' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Raza e historia (en Antropología estructural II, pp. 304–341)', editorial: 'Siglo XXI', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 1 · La Antropología y la construcción de Occidente como mito' },
          { autor: 'Mairet, G.', titulo: 'La ideología en Occidente, significado de un mito orgánico (en F. Châtelet y G. Mairet, eds., Historia de las ideologías, pp. 232–241)', editorial: 'Akal', año: '1980', tipo: 'Obligatoria', unidad: 'Unidad 1 · La Antropología y la construcción de Occidente como mito' },
          { autor: 'Medina, H.', titulo: 'Antropología Social y Cultural. Módulo I', editorial: 'Depto. de Publicaciones · Fac. de Psicología UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 1 · La Antropología y la construcción de Occidente como mito' },
          { autor: 'Montañez, F.', titulo: 'Antropología Social y Cultural. Módulo II', editorial: 'Depto. de Publicaciones · Fac. de Psicología UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 1 · La Antropología y la construcción de Occidente como mito' },

          // Unidad 2: La construcción de Occidente como mito fundante
          { autor: 'Clastres, H.', titulo: 'Salvajes y civilizados en el Siglo XVIII (en F. Châtelet y G. Mairet, eds., Historia de las ideologías, pp. 546–559)', editorial: 'Akal', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · La construcción de Occidente como mito fundante' },
          { autor: 'Châtelet, F.', titulo: 'La invención de la razón (en Una historia de la Razón, pp. 15–37)', editorial: 'Nueva Visión', año: '1983', tipo: 'Obligatoria', unidad: 'Unidad 2 · La construcción de Occidente como mito fundante' },
          { autor: 'Foucault, M.', titulo: 'Introducción (en La arqueología del saber, pp. 3–29)', editorial: 'Siglo XXI', año: '1970', tipo: 'Obligatoria', unidad: 'Unidad 2 · La construcción de Occidente como mito fundante' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Las tres fuentes de la reflexión etnológica (en J. Llobera, ed., La antropología como ciencia, pp. 15–23)', editorial: 'Anagrama', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad 2 · La construcción de Occidente como mito fundante' },
          { autor: 'Mairet, G.', titulo: 'Libertad, igualdad (en F. Châtelet y G. Mairet, eds., Historia de las ideologías, pp. 466–478)', editorial: 'Akal', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · La construcción de Occidente como mito fundante' },
          { autor: 'Vernant, J.-P.', titulo: 'El universo espiritual de la polis (Cap. 4), Cosmogonías y mitos de soberanía (Cap. 7) y La nueva imagen del mundo (Cap. 8) (en Los orígenes del pensamiento griego, pp. 61–79, 115–145)', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 2 · La construcción de Occidente como mito fundante' },

          // Unidad 3: La Antropología y sus inscripciones en los debates del pensamiento contemporáneo. La etnografía en la actualidad
          { autor: 'Agamben, G.', titulo: 'El país de los juguetes, reflexiones sobre la historia y el juego (en Infancia e historia, pp. 93–128)', editorial: 'Adriana Hidalgo Editora', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Derrida, J.', titulo: 'La estructura, el signo y el juego en el discurso de las ciencias humanas (en La escritura y la diferencia, pp. 383–401)', editorial: 'Anthropos', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Lévi-Strauss, C.', titulo: 'El análisis estructural en lingüística y antropología (en Antropología Estructural, pp. 29–50)', editorial: 'Eudeba', año: '1977', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Lévi-Strauss, C.', titulo: 'La ciencia de lo concreto (en El pensamiento salvaje, pp. 11–59)', editorial: 'Fondo de Cultura Económica', año: '1962', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Cap. 3: El universo de las reglas y Cap. 29: Los principios del parentesco (en Las estructuras elementales del parentesco, pp. 65–78, 555–575)', editorial: 'Planeta', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Obertura (en Mitológicas I. Lo crudo y lo cocido, pp. 11–40)', editorial: 'Fondo de Cultura Económica', año: '1968', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Cap. 9: El hechicero y su magia, Cap. 10: La eficacia simbólica y Cap. 11: La estructura de los mitos (en Antropología Estructural, pp. 186–210)', editorial: 'Eudeba', año: '1977', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Introducción a la obra de Marcel Mauss (en M. Mauss, Sociología y Antropología, pp. 13–42)', editorial: 'Tecnos', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },
          { autor: 'Virno, P.', titulo: 'Historia Natural (en Gramática de la multitud, pp. 139–201)', editorial: 'Colihue', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 3 · Antropología estructural, debates contemporáneos y etnografía actual' },

          // Unidad 4: Hacia la deconstrucción del mito de occidente: Marx, Nietzsche y Freud
          { autor: 'Freud, S.', titulo: 'El porvenir de una ilusión (Obras Completas, Vol. 21, pp. 5–55)', editorial: 'Amorrortu', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Freud, S.', titulo: 'Psicología de las masas y análisis del yo (Obras Completas, Vol. 18, pp. 65–136)', editorial: 'Amorrortu', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Freud, S.', titulo: '¿Pueden los legos ejercer el psicoanálisis? Diálogos con un juez imparcial (Obras Completas, Vol. 20)', editorial: 'Amorrortu', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Marx, K.', titulo: 'El fetichismo de la mercancía y su secreto (en El Capital, Tomo I, pp. 36–47)', editorial: 'Fondo de Cultura Económica', año: '1968', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Marx, K.', titulo: 'Introducción a la Crítica de la Economía Política', editorial: 'Ediciones Carabela', año: '1980', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Nietzsche, F.', titulo: 'El problema de Sócrates y La razón en la filosofía (en El crepúsculo de los ídolos, pp. 17–33)', editorial: 'Alianza', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Nietzsche, F.', titulo: 'Sobre verdad y mentira en sentido extramoral', editorial: 'Tecnos', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },
          { autor: 'Nietzsche, F.', titulo: 'Tratados 1 y 2 (en Genealogía de la Moral, pp. 27–110)', editorial: 'Alianza', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad 4 · Deconstrucción del mito de Occidente: Marx, Nietzsche y Freud' },

          // Unidad 5: Comunidad, campo intercultural contemporáneo y producción de subjetividad. Escrituras etnográficas y escrituras clínicas
          { autor: 'Bauman, Z.', titulo: '¿Múltiples culturas, una sola humanidad? (en Comunidad)', editorial: 'Siglo XXI', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Cassin, B.', titulo: 'Entre (en Elogio de la traducción. Complicar el universal, pp. 173–181)', editorial: 'El Cuenco de Plata', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Deleuze, G.', titulo: 'Rizoma (en Mil mesetas, pp. 9–32)', editorial: 'Pre-Textos', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Esposito, R.', titulo: 'Introducción y Cap. 1: Apropiación (en Immunitas, pp. 9–76)', editorial: 'Amorrortu', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Laclau, E.', titulo: 'La imposibilidad de lo social; Psicoanálisis y marxismo (en Nuevas reflexiones sobre la revolución de nuestro tiempo)', editorial: 'Nueva Visión', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Lévi-Strauss, C.', titulo: 'Lección de escritura (en Tristes trópicos, pp. 319–328)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Montañez, F., Medina, H., Ramírez, F. et al.', titulo: 'El paradigma biopolítico: cuerpos domesticados, cuerpos liberados (en H. Medina, coord., Ensambles. Problemáticas y perspectivas de las subjetividades contemporáneas, pp. 35–130)', editorial: 'Eudeba', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Montañez, F., Medina, H., Larrosa, V. y Corba, M.', titulo: 'Comunidad, intercambio y producción de subjetividad (en H. Medina, coord., Ensambles. Problemáticas y perspectivas de las subjetividades contemporáneas, pp. 231–297)', editorial: 'Eudeba', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Nancy, J.-L.', titulo: 'La comunidad inoperante (pp. 9–48)', editorial: 'LOM', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Nancy, J.-L.', titulo: 'El mito interrumpido (en La comunidad inoperante, pp. 49–77)', editorial: 'LOM', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },
          { autor: 'Virno, P.', titulo: 'Prefacio y Cap. 3: La multitud como subjetividad (en Gramática de la multitud, pp. 21–28, 75–100)', editorial: 'Colihue', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad 5 · Comunidad, interculturalidad y escrituras etnográficas y clínicas' },

          // Complementaria destacada (Bibliografía Sugerida)
          { autor: 'Said, E.', titulo: 'Orientalismo', editorial: 'Libertarias', año: '1990', tipo: 'Complementaria' },
          { autor: 'Malinowski, B.', titulo: 'Los argonautas del Pacífico occidental', editorial: 'Península', año: '1995', tipo: 'Complementaria' },
          { autor: 'Mauss, M.', titulo: 'Ensayo sobre los dones. Motivo y forma del cambio en las sociedades primitivas (en Sociología y antropología, pp. 155–258)', editorial: 'Tecnos', año: '1979', tipo: 'Complementaria' },
          { autor: 'Guber, R.', titulo: 'El trabajo de campo etnográfico y El enfoque antropológico (en El salvaje metropolitano, pp. 16–27, 36–46)', editorial: 'Paidós', año: '1991', tipo: 'Complementaria' },
          { autor: 'Viveiros de Castro, E.', titulo: 'Del mito griego al mito amerindio: una entrevista sobre Lévi-Strauss (en La mirada del jaguar, pp. 211–253)', editorial: 'Tinta Limón', año: '2013', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Tótem y tabú (Obras Completas, Vol. 13, pp. 11–162)', editorial: 'Amorrortu', año: '1984', tipo: 'Complementaria' },
          { autor: 'Agamben, G.', titulo: 'Homo Sacer I. El poder soberano y la nuda vida', editorial: 'Pre-Textos', año: '2003', tipo: 'Complementaria' },
          { autor: 'Mbembe, A.', titulo: 'Crítica de la razón negra. Ensayo sobre el racismo contemporáneo', editorial: 'NED', año: '2016', tipo: 'Complementaria' },
          { autor: 'Montañez, F., Medina, H. et al.', titulo: 'La etnopsiquiatría argentina en el proceso de reducción de la otredad: filiaciones ideológicas, históricas y científicas', editorial: 'Ficha de Cátedra · UBA', año: '2012', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Biología del Comportamiento (Cód. 090)
  {
    id: 'biologia-comportamiento',
    nombre: 'Biología del Comportamiento',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['CBC'],
    descripcion: 'Electiva del Área de Psicobiología (Ciclo de Formación General) que ofrece una perspectiva moderna, teórica y experimental de las relaciones entre la Psicología y las Ciencias Biológicas y de la Salud. Estudia tanto las causas próximas (ontogenia y mecanismos neurofisiológicos, endócrinos e inmunes) como las causas últimas (valor adaptativo y filogenia evolutiva) de la conducta humana y animal.',
    objetivos: [
      'Adquirir una visión moderna, interdisciplinaria e integrativa de las bases biológicas y evolutivas del comportamiento en sus aspectos básicos y aplicados.',
      'Conocer la metodología de investigación en Ciencias del Comportamiento (diseño experimental, observación, trabajo de campo y laboratorio) y dominar su lenguaje científico-técnico.',
      'Desarrollar espíritu crítico respecto de las formulaciones actuales sobre las relaciones mente-cuerpo, gen-ambiente y cerebro-conducta.',
      'Capacitarse para interactuar con fluidez en equipos profesionales interdisciplinarios provenientes de las Ciencias Naturales y las Ciencias de la Salud.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 090)',
        titular: 'Rubén Muzio',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=90&anio=2026&cuatrimestre=2',
        enfoque: 'Adopta una concepción monista, interdisciplinaria y evolucionista del comportamiento, integrando la Psicología Comparada (Mauricio Papini), la Etología, la Genética de la Conducta, la Neurobiología y la Psiconeuroinmunoendocrinología en torno a los cuatro niveles de causalidad de la conducta (ontogenia, fisiología, valor adaptativo y filogenia). Sus diez temas teóricos recorren la metodología experimental y la selección natural/sexual, la heredabilidad y el modelo de adopción, el desarrollo epigenético y los períodos sensibles, el origen evolutivo del lenguaje, los sistemas motivacionales y trastornos de la conducta alimentaria (anorexia y bulimia), el análisis comparado y la agresión, la psicobiología del estrés, la ansiedad y la depresión, las bases neurales de la esquizofrenia y el Alzheimer, la toma de decisiones (preferencias contexto/estado-dependientes y heurísticos) y los correlatos neurales del aprendizaje y la memoria. Se dicta en 1° y 2° cuatrimestre (15 semanas); los trabajos prácticos consolidan los conceptos mediante lectura crítica de artículos científicos, apuntes elaborados por la cátedra, resolución de problemas y una práctica de investigación de 5 semanas sobre selección de pareja utilizando registros en bases de datos (TP 2), además de 3 semanas dedicadas al Modelo de los Caminos en genética conductual (TP 3). El programa declara su bibliografía temática como orientativa, precisando en clase las lecturas obligatorias y facilitando traducciones al español de los textos en inglés.',
        evaluacion: 'Se realizan 2 evaluaciones parciales presenciales, escritas e individuales, con modalidad de preguntas de elección múltiple y verdadero-falso. Quienes reprueben uno de los parciales tienen derecho a recuperarlo. Promoción sin examen final: calificación mínima de 7 (siete) puntos en cada uno de los dos parciales + 75% de asistencia a clases prácticas y teóricas. Quienes no alcancen los criterios de promoción directa (aprobando con nota entre 4 y 6) rinden un examen final oral e individual.',
        bibliografia: [
          // Tema 1: Introducción al Estudio del Comportamiento (y Prácticos 1-2)
          { autor: 'Papini, M. R.', titulo: 'Psicología Comparada. Evolución y Desarrollo del Comportamiento (trad. R. N. Muzio et al.)', editorial: 'Manual Moderno', año: '2009', tipo: 'Obligatoria', unidad: 'Tema 1 · Introducción al Estudio del Comportamiento' },
          { autor: 'Carranza, J.', titulo: 'Etología. Introducción a la Ciencia del Comportamiento (Cap. 2)', editorial: 'Universidad de Extremadura', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 1 · Introducción al Estudio del Comportamiento' },
          { autor: 'Slater, P. J. B.', titulo: 'Introducción a la Etología (Cap. 5: Desarrollo y Cap. 6: Evolución Genética del Comportamiento)', editorial: 'Crítica', año: '1988', tipo: 'Obligatoria', unidad: 'Tema 1 · Introducción al Estudio del Comportamiento' },
          { autor: 'Gabelli, F.', titulo: 'Teoría de selección sexual y el origen de los sexos', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 1 · Introducción al Estudio del Comportamiento' },
          { autor: 'Freidin, E. y Muzio, R. N.', titulo: 'Breve Introducción al Estudio del Comportamiento (Prácticos 1–3)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 1 · Introducción al Estudio del Comportamiento' },
          { autor: 'Martin, P. y Bateson, P.', titulo: 'Measuring Behaviour (2nd Ed.)', editorial: 'Cambridge University Press', año: '1993', tipo: 'Obligatoria', unidad: 'Tema 1 · Introducción al Estudio del Comportamiento' },

          // Tema 2: Genética y Comportamiento (y Práctico 3)
          { autor: 'Gabelli, F.', titulo: 'Genética del comportamiento', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },
          { autor: 'Simonetti, G.', titulo: 'Modelo de los Caminos (Práctico 3)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },
          { autor: 'Plomin, R., Owen, M. J. y McGuffin, P.', titulo: 'The genetic basis of complex human behaviors (pp. 1733–1739)', editorial: 'Science, 264', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },
          { autor: 'Plomin, R. y Daniels, D.', titulo: 'Why are children in the same family so different from one another? (pp. 1–60)', editorial: 'Behavioral and Brain Sciences, 10(1)', año: '1987', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },
          { autor: 'Bouchard, T. J. Jr.', titulo: 'Genes, Environment, and Personality (pp. 1700–1701)', editorial: 'Science, 264', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },
          { autor: 'Bouchard, T. J. Jr. y McGue, M.', titulo: 'Familial studies of intelligence: A review (pp. 1055–1059)', editorial: 'Science, 212', año: '1981', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },
          { autor: 'Nicol, S. E. y Gottesman, I. I.', titulo: 'Clues to the Genetics and Neurobiology of Schizophrenia (en Exploring Animal Behavior, eds. Sherman y Alcock)', editorial: 'Sinauer Associates / Oxford University Press', año: '1993', tipo: 'Obligatoria', unidad: 'Tema 2 · Genética y Comportamiento' },

          // Tema 3: Desarrollo del Comportamiento
          { autor: 'Gabelli, F.', titulo: 'Desarrollo individual. Análisis de la ontogenia del comportamiento', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 3 · Desarrollo del Comportamiento' },
          { autor: 'Colmenares, F. y Gómez, J. C.', titulo: 'La ontogenia del comportamiento y sus mecanismos (en J. Carranza, ed., Etología. Introducción a la Ciencia del Comportamiento)', editorial: 'Universidad de Extremadura', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 3 · Desarrollo del Comportamiento' },
          { autor: 'Carranza, J.', titulo: 'Etología. Introducción a la Ciencia del Comportamiento (Cap. 5)', editorial: 'Universidad de Extremadura', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 3 · Desarrollo del Comportamiento' },
          { autor: 'Mayr, E.', titulo: 'Recapitulation reinterpreted: the somatic program (pp. 223–232)', editorial: 'The Quarterly Review of Biology, 69(2)', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 3 · Desarrollo del Comportamiento' },
          { autor: 'Harlow, H. F., Harlow, M. K. y Suomi, S. J.', titulo: 'From thought to therapy: Lessons from a primate laboratory (pp. 538–549)', editorial: 'American Scientist, 59', año: '1971', tipo: 'Obligatoria', unidad: 'Tema 3 · Desarrollo del Comportamiento' },
          { autor: 'Kraemer, G. W.', titulo: 'A psychobiological theory of attachment (pp. 493–541)', editorial: 'Behavioral and Brain Sciences, 15', año: '1992', tipo: 'Obligatoria', unidad: 'Tema 3 · Desarrollo del Comportamiento' },

          // Tema 4: Origen y Evolución del Lenguaje (y Práctico 4)
          { autor: 'Töpf y Simonetti, G.', titulo: 'Origen del Lenguaje (Práctico 4)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },
          { autor: 'Maynard Smith, J. y Szathmáry, E.', titulo: 'Origen y Evolución del Lenguaje (en The Major Transitions in Evolution, Cap. 17)', editorial: 'Oxford University Press', año: '1998', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },
          { autor: 'Pinker, S. y Bloom, P.', titulo: 'Natural language and natural selection (pp. 707–784)', editorial: 'Behavioral and Brain Sciences, 13', año: '1990', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },
          { autor: 'Gould, S. J. y Lewontin, R. C.', titulo: 'The spandrels of San Marco and the Panglossian paradigm: a critique of the adaptationist programme (pp. 281–288)', editorial: 'Proceedings of the Royal Society of London, B205', año: '1979', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },
          { autor: 'Damasio, A. R. y Damasio, H.', titulo: 'Brain and Language (pp. 89–95)', editorial: 'Scientific American, 267(3)', año: '1992', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },
          { autor: 'Rumbaugh, D. y Savage-Rumbaugh, S.', titulo: 'Language in Comparative Perspective (en N. J. Mackintosh, ed., Animal Learning and Cognition, pp. 307–333)', editorial: 'Academic Press', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },
          { autor: 'Slater, P. J. B.', titulo: 'Introducción a la Etología (Cap. 8: Comunicación)', editorial: 'Crítica', año: '1988', tipo: 'Obligatoria', unidad: 'Tema 4 · Origen y Evolución del Lenguaje' },

          // Tema 5: Motivación y Conducta (y Práctico 8)
          { autor: 'Daneri, M. F.', titulo: 'Trastornos de la Conducta Alimentaria: Bases biológicas de la Anorexia y la Bulimia (Práctico 8)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 5 · Motivación y Conducta' },
          { autor: 'Bridgeman, B.', titulo: 'Biología del Comportamiento y de la Mente (Cap. 9: Motivación y Emoción)', editorial: 'Alianza Editorial', año: '1991', tipo: 'Obligatoria', unidad: 'Tema 5 · Motivación y Conducta' },
          { autor: 'Rosenzweig, M. R. y Leiman, A. I.', titulo: 'Psicología Fisiológica (2ª ed., Caps. 11, 12 y 13)', editorial: 'McGraw-Hill', año: '1992', tipo: 'Obligatoria', unidad: 'Tema 5 · Motivación y Conducta' },
          { autor: 'Manning, A.', titulo: 'Introducción a la Conducta Animal (Cap. 4: Motivación)', editorial: 'Alianza Universidad', año: '1985', tipo: 'Obligatoria', unidad: 'Tema 5 · Motivación y Conducta' },
          { autor: 'Toates, F.', titulo: 'Motivational systems (Caps. 1 y 5)', editorial: 'Cambridge University Press', año: '1986', tipo: 'Obligatoria', unidad: 'Tema 5 · Motivación y Conducta' },
          { autor: 'Yepes, L. E.', titulo: 'Trastornos de la alimentación (Cap. 27, en Fundamentos de Medicina. Psiquiatría)', editorial: 'CIB', año: '1990', tipo: 'Obligatoria', unidad: 'Tema 5 · Motivación y Conducta' },

          // Tema 6: Análisis Comparado del Comportamiento
          { autor: 'Papini, M. R., Salas, C. y Muzio, R. N.', titulo: 'Análisis comparativo del aprendizaje en vertebrados (pp. 15–34)', editorial: 'Revista Latinoamericana de Psicología, 31(1)', año: '1999', tipo: 'Obligatoria', unidad: 'Tema 6 · Análisis Comparado del Comportamiento' },
          { autor: 'Muzio, R. N., Segura, E. T. y Papini, M. R.', titulo: 'Learning under partial reinforcement in the toad (Bufo arenarum): Effects of lesions in the medial pallium (pp. 36–46)', editorial: 'Behavioral and Neural Biology, 61', año: '1994', tipo: 'Obligatoria', unidad: 'Tema 6 · Análisis Comparado del Comportamiento' },
          { autor: 'Daneri, F., Papini, M. R. y Muzio, R. N.', titulo: 'Cardiovascular response to repeated trials of hyperosmotic solutions of NaCl in the toad Bufo arenarum (pp. 419–427)', editorial: 'Journal of Comparative Psychology, 121(4)', año: '2007', tipo: 'Obligatoria', unidad: 'Tema 6 · Análisis Comparado del Comportamiento' },
          { autor: 'Kandel, E. R., Schwartz, J. H. y Jessell, T. M.', titulo: 'Neurociencia y Conducta', editorial: 'Prentice Hall', año: '2000', tipo: 'Obligatoria', unidad: 'Tema 6 · Análisis Comparado del Comportamiento' },
          { autor: 'Purves, D., Augustine, G. J., Fitzpatrick, D., Katz, L. C., LaMantia, A.-S. y McNamara, J. O.', titulo: 'Invitación a la Neurociencia', editorial: 'Editorial Médica Panamericana', año: '2001', tipo: 'Obligatoria', unidad: 'Tema 6 · Análisis Comparado del Comportamiento' },

          // Tema 7: Psicobiología del Estrés y la Ansiedad (y Prácticos 6-7)
          { autor: 'Muzio, R. N.', titulo: 'Estrés y Ansiedad', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Pompilio, L.', titulo: 'Aspectos Psicofisiológicos del Estrés (Práctico 6)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Mandich, V., Grinspun, F. y Muzio, R. N.', titulo: 'Psicobiología de la Depresión (Práctico 7)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Lazarus, R. S. y Folkman, S.', titulo: 'Estrés y procesos cognitivos', editorial: 'Biblioteca de Psicología, Psiquiatría y Salud', año: '1986', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Seligman, M. E. P.', titulo: 'Indefensión. En la depresión, el desarrollo y la muerte', editorial: 'Debate', año: '1986', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Sapolsky, R.', titulo: 'Stress in the wild (pp. 106–113)', editorial: 'Scientific American, 262', año: '1990', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Selye, H.', titulo: 'A syndrome produced by diverse nocuous agents (p. 32)', editorial: 'Nature, 138', año: '1936', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Ader, R., Felten, D. y Cohen, N.', titulo: 'Interactions between the brain and the immune system (pp. 561–602)', editorial: 'Annual Review of Pharmacology and Toxicology, 30', año: '1990', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Dajas, F.', titulo: 'Cambios bioquímicos y estados depresivos (pp. 59–63)', editorial: 'Ciencia Hoy, 2(12)', año: '1991', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },
          { autor: 'Valdés, M. y de Flores, T.', titulo: 'Psicobiología del estrés', editorial: 'Martínez Roca', año: '1990', tipo: 'Obligatoria', unidad: 'Tema 7 · Psicobiología del Estrés, la Ansiedad y la Depresión' },

          // Tema 8: Bases Neurales de Algunas Patologías Mentales (y Práctico 5)
          { autor: 'Daneri, F. y Muzio, R. N.', titulo: 'Estudio de las Bases Neurobiológicas de algunas Patologías Cerebrales (Práctico 5)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 8 · Bases Neurales de Algunas Patologías Mentales' },
          { autor: 'Rosenzweig, M. R. y Leiman, A. I.', titulo: 'Psicología Fisiológica (2ª ed., Cap. 15)', editorial: 'McGraw-Hill', año: '1992', tipo: 'Obligatoria', unidad: 'Tema 8 · Bases Neurales de Algunas Patologías Mentales' },
          { autor: 'Kalin, N. H.', titulo: 'Neurobiología del miedo (pp. 56–63)', editorial: 'Investigación y Ciencia, 202', año: '1993', tipo: 'Obligatoria', unidad: 'Tema 8 · Bases Neurales de Algunas Patologías Mentales' },
          { autor: 'Rapoport, J. L.', titulo: 'Biología de las obsesiones y las compulsiones (pp. 64–71)', editorial: 'Investigación y Ciencia, 152(5)', año: '1989', tipo: 'Obligatoria', unidad: 'Tema 8 · Bases Neurales de Algunas Patologías Mentales' },

          // Tema 9: Toma de Decisiones (y Práctico 9)
          { autor: 'Pompilio, L.', titulo: 'Nuevos avances en el estudio de Toma de Decisiones: del Humano al Insecto', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Squillace, M.', titulo: 'La influencia de los heurísticos en la toma de decisiones (Práctico 9)', editorial: 'Apunte de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Tversky, A. y Kahneman, D.', titulo: 'Judgment under uncertainty: Heuristics and biases (pp. 1124–1131)', editorial: 'Science, 185', año: '1974', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Kahneman, D.', titulo: 'Maps of bounded rationality: A perspective on intuitive judgment and choice (Prize Lecture)', editorial: 'Princeton University', año: '2002', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Pompilio, L., Kacelnik, A. y Behmer, S.', titulo: 'State-dependent learned valuation drives choice in an invertebrate (pp. 1613–1615)', editorial: 'Science, 311(5767)', año: '2006', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Kacelnik, A., Schuck-Paim, C. y Pompilio, L.', titulo: 'Inconsistency in animal and human choice (en C. Egel y L. Daston, eds., Is there Value in Inconsistency?, pp. 379–397)', editorial: 'Nomos Publishers', año: '2006', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Ariely, D.', titulo: 'Las trampas del deseo. Cómo controlar los impulsos irracionales que nos llevan al error', editorial: 'Ariel', año: '2008', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },
          { autor: 'Gigerenzer, G.', titulo: 'Decisiones instintivas. La inteligencia del inconsciente', editorial: 'Ariel', año: '2008', tipo: 'Obligatoria', unidad: 'Tema 9 · Toma de Decisiones' },

          // Tema 10: Aprendizaje y Memoria
          { autor: 'Rosenzweig, M. R. y Leiman, A. I.', titulo: 'Psicología Fisiológica (2ª ed., Caps. 16 y 17)', editorial: 'McGraw-Hill', año: '1992', tipo: 'Obligatoria', unidad: 'Tema 10 · Aprendizaje y Memoria' },
          { autor: 'Bridgeman, B.', titulo: 'Biología del Comportamiento y de la Mente (Cap. 11: La Memoria)', editorial: 'Alianza Editorial', año: '1991', tipo: 'Obligatoria', unidad: 'Tema 10 · Aprendizaje y Memoria' },
          { autor: 'Mishkin, M. y Appenzeller, T.', titulo: 'Anatomía de la memoria (pp. 15–25)', editorial: 'Investigación y Ciencia, 131', año: '1987', tipo: 'Obligatoria', unidad: 'Tema 10 · Aprendizaje y Memoria' },
          { autor: 'Olds, J. y Milner, P.', titulo: 'Positive reinforcement produced by electrical stimulation of septal area and other regions of rat brain (pp. 419–427)', editorial: 'Journal of Comparative and Physiological Psychology, 47', año: '1954', tipo: 'Obligatoria', unidad: 'Tema 10 · Aprendizaje y Memoria' },
          { autor: 'Daneri, M. F., Casanave, E. y Muzio, R. N.', titulo: 'Control of spatial orientation in terrestrial toads (Rhinella arenarum)', editorial: 'Journal of Comparative Psychology', año: '2011', tipo: 'Obligatoria', unidad: 'Tema 10 · Aprendizaje y Memoria' },
          { autor: 'Muzio, R. N., Pistone Creydt, V., Iurman, M., Rinaldi, M., Sirani, B. y Papini, M. R.', titulo: 'Incentive or Habit Learning in Amphibians?', editorial: 'PLoS One, 6(11)', año: '2011', tipo: 'Obligatoria', unidad: 'Tema 10 · Aprendizaje y Memoria' },

          // Complementaria destacada (de la bibliografía orientativa del programa)
          { autor: 'Alcock, J.', titulo: 'Animal Behavior: An Evolutionary Approach (5th Ed.)', editorial: 'Sinauer Associates', año: '1993', tipo: 'Complementaria' },
          { autor: 'Carlson, N. R.', titulo: 'Physiology of Behavior (5th Ed.)', editorial: 'Allyn & Bacon', año: '1994', tipo: 'Complementaria' },
          { autor: 'Kalat, J. W.', titulo: 'Biological Psychology (5th Ed.)', editorial: 'Brooks/Cole', año: '1995', tipo: 'Complementaria' },
          { autor: 'Gazzaniga, M.', titulo: 'The Cognitive Neurosciences', editorial: 'MIT Press', año: '1995', tipo: 'Complementaria' },
          { autor: 'Gould, S. J.', titulo: 'Ontogeny and Phylogeny', editorial: 'Harvard University Press', año: '1977', tipo: 'Complementaria' },
          { autor: 'Gottlieb, G.', titulo: 'Individual Development and Evolution: The Genesis of Novel Behavior', editorial: 'Oxford University Press', año: '1992', tipo: 'Complementaria' },
          { autor: 'Lorenz, K.', titulo: 'Sobre la agresión: El pretendido mal (7ª ed.)', editorial: 'Siglo XXI', año: '1978', tipo: 'Complementaria' },
          { autor: 'Wilson, E.', titulo: 'Sociobiología: La nueva síntesis (Cap. 11: Agresión)', editorial: 'Omega', año: '1980', tipo: 'Complementaria' },
          { autor: 'Pinker, S.', titulo: 'The Language Instinct (Cap. The Big Bang)', editorial: 'Morrow', año: '1994', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 6. Problemas Filosóficos en Psicología (Cód. 096)
  {
    id: 'problemas-filosoficos',
    nombre: 'Problemas Filosóficos en Psicología',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['CBC'],
    descripcion: 'Asignatura electiva introductoria del Ciclo de Formación General que recorre los principales desarrollos de la historia de la filosofía vinculados con la psicología, tomando como eje central el discernimiento de la noción de sujeto. Sienta bases conceptuales para disciplinas afines como Ética, Metodología, Epistemología, Psicoanálisis y Psicopatología al examinar el problema del sujeto en relación con el lenguaje, el conocimiento y la filosofía práctica.',
    objetivos: [
      'Familiarizarse con la lectura directa e interpretación rigurosa de textos filosóficos clásicos y contemporáneos utilizando el léxico disciplinar adecuado.',
      'Comprender los principales lineamientos de la filosofía antigua, moderna y contemporánea en torno al sujeto, el ser, el conocimiento y la ética.',
      'Establecer nexos críticos entre los aportes filosóficos estudiados y sus correlaciones en psicología (psicoanálisis, psicopatología, epistemología y clínica).',
      'Desarrollar y argumentar en términos propios conceptos filosóficos integrándolos en un análisis conceptual y reflexivo.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 096)',
        titular: 'Fabián Allegro',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=96&anio=2026&cuatrimestre=2',
        enfoque: 'Organiza el recorrido filosófico en cuatro módulos centrados en la historia y la problematización del concepto de sujeto en relación con el lenguaje, la verdad, el saber y las pasiones. El Módulo I rastrea los antecedentes antiguos en Heráclito, Parménides, Gorgias, Sócrates, Platón y Aristóteles (ser, devenir, pharmákon, caverna, ousia, eros, philia y eudaimonía). El Módulo II estudia la constitución moderna del sujeto y el conocimiento racional desde Bacon y el cogito cartesiano hasta el paralelismo y el deseo en Spinoza y el empirismo de Locke y Hume. El Módulo III examina el giro copernicano y el sujeto trascendental en Kant frente al idealismo hegeliano (autoconciencia, dialéctica del señor y la servidumbre, conciencia infeliz) y sus lecturas por Kojève, Marx y Lacan. El Módulo IV aborda el cuestionamiento contemporáneo del sujeto clásico a través de Nietzsche (nihilismo y genealogía), Foucault (hermenéutica del sujeto y cura sui), Vattimo (posmodernidad) y Lacan (sujeto del deseo y ciencia y verdad). Se dicta en ambos cuatrimestres con 2 hs semanales de teóricos expositivos y 2 hs semanales de trabajos prácticos de lectura directa en profundidad (con apoyo del Campus Virtual), e incorpora como actividad optativa Prácticas Hospitalarias (2 hs semanales luego del primer parcial en hospitales polivalentes de CABA) para analizar la "clínica de la escucha" frente a la "clínica de la mirada" y el discurso bioético y biopolítico.',
        evaluacion: 'Se evalúa con 2 exámenes parciales escritos —uno domiciliario y otro presencial en la Facultad de Psicología— (en las semanas 7 y 14, con recuperatorio por inasistencia justificada en semana 8 y recuperatorio por aplazo en semana 15) junto con evaluación continua de la participación y asistencia. Promoción sin examen final (PSE): mínimo 75% de asistencia a teóricos y prácticos + aprobación de ambos parciales con calificación igual o superior a 7 (siete) puntos en cada uno + cumplimiento de actividades pedagógicas. Promoción con examen final: mínimo 75% de asistencia a teóricos y prácticos + ambos parciales aprobados entre 4 y 6 puntos + examen final oral aprobado con mínimo 4 puntos. Condición de alumno libre: examen escrito presencial sobre todo el programa vigente aprobado con mínimo 4 puntos, seguido de examen oral aprobado también con mínimo 4 puntos.',
        bibliografia: [
          // Módulo I: Antecedentes de la problemática del sujeto: el problema del ser, la palabra y el conocimiento en la antigüedad
          { autor: 'Parménides', titulo: 'Poema (en Los filósofos presocráticos I, pp. 402–443)', editorial: 'Gredos', año: '1978', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },
          { autor: 'Heráclito', titulo: 'Fragmentos (en Los filósofos presocráticos I, pp. 347–355)', editorial: 'Gredos', año: '1978', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },
          { autor: 'Gorgias', titulo: 'Sobre lo que no es o sobre la naturaleza (en Sofistas, pp. 174–191)', editorial: 'Gredos', año: '1996', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },
          { autor: 'Platón', titulo: 'La república (selecciones: 479a–b; 509d–511e; 514a–521b; Cap. X, crítica de la tragedia)', editorial: 'Gredos', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },
          { autor: 'Platón', titulo: 'Fedón (en Diálogos, 73c–78c; 100a–103e)', editorial: 'Gredos', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },
          { autor: 'Aristóteles', titulo: 'Metafísica (Libros I y IV, selección)', editorial: 'Gredos', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },
          { autor: 'Aristóteles', titulo: 'Ética a Nicómaco (Caps. I, III y X, selección)', editorial: 'Gredos', año: '2000', tipo: 'Obligatoria', unidad: 'Módulo I · Antecedentes en la antigüedad: ser, palabra y conocimiento' },

          // Módulo II: La constitución del sujeto en la modernidad
          { autor: 'Bacon, F.', titulo: 'Novum organum (original de 1620)', editorial: 'Losada', año: '2003', tipo: 'Obligatoria', unidad: 'Módulo II · La constitución del sujeto en la modernidad' },
          { autor: 'Descartes, R.', titulo: 'Discurso del método (Partes I y II, en Obras; original de 1637)', editorial: 'Espasa-Calpe', año: '1970', tipo: 'Obligatoria', unidad: 'Módulo II · La constitución del sujeto en la modernidad' },
          { autor: 'Descartes, R.', titulo: 'Meditaciones metafísicas (en Obras; original de 1641)', editorial: 'Espasa-Calpe', año: '1970', tipo: 'Obligatoria', unidad: 'Módulo II · La constitución del sujeto en la modernidad' },
          { autor: 'Spinoza, B.', titulo: 'Ética demostrada al modo geométrico (Libros I y III, props. 9 y 11; original de 1677)', editorial: 'Alianza', año: '1980', tipo: 'Obligatoria', unidad: 'Módulo II · La constitución del sujeto en la modernidad' },
          { autor: 'Hume, D.', titulo: 'Tratado de la naturaleza humana (Introducción y Partes I–IV; original de 1740)', editorial: 'Paidós', año: '1974', tipo: 'Obligatoria', unidad: 'Módulo II · La constitución del sujeto en la modernidad' },
          { autor: 'Locke, J.', titulo: 'Ensayo sobre el entendimiento humano (Libro II, Caps. I–IV; original de 1690)', editorial: 'Fondo de Cultura Económica', año: '1999', tipo: 'Obligatoria', unidad: 'Módulo II · La constitución del sujeto en la modernidad' },

          // Módulo III: El sujeto trascendental y el sujeto del idealismo
          { autor: 'Hegel, G. W. F.', titulo: 'Fenomenología del espíritu (Prólogo; "Independencia y sujeción de la autoconciencia: señorío y servidumbre"; original de 1807)', editorial: 'Fondo de Cultura Económica', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo III · El sujeto trascendental y el sujeto del idealismo' },
          { autor: 'Kant, I.', titulo: 'Crítica de la razón pura (Prólogos de 1781 y 1787, Introducción, Estética trascendental y Analítica de los conceptos hasta §14; original de 1787)', editorial: 'Colihue', año: '2009', tipo: 'Obligatoria', unidad: 'Módulo III · El sujeto trascendental y el sujeto del idealismo' },
          { autor: 'Kojève, A.', titulo: 'La dialéctica del amo y del esclavo en Hegel', editorial: 'La Pléyade', año: '1971', tipo: 'Obligatoria', unidad: 'Módulo III · El sujeto trascendental y el sujeto del idealismo' },
          { autor: 'Lacan, J.', titulo: 'Respuesta al comentario de Jean Hyppolite sobre la Verneinung de Freud (en Escritos 1; original de 1956)', editorial: 'Siglo XXI', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo III · El sujeto trascendental y el sujeto del idealismo' },
          { autor: 'Marx, K.', titulo: 'El capital (Tomo I, Libro I, Cap. 5; original de 1867)', editorial: 'Siglo XXI', año: '1996', tipo: 'Obligatoria', unidad: 'Módulo III · El sujeto trascendental y el sujeto del idealismo' },
          { autor: 'Marx, K.', titulo: 'El trabajo alienado (en Manuscritos económico-filosóficos de 1844)', editorial: 'Colihue', año: '2010', tipo: 'Obligatoria', unidad: 'Módulo III · El sujeto trascendental y el sujeto del idealismo' },

          // Módulo IV: La problemática del sujeto según la perspectiva contemporánea
          { autor: 'Foucault, M.', titulo: 'La hermenéutica del sujeto (p. 467 y ss.; curso original de 1982)', editorial: 'Fondo de Cultura Económica', año: '2002', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Lacan, J.', titulo: 'La ciencia y la verdad (en Escritos 2; original de 1965)', editorial: 'Siglo XXI', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Lacan, J.', titulo: 'Subversión del sujeto y dialéctica del deseo en el inconsciente freudiano (en Escritos 2; original de 1960)', editorial: 'Siglo XXI', año: '1985', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Nietzsche, F.', titulo: 'Así habló Zaratustra (pp. 67–72; original de 1885)', editorial: 'Alianza', año: '1972', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Nietzsche, F.', titulo: 'El crepúsculo de los ídolos (pp. 51–52; original de 1889)', editorial: 'Alianza', año: '1973', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Nietzsche, F.', titulo: 'La genealogía de la moral (original de 1887)', editorial: 'Alianza', año: '1984', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Nietzsche, F.', titulo: 'Sobre verdad y mentira en sentido extramoral (en Discurso y realidad, p. 75; original de 1873)', editorial: 'Universidad de Tucumán', año: '1987', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Nietzsche, F.', titulo: 'La gaya ciencia (original de 1882)', editorial: 'Akal', año: '2001', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },
          { autor: 'Vattimo, G.', titulo: 'El fin de la modernidad', editorial: 'Gedisa', año: '1986', tipo: 'Obligatoria', unidad: 'Módulo IV · La problemática del sujeto según la perspectiva contemporánea' },

          // Complementaria destacada (Bibliografía Ampliatoria General y Prácticas Hospitalarias Optativas)
          { autor: 'Carpio, A.', titulo: 'Principios de filosofía: Una introducción a su problemática', editorial: 'Glauco', año: '1987', tipo: 'Complementaria' },
          { autor: 'Deleuze, G.', titulo: 'Spinoza: Filosofía práctica', editorial: 'Tusquets', año: '2001', tipo: 'Complementaria' },
          { autor: 'Derrida, J.', titulo: 'Freud y la escena de la escritura (en La escritura y la diferencia)', editorial: 'Anthropos', año: '1989', tipo: 'Complementaria' },
          { autor: 'Foucault, M.', titulo: 'El nacimiento de la clínica (pp. 97–154 · Prácticas hospitalarias optativas)', editorial: 'Siglo XXI', año: '1986', tipo: 'Complementaria' },
          { autor: 'Habermas, J.', titulo: 'El discurso filosófico de la modernidad', editorial: 'Taurus', año: '1989', tipo: 'Complementaria' },
          { autor: 'Hadot, P.', titulo: '¿Qué es la filosofía antigua?', editorial: 'Fondo de Cultura Económica', año: '1998', tipo: 'Complementaria' },
          { autor: 'Horkheimer, M. y Adorno, T.', titulo: 'Dialéctica del iluminismo', editorial: 'Sudamericana', año: '1987', tipo: 'Complementaria' },
          { autor: 'Kuhn, T.', titulo: 'La estructura de las revoluciones científicas', editorial: 'Fondo de Cultura Económica', año: '1971', tipo: 'Complementaria' },
          { autor: 'Sartre, J.-P.', titulo: 'El ser y la nada', editorial: 'Alianza', año: '1989', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 1. Psicopatología Infanto Juvenil (Cód. 102)
  {
    id: 'psicopatologia-infanto-juvenil',
    nombre: 'Psicopatología Infanto Juvenil',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['Psicopatología'],
    descripcion:
      'Materia electiva del Ciclo de Formación General dedicada al estudio psicoanalítico de los momentos originarios de la constitución subjetiva y las diversas manifestaciones psicopatológicas en la infancia, la niñez y la adolescencia. Sostiene una tensión fecunda entre el diagnóstico psicopatológico y el diagnóstico en salud, abordando desde el paradigma de la complejidad cuadros como el autismo infantil, las psicosis, las patologías del borde, las neurosis infantiles, las depresiones, la tendencia antisocial y las problemáticas contemporáneas.',
    objetivos: [
      'Conocer y valorar los aportes de la teoría psicoanalítica de la salud y la enfermedad para comprender los fenómenos psicopatológicos y procesos psíquicos de la infancia, la niñez y la adolescencia.',
      'Adquirir instrumentos conceptuales y técnicos para el diagnóstico diferencial y el diagnóstico en salud, evitando el encasillamiento clasificatorio y la patologización o medicalización de la infancia.',
      'Promover la detección precoz y las intervenciones preventivas que eviten la cristalización de trastornos y síntomas en subjetividades en vías de estructuración.',
      'Desarrollar sensibilidad clínica frente a la articulación entre lo singular, lo mítico familiar transgeneracional y las condiciones sociohistóricas y problemáticas actuales (abusos sexuales, diversidades, violencias, exclusión).',
      'Integrar la producción clínica y teórica local e internacional sobre psicopatología infanto-juvenil, identificando la relación entre el tipo clínico y la singularidad del caso por caso.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 102)',
        titular: 'Paul Douglas Yorston',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=102&anio=2026&cuatrimestre=2',
        enfoque:
          'Orientación psicoanalítica basada en el paradigma de la complejidad (E. Morin) y una «psicopatología de la diferencia» que se opone a los criterios meramente clasificatorios y a la medicalización de la infancia (sobrediagnósticos de ADD/ADHD, Asperger, diversidades sexuales). Concibe un aparato psíquico abierto a la transformación y a la neogénesis (S. Bleichmar, L. Hornstein), donde el sujeto se constituye en dialéctica con el deseo parental, el mito familiar y lo transgeneracional, integrando los aportes de D. W. Winnicott, P. Aulagnier (escritura originaria del cuerpo, pictogramas, teorización flotante), F. Tustin (barreras y objetos autistas de sensación), R. y M. Punta Rodulfo, P. Gutton, A. Green, S. Lebovici, R. Misès y J. de Ajuriaguerra. Recorre catorce unidades que abarcan desde lo traumático, el autismo, las psicosis, los trastornos narcisistas no psicóticos y las neurosis infantiles (angustia, fobia, histeria, obsesión) hasta las depresiones, la adolescencia, la tendencia antisocial, las adicciones y las problemáticas contemporáneas (abuso sexual infantil, violencias, bullying, diversidades sexuales). Se dicta en el 2° cuatrimestre con teóricos semanales (en dos bandas horarias) y prácticos semanales obligatorios en Facultad, además de espacios optativos muy valorados: Prácticos en Hospital (hasta 8 encuentros presenciales o virtuales en Hospital Gutiérrez, Garrahan, Italiano, IREP, Maternidad Sardá, AyFAN, Centro Ulloa y Secretaría de Niñez) o Talleres equivalentes, un Ateneo Clínico nocturno con equipos comunitarios y una Jornada Anual.',
        evaluacion:
          'Dos evaluaciones escritas obligatorias: 1° evaluación consistente en un parcial escrito con preguntas; 2° evaluación compuesta por dos partes: un parcial escrito presencial individual con preguntas y un informe individual domiciliario de articulación teórico-clínica sobre materiales provistos por la cátedra. Promoción Sin Examen Final: 75% de asistencia a las actividades obligatorias (teórico semanal y prácticos en Facultad) y nota mínima de 7 (siete) en cada una de las evaluaciones. Promoción Con Examen Final: 75% de asistencia a las actividades obligatorias y calificación mínima de 4 (cuatro) en ambas evaluaciones.',
        bibliografia: [
          // Unidad I: Introducción a la psicopatología infanto-juvenil
          { autor: 'Ajuriaguerra, J. de y Marcelli, D.', titulo: 'Principales fuentes teóricas de la paidopsiquiatría clínica (en Manual de psicopatología del niño, 2ª ed. rev., pp. 8–44)', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Ajuriaguerra, J. de y Marcelli, D.', titulo: 'Lo normal y lo patológico (en Manual de psicopatología del niño, 2ª ed. rev., pp. 45–59)', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Kreisler, L.', titulo: 'Pediatría y psiquiatría infantil: el niño enfermo (en Lebovici, Diatkine y Soulé, Eds., Tratado de psiquiatría del niño y del adolescente, Tomo I, pp. 343–355)', editorial: 'Biblioteca Nueva', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Lebovici, S. y Soulé, M.', titulo: 'La aportación de los psicoanalistas a la psiquiatría del niño (en El conocimiento del niño a través del psicoanálisis, Tomo I, pp. 249–272)', editorial: 'Siglo XXI', año: '1973', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Lebovici, S.', titulo: 'Psiquiatría general y psiquiatría del niño y del adolescente (en Tratado de psiquiatría del niño y del adolescente, Tomo I, pp. 21–27)', editorial: 'Biblioteca Nueva', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Lebovici, S.', titulo: 'Psiquiatría infantil y psicoanálisis (en Tratado de psiquiatría del niño y del adolescente, Tomo I, pp. 29–37)', editorial: 'Biblioteca Nueva', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Misès, R.', titulo: 'Clasificación francesa de los problemas mentales del niño y del adolescente (pp. 105–197)', editorial: 'Cuadernos de Psiquiatría y Psicoterapia Infantil · SEPYPNA, 10', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Morin, E.', titulo: 'La noción de sujeto (en D. Fried Schnitman, Ed., Nuevos paradigmas, cultura y subjetividad)', editorial: 'Paidós', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Morin, E.', titulo: 'Introducción al pensamiento complejo', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Punta Rodulfo, M.', titulo: 'La dimensión iatrogénica del diagnóstico (en La clínica del niño y su interior: un estudio en detalle, pp. 91–94)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Acerca de la especificidad de la psicopatología infanto-juvenil. Diagnóstico diferencial–Diagnóstico de la diferencia (en Bocetos psicopatológicos, pp. 23–51)', editorial: 'Paidós', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Rodulfo, R.', titulo: 'Los niños del psicoanálisis y la necesidad de una revisión de su estatuto (en El psicoanálisis de nuevo, pp. 315–326)', editorial: 'Eudeba', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },
          { autor: 'Winnicott, D. W.', titulo: 'Proveer para el niño en la salud y en las crisis (en El proceso de maduración en el niño, pp. 75–85)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad I · Introducción a la psicopatología infanto-juvenil' },

          // Unidad II: Conceptos de la psicopatología infanto-juvenil
          { autor: 'Bleichmar, S.', titulo: 'El concepto de infancia en psicoanálisis (Cap. V en La fundación de lo inconciente, pp. 177–216)', editorial: 'Amorrortu', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },
          { autor: 'Diatkine, R.', titulo: 'Introducción a la teoría psicoanalítica de la psicopatología del niño y del adolescente (en Tratado de psiquiatría del niño y del adolescente, Tomo III, pp. 103–162)', editorial: 'Biblioteca Nueva', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },
          { autor: 'Hornstein, L.', titulo: 'Subjetividad y subjetivación (en Las encrucijadas actuales del psicoanálisis, pp. 27–60)', editorial: 'Fondo de Cultura Económica', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },
          { autor: 'Winnicott, D. W.', titulo: 'Clasificación: ¿Existe una aportación psicoanalítica a la clasificación psiquiátrica? (en El proceso de maduración en el niño, pp. 149–167)', editorial: 'Laia', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },
          { autor: 'Winnicott, D. W.', titulo: 'El trastorno psiquiátrico en términos de los procesos infantiles de maduración (en El proceso de maduración en el niño, pp. 281–296)', editorial: 'Laia', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },
          { autor: 'Winnicott, D. W.', titulo: 'Los casos de enfermedad mental (en El proceso de maduración en el niño, pp. 265–280)', editorial: 'Laia', año: '1975', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },
          { autor: 'Winnicott, D. W.', titulo: 'Integración (en La naturaleza humana, pp. 165–172)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad II · Conceptos de la psicopatología infanto-juvenil' },

          // Unidad III: Lo traumático
          { autor: 'Benyakar, M.', titulo: 'La vivencia traumática. Vicisitudes en la clínica psicoanalítica (en Lo traumático: clínica y paradoja)', editorial: 'Biblos', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad III · Lo traumático' },
          { autor: 'Fernández, J. C.', titulo: 'Piel de asno, en búsqueda del compromiso no asumido', editorial: 'Actualidad Psicológica, N° 299', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad III · Lo traumático' },
          { autor: 'Fernández, J. C.', titulo: 'Bárbaros que les habremos hecho a los niños', editorial: 'Actualidad Psicológica', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad III · Lo traumático' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Los dos planos del traumatismo temprano (en La clínica del niño y su interior, pp. 171–186)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad III · Lo traumático' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Desde la salud hacia lo psicopatológico', editorial: 'Ficha de Cátedra · UBA', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad III · Lo traumático' },
          { autor: 'Rodulfo, R.', titulo: 'Intermezzo de la resiliencia (en Futuro porvenir. Ensayos sobre la actitud psicoanalítica en la clínica de la niñez y adolescencia, pp. 199–200)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad III · Lo traumático' },

          // Unidad IV: La problemática del autismo
          { autor: 'Punta Rodulfo, M.', titulo: 'Objetos y figuras autistas en el niño (en La clínica del niño y su interior, pp. 135–167)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad IV · La problemática del autismo' },
          { autor: 'Rodulfo, R.', titulo: 'La vivencia de satisfacción y la patología grave temprana (en Estudios clínicos, pp. 235–246)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad IV · La problemática del autismo' },
          { autor: 'Rodulfo, R.', titulo: 'Omnipotencia (en Trabajos de la lectura, lecturas de la violencia: lo creativo-lo destructivo en el pensamiento de Winnicott, pp. 37–56)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad IV · La problemática del autismo' },
          { autor: 'Rodulfo, R.', titulo: 'Nada (en Trabajos de la lectura, lecturas de la violencia: lo creativo-lo destructivo en el pensamiento de Winnicott, pp. 57–72)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad IV · La problemática del autismo' },
          { autor: 'Tustin, F.', titulo: 'Capítulos 5, 7 y 8 (en Barreras autistas en pacientes neuróticos)', editorial: 'Amorrortu', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad IV · La problemática del autismo' },
          { autor: 'Tustin, F.', titulo: 'Capítulos 1 y 2 (en El cascarón protector en niños y adultos)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad IV · La problemática del autismo' },

          // Unidad V: La problemática de las psicosis
          { autor: 'Aulagnier, P.', titulo: 'A modo de conclusión: Las tres pruebas que el pensamiento delirante remodela (en La violencia de la interpretación, pp. 303–313)', editorial: 'Amorrortu', año: '1977', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Aulagnier, P.', titulo: 'Acerca de la esquizofrenia: Potencialidad psicótica y pensamiento delirante primario (en La violencia de la interpretación, pp. 189–247)', editorial: 'Amorrortu', año: '1977', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Bleichmar, S.', titulo: 'Clínica psicoanalítica y neogénesis', editorial: 'Amorrortu', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Ajuriaguerra, J. de y Marcelli, D.', titulo: 'Psicosis infantiles (en Manual de psicopatología del niño, 2ª ed. rev., pp. 247–277)', editorial: 'Masson', año: '1982', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Golse, B.', titulo: 'Sobre lo que no podemos ceder (Dossier 2013)', editorial: 'Controversias en Psicoanálisis de Niños y Adolescentes', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Lebovici, S., Diatkine, R. y Soulé, M.', titulo: 'Tomo III, Cap. XIX (en Tratado de psiquiatría del niño y del adolescente, pp. 245–291)', editorial: 'Biblioteca Nueva', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Muiña, D.', titulo: 'Psicosis en la infancia, en la niñez y en la pubertad', editorial: 'Ficha de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Punta Rodulfo, M.', titulo: 'La desestimación de lo corporal (en La clínica del niño y su interior, pp. 115–120)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Tustin, F.', titulo: 'Lo que es y lo que no es autismo (en El cascarón protector en niños y adultos)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },
          { autor: 'Tustin, F.', titulo: 'Capítulos 5, 7 y 8 (en El cascarón protector en niños y adultos)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad V · La problemática de las psicosis' },

          // Unidad VI: Los cuadros limítrofes en la infancia
          { autor: 'Ajuriaguerra, J. de y Marcelli, D.', titulo: 'En las fronteras de la nosografía (en Manual de psicopatología del niño, pp. 331–347)', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Cena, M. y Waserman, M.', titulo: 'Niños de difícil diagnóstico', editorial: 'Diarios Clínicos, N° 2', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Green, A.', titulo: 'Génesis y situación de los estados fronterizos (en Los estados fronterizos, pp. 27–59)', editorial: 'Nueva Visión', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Misès, R.', titulo: 'Actualidad de las patologías límites en el niño (pp. 5–21)', editorial: 'Cuadernos de Psiquiatría y Psicoterapia del Niño y del Adolescente · SEPYPNA, 30', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Misès, R.', titulo: 'Disarmonías evolutivas, patologías límites y trastornos de aprendizaje (pp. 59–76)', editorial: 'Cuadernos de Psiquiatría y Psicoterapia del Niño y del Adolescente · SEPYPNA, 11–12', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Capítulo 6 (en La clínica del niño y su interior, pp. 107–114)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Capítulos 2 y 13 (en R. Rodulfo, Ed., Trastornos narcisistas no psicóticos, pp. 53–64 y 325–340)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Punta Rodulfo, M.', titulo: 'El ADD-ADHD como caso testigo de la patologización de la diferencia (en L. Benasayag, Ed., ADDH: Niños con déficit de atención e hiperactividad)', editorial: 'Nueva Visión', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Rodulfo, R.', titulo: 'El niño del trastorno (en Trastornos narcisistas no psicóticos, pp. 17–52)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Rodulfo, R.', titulo: 'Las neurosis y las formaciones de lo transicional: el modelo freudiano de síntoma y la necesidad de su revisión en el campo de la niñez y la adolescencia (en M. Rodulfo y N. González, Eds., La problemática del síntoma, pp. 43–86)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Schlemenson, S.', titulo: 'Capítulos 1, 4 y 10 (en El placer de criar, la riqueza de pensar)', editorial: 'Noveduc', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Schlemenson, S.', titulo: 'Capítulos 1 y 7 (en Subjetividad y lenguaje en la clínica psicopedagógica)', editorial: 'Paidós', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Tustin, F.', titulo: 'Situaciones susceptibles de ocasionar autismo psicógeno (en Barreras autistas en pacientes neuróticos, pp. 103–111)', editorial: 'Amorrortu', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Waserman, M.', titulo: 'Capítulos 7 y 9 (en Aproximaciones psicoanalíticas al juego y al aprendizaje)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Winnicott, D. W.', titulo: 'La psicoterapia de los trastornos del carácter (en El proceso de maduración en el niño, pp. 247–263)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },
          { autor: 'Winnicott, D. W.', titulo: 'La tendencia antisocial (en Deprivación y delincuencia, 2ª ed., pp. 144–146)', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad VI · Los cuadros limítrofes en la infancia' },

          // Unidad VII: Las neurosis infantiles
          { autor: 'Ajuriaguerra, J. de y Marcelli, D.', titulo: 'Trastornos y organizaciones de apariencia neurótica (en Manual de psicopatología del niño, pp. 278–302)', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Bleichmar, S.', titulo: 'Hacia una teoría traumática de las neurosis. Correlaciones entre la estructura edípica, partida y la historia significante (en La fundación de lo inconsciente, pp. 217–254)', editorial: 'Amorrortu', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Ciordia, M. A.', titulo: 'El jinete debe cabalgar en el caballo, no ser arrastrado por él: un aporte al estudio de los TOC', editorial: 'Ficha de Cátedra · UBA', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Rodríguez, M.', titulo: 'Acerca de la génesis de algunos mecanismos obsesivos en un niño de 4 años (en M. Rodulfo y N. González, Eds., La problemática del síntoma, pp. 153–169)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'La neurosis infantil desde la perspectiva genética y la neurosis de angustia (en Síntomas en los niños: neurosis infantil y neurosis de angustia, pp. 321–339)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'Síntomas de angustia y neurosis infantil desde la lucha entre las pulsiones de vida y las pulsiones de muerte (en Síntomas en los niños, pp. 339–349)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'La neurosis infantil a partir de la función materna y el factor ambiental y la neurosis de angustia (en Síntomas en los niños, pp. 349–365)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'La neurosis infantil desde la psicopatología infantil a partir del funcionamiento psíquico y la neurosis de angustia (en Síntomas en los niños, pp. 365–417)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'La neurosis infantil a partir del deseo del Otro y la estructura parental y la neurosis de angustia (en Síntomas en los niños, pp. 417–450)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'Trastorno y síntoma a partir de los tiempos de constitución del psiquismo desde una perspectiva histórico-estructural y la neurosis de angustia (en Síntomas en los niños, pp. 461–481)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Tkach, C. E.', titulo: 'Conclusiones (en Síntomas en los niños: neurosis infantil y neurosis de angustia, pp. 497–517)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Winnicott, D. W.', titulo: 'Pediatría y neurosis infantil (en Escritos de pediatría y psicoanálisis, pp. 417–424)', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },
          { autor: 'Winnicott, D. W.', titulo: 'Psiconeurosis en la niñez (en Exploraciones psicoanalíticas I, pp. 84–93)', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad VII · Las neurosis infantiles' },

          // Unidad VIII: Depresión y duelo
          { autor: 'Fernández Coronado, C.', titulo: 'Crónica de una depresión temprana (en R. Rodulfo, Ed., Pagar de más, pp. 21–49)', editorial: 'Nueva Visión', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },
          { autor: 'Gutton, P.', titulo: 'Introducción y Fractura de la historia (en Lo puberal, pp. 9–17 y 235–332)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },
          { autor: 'Pelento, M.', titulo: 'Duelos de la infancia (en Diarios Clínicos 6)', editorial: 'Lugar Editorial', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Los agujeros del cuerpo y su dibujo (en El niño del dibujo)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Las depresiones tempranas: estudio clínico sobre una anorexia del segundo semestre', editorial: 'Ficha de Cátedra · UBA', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },
          { autor: 'Rodulfo, R.', titulo: 'La clínica del rostro y el ataque depresivo / El mito primordial del depresivo (en Estudios clínicos, pp. 79–109)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },
          { autor: 'Rodulfo, R.', titulo: 'No comunicarse, La capacidad para estar solo y No presencia (en Trabajos de la lectura, lecturas de la violencia, pp. 27–36 y 165–198)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad VIII · Depresión y duelo' },

          // Unidad IX: Fobia
          { autor: 'Muiña, D. y Yellati, C.', titulo: 'La vacilación en las fobias: entre la quietud y el deseo (en M. Rodulfo y N. González, Eds., La problemática del síntoma, pp. 153–169)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Un estudio de la inhibición (en La clínica del niño y su interior, pp. 227–252)', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Punta Rodulfo, M.', titulo: 'Dietantes y anoréxicas (en M. C. Rother Hornstein, Ed., Adolescencias: trayectorias turbulentas, pp. 197–209)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Rodríguez, B. M.', titulo: 'Las fobias', editorial: 'Actualidad Psicológica, N° 334', año: '2005', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Punta Rodulfo, M.', titulo: 'El trabajo de los dibujos en una cura psicoanalítica (en El niño del dibujo, 5ª ed., pp. 110–126)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Rodulfo, R.', titulo: 'De las fobias universales a la función universal de la fobia (en Estudios clínicos, pp. 59–78)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Rodulfo, R.', titulo: 'El territorio de las fobias alimentarias (en El psicoanálisis de nuevo, pp. 137–145)', editorial: 'Eudeba', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Rodulfo, R.', titulo: 'Estar solo/quedarse solo (en Futuro porvenir, pp. 193–198)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Rodulfo, R.', titulo: 'Del estadio del espejo al estudio del espejo (en Futuro porvenir, pp. 231–244)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },
          { autor: 'Tomei, F.', titulo: 'Marina y las puertas del deseo (en M. Rodulfo y N. González, Eds., La problemática del síntoma, pp. 205–230)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad IX · Fobia' },

          // Unidad X: Histeria
          { autor: 'Benjamin, J.', titulo: 'Capítulo 2 (en Sujetos iguales, objetos de amor)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad X · Histeria' },
          { autor: 'Dio Bleichmar, E.', titulo: 'Introducción, Capítulos 3, 4 y 5 (en El feminismo espontáneo de la histérica, pp. 81–114)', editorial: 'Adotraf', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad X · Histeria' },
          { autor: 'Fernández, A. M. y Giberti, E.', titulo: 'La mujer y la violencia invisible', editorial: 'Sudamericana', año: '1989', tipo: 'Obligatoria', unidad: 'Unidad X · Histeria' },
          { autor: 'Rodulfo, R.', titulo: 'El estatuto psicológico de la femineidad en el psicoanálisis tradicional (en Futuro porvenir, pp. 83–103)', editorial: 'Noveduc', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad X · Histeria' },
          { autor: 'Volnovich, J. C.', titulo: 'Las inclusiones múltiples del psicoanálisis y la teoría de las relaciones de género (en M. Rodulfo y N. González, Eds., La problemática del síntoma, pp. 311–340)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad X · Histeria' },

          // Unidad XI: Formación de reacciones y manifestaciones obsesivas
          { autor: 'Ciordia, M. A.', titulo: 'El jinete debe cabalgar en el caballo, no ser arrastrado por él: un aporte al estudio de los TOC', editorial: 'Ficha de Cátedra · UBA', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad XI · Formación de reacciones y manifestaciones obsesivas' },
          { autor: 'Rodríguez, M.', titulo: 'Acerca de la génesis de algunos mecanismos obsesivos en un niño de cuatro años (en M. Punta de Rodulfo y N. González, Comps., La problemática del síntoma, pp. 197–204)', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad XI · Formación de reacciones y manifestaciones obsesivas' },
          { autor: 'Winnicott, D. W.', titulo: 'La psiconeurosis en la niñez (en Exploraciones psicoanalíticas I, pp. 84–93)', editorial: 'Paidós', año: '1961', tipo: 'Obligatoria', unidad: 'Unidad XI · Formación de reacciones y manifestaciones obsesivas' },

          // Unidad XII: Adolescencia
          { autor: 'Gutton, P.', titulo: 'Lo pubertario al descubierto (en P. Gutton, C. Geissmann y D. Houzel, Eds., Psicoterapias del niño y del adolescente, pp. 699–709)', editorial: 'Síntesis', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Manrique, G.', titulo: 'Los trabajos de la pubertad y adolescencia: sus impasses, sus fracasos. Su consideración en el diagnóstico diferencial', editorial: 'Ficha de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Marcelli, D., Braconnier, A. y Ajuriaguerra, J. de', titulo: 'Crisis y rupturas en la adolescencia (en Manual de psicopatología del adolescente, pp. 39–59)', editorial: 'Masson', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Marcelli, D., Braconnier, A. y Ajuriaguerra, J. de', titulo: 'Psicopatología de los procesos de mentalización (en Manual de psicopatología del adolescente, pp. 145–175)', editorial: 'Masson', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Marcelli, D., Braconnier, A. y Ajuriaguerra, J. de', titulo: 'Cap. 8: El problema de la depresión (en Manual de psicopatología del adolescente, pp. 201–219)', editorial: 'Masson', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Marcelli, D., Braconnier, A. y Ajuriaguerra, J. de', titulo: 'Cap. 9: El problema de la neurosis (en Manual de psicopatología del adolescente, pp. 219–229)', editorial: 'Masson', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Marcelli, D., Braconnier, A. y Ajuriaguerra, J. de', titulo: 'Cap. 11: La noción de estados límite (en Manual de psicopatología del adolescente, pp. 257–269)', editorial: 'Masson', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Rother de Hornstein, M. C.', titulo: 'Prólogo (en Adolescencias: trayectorias turbulentas, pp. 15–23)', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Rother de Hornstein, M. C.', titulo: 'Entre desencantos, apremios e ilusiones: barajar y dar de nuevo (en Adolescencias: trayectorias turbulentas, pp. 117–137)', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Rother de Hornstein, M. C.', titulo: 'Identidades borrosas (en Adolescencias: trayectorias turbulentas, pp. 231–249)', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },
          { autor: 'Tkach, C. E.', titulo: 'Crisis en la adolescencia y crisis de angustia', editorial: 'Actualidad Psicológica, N° 430', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad XII · Adolescencia' },

          // Unidad XIII: Tendencia antisocial
          { autor: 'Gutton, P.', titulo: 'Introducción, Capítulos 1 y 5 (en Lo puberal)', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad XIII · Tendencia antisocial' },
          { autor: 'Manrique, G.', titulo: 'Impasses en el trabajo de lo puberal y sus consecuencias psicopatológicas', editorial: 'Ficha de Cátedra · UBA', año: 's/f', tipo: 'Obligatoria', unidad: 'Unidad XIII · Tendencia antisocial' },
          { autor: 'Rodulfo, R.', titulo: 'Del cuerpo espectral (en El psicoanálisis de nuevo, pp. 147–157)', editorial: 'Eudeba', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad XIII · Tendencia antisocial' },
          { autor: 'Rodulfo, R.', titulo: 'Capítulos 8, 10 y 11 (en Trabajos de la lectura, lecturas de la violencia, pp. 127–177)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad XIII · Tendencia antisocial' },
          { autor: 'Winnicott, D. W.', titulo: 'Deprivación y delincuencia', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad XIII · Tendencia antisocial' },

          // Unidad XIV: Problemáticas contemporáneas
          { autor: 'Cohen Imach, S.', titulo: 'Primera parte (en Abusos sexuales y traumas en la infancia, pp. 21–92)', editorial: 'Paidós', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Bleichmar, S.', titulo: 'Estallido del Yo. Desmantelamiento de la subjetividad y Acerca de la subjetividad (en El desmantelamiento de la subjetividad. Estallido del Yo, pp. 11–16 y 51–62)', editorial: 'Topía', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Bleichmar, S.', titulo: 'La subjetividad en riesgo', editorial: 'Topía', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Bleichmar, S.', titulo: 'Sobre la puesta de límites y la construcción de legalidades / La construcción de legalidades como principio educativo / Carmen de Patagones / Subjetividad en riesgo (en Violencia social–Violencia escolar, pp. 15–69 y 87–140)', editorial: 'Noveduc', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Borgogno, F.', titulo: 'La concepción clínica y teórica del trauma en Ferenczi (pp. 249–273)', editorial: 'Revista de la Sociedad Argentina de Psicoanálisis, 11/12', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Cao Gené, M.', titulo: 'Antón Pirulero... cada cual ¿atiende su juego? (en A. Díaz, Ed., Abuso sexual infantil. La palabra arrebatada)', editorial: 'Fundación San Javier / La Docta Ignorancia', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Díaz, A.', titulo: 'Notas sobre complejidades y problemáticas en el abuso sexual (en Abuso sexual infantil. La palabra arrebatada)', editorial: 'Fundación San Javier / La Docta Ignorancia', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Duschatzky, S. y Corea, C.', titulo: 'Territorios juveniles emergentes (en Chicos en banda. Los caminos de la subjetividad en el declive de las instituciones, pp. 17–53)', editorial: 'Paidós', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Ferenczi, S.', titulo: 'Confusión de lengua entre los adultos y el niño. El lenguaje de la ternura y de la pasión', editorial: 'Ficha de Cátedra · UBA', año: '1933', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Franco, A., Tkach, C. E., Toporosi, S. y cols.', titulo: 'Vicisitudes y fenómenos transferenciales en la clínica con pacientes abusadas sexualmente (Investigación UBACyT 2013–2016)', editorial: 'Memorias VIII Congreso Internacional · Fac. Psicología UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Frankel, J. B.', titulo: 'La teoría del trauma en Ferenczi (pp. 249–273)', editorial: 'Revista de la Sociedad Argentina de Psicoanálisis, 11/12', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Giberti, E.', titulo: 'Desvalimiento y vincularidad / Los que olvidan también están presentes / Efecto en los niños: algo nuevo (en Abuso sexual contra niñas, niños y adolescentes)', editorial: 'Noveduc', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Meler, I. (Comp.)', titulo: 'Psicoanálisis y género. Escritos sobre el amor, el trabajo, la sexualidad y la violencia', editorial: 'Paidós', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Rodulfo, R.', titulo: 'La ilusión y su violencia propia. La destructividad de partida. Raíz y violencia de necesidad (en Trabajos de la lectura, lecturas de la violencia, pp. 111–164)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Waserman, M.', titulo: '"Bowling for Argentine". El adolescente en el mundo violento y la violencia adolescente en el mundo (en Condenados a explorar, pp. 149–165)', editorial: 'Noveduc', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Waserman, M.', titulo: 'Adolescencia, violencia y vulnerabilidad (pp. 9–14)', editorial: 'Actualidad Psicológica, N° 430', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Waserman, M.', titulo: 'Clasificación de la violencia (pp. 20–24)', editorial: 'Actualidad Psicológica, N° 438', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },
          { autor: 'Waserman, M.', titulo: 'El bullying visto desde el narcisismo (pp. 14–17)', editorial: 'Actualidad Psicológica, N° 460', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad XIV · Problemáticas contemporáneas' },

          // Complementaria destacada
          { autor: 'Dio Bleichmar, E.', titulo: 'Manual de psicoterapia de la relación padres e hijos (Introducción y Caps. 1 a 4)', editorial: 'Paidós', año: '2007', tipo: 'Complementaria' },
          { autor: 'Tisseron, S., Torok, M. y Nachin, C. (Eds.)', titulo: 'El psiquismo ante la prueba de las generaciones', editorial: 'Amorrortu', año: '1992', tipo: 'Complementaria' },
          { autor: 'Winnicott, D. W.', titulo: 'El miedo al derrumbe (en Exploraciones psicoanalíticas I, pp. 111–121)', editorial: 'Paidós', año: '1991', tipo: 'Complementaria' },
          { autor: 'Bettelheim, B.', titulo: 'La fortaleza vacía (Primera parte, pp. 297–411)', editorial: 'Laia', año: '1977', tipo: 'Complementaria' },
          { autor: 'Green, A.', titulo: 'El trabajo de lo negativo (Para introducir lo negativo en psicoanálisis; La pulsión de muerte, narcisismo negativo y función desobjetalizante)', editorial: 'Amorrortu', año: '1995', tipo: 'Complementaria' },
          { autor: 'Janin, B.', titulo: 'Los niños desatentos o hiperactivos', editorial: 'Noveduc', año: '2004', tipo: 'Complementaria' },
          { autor: 'Hornstein, L.', titulo: 'Las depresiones. Afectos y humores del vivir', editorial: 'Paidós', año: '2006', tipo: 'Complementaria' },
          { autor: 'Dolto, F.', titulo: 'Imagen inconsciente del cuerpo (Caps. 1, 2 y 3)', editorial: 'Paidós', año: '1983', tipo: 'Complementaria' },
          { autor: 'Le Poulichet, S.', titulo: 'Toxicomanía y psicoanálisis', editorial: 'Amorrortu', año: '1996', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 2. Análisis y Modificación de la Conducta (Cód. 780)
  {
    id: 'analisis-modificacion-conducta',
    nombre: 'Análisis y Modificación de la Conducta',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'],
    descripcion:
      'Asignatura electiva del Ciclo de Formación General centrada en los fundamentos teóricos y experimentales del conductismo y las ciencias del comportamiento, así como en las técnicas de evaluación y modificación de la conducta aplicadas a las áreas clínica, educativa y laboral. Integra la psicología experimental del aprendizaje con procedimientos terapéuticos empíricamente validados para el diseño e implementación de programas de cambio comportamental.',
    objetivos: [
      'Conocer los principios teóricos, empíricos y experimentales que sustentan las diferentes técnicas de análisis y modificación de la conducta.',
      'Evaluar y analizar casos clínicos desde la perspectiva comportamental mediante análisis topográfico y funcional y la entrevista conductual.',
      'Entrenar y ejecutar mediante ensayos conductuales los pasos específicos de técnicas como la relajación, la desensibilización sistemática, la exposición, los programas operantes, el aprendizaje estructurado y la reestructuración cognitiva.',
      'Conocer las aplicaciones en psicopatología, las guías de tratamientos eficaces y las evidencias empíricas sobre eficacia terapéutica en diversos ámbitos.',
      'Adquirir herramientas metodológicas de seguimiento y evaluación de resultados, reflexionando críticamente sobre los principios éticos y la literatura científica.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 780)',
        titular: 'José Dahab',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=780&anio=2026&cuatrimestre=2',
        enfoque:
          'Enfoque comportamental-cognitivo estructurado en torno a cuatro paradigmas integrados: condicionamiento respondiente (Pavlov, Wolpe, Domjan), condicionamiento operante (Thorndike, Skinner, Kazdin), teoría del aprendizaje social (Bandura) y modelos mediacionales y cognitivos (Ellis, Beck, D\'Zurilla), incorporando además las bases biológicas de la personalidad (Eysenck), la indefensión aprendida (Seligman) y una introducción a la Terapia de Aceptación y Compromiso (S. Hayes). Toma como línea esencial el «interaccionismo recíproco» entre cognición, conducta y ambiente, articulando un eje teórico-experimental y un eje aplicado orientado al diseño de programas de cambio conductual. En los trabajos prácticos se entrena activamente la entrevista conductual, el análisis topográfico y funcional, la relajación muscular profunda, la desensibilización sistemática, la exposición con prevención de respuesta (EPR), la economía de fichas y programas operantes, el entrenamiento en asertividad y habilidades sociales, el método socrático y los experimentos conductuales. Se dicta en 1° y 2° cuatrimestre de forma estrictamente presencial (el campus virtual funciona solo como soporte informativo), con 1 hora y 30 minutos semanales de teóricos y 1 hora y 30 minutos de prácticos basados en videos, modelado docente, análisis grupal de viñetas y ensayos conductuales.',
        evaluacion:
          'Dos parciales individuales, presenciales y teórico-prácticos (Clases 8 y 13), con formato de elección múltiple, análisis de viñetas clínicas e ítems para completar elementos, evaluando tanto conceptos teóricos como los pasos específicos de las técnicas. Incluye recuperatorio por ausencia (Clase 14) y recuperatorio para alumnos reprobados (Clase 15). Promoción Sin Examen Final: 75% de asistencia a teóricos y prácticos, cumplimiento de las actividades requeridas en trabajos prácticos y calificación mínima de 7 (siete) en cada uno de los dos parciales (no se promedia). Promoción Con Examen Final: 75% de asistencia a teóricos y prácticos, cumplimiento de las actividades de prácticos y mínimo de 4 (cuatro) puntos en cada parcial.',
        bibliografia: [
          // Clase 1: Fundamentos teóricos/éticos y análisis topográfico
          { autor: 'Feldman, R.', titulo: 'Aprendizaje (en Psicología. Aplicaciones en países de habla hispana)', editorial: 'McGraw-Hill Interamericana', año: '1997', tipo: 'Obligatoria', unidad: 'Clase 1 · Fundamentos teóricos/éticos y análisis topográfico' },
          { autor: 'Pavlov, I. P.', titulo: 'La secreción psíquica de los animales superiores (Cap. 1) y La actividad psíquica de los animales superiores (Cap. 2) (en Reflejos condicionados e inhibiciones)', editorial: 'Planeta-Agostini', año: '1929', tipo: 'Obligatoria', unidad: 'Clase 1 · Fundamentos teóricos/éticos y análisis topográfico' },
          { autor: 'Holland, J. G. y Skinner, B. F.', titulo: 'Análisis de la conducta (Secciones 1 a 6)', editorial: 'Trillas', año: '1961', tipo: 'Obligatoria', unidad: 'Clase 1 · Fundamentos teóricos/éticos y análisis topográfico' },
          { autor: 'Pérez Álvarez, M. y cols.', titulo: 'Guías de tratamientos eficaces', editorial: 'Pirámide', año: '2003', tipo: 'Obligatoria', unidad: 'Clase 1 · Fundamentos teóricos/éticos y análisis topográfico' },
          { autor: 'Buckley, N. y Walker, H.', titulo: 'Medición de la conducta (en Modificación de la conducta en el salón de clase)', editorial: 'Research Press Company', año: '1970', tipo: 'Obligatoria', unidad: 'Clase 1 · Fundamentos teóricos/éticos y análisis topográfico' },
          { autor: 'Sundel, M.', titulo: 'Evaluación conductual I (en Modificación de la conducta humana)', editorial: 'Limusa', año: '1981', tipo: 'Obligatoria', unidad: 'Clase 1 · Fundamentos teóricos/éticos y análisis topográfico' },

          // Clase 2: Condicionamiento clásico y evaluación conductual
          { autor: 'Holland, J. G. y Skinner, B. F.', titulo: 'Análisis de la conducta (Secciones 1 a 8)', editorial: 'Trillas', año: '1961', tipo: 'Obligatoria', unidad: 'Clase 2 · Condicionamiento clásico y evaluación conductual' },
          { autor: 'Domjan, M.', titulo: 'El condicionamiento clásico: fundamentos (en Principios de aprendizaje y conducta)', editorial: 'Debate', año: '2007', tipo: 'Obligatoria', unidad: 'Clase 2 · Condicionamiento clásico y evaluación conductual' },
          { autor: 'Muñoz López, M.', titulo: 'Formas de proceder y pasos en el desarrollo de la evaluación conductual (en Labrador, Cruzado y Muñoz, Manual de técnicas de modificación y terapia de conducta, pp. 284–318)', editorial: 'Pirámide', año: '1997', tipo: 'Obligatoria', unidad: 'Clase 2 · Condicionamiento clásico y evaluación conductual' },
          { autor: 'Sundel, M.', titulo: 'Evaluación conductual I (Cap. 8) y Evaluación conductual II (Cap. 9) (en Modificación de la conducta humana)', editorial: 'Limusa', año: '1981', tipo: 'Obligatoria', unidad: 'Clase 2 · Condicionamiento clásico y evaluación conductual' },
          { autor: 'Cormier, S. y Cormier, W.', titulo: 'Estrategias de entrevista para terapeutas (Caps. 7 a 11)', editorial: 'Desclée de Brouwer', año: '2003', tipo: 'Obligatoria', unidad: 'Clase 2 · Condicionamiento clásico y evaluación conductual' },

          // Clase 3: Principios avanzados del condicionamiento clásico y entrevista conductual
          { autor: 'Domjan, M.', titulo: 'El condicionamiento clásico: fundamentos (Cap. 4, en Principios de aprendizaje y conducta)', editorial: 'Debate', año: '2007', tipo: 'Obligatoria', unidad: 'Clase 3 · Principios del condicionamiento clásico y entrevista conductual' },
          { autor: 'Skinner, B. F. y Holland, J. G.', titulo: 'Análisis de la conducta: texto programado', editorial: 'Trillas', año: '1976', tipo: 'Obligatoria', unidad: 'Clase 3 · Principios del condicionamiento clásico y entrevista conductual' },
          { autor: 'Llavona, L. M.', titulo: 'La entrevista conductual (en Labrador, Cruzado y Muñoz, Eds., Manual de técnicas de modificación y terapia de conducta, 2ª ed., pp. 71–114)', editorial: 'Pirámide', año: '1995', tipo: 'Obligatoria', unidad: 'Clase 3 · Principios del condicionamiento clásico y entrevista conductual' },
          { autor: 'Puente, M., Labrador, F. J. y Arce, F.', titulo: 'La autoobservación (en Labrador, Cruzado y Muñoz, Eds., Manual de técnicas de modificación y terapia de conducta, 2ª ed.)', editorial: 'Pirámide', año: '1997', tipo: 'Obligatoria', unidad: 'Clase 3 · Principios del condicionamiento clásico y entrevista conductual' },

          // Clase 4: Técnicas basadas en condicionamiento clásico, relajación y DS
          { autor: 'Méndez, F., Olivares, J. y Quiles, S.', titulo: 'Técnicas de relajación y respiración (en Olivares y Méndez, Eds., Manual de técnicas de modificación de conducta, pp. 27–77)', editorial: 'Biblioteca Nueva', año: '1998', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },
          { autor: 'Echeburúa, E. y Corral, P.', titulo: 'Técnicas de exposición: variantes y aplicaciones (en Labrador, Cruzado y Muñoz, Eds., Manual de técnicas de modificación y terapia de conducta, pp. 422–455)', editorial: 'Pirámide', año: '1997', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },
          { autor: 'Eysenck, H. J.', titulo: 'Una teoría de la neurosis (en Usted y la neurosis)', editorial: 'Anesa', año: '1977', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },
          { autor: 'LeDoux, J.', titulo: 'El cerebro emocional', editorial: 'Ariel', año: '1999', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },
          { autor: 'Jacobson, E.', titulo: 'Relajación muscular profunda (en F. Kort, Ed., Técnicas aplicadas a la modificación de la conducta, pp. 183–191)', editorial: 'Fundamentos', año: '1958', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },
          { autor: 'Vila Castelar, J.', titulo: 'Desactivación fisiológica (en Tratamientos psicológicos: la perspectiva experimental)', editorial: 'Pirámide', año: '2004', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },
          { autor: 'Labrador, F. J., Arce, F. y Florit, A.', titulo: 'Entrenamiento en respiración frente a entrenamiento en relajación: diferencias en medidas psicofisiológicas (pp. 323–329)', editorial: 'Revista Latinoamericana de Psicología, 24(3)', año: '1996', tipo: 'Obligatoria', unidad: 'Clase 4 · Relajación muscular profunda y desensibilización sistemática' },

          // Clases 5 y 6: Condicionamiento operante, exposición (EPR) y técnicas operantes
          { autor: 'Domjan, M.', titulo: 'Condicionamiento instrumental: fundamentos (Cap. 5, en Principios de aprendizaje y conducta)', editorial: 'Wadsworth', año: '2010', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Holland, J. G. y Skinner, B. F.', titulo: 'Análisis de la conducta: texto programado (Secciones 7–20)', editorial: 'Trillas', año: '1961', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Kazdin, A. E.', titulo: 'Modificación de la conducta y sus aplicaciones prácticas (Caps. 2 y 5)', editorial: 'Manual Moderno', año: '2000', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Olds, J.', titulo: 'Centros de placer en el cerebro (pp. 28–34)', editorial: 'Scientific American, 195', año: '1956', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Skinner, B. F.', titulo: 'Ciencia y conducta humana', editorial: 'Fontanella', año: '1953', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Echeburúa, E. y Gargallo, P.', titulo: 'Técnicas de exposición: variantes y aplicaciones (en Labrador, Cruzado y Muñoz, Eds., Manual de técnicas de modificación y terapia de conducta, pp. 422–455)', editorial: 'Pirámide', año: '1997', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Montorio, I., Itzal, M. y Cabrera, I.', titulo: 'Trastorno de ansiedad generalizada (en Caballo, Salazar y Carrobles, Eds., Manual de psicopatología y trastornos psicológicos, pp. 314–332)', editorial: 'Pirámide', año: '2017', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },
          { autor: 'Wolpe, J.', titulo: 'Práctica de la terapia de conducta (Caps. 6–7)', editorial: 'Trillas', año: '1958', tipo: 'Obligatoria', unidad: 'Clases 5 y 6 · Condicionamiento operante, exposición (EPR) y técnicas operantes' },

          // Clase 7: Lenguaje, instrucciones verbales y programas operantes
          { autor: 'Martin, G. y Pear, J.', titulo: 'Modificación de conducta: ¿qué es y cómo aplicarla? (Caps. 8, 16 y 17)', editorial: 'Prentice Hall', año: '1999', tipo: 'Obligatoria', unidad: 'Clase 7 · Lenguaje, reglas verbales y programas operantes' },
          { autor: 'Kazdin, A. E.', titulo: 'Principios del condicionamiento operante', editorial: 'Manual Moderno', año: '2000', tipo: 'Obligatoria', unidad: 'Clase 7 · Lenguaje, reglas verbales y programas operantes' },
          { autor: 'Matos, M. A. y Mustaca, A.', titulo: 'Tratamiento comportamental del autismo: aplicación de técnicas operantes y de relajación sistemática (pp. 93–110)', editorial: 'Avances en Psicología Clínica Latinoamericana, 16', año: '1998', tipo: 'Obligatoria', unidad: 'Clase 7 · Lenguaje, reglas verbales y programas operantes' },
          { autor: 'Krause, T. y cols.', titulo: 'El desarrollo de la tecnología del comportamiento como una herramienta de mejora continua en el rendimiento de la seguridad (en Proceso de prevención de accidentes basado en el comportamiento)', editorial: 'Van Nostrand Reinhold', año: '1990', tipo: 'Obligatoria', unidad: 'Clase 7 · Lenguaje, reglas verbales y programas operantes' },
          { autor: 'Wolpe, J.', titulo: 'Variantes de la desensibilización sistemática (en Práctica de la terapia de la conducta)', editorial: 'Trillas', año: '1977', tipo: 'Obligatoria', unidad: 'Clase 7 · Lenguaje, reglas verbales y programas operantes' },

          // Clase 9: Aprendizaje social, conductismo mediacional y habilidades sociales
          { autor: 'Bandura, A.', titulo: 'El papel de la imitación (en Principios de modificación de conducta)', editorial: 'Sígueme', año: '1969', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Raich i Escursell, R.', titulo: 'Condicionamiento encubierto (en Labrador y cols., Manual de técnicas de modificación y terapia de conducta)', editorial: 'Pirámide', año: '2003', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Skinner, B. F.', titulo: 'La conducta social (en Ciencia y conducta humana)', editorial: 'Fontanella', año: '1953', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Wolpe, J.', titulo: 'Entrenamiento asertivo (en Práctica de la terapia de la conducta)', editorial: 'Trillas', año: '1958', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Liberman, R.', titulo: 'Aprendizaje imitativo (en Iniciación al análisis y modificación de la conducta)', editorial: 'Fontanella', año: '1974', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Liberman, R.', titulo: 'La comunicación: el arte de la reciprocidad (en Manual de terapia de pareja)', editorial: 'Desclée de Brouwer', año: '1987', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Mustaca, A. y Schmidt, V.', titulo: 'Imitación, miedos y ejecución (pp. 7–15)', editorial: 'Revista del Instituto de Investigaciones · Fac. Psicología UBA, 1', año: '1998', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },
          { autor: 'Calleja Tejedor, M.', titulo: 'El entrenamiento en habilidades sociales: un estudio comparativo (pp. 709–727)', editorial: 'Análisis y Modificación de Conducta, 22', año: '1996', tipo: 'Obligatoria', unidad: 'Clase 9 · Aprendizaje social, conductismo mediacional y habilidades sociales' },

          // Clase 10: Procesos cognoscitivos (Ellis y Beck)
          { autor: 'Carrasco Galán, I.', titulo: 'Terapias racionales y de reestructuración cognitiva (en Labrador, Cruzado y Muñoz, Eds., Manual de técnicas de modificación y terapia de conducta, pp. 667–709)', editorial: 'Pirámide', año: '2003', tipo: 'Obligatoria', unidad: 'Clase 10 · Procesos cognoscitivos: TREC y Terapia Cognitiva' },
          { autor: 'Ellis, A.', titulo: 'Aspectos teóricos generales de la Terapia Racional-Emotivo-Conductual (en Teoría y práctica de la terapia cognitivo-conductual, pp. 16–33)', editorial: 'Siglo XXI', año: '1995', tipo: 'Obligatoria', unidad: 'Clase 10 · Procesos cognoscitivos: TREC y Terapia Cognitiva' },
          { autor: 'Beck, A. T.', titulo: 'Terapia cognitiva: visión general (en Terapia cognitiva de la depresión)', editorial: 'Desclée de Brouwer', año: '1983', tipo: 'Obligatoria', unidad: 'Clase 10 · Procesos cognoscitivos: TREC y Terapia Cognitiva' },
          { autor: 'Dahab, J. N. y cols.', titulo: 'Distorsiones cognitivas: su relación con los paradigmas de condicionamiento clásico y operante', editorial: 'Revista de Terapia Cognitivo Conductual, 15', año: '2008', tipo: 'Obligatoria', unidad: 'Clase 10 · Procesos cognoscitivos: TREC y Terapia Cognitiva' },

          // Clase 11: Técnicas de modificación de pensamientos y método socrático
          { autor: 'Beck, A. T.', titulo: 'Técnicas cognitivas (en Terapia cognitiva de la depresión, pp. 133–154)', editorial: 'Desclée de Brouwer', año: '1979', tipo: 'Obligatoria', unidad: 'Clase 11 · Modificación de pensamientos automáticos y método socrático' },
          { autor: 'Freeman, A. y Reinecke, M. A.', titulo: 'Terapia cognitiva: de la conceptualización a la intervención (en Terapia cognitiva aplicada a la conducta suicida, pp. 75–99)', editorial: 'Desclée de Brouwer', año: '1995', tipo: 'Obligatoria', unidad: 'Clase 11 · Modificación de pensamientos automáticos y método socrático' },
          { autor: 'Beck, A. T.', titulo: 'Aplicación de técnicas conductuales (en Terapia cognitiva de la depresión, pp. 115–136)', editorial: 'Desclée de Brouwer', año: '1983', tipo: 'Obligatoria', unidad: 'Clase 11 · Modificación de pensamientos automáticos y método socrático' },
          { autor: 'Dahab, J. N. y cols.', titulo: 'Los límites de la terapia hablada', editorial: 'Revista de Terapia Cognitivo Conductual · Ficha de Cátedra UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Clase 11 · Modificación de pensamientos automáticos y método socrático' },

          // Clase 12: Resolución de problemas, ACT, personalidad e intervenciones conductuales
          { autor: 'Olivares, J., Rodríguez, J. y Carrillo, F.', titulo: 'Técnicas de resolución de problemas (en Manual de técnicas de terapia y modificación de conducta, pp. 485–529)', editorial: 'Biblioteca Nueva', año: '1998', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Seligman, M. E. P.', titulo: 'Indefensión: en la depresión, el desarrollo y la muerte (pp. 27–72)', editorial: 'Debate', año: '1981', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Pavlov, I. P.', titulo: 'Los reflejos condicionados aplicados a la psicopatología y psiquiatría (pp. 1–52)', editorial: 'Nordus', año: '1954', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'D\'Zurilla, T. J.', titulo: 'Un modelo prescriptivo de resolución de conflictos sociales (en Terapia de resolución de conflictos: competencia social, pp. 33–36)', editorial: 'Desclée de Brouwer', año: '1993', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Pérez Álvarez, M.', titulo: 'La terapia contextual en la psicoterapia desde el punto de vista conductista (pp. 143–173)', editorial: 'Biblioteca Nueva', año: '1996', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Eysenck, H. J. y Eysenck, M. W.', titulo: 'Teorías de personalidad y ejecución (en Personalidad y diferencias individuales, pp. 193–217)', editorial: 'Pirámide', año: '1985', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Mustaca, A., Fernández, M. y Schmidt, V.', titulo: 'Aplicación de técnicas cognitivas comportamentales al contexto educativo (pp. 56–71)', editorial: 'Revista del Instituto de Investigaciones · Fac. Psicología UBA, Vol. 1', año: '1997', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Dahab, J. N.', titulo: 'Modalidades de la cualidad del pensamiento según evaluación funcional', editorial: 'Ficha de Cátedra · UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Kazdin, A. E.', titulo: 'Aplicaciones actuales de las técnicas conductuales: aplicaciones médicas, familiares y sociales (en Modificación de la conducta y sus aplicaciones prácticas, pp. 357–391)', editorial: 'Manual Moderno', año: '1996', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Hayes, S. C.', titulo: 'Terapia de aceptación y compromiso (pp. 364–524)', editorial: 'Desclée de Brouwer', año: '2015', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Dahab, J. N. y cols.', titulo: 'La relación terapéutica en Terapia Cognitivo Conductual', editorial: 'Revista de Terapia Cognitivo Conductual, Vol. 12', año: '2006', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Muñoz Rivas, Redondo Rodríguez, Fernández González y Gámez-Guadix', titulo: 'Las nuevas adicciones (en V. Caballo, Ed., Manual de psicopatología y trastornos psicológicos, pp. 586–596)', editorial: 'Pirámide', año: '2017', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Robles Ortega, H.', titulo: 'Trastornos de adaptación (en V. Caballo, Ed., Manual de psicopatología y trastornos psicológicos, pp. 739–755)', editorial: 'Pirámide', año: '2017', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' },
          { autor: 'Ojeda, C. y Dahab, J. N.', titulo: 'El problema de la conducta normal', editorial: 'Revista de Ciencias del Comportamiento · Psyciencia', año: '2023', tipo: 'Obligatoria', unidad: 'Clase 12 · Resolución de problemas, ACT, personalidad y relación terapéutica' }
        ]
      }
    ]
  },

  // 3. Psicoanálisis: Orientación Lacaniana. Clínica y Escritura. (Cód. 806)
  {
    id: 'psicoanalisis-orientacion-lacaniana',
    nombre: 'Psicoanálisis: Orientación Lacaniana. Clínica y Escritura.',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion:
      'Materia electiva del Ciclo de Formación General que recorre la enseñanza de Jacques Lacan a partir del concepto nodal de goce —guiado por los seis paradigmas propuestos por Jacques-Alain Miller— en articulación con las diversas modalidades de la escritura clínica y académica. Propone el pasaje del texto del paciente al escrito del psicoanalista (historia clínica, informe, recorte clínico, historial y proyecto de tesina de grado).',
    objetivos: [
      'Aproximarse y reflexionar rigurosamente sobre los conceptos fundamentales de la enseñanza de Jacques Lacan, articulándolos con la obra freudiana y las coordenadas históricas de sus interlocutores.',
      'Localizar las variaciones del concepto de goce a lo largo de los distintos paradigmas de la enseñanza lacaniana y sus consecuencias clínicas en la transferencia, la interpretación y la posición del analista.',
      'Articular los conceptos teóricos con fenómenos clínicos actuales y con la inserción del psicoanalista en instituciones asistenciales, diferenciando discurso médico y discurso analítico.',
      'Conocer el dispositivo de Testimonios Clínicos y aproximarse a la lógica de la investigación propia de la clínica psicoanalítica.',
      'Producir un texto escrito riguroso respetando las convenciones académicas, la búsqueda bibliográfica y la metodología de un plan de tesis de investigación.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 806)',
        titular: 'María Inés Sotelo',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=806&anio=2026&cuatrimestre=2',
        enfoque:
          'Psicoanálisis de orientación lacaniana articulado en dos ejes inseparables: la clínica del goce y la escritura. Recorre las tres grandes épocas de la enseñanza de J. Lacan (primacía de lo simbólico, objeto a y los cuatro discursos, y el giro borromeo hacia el Uno del goce y el sinthome) siguiendo los seis paradigmas del goce formulados por J.-A. Miller (imaginarización, significantización, goce imposible/real, goce fragmentado/objeto a, goce discursivo y goce de lalengua), junto con una unidad específica sobre lo femenino, las fórmulas de la sexuación y las identidades de género (Freud, Lacan, Laurent, Bassols, Brousse, Coccoz) y una unidad transversal dedicada a la escritura clínica y académica. En los trabajos prácticos se articulan los conceptos con casos paradigmáticos de la enseñanza lacaniana —«el hombre de los sesos frescos», «la bella carnicera» y «Antígona» de Sófocles— y casuística del equipo docente sobre urgencias subjetivas (DATUS). Se dicta en 1° y 2° cuatrimestre en modalidad presencial con apoyo del Campus Virtual (videoclases, bibliografía y foros), e incluye dos espacios optativos distintivos: «Testimonios clínicos» en el Servicio de Consultorios Externos del Hospital Borda (tres encuentros que combinan entrevista, conversación clínica y construcción escrita del caso) y un «Taller de Escritura» orientado a preparar la Tesis de Grado (Res. 6768/13).',
        evaluacion:
          'Dos evaluaciones individuales: 1° nota por un examen parcial presencial individual sobre desarrollo conceptual y articulación clínica; 2° nota por un trabajo final de integración domiciliario individual con estructura de escrito académico y plan de tesis de investigación (planteo del problema, estado del arte, relevancia, objetivos, hipótesis/ideas directrices, marco teórico, conclusiones, bibliografía y citas). Promoción Sin Examen Final: 75% de asistencia a teóricos y prácticos y calificación mínima de 7 (siete) en cada una de las dos instancias. Promoción Con Examen Final: 75% de asistencia a teóricos y prácticos y calificación entre 4 (cuatro) y 6 (seis) en cada instancia.',
        bibliografia: [
          // Unidad I: Lacan y el psicoanálisis. Momentos y paradigmas
          { autor: 'Bassols, M.', titulo: 'Prólogo (en I. Sotelo y L. Leserre, Comps., Psicoanálisis orientación lacaniana: recorrido del goce en la enseñanza de Jacques Lacan, pp. 11–16)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad I · Lacan, su tiempo y los paradigmas del goce' },
          { autor: 'Lacan, J.', titulo: 'Función y campo de la palabra y del lenguaje en psicoanálisis (en Escritos 1, ed. rev., pp. 231–311)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad I · Lacan, su tiempo y los paradigmas del goce' },
          { autor: 'Miller, J.-A.', titulo: 'Paradigmas del goce (en La experiencia de lo real en la cura psicoanalítica, pp. 221–260 · texto transversal)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Unidad I · Lacan, su tiempo y los paradigmas del goce' },
          { autor: 'Miller, J.-A.', titulo: 'Conferencia a los estudiantes de psicología de la U.B.A. (en Conferencias porteñas, Tomo 1)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad I · Lacan, su tiempo y los paradigmas del goce' },
          { autor: 'Sotelo, I.', titulo: 'La orientación lacaniana en el siglo: el psicoanálisis en la ciudad, en el hospital, en la universidad (en Psicoanálisis orientación lacaniana, pp. 19–45)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad I · Lacan, su tiempo y los paradigmas del goce' },

          // Unidad II: Introducción al concepto lacaniano de goce y antecedentes freudianos
          { autor: 'Freud, S.', titulo: 'Acerca del cumplimiento de deseo (en La interpretación de los sueños, Obras Completas, Tomo V, pp. 543–564)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },
          { autor: 'Freud, S.', titulo: 'Pulsiones y destinos de pulsión (Obras Completas, Tomo XIV, pp. 105–135)', editorial: 'Amorrortu', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },
          { autor: 'Freud, S.', titulo: 'Conferencia 23: Los caminos de formación del síntoma (Obras Completas, Tomo XVI, pp. 326–344)', editorial: 'Amorrortu', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },
          { autor: 'Freud, S.', titulo: 'Más allá del principio de placer (Obras Completas, Tomo XVIII, pp. 1–63)', editorial: 'Amorrortu', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },
          { autor: 'Freud, S.', titulo: 'El problema económico del masoquismo (Obras Completas, Tomo XIX, pp. 161–177)', editorial: 'Amorrortu', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },
          { autor: 'Leserre, L.', titulo: 'Las derivas en la traducción de Trieb (pulsión) y las homofonías de jouissance (goce) (en Psicoanálisis orientación lacaniana, pp. 415–425)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },
          { autor: 'Sotelo, I.', titulo: 'La urgencia: uno por uno (en DATUS. Dispositivo Analítico para el Tratamiento de Urgencias Subjetivas, pp. 177–251 · texto transversal)', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad II · Antecedentes freudianos e introducción al concepto de goce' },

          // Unidad III: El comienzo de la enseñanza de Lacan
          { autor: 'Lacan, J.', titulo: 'De nuestros antecedentes (en Escritos 1, 2ª ed. rev., pp. 73–81)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad III · El comienzo de la enseñanza de Lacan' },
          { autor: 'Lacan, J.', titulo: 'La función de lo escrito (en El Seminario, Libro 20: Aun, pp. 37–51)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad III · El comienzo de la enseñanza de Lacan' },
          { autor: 'Leserre, L.', titulo: 'Una puerta de entrada a Jacques Lacan (en Psicoanálisis orientación lacaniana, pp. 45–73)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad III · El comienzo de la enseñanza de Lacan' },

          // Unidad IV: Primer paradigma: "La imaginarización del goce"
          { autor: 'Freud, S.', titulo: 'Introducción del narcisismo (Obras Completas, Tomo XIV)', editorial: 'Amorrortu', año: '1985', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Kris, E.', titulo: 'La psicología del yo y la interpretación en la terapia psicoanalítica', editorial: 'Bibliográfica: Referencias en la obra de Jacques Lacan, 1', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Lacan, J.', titulo: 'El estadio del espejo como formador de la función del yo [je] tal como se nos revela en la experiencia psicoanalítica (en Escritos 1, 2ª ed. rev., pp. 99–107)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Lacan, J.', titulo: 'Respuesta al comentario de Jean Hyppolite sobre la Verneinung de Freud (en Escritos 1, 2ª ed. rev., pp. 363–379)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Lacan, J.', titulo: 'Introducción del gran Otro (Clase XIX, pp. 353–371) y A, m, a, S (Clase XXIV, parte 3, pp. 472–481) (en El Seminario, Libro 2)', editorial: 'Paidós', año: '1986', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Lacan, J.', titulo: 'El fenómeno psicótico y su mecanismo (Clase VI, parte 2, en El Seminario, Libro 3: Las psicosis, pp. 115–118)', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (Parte II, incisos 8 y 9, en Escritos 2, 2ª ed. rev., pp. 571–574)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Leserre, L.', titulo: 'Una selfie para serfeliz (en Psicoanálisis orientación lacaniana, pp. 97–109)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Sobel, G.', titulo: 'Sesos frescos (en Psicoanálisis orientación lacaniana, pp. 109–123)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Sotelo, I.', titulo: 'Actualidad de la urgencia (en DATUS. Dispositivo Analítico para el Tratamiento de Urgencias Subjetivas, pp. 29–65)', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Sotelo, I.', titulo: 'El júbilo del yo (en Psicoanálisis orientación lacaniana, pp. 77–97)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },
          { autor: 'Sotelo, I.', titulo: 'Violencia en la escuela o Por trece razones', editorial: 'Revista Digital Traumatismo Freud, N° 1', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad IV · Primer paradigma: La imaginarización del goce' },

          // Unidad V: Segundo paradigma: "La significantización del goce"
          { autor: 'Lacan, J.', titulo: 'Las formaciones del inconsciente (El Seminario, Libro 5 · Clases I, V, VI, XIV, XVII, XVIII y XX: El famillonario, El poco sentido y el paso de sentido, ¡Atrás, caballo!, El deseo y el goce, Las fórmulas del deseo, Las máscaras del síntoma y El sueño de la bella carnicera)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad V · Segundo paradigma: La significantización del goce' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (Parte V, puntos 1–9, en Escritos 2, 2ª ed. rev., pp. 590–597)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad V · Segundo paradigma: La significantización del goce' },
          { autor: 'Lacan, J.', titulo: 'Introducción al objeto del deseo (Clase VI, pp. 111–127) y La dialéctica del deseo en el neurótico (pp. 469–483) (en El Seminario, Libro 6: El deseo y su interpretación)', editorial: 'Paidós', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad V · Segundo paradigma: La significantización del goce' },
          { autor: 'Leserre, L.', titulo: 'Del deseo al goce: los límites del paradigma dos (en Psicoanálisis orientación lacaniana, pp. 143–167)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad V · Segundo paradigma: La significantización del goce' },
          { autor: 'Sotelo, I.', titulo: 'De lo imaginario a lo simbólico: esquemas y grafos (en Psicoanálisis orientación lacaniana, pp. 125–143)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad V · Segundo paradigma: La significantización del goce' },
          { autor: 'Tustanoski, G.', titulo: 'La Bella carnicera: la paradoja de la satisfacción (en Psicoanálisis orientación lacaniana, pp. 167–183)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad V · Segundo paradigma: La significantización del goce' },

          // Unidad VI: Tercer paradigma: "El goce imposible, el goce real"
          { autor: 'Fernández, D.', titulo: 'El goce imposible (en Psicoanálisis orientación lacaniana, pp. 203–221)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },
          { autor: 'Freud, S.', titulo: 'Correspondencia con Fliess. Carta N° 69 (Obras Completas, Tomo I, pp. 301–303)', editorial: 'Amorrortu', año: '1982', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },
          { autor: 'Lacan, J.', titulo: 'Das Ding (Clase IV, pp. 57–72) y La pulsión de muerte (Clase XVI, pp. 248–263) (en El Seminario, Libro 7: La ética del psicoanálisis)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },
          { autor: 'Lacan, J.', titulo: 'Las articulaciones de la pieza (Clase XX, pp. 308–324) y Antígona en el entre-dos-muertes (Clase XXI, pp. 324–347) (en El Seminario, Libro 7: La ética del psicoanálisis)', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },
          { autor: 'Mazzia, V.', titulo: 'Antígona: sublimación y pulsión de muerte (en Psicoanálisis orientación lacaniana, pp. 221–233)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },
          { autor: 'Sófocles', titulo: 'Antígona', editorial: 'Editorial del Nuevo Extremo', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },
          { autor: 'Sotelo, I.', titulo: 'El goce no es el placer (en Psicoanálisis orientación lacaniana, pp. 185–203)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VI · Tercer paradigma: El goce imposible, el goce real' },

          // Unidad VII: Cuarto paradigma: "El goce fragmentado; el objeto a"
          { autor: 'Lacan, J.', titulo: 'La angustia señal de lo real (Clase XII, parte 3, pp. 180–183) y La boca y el ojo (Clase XVII, intro. y parte 1, pp. 249–256) (en El Seminario, Libro 10: La angustia)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Lacan, J.', titulo: 'La excomunión (Clase I, pp. 9–21), El sujeto y el Otro: la alienación (Clase XVI, pp. 211–223) y La afánisis (Clase XVII, intro. y partes 1 y 2, pp. 224–230) (en El Seminario, Libro 11)', editorial: 'Paidós', año: '1987', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Lacan, J.', titulo: 'Posición del inconsciente (en Escritos 2, 2ª ed., pp. 789–808)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Leserre, L.', titulo: 'La excomunión de Lacan (en Psicoanálisis orientación lacaniana, pp. 235–261)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Miller, J.-A.', titulo: 'Donc. La lógica de la cura (Cap. XV)', editorial: 'Paidós', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Rabinovich, D.', titulo: 'Libido, goce y objeto a (en Psicoanálisis orientación lacaniana, pp. 261–274)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Santimaría, L.', titulo: 'Un objeto novedoso en la enseñanza de Lacan: la construcción del objeto a en El seminario 10 (en Psicoanálisis orientación lacaniana, pp. 275–289)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Sotelo, I.', titulo: 'Clínica de la urgencia', editorial: 'JCE Ediciones', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },
          { autor: 'Sotelo, I.', titulo: 'Intervención del analista: pausa, silencio, interpretación (en DATUS, pp. 149–165)', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad VII · Cuarto paradigma: El goce fragmentado y el objeto a' },

          // Unidad VIII: Quinto paradigma: "El goce discursivo"
          { autor: 'Bassols, M.', titulo: 'Trauma en los cuerpos, violencia en las ciudades', editorial: 'Blog Miquel Bassols', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Brousse, M.-H.', titulo: 'I can\'t get no satisfaction. Una interpretación de los Rolling Stones a la luz del psicoanálisis (en El Superyó: del Ideal hacia el objeto, pp. 9–16)', editorial: 'Colección Grulla', año: '2012', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Gómez, M.', titulo: 'El significante representa el goce para otro significante (en Del significante a la letra, pp. 67–85)', editorial: 'Alción Editora', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Lacan, J.', titulo: 'De la plusvalía al plus-de-gozar (Clase I, pp. 11–24) y Topología del Otro (Clase III, pp. 41–57) (en El Seminario, Libro 16: De un Otro al otro)', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Lacan, J.', titulo: 'Producción de los cuatro discursos (Clase I, pp. 9–25) y Del mito a la estructura (pp. 125–170) (en El Seminario, Libro 17: El reverso del psicoanálisis)', editorial: 'Paidós', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Laurent, E.', titulo: 'Lacan y los discursos', editorial: 'Manantial', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Miller, J.-A.', titulo: 'Los signos del goce (Caps. XIII, XIV y XVII)', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Rodríguez Acquarone, P.', titulo: 'El campo del goce: los discursos y el objeto a plus-de-gozar (en Psicoanálisis orientación lacaniana, pp. 311–327)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Rodríguez, L.', titulo: 'La entropía del goce (en Psicoanálisis orientación lacaniana, pp. 327–340)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },
          { autor: 'Sotelo, I.', titulo: 'El goce en los cuatro discursos (en Psicoanálisis orientación lacaniana, pp. 291–311)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad VIII · Quinto paradigma: El goce discursivo' },

          // Unidad IX: Sexto paradigma: "El goce de lalengua"
          { autor: 'Fernández, D.', titulo: 'Demostración de lo incurable (en Psicoanálisis orientación lacaniana, pp. 343–357)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Gómez, M.', titulo: 'El significante es el signo del sujeto (en Del significante a la letra, pp. 85–141)', editorial: 'Alción Editora', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Lacan, J.', titulo: 'Aun (El Seminario, Libro 20 · Clases I, III, IV, V, VI, VII y VIII, incluyendo Del goce, pp. 9–20)', editorial: 'Paidós', año: '1981', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Laurent, E.', titulo: 'Las promesas del nuevo amor', editorial: 'Revista Digital Traumatismo Freud, N° 1', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Miller, J.-A.', titulo: 'Los signos del goce (Caps. XX y XXI)', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Sotelo, I.', titulo: 'Interpretación y posición del analista a la luz del paradigma seis (en Psicoanálisis orientación lacaniana, pp. 357–363)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Sotelo, I.', titulo: 'La vida y su goce', editorial: 'Virtualia · Revista digital de la EOL, N° 41', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },
          { autor: 'Valcarce, L.', titulo: 'Dos figuras del goce-Uno (en Psicoanálisis orientación lacaniana, pp. 363–376)', editorial: 'JCE Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad IX · Sexto paradigma: El goce de lalengua' },

          // Unidad X: Lo femenino en Freud y Lacan y nuevas identidades de género
          { autor: 'Bassols, M.', titulo: 'El goce es queer por definición (en Feminismos. Variaciones y controversias, pp. 85–90)', editorial: 'EOL / Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Brousse, M.-H.', titulo: 'La mitad de LOM (en Feminismos. Variaciones y controversias, pp. 70–84)', editorial: 'EOL / Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Coccoz, V.', titulo: 'La encrucijada adolescente de la joven homosexual y la solución del amor cortés (en Freud. Un despertar de la humanidad, pp. 225–252)', editorial: 'Gredos', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Coccoz, V.', titulo: 'Freud y las mujeres (en Freud. Un despertar de la humanidad, pp. 253–296)', editorial: 'Gredos', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Freud, S.', titulo: 'Tres ensayos de teoría sexual (Obras Completas, Tomo VII, pp. 109–223)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Freud, S.', titulo: 'El problema económico del masoquismo (Obras Completas, Tomo XIX, pp. 165–177)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Freud, S.', titulo: 'Algunas consecuencias psíquicas de la diferencia anatómica entre los sexos (Obras Completas, Tomo XIX, pp. 267–277)', editorial: 'Amorrortu', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Freud, S.', titulo: '33ª Conferencia: La feminidad (Obras Completas, pp. 104–126)', editorial: 'Amorrortu', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'García, G.', titulo: 'La pequeña K (…) (en Sexualidad femenina, pp. 65–77)', editorial: 'EOL', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Gorostiza, L.', titulo: '¿La feminización del mundo? (en Feminismos. Variaciones y controversias, pp. 55–74)', editorial: 'EOL / Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Lacan, J.', titulo: 'Ideas directivas para un congreso sobre la sexualidad femenina (en Escritos 2, 2ª ed., pp. 689–700)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Lacan, J.', titulo: 'Aun (El Seminario, Libro 20 · Clases VI y VII)', editorial: 'Paidós', año: '1981', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Laurent, E.', titulo: 'Posiciones femeninas del ser (en Sexualidad femenina, pp. 43–55)', editorial: 'EOL', año: '1994', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },
          { autor: 'Miller, J.-A.', titulo: 'Encuentro con Jacques-Alain Miller (en Feminismos. Variaciones y controversias, pp. 17–40)', editorial: 'EOL / Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad X · Lo femenino, sexuación e identidades de género' },

          // Complementaria destacada (de Bibliografía ampliatoria, Unidad XI y espacios optativos)
          { autor: 'Lacan, J.', titulo: 'Lo simbólico, lo imaginario y lo real (en De los Nombres del Padre, pp. 13–64)', editorial: 'Paidós', año: '2005', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'La instancia de la letra en el inconsciente o la razón desde Freud (en Escritos 1, pp. 461–495)', editorial: 'Siglo XXI', año: '2008', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Subversión del sujeto y dialéctica del deseo en el inconsciente freudiano (en Escritos 2, pp. 755–789)', editorial: 'Siglo XXI', año: '2008', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'El establecimiento de "El seminario" de Jacques Lacan', editorial: 'Tres Haches', año: '1999', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'Teoría de los goces (en Recorrido de Lacan. Ocho conferencias, pp. 149–160)', editorial: 'Manantial', año: '1991', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'La última enseñanza de Lacan (en El lugar y el lazo, pp. 137–155)', editorial: 'Paidós', año: '2013', tipo: 'Complementaria' },
          { autor: 'Laurent, E.', titulo: 'El orden simbólico en el siglo XXI: consecuencias para la cura (pp. 55–66)', editorial: 'Revista Lacaniana de Psicoanálisis, N° 12 · EOL / Grama', año: '2012', tipo: 'Complementaria' },
          { autor: 'Valcarce, L.', titulo: 'Las presentaciones de enfermos de Lacan', editorial: 'Grama', año: '2015', tipo: 'Complementaria' },
          { autor: 'Becker, H.', titulo: 'Manual de escritura para científicos sociales', editorial: 'Siglo XXI', año: '2011', tipo: 'Complementaria' },
          { autor: 'Natale, L. y Alazraki, D.', titulo: 'Escribir textos monográficos (en I. Klein, Ed., El taller del escritor universitario, pp. 126–143)', editorial: 'Prometeo', año: '2007', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 4. Construcción de los Conceptos Psicoanalíticos (Cód. 798)
  {
    id: 'construccion-conceptos-psicoanaliticos',
    nombre: 'Construcción de los Conceptos Psicoanalíticos',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Psicoanálisis: Freud'],
    descripcion:
      'Materia electiva del Ciclo de Formación General que aborda el soporte epistemológico de la construcción de conceptos en psicoanálisis y propone una lectura lógica del nudo síntoma, goce y cuerpo desde la obra de Freud hasta la enseñanza de Jacques Lacan. Articula de modo sistemático la elaboración conceptual con la construcción de casos clínicos y el estudio del lugar, la ética y la aptitud del psicoanalista.',
    objetivos: [
      'Aprehender la modalidad y especificidad epistemológica de la construcción de conceptos en psicoanálisis y su diferencia respecto de otras áreas del saber.',
      'Comprender las especificidades de la clínica del síntoma en Freud y en Lacan, distinguiendo sus dimensiones de ciframiento/sentido y de satisfacción/goce.',
      'Indagar la solidaridad lógica de los conceptos de síntoma, goce y cuerpo a lo largo de los distintos momentos del proceso analítico (inicio, transcurso y final de análisis).',
      'Investigar la construcción razonada de casos clínicos, su lectura e interpretación, situando lo específico del lugar y la aptitud del psicoanalista.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 798)',
        titular: 'María de los Ángeles Córdoba',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=798&anio=2026&cuatrimestre=2',
        enfoque:
          'Orientación psicoanalítica freudiano-lacaniana (en la línea de investigación y producción de Osvaldo Delgado, María de los Ángeles Córdoba, Silvia Pino y la Escuela de la Orientación Lacaniana) que estudia cómo los conceptos no están disyuntos de la singularidad de la clínica ni cerrados de una vez para siempre. El programa de teóricos recorre cuatro módulos en torno a la evolución del síntoma —desde pulsión, fantasía y fantasma (Dora), pasando por castración y extraterritorialidad (Juanito) y el disfuncionamiento/masoquismo/reacción terapéutica negativa (Hombre de los Lobos), hasta el síntoma como funcionamiento, el sinthome y la sexuación (testimonios de pase)—, mientras que los trabajos prácticos abordan el quehacer y la adquisición de la aptitud del analista a través de casos clínicos freudianos y contemporáneos (caso Diario, Hombre de las Ratas, la Acrópolis, Hilda Doolittle, Theodor Reik y testimonios de pase). Se dicta en 1° y 2° cuatrimestre con una carga horaria de 4 horas semanales obligatorias (2 hs de teóricos y 2 hs de prácticos vinculados a cada teórico). Ofrece una rica trama de actividades optativas: Pasantías Clínicas en instituciones (PAUSA, Causa Clínica, Hospital Evita de Lanús, Hospital Penna, CEP-UNSAM e IREP), la Semana Clínica anual junto a Freud I, un Taller de Lectura y Escritura académica, Escuela de Ayudantes y seminarios optativos como «Lo femenino y el psicoanálisis».',
        evaluacion:
          'Dos exámenes parciales escritos: 1° parcial presencial sobre los dos primeros módulos del programa; 2° parcial domiciliario sobre los dos últimos módulos acompañado de un coloquio grupal sobre el tema elegido. Promoción Sin Examen Final: 75% de asistencia a las actividades obligatorias (teóricos y prácticos) y calificación mínima de 7 (siete) puntos en cada evaluación (no se contempla recuperatorio para acceder a la promoción sin final). Promoción Con Examen Final: 75% de asistencia a teóricos y prácticos y mínimo de 4 (cuatro) puntos en cada instancia —con posibilidad de 1 examen recuperatorio por aplazo o ausencia justificada (enfermedad, trabajo o superposición horaria con certificación)— más examen final oral individual.',
        bibliografia: [
          // Teóricos · Módulo 1: Síntoma: pulsión, fantasía, fantasma
          { autor: 'Delgado, O.', titulo: 'Valor epistemológico del obstáculo en la reforma de la razón freudiana (en Conjeturas psicoanalíticas)', editorial: 'JCE Ediciones', año: '2011', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Freud, S.', titulo: 'Mis tesis sobre el papel de la sexualidad en la etiología de las neurosis (Obras Completas, Tomo VII)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Freud, S.', titulo: 'Fantasías histéricas y su relación con la bisexualidad (Obras Completas, Tomo IX)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Freud, S.', titulo: '27ª Conferencia: La transferencia (en Conferencias de introducción al psicoanálisis, Obras Completas, Tomo XVI)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Freud, S.', titulo: '28ª Conferencia: La terapia analítica (en Conferencias de introducción al psicoanálisis, Obras Completas, Tomo XVI)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Lacan, J.', titulo: 'Intervención sobre la transferencia (en Escritos 1)', editorial: 'Siglo XXI', año: '1978', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Lacan, J.', titulo: 'Introducción del gran Otro (Clase XIX, en El Seminario, Libro 2: El yo en la teoría de Freud y en la técnica psicoanalítica)', editorial: 'Paidós', año: '1983', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Miller, J.-A.', titulo: 'El axioma del fantasma (en Conferencias porteñas, Tomo I, pp. 103–114)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },
          { autor: 'Pino, S. y Córdoba, M. A.', titulo: 'Síntoma-fantasía: la función de la palabra en los comienzos (en O. Delgado, Comp., Construcción de los conceptos psicoanalíticos)', editorial: 'JCE Ediciones', año: '2012', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 1 · Síntoma: pulsión, fantasía, fantasma' },

          // Teóricos · Módulo 2: Síntoma - Castración
          { autor: 'Delgado, O.', titulo: 'El Edipo como operador estructural (en Conjeturas psicoanalíticas)', editorial: 'JCE Ediciones', año: '2011', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Delgado, O.', titulo: 'Consideraciones críticas de la concepción freudiana de los complejos de Edipo y castración (en La subversión freudiana y sus consecuencias)', editorial: 'JVE Ediciones', año: '2005', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Delgado, O.', titulo: 'Entrevista al Prof. Dr. Osvaldo Delgado', editorial: 'Revista Traumatismo Freud', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Delgado, O.', titulo: '…latencia', editorial: 'Revista Traumatismo Freud', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Freud, S.', titulo: 'Conferencia 17: El sentido de los síntomas (Obras Completas, Tomo XVI)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Freud, S.', titulo: 'Conferencia 23: Los caminos de la formación del síntoma (Obras Completas, Tomo XVI)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Caps. 2, 3, 4, 7 y 8, Obras Completas, Tomo XX)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Caps. 9, 10 y 11)', editorial: 'Paidós', año: '1994', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Lacan, J.', titulo: 'Presencia del analista (Clase X, en El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis)', editorial: 'Paidós', año: '1989', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Lacan, J.', titulo: 'Ideas directivas para un congreso sobre la sexualidad femenina (en Escritos 2, pp. 689–702)', editorial: 'Siglo XXI', año: '2008', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Miller, J.-A.', titulo: 'Seminario de Barcelona: sobre Die Wege der Symptombildung', editorial: 'Revista Freudiana, N° 19 · ELP', año: '1996', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },
          { autor: 'Pino, S.', titulo: 'Síntoma–Castración: autoerotismo ampliado y extraterritorialidad (en O. Delgado, Comp., Construcción de los conceptos psicoanalíticos)', editorial: 'JCE Ediciones', año: '2012', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 2 · Síntoma y castración' },

          // Teóricos · Módulo 3: Síntoma - Disfuncionamiento
          { autor: 'Córdoba, M. A.', titulo: 'El problema del masoquismo en la clínica psicoanalítica (en Síntoma, cuerpo y goce en la experiencia analítica, pp. 49–64)', editorial: 'JVE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Delgado, O.', titulo: 'Partenaire fantasma–partenaire síntoma (en Construcción de los conceptos psicoanalíticos II: Fantasma, pp. 45–51)', editorial: 'JCE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Delgado, O.', titulo: 'Construcción de los conceptos psicoanalíticos II: Fantasma (Parte II, pp. 85–143)', editorial: 'JCE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Freud, S.', titulo: 'De la historia de una neurosis infantil (Cap. 4, Obras Completas, Tomo XVII)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Freud, S.', titulo: 'Pegan a un niño (Obras Completas, Tomo XVII)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Freud, S.', titulo: 'El yo y el ello (Cap. V, Obras Completas, Tomo XIX)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Freud, S.', titulo: 'Análisis terminable e interminable (Caps. VI, VII y VIII, Obras Completas, Tomo XXIII)', editorial: 'Amorrortu', año: '1990', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Miller, J.-A.', titulo: 'Dos dimensiones clínicas: síntoma y fantasma (Cap. 2, ptos. 2 y 3, en Conferencias porteñas, Tomo I)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Miller, J.-A.', titulo: 'El axioma del fantasma (Cap. 3, pto. 1, en Conferencias porteñas, Tomo I)', editorial: 'Paidós', año: '2009', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },
          { autor: 'Miller, J.-A.', titulo: 'La envoltura formal del síntoma', editorial: 'Manantial', año: '1992', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 3 · Síntoma y disfuncionamiento' },

          // Teóricos · Módulo 4: Síntoma como funcionamiento - El sinthome
          { autor: 'Córdoba, M. A.', titulo: 'Síntoma y cuerpo a partir de la categoría: no hay relación sexual (en Síntoma, cuerpo y goce en la experiencia analítica, pp. 93–100)', editorial: 'JVE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Delgado, O.', titulo: 'Género y sexuación (en Leyendo a Freud desde un diván lacaniano, pp. 51–82)', editorial: 'Grama', año: '2021', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Delgado, O.', titulo: 'Parte 5: Conclusiones finales (en La aptitud de psicoanalista, pp. 313–347)', editorial: 'Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Delgado, O.', titulo: 'Huellas freudianas en la conceptualización lacaniana de lo real (en Construcción de los conceptos psicoanalíticos II: Fantasma, pp. 27–43)', editorial: 'JCE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Freud, S.', titulo: 'Carta a la madre de un joven homosexual (1900)', editorial: 'Revista Traumatismo Freud', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Lacan, J.', titulo: 'Del sentido, del sexo y de lo real (Clase VI, en El Seminario, Libro 23: El sinthome, pp. 121–123)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Laurent, E.', titulo: 'Las promesas del nuevo amor', editorial: 'Revista Traumatismo Freud', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Miller, J.-A.', titulo: 'El primado de la práctica (en La experiencia de lo real en la cura psicoanalítica, p. 261)', editorial: 'Paidós', año: '2003', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Miller, J.-A.', titulo: 'Leer un síntoma', editorial: 'Revista Lacaniana, N° 12 · Grama', año: '2012', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },
          { autor: 'Palomera, V.', titulo: 'El inconsciente, Aun...', editorial: 'Revista Traumatismo Freud', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Módulo 4 · Síntoma como funcionamiento: el sinthome' },

          // Prácticos · Módulo 1: La experiencia ética y la pulsión de muerte
          { autor: 'Delgado, O.', titulo: 'La aptitud de psicoanalista (Parte II: La experiencia ética y la pulsión de muerte, pp. 89–193)', editorial: 'Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · La experiencia ética y la pulsión de muerte' },
          { autor: 'Delgado, O.', titulo: 'Dualismos pulsionales (en Construcción de los conceptos psicoanalíticos II: Fantasma, pp. 15–25)', editorial: 'JCE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · La experiencia ética y la pulsión de muerte' },
          { autor: 'Delgado, O.', titulo: 'Diario (en Conjeturas psicoanalíticas)', editorial: 'JCE Ediciones', año: '2011', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · La experiencia ética y la pulsión de muerte' },
          { autor: 'Lacan, J.', titulo: 'Presencia del analista (Clase X, en El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis)', editorial: 'Paidós', año: '1987', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 1 · La experiencia ética y la pulsión de muerte' },

          // Prácticos · Módulo 2: El yo y las resistencias estructurales
          { autor: 'Delgado, O.', titulo: 'La aptitud de psicoanalista (Parte III: El yo y las resistencias estructurales, pp. 193–288)', editorial: 'Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 2 · El yo y las resistencias estructurales' },
          { autor: 'Delgado, O. (Comp.)', titulo: 'Huellas freudianas en la última enseñanza de Lacan (Volumen II: El Hombre de las Ratas)', editorial: 'Grama', año: '2014', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 2 · El yo y las resistencias estructurales' },
          { autor: 'Delgado, O. y otros', titulo: 'Interpretación y construcción (en Huellas freudianas en la última enseñanza de Lacan, Vol. III: La clínica de lo real en Freud, pp. 159–168)', editorial: 'Grama', año: '2017', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 2 · El yo y las resistencias estructurales' },
          { autor: 'Freud, S.', titulo: 'A propósito de un caso de neurosis obsesiva (Obras Completas, Tomo X)', editorial: 'Amorrortu', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 2 · El yo y las resistencias estructurales' },

          // Prácticos · Módulo 3: La aptitud en Freud
          { autor: 'Córdoba, M. A.', titulo: 'Huellas de lo real en la clínica freudiana. Identificación y sinthome (en Síntoma, cuerpo y goce en la experiencia analítica, pp. 85–91)', editorial: 'JVE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · La aptitud en Freud' },
          { autor: 'Delgado, O.', titulo: 'La aptitud de psicoanalista (Parte IV: La aptitud en Freud, pp. 289–312, y Parte V: Conclusiones finales, pp. 313–347)', editorial: 'Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · La aptitud en Freud' },
          { autor: 'Delgado, O. y otros', titulo: 'Huellas freudianas en la última enseñanza de Lacan (Volumen III: La clínica de lo real en Freud)', editorial: 'Grama', año: '2017', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · La aptitud en Freud' },
          { autor: 'Freud, S.', titulo: 'Carta a Romain Rolland. Una perturbación del recuerdo en la Acrópolis (Obras Completas, Tomo XXII)', editorial: 'Amorrortu', año: '1989', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · La aptitud en Freud' },
          { autor: 'Miller, J.-A.', titulo: 'El hueso de un análisis (Prólogo, Cap. 1 y Cap. 2)', editorial: 'Tres Haches', año: '1998', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 3 · La aptitud en Freud' },

          // Prácticos · Módulo 4: La adquisición de la aptitud de analista
          { autor: 'Brodsky, G.', titulo: 'Après-coup', editorial: 'Revista Lacaniana, N° 10 · Grama', año: '2010', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · La adquisición de la aptitud de analista' },
          { autor: 'Delgado, O.', titulo: 'Partenaire fantasma–partenaire síntoma (en Construcción de los conceptos psicoanalíticos II: Fantasma, pp. 45–51)', editorial: 'JCE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · La adquisición de la aptitud de analista' },
          { autor: 'Mildiner, B.', titulo: 'Saber hablar', editorial: 'Revista Lacaniana, N° 18 · Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Prácticos · Módulo 4 · La adquisición de la aptitud de analista' },

          // Complementaria destacada (de Bibliografía optativa)
          { autor: 'Córdoba, M. A.', titulo: 'Sobre la construcción de conceptos en psicoanálisis (en Síntoma, cuerpo y goce en la experiencia analítica, pp. 13–22)', editorial: 'JVE Ediciones', año: '2017', tipo: 'Complementaria' },
          { autor: 'Delgado, O.', titulo: 'Las diferentes conceptualizaciones del lugar del analista en la obra de S. Freud (en Conjeturas psicoanalíticas)', editorial: 'JCE Ediciones', año: '2011', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'El problema económico del masoquismo (Obras Completas, Tomo XIX)', editorial: 'Amorrortu', año: '1990', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Construcciones en psicoanálisis (Obras Completas, Tomo XXIII)', editorial: 'Amorrortu', año: '1989', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Conferencia en Ginebra sobre el síntoma (en Intervenciones y textos II)', editorial: 'Manantial', año: '2007', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Proposición del 9 de octubre de 1967 acerca del psicoanalista de la Escuela (en Otros Escritos)', editorial: 'Paidós', año: '2012', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'Del síntoma al sinthome (Cap. 17 en El partenaire síntoma)', editorial: 'Paidós', año: '2008', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'Un-cuerpo (Cap. 7 en El ultimísimo Lacan)', editorial: 'Paidós', año: '2013', tipo: 'Complementaria' },
          { autor: 'Bassols, M.', titulo: 'La diferencia de los sexos / Desde el binarismo sexual hacia el unarismo del goce (en La diferencia de los sexos no existe en el inconsciente, pp. 23–39 y 65–68)', editorial: 'Grama', año: '2021', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 5. Psicología Política Cát. II (Cód. 810)
  {
    id: 'psico-politica-2',
    nombre: 'Psicología Política Cát. II',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    correlativas: ['Psicología Social'],
    descripcion:
      'Asignatura electiva del Ciclo de Formación General dedicada al estudio de la relación recíproca entre los sistemas políticos, económicos y comunicacionales y la subjetividad, las actitudes, los valores y las conductas individuales. Analiza al individuo como sujeto político y público en la sociedad contemporánea, examinando fenómenos como la democracia, el populismo, el autoritarismo, la polarización, los sesgos cognitivos y la comunicación gubernamental y de campaña.',
    objetivos: [
      'Comprender las herramientas conceptuales y metodológicas necesarias para elucidar la constitución del objeto de estudio de la Psicología Política y desarrollar investigaciones y aplicaciones sobre el sujeto en su relación con lo político.',
      'Reflexionar sobre el carácter interdisciplinario de la Psicología Política —articulando psicología, política y economía— para analizar cómo los sistemas políticos, económicos y comunicacionales moldean las subjetividades.',
      'Adquirir un bagaje conceptual, técnico y crítico que permita ofrecer opinión calificada sobre fenómenos de alto interés social y contribuir al fortalecimiento de las instituciones democráticas.',
      'Promover la responsabilidad social y política, la empatía, el respeto por el otro y la participación en proyectos de investigación en Psicología Política.'
    ],
    catedras: [
      {
        nombre: 'Cátedra II (Cód. 810)',
        titular: 'Jorge Biglieri',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=810&anio=2026&cuatrimestre=2',
        enfoque:
          'Perspectiva interdisciplinaria y crítica de la Psicología Política (tradición de investigación UBACyT de la cátedra, en diálogo con la psicología social, la teoría política y la ciencia cognitiva) que se distancia del mero empirismo estadístico para consolidar un objeto teórico: el individuo como sujeto político y sujeto público en la sociedad contemporánea. Se articula en torno a tres hipótesis centrales: la inducción de distintos tipos de subjetividad por parte de los sistemas políticos, la conformación de un sujeto público universal mediado por el dinero, y la persistencia de formas de poder precapitalistas que condicionan negativamente el desarrollo subjetivo. Las clases teóricas (11 unidades) abordan la historia de la disciplina (McGuire), cognición social y sesgos (Kahneman), ideología política (Bobbio, Greenberg y Jonas), poder y autoridad (Zimbardo, Ungaretti y Etchezahar), liderazgo y tríada oscura, democracia y regla de mayoría, populismo y extremismo (Aslanidis, Forgas, Kruglanski), polarización política (Jost, Klein) y propaganda (Bernays, Domenach). Los trabajos prácticos (14 encuentros) complementan el recorrido trabajando socialización política, valores (Schwartz), personalidad autoritaria (Adorno, Etchezahar), identidad social (Huddy), influencia de minorías (Moscovici), participación política, comunicación gubernamental, agenda setting (Aruguete) y estrategias de campaña (Crespo, Riorda), además de acercar a los estudiantes a la metodología y publicaciones de los proyectos UBACyT de la cátedra. Dictado en 1° y 2° cuatrimestre.',
        evaluacion:
          'Dos instancias obligatorias de evaluación: 1 Parcial Presencial Escrito (TP 7) y 1 Trabajo Práctico Domiciliario (TP 13). Promoción Sin Examen Final: calificación mínima de 7 (siete) puntos en cada una de las dos instancias evaluativas. Promoción Con Examen Final: aprobar ambas instancias con un mínimo de 4 (cuatro) puntos —pudiendo recuperar únicamente una de ellas en la fecha de cierre (TP 14)— más examen final oral. Alumnos libres: deben presentar y aprobar un trabajo escrito de articulación teórica y relevamiento bibliográfico 15 días antes de la fecha de examen (requisito excluyente), y luego aprobar un examen final libre de dos instancias (primero escrito y, previa aprobación, examen oral).',
        bibliografia: [
          // Teóricos · Unidad 1: Definición y antecedentes
          { autor: 'McGuire, W. J.', titulo: 'La relación política-psicológica: tres fases de un largo asunto (trad. Cátedra Psicología Política II · orig. 1993)', editorial: 'UBA', año: '1993', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 1 · Definición y antecedentes de la Psicología Política' },

          // Teóricos · Unidad 2: Cognición social
          { autor: 'Kahneman, D.', titulo: 'Primera parte: Dos sistemas (en Pensar rápido, pensar despacio)', editorial: 'Debate', año: '2012', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 2 · Cognición social' },

          // Teóricos · Unidad 3: Ideología política
          { autor: 'Bobbio, N.', titulo: 'Derecha e izquierda', editorial: 'Taurus', año: '2014', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 3 · Ideología política' },
          { autor: 'Greenberg, J. y Jonas, E.', titulo: 'Motivos psicológicos y orientación política: la izquierda, la derecha y la rigidez (trad. Cátedra · orig. 2003)', editorial: 'UBA', año: '2003', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 3 · Ideología política' },

          // Teóricos · Unidad 4: Poder y autoridad
          { autor: 'Ungaretti, J. y Etchezahar, E.', titulo: 'Seis factores de influencia', editorial: 'Ficha de Cátedra · Psicología Política Cát. II · UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 4 · Poder y autoridad' },
          { autor: 'Zimbardo, P.', titulo: 'Psicología del poder y del mal: ¿Todo el poder a la persona? ¿A la situación? ¿Al sistema? (trad. Cátedra · orig. 2006)', editorial: 'UBA', año: '2006', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 4 · Poder y autoridad' },

          // Teóricos · Unidad 5: Liderazgo
          { autor: 'Blanco, A., Caballero, A. y de la Corte, L.', titulo: 'Capítulo 5: Jefes, líderes y directivos (en Psicología de los grupos)', editorial: 'Pearson Educación', año: '2005', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 5 · Liderazgo' },
          { autor: 'Furtner, M. R., Maran, T. y Rauthmann, J. F.', titulo: 'Liderazgo oscuro: el papel de los rasgos de personalidad de la tríada oscura (trad. Cátedra · orig. 2017)', editorial: 'UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 5 · Liderazgo' },

          // Teóricos · Unidad 6: Democracia e influencia de las mayorías
          { autor: 'Maldonado Muñoz, M.', titulo: 'Democracia, derechos y regla de mayoría: una mirada a partir de la teoría de Norberto Bobbio (pp. 127–162)', editorial: 'Isonomía, 44', año: '2016', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 6 · Democracia e influencia de las mayorías' },

          // Teóricos · Unidad 7: Populismo I
          { autor: 'Aslanidis, P.', titulo: 'La psicología social del populismo (trad. Cátedra · orig. 2018)', editorial: 'UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 7 · Populismo I' },
          { autor: 'Forgas, J. P., Crano, W. D. y Fiedler, K.', titulo: 'La psicología del populismo: el desafío tribal a la democracia liberal (trad. Cátedra)', editorial: 'UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 7 · Populismo I' },

          // Teóricos · Unidad 8: Populismo II y extremismo
          { autor: 'Kruglanski, A., Szumowska, E. y Kopetz, C.', titulo: 'La psicología del extremismo (trad. Cátedra)', editorial: 'UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 8 · Populismo II y extremismo' },
          { autor: 'Lobato, R.', titulo: 'En busca de los extremos: tres modelos para comprender la radicalización (pp. 107–125)', editorial: 'Revista de Estudios en Seguridad Internacional, 5(2)', año: '2019', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 8 · Populismo II y extremismo' },

          // Teóricos · Unidad 9: Polarización política
          { autor: 'Jost, J. T.', titulo: 'Mecanismos cognitivo-motivacionales de la polarización política en contextos socio-comunicativos (trad. Cátedra · orig. 2022)', editorial: 'UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 9 · Polarización política' },
          { autor: 'Klein, E.', titulo: 'Capítulo 3: Su cerebro sobre los grupos (en Por qué estamos polarizados)', editorial: 'Capitán Swing', año: '2022', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 9 · Polarización política' },

          // Teóricos · Unidad 10: Sesgos cognitivos
          { autor: 'Kahneman, D.', titulo: 'Segunda parte: Heurística y sesgos (en Pensar rápido, pensar despacio)', editorial: 'Debate', año: '2012', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 10 · Sesgos cognitivos' },

          // Teóricos · Unidad 11: Propaganda
          { autor: 'Bernays, E.', titulo: 'Capítulo 4: La psicología de las relaciones públicas (en Propaganda)', editorial: 'Libros del Zorzal', año: '2016', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 11 · Propaganda' },
          { autor: 'Domenach, J.-M.', titulo: 'La propaganda política', editorial: 'Eudeba', año: '2001', tipo: 'Obligatoria', unidad: 'Teóricos · Unidad 11 · Propaganda' },

          // Prácticos · TP 1: Presentación y definición
          { autor: 'Dávila, J., Fouce, J., Gutiérrez, L., Lillo de la Cruz, L. y Martín, E.', titulo: 'La psicología política contemporánea (pp. 21–43)', editorial: 'Psicología Política, 17', año: '1998', tipo: 'Obligatoria', unidad: 'Prácticos · TP 1 · Psicología Política contemporánea' },

          // Prácticos · TP 2: Socialización política
          { autor: 'Ungaretti, J.', titulo: 'El proceso de socialización política', editorial: 'Ficha de Cátedra · Psicología Política Cát. II · UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Prácticos · TP 2 · Socialización política' },
          { autor: 'Rodríguez, A.', titulo: 'Socialización política (en J. Seoane y A. Rodríguez, Eds., Psicología Política, pp. 133–161)', editorial: 'Síntesis', año: '1988', tipo: 'Obligatoria', unidad: 'Prácticos · TP 2 · Socialización política' },

          // Prácticos · TP 3: Valores y política
          { autor: 'Jaume, L.', titulo: 'El estudio de los valores desde la psicología social', editorial: 'Ficha de Cátedra · Psicología Política Cát. II · UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Prácticos · TP 3 · Valores y política' },
          { autor: 'Schwartz, S. H. y Barnea, M.', titulo: 'Los valores en orientaciones políticas: aplicaciones en España, Venezuela y México (pp. 15–40)', editorial: 'Psicología Política, 11', año: '1995', tipo: 'Obligatoria', unidad: 'Prácticos · TP 3 · Valores y política' },

          // Prácticos · TP 4: Personalidad autoritaria
          { autor: 'Etchezahar, E.', titulo: 'Autoritarismo del ala de derechas', editorial: 'Ficha de Cátedra · Psicología Política Cát. II · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Prácticos · TP 4 · Personalidad autoritaria' },
          { autor: 'Etchezahar, E. y Brussino, S.', titulo: 'Dimensiones del autoritarismo', editorial: 'Ficha de Cátedra · Psicología Política Cát. II · UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Prácticos · TP 4 · Personalidad autoritaria' },
          { autor: 'Sangrador García, J. L.', titulo: 'La personalidad autoritaria (en F. Jiménez Burillo, Ed., Psicología de las relaciones de autoridad y poder, pp. 127–167)', editorial: 'UOC', año: '2006', tipo: 'Obligatoria', unidad: 'Prácticos · TP 4 · Personalidad autoritaria' },

          // Prácticos · TP 5: Identidad y política
          { autor: 'Canto Ortiz, J. y Moral Toranzo, F.', titulo: 'El sí mismo desde la teoría de la identidad social (pp. 59–70)', editorial: 'Escritos de Psicología, 7', año: '2005', tipo: 'Obligatoria', unidad: 'Prácticos · TP 5 · Identidad y política' },
          { autor: 'Huddy, L.', titulo: 'De la identidad social a la política: un examen crítico de la teoría de la identidad social (trad. Cátedra · orig. 2001)', editorial: 'UBA', año: '2001', tipo: 'Obligatoria', unidad: 'Prácticos · TP 5 · Identidad y política' },

          // Prácticos · TP 6: Influencia de las minorías
          { autor: 'Doms, M. y Moscovici, S.', titulo: 'Innovación e influencia de las minorías (en S. Moscovici, Ed., Psicología Social 2, pp. 71–116)', editorial: 'Hurope', año: '1986', tipo: 'Obligatoria', unidad: 'Prácticos · TP 6 · Influencia de las minorías' },

          // Prácticos · TP 8: Participación política
          { autor: 'Castro, D. A.', titulo: 'La participación política en la teoría democrática: de la modernidad al siglo XXI (pp. 173–193)', editorial: 'Revista de Estudios Políticos, 174', año: '2016', tipo: 'Obligatoria', unidad: 'Prácticos · TP 8 · Participación política' },

          // Prácticos · TP 9: Comunicación gubernamental
          { autor: 'Elizalde, L. y Riorda, M. (Eds.)', titulo: 'Gobierno bien, pero comunico mal (en Comunicación gubernamental: más 360° que nunca, pp. 69–97)', editorial: 'La Crujía', año: '2020', tipo: 'Obligatoria', unidad: 'Prácticos · TP 9 · Comunicación gubernamental' },

          // Prácticos · TP 10: Agenda política
          { autor: 'Aruguete, N.', titulo: 'Introducción y Cap. 9: Hallazgos recientes de agenda setting (en El poder de la agenda. Políticas, medios y público)', editorial: 'Biblos', año: '2016', tipo: 'Obligatoria', unidad: 'Prácticos · TP 10 · Agenda política (Agenda Setting)' },

          // Prácticos · TP 11: Comunicación política I
          { autor: 'Crespo, I., Garrido, A., Carletta, I. y Riorda, M.', titulo: 'Manual de comunicación política y estrategias de campaña. Candidatos, medios y electores (Caps. 1, 2, 5 y 6)', editorial: 'Biblos', año: '2011', tipo: 'Obligatoria', unidad: 'Prácticos · TP 11 · Comunicación política I' },

          // Prácticos · TP 12: Comunicación política II
          { autor: 'Crespo-Martínez, I.', titulo: 'Diez tendencias para esta década en comunicación política (pp. 6–20)', editorial: 'Más Poder Local, 42', año: '2020', tipo: 'Obligatoria', unidad: 'Prácticos · TP 12 · Comunicación política II: estrategias de campaña' },
          { autor: 'Crespo-Martínez, I.', titulo: '¿Cómo cambia la comunicación política? Reflexiones y tendencias a partir de las experiencias de América Latina (pp. 155–184)', editorial: 'Democracias, 3(3)', año: '2015', tipo: 'Obligatoria', unidad: 'Prácticos · TP 12 · Comunicación política II: estrategias de campaña' },

          // Complementaria destacada
          { autor: 'Adorno, T., Frenkel-Brunswik, E., Levinson, D. y Sanford, R. N.', titulo: 'La personalidad autoritaria (Introducción, Metodología y Conclusiones)', editorial: 'Eudeba', año: '1950', tipo: 'Complementaria' },
          { autor: 'Benbenaste, N.', titulo: 'Psicología de los regímenes políticos', editorial: 'JVE Ediciones', año: '2009', tipo: 'Complementaria' },
          { autor: 'Bobbio, N.', titulo: 'La teoría de las formas de gobierno en la historia del pensamiento político (Caps. 1, 2 y 3)', editorial: 'Fondo de Cultura Económica', año: '1994', tipo: 'Complementaria' },
          { autor: 'Jost, J. T.', titulo: 'Ideología política: su estructura, funciones y afinidades electivas (trad. Cátedra · orig. 2009)', editorial: 'UBA', año: '2009', tipo: 'Complementaria' },
          { autor: 'Lindholm, C.', titulo: 'Carisma. Análisis del fenómeno carismático y su relación con la conducta humana y los cambios sociales (Caps. 4, 5 y 6)', editorial: 'Síntesis', año: '2001', tipo: 'Complementaria' },
          { autor: 'Montero, M.', titulo: 'Una orientación para la psicología política en América Latina (pp. 27–43)', editorial: 'Psicología Política, 3', año: '1991', tipo: 'Complementaria' },
          { autor: 'van Dijk, T. A.', titulo: 'Política, ideología y discurso (pp. 15–47)', editorial: 'Quórum Académico, 2(2)', año: '2005', tipo: 'Complementaria' },
          { autor: 'Weber, M.', titulo: 'La política como profesión', editorial: 'Austral', año: '2007', tipo: 'Complementaria' },
          { autor: 'Žižek, S.', titulo: 'Ideología: un mapa de la cuestión', editorial: 'Fondo de Cultura Económica', año: '2003', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // 6. Psicología de la Personalidad (Cód. 860)
  {
    id: 'psico-personalidad',
    nombre: 'Psicología de la Personalidad',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    correlativas: ['Procesos Psicológicos Básicos', 'Psicología Social'],
    descripcion:
      'Materia electiva del Ciclo de Formación General ubicada en la frontera entre la psicología básica y la aplicada, dedicada al estudio científico de las teorías clásicas y contemporáneas de la personalidad, los instrumentos psicométricos para su evaluación y los modelos clasificatorios y tratamientos basados en evidencia de los trastornos de la personalidad. Brinda herramientas fundamentales para los ámbitos clínico, jurídico-forense, laboral-organizacional, educacional y de investigación.',
    objetivos: [
      'Conocer y contrastar las teorías clásicas, los enfoques psicoanalíticos y del apego, y los modelos empíricos contemporáneos de la personalidad (tripartito de Eysenck, psicobiológico de Cloninger y Cinco Grandes Factores).',
      'Adquirir nociones prácticas sobre instrumentos autoadministrados de medición de la personalidad y regulación emocional (IPIP-FFM, PANAS, MEDI y DERS) y su utilidad en los distintos ámbitos profesionales.',
      'Identificar los trastornos de la personalidad y analizar críticamente las clasificaciones categoriales (DSM-5-TR) y sus alternativas dimensionales (CIE-11), híbridas (Modelo Alternativo del DSM-5) y transdiagnósticas.',
      'Conocer y evaluar críticamente los tratamientos cognitivo-conductuales y transdiagnósticos basados en evidencia para los trastornos de la personalidad y emocionales (Beck, Linehan, Barlow, Craske, Lynch y Sauer-Zavala).'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 860)',
        titular: 'Cristian Garay',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=860&anio=2026&cuatrimestre=2',
        enfoque:
          'Perspectiva científica enmarcada en la psicología basada en evidencia, priorizando teorías, instrumentos y modelos psicopatológicos con sólido sustento empírico y consenso internacional, sin omitir el diálogo crítico con los aportes psicoanalíticos y del apego (Mitchell, Kernberg, Bowlby, Westen y Gabbard). A lo largo de ocho unidades recorre los fundamentos históricos (temperamento, carácter, personalidad y cultura), los modelos de rasgos de H. Eysenck, C. R. Cloninger y los Cinco Grandes Factores, y el manejo práctico de instrumentos adaptados en Argentina (IPIP-FFM, PANAS, MEDI y DERS). En la segunda parte profundiza en los trastornos de la personalidad desde el enfoque categorial del DSM-5-TR, el modelo dimensional de la CIE-11 y el modelo híbrido alternativo del DSM-5, culminando en los tratamientos cognitivo-conductuales y transdiagnósticos contemporáneos: Terapia Cognitiva (A. T. Beck), Terapia Dialéctico-Conductual (M. Linehan), Protocolo Unificado (D. Barlow), Tratamiento de Afecto Positivo (M. Craske), módulos basados en personalidad para TLP (S. Sauer-Zavala) y Terapia Dialéctico-Conductual Radicalmente Abierta para el sobrecontrol (T. Lynch). Como rasgo distintivo, la cátedra traduce al español literatura internacional reciente no disponible en castellano e incorpora investigaciones locales propias. Dictado en 1° y 2° cuatrimestre con carga horaria de 60 horas cuatrimestrales (4 hs semanales obligatorias: 2 hs de teóricos expositivos con intercambio y 2 hs de prácticos con viñetas, videos, role play y puntuación de escalas).',
        evaluacion:
          'Dos exámenes parciales individuales, escritos y presenciales: 1° parcial sobre contenidos y bibliografía de la primera parte (TP 7); 2° parcial sobre contenidos y bibliografía de la segunda parte articulados sobre una viñeta clínica (TP 13). Promoción Sin Examen Final: 75% de asistencia a clases teóricas y trabajos prácticos, calificación mínima de 7 (siete) puntos en cada uno de los dos parciales y no haberse presentado a recuperatorio por aplazo. Promoción Con Examen Final: 75% de asistencia a teóricos y prácticos y aprobación de ambos parciales con mínimo de 4 (cuatro) puntos —con derecho a un único recuperatorio por aplazo— más examen final.',
        bibliografia: [
          // Unidad 1: Introducción
          { autor: 'Benet-Martínez, V. y Oishi, S.', titulo: 'Cultura y personalidad (en O. P. John, R. W. Robins y L. A. Pervin, Eds., Handbook of personality: Theory and research, 3ª ed., pp. 542–567 · trad. de la cátedra)', editorial: 'The Guilford Press', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción histórica, conceptual y cultural' },
          { autor: 'Bergner, R. M.', titulo: '¿Qué es la personalidad? Dos mitos y una definición (trad. de la cátedra)', editorial: 'New Ideas in Psychology, 57, Art. 100759', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción histórica, conceptual y cultural' },
          { autor: 'Sauer-Zavala, S. y Barlow, D. H.', titulo: 'Perspectivas sobre temperamento y personalidad (en Neuroticism: A new framework for emotional disorders and their treatment, pp. 1–27 · trad. de la cátedra)', editorial: 'The Guilford Press', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad 1 · Introducción histórica, conceptual y cultural' },

          // Unidad 2: Enfoques psicoanalíticos de la personalidad
          { autor: 'Cantón Duarte, J. y Cortés Arboleda, M.', titulo: 'Teoría y evaluación del apego (en Desarrollo socioafectivo y de la personalidad, pp. 17–46)', editorial: 'Alianza Editorial', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 2 · Enfoques psicoanalíticos y teoría del apego' },
          { autor: 'Westen, D., Gabbard, G. O. y Ortigo, K. M.', titulo: 'Abordajes psicoanalíticos de la personalidad (en Handbook of personality: Theory and research, 3ª ed., pp. 61–113 · trad. de la cátedra)', editorial: 'The Guilford Press', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 2 · Enfoques psicoanalíticos y teoría del apego' },

          // Unidad 3: Modelos y teorías de la personalidad
          { autor: 'Cloninger, C. R., Svrakic, D. M. y Przybeck, T. R.', titulo: 'Un modelo psicobiológico del temperamento y el carácter (pp. 975–990 · trad. de la cátedra)', editorial: 'Archives of General Psychiatry, 50(12)', año: '1993', tipo: 'Obligatoria', unidad: 'Unidad 3 · Modelos y teorías de la personalidad' },
          { autor: 'Schmidt, V., Firpo, L., Vion, D., De Costa Oliván, M. E., Casella, L., Cuenya, L., Blum, G. D. y Pedrón, V.', titulo: 'Modelo psicobiológico de personalidad de Eysenck: una historia proyectada hacia el futuro (pp. 1–21)', editorial: 'Revista Internacional de Psicología, 11(2)', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 3 · Modelos y teorías de la personalidad' },
          { autor: 'Sánchez, R. y Ledesma, R.', titulo: 'Los cinco grandes factores: cómo entender la personalidad y cómo evaluarla (en A. Monjeau, Ed., Conocimiento para la transformación, pp. 131–160)', editorial: 'Ediciones UAA', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3 · Modelos y teorías de la personalidad' },

          // Unidad 4: Instrumentos de medición de la personalidad
          { autor: 'Cremades, C. F., Garay, C. J., Etchevers, M. J., Muiños, R., Peker, G. M. y Gómez Penedo, J. M.', titulo: 'Adaptación y validación de la Escala de Dificultades en la Regulación Emocional en adultos del Área Metropolitana de Buenos Aires (pp. 1–18)', editorial: 'Avances en Psicología Latinoamericana, 41(3)', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 4 · Instrumentos de medición de la personalidad' },
          { autor: 'Cupani, M.', titulo: 'El cuestionario de personalidad IPIP-FFM: resultados preliminares de una adaptación en una muestra de preadolescentes argentinos (pp. 51–58)', editorial: 'Perspectivas en Psicología, 6', año: '2009', tipo: 'Obligatoria', unidad: 'Unidad 4 · Instrumentos de medición de la personalidad' },
          { autor: 'Gallo, M., Celleri, M., Cremades, C. F. y Garay, C. J.', titulo: 'Adaptación y validación del Inventario Multidimensional de Trastornos Emocionales (MEDI) para el Área Metropolitana de Buenos Aires, Argentina', editorial: 'Versión en español inédita · Cátedra UBA', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 4 · Instrumentos de medición de la personalidad' },
          { autor: 'Santángelo, P. R., Brandariz, R. A., Cremonte, M. y Conde, K. N.', titulo: 'Nuevas evidencias de las propiedades psicométricas del PANAS en población estudiantil argentina (pp. 752–760)', editorial: 'Revista Argentina de Clínica Psicológica, 28(5)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 4 · Instrumentos de medición de la personalidad' },

          // Unidad 5: Personalidad y trastornos mentales
          { autor: 'American Psychiatric Association (APA)', titulo: 'Trastornos de personalidad (en Manual diagnóstico y estadístico de los trastornos mentales, 5ª ed., rev. texto · DSM-5-TR)', editorial: 'Editorial Panamericana', año: '2022/2023', tipo: 'Obligatoria', unidad: 'Unidad 5 · Personalidad y trastornos mentales (modelo categorial)' },
          { autor: 'Belloch Fuster, A. y Soriano, G. G.', titulo: 'Los trastornos de personalidad paranoide, esquizoide y esquizotípico (en Belloch Fuster y Fernández Álvarez, Coords., Tratado de trastornos de la personalidad, pp. 47–74)', editorial: 'Editorial Síntesis', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 5 · Personalidad y trastornos mentales (modelo categorial)' },
          { autor: 'Belloch Fuster, A.', titulo: 'Los trastornos de la personalidad antisocial, límite, histriónico y narcisista (en Tratado de trastornos de la personalidad, pp. 87–89)', editorial: 'Editorial Síntesis', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 5 · Personalidad y trastornos mentales (modelo categorial)' },
          { autor: 'Caballo, V., Ruiz Soto, L. y Salazar, I. C.', titulo: 'Trastornos de la personalidad (en Caballo, Salazar y Carrobles, Dirs., Manual de psicopatología y trastornos psicológicos, pp. 465–505)', editorial: 'Ediciones Pirámide', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad 5 · Personalidad y trastornos mentales (modelo categorial)' },
          { autor: 'Cupani, M., Sánchez, D. A., Gross, M., Chiepa, J. y Deanna, R.', titulo: 'El modelo de los cinco factores y su relación con los trastornos de personalidad (pp. 31–46)', editorial: 'Revista Peruana de Psicología y Trabajo Social, 2(2)', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 5 · Personalidad y trastornos mentales (modelo categorial)' },
          { autor: 'Soriano, G. G. y Belloch Fuster, A.', titulo: 'Los trastornos de personalidad por evitación, por dependencia, obsesivo-compulsivo, depresivo y negativista (en Tratado de trastornos de la personalidad, pp. 131–156)', editorial: 'Editorial Síntesis', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 5 · Personalidad y trastornos mentales (modelo categorial)' },

          // Unidad 6: Modelos cognitivo-conductuales de los trastornos de personalidad
          { autor: 'Arntz, A., Lobbestael, J., Livesley, J. W. y Larstone, R.', titulo: 'Estructuras y procesos cognitivos en los trastornos de la personalidad (en Handbook of personality disorders: Theory, research, and treatment, pp. 141–154 · trad. de la cátedra)', editorial: 'The Guilford Press', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 6 · Modelos cognitivo-conductuales de los trastornos de personalidad' },
          { autor: 'Beck, A. T., Freeman, A., Davis, D. D. y cols.', titulo: 'Teoría de los trastornos de la personalidad (en Cognitive Therapy of Personality Disorders, 2ª ed., pp. 17–51 · trad. de la cátedra)', editorial: 'The Guilford Press', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 6 · Modelos cognitivo-conductuales de los trastornos de personalidad' },
          { autor: 'Linehan, M. M.', titulo: 'Capítulos 2 y 4 (en Terapia Dialéctica Conductual del Trastorno Límite de la Personalidad, pp. 107–125)', editorial: 'Tres Olas Ediciones', año: '1993/2025', tipo: 'Obligatoria', unidad: 'Unidad 6 · Modelos cognitivo-conductuales de los trastornos de personalidad' },
          { autor: 'Lencioni, G. F.', titulo: 'Terapia dialéctico-conductual (en C. J. Garay y G. P. Korman, Comps., Innovaciones en los modelos cognitivo-conductuales, pp. 71–112)', editorial: 'Akadia Editorial', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 6 · Modelos cognitivo-conductuales de los trastornos de personalidad' },

          // Unidad 7: Modelos dimensionales e híbridos de los trastornos de la personalidad
          { autor: 'American Psychiatric Association (APA)', titulo: 'Modelo alternativo del DSM-5 para los trastornos de la personalidad (en Manual diagnóstico y estadístico de los trastornos mentales, 5ª ed., rev. texto)', editorial: 'Editorial Panamericana', año: '2022/2023', tipo: 'Obligatoria', unidad: 'Unidad 7 · Modelos dimensionales e híbridos (CIE-11 y DSM-5)' },
          { autor: 'Caballo, V., Ruiz Soto, L. y Salazar, I. C.', titulo: 'Trastornos de la personalidad (en Manual de psicopatología y trastornos psicológicos, pp. 465–505)', editorial: 'Ediciones Pirámide', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad 7 · Modelos dimensionales e híbridos (CIE-11 y DSM-5)' },
          { autor: 'World Health Organization (WHO)', titulo: 'Trastornos de la personalidad y rasgos relacionados (en Clasificación Internacional de las Enfermedades, 11ª ed. · CIE-11)', editorial: 'OMS', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 7 · Modelos dimensionales e híbridos (CIE-11 y DSM-5)' },

          // Unidad 8: Personalidad y enfoques transdiagnósticos
          { autor: 'Barlow, D. H., Farchione, T. J., Sauer-Zavala, S., Murray Latin, H., Ellard, K. K., Bullis, J. R. y cols.', titulo: 'Capítulos 1 y 2 (en Protocolo Unificado para el tratamiento transdiagnóstico de los trastornos emocionales. Manual del terapeuta)', editorial: 'Alianza Editorial', año: '2018/2019', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },
          { autor: 'Celleri, M.', titulo: 'Tratamiento de Afecto Positivo para ansiedad y depresión (en M. Celleri, M. Kaplan y C. J. Garay, Coords., Terapias cognitivo-conductuales transdiagnósticas para ansiedad y depresión)', editorial: 'Akadia Editorial', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },
          { autor: 'Celleri, M., Cremades, C. F. y Garay, C. J.', titulo: '¿Se puede cambiar la personalidad?: El rol del neuroticismo en el desarrollo de los trastornos emocionales y sus implicancias en el tratamiento', editorial: 'InterseccionesPSI · Fac. Psicología UBA', año: '2024', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },
          { autor: 'Garay, C. J.', titulo: 'Surgimiento de las perspectivas transdiagnósticas en el campo de las terapias cognitivo-conductuales (en Terapias cognitivo-conductuales transdiagnósticas para ansiedad y depresión)', editorial: 'Akadia Editorial', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },
          { autor: 'Lynch, T. R.', titulo: 'Introducción y Capítulo 1 (en Terapia Dialéctica Conductual Radicalmente Abierta —RO DBT—. Teoría y práctica para el tratamiento de los trastornos de sobrecontrol, pp. 21–46)', editorial: 'Tres Olas Ediciones', año: '2018/2020', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },
          { autor: 'Reker, A. y Sauer-Zavala, S.', titulo: 'Protocolo Unificado: tratamiento transdiagnóstico para los trastornos internalizadores (en Terapias cognitivo-conductuales transdiagnósticas para ansiedad y depresión)', editorial: 'Akadia Editorial', año: '2025', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },
          { autor: 'Sauer-Zavala, S., Southward, M. W., Hood, C. O., Elhusseini, S., Fruhbauerova, M., Stumpp, N. E. y Semcho, S. A.', titulo: 'Desarrollo conceptual y datos de casos sobre un tratamiento modular, basado en la personalidad para el trastorno límite de la personalidad (pp. 369–380 · trad. de la cátedra)', editorial: 'Personality Disorders, 14(4)', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 8 · Personalidad y enfoques transdiagnósticos' },

          // Complementaria destacada
          { autor: 'Allport, F. H. y Allport, G. W.', titulo: 'Personality Traits: Their Classification and Measurement (pp. 6–40)', editorial: 'The Journal of Abnormal Psychology and Social Psychology, 16(1)', año: '1921', tipo: 'Complementaria' },
          { autor: 'Goldberg, L. R.', titulo: 'An alternative "description of personality": The Big-Five factor structure (pp. 1216–1229)', editorial: 'Journal of Personality and Social Psychology, 59(6)', año: '1990', tipo: 'Complementaria' },
          { autor: 'McCrae, R. R. y Costa, P. T., Jr.', titulo: 'A five-factor theory of personality (en Handbook of Personality: Theory and Research, 2ª ed., pp. 139–153)', editorial: 'The Guilford Press', año: '1999', tipo: 'Complementaria' },
          { autor: 'Bowlby, J., Ainsworth, M. y Bretherton, I.', titulo: 'The origins of attachment theory (pp. 759–775)', editorial: 'Developmental Psychology, 28(5)', año: '1992', tipo: 'Complementaria' },
          { autor: 'Kernberg, O. F. y Caligor, E.', titulo: 'A psychoanalytic theory of personality disorders (en Major theories of personality disorder, 2ª ed., pp. 114–156)', editorial: 'The Guilford Press', año: '2005', tipo: 'Complementaria' },
          { autor: 'Watson, D., Clark, L. A. y Tellegen, A.', titulo: 'Development and validation of brief measures of positive and negative affect: The PANAS scales (pp. 1063–1070)', editorial: 'Journal of Personality and Social Psychology, 54(6)', año: '1988', tipo: 'Complementaria' },
          { autor: 'Young, J. E., Klosko, J. S. y Weishaar, M. E.', titulo: 'Terapia de Esquemas: una guía práctica', editorial: 'Desclée de Brouwer', año: '2003/2013', tipo: 'Complementaria' },
          { autor: 'Barlow, D. H., Sauer-Zavala, S., Carl, J. R., Bullis, J. R. y Ellard, K. K.', titulo: 'The nature, diagnosis, and treatment of neuroticism: Back to the future (pp. 344–365)', editorial: 'Clinical Psychological Science, 2(3)', año: '2014', tipo: 'Complementaria' },
          { autor: 'Mulder, R. T.', titulo: 'ICD-11 Personality Disorders: Utility and Implications of the New Model', editorial: 'Frontiers in Psychiatry, 12, 655548', año: '2021', tipo: 'Complementaria' },
          { autor: 'Craske, M. G., Dour, H. J., Treanor, M. y Meuret, A. E. (Eds.)', titulo: 'Positive affect treatment for depression and anxiety: Therapist guide', editorial: 'Oxford University Press', año: '2022', tipo: 'Complementaria' }
        ]
      }
    ]
  }
];
