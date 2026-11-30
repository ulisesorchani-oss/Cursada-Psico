import type { Materia } from './types';

export const CBC_MATERIAS: Materia[] = [
  // CBC
  {
    id: 'cbc-ipc',
    nombre: 'Introducción al Pensamiento Científico',
    año: 0,
    ciclo: 'CBC',
    cuatrimestre: 1,
    descripcion: 'Materia introductoria sobre la lógica, metodología de la ciencia y epistemología.',
    objetivos: [
      'Comprender las bases del razonamiento lógico.',
      'Analizar las diferentes corrientes epistemológicas.',
      'Diferenciar entre ciencia, pseudociencia y conocimiento común.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única',
        titular: 'Varios',
        bibliografia: [
          { autor: 'Gaeta, R.', titulo: 'Nociones de Epistemología', editorial: 'Eudeba', año: '2001', tipo: 'Obligatoria' },
          { autor: 'Kuhn, T.', titulo: 'La estructura de las revoluciones científicas', editorial: 'FCE', año: '1962', tipo: 'Obligatoria' }
        ]
      }
    ]
  },
  {
    id: 'cbc-biologia',
    nombre: 'Biología',
    año: 0,
    ciclo: 'CBC',
    cuatrimestre: 2,
    descripcion: 'Bases biológicas de los seres vivos, genética y evolución.',
    objetivos: [
      'Estudiar la célula y sus funciones.',
      'Comprender las leyes de la herencia.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única',
        titular: 'Varios',
        bibliografia: [
          { autor: 'Curtis, H.', titulo: 'Biología', editorial: 'Panamericana', año: '2008', tipo: 'Obligatoria' }
        ]
      }
    ]
  },
  {
    id: 'cbc-matematica',
    nombre: 'Matemática',
    año: 0,
    ciclo: 'CBC',
    cuatrimestre: 1,
    descripcion: 'Estudio de funciones, límites, derivadas e integrales básicas.',
    objetivos: [
      'Comprender el concepto de función y sus representaciones.',
      'Analizar el comportamiento de funciones mediante el cálculo diferencial.',
      'Resolver problemas de aplicación utilizando herramientas matemáticas.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única',
        titular: 'Varios',
        bibliografia: [
          { autor: 'Stewart, J.', titulo: 'Cálculo de una variable', editorial: 'Cengage Learning', año: '2008', tipo: 'Obligatoria' }
        ]
      }
    ]
  },
  {
    id: 'cbc-icse',
    nombre: 'Introducción al Conocimiento de la Sociedad y el Estado',
    año: 0,
    ciclo: 'CBC',
    cuatrimestre: 1,
    descripcion: 'Análisis histórico y político de la conformación de la sociedad y el estado argentino.',
    objetivos: [
      'Estudiar la historia argentina contemporánea.',
      'Analizar los conceptos de Estado, Nación y Gobierno.',
      'Comprender los procesos democráticos y dictatoriales en Argentina.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única',
        titular: 'Varios',
        bibliografia: [
          { autor: 'Romero, J. L.', titulo: 'Breve historia de la Argentina', editorial: 'FCE', año: '1996', tipo: 'Obligatoria' }
        ]
      }
    ]
  },
  {
    id: 'cbc-semiologia',
    nombre: 'Semiología',
    año: 0,
    ciclo: 'CBC',
    cuatrimestre: 1,
    descripcion: 'Estudio de los signos, el lenguaje y los procesos de comunicación.',
    objetivos: [
      'Introducir la teoría de Saussure y Peirce.',
      'Analizar los discursos sociales.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Arnoux',
        titular: 'Arnoux',
        bibliografia: [
          { autor: 'Saussure, F.', titulo: 'Curso de lingüística general', editorial: 'Losada', año: '1916', tipo: 'Obligatoria' }
        ]
      }
    ]
  },
  {
    id: 'cbc-psico',
    nombre: 'Psicología',
    año: 0,
    ciclo: 'CBC',
    cuatrimestre: 2,
    descripcion: 'Introducción a las principales corrientes y conceptos de la psicología.',
    objetivos: [
      'Presentar el objeto de estudio de la psicología.',
      'Introducir el conductismo, la Gestalt y el psicoanálisis.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Quattrocchi',
        titular: 'Quattrocchi',
        bibliografia: [
          { autor: 'Coscio, R.', titulo: 'Psicología: Una introducción', editorial: 'Eudeba', año: '2005', tipo: 'Obligatoria' }
        ]
      }
    ]
  }
];
