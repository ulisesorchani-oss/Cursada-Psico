import type { Materia } from './types';

export const ELECTIVAS_PROFESIONAL_MATERIAS: Materia[] = [
  // ELECTIVAS FORMACIÓN PROFESIONAL
  // Área Educacional
  {
    id: 'psicopedagogia-clinica',
    nombre: 'Psicopedagogía Clínica',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 1,
    descripcion: 'Estudio de las dificultades de aprendizaje desde una perspectiva clínica y psicopedagógica.',
    objetivos: ['Analizar los procesos de aprendizaje y sus obstáculos.', 'Intervenir en problemas de aprendizaje en niños y adolescentes.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 085)', titular: 'Patricia Álvarez', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=85&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos']
  },
  {
    id: 'orientacion-vocacional',
    nombre: 'Orientación Vocacional y Ocupacional',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 2,
    descripcion: 'Teoría y técnica de los procesos de orientación para la elección de carrera y ocupación.',
    objetivos: ['Comprender la elección vocacional como proceso subjetivo.', 'Aprender técnicas de orientación individual y grupal.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 086)', titular: 'Gabriela Aisenson', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=86&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos']
  },
  {
    id: 'psico-discapacidad',
    nombre: 'Psicología de la Discapacidad',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 1,
    descripcion: 'Abordaje psicológico de la discapacidad en los ámbitos educativo y social.',
    objetivos: ['Analizar la subjetividad y la discapacidad.', 'Estudiar los procesos de integración e inclusión.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 136)', titular: 'Andrés Febbraio', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=136&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos']
  },
  {
    id: 'informatica-educacion-sociedad',
    nombre: 'Informática, Educación y Sociedad',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Educacional',
    cuatrimestre: 2,
    descripcion: 'Impacto de las nuevas tecnologías en los procesos educativos y en la subjetividad contemporánea.',
    objetivos: ['Analizar la relación entre tecnología y aprendizaje.', 'Estudiar la brecha digital y la inclusión tecnológica.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 660)', titular: 'Diana Fernández Zalazar', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=660&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos']
  },

  // Área Clínica
  {
    id: 'clinica-ninos-adolescentes',
    nombre: 'Clínica de Niños y Adolescentes',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Práctica clínica orientada específicamente a la infancia y la adolescencia.',
    objetivos: ['Estudiar la técnica del juego y el dibujo.', 'Analizar las entrevistas con padres y el encuadre clínico.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 043)', titular: 'Paul Douglas Yorston', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=43&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'fisiopatologia-psicosomatica',
    nombre: 'Fisiopatología y Enfermedades Psicosomáticas',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Estudio de la relación entre los procesos psíquicos y las afecciones somáticas.',
    objetivos: ['Comprender la lógica del fenómeno psicosomático.', 'Analizar el abordaje clínico de pacientes con enfermedades orgánicas.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 081)', titular: 'Jorge Ulnik', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=81&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'neuropsicologia',
    nombre: 'Neuropsicología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Estudio de las funciones cognitivas y sus alteraciones por daño cerebral.',
    objetivos: ['Aprender la evaluación neuropsicológica.', 'Estudiar los procesos de rehabilitación cognitiva.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 091)', titular: 'Daniel Politis', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=91&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Neurofisiología']
  },
  {
    id: 'clinica-sistemica',
    nombre: 'Teoría y Técnica de la Clínica Sistémica',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Introducción al modelo sistémico y su aplicación en terapia individual, de pareja y familia.',
    objetivos: ['Estudiar la comunicación y los sistemas humanos.', 'Aprender técnicas de intervención sistémica.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 158)', titular: 'Valeria Wittner', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=158&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'psicofarmacologia',
    nombre: 'Psicofarmacología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Bases farmacológicas del tratamiento de los trastornos mentales.',
    objetivos: ['Comprender el mecanismo de acción de los psicofármacos.', 'Analizar la relación entre psicoterapias y farmacología.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 616)', titular: 'Silvia Leonor Herlyn', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=616&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-psicoanalitica-1',
    nombre: 'Clínica Psicoanalítica Cát. I',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Profundización en la técnica y práctica clínica desde la orientación psicoanalítica.',
    objetivos: ['Analizar la transferencia y la interpretación.', 'Estudiar las diferentes estructuras clínicas.'],
    catedras: [{ nombre: 'Cátedra I (Cód. 654)', titular: 'David Laznik', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=654&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-toxicomanias',
    nombre: 'Clínica de las Toxicomanías y el Alcoholismo',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Estudio de las adicciones desde una perspectiva clínica y social.',
    objetivos: ['Comprender la función del tóxico en la economía psíquica.', 'Analizar los dispositivos de tratamiento para adicciones.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 770)', titular: 'Fabián Naparstek', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=770&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-cognitivo-comportamental',
    nombre: 'Teoría y Técnica de la Clínica Cognitivo Comportamental',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Fundamentos y aplicaciones de la terapia cognitivo-conductual.',
    objetivos: ['Aprender protocolos de tratamiento basados en la evidencia.', 'Estudiar la reestructuración cognitiva y técnicas conductuales.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 771)', titular: 'Eduardo Keegan', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=771&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'usos-del-sintoma',
    nombre: 'Usos del Síntoma',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Análisis del concepto de síntoma en la clínica psicoanalítica contemporánea.',
    objetivos: ['Estudiar el síntoma como formación del inconsciente y como goce.', 'Analizar la dirección de la cura.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 807)', titular: 'Marcelo Mazzuca', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=807&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-discapacidad-infantil',
    nombre: 'Clínica de la Discapacidad y Problemas en el Desarrollo Infantil',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Abordaje clínico de los trastornos del desarrollo y la discapacidad en la infancia.',
    objetivos: ['Estudiar las patologías graves del desarrollo.', 'Analizar la intervención temprana y el trabajo con la familia.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 808)', titular: 'Norma Bruner', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=808&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-anorexias-bulimias',
    nombre: 'Clínica de las Anorexias, las Bulimias y la Obesidad. Abordaje Interdisciplinario.',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Estudio de los trastornos de la conducta alimentaria desde un enfoque clínico e interdisciplinario.',
    objetivos: ['Comprender la psicopatología de los trastornos alimentarios.', 'Analizar el trabajo en equipo interdisciplinario.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 815)', titular: 'Rodrigo Abínzano', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=815&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },

  // Área Trabajo
  {
    id: 'seleccion-personal',
    nombre: 'Selección e Incorporación de Personal',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Trabajo',
    cuatrimestre: 2,
    descripcion: 'Procesos de búsqueda, selección e inducción de personas en las organizaciones.',
    objetivos: ['Aprender a realizar perfiles de puesto.', 'Estudiar las técnicas de entrevista de selección y evaluación.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 662)', titular: 'María Santarsiero', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=662&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología del Trabajo']
  },

  // Área Justicia
  {
    id: 'intervenciones-forenses-familiares',
    nombre: 'Intervenciones Psicológico-Forenses en Disfunciones y Patologías Familiares',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 1,
    descripcion: 'El rol del psicólogo forense en conflictos familiares y protección de derechos.',
    objetivos: ['Analizar las pericias en casos de familia.', 'Estudiar la violencia familiar y el abuso infantil desde lo jurídico.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 191)', titular: 'Matilde A. De La Iglesia', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=191&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'psico-delito-delincuente',
    nombre: 'Psicología del Delito y del Delincuente',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 2,
    descripcion: 'Estudio de la conducta criminal y los perfiles delictivos.',
    objetivos: ['Analizar las teorías sobre la criminalidad.', 'Estudiar la psicología del testimonio y la investigación criminal.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 692)', titular: 'Verónica Llull Casado', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=692&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'victimologia',
    nombre: 'Victimología',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 1,
    descripcion: 'Estudio de la víctima de delitos y los procesos de victimización.',
    objetivos: ['Analizar el impacto psíquico del delito en la víctima.', 'Estudiar los derechos de las víctimas y la asistencia victimológica.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 781)', titular: 'Flabia Rodríguez', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=781&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'tecnicas-ambito-juridico',
    nombre: 'Técnicas Psicológicas en el Ámbito Jurídico',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Justicia',
    cuatrimestre: 2,
    descripcion: 'Aplicación de instrumentos diagnósticos y técnicas de evaluación en el contexto legal.',
    objetivos: ['Aprender la realización de informes periciales.', 'Estudiar las técnicas específicas para el ámbito forense.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 782)', titular: 'José Rodriguez', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=782&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },

  // Área Social Comunitaria
  {
    id: 'psico-preventiva',
    nombre: 'Psicología Preventiva',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    descripcion: 'Teoría y práctica de la prevención en salud mental y promoción de la salud.',
    objetivos: ['Estudiar los niveles de prevención.', 'Diseñar programas de intervención preventiva.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 067)', titular: 'Ana Tisera', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=67&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos', 'Psicología Evolutiva: Adolescencia']
  },
  {
    id: 'estrategias-intervencion-comunitaria',
    nombre: 'Estrategias de Intervención Comunitaria',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 2,
    descripcion: 'Modelos y técnicas de trabajo psicológico en comunidades y organizaciones sociales.',
    objetivos: ['Aprender metodologías participativas.', 'Analizar el rol del psicólogo comunitario.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 084)', titular: 'Cora Pesiney', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=84&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos', 'Psicología Evolutiva: Adolescencia']
  },
  {
    id: 'estudios-genero',
    nombre: 'Introducción a los Estudios del Género',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    descripcion: 'Estudio de la perspectiva de género y su relevancia en la psicología y la salud.',
    objetivos: ['Analizar la construcción social del género.', 'Estudiar las desigualdades y violencias de género.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 105)', titular: 'Débora Tajer', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=105&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos', 'Psicología Evolutiva: Adolescencia']
  },
  {
    id: 'psico-deporte',
    nombre: 'Psicología Aplicada al Deporte',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 2,
    descripcion: 'Procesos psicológicos involucrados en el rendimiento deportivo y la actividad física.',
    objetivos: ['Estudiar la motivación y el estrés en el deporte.', 'Analizar el trabajo con atletas y equipos deportivos.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 607)', titular: 'Raúl Barrios', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=607&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Salud Pública y Salud Mental', 'Teoría y Técnica de Grupos', 'Psicología Evolutiva: Adolescencia']
  },
  {
    id: 'rol-psicologo-equipo-salud',
    nombre: 'El Rol del Psicólogo en el Equipo Interdisciplinario de Salud',
    año: 5,
    ciclo: 'Electivas Profesional',
    area: 'Área Social Comunitaria',
    cuatrimestre: 1,
    descripcion: 'Análisis de la inserción del psicólogo en instituciones de salud y el trabajo interdisciplinario.',
    objetivos: ['Comprender la dinámica de los equipos de salud.', 'Estudiar la ética y la práctica en el hospital público.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 816)', titular: 'Gabriela Perrotta', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=816&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicología Evolutiva: Adolescencia', 'Teoría y Técnica de Grupos', 'Salud Pública y Salud Mental']
  }
];
