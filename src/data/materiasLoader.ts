import type { Materia } from './materias/types';
import { CBC_MATERIAS } from './materias/cbc';

export { CBC_MATERIAS };

export interface MateriaIndexEntry {
  id: string;
  ciclo: Materia['ciclo'];
  nombre: string;
}

/**
 * Índice liviano de todas las materias del Plan de Estudios (solo id, ciclo y nombre)
 * para calcular contadores de ciclos, progreso en ProgressChart y resolver correlativas/deep links
 * sin incluir los ~2.9 MB de programas y bibliografías en el bundle inicial.
 */
export const MATERIA_CATALOG_INDEX: readonly MateriaIndexEntry[] = [
  {
    "id": "cbc-ipc",
    "ciclo": "CBC",
    "nombre": "Introducción al Pensamiento Científico"
  },
  {
    "id": "cbc-biologia",
    "ciclo": "CBC",
    "nombre": "Biología"
  },
  {
    "id": "cbc-matematica",
    "ciclo": "CBC",
    "nombre": "Matemática"
  },
  {
    "id": "cbc-icse",
    "ciclo": "CBC",
    "nombre": "Introducción al Conocimiento de la Sociedad y el Estado"
  },
  {
    "id": "cbc-semiologia",
    "ciclo": "CBC",
    "nombre": "Semiología"
  },
  {
    "id": "cbc-psico",
    "ciclo": "CBC",
    "nombre": "Psicología"
  },
  {
    "id": "procesos-psico-basicos",
    "ciclo": "Formación General",
    "nombre": "Procesos Psicológicos Básicos"
  },
  {
    "id": "psico-aprendizaje",
    "ciclo": "Formación General",
    "nombre": "Psicología del Aprendizaje"
  },
  {
    "id": "estadistica",
    "ciclo": "Formación General",
    "nombre": "Estadística"
  },
  {
    "id": "psico-social",
    "ciclo": "Formación General",
    "nombre": "Psicología Social"
  },
  {
    "id": "psicoanalisis-freud",
    "ciclo": "Formación General",
    "nombre": "Psicoanálisis: Freud"
  },
  {
    "id": "neuro-fisiologia",
    "ciclo": "Formación General",
    "nombre": "Neurofisiología"
  },
  {
    "id": "historia-psico",
    "ciclo": "Formación General",
    "nombre": "Historia de la Psicología"
  },
  {
    "id": "metodologia-inv",
    "ciclo": "Formación General",
    "nombre": "Metodología de la Investigación"
  },
  {
    "id": "salud-publica-mental",
    "ciclo": "Formación General",
    "nombre": "Salud Pública y Salud Mental"
  },
  {
    "id": "teoria-tecnica-grupos",
    "ciclo": "Formación General",
    "nombre": "Teoría y Técnica de Grupos"
  },
  {
    "id": "psico-desarrollo-niñez",
    "ciclo": "Formación General",
    "nombre": "Psicología del Desarrollo: Niñez"
  },
  {
    "id": "psico-desarrollo-adolescencia",
    "ciclo": "Formación General",
    "nombre": "Psicología del Desarrollo: Adolescencia"
  },
  {
    "id": "psicopatologia",
    "ciclo": "Formación General",
    "nombre": "Psicopatología"
  },
  {
    "id": "exploracion-diagnostico-1",
    "ciclo": "Formación General",
    "nombre": "Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I"
  },
  {
    "id": "exploracion-diagnostico-2",
    "ciclo": "Formación General",
    "nombre": "Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II"
  },
  {
    "id": "etica-deontologia-ddhh",
    "ciclo": "Formación Profesional",
    "nombre": "Ética, Deontología y Derechos Humanos"
  },
  {
    "id": "psico-organizacional-institucional",
    "ciclo": "Formación Profesional",
    "nombre": "Psicología Organizacional e Institucional"
  },
  {
    "id": "psico-educativa-prof",
    "ciclo": "Formación Profesional",
    "nombre": "Psicología Educacional"
  },
  {
    "id": "psico-trabajo-prof",
    "ciclo": "Formación Profesional",
    "nombre": "Psicología del Trabajo"
  },
  {
    "id": "psico-clinica-psicoterapias-1",
    "ciclo": "Formación Profesional",
    "nombre": "Psicología Clínica y Psicoterapias I"
  },
  {
    "id": "psico-juridica",
    "ciclo": "Formación Profesional",
    "nombre": "Psicología Jurídica"
  },
  {
    "id": "psico-clinica-psicoterapias-2",
    "ciclo": "Formación Profesional",
    "nombre": "Psicología Clínica y Psicoterapias II"
  },
  {
    "id": "psicoanalisis-inglesa-1",
    "ciclo": "Electivas General",
    "nombre": "Psicoanálisis: Escuela Inglesa Cát. I"
  },
  {
    "id": "psicoanalisis-inglesa-2",
    "ciclo": "Electivas General",
    "nombre": "Psicoanálisis: Escuela Inglesa Cát. II"
  },
  {
    "id": "psicoanalisis-francesa-1",
    "ciclo": "Electivas General",
    "nombre": "Psicoanálisis: Escuela Francesa Cát. I"
  },
  {
    "id": "psicoanalisis-francesa-2",
    "ciclo": "Electivas General",
    "nombre": "Psicoanálisis: Escuela Francesa Cát. II"
  },
  {
    "id": "psico-fenomenologica-existencial",
    "ciclo": "Electivas General",
    "nombre": "Psicología Fenomenológica y Existencial"
  },
  {
    "id": "psicoanalisis-psico-yo",
    "ciclo": "Electivas General",
    "nombre": "Psicoanálisis: Psicología del Yo"
  },
  {
    "id": "psico-tercera-edad-vejez",
    "ciclo": "Electivas General",
    "nombre": "Psicología de la Tercera Edad y Vejez"
  },
  {
    "id": "psicodiagnostico-rorschach",
    "ciclo": "Electivas General",
    "nombre": "Psicodiagnóstico: Rorschach"
  },
  {
    "id": "problemas-sociologicos",
    "ciclo": "Electivas General",
    "nombre": "Problemas Sociológicos en Psicología"
  },
  {
    "id": "problemas-antropologicos",
    "ciclo": "Electivas General",
    "nombre": "Problemas Antropológicos en Psicología"
  },
  {
    "id": "biologia-comportamiento",
    "ciclo": "Electivas General",
    "nombre": "Biología del Comportamiento"
  },
  {
    "id": "problemas-filosoficos",
    "ciclo": "Electivas General",
    "nombre": "Problemas Filosóficos en Psicología"
  },
  {
    "id": "psicopatologia-infanto-juvenil",
    "ciclo": "Electivas General",
    "nombre": "Psicopatología Infanto Juvenil"
  },
  {
    "id": "analisis-modificacion-conducta",
    "ciclo": "Electivas General",
    "nombre": "Análisis y Modificación de la Conducta"
  },
  {
    "id": "psicoanalisis-orientacion-lacaniana",
    "ciclo": "Electivas General",
    "nombre": "Psicoanálisis: Orientación Lacaniana. Clínica y Escritura."
  },
  {
    "id": "construccion-conceptos-psicoanaliticos",
    "ciclo": "Electivas General",
    "nombre": "Construcción de los Conceptos Psicoanalíticos"
  },
  {
    "id": "psico-politica-2",
    "ciclo": "Electivas General",
    "nombre": "Psicología Política Cát. II"
  },
  {
    "id": "psico-personalidad",
    "ciclo": "Electivas General",
    "nombre": "Psicología de la Personalidad"
  },
  {
    "id": "psicopedagogia-clinica",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicopedagogía Clínica"
  },
  {
    "id": "orientacion-vocacional",
    "ciclo": "Electivas Profesional",
    "nombre": "Orientación Vocacional y Ocupacional"
  },
  {
    "id": "psico-discapacidad",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicología de la Discapacidad"
  },
  {
    "id": "psico-discapacidad-2",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicología de la Discapacidad Cát. II"
  },
  {
    "id": "informatica-educacion-sociedad",
    "ciclo": "Electivas Profesional",
    "nombre": "Informática, Educación y Sociedad"
  },
  {
    "id": "clinica-ninos-adolescentes",
    "ciclo": "Electivas Profesional",
    "nombre": "Clínica de Niños y Adolescentes"
  },
  {
    "id": "fisiopatologia-psicosomatica",
    "ciclo": "Electivas Profesional",
    "nombre": "Fisiopatología y Enfermedades Psicosomáticas"
  },
  {
    "id": "neuropsicologia",
    "ciclo": "Electivas Profesional",
    "nombre": "Neuropsicología"
  },
  {
    "id": "clinica-sistemica",
    "ciclo": "Electivas Profesional",
    "nombre": "Teoría y Técnica de la Clínica Sistémica"
  },
  {
    "id": "psicofarmacologia",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicofarmacología"
  },
  {
    "id": "crisis-infanto-juveniles",
    "ciclo": "Electivas Profesional",
    "nombre": "Diagnóstico y Abordaje de las Crisis Infanto Juveniles"
  },
  {
    "id": "clinica-psicoanalitica-1",
    "ciclo": "Electivas Profesional",
    "nombre": "Clínica Psicoanalítica Cát. I"
  },
  {
    "id": "metodologia-psicoanalitica-2",
    "ciclo": "Electivas Profesional",
    "nombre": "Metodología Psicoanalítica Cát. II"
  },
  {
    "id": "clinica-toxicomanias",
    "ciclo": "Electivas Profesional",
    "nombre": "Clínica de las Toxicomanías y el Alcoholismo"
  },
  {
    "id": "clinica-cognitivo-comportamental",
    "ciclo": "Electivas Profesional",
    "nombre": "Teoría y Técnica de la Clínica Cognitivo Comportamental"
  },
  {
    "id": "usos-del-sintoma",
    "ciclo": "Electivas Profesional",
    "nombre": "Usos del Síntoma"
  },
  {
    "id": "clinica-discapacidad-infantil",
    "ciclo": "Electivas Profesional",
    "nombre": "Clínica de la Discapacidad y Problemas en el Desarrollo Infantil"
  },
  {
    "id": "clinica-autismo-psicosis-infancia",
    "ciclo": "Electivas Profesional",
    "nombre": "Clínica del Autismo y la Psicosis en la Infancia"
  },
  {
    "id": "clinica-anorexias-bulimias",
    "ciclo": "Electivas Profesional",
    "nombre": "Clínica de las Anorexias, las Bulimias y la Obesidad. Abordaje Interdisciplinario."
  },
  {
    "id": "seleccion-personal",
    "ciclo": "Electivas Profesional",
    "nombre": "Selección e Incorporación de Personal"
  },
  {
    "id": "psico-aplicada-organizaciones",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicología Aplicada a las Organizaciones"
  },
  {
    "id": "intervenciones-forenses-familiares",
    "ciclo": "Electivas Profesional",
    "nombre": "Intervenciones Psicológico-Forenses en Disfunciones y Patologías Familiares"
  },
  {
    "id": "ninos-adolescentes-ley-penal",
    "ciclo": "Electivas Profesional",
    "nombre": "Niños y Adolescentes en Conflicto con la Ley Penal: Abordaje Integral"
  },
  {
    "id": "psico-delito-delincuente",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicología del Delito y del Delincuente"
  },
  {
    "id": "victimologia",
    "ciclo": "Electivas Profesional",
    "nombre": "Victimología"
  },
  {
    "id": "tecnicas-ambito-juridico",
    "ciclo": "Electivas Profesional",
    "nombre": "Técnicas Psicológicas en el Ámbito Jurídico"
  },
  {
    "id": "criminologia-2",
    "ciclo": "Electivas Profesional",
    "nombre": "Criminología Cát. II"
  },
  {
    "id": "psico-preventiva",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicología Preventiva"
  },
  {
    "id": "estrategias-intervencion-comunitaria",
    "ciclo": "Electivas Profesional",
    "nombre": "Estrategias de Intervención Comunitaria"
  },
  {
    "id": "estudios-genero",
    "ciclo": "Electivas Profesional",
    "nombre": "Introducción a los Estudios del Género"
  },
  {
    "id": "epidemiologia",
    "ciclo": "Electivas Profesional",
    "nombre": "Epidemiología"
  },
  {
    "id": "psico-deporte",
    "ciclo": "Electivas Profesional",
    "nombre": "Psicología Aplicada al Deporte"
  },
  {
    "id": "rol-psicologo-equipo-salud",
    "ciclo": "Electivas Profesional",
    "nombre": "El Rol del Psicólogo en el Equipo Interdisciplinario de Salud"
  },
  {
    "id": "clinica-urgencia",
    "ciclo": "Prácticas",
    "nombre": "Clínica de la Urgencia"
  },
  {
    "id": "orientacion-psicosomatica-durand",
    "ciclo": "Prácticas",
    "nombre": "Orientación Psicosomática. Hospital Durand."
  },
  {
    "id": "clinica-emergencia",
    "ciclo": "Prácticas",
    "nombre": "La Clínica en la Emergencia"
  },
  {
    "id": "variantes-consulta-ambulatoria",
    "ciclo": "Prácticas",
    "nombre": "Variantes en la Consulta Ambulatoria"
  },
  {
    "id": "clinica-ninos-formaciones-sintoma",
    "ciclo": "Prácticas",
    "nombre": "Clínica de Niños y Adolescentes: las Formaciones del Síntoma."
  },
  {
    "id": "hospital-ninos-gutierrez",
    "ciclo": "Prácticas",
    "nombre": "Hospital de Niños Dr. R. Gutiérrez"
  },
  {
    "id": "clinica-adicciones-interdisciplinario",
    "ciclo": "Prácticas",
    "nombre": "Clínica de las Adicciones: Abordaje Interdisciplinario."
  },
  {
    "id": "clinica-puberes-adolescentes-hospital",
    "ciclo": "Prácticas",
    "nombre": "Clínica con Púberes y Adolescentes en el Hospital"
  },
  {
    "id": "cuidados-paliativos-hospital-fin-vida",
    "ciclo": "Prácticas",
    "nombre": "Cuidados Paliativos en el Hospital: El Rol del Psicólogo en Torno al Fin de la Vida"
  },
  {
    "id": "abordaje-cuidados-paliativos",
    "ciclo": "Prácticas",
    "nombre": "Abordaje Clínico en Cuidados Paliativos"
  },
  {
    "id": "entrenamiento-tecnicas-cognitivas",
    "ciclo": "Prácticas",
    "nombre": "Entrenamiento y Aplicación de Técnicas Cognitivo-Conductuales Contemporáneas"
  },
  {
    "id": "clinica-psicoanalitica-ninos-comunitaria",
    "ciclo": "Prácticas",
    "nombre": "Práctica Clínica Psicoanalítica de Niños con Base Comunitaria"
  },
  {
    "id": "fundamentos-acompanamiento-terapeutico",
    "ciclo": "Prácticas",
    "nombre": "Fundamentos Clínicos del Acompañamiento Terapéutico"
  },
  {
    "id": "atencion-psicologica-hospital",
    "ciclo": "Prácticas",
    "nombre": "Atención Psicológica en un Hospital"
  },
  {
    "id": "neuropsicologia-practica",
    "ciclo": "Prácticas",
    "nombre": "Neuropsicología Práctica: Técnicas de Evaluación."
  },
  {
    "id": "psicologia-perinatal",
    "ciclo": "Prácticas",
    "nombre": "Psicología Perinatal"
  },
  {
    "id": "juego-limites-discapacidad",
    "ciclo": "Prácticas",
    "nombre": "El Juego en los Límites: el Psicoanálisis y la Clínica en Problemas en el Desarrollo Infantil."
  },
  {
    "id": "problematica-clinica-ninez-adolescencia-familia",
    "ciclo": "Prácticas",
    "nombre": "Problemática Clínica en Niñez , Adolescencia y Familia"
  },
  {
    "id": "practica-anorexias-bulimias",
    "ciclo": "Prácticas",
    "nombre": "Práctica Clínica en Anorexias, Bulimias y Obesidad"
  },
  {
    "id": "perspectiva-antropologica-clinica",
    "ciclo": "Prácticas",
    "nombre": "Una Perspectiva Antropológica en la Clínica"
  },
  {
    "id": "clinica-instituciones-publicas-complejidad",
    "ciclo": "Prácticas",
    "nombre": "Clínica en las Instituciones Públicas. Dispositivos de Salud Mental en el Abordaje de la Complejidad"
  },
  {
    "id": "abordaje-patologias-acto",
    "ciclo": "Prácticas",
    "nombre": "Abordaje de las Patologías del Acto: la Clínica en los Bordes."
  },
  {
    "id": "clinica-trastornos-personalidad-psicosis",
    "ciclo": "Prácticas",
    "nombre": "Clínica de los Trastornos de la Personalidad y las Psicosis"
  },
  {
    "id": "tratamiento-padecimiento-subjetivo-analitica",
    "ciclo": "Prácticas",
    "nombre": "El Tratamiento del Padecimiento Subjetivo en la Experiencia Analítica"
  },
  {
    "id": "rol-psicologo-reproduccion-asistida",
    "ciclo": "Prácticas",
    "nombre": "El Rol del Psicólogo en el Ámbito de las Tecnologías de Reproducción Humana Asistida"
  },
  {
    "id": "angustia-experiencia-analitica",
    "ciclo": "Prácticas",
    "nombre": "La Angustia en la Experiencia Analítica"
  },
  {
    "id": "psicologia-aeronautica-factores-humanos",
    "ciclo": "Prácticas",
    "nombre": "Práctica Profesional en Psicología Aeronáutica y Factores Humanos"
  },
  {
    "id": "diagnostico-tratamiento-tea",
    "ciclo": "Prácticas",
    "nombre": "Práctica Profesional en Diagnóstico y tratamiento en personas que presentan Trastorno del Espectro Autista – TEA"
  },
  {
    "id": "clinica-sistemica-familia-pareja-entrenamiento",
    "ciclo": "Prácticas",
    "nombre": "Clínica Sistémica: Familia y Pareja. Entrenamiento de Entrevistas de Familia y Pareja"
  },
  {
    "id": "clinica-analitica-psicosis",
    "ciclo": "Prácticas",
    "nombre": "Clínica Analítica de las Psicosis"
  },
  {
    "id": "orientacion-vocacional-practica",
    "ciclo": "Prácticas",
    "nombre": "Orientación Vocacional y Ocupacional"
  },
  {
    "id": "discapacidad-niñez-adolescencia-integracion",
    "ciclo": "Prácticas",
    "nombre": "Discapacidad: Intervenciones en la Niñez y la Adolescencia. El Proceso de Integración."
  },
  {
    "id": "mediacion-tecnologica-conocimiento-situado",
    "ciclo": "Prácticas",
    "nombre": "La Mediación Tecnológica en el Proceso de Construcción de Conocimiento Situado"
  },
  {
    "id": "orientacion-vocacional-trabajo",
    "ciclo": "Prácticas",
    "nombre": "Orientación Vocacional y Ocupacional"
  },
  {
    "id": "proceso-reinsercion-laboral",
    "ciclo": "Prácticas",
    "nombre": "Proceso de Reinserción Laboral"
  },
  {
    "id": "instituciones-forenses",
    "ciclo": "Prácticas",
    "nombre": "Instituciones Forenses"
  },
  {
    "id": "trabajo-familias-ambito-juridico",
    "ciclo": "Prácticas",
    "nombre": "El Trabajo con Familias en el Ámbito Jurídico"
  },
  {
    "id": "actividad-pericial-psicologia-juridica",
    "ciclo": "Prácticas",
    "nombre": "La Actividad Pericial en Psicología Jurídica"
  },
  {
    "id": "acogimiento-adopcion-infancias-deprivadas",
    "ciclo": "Prácticas",
    "nombre": "Acogimiento y Adopción. Intervenciones con Infancias Deprivadas y Evaluación Parental."
  },
  {
    "id": "rol-psicologo-ministerio-publico-fiscal",
    "ciclo": "Prácticas",
    "nombre": "El Rol del Psicólogo en el Ministerio Público Fiscal"
  },
  {
    "id": "salud-colectiva-gestion-politicas",
    "ciclo": "Prácticas",
    "nombre": "Salud Colectiva: Gestión y Evaluación de Políticas Públicas"
  },
  {
    "id": "derechos-subjetividad-intervenciones-etico-clinicas",
    "ciclo": "Prácticas",
    "nombre": "Derechos y Subjetividad: Intervenciones Ético-Clínicas"
  },
  {
    "id": "bioetica-educacion-sexual-integral",
    "ciclo": "Prácticas",
    "nombre": "Problemas Bioéticos en Educación Sexual Integral"
  },
  {
    "id": "cine-subjetividad-intervenciones",
    "ciclo": "Prácticas",
    "nombre": "Cine y Subjetividad. Intervenciones con Películas y Series en el Campo Clínico-Comunitario desde una Perspectiva Ética"
  },
  {
    "id": "ambito-comunitario-familia-enfermedad-cronica",
    "ciclo": "Prácticas",
    "nombre": "Ámbito Comunitario: Familia y Enfermedad Crónica."
  },
  {
    "id": "salud-mental-desinstitucionalizacion",
    "ciclo": "Prácticas",
    "nombre": "Salud Mental y Desinstitucionalización"
  },
  {
    "id": "rol-psicologo-interdisciplinario-comunidad",
    "ciclo": "Prácticas",
    "nombre": "El Rol del Psicólogo en una Experiencia de Trabajo Interdisciplinario en la Comunidad"
  },
  {
    "id": "adicciones-abordaje-clinico-comunitario",
    "ciclo": "Prácticas",
    "nombre": "Adicciones. Un abordaje Clínico - Comunitario."
  },
  {
    "id": "psicologo-centros-atencion-primaria",
    "ciclo": "Prácticas",
    "nombre": "El Psicólogo en Centros de Atención Primaria. Un Enfoque Preventivo y Comunitario del Trabajo en Salud."
  },
  {
    "id": "promocion-salud-adolescentes-instituciones-educativas",
    "ciclo": "Prácticas",
    "nombre": "Promoción de la Salud en Adolescentes. Prácticas en Evaluación, Diagnóstico y Prevención en Instituciones Educativas."
  },
  {
    "id": "violencia-modos-intervencion",
    "ciclo": "Prácticas",
    "nombre": "Violencia. Modos de Intervención en los Dispositivos Clínicos y Socio Comunitarios."
  },
  {
    "id": "psicologia-deporte-actividad-fisica",
    "ciclo": "Prácticas",
    "nombre": "Psicología del Deporte y Actividad Física"
  },
  {
    "id": "rol-psicologo-promocion-salud-sexual",
    "ciclo": "Prácticas",
    "nombre": "El Rol del Psicólogo/a en la Promoción de la Salud Sexual y la Salud Reproductiva"
  },
  {
    "id": "intervenciones-psicoanaliticas-jovenes-vulnerabilidad",
    "ciclo": "Prácticas",
    "nombre": "Intervenciones Psicoanalíticas con Jóvenes en Situación de Vulnerabilidad"
  },
  {
    "id": "practica-comunitaria-adultos-mayores",
    "ciclo": "Prácticas",
    "nombre": "El Psicólogo en la Práctica Comunitaria e Institucional con Adultos Mayores"
  },
  {
    "id": "abordaje-prevencion-violencias-genero",
    "ciclo": "Prácticas",
    "nombre": "Abordaje y Prevención de Violencias basadas en el Género en Dispositivos Comunitarios y Asistenciales"
  },
  {
    "id": "abordaje-comunitario-barrios-vulnerables",
    "ciclo": "Prácticas",
    "nombre": "Abordaje Comunitario en Barrios Vulnerables"
  },
  {
    "id": "neurociencias-comportamiento-metodos-psicofisiologicos",
    "ciclo": "Prácticas",
    "nombre": "Neurociencias del Comportamiento: Aproximaciones a los Métodos Psicofisiológicos"
  },
  {
    "id": "evaluacion-psicologica-contexto",
    "ciclo": "Prácticas",
    "nombre": "Evaluación Psicológica en Contexto"
  },
  {
    "id": "investigacion-psicologia-envejecimiento",
    "ciclo": "Prácticas",
    "nombre": "Práctica de Investigación en Psicología del Envejecimiento"
  },
  {
    "id": "bioetica-instituciones-salud",
    "ciclo": "Prácticas",
    "nombre": "Bioética en Instituciones de Salud"
  },
  {
    "id": "investigacion-clinica-prevencion-primera-infancia",
    "ciclo": "Prácticas",
    "nombre": "Investigación Clínica y Prevención en los Tiempos de la Primera Infancia"
  },
  {
    "id": "req-idioma-1",
    "ciclo": "Requisito Idioma",
    "nombre": "Requisito Idioma: Módulo I (Inglés / Francés)"
  },
  {
    "id": "req-idioma-2",
    "ciclo": "Requisito Idioma",
    "nombre": "Requisito Idioma: Módulo II (Inglés / Francés)"
  }
];

