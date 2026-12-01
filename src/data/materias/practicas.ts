import type { Materia } from './types';
import { PRACTICAS_CLINICA_MATERIAS } from './practicas/clinica';
import { PRACTICAS_EDUCACIONAL_MATERIAS } from './practicas/educacional';
import { PRACTICAS_TRABAJO_MATERIAS } from './practicas/trabajo';
import { PRACTICAS_JUSTICIA_MATERIAS } from './practicas/justicia';
import { PRACTICAS_SOCIAL_COMUNITARIA_MATERIAS } from './practicas/socialComunitaria';
import { PRACTICAS_INVESTIGACION_MATERIAS } from './practicas/investigacion';

export const PRACTICAS_MATERIAS: Materia[] = [
  ...PRACTICAS_CLINICA_MATERIAS,
  ...PRACTICAS_EDUCACIONAL_MATERIAS,
  ...PRACTICAS_TRABAJO_MATERIAS,
  ...PRACTICAS_JUSTICIA_MATERIAS,
  ...PRACTICAS_SOCIAL_COMUNITARIA_MATERIAS,
  ...PRACTICAS_INVESTIGACION_MATERIAS
];
