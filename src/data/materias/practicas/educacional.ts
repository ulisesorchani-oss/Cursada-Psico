import type { Materia } from '../types';

export const PRACTICAS_EDUCACIONAL_MATERIAS: Materia[] = [
  // Área Educacional
  {
    id: 'orientacion-vocacional-practica',
    nombre: 'Orientación Vocacional y Ocupacional',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Educacional',
    cuatrimestre: 1,
    descripcion: 'Práctica profesional en procesos de orientación vocacional.',
    objetivos: ['Realizar procesos de orientación individual.', 'Participar en talleres grupales en escuelas.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 100)', titular: 'Gabriela Aisenson', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=100&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental']
  },
  {
    id: 'discapacidad-niñez-adolescencia-integracion',
    nombre: 'Discapacidad: Intervenciones en la Niñez y la Adolescencia. El Proceso de Integración.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Educacional',
    cuatrimestre: 2,
    descripcion: 'Práctica sobre la integración escolar de niños con discapacidad.',
    objetivos: ['Analizar el rol del psicólogo integrador.', 'Estudiar las configuraciones de apoyo.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 107)', titular: 'Andrés Febbraio', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=107&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental']
  }
];
