import type { Materia } from './types';

export const IDIOMAS_MATERIAS: Materia[] = [
  {
    id: 'req-idioma-1',
    nombre: 'Requisito Idioma: Módulo I (Inglés / Francés)',
    año: 2,
    ciclo: 'Requisito Idioma',
    cuatrimestre: 1,
    descripcion:
      'Primer nivel obligatorio de lectocomprensión en lengua extranjera (a elección entre Inglés —Cátedra I o II— o Francés). Se cursa de forma virtual en el Campus de la Facultad y también puede acreditarse mediante examen libre / prueba de comprensión lectora o certificación internacional.',
    objetivos: [
      'Identificar los géneros discursivos propios de la psicología y sus rasgos textuales, paratextuales y contextuales en lengua extranjera.',
      'Aplicar estrategias de lectura académica (global, focalizada, inferencial y crítica) según el propósito lector.',
      'Reconocer recursos léxico-gramaticales clave, vocabulario disciplinar específico y criterios de consulta en diccionarios y herramientas digitales.',
      'Sintetizar y parafrasear en español las ideas principales de textos disciplinares breves y transferir estas prácticas a la lectura en lengua materna.'
    ],
    correlativas: ['Procesos Psicológicos Básicos', 'Psicoanálisis: Freud'],
    catedras: [
      {
        nombre: 'Inglés · Cátedra I (Cód. 835)',
        titular: 'Rubén Daniel Mazzei',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=835&anio=2026&cuatrimestre=2',
        enfoque:
          'Se encuadra en el Inglés con Fines Académicos Específicos (ESAP), la pedagogía basada en géneros discursivos, las alfabetizaciones académicas y la Gramática Sistémica Funcional (Halliday), articulando procesos interactivos top-down y bottom-up con enfoques socioculturales y críticos. Trabaja géneros breves y multimodales (pósters, presentaciones, extended definitions, posteos académicos, abstracts y artículos) integrando la lectura con la escucha, la escritura académica (resúmenes, paráfrasis, outlines, reading logs) y el uso crítico de recursos digitales e IA mediante aprendizaje basado en proyectos. Cursada virtual combinada en el campus UBA con seguimiento docente semanal, tutorías y clases sincrónicas quincenales. Contacto para adaptaciones por discapacidad: idiomainglespsi@psi.uba.ar.',
        evaluacion:
          'Promoción directa sin examen final con calificación conceptual (Aprobado / Desaprobado). Requiere al menos 75% de asistencia a las clases sincrónicas quincenales, 70% o más de aprobación en las actividades obligatorias del campus, entrega del trabajo de metacognición en la semana 7 y aprobación de un trabajo práctico grupal basado en proyectos con presentación final integradora. También puede acreditarse sin cursar mediante prueba de comprensión lectora en carácter de examen libre en los turnos oficiales.',
        bibliografia: [
          { autor: 'Alderson, C. y Bachman, L.', titulo: 'Chapter 1: The Nature of Reading (en Assessing Reading)', editorial: 'Cambridge University Press', año: '2000', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Basturkmen, H.', titulo: 'Ideas and Options in English for Specific Purposes', editorial: 'Lawrence Erlbaum Associates', año: '2006', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Bax, S.', titulo: 'Discourse and Genre: Using Language in Context', editorial: 'Palgrave', año: '2011', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Canagarajah, A. S.', titulo: 'Multilingual writers and the academic community: towards a critical relationship (Journal of English for Academic Purposes, 1(1), pp. 29–44)', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Carlino, P.', titulo: 'Escribir, leer y aprender en la universidad', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Duke, N. y Pearson, P.', titulo: 'Effective Practices for Developing Reading Comprehension (en What Research Has to Say About Reading Instruction)', editorial: 'International Reading Association', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Dunn, D., Halonen, J. y Smith, A.', titulo: 'Teaching Critical Thinking in Psychology', editorial: 'Wiley-Blackwell', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Halliday, M. A. K.', titulo: 'An Introduction to Functional Grammar (rev. C. Matthiessen)', editorial: 'Hodder Arnold', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Kress, G. y Van Leeuwen, T.', titulo: 'Multimodal Discourse', editorial: 'Hodder Arnold', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Kumaravadivelu, B.', titulo: 'A Postmethod Perspective on English Language Teaching (World Englishes, 22(4), pp. 539–550)', año: '2003', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Motteram, G.', titulo: 'Innovations in Learning Technologies for English Language Teaching', editorial: 'British Council', año: '2013', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Paltridge, B.', titulo: 'Discourse Analysis: An Introduction (Caps. 4 y 6: Discourse and genre / Discourse grammar)', editorial: 'Continuum', año: '2007', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Paltridge, B.', titulo: 'Genre and the Language Learning Classroom (Caps. 1 y 2)', editorial: 'The University of Michigan Press', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Jones, R. y Lock, G.', titulo: 'Functional Grammar in the ESL Classroom: Noticing, Exploring and Practising', editorial: 'Palgrave', año: '2011', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Rolinska, A., Guariento, B. y Al-Masri, N.', titulo: 'English for Specific Academic Purposes: Student Partnership Across Borders', editorial: 'British Council', año: '2016', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' }
        ]
      },
      {
        nombre: 'Inglés · Cátedra II (Cód. 853)',
        titular: 'Cristina Banfi',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=853&anio=2026&cuatrimestre=2',
        enfoque:
          'Se inscribe en el marco de English for Specific Purposes (ESP) con foco en la lectocomprensión de textos breves vinculados a las asignaturas correlativas (manuales introductorios, artículos científicos de SciELO/Redalyc/Scopus/APA, estudios de casos clínicos y textos de divulgación). Se cursa de manera 100% a distancia y asincrónica a través de Moodle (accesible desde computadora o celular), estructurada en 5 ejes simultáneos (introducción disciplinar, lectura de textos científicos, estructura textual, estrategias de lectura y análisis crítico), con videos guiados, análisis morfológico y de cognados, glosario colaborativo, foros moderados y ejercicios de síntesis en español. También puede acreditarse mediante certificación internacional o examen libre.',
        evaluacion:
          'Promoción regular con escala conceptual (Aprobado / Desaprobado). Requiere aprobar el 75% de los cuestionarios autoadministrados de revisión en Moodle, un trabajo grupal de análisis textual a mitad de cursada y un examen integrador a distancia con verificación de identidad. Cuenta con una instancia de recuperación del trabajo de análisis o del examen integrador. Los estudiantes libres deben acreditar competencias equivalentes.',
        bibliografia: [
          { autor: 'Arnoux, E., Di Stefano, M. y Pereira, C.', titulo: 'La lectura y la escritura en la universidad', editorial: 'Eudeba', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Bein, R., Bonnin, J., Di Stefano, M., Lauria, D. y Pereira, C. (Eds.)', titulo: 'Homenaje a Elvira Arnoux: Estudios de análisis del discurso, glotopolítica y pedagogía de la lectura y la escritura (Tomo I)', editorial: 'Facultad de Filosofía y Letras, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'GCBA', titulo: 'Propuesta de lecto-comprensión en una segunda lengua extranjera (en Diseño Curricular de Lenguas Extranjeras)', editorial: 'GCBA', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Grabe, W. y Stoller, F. L.', titulo: 'Teaching and Researching Reading (3ª ed.)', editorial: 'Routledge', año: '2020', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Grellet, F.', titulo: 'Developing Reading Skills: A Practical Guide to Reading Comprehension Exercises (2ª ed.)', editorial: 'Cambridge University Press', año: '2010', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Mikulecky, B. S. y Jeffries, L.', titulo: 'More Reading Power: Reading for Pleasure, Comprehension Skills, Thinking Skills, Reading Faster (3ª ed.)', editorial: 'Pearson Education', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Nuttall, C.', titulo: 'Teaching Reading Skills in a Foreign Language (2ª ed.)', editorial: 'Heinemann', año: '2013', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Perfetti, C. A., Landi, N. y Oakhill, J.', titulo: 'The acquisition of reading comprehension skills (en The Science of Reading: A Handbook, pp. 227–247)', editorial: 'Blackwell Publishing', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Schmitt, N.', titulo: 'Researching Vocabulary: A Vocabulary Research Manual', editorial: 'Palgrave Macmillan', año: '2010', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Silberstein, S.', titulo: 'Techniques and Resources in Teaching Reading', editorial: 'Oxford University Press', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Snow, C. E.', titulo: 'Reading for Understanding: Toward a Research and Development Program in Reading Comprehension', editorial: 'RAND Corporation', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Tierney, R. J. y Pearson, P. D.', titulo: 'Toward a composing model of reading (Language Arts, 60(5), pp. 568–580)', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Wallace, M. J. y Louden, W.', titulo: 'Reading and Writing in the Academic Community (4ª ed.)', editorial: 'Pearson Education', año: '2014', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Williams, E.', titulo: 'Reading in the Language Classroom', editorial: 'Oxford University Press', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' }
        ]
      },
      {
        nombre: 'Francés · Cátedra Única (Cód. 838)',
        titular: 'Laura Miñones',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=838&anio=2026&cuatrimestre=2',
        enfoque:
          'Concibe la lectura como una actividad de semiosis conceptual activa, articulando procesos alto-bajo y bajo-alto, didácticas funcionales de lenguas extranjeras, alfabetización académica y Français sur Objectifs Spécifiques (FOS). Se dicta en modalidad exclusivamente virtual a través del campus (con encuentros sincrónicos quincenales de consulta optativos) y organiza el trabajo en formato espiralado en 3 unidades: materialidad del texto y paratexto, organización interna y cohesión semántica (uso jerarquizado del diccionario), y dimensión témporo-espacial y sistema verbal, utilizando documentos auténticos de psicoanálisis, psicología, justicia y salud mental en francés.',
        evaluacion:
          'Promoción directa sin examen final con calificación conceptual (Aprobado / Desaprobado). Exige: 1) participación mínima en el 60% de los foros quincenales; 2) aprobación de 1 de 2 tareas obligatorias (semana 3 asincrónica y semana 10 sincrónica con tutoría en línea); 3) aprobación de una tarea final integradora asincrónica (con posible instancia oral sincrónica de discusión y recuperatorio si se cumplieron los requisitos 1 y 2). También existe la opción de rendir una Prueba de Comprensión Lectora presencial por única vez (sin cursar) o examen libre presencial.',
        bibliografia: [
          { autor: 'Alberti, C. y Sauret, M.-J.', titulo: 'La psychanalyse', editorial: 'Éditions Milan', año: '1996', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Althusser, L.', titulo: 'Psychanalyse et sciences humaines', editorial: 'Librairie Générale Française / IMEC', año: '1996', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Assoun, P.-L.', titulo: 'Psychanalyse', editorial: 'PUF (Presses Universitaires de France)', año: '2007', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Brival, M.', titulo: 'La question de la sexualité chez les adolescents (en Les enjeux du développement de l’enfant et de l’adolescent, pp. 201–212)', editorial: 'ÉRÈS', año: '2013', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Buffard, S.', titulo: 'Le psychologue et la justice (Deuxième Congrès National de Psychologues, Lyon)', año: '1971', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Lacan, J.', titulo: 'De la psychose paranoïaque dans ses rapports avec la personnalité: Examen clinique du cas «Aimée» (pp. 153–156)', editorial: 'Éditions du Seuil', año: '1975', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Taly, V. y Emmanuelli, M.', titulo: 'Éclairage psychanalytique du trouble spécifique du développement du langage oral, ou dysphasie de l’enfant (Bulletin de psychologie, 524(2), pp. 167–178)', año: '2013', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus de lectura en francés' },
          { autor: 'Carlino, P.', titulo: 'Escribir, leer y aprender en la universidad. Una introducción a la alfabetización académica', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Complementaria' },
          { autor: 'Dagrang, R. P.', titulo: 'Gramática Francesa - principiante (con respuestas)', editorial: 'Escuela de Idiomas de París', año: '2018', tipo: 'Complementaria' },
          { autor: 'Di Tullio, A.', titulo: 'Manual de gramática del español', editorial: 'Waldhuter Editores', año: '2014', tipo: 'Complementaria' },
          { autor: 'Grassin, J.-F.', titulo: 'Mise en œuvre de la recherche en didactique dans un centre universitaire de FLE (Recherches en didactique des langues et des cultures, 17-3)', año: '2020', tipo: 'Complementaria' },
          { autor: 'McCarthy, M. y McCarten, J.', titulo: 'Interaction management in academic speaking (Linx)', año: '2019', tipo: 'Complementaria' },
          { autor: 'Miñones, L.', titulo: 'Lectocomprensión de textos académicos en lengua extranjera y lectura en lengua materna (Nueva revista de lenguas extranjeras, 14, pp. 155–169)', año: '2011', tipo: 'Complementaria' }
        ]
      }
    ]
  },
  {
    id: 'req-idioma-2',
    nombre: 'Requisito Idioma: Módulo II (Inglés / Francés)',
    año: 2,
    ciclo: 'Requisito Idioma',
    cuatrimestre: 2,
    descripcion:
      'Segundo y último nivel obligatorio del requisito de lengua extranjera (Inglés Cát. I o II, o Francés). Profundiza la comprensión crítica y autónoma de textos académicos extensos y argumentativos (artículos de investigación, capítulos, estudios de casos y bibliografía de tesis) en modalidad virtual.',
    objetivos: [
      'Profundizar la comprensión autónoma de géneros académicos y científicos extensos (artículos de investigación, capítulos de libros, ensayos argumentativos y estudios de casos).',
      'Analizar la estructura argumentativa, las relaciones lógico-retóricas, la polifonía de voces y los posicionamientos enunciativos en textos disciplinares.',
      'Evaluar críticamente fuentes, argumentos, evidencia empírica y posibles falacias en publicaciones científicas internacionales.',
      'Transferir las estrategias de lectura crítica, síntesis comparativa y paráfrasis en español a la cursada del ciclo profesional y la elaboración de la Tesis de Licenciatura.'
    ],
    correlativas: [
      'Requisito Idioma: Módulo I (Inglés / Francés)',
      'Procesos Psicológicos Básicos',
      'Psicoanálisis: Freud'
    ],
    catedras: [
      {
        nombre: 'Inglés · Cátedra I (Cód. 836)',
        titular: 'Rubén Daniel Mazzei',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=836&anio=2026&cuatrimestre=2',
        enfoque:
          'Continúa el enfoque de Inglés con Fines Académicos Específicos (ESAP), alfabetizaciones académicas y Gramática Sistémica Funcional, orientado a la autonomía lectora y a las prácticas académicas necesarias para la Tesis de Licenciatura. Profundiza en géneros extensos (artículos de investigación, divulgación, capítulos de libros, estudios de casos, informes, ensayos argumentativos y formatos multimodales), cadenas genéricas, modalidad/valoración en el discurso y uso crítico de la Inteligencia Artificial para integrar lectura, escucha, escritura y oralidad. Cursada virtual en el campus UBA con clases sincrónicas quincenales, tutorías y acompañamiento docente semanal.',
        evaluacion:
          'Promoción directa sin examen final con calificación conceptual (Aprobado / Desaprobado). Exige 75% de asistencia a las clases sincrónicas quincenales, 70% o más de aprobación en las actividades obligatorias del campus, entrega del trabajo de metacognición en la semana 7 y aprobación de un trabajo práctico grupal basado en proyectos con presentación final integradora. También admite acreditación mediante prueba de comprensión lectora en examen libre.',
        bibliografia: [
          { autor: 'Alderson, C. y Bachman, L.', titulo: 'Chapter 1: The Nature of Reading (en Assessing Reading)', editorial: 'Cambridge University Press', año: '2000', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Basturkmen, H.', titulo: 'Ideas and Options in English for Specific Purposes', editorial: 'Lawrence Erlbaum Associates', año: '2006', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Bax, S.', titulo: 'Discourse and Genre: Using Language in Context', editorial: 'Palgrave', año: '2011', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Canagarajah, A. S.', titulo: 'Multilingual writers and the academic community: towards a critical relationship (Journal of English for Academic Purposes, 1(1), pp. 29–44)', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Carlino, P.', titulo: 'Escribir, leer y aprender en la universidad', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Duke, N. y Pearson, P.', titulo: 'Effective Practices for Developing Reading Comprehension (en What Research Has to Say About Reading Instruction)', editorial: 'International Reading Association', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Dunn, D., Halonen, J. y Smith, A.', titulo: 'Teaching Critical Thinking in Psychology', editorial: 'Wiley-Blackwell', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Enfoques de lectura y ESAP' },
          { autor: 'Halliday, M. A. K.', titulo: 'An Introduction to Functional Grammar (rev. C. Matthiessen)', editorial: 'Hodder Arnold', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Kress, G. y Van Leeuwen, T.', titulo: 'Multimodal Discourse', editorial: 'Hodder Arnold', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Kumaravadivelu, B.', titulo: 'A Postmethod Perspective on English Language Teaching (World Englishes, 22(4), pp. 539–550)', año: '2003', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Motteram, G.', titulo: 'Innovations in Learning Technologies for English Language Teaching', editorial: 'British Council', año: '2013', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Paltridge, B.', titulo: 'Discourse Analysis: An Introduction (Caps. 4 y 6: Discourse and genre / Discourse grammar)', editorial: 'Continuum', año: '2007', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Paltridge, B.', titulo: 'Genre and the Language Learning Classroom (Caps. 1 y 2)', editorial: 'The University of Michigan Press', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Jones, R. y Lock, G.', titulo: 'Functional Grammar in the ESL Classroom: Noticing, Exploring and Practising', editorial: 'Palgrave', año: '2011', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' },
          { autor: 'Rolinska, A., Guariento, B. y Al-Masri, N.', titulo: 'English for Specific Academic Purposes: Student Partnership Across Borders', editorial: 'British Council', año: '2016', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Gramática sistémica y multimodalidad' }
        ]
      },
      {
        nombre: 'Inglés · Cátedra II (Cód. 854)',
        titular: 'Cristina Banfi',
        link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=854&anio=2026&cuatrimestre=2',
        enfoque:
          'Profundiza el enfoque English for Specific Purposes (ESP) sobre textos de mayor extensión utilizados en asignaturas avanzadas del plan de estudios (artículos de investigación en sus secciones Introducción, Método, Resultados, Análisis y Conclusiones; textos expositivos y argumentativos; casos clínicos y manuales). En modalidad 100% online y asincrónica en Moodle, entrena la inferencia de información implícita, la evaluación de argumentos y evidencia, la identificación de falacias y la producción de paráfrasis y síntesis críticas en español. También acreditable por certificación internacional o examen libre.',
        evaluacion:
          'Promoción regular con escala conceptual (Aprobado / Desaprobado). Requiere aprobar el 75% de los cuestionarios autoadministrados de revisión en Moodle, un trabajo grupal de análisis textual al promediar la cursada y un examen integrador a distancia con verificación de identidad. Incluye una instancia de recuperación del trabajo de análisis o del examen integrador. Los estudiantes libres deben acreditar competencias equivalentes.',
        bibliografia: [
          { autor: 'Arnoux, E., Di Stefano, M. y Pereira, C.', titulo: 'La lectura y la escritura en la universidad', editorial: 'Eudeba', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Bein, R., Bonnin, J., Di Stefano, M., Lauria, D. y Pereira, C. (Eds.)', titulo: 'Homenaje a Elvira Arnoux: Estudios de análisis del discurso, glotopolítica y pedagogía de la lectura y la escritura (Tomo III)', editorial: 'Facultad de Filosofía y Letras, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'GCBA', titulo: 'Propuesta de lecto-comprensión en una segunda lengua extranjera (en Diseño Curricular de Lenguas Extranjeras)', editorial: 'GCBA', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Grabe, W. y Stoller, F. L.', titulo: 'Teaching and Researching Reading (3ª ed.)', editorial: 'Routledge', año: '2020', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Grellet, F.', titulo: 'Developing Reading Skills: A Practical Guide to Reading Comprehension Exercises (2ª ed.)', editorial: 'Cambridge University Press', año: '2010', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Mikulecky, B. S. y Jeffries, L.', titulo: 'More Reading Power: Reading for Pleasure, Comprehension Skills, Thinking Skills, Reading Faster (3ª ed.)', editorial: 'Pearson Education', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Nuttall, C.', titulo: 'Teaching Reading Skills in a Foreign Language (2ª ed.)', editorial: 'Heinemann', año: '2013', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Lectocomprensión académica y ESP' },
          { autor: 'Perfetti, C. A., Landi, N. y Oakhill, J.', titulo: 'The acquisition of reading comprehension skills (en The Science of Reading: A Handbook, pp. 227–247)', editorial: 'Blackwell Publishing', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Schmitt, N.', titulo: 'Researching Vocabulary: A Vocabulary Research Manual', editorial: 'Palgrave Macmillan', año: '2010', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Silberstein, S.', titulo: 'Techniques and Resources in Teaching Reading', editorial: 'Oxford University Press', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Snow, C. E.', titulo: 'Reading for Understanding: Toward a Research and Development Program in Reading Comprehension', editorial: 'RAND Corporation', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Tierney, R. J. y Pearson, P. D.', titulo: 'Toward a composing model of reading (Language Arts, 60(5), pp. 568–580)', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Wallace, M. J. y Louden, W.', titulo: 'Reading and Writing in the Academic Community (4ª ed.)', editorial: 'Pearson Education', año: '2014', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' },
          { autor: 'Williams, E.', titulo: 'Reading in the Language Classroom', editorial: 'Oxford University Press', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía de la cátedra · Procesos cognitivos y vocabulario' }
        ]
      },
      {
        nombre: 'Francés · Cátedra Única (Cód. 839)',
        titular: 'Laura Miñones',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=839&anio=2026&cuatrimestre=2',
        enfoque:
          'Profundiza en modalidad virtual el enfoque de semiosis conceptual, alfabetización académica y FOS hacia la transferencia autónoma a la lectura y escritura académica. Se organiza en 2 unidades de complejidad creciente: circulación social, modalización, deixis y polifonía de voces (Unidad 1) y organización lógico-retórica, esquemas argumentativos, conectores, subjuntivo/condicional y lectura comparativa de textos con hipótesis convergentes o divergentes (Unidad 2), incluyendo búsqueda autónoma de corpus en francés y encuentros sincrónicos quincenales de consulta optativos.',
        evaluacion:
          'Promoción directa sin examen final con calificación conceptual (Aprobado / Desaprobado). Exige: 1) participación mínima en el 60% de los foros quincenales; 2) aprobación de 1 de 2 tareas obligatorias (semana 3 asincrónica y semana 10 sincrónica); 3) aprobación de una tarea final integradora asincrónica (con posible instancia oral sincrónica y recuperatorio si se cumplieron los requisitos 1 y 2). También puede acreditarse mediante examen libre presencial o Prueba de Comprensión Lectora presencial por única vez.',
        bibliografia: [
          { autor: 'Adam, C.', titulo: 'Les classifications psychologiques d’auteurs d’infractions à caractère sexuel: une approche critique de la littérature (Déviance et Société, 30(2), pp. 233–261)', año: '2006', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Barjon, C.', titulo: 'Argentine: l’autre passion nationale (Le Nouvel Observateur, 4–10 janvier, p. 10)', año: '1990', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Bernard, J.', titulo: 'Élisabeth Roudinesco, Pourquoi la psychanalyse? (L’Homme, 156, pp. 269–271)', año: '2000', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Bissuel, Y.', titulo: 'Peut-on soigner en milieu pénitentiaire? (L’Évolution Psychiatrique, 58(1), pp. 109–111)', año: '1993', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Boucherat-Hue, V.', titulo: 'L’archaïque des névroses à l’épreuve des psychothérapies psychanalytiques (Psychothérapies, 22(4), pp. 213–228)', año: '2002', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Criquillon Doublet, S.', titulo: 'La Chocolatomanie: un nouveau trouble du comportement alimentaire? (L’Évolution Psychiatrique, 60(4), pp. 849–856)', año: '1995', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Gruhier, F.', titulo: 'De l’autisme infantile à la maladie d’Alzheimer: Musique sur ordonnance (Le Nouvel Observateur)', año: '2004', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Lacan, S.', titulo: 'Un père, puzzle', editorial: 'Gallimard', año: '1994', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Ramadam, Z. y Alemida, A. J.', titulo: 'Phénoménologie du «Cas Anna O.» et les pôles du langage (L’Évolution Psychiatrique, 43(2), pp. 325–338)', año: '1978', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Reich, W.', titulo: 'Reich parle de Freud', editorial: 'Payot', año: '1972', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Zeitoun, C.', titulo: 'Enfants hyperactifs: un traitement en débat (CNRS Le journal, 3)', año: '2007', tipo: 'Obligatoria', unidad: 'Documentos auténticos · Corpus argumentativo y clínico en francés' },
          { autor: 'Carlino, P.', titulo: 'Escribir, leer y aprender en la universidad. Una introducción a la alfabetización académica', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Complementaria' },
          { autor: 'Dagrang, R. P.', titulo: 'Gramática Francesa - principiante (con respuestas)', editorial: 'Escuela de Idiomas de París', año: '2018', tipo: 'Complementaria' },
          { autor: 'Di Tullio, A.', titulo: 'Manual de gramática del español', editorial: 'Waldhuter Editores', año: '2014', tipo: 'Complementaria' },
          { autor: 'Grassin, J.-F.', titulo: 'Mise en œuvre de la recherche en didactique dans un centre universitaire de FLE (Recherches en didactique des langues et des cultures, 17-3)', año: '2020', tipo: 'Complementaria' },
          { autor: 'McCarthy, M. y McCarten, J.', titulo: 'Interaction management in academic speaking (Linx)', año: '2019', tipo: 'Complementaria' },
          { autor: 'Miñones, L.', titulo: 'Lectocomprensión de textos académicos en lengua extranjera y lectura en lengua materna (Nueva revista de lenguas extranjeras, 14, pp. 155–169)', año: '2011', tipo: 'Complementaria' }
        ]
      }
    ]
  }
];