const ORDERED_CYCLES: readonly Materia['ciclo'][] = [
  'CBC',
  'Formación General',
  'Electivas General',
  'Formación Profesional',
  'Electivas Profesional',
  'Prácticas',
  'Requisito Idioma'
];

function normalizeKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

const cycleByIdMap = new Map<string, Materia['ciclo']>(
  MATERIA_CATALOG_INDEX.map((entry) => [entry.id, entry.ciclo])
);

const cycleByNormalizedNameMap = new Map<string, Materia['ciclo']>(
  MATERIA_CATALOG_INDEX.map((entry) => [normalizeKey(entry.nombre), entry.ciclo])
);

const loadedByCycle = new Map<string, Materia[]>([['CBC', CBC_MATERIAS]]);
const inflightByCycle = new Map<string, Promise<Materia[]>>();
let allMateriasPromise: Promise<Materia[]> | null = null;

export function findMateriaCycleById(id: string): Materia['ciclo'] | undefined {
  return cycleByIdMap.get(id);
}

export function findMateriaCycleByName(name: string): Materia['ciclo'] | undefined {
  return cycleByNormalizedNameMap.get(normalizeKey(name));
}

export function getLoadedCycleMaterias(cycle: string): Materia[] | null {
  return loadedByCycle.get(cycle) ?? null;
}

