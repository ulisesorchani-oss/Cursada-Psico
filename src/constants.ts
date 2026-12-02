export type { Materia, Catedra, BibliografiaItem } from './data/materias/types';

import type { Materia } from './data/materias/types';
import { CBC_MATERIAS } from './data/materias/cbc';
import { FORMACION_GENERAL_MATERIAS } from './data/materias/formacionGeneral';
import { FORMACION_PROFESIONAL_MATERIAS } from './data/materias/formacionProfesional';
import { ELECTIVAS_GENERAL_MATERIAS } from './data/materias/electivasGeneral';
import { ELECTIVAS_PROFESIONAL_MATERIAS } from './data/materias/electivasProfesional';
import { PRACTICAS_MATERIAS } from './data/materias/practicas';
import { IDIOMAS_MATERIAS } from './data/materias/idiomas';

export const PLAN_ESTUDIOS: Materia[] = [
  ...CBC_MATERIAS,
  ...FORMACION_GENERAL_MATERIAS,
  ...FORMACION_PROFESIONAL_MATERIAS,
  ...ELECTIVAS_GENERAL_MATERIAS,
  ...ELECTIVAS_PROFESIONAL_MATERIAS,
  ...PRACTICAS_MATERIAS,
  ...IDIOMAS_MATERIAS
];
