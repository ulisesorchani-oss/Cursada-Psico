export interface Materia {
  id: string;
  nombre: string;
  año: number;
  ciclo: 'CBC' | 'Formación General' | 'Formación Profesional' | 'Electivas General' | 'Electivas Profesional' | 'Prácticas' | 'Requisito Idioma';
  cuatrimestre: 1 | 2 | 'Anual';
  descripcion: string;
  objetivos: string[];
  catedras: Catedra[];
  correlativas?: string[];
  area?: string;
}

export interface BibliografiaItem {
  autor: string;
  titulo: string;
  editorial?: string;
  año?: string;
  tipo: 'Obligatoria' | 'Complementaria';
  unidad?: string;
}

export interface CatedraDatosRapidos {
  cursada?: string;
  promocion?: string;
  asistencia?: string;
}

export interface Catedra {
  nombre: string;
  titular: string;
  bibliografia: BibliografiaItem[];
  link?: string;
  enfoque?: string;
  evaluacion?: string;
  datosRapidos?: CatedraDatosRapidos;
  sedes?: string[];
}