export function getAllCurrentlyLoadedMaterias(): Materia[] {
  const result: Materia[] = [];
  for (const cycle of ORDERED_CYCLES) {
    const chunk = loadedByCycle.get(cycle);
    if (chunk) result.push(...chunk);
  }
  return result;
}

export function areAllMateriasLoaded(): boolean {
  return ORDERED_CYCLES.every((cycle) => loadedByCycle.has(cycle));
}

async function fetchCycleChunk(cycle: string): Promise<Materia[]> {
  switch (cycle) {
    case 'CBC':
      return CBC_MATERIAS;
    case 'Formación General': {
      const mod = await import('./materias/formacionGeneral');
      return mod.FORMACION_GENERAL_MATERIAS;
    }
    case 'Electivas General': {
      const mod = await import('./materias/electivasGeneral');
      return mod.ELECTIVAS_GENERAL_MATERIAS;
    }
    case 'Formación Profesional': {
      const mod = await import('./materias/formacionProfesional');
      return mod.FORMACION_PROFESIONAL_MATERIAS;
    }
    case 'Electivas Profesional': {
      const mod = await import('./materias/electivasProfesional');
      return mod.ELECTIVAS_PROFESIONAL_MATERIAS;
    }
    case 'Prácticas': {
      const [clinica, educacional, trabajo, justicia, socialComunitaria, investigacion] =
        await Promise.all([
          import('./materias/practicas/clinica'),
          import('./materias/practicas/educacional'),
          import('./materias/practicas/trabajo'),
          import('./materias/practicas/justicia'),
          import('./materias/practicas/socialComunitaria'),
          import('./materias/practicas/investigacion')
        ]);
      return [
        ...clinica.PRACTICAS_CLINICA_MATERIAS,
        ...educacional.PRACTICAS_EDUCACIONAL_MATERIAS,
        ...trabajo.PRACTICAS_TRABAJO_MATERIAS,
        ...justicia.PRACTICAS_JUSTICIA_MATERIAS,
        ...socialComunitaria.PRACTICAS_SOCIAL_COMUNITARIA_MATERIAS,
        ...investigacion.PRACTICAS_INVESTIGACION_MATERIAS
      ];
    }
    case 'Requisito Idioma': {
      const mod = await import('./materias/idiomas');
      return mod.IDIOMAS_MATERIAS;
    }
    default:
      return [];
  }
}

