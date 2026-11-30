import type { Materia } from './types';

export const ELECTIVAS_GENERAL_MATERIAS: Materia[] = [
  // MATERIAS ELECTIVAS
  {
    id: 'psicoanalisis-inglesa-1',
    nombre: 'Psicoanálisis: Escuela Inglesa Cát. I',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Estudio de los desarrollos posfreudianos en la escuela inglesa, centrándose en autores como Melanie Klein.',
    objetivos: ['Analizar la teoría de las posiciones esquizo-paranoide y depresiva.', 'Comprender el concepto de fantasía inconsciente.'],
    catedras: [{ nombre: 'Cátedra I (Cód. 051)', titular: 'Estela S. Eisenberg', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=51&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'psicoanalisis-inglesa-2',
    nombre: 'Psicoanálisis: Escuela Inglesa Cát. II',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    descripcion: 'Profundización en la clínica y teoría de la escuela inglesa de psicoanálisis.',
    objetivos: ['Estudiar los aportes de Bion y Winnicott.', 'Analizar la técnica del juego en el análisis de niños.'],
    catedras: [{ nombre: 'Cátedra II (Cód. 052)', titular: 'Fabiana Freidin', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=52&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'psicoanalisis-francesa-1',
    nombre: 'Psicoanálisis: Escuela Francesa Cát. I',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Introducción a los conceptos fundamentales de la escuela francesa de psicoanálisis.',
    objetivos: ['Analizar el retorno a Freud de Jacques Lacan.', 'Estudiar la función del lenguaje en el inconsciente.'],
    catedras: [{ nombre: 'Cátedra I (Cód. 057)', titular: 'Juan de Olaso', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=57&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'psicoanalisis-francesa-2',
    nombre: 'Psicoanálisis: Escuela Francesa Cát. II',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    descripcion: 'Desarrollos avanzados de la teoría lacaniana y sus aplicaciones clínicas.',
    objetivos: ['Estudiar los cuatro conceptos fundamentales del psicoanálisis.', 'Analizar la lógica del fantasma.'],
    catedras: [{ nombre: 'Cátedra II (Cód. 122)', titular: 'Pablo Diego Muñoz', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=122&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'psico-fenomenologica-existencial',
    nombre: 'Psicología Fenomenológica y Existencial',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Estudio del método fenomenológico (Husserl, Heidegger, Sartre, Merleau-Ponty, Jaspers) y la tradición existencial en diálogo crítico con el psicoanálisis (Freud y Lacan) alrededor de la conciencia intencional, el Dasein, la comprensión, la locura, el cuerpo, el prójimo y la libertad.',
    objetivos: [
      'Apropiarse de los conceptos fundamentales del método fenomenológico y la tradición existencial.',
      'Conocer los fundamentos históricos y conceptuales de la relación entre fenomenología, existencialismo y psicoanálisis.',
      'Analizar núcleos temáticos comunes: intencionalidad, Dasein, comprensión, locura, cuerpo, el prójimo y la libertad.'
    ],
    catedras: [
      {
        nombre: 'Cátedra I · Única (Cód. 078)',
        titular: 'Pablo Diego Muñoz',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=78&anio=2026&cuatrimestre=2',
        bibliografia: [
          { autor: 'Pablo Diego Muñoz', titulo: '(Des)encuentros entre fenomenología y psicoanálisis (Vol. I y II)', editorial: 'Eudeba', año: '2014–2015', tipo: 'Obligatoria' },
          { autor: 'Jean-Paul Sartre', titulo: 'El ser y la nada (Las relaciones concretas con el prójimo; El psicoanálisis existencial) y El existencialismo es un humanismo', editorial: 'Losada / Sur', año: '1943 / 1948', tipo: 'Obligatoria' },
          { autor: 'Martin Heidegger', titulo: 'Ser y tiempo (§ 9, § 12, § 14–16 y § 39–41: Dasein, estar-en-el-mundo, angustia y cuidado)', editorial: 'Trotta', año: '1927', tipo: 'Obligatoria' },
          { autor: 'Karl Jaspers', titulo: 'Psicopatología general (Fenomenología y Psicología comprensiva) y Escritos psicopatológicos (Desarrollo o proceso)', editorial: 'FCE / Gredos', año: '1910 / 1946', tipo: 'Obligatoria' },
          { autor: 'Jacques Lacan', titulo: 'De la psicosis paranoica en sus relaciones con la personalidad, Acerca de la causalidad psíquica, Seminario 10 y Seminario 11', editorial: 'Siglo XXI / Paidós', año: '1932–1964', tipo: 'Obligatoria' },
          { autor: 'Maurice Merleau-Ponty', titulo: 'Fenomenología de la percepción (Parte I: El cuerpo) y El mundo de la percepción', editorial: 'Península', año: '1945 / 1948', tipo: 'Obligatoria' },
          { autor: 'Georges Lanteri-Laura', titulo: 'Proceso y psicogénesis en la obra de J. Lacan', editorial: 'Litoral', año: '1984', tipo: 'Obligatoria' },
          { autor: 'Agustín Kripper y Luciano Lutereau', titulo: 'Introducción a la fenomenología (Heidegger, Jaspers, Sartre y Merleau-Ponty)', editorial: 'Cátedra UBA', año: '2015', tipo: 'Obligatoria' }
        ]
      }
    ],
    correlativas: ['Psicoanálisis: Freud', 'Historia de la Psicología']
  },
  {
    id: 'psicoanalisis-psico-yo',
    nombre: 'Psicoanálisis: Psicología del Yo',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Análisis de la corriente de la Psicología del Yo y sus principales exponentes.',
    objetivos: ['Estudiar las funciones del yo y los mecanismos de defensa.', 'Analizar la adaptación y el desarrollo del yo.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 079)', titular: 'Mabel Rosenvald', link: 'https://www.psi.uba.ar/estudiantes.php?var=psicologia/index.php', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'psico-tercera-edad-vejez',
    nombre: 'Psicología de la Tercera Edad y Vejez',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    descripcion: 'Estudio de los procesos psicológicos y sociales durante el envejecimiento.',
    objetivos: ['Comprender la subjetividad en la vejez.', 'Analizar los mitos y prejuicios sobre el envejecimiento.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 080)', titular: 'Ricardo Iacub', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=80&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología']
  },
  {
    id: 'psicodiagnostico-rorschach',
    nombre: 'Psicodiagnóstico: Rorschach',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Teoría y técnica de la aplicación e interpretación del test de Rorschach.',
    objetivos: ['Aprender la administración del test.', 'Interpretar los resultados desde una perspectiva diagnóstica.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 082)', titular: 'Ariana García', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=82&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'problemas-sociologicos',
    nombre: 'Problemas Sociológicos en Psicología',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Análisis de la relación entre los procesos sociales y la subjetividad.',
    objetivos: ['Estudiar las principales teorías sociológicas contemporáneas.', 'Analizar el impacto de lo social en la salud mental.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 087)', titular: 'Liliana Ferrari', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=87&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['CBC']
  },
  {
    id: 'problemas-antropologicos',
    nombre: 'Problemas Antropológicos en Psicología',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    descripcion: 'Estudio de la dimensión cultural y antropológica del ser humano.',
    objetivos: ['Analizar el concepto de hombre en las diferentes culturas.', 'Estudiar la relación entre naturaleza y cultura.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 089)', titular: 'Fernando Gabriel Montañez', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=89&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['CBC']
  },
  {
    id: 'biologia-comportamiento',
    nombre: 'Biología del Comportamiento',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Bases biológicas y evolutivas del comportamiento animal y humano.',
    objetivos: ['Estudiar la etología y la psicología comparada.', 'Analizar las bases genéticas de la conducta.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 090)', titular: 'Rubén Muzio', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=90&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['CBC']
  },
  {
    id: 'problemas-filosoficos',
    nombre: 'Problemas Filosóficos en Psicología',
    año: 2,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Reflexión sobre los fundamentos filosóficos de las teorías psicológicas.',
    objetivos: ['Analizar la relación mente-cuerpo.', 'Estudiar la ética y la epistemología en psicología.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 096)', titular: 'Fabián Allegro', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=96&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['CBC']
  },
  {
    id: 'analisis-modificacion-conducta',
    nombre: 'Análisis y Modificación de la Conducta',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    descripcion: 'Teoría y técnica de las terapias conductuales y cognitivo-conductuales.',
    objetivos: ['Aprender técnicas de modificación de conducta.', 'Analizar los principios del aprendizaje aplicados a la clínica.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 780)', titular: 'José Dahab', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=780&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'psicoanalisis-orientacion-lacaniana',
    nombre: 'Psicoanálisis: Orientación Lacaniana. Clínica y Escritura.',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Estudio de la clínica lacaniana contemporánea y la importancia de la escritura en psicoanálisis.',
    objetivos: ['Analizar el concepto de letra y escritura en Lacan.', 'Estudiar casos clínicos desde la orientación lacaniana.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 806)', titular: 'María Inés Sotelo', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=806&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'construccion-conceptos-psicoanaliticos',
    nombre: 'Construcción de los Conceptos Psicoanalíticos',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Análisis histórico y epistemológico de la formación de los conceptos en psicoanálisis.',
    objetivos: ['Estudiar la evolución de los conceptos freudianos.', 'Analizar las rupturas y continuidades en la teoría.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 798)', titular: 'María de los Ángeles Córdoba', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=798&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicoanálisis: Freud']
  },
  {
    id: 'psico-politica-2',
    nombre: 'Psicología Política Cát. II',
    año: 4,
    ciclo: 'Electivas General',
    cuatrimestre: 2,
    descripcion: 'Estudio de los procesos psicológicos involucrados en la vida política y social.',
    objetivos: ['Analizar el comportamiento electoral y la opinión pública.', 'Estudiar el liderazgo político y la ideología.'],
    catedras: [{ nombre: 'Cátedra II (Cód. 810)', titular: 'Jorge Biglieri', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=810&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Social']
  },
  {
    id: 'psico-personalidad',
    nombre: 'Psicología de la Personalidad',
    año: 3,
    ciclo: 'Electivas General',
    cuatrimestre: 1,
    descripcion: 'Estudio de las diferentes teorías sobre la estructura y dinámica de la personalidad.',
    objetivos: ['Comparar los modelos psicométricos y dinámicos de la personalidad.', 'Analizar el desarrollo de la personalidad.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 860)', titular: 'Cristian Garay', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=860&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Procesos Psicológicos Básicos', 'Psicología Social']
  }
];
