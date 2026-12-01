import type { Materia } from '../types';

export const PRACTICAS_TRABAJO_MATERIAS: Materia[] = [
  // Área Trabajo
  {
    id: 'orientacion-vocacional-trabajo',
    nombre: 'Orientación Vocacional y Ocupacional',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Trabajo',
    cuatrimestre: 1,
    descripcion: 'Práctica profesional en orientación para el mundo del trabajo.',
    objetivos: ['Analizar perfiles laborales.', 'Realizar asesoramiento ocupacional.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 100)', titular: 'Gabriela Aisenson', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=100&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental']
  },
  {
    id: 'proceso-reinsercion-laboral',
    nombre: 'Proceso de Reinserción Laboral',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Trabajo',
    cuatrimestre: 2,
    descripcion: 'Práctica sobre el acompañamiento a personas en búsqueda de empleo.',
    objetivos: ['Diseñar talleres de búsqueda laboral.', 'Estudiar la empleabilidad.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 657)', titular: 'Arnaldo Martín Sandoval', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=657&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología del Trabajo']
  }
];