export function loadCycleMaterias(cycle: string): Promise<Materia[]> {
  const cached = loadedByCycle.get(cycle);
  if (cached) return Promise.resolve(cached);

  const pending = inflightByCycle.get(cycle);
  if (pending) return pending;

  const promise = fetchCycleChunk(cycle)
    .then((items) => {
      loadedByCycle.set(cycle, items);
      inflightByCycle.delete(cycle);
      return items;
    })
    .catch((err) => {
      inflightByCycle.delete(cycle);
      throw err;
    });

  inflightByCycle.set(cycle, promise);
  return promise;
}

export function prefetchCycleMaterias(cycle: string): void {
  if (cycle === 'Todos') {
    void loadAllMaterias();
    return;
  }
  if (!loadedByCycle.has(cycle) && !inflightByCycle.has(cycle)) {
    void loadCycleMaterias(cycle);
  }
}

export function loadAllMaterias(): Promise<Materia[]> {
  if (areAllMateriasLoaded()) {
    return Promise.resolve(getAllCurrentlyLoadedMaterias());
  }
  if (allMateriasPromise) return allMateriasPromise;

  allMateriasPromise = Promise.all(ORDERED_CYCLES.map((cycle) => loadCycleMaterias(cycle)))
    .then(() => getAllCurrentlyLoadedMaterias())
    .catch((err) => {
      allMateriasPromise = null;
      throw err;
    });

  return allMateriasPromise;
}
