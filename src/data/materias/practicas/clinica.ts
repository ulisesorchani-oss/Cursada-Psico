import type { Materia } from '../types';

export const PRACTICAS_CLINICA_MATERIAS: Materia[] = [
  // Área Clínica
  // Clínica de la Urgencia (Cód. 109)
  {
    id: 'clinica-urgencia',
    nombre: 'Clínica de la Urgencia',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica centrada en la intervención psicoanalítica frente a situaciones de urgencia subjetiva en guardias, admisiones, interconsultas y dispositivos territoriales de hospitales públicos y centros asistenciales. En el marco de la Ley Nacional de Salud Mental y el trabajo interdisciplinario, entrena en la lectura del caso, la confección de historias clínicas, la entrevista a profesionales de primera línea y la formalización escrita hacia la tesis de grado.',
    objetivos: [
      'Adquirir habilidades de integración, análisis crítico y reflexión sobre los conceptos psicoanalíticos que orientan la clínica de la urgencia subjetiva.',
      'Reconocer los alcances y límites de la función del psicólogo en dispositivos de urgencia y en el trabajo interdisciplinario.',
      'Elaborar y realizar entrevistas a pacientes y a profesionales que sostienen su práctica en la urgencia en hospitales y servicios asistenciales de todo el país.',
      'Comprender los problemas clínicos que se presentan en la urgencia, sus posibilidades de intervención y la confección, uso y lenguaje específico de la historia clínica.',
      'Producir un escrito académico que dé cuenta de un trabajo de reducción, formalización y conceptualización a partir de las entrevistas y casos clínicos abordados.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 109)',
        titular: 'María Inés Sotelo',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=109&anio=2026&cuatrimestre=2',
        enfoque: 'Se fundamenta en el psicoanálisis de orientación lacaniana en diálogo multidisciplinario con la psiquiatría, la medicina, el trabajo social y el campo jurídico bajo la Ley Nacional de Salud Mental, diferenciando la urgencia generalizada y psiquiátrica de la urgencia subjetiva y trabajando el tiempo lógico (entre la prisa y la pausa), el diagnóstico presuntivo y diferencial neurosis/psicosis, el acting out y el pasaje al acto, las demandas judiciales y familiares, las violencias y feminismos, la psicofarmacología y el acompañamiento terapéutico. Articula con el programa de extensión universitaria y la investigación UBACyT de la cátedra, incorporando entrevistas presenciales y virtuales a profesionales que sostienen la atención en urgencias en instituciones de todo el país. Ofrece una extensa red de inserción en 26 dispositivos hospitalarios, universitarios y comunitarios: Hospital Zonal General de Agudos «Magdalena Villegas de Martínez» (Gral. Pacheco), Hospital General de Agudos «Dr. Cosme Argerich» (admisión, guardia, psicogerontología, interconsulta y trasplantes), Instituto de Oncología «Ángel H. Roffo» – UBA (Psicopatología, Cuidados Paliativos y Comité de Ética), Instituto de Investigaciones Médicas «Alfredo Lanari» – UBA (Cuidados Paliativos, Hemodiálisis y Salud Mental), Instituto de Tisioneumonología «Raúl F. Vaccarezza» – UBA, Hospital General de Agudos «Dr. Teodoro Álvarez» (guardia externa/interna, interconsulta, consultorios externos y Hospital de Día Infanto-Juvenil «Mafalda» para espectro autista), Hospital de Emergencias Psiquiátricas «Torcuato de Alvear», Hospital Municipal «Dr. José T. Borda», Hospital de Día de Niños «La Cigarra» (CSM N° 1), Hospital Interzonal «José A. Esteves» (Temperley), Hospital «Evita» (Lanús Oeste), Hospital de Niños «Dr. Ricardo Gutiérrez» (guardia y admisión de adolescencia), Hospital Neuropsiquiátrico «Braulio Moyano», PAUSA (EOL/ICdeBA), Hospital General de Agudos «Parmenio T. Piñero», Hospital Materno Neonatal «Estela de Carlotto» (Moreno), Hospital de San Isidro, Hospital Materno Infantil «Ramón Sardá», Hospital Nacional en Red «Lic. Laura Bonaparte» (dispositivos asistenciales y línea telefónica nacional 24 hs de urgencias), Hospital General de Agudos «Dr. Juan A. Fernández» (Servicio de Toxicología), Hospital General de Agudos «Bernardino Rivadavia», Hospital General de Agudos «Dr. Ignacio Pirovano», Programa UBA en Acción (atención itinerante), Hospital Zonal General de Agudos «Manuel Belgrano» (San Martín), Proyecto Suma y Hospital Municipal «Ostaciana B. de Lavignolle» (Programa de Articulación Territorial y EDAPS en Morón). La cursada presencial se estructura en tres ejes: Plenario Teórico-Clínico (viernes a las 18 hs, complementado con campus virtual Psi UBA, videoteca de clases grabadas y encuentros Zoom optativos con Jefes de Servicio), Práctico presencial con tutor en el hospital correspondiente (con foros semanales de lectura) y Práctica Profesional presencial desde la segunda semana junto a colaboradores docentes (rotaciones por guardias, admisiones, interconsultas, talleres, ateneos y supervisiones, elaboración de informes breves y entrevistas semidirigidas a profesionales). La escritura del caso clínico y los talleres optativos orientan directamente la preparación de un proyecto de plan de tesis o trabajo final integrador de la Licenciatura.',
        evaluacion: 'Promoción sin examen final. Requiere cumplir con el 75% de asistencia (incluyendo participación semanal en el foro del campus virtual) y alcanzar una calificación mínima de 7 puntos en la evaluación a través del coloquio final. Consta de tres instancias: 1) Primera nota: evaluación de 3 informes individuales elaborados a partir de las entrevistas realizadas a profesionales que sostienen su práctica en la atención a urgencias en Salud Mental en instituciones del país; 2) Segunda nota: confección individual de un proyecto de plan de tesis de licenciatura con conclusiones preliminares y articulación teórica; 3) Coloquio final integrador clínico y conceptual. Cuando el estudiante no alcance la calificación de 7 puntos, podrá recuperar en un coloquio, por única vez, en el turno de exámenes inmediatamente posterior.',
        bibliografia: [
          // Bibliografía obligatoria · La urgencia subjetiva, tiempo lógico y dispositivos institucionales
          { autor: 'AA.VV.', titulo: 'Lacan XXI. Revista FAPOL online', editorial: 'FAPOL', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'AA.VV.', titulo: 'Revista Virtualia. Revista digital de la EOL', editorial: 'EOL', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Belaga, G. (Comp.)', titulo: 'La práctica del psicoanálisis en el hospital', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Belaga, G. (Comp.)', titulo: 'La urgencia generalizada I', editorial: 'Grama', año: '2004', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Belaga, G. (Comp.)', titulo: 'La urgencia generalizada II', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Delgado, O.', titulo: 'Clínica y contemporaneidad', editorial: 'JVE', año: '2002', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Glaze, A. (Comp.)', titulo: 'Una práctica de la época. El psicoanálisis en lo contemporáneo', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Greiser, I.', titulo: 'Psicoanálisis sin diván. Los fundamentos de la práctica analítica en los dispositivos jurídico-asistenciales', editorial: 'Paidós', año: '2012', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Lacan, J.', titulo: 'El tiempo lógico y el aserto de certidumbre anticipada. Un nuevo sofisma (en Escritos 1)', editorial: 'Siglo XXI', año: '1945/2008', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Laurent, E.', titulo: 'Lacan y los discursos', editorial: 'Manantial', año: '1992', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Laurent, E.', titulo: 'Pluralización actual de las clínicas y orientación hacia el síntoma', editorial: 'El Caldero de la Escuela, (74) · EOL', año: '1999', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Laurent, E.', titulo: 'Psicoanálisis y Salud Mental', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Mazzia, V., Tustanoski, G., Marini, M. y Méndez, P.', titulo: 'Riesgo, exceso y desamparo en las guardias de salud mental', editorial: 'Memorias del V Congreso Internacional · Facultad de Psicología, UBA', año: '2013', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Melamedoff, D., Fuentes, I. y Branca, B.', titulo: 'Del pasaje al acto a la subjetivación, una intervención analítica (en Psicosis actuales. Locura y alienación)', editorial: 'Asociación Argentina de Profesionales de Salud Mental', año: '2018', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Melamedoff, D., Fuentes, I. y Branca, B.', titulo: 'Evaluación del riesgo cierto e inminente a partir de las intervenciones y sus efectos transferenciales (en Abordajes inclusivos en salud mental. Clínica, comunidad y derechos)', editorial: 'Asociación Argentina de Profesionales de Salud Mental', año: '2019', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Miller, J.-A.', titulo: 'Salud Mental y Orden Público', editorial: 'Uno por Uno. Revista Mundial de Psicoanálisis', año: '1993', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Miller, J.-A.', titulo: 'Las contraindicaciones al tratamiento psicoanalítico', editorial: 'El Caldero de la Escuela, (69) · EOL', año: '1997', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Miller, J.-A.', titulo: 'Apertura de la sorpresa al enigma (en Los Inclasificables de la Clínica Psicoanalítica)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Miller, J.-A. y otros', titulo: 'Efectos terapéuticos rápidos', editorial: 'Paidós', año: '2005', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Rodríguez, L., Moavro, L., Mazzia, V. y Tustanoski, G.', titulo: 'La elaboración psíquica en la clínica de la urgencia (pp. 51–59)', editorial: 'Revista Universitaria de Psicoanálisis, Vol. 1(18) · Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Rojas, M. A., Coronel, M., Cruz, M. A., Miari, A. y Paturlanne, E.', titulo: 'El empleo del tiempo y la práctica psicoanalítica en el hospital público', editorial: 'Memorias III Congreso Internacional · Facultad de Psicología, UBA', año: '2011', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Rubistein, A.', titulo: 'Un acercamiento a la experiencia. Práctica y transmisión del psicoanálisis', editorial: 'Grama', año: '2004', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Rubistein, A.', titulo: 'La terapéutica psicoanalítica: efectos y terminaciones', editorial: 'JCE', año: '2012', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Seldes, R. (Comp.)', titulo: 'Cinco conferencias en PAUSA', editorial: 'Instituto Clínico de Buenos Aires', año: '2021', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Seldes, R.', titulo: 'La urgencia dicha', editorial: 'Diva', año: '2019', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Seldes, R.', titulo: 'La angustia subjetiva (en I. Sotelo, Comp., Tiempos de urgencia. Estrategias del sujeto, estrategias del analista)', editorial: 'JCE', año: '2005', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I.', titulo: 'La urgencia en tiempos del coronavirus', editorial: 'Intersecciones Psi, (35) · Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I.', titulo: 'DATUS. Dispositivo Analítico para el Tratamiento de Urgencias Subjetivas', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I.', titulo: 'Psicopatología <> Psicoanálisis. Una apuesta a la singularidad', editorial: 'JCE', año: '2010', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I. (Comp.)', titulo: 'Perspectivas de la clínica de la urgencia', editorial: 'Grama', año: '2009', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I.', titulo: 'Clínica de la urgencia', editorial: 'JVE', año: '2007', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I. (Comp.)', titulo: 'Tiempos de urgencia: estrategias del sujeto, estrategias del analista', editorial: 'JVE', año: '2005', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I.', titulo: 'La guardia, la admisión, la primera consulta: una coyuntura de emergencia (en G. Belaga, Comp., La urgencia generalizada)', editorial: 'Grama', año: '2004', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Sotelo, I.', titulo: 'Admisión, urgencia y asistencia, encrucijadas éticas', editorial: 'Inédito', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Tomé, I.', titulo: 'La urgencia que despierta. El lugar del analista como lector', editorial: 'JCE', año: '2022', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Ulloa, F.', titulo: 'La difícil relación del psicoanálisis con la no menos difícil circunstancia de la salud mental (en Novela Clínica Psicoanalítica)', editorial: 'Paidós', año: '1995', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },
          { autor: 'Zack, O.', titulo: 'Efectos de la experiencia analítica', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'La urgencia subjetiva, tiempo lógico y dispositivos institucionales' },

          // Bibliografía obligatoria · Transferencia, angustia, dirección de la cura y escritura clínica
          { autor: 'Briolé, G. y otros', titulo: 'Cómo orientarse en la clínica', editorial: 'Grama', año: '2020', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Brodsky, G.', titulo: 'Incidencias memorables (Noches preparatorias para las X Jornadas Anuales de la EOL)', editorial: 'EOL', año: '2001', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Brodsky, G.', titulo: 'La solución del síntoma', editorial: 'JVE', año: '1999', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Brodsky, G.', titulo: 'Fundamentos del acto analítico', editorial: 'Cuadernos del Instituto Clínico de Buenos Aires', año: '2001', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Freud, S.', titulo: 'Sobre la dinámica de la transferencia (Obras Completas, T. XII)', editorial: 'Amorrortu Editores', año: '1912/1976', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Freud, S.', titulo: 'Consejos al médico sobre el tratamiento psicoanalítico (Obras Completas, T. XII)', editorial: 'Amorrortu Editores', año: '1912/1976', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Freud, S.', titulo: 'Puntualizaciones sobre el amor de transferencia (Obras Completas, T. XII)', editorial: 'Amorrortu Editores', año: '1914/1976', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Freud, S.', titulo: 'Conferencia 27. La transferencia (Obras Completas, T. XVI)', editorial: 'Amorrortu Editores', año: '1915-1916/1976', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Freud, S.', titulo: 'Conferencia 28. La terapia analítica (Obras Completas, T. XVI)', editorial: 'Amorrortu Editores', año: '1915-1916/1976', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Fundación del Campo Freudiano', titulo: '¿Cómo se analiza hoy?', editorial: 'Manantial', año: '1987', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Lacan, J.', titulo: 'Proposición del 9 de octubre de 1967 (en Otros Escritos)', editorial: 'Paidós', año: '1967/2021', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (en Escritos 2)', editorial: 'Siglo XXI', año: '1958/1985', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro X: La Angustia', editorial: 'Paidós', año: '1962-1963/2006', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Miari, A. y Rodríguez, L.', titulo: 'La fijación: Lacan, Freud y los postfreudianos', editorial: 'Memorias del XI Congreso Internacional · Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Natale, L. y Alazraki, R.', titulo: 'Escribir textos monográficos (en El taller del escritor universitario)', editorial: 'Prometeo', año: '2007', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Sotelo, I. y Leserre, L. (Comps.)', titulo: 'Psicoanálisis orientación lacaniana: recorrido del goce en la enseñanza de Jacques Lacan', editorial: 'JCE', año: '2018', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Tarrab, M.', titulo: 'La certeza de la angustia (en Una práctica de la época. El psicoanálisis en lo contemporáneo)', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },
          { autor: 'Tarrab, M.', titulo: 'En las huellas del síntoma', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'Transferencia, angustia, dirección de la cura y escritura clínica' },

          // Bibliografía obligatoria · Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico
          { autor: 'American Psychiatric Association', titulo: 'Diagnostic and statistical manual of mental disorders (4.ª ed.)', editorial: 'American Psychiatric Association', año: '1994', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Canguilhem, G.', titulo: 'Lo normal y lo patológico', editorial: 'Siglo XXI', año: '1966/2005', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Clastres, G. y otros', titulo: 'Las presentaciones de enfermos: buen uso y falsos problemas (en Psicosis y Psicoanálisis)', editorial: 'Manantial', año: '1985', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Clavreul, J.', titulo: 'El orden médico', editorial: 'Argot', año: '1978/1983', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Foucault, M.', titulo: 'Historia de la locura en la época clásica', editorial: 'Fondo de Cultura Económica', año: '1964/1992', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Foucault, M.', titulo: 'Historia de la sexualidad', editorial: 'Siglo XXI', año: '1976/1989', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Fridman, P., Galante, D. y Fantin, J. C.', titulo: 'Escuchar las psicosis. De la locura animista a la psicosis ordinaria', editorial: 'Grama', año: '2009', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Gorostiza, L.', titulo: 'La interpretación delirante', editorial: 'El Caldero de la Escuela, (48) · EOL', año: '1996', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de la psicosis (en Escritos 2)', editorial: 'Siglo XXI', año: '1958/1985', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro III: Las Psicosis', editorial: 'Paidós', año: '1955-1956/1986', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Lacan, J.', titulo: 'Presentación de un caso: Una psicosis lacaniana', editorial: 'El Analiticón · Fundación del Campo Freudiano', año: '1986', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Laurent, E.', titulo: 'Estabilizaciones en las psicosis', editorial: 'Manantial', año: '1989', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Miller, J.-A.', titulo: 'Enseñanzas de la presentación de enfermos (en Matemas I)', editorial: 'Manantial', año: '1987', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Soler, C.', titulo: 'Estudios sobre las psicosis', editorial: 'Manantial', año: '1989', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },
          { autor: 'Valcarce, L.', titulo: 'Las presentaciones de enfermos en Lacan', editorial: 'Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, presentaciones de enfermos y orden médico' },

          // Bibliografía obligatoria · Urgencias en infancias, adolescencias y consumos problemáticos
          { autor: 'Barrionuevo, C.', titulo: 'El advenimiento de la pubertad', editorial: 'Memorias del IX Congreso Internacional · Facultad de Psicología, UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Barrionuevo, C., Tustanoski, G., Mazzia, V. y Moavro, L.', titulo: 'Urgencias en Salud Mental en Púberes y Adolescentes', editorial: 'Memorias del XI Congreso Internacional · Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Manzotti, M. (Comp.)', titulo: 'Clínica del autismo infantil', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Naparstek, F.', titulo: 'Introducción a la clínica con toxicomanías y alcoholismo', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Raimondi, M.', titulo: 'Figuras del desamparo en la clínica con púberes y adolescentes', editorial: 'Memorias del X Congreso Internacional · Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Salman, S.', titulo: 'Psicoanálisis con niños. Los fundamentos de la práctica', editorial: 'Grama', año: '2005', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Sillitti, D., Sinatra, E. y Tarrab, M.', titulo: 'Más allá de las drogas', editorial: 'Plural', año: '2000', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },
          { autor: 'Sinatra, E.', titulo: '¿Todo sobre las drogas?', editorial: 'Grama', año: '2010', tipo: 'Obligatoria', unidad: 'Urgencias en infancias, adolescencias y consumos problemáticos' },

          // Bibliografía obligatoria · Violencias, feminismos y sexualidades en la urgencia
          { autor: 'Fazio, V. y Sotelo, M.', titulo: 'Violencia en la consulta de urgencia en salud mental. Aproximación al problema desde la perspectiva del psicoanálisis y de la salud pública', editorial: 'Anuario de Investigaciones, Vol. XXV · Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Fazio, V. y Sotelo, M.', titulo: 'Consideraciones sobre la violencia presentes en «De guerra y de muerte. Temas de actualidad» (1915) y «¿Por qué la guerra?» (1933 [1932]) de Sigmund Freud', editorial: 'Revista Universitaria de Psicoanálisis, Vol. 19 · Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Laurent, E.', titulo: 'Las promesas del nuevo amor', editorial: 'Revista Digital Traumatismo Freud, (1)', año: '2022', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Ruiz, G., Marotta, M., Derezensky, E. y García, C.', titulo: 'El VEL. Violencia Estudios Lacanianos', editorial: 'Niño Oscuro', año: '2020', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Sotelo, I. (Comp.)', titulo: 'Lo femenino en debate. El psicoanálisis conversa con los feminismos', editorial: 'Grama', año: '2020', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Sotelo, I.', titulo: 'Violencia en la escuela o Por trece razones', editorial: 'Revista Digital Traumatismo Freud, (1)', año: '2022', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Sotelo, M. y Fazio, V.', titulo: 'Empleo del tiempo lógico en el abordaje psicoanalítico de situaciones de violencia familiar en la consulta de urgencia en salud mental', editorial: 'Anuario de Investigaciones, Vol. XXVI · Facultad de Psicología, UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Triveño Gutiérrez, G.', titulo: 'Transexualidad, cuerpo y psicoanálisis', editorial: 'Grama', año: '2022', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Triveño Gutiérrez, G., Surraco, M. y Santimaría, L.', titulo: 'El tratamiento de la violencia en el marco de la urgencia desde el psicoanálisis', editorial: 'Memorias del X Congreso Internacional · Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' },
          { autor: 'Tustanoski, G.', titulo: 'Amor verdugo', editorial: 'Memorias del X Congreso Internacional · Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Violencias, feminismos y sexualidades en la urgencia' }
        ]
      }
    ]
  },

  // Orientación Psicosomática. Hospital Durand. (Cód. 125)
  {
    id: 'orientacion-psicosomatica-durand',
    nombre: 'Orientación Psicosomática. Hospital Durand.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica con sede en el Hospital General de Agudos Dr. Carlos G. Durand orientada a la interconsulta hospitalaria y al diagnóstico diferencial en pacientes con afecciones psicosomáticas. Articulando el psicoanálisis con conocimientos fisiopatológicos en equipos interdisciplinarios y transdisciplinarios, forma en la escucha clínica, la admisión, el registro en historia clínica y la derivación junto a especialistas médicos.',
    objetivos: [
      'Comprender el desempeño de la atención de pacientes con afecciones psicosomáticas en el ámbito hospitalario, conociendo las vías de derivación, recepción e interconsulta.',
      'Iniciarse en tareas interdisciplinarias y transdisciplinarias junto a especialistas médicos, consolidando los principios éticos y la identidad profesional del psicólogo clínico.',
      'Adquirir experiencia en las técnicas de abordaje psicológico específicas para el paciente con funcionamiento psicosomático.',
      'Desempeñarse en consultorios externos y salas de internación participando en admisiones de pacientes con manifestaciones orgánicas, elaboración de informes y registro en la historia clínica.',
      'Efectuar diagnósticos diferenciales integrando el marco conceptual psicoanalítico con los conocimientos fisiopatológicos de las enfermedades frecuentes en el campo psicosomático.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 125)',
        titular: 'Roberto Raúl Patrono',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=125&anio=2026&cuatrimestre=2',
        enfoque: 'Continuadora de la inserción docente iniciada por la Facultad de Psicología en el Hospital General de Agudos Dr. Carlos G. Durand (Av. Díaz Vélez 5044, CABA — Hospital Universitario, reconocido por su Comité de Docencia e Investigaciones) desde 1989 y como Práctica Profesional desde 1992, aborda las relaciones entre dolor físico y dolor psíquico a partir del reconocimiento de la falla epistemo-somática. Combina los desarrollos psicoanalíticos de autores como Liberman, McDougall, Sifneos, Fain, Alexander, Marty, de M’Uzan, Sami-Ali, Lacan, Guir, Nasio, Recalcati, Cukier y Maldavsky —discutiendo constructos como fenómeno psicosomático, pensamiento operatorio, alexitimia, sobreadaptación, impasse, desorganización progresiva y su estatuto transestructural en neurosis, perversión y psicosis— con claves de «Fisiopatología para psicólogos» organizadas en torno a los cuatro «Corredores biológicos» (genético, endócrino, inmune y sistema nervioso autónomo). Trabaja las afecciones más frecuentes del campo (asma bronquial, psoriasis, vitiligo, alopecia areata, neurodermitis, úlcera gastroduodenal, hipertensión arterial, cardiopatías isquémicas, artritis reumatoidea, lupus eritematoso sistémico, síndromes colónicos, disfunciones sexuales, cefaleas) y sus bordes (trastornos de la alimentación y modificaciones corporales). Las actividades de campo se desarrollan en el Hospital Durand rotando cada tres semanas según el día de comisión por los Servicios de Clínica Médica, Dermatología, Neurología, Neumonología, Cardiología, Atención del Dolor, Adolescencia y Trastornos Cognitivos, siempre bajo una relación docente-alumno 1 a 1. En Consultorios Externos los estudiantes participan como observadores participantes en admisiones junto a especialistas, completan la ficha clínica supervisada, asumen progresivamente la conducción de la entrevista de admisión y controles posteriores y acompañan derivaciones al Servicio de Psicopatología del hospital o de la Facultad; en Salas de Internación participan de recorridas de sala, interconsultas, pase de guardia de fin de semana y ateneos. Los días miércoles se desarrollan los espacios obligatorios de Teóricos y Ateneos de articulación teórico-clínica, complementados con supervisión para la configuración de casos clínicos y acompañamiento de un consejero para el trabajo monográfico.',
        evaluacion: 'Promoción sin examen final. Requiere la presentación y aprobación de un trabajo final o monográfico integrador (entregado hacia la semana 11 o 12 aproximadamente, elaborado preferentemente con el material de las entrevistas recogido durante las prácticas y orientado por un docente consejero tras la aprobación del tema) y su defensa en coloquio. Para promocionar se exige aprobar tanto el trabajo monográfico como su defensa en coloquio con una calificación mínima de 7 puntos no promediables en cada instancia.',
        bibliografia: [
          // Bibliografía obligatoria · Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas
          { autor: 'Ambrosino, L. y otros', titulo: 'Psicoanálisis y el hospital. El cuerpo en la clínica. La falla epistemo-somática', editorial: 'Ediciones del Seminario', año: '2000', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Assoun, P.-L.', titulo: 'Lecciones psicoanalíticas sobre cuerpo y síntoma', editorial: 'Nueva Visión', año: '1998', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Bleger, J.', titulo: 'Temas de psicología (Entrevista y grupos)', editorial: 'Nueva Visión', año: '2009', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Chemama, R.', titulo: 'El goce. Contextos y paradojas', editorial: 'Nueva Visión', año: '2008', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Chiapella, A. y col.', titulo: 'Módulo de Teóricos I', editorial: 'Ficha de la Práctica Profesional', año: '2010', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Cukier, R.', titulo: 'La familia como generadora de procesos tóxicos pulsionales: una aproximación metapsicológica', editorial: 'Revista Argentina de Medicina Psicosomática · Asociación de Medicina Psicosomática', año: '1993', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Dolto, F.', titulo: 'La imagen inconsciente del cuerpo', editorial: 'Paidós', año: '1994', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Foulkes, E.', titulo: 'El saber de lo real. Una reflexión sobre la clínica de psicosis y el fenómeno psicosomático', editorial: 'Nueva Visión', año: '1993', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Freud, S.', titulo: '24.ª Conferencia: El estado neurótico común (Obras Completas, T. XVI)', editorial: 'Amorrortu Editores', año: '1992', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Guir, J.', titulo: 'Psicosomática y cáncer', editorial: 'Catálogos-Paraíso / Point Hors Ligne', año: '1994', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Heinrich, H.', titulo: 'Cuando la neurosis no es de transferencia', editorial: 'Homo Sapiens', año: '1996', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Lacan, J.', titulo: 'Conferencia en Ginebra sobre el síntoma (en Intervenciones y textos 2)', editorial: 'Manantial', año: '2001', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Lacan, J.', titulo: 'Psicoanálisis y medicina (en Intervenciones y textos 1)', editorial: 'Manantial', año: '1966', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Lamorgia, O.', titulo: 'Herejías del cuerpo', editorial: 'Letra Viva', año: '2002', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Lassalle, A.', titulo: 'Órgano, cuerpo, rasgo. Clínica psicoanalítica del fenómeno psicosomático', editorial: 'Letra Viva', año: '2014', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Le Breton, D.', titulo: 'La sociología del cuerpo', año: '2008', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Le Breton, D.', titulo: 'La piel y la marca. Acerca de las autolesiones', editorial: 'Topía Editorial', año: '2019', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Liberman, D. y col.', titulo: 'Del cuerpo al símbolo', editorial: 'Trieb', año: '1986', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Maldavsky, D.', titulo: 'Teoría y clínica de los procesos tóxicos: adicciones, afecciones psicosomáticas, epilepsias', editorial: 'Amorrortu Editores', año: '1992', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Marty, P.', titulo: 'La psicosomática del adulto', editorial: 'Amorrortu Editores', año: '1992', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'McDougall, J.', titulo: 'Teatros de la mente', editorial: 'Julián Yébenes', año: '1989', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'McDougall, J.', titulo: 'Teatros del cuerpo', editorial: 'Julián Yébenes', año: '1996', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Nasio, J.-D.', titulo: 'Los gritos del cuerpo', editorial: 'Paidós', año: '1996', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Nasio, J.-D.', titulo: 'Mi cuerpo y sus imágenes', editorial: 'Paidós', año: '2008', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Rodríguez, S. y otros', titulo: 'Cruces entre psicoanálisis y otras ciencias (Tomo II)', editorial: 'Lugar Editorial', año: '2015', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Sami-Ali, M.', titulo: 'Pensar lo somático', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },
          { autor: 'Winnicott, D.', titulo: 'Los procesos de maduración y el ambiente facilitador', editorial: 'Paidós', año: '1965', tipo: 'Obligatoria', unidad: 'Psicoanálisis, cuerpo, falla epistemo-somática y estructuras clínicas' },

          // Bibliografía obligatoria · Constructos psicosomáticos, corredores biológicos y fisiopatología general
          { autor: 'Antognoni, M.', titulo: 'Alexitimia', editorial: 'Ficha de la Práctica Profesional', año: '1999', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },
          { autor: 'Bonet, J.', titulo: 'Cerebro, emociones y estrés', editorial: 'Ediciones B', año: '2014', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },
          { autor: 'Chiapella, A.', titulo: 'Corredores biológicos', editorial: 'Ficha de la Práctica Profesional', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },
          { autor: 'Ganong, W.', titulo: 'Fisiología médica (14.ª ed.)', editorial: 'El Manual Moderno', año: '1994', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },
          { autor: 'López Pasquali, L.', titulo: 'El cerebro hoy', editorial: 'Ediciones Peñafiel', año: '1998', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },
          { autor: 'Selye, H.', titulo: 'La fisiología y patología de la exposición al stress', editorial: 'Acta Inc. Medical Publisher', año: '1950', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },
          { autor: 'Sivak, R. y Wiater, A.', titulo: 'Alexitimia, la dificultad para verbalizar afectos. Teoría y clínica', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Constructos psicosomáticos, corredores biológicos y fisiopatología general' },

          // Bibliografía obligatoria · Clínica e interconsulta en afecciones orgánicas y especialidades médicas
          { autor: 'Antognoni, M.', titulo: 'Hipertensión arterial', editorial: 'Ficha de la Práctica Profesional', año: '1999', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Chiapella, A.', titulo: 'Disfunciones sexuales', editorial: 'Ficha de la Práctica Profesional', año: '2010', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Diamond, S. y Donald, D.', titulo: 'Las cefaleas (Caps. 16, 17 y 18)', editorial: 'Editorial Médica Hispanoamericana', año: '1992', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Fazio, G.', titulo: 'Úlcera péptica', editorial: 'Ficha de la Práctica Profesional', año: '2015', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Laham, M.', titulo: 'Psicocardiología, abordaje psicológico al paciente cardíaco', editorial: 'Lumière', año: '2001', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Moure, M.', titulo: 'Asma bronquial', editorial: 'Ficha de la Práctica Profesional', año: '2010', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Paeile, J. y Saavedra, C.', titulo: 'El dolor (Caps. 10 y 11)', editorial: 'Mediterráneo', año: '1990', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Patrono, R.', titulo: 'Psicodermatología', editorial: 'Ficha de la Práctica Profesional', año: '2015', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Poal Ballarín, J.', titulo: 'Enfermedades reumáticas. Cap. 52: Reumatismos psicógenos', editorial: 'Editorial Marín', año: '1974', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Porter, R.', titulo: 'Epilepsia (Caps. VI y XVI)', editorial: 'Editorial Científica Interamericana', año: '1987', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Sánchez, S.', titulo: 'Artritis reumatoidea', editorial: 'Ficha de la Práctica Profesional', año: '2010', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Sánchez, S.', titulo: 'Cefaleas', editorial: 'Ficha de la Práctica Profesional', año: '2010', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },
          { autor: 'Zuleta, E.', titulo: 'El dolor', editorial: 'El Ateneo', año: '1981', tipo: 'Obligatoria', unidad: 'Clínica e interconsulta en afecciones orgánicas y especialidades médicas' },

          // Bibliografía complementaria destacada
          { autor: 'Anzieu, D.', titulo: 'El yo-piel', editorial: 'Biblioteca Nueva', año: '2003', tipo: 'Complementaria' },
          { autor: 'Balint, M.', titulo: 'El médico, el paciente y la enfermedad', editorial: 'Libros Básicos', año: '1961', tipo: 'Complementaria' },
          { autor: 'Békei, M.', titulo: 'Lecturas de lo psicosomático', editorial: 'Lugar Editorial', año: '1991', tipo: 'Complementaria' },
          { autor: 'Clavreul, J.', titulo: 'El orden médico', editorial: 'Argot', año: '1983', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: '23.ª Conferencia: Los caminos de formación de síntomas (Obras Completas, T. XVI)', editorial: 'Amorrortu Editores', año: '1992', tipo: 'Complementaria' },
          { autor: 'Marty, P.', titulo: 'El orden psicosomático', editorial: 'Promolibro', año: '1995', tipo: 'Complementaria' },
          { autor: 'Recalcati, M.', titulo: 'La última cena. Anorexia y bulimia', editorial: 'Ediciones del Cifrado', año: '2011', tipo: 'Complementaria' },
          { autor: 'Zukerfeld, R. y Zukerfeld, Z.', titulo: 'Psicoanálisis, tercera tópica y vulnerabilidad somática', editorial: 'Lugar Editorial', año: '1999', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // La Clínica en la Emergencia (Cód. 126)
  {
    id: 'clinica-emergencia',
    nombre: 'La Clínica en la Emergencia',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica de orientación psicoanalítica —iniciada en 1992 en el Hospital José T. Borda por Horacio Manfredi— que amplía la noción de emergencia más allá de la urgencia psiquiátrica para abordar tanto las crisis de angustia, el riesgo de pasaje al acto y las impulsiones como la emergencia del sujeto en psicosis, neurosis graves y cuadros de borde. A través de la inserción en instituciones públicas de salud mental, el trabajo en equipo y la supervisión, culmina en la reescritura clínica de la historia clínica de un paciente.',
    objetivos: [
      'Integrar las prácticas clínicas institucionales con los conceptos teóricos pertinentes, recuperando los saberes previos de la carrera y articulándolos con la investigación clínica.',
      'Ejercitar el análisis crítico sobre las prácticas realizadas y fundamentar hipótesis clínicas propias en intercambio permanente con pares y docentes tutores.',
      'Identificar la lógica del trabajo en equipo y la articulación multidisciplinaria en las instituciones asistenciales donde se desarrolla la práctica.',
      'Discernir las variables clínicas relevantes que justifican la orientación, prosecución e interconsulta en los tratamientos institucionales.',
      'Articular dispositivos de abordaje adecuados frente a las diversas demandas recibidas en un equipo de salud mental, integrando nociones básicas de psicofarmacología.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 126)',
        titular: 'Martín Pedro Trigo',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=126&anio=2026&cuatrimestre=2',
        enfoque: 'Iniciada en 1992 como Pasantía Clínica por Horacio Manfredi en el Hospital José T. Borda y consolidada desde el año 2000 como «La Clínica en la Emergencia», se inscribe en el marco psicoanalítico freudiano-lacaniano en diálogo abierto con la salud pública, la psiquiatría y la psicofarmacología básica. Trabaja la emergencia en una doble vertiente: como irrupción de angustia imposible de tramitar, riesgo de pasaje al acto, acting out, adicciones e impulsiones, y como «emergencia del Sujeto» sostenida en la transferencia institucional. Aborda el diagnóstico diferencial entre neurosis y psicosis, la demanda institucional, las entrevistas preliminares y todas las instancias asistenciales (admisión, derivación, internación/externación, alta, seguimiento, emergencia e interconsulta). Ofrece comisiones de hasta 20 alumnos en nueve sedes asistenciales de CABA: Hospital Psicoasistencial e Interdisciplinario «José T. Borda» (Servicio 31 A), Centro de Salud Mental N° 3 «Dr. Arturo Ameghino» (Servicio de Adultos Vespertino y Servicio de Emergencias), Centro de Salud Mental N° 1 «Dr. Hugo Rosarios» (Equipos de Adolescentes/Adultos Jóvenes y de Adultos mañana y tarde), Hospital General de Agudos «Dr. Teodoro Álvarez» (Equipo de Urgencias en Pabellón F y Hospital de Día Vespertino en Pabellón I), Hospital General de Agudos «Carlos G. Durand» (Equipo de Niños y Rotación por Equipos Ambulatorios de Adultos, Adolescentes y Niños, interconsulta pediátrica y maltrato/abuso infantil), SEDRONAR (Unidad de Evaluación y Asistencia Móvil y Consultorios Externos), Hospital de Infecciosas «Francisco Javier Muñiz» (Guardia de Salud Mental 24 hs), CeSAC N° 37 (Área Programática del Hospital Santojanni) y Fundación Fernando Ulloa (Cámara Gesell y co-admisiones). Es una asignatura cuatrimestral de 90 horas (6 horas cátedra semanales obligatorias: 4 hs cátedra en la institución elegida —co-admisiones, seguimiento de casos, reuniones de equipo, supervisiones, presentación de pacientes, talleres, asambleas y estudio/confección de historias clínicas— y 2 hs cátedra en el Espacio de Articulación de la Práctica en la Facultad con presentación de casos e invitados). Incorpora espacios optativos de gran valor formativo: Taller de Escritura (4 encuentros en sede Independencia), Jornada Científica anual en sede Hipólito Yrigoyen (octubre, desde 2002) y Taller de Tesis en la Facultad para apoyar la elaboración de la tesis de grado en los materiales producidos durante la cursada.',
        evaluacion: 'Promoción sin examen final. Requiere cumplir con el 75% de asistencia mínima a todos los espacios obligatorios y obtener una calificación mínima de 7 puntos en cada uno de los trabajos presentados y en el Coloquio final. Instancias: 1) Primera evaluación (séptima semana): primer informe escrito en formato de Historia Clínica, sistematizando los aspectos relevantes de la evolución del caso en seguimiento y formulando lecturas teóricas preliminares; 2) Evaluación final (decimoquinta semana): presentación de una Monografía con la redacción completa de la Historia Clínica construida durante la cursada —dando cuenta de la evolución del caso y de las hipótesis teóricas suscitadas— y su defensa en el Coloquio final integrador de conceptos con la práctica realizada.',
        bibliografia: [
          // Bibliografía obligatoria · Transferencia, dirección de la cura y fundamentos psicoanalíticos
          { autor: 'Freud, S.', titulo: 'Sobre la dinámica de la transferencia (Obras Completas, Vol. XII, pp. 93–105)', editorial: 'Amorrortu Editores', año: '1912/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Freud, S.', titulo: 'Consejos al médico sobre el tratamiento psicoanalítico (Obras Completas, Vol. XII, pp. 107–119)', editorial: 'Amorrortu Editores', año: '1912/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Freud, S.', titulo: 'Recordar, repetir y reelaborar (Nuevos consejos sobre la técnica del psicoanálisis, II) (Obras Completas, Vol. XII, pp. 145–157)', editorial: 'Amorrortu Editores', año: '1914/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Freud, S.', titulo: 'Nuevos caminos de la terapia psicoanalítica (Obras Completas, Vol. XVII, pp. 151–163)', editorial: 'Amorrortu Editores', año: '1919/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Freud, S.', titulo: 'El problema económico del masoquismo (Obras Completas, Vol. XIX, pp. 161–176)', editorial: 'Amorrortu Editores', año: '1924/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia (Obras Completas, Vol. XX, pp. 71–164)', editorial: 'Amorrortu Editores', año: '1926/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Freud, S.', titulo: 'Análisis terminable e interminable (Obras Completas, Vol. XXIII, pp. 211–254)', editorial: 'Amorrortu Editores', año: '1937/1976', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Lacan, J.', titulo: 'La dirección de la cura y los principios de su poder (en Escritos 2, pp. 559–615)', editorial: 'Siglo XXI Editores', año: '1958/2010', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro V: Las formaciones del inconsciente', editorial: 'Paidós', año: '1959-1960/1999', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro VIII: La transferencia', editorial: 'Paidós', año: '1960-1961/2003', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro XI: Los cuatro conceptos fundamentales del psicoanálisis', editorial: 'Paidós', año: '1964/1987', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Lacan, J.', titulo: 'Psicoanálisis y medicina (en Intervenciones y textos 1, pp. 86–99)', editorial: 'Manantial', año: '1966/1986', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Manfredi, H.', titulo: 'Introducción a la cuestión clínica', editorial: 'Tekné', año: '2001', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Rabinovich, N.', titulo: 'Lágrimas de lo real. Un estudio sobre el goce', editorial: 'Homo Sapiens Ediciones', año: '2007', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },
          { autor: 'Trigo, M. y Deus, S.', titulo: 'Corte y empalme: lo real del síntoma', editorial: 'Escuela Freudiana de Buenos Aires', año: '2021', tipo: 'Obligatoria', unidad: 'Transferencia, dirección de la cura y fundamentos psicoanalíticos' },

          // Bibliografía obligatoria · Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto
          { autor: 'Amigo, S.', titulo: 'Clínica de los fracasos del fantasma', editorial: 'Cascada de Letras', año: '2019', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Bromberg, E.', titulo: 'Estructura y organización en la psicosis', editorial: 'Ricardo Vergara Ediciones', año: '1995', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Cancina, P.', titulo: 'El dolor de existir... y la melancolía', editorial: 'Letra Viva', año: '2012', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Fernández, E.', titulo: 'Diagnosticar la psicosis', editorial: 'El Megáfono', año: '2020', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro III: Las psicosis', editorial: 'Paidós', año: '1955-1956/1984', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de las psicosis (en Escritos 2, pp. 509–557)', editorial: 'Siglo XXI Editores', año: '1958/2010', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'López, H.', titulo: 'Las adicciones. Sus fundamentos clínicos', editorial: 'Editorial Lazos', año: '2003', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Manfredi, H.', titulo: 'Tiempo de cierre, momento de apertura (XI Jornadas de la P.P. La Clínica en la Emergencia «Las llamadas neurosis actuales»)', editorial: 'Universidad de Buenos Aires', año: '2012', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Manfredi, H., Trigo, M. y otros', titulo: 'La clínica en la emergencia del sujeto', editorial: 'JCE Ediciones', año: '2008', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Paola, C.', titulo: 'La tercera ola (XI Jornadas de la P.P. La Clínica en la Emergencia «Las llamadas neurosis actuales»)', editorial: 'Universidad de Buenos Aires', año: '2012', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Pipkin, M.', titulo: 'La muerte como cifra del deseo. Una lectura psicoanalítica del suicidio', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },
          { autor: 'Quesada, S.', titulo: 'Una explicación psicoanalítica del ataque de pánico', editorial: 'Letra Viva', año: '2010', tipo: 'Obligatoria', unidad: 'Diagnóstico diferencial, psicosis, emergencia subjetiva y patologías del acto' },

          // Bibliografía obligatoria · Dispositivos institucionales, demanda y escritura de la historia clínica
          { autor: 'Bertran, G. F. (Comp.)', titulo: 'Hospital de Día: particularidades de la clínica. Temas y dilemas', editorial: 'Editorial Minerva', año: '2004', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' },
          { autor: 'Paola, C.', titulo: 'El oro y el cobre: del A-meghino y otros fragmentos', editorial: 'Escuela Freudiana de Buenos Aires', año: '2008', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' },
          { autor: 'Trigo, M.', titulo: 'Ensayos (Vol. 1, p. 3)', editorial: 'Revista Ensayos · C.S.M. N° 1 «Dr. Hugo Rosarios»', año: '2009', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' },
          { autor: 'Trigo, M.', titulo: 'Variaciones de la transferencia: la clínica y sus escritos (Vol. 2, p. 3)', editorial: 'Revista Ensayos · C.S.M. N° 1 «Dr. Hugo Rosarios»', año: '2010', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' },
          { autor: 'Trigo, M.', titulo: 'El lugar del analista en la cura y sus incidencias en la institución (Vol. 4, pp. 3–5)', editorial: 'Revista Ensayos · C.S.M. N° 1 «Dr. Hugo Rosarios»', año: '2011', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' },
          { autor: 'Trigo, M.', titulo: 'Presentación (Vol. 5, p. 3)', editorial: 'Revista Ensayos · C.S.M. N° 1 «Dr. Hugo Rosarios»', año: '2012', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' },
          { autor: 'Trigo, M.', titulo: 'Política de lo inconsciente (Vol. 7, p. 3)', editorial: 'Revista Ensayos · C.S.M. N° 1 «Dr. Hugo Rosarios»', año: '2014', tipo: 'Obligatoria', unidad: 'Dispositivos institucionales, demanda y escritura de la historia clínica' }
        ]
      }
    ]
  },

  // Variantes en la Consulta Ambulatoria (Cód. 128)
  {
    id: 'variantes-consulta-ambulatoria',
    nombre: 'Variantes en la Consulta Ambulatoria',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica orientada a conocer y comparar las diversas modalidades de la consulta ambulatoria —en hospitales públicos, programas territoriales, clínicas de obras sociales y prepagas e instituciones por honorario institucional— desde una perspectiva psicoanalítica articulada con la psiquiatría y la salud pública. Entrena en admisión, derivación e intervención caso por caso frente a consumos problemáticos y digitales, trastornos alimentarios, psicosomática, violencia de género y vulnerabilidad social.',
    objetivos: [
      'Conocer las particularidades de organización y funcionamiento de instituciones asistenciales públicas y privadas, jerarquizando la consulta ambulatoria y comparando experiencias de trabajo entre dispositivos.',
      'Tomar contacto directo con la práctica clínica participando como observador y co-admisor en admisiones, guardias, interconsultas, grupos terapéuticos y supervisiones.',
      'Desarrollar una actitud ética responsable ante la singularidad del sujeto que consulta, discerniendo los límites y posibilidades de acción del psicólogo y promoviendo la interdisciplina.',
      'Articular clínicamente los conceptos previos de la carrera para establecer diagnósticos diferenciales y evaluar estrategias terapéuticas pertinentes en cada dispositivo.',
      'Localizar los problemas del trabajo en equipo y los síntomas institucionales que obstaculizan la tarea clínica, diseñando estrategias para su abordaje.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 128)',
        titular: 'Guido Revale',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=128&anio=2026&cuatrimestre=2',
        enfoque: 'Desde una perspectiva psicoanalítica en intersección con la psicología clínica, la psiquiatría, la salud pública y la reducción de riesgos y daños, parte siempre de la experiencia clínica para resignificar los recorridos teóricos previos. Sus cinco ejes temáticos abordan: diagnóstico diferencial e interconsulta; guardia, urgencia y emergencia en psiquiatría y psicoanálisis; rol del psicólogo en asistencia, prevención e interdisciplina; la admisión como necesidad y obstáculo (criterios de admisión y derivación); y posibilidades y límites del psicoanálisis en instituciones de salud y territorio, transferencia institucional y lógica del caso por caso frente al discurso médico. Incorpora equipos y problemáticas contemporáneas: consumos problemáticos y entornos digitales (ludopatía, codependencias), alcoholismo, trastornos alimentarios (anorexia, bulimia, obesidad), psicosomáticas, violencia de género, abuso sexual infantil, intentos de suicidio y situación de calle, complementando el programa con bibliografía optativa y un amplio corpus audiovisual (películas, series y documentales). Ofrece inserción en una vasta red de dispositivos públicos y privados en CABA y Provincia de Buenos Aires: Hospital Interdisciplinario «José T. Borda» (guardia), Hospital «Carlos G. Durand» (Equipo de Sida: counseling HIV, admisiones e interconsulta), Hospital General de Agudos «Parmenio Piñero» (Equipo de Toxicología), Hospital de Clínicas (práctica supervisada virtual), Hospital «Dr. Teodoro Álvarez» (Equipo de Adicciones, Hospital de Día), Hospital General de Agudos «Dr. Juan A. Fernández» (Servicio de Toxicología), Hospital de Emergencias Psiquiátricas «Torcuato de Alvear» (guardia y consultorios externos), Programa Acercate GCBA (población en situación de calle y consumos), DGATP – Ministerio de Salud GCBA, AABRA Central y Sede Lanús (consumos y trastornos alimentarios por obras sociales y prepagas), Causa Clínica e Institución «Fernando Ulloa» (honorario institucional), Red Asistencial del FARP (discusiones clínicas), Hospital Municipal «Dr. Bernardo Houssay» (Vicente López; guardia nocturna), Hospital de Salud Mental «Evita» y Hospital de Trauma «Federico Abete» (Malvinas Argentinas; incluye grupos pre-cirugía bariátrica) y Hospital Municipal «Eduardo A. Oller» (Solano, Quilmes). La cursada cuatrimestral de 15 clases exige 6 horas semanales: 2 horas de Actividad Plenaria de articulación teórico-práctica al modo de ateneos (con bandas horarias disponibles los siete días de la semana en turnos mañana, tarde y noche) y 4 horas de trabajo de campo en la institución elegida (co-admisiones, procesos de admisión, entrevistas de guardia, interconsultas, dispositivos grupales, internación, confección de historias clínicas y supervisiones grupales institucionales). Incluye como espacio optativo la presentación de trabajos finales seleccionados en las Jornadas Anuales de las Prácticas Profesionales.',
        evaluacion: 'Promoción sin examen final. Requiere 75% de asistencia a las actividades obligatorias y aprobar con una calificación mínima de 7 puntos todas las instancias de evaluación: 1) Registro del caso o casos observados para presentar y exponer el informe en el espacio de práctica supervisada; 2) Trabajo monográfico final (entregado en clase 14) articulando las observaciones clínicas con el material teórico trabajado y sugerido, incluyendo una hipótesis subjetiva sobre la experiencia en su conjunto; 3) Defensa del trabajo monográfico en un coloquio final en la última clase del cuatrimestre (clase 15). Contempla un único recuperatorio a los 7 días corridos de comunicada la nota (10 días después para el coloquio); quienes no promocionen podrán rendir examen por única vez en el turno inmediato posterior (marzo o septiembre).',
        bibliografia: [
          // Bibliografía obligatoria · Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría
          { autor: 'Fernández, E.', titulo: 'Diagnosticar las psicosis', editorial: 'Letra Viva', año: '2001', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Freud, S.', titulo: 'Consejos al médico (Obras Completas, T. XII)', editorial: 'Amorrortu Editores', año: '1912', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Freud, S.', titulo: 'Sobre la iniciación del tratamiento (Obras Completas, T. XII)', editorial: 'Amorrortu Editores', año: '1913', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Freud, S.', titulo: 'Puntualizaciones sobre el amor de transferencia (Obras Completas, T. XII)', editorial: 'Amorrortu Editores', año: '1914-1915', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Freud, S.', titulo: '16.ª Conferencia: Psicoanálisis y psiquiatría (Obras Completas, T. XVI)', editorial: 'Amorrortu Editores', año: '1916-1917', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Freud, S.', titulo: 'El malestar en la cultura (Obras Completas, T. XXI)', editorial: 'Amorrortu Editores', año: '1930', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Jorge, G.', titulo: 'Psicofarmacología para psicólogos y psicoanalistas (3.ª ed.)', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Clases XVI–XVIII, pp. 211–251)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Lacan, J.', titulo: 'Psicoanálisis y medicina (en Intervenciones y textos I)', editorial: 'Manantial', año: '1985', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Laurent, E.', titulo: 'Psicoanálisis y salud mental', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Miller, J.-A.', titulo: 'Una fantasía [Conferencia, IV Congreso AMP, Comandatuba, Brasil]', editorial: 'AMP', año: '2004', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Miller, J.-A. y otros', titulo: 'Efectos terapéuticos rápidos', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },
          { autor: 'Soler, C.', titulo: 'La querella de los diagnósticos (Caps. I–II)', editorial: 'Letra Viva', año: '2009', tipo: 'Obligatoria', unidad: 'Fundamentos clínicos, diagnóstico diferencial, transferencia y psiquiatría' },

          // Bibliografía obligatoria · Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época
          { autor: 'Baremblitt, G.', titulo: 'La concepción institucional de la transferencia', año: '1991', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Calabrese, A. y otros', titulo: 'De la prevención y otras historias: Historia y evolución de la prevención del consumo de alcohol y drogas en América Latina y Europa', año: '2015', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Conocente, M. y Kamieniecki, M. (Eds.)', titulo: 'Adicciones: Desde el fantasma del flagelo a la dimensión de la pregunta', editorial: 'Letra Viva', año: '2007', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Del Cueto, A. M.', titulo: 'Identificaciones y transferencias en los grupos: Red de identificaciones — red transferencial', año: '2012', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Donghi, A. (Ed.)', titulo: 'Variantes de la clínica ambulatoria: Repercusiones y actualizaciones', editorial: 'JCE Ediciones', año: '2017', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Donghi, A. y otros (Eds.)', titulo: 'PACO', editorial: 'JVE Ediciones', año: '2016', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Donghi, A. y otros (Eds.)', titulo: 'Innovaciones de la práctica: Dispositivos clínicos en el tratamiento de las adicciones', editorial: 'JCE Ediciones', año: '2006', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Eco, U.', titulo: 'Construir al enemigo', editorial: 'Lumen', año: '2012', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Eidelberg, A., Godoy, C., Shejtman, F. y Dafunci, S. (Eds.)', titulo: 'Porciones de nada: La anorexia y la época', editorial: 'Del Bucle', año: '2009', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Moreno, M.', titulo: 'Black out', año: '2016', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Palomas, A.', titulo: 'El día que mi hermana quiso volar', año: '2024', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },
          { autor: 'Rodríguez, O.', titulo: 'Lecturas del malestar en la cultura (en A. Donghi y L. Vázquez, Eds., Adicciones: Una clínica de la cultura y su malestar, pp. 39–49)', editorial: 'JVE Ediciones', año: '2000', tipo: 'Obligatoria', unidad: 'Dispositivos ambulatorios, transferencia institucional, consumos y clínica de la época' },

          // Bibliografía obligatoria · Artículos, publicaciones y notas sobre problemáticas contemporáneas
          { autor: 'Coletti, M. y otros', titulo: 'V Encuentro Interinstitucional sobre ludopatía: Articulaciones psicoanalíticas y psiquiátricas en el abordaje de las distintas adicciones', editorial: 'Acta Académica', año: '2018', tipo: 'Obligatoria', unidad: 'Artículos, publicaciones y notas sobre problemáticas contemporáneas' },
          { autor: 'Maidana, M.', titulo: 'Doctora: mi hijo se tajea', editorial: 'Revista Anfibia', año: '2017', tipo: 'Obligatoria', unidad: 'Artículos, publicaciones y notas sobre problemáticas contemporáneas' },
          { autor: 'Maidana, M.', titulo: 'Las niñas madres', editorial: 'Revista Anfibia', año: '2018', tipo: 'Obligatoria', unidad: 'Artículos, publicaciones y notas sobre problemáticas contemporáneas' },
          { autor: 'Pavelko, G. y otros', titulo: 'Psicoanálisis, transferencia y posicionamiento comunitario', año: '2018', tipo: 'Obligatoria', unidad: 'Artículos, publicaciones y notas sobre problemáticas contemporáneas' },
          { autor: 'Revale, G.', titulo: 'La prohibición no sirve para enfrentar la ludopatía', editorial: 'Noticias de la Aldea', año: '2024', tipo: 'Obligatoria', unidad: 'Artículos, publicaciones y notas sobre problemáticas contemporáneas' },
          { autor: 'Revale, G.', titulo: '«Los más jóvenes y las personas con menor nivel socioeconómico son quienes más han sufrido el aislamiento» [Nota periodística]', editorial: 'Revista El Arcón de Clío', año: '2020', tipo: 'Obligatoria', unidad: 'Artículos, publicaciones y notas sobre problemáticas contemporáneas' },

          // Bibliografía optativa / complementaria
          { autor: 'Bourgois, P.', titulo: 'En busca de respeto', editorial: 'Siglo XXI Editores', año: '2010', tipo: 'Complementaria' },
          { autor: 'Salinger, J. D.', titulo: 'El guardián entre el centeno', año: '1951', tipo: 'Complementaria' },
          { autor: 'Thomas, A.', titulo: 'El odio que dices', año: '2017', tipo: 'Complementaria' },
          { autor: 'Duchaussois, C.', titulo: 'Flash', año: '1970', tipo: 'Complementaria' },
          { autor: 'Agassi, A.', titulo: 'Open: memorias', año: '2009', tipo: 'Complementaria' },
          { autor: 'Correa, A.', titulo: 'Somos Belén', año: '2019', tipo: 'Complementaria' },
          { autor: 'Burroughs, W. S.', titulo: 'Yonqui', año: '1953', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Clínica de Niños y Adolescentes: las Formaciones del Síntoma. (Cód. 130)
  {
    id: 'clinica-ninos-formaciones-sintoma',
    nombre: 'Clínica de Niños y Adolescentes: las Formaciones del Síntoma.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica centrada en el abordaje psicoanalítico de las infancias y adolescencias desde la enseñanza de Freud y Lacan, integrando un espacio semanal de articulación teórico-práctica en la Facultad con tutorías y rotaciones en hospitales públicos, centros de salud, dispositivos de primera infancia y fundaciones privadas. Promueve la observación clínica, la construcción escrita del caso y el estudio del síntoma en el niño, el juego, la transferencia, la pubertad, las psicosis infantiles y el autismo.',
    objetivos: [
      'Participar activamente en la experiencia clínica del tratamiento psicoanalítico con niños y adolescentes a través de la inserción en distintas instituciones asistenciales.',
      'Conocer las particularidades organizativas y de funcionamiento de las diversas instituciones públicas y privadas dedicadas a la atención infanto-juvenil.',
      'Realizar observaciones en entrevistas de orientación y admisión, seguimiento de casos, talleres, interconsultas y supervisiones, participando en grupos de reflexión sobre la práctica.',
      'Apropiarse de las herramientas conceptuales fundamentales para articular la experiencia institucional y construir por escrito el «caso clínico» con niños y adolescentes.',
      'Tomar contacto directo con el campo clínico infanto-juvenil para contar con recursos que orienten la futura elección de especialidad al egresar.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 130)',
        titular: 'Mariana Martínez Liss',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=130&anio=2026&cuatrimestre=2',
        enfoque: 'Sustentada en el marco psicoanalítico desde la enseñanza de Freud y Lacan («reinventar el psicoanálisis cada vez»), organiza su recorrido conceptual en seis unidades: clínica hospitalaria, dispositivos de orientación y admisión, entrevistas a padres, Ley Nacional de Salud Mental N° 26.657, Ley N° 26.061 y contextos de vulnerabilidad; tiempos instituyentes de la subjetividad, deseo no anónimo, función materna y paterna, metáfora paterna y tres tiempos del Edipo; estatuto del síntoma en el niño; juego y transferencia (fort-da, aparato de goce, valor diagnóstico, marcas de desamparo, interpretación y deseo del analista); adolescencia como síntoma de la pubertad; y psicosis infantil y autismo (forclusión del Nombre del Padre, retornos de goce, defensas y arreglos). La inserción institucional se desarrolla en ocho sedes públicas y privadas: Hospital General de Agudos «Dr. Teodoro Álvarez» (Equipo de Niños de 4 a 12 años, Hospital de Día «Mafalda» para niños con autismo y Equipo de Adolescencia de 13 a 15 años), Fundación Causa Clínica (orientación freudiana-lacaniana; admisiones, casuística, supervisiones y ateneos), Hospital General de Agudos «Parmenio Piñero» (Consultorios Externos infanto-juveniles hasta 16 años, programa de NNyA judicializados e interconsultas), CeSAC N° 26 (entrevistas interdisciplinarias de orientación a referentes y admisión de NNyA), CEPAPI N° 6 (Área de Educación Especial GCBA; consultorios externos de primera infancia de 45 días a 5 años en contextos de alta vulnerabilidad social), Hospital de Pediatría «Prof. Dr. Juan P. Garrahan» (Servicio de Salud Mental – Sala de Juego para niños internados y en control médico), Centro de Salud Mental N° 3 «Dr. Arturo Ameghino» (Equipo Infanto-Juvenil vespertino) y Fundación para la Familia (Boulogne, San Isidro; admisiones con padres y observaciones iniciales). Además, los estudiantes tienen la posibilidad de rotar por otras sedes para complementar su experiencia. Es una cursada cuatrimestral, presencial y obligatoria de 6 horas semanales durante 15 semanas: 2 horas de espacio de articulación teórico-práctica en la Facultad y 4 horas de tutoría y práctica clínica en la institución elegida (desde la segunda semana), combinando observaciones clínicas, grupo semanal de reflexión, confección de historias clínicas, secreto profesional y acompañamiento tutorial en la redacción de los informes y construcción del caso.',
        evaluacion: 'Promoción sin examen final. Requiere cumplir con el 75% de asistencia obligatoria y presencial tanto al espacio de tutoría y práctica en la institución (práctica clínica y grupo de reflexión) como al espacio de articulación teórico-práctica en la Facultad. Consta de tres instancias: 1) Informe parcial individual-domiciliario a mitad de cursada (entrega en semana 7 y devolución en semana 8); 2) Trabajo final individual-domiciliario de articulación teórico-clínica sobre el caso escogido y las actividades realizadas (entrega en semana 14); 3) Coloquio final en la Facultad (semana 15) sobre el informe realizado, que debe aprobarse con una calificación mínima de 7 puntos. En caso de no alcanzar 7 puntos en el coloquio, el estudiante podrá recuperar por única vez con un nuevo coloquio en el turno de exámenes inmediatamente posterior.',
        bibliografia: [
          // Bibliografía obligatoria · Unidad 1: La clínica hospitalaria, dispositivos de atención y contextos de vulnerabilidad
          { autor: 'Martínez Liss, M. y Carbón, L.', titulo: 'La ternura como contra-pedagogía del desamparo', editorial: 'Memorias del XI Congreso Internacional · Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 1: La clínica hospitalaria, dispositivos de atención y contextos de vulnerabilidad' },
          { autor: 'Martofel, M.', titulo: 'Medidas excepcionales, invenciones singulares. Una adopción a medida (en Amor y deseo: clínica y política de la diversidad en Salud Mental)', editorial: 'AASM · Serie Conexiones', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 1: La clínica hospitalaria, dispositivos de atención y contextos de vulnerabilidad' },
          { autor: 'Rubinstein, A.', titulo: 'Consulta, admisión, derivación', editorial: 'Eudeba', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 1: La clínica hospitalaria, dispositivos de atención y contextos de vulnerabilidad' },

          // Bibliografía obligatoria · Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna
          { autor: 'Freud, S.', titulo: 'Proyecto de psicología para neurólogos. Primera parte, punto 11 (Obras Completas, Vol. I, pp. 362–364)', editorial: 'Amorrortu Editores', año: '1895/1950', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },
          { autor: 'Goldenberg, M.', titulo: 'Pérdida y recuperación (en Cuadernillo N° 1)', editorial: 'Ficha de la cátedra', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },
          { autor: 'Grosso, G.', titulo: 'El niño y la función paterna: consecuencias clínicas', editorial: 'Fort-Da. Revista de Psicoanálisis con Niños, (11)', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },
          { autor: 'Grosso, G.', titulo: 'Avatares de la identificación sexual en un niño (en AA.VV., Redes y paradigmas 13, pp. 181–190)', editorial: 'Letra Viva', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro V: Las formaciones del inconsciente (Caps. IX, X y XI, pp. 165–220)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },
          { autor: 'Martínez Liss, M.', titulo: 'La función paterna y la dirección de la cura en la clínica con niños (en M. Goldenberg, Comp., La puesta en juego del síntoma)', editorial: 'Eudeba', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },
          { autor: 'Salman, S.', titulo: 'Metáfora paterna y Nombre del Padre (en M. Goldenberg y O. Delgado, Eds., El padre y la mujer, pp. 115–122)', editorial: 'Atuel', año: '1997', tipo: 'Obligatoria', unidad: 'Unidad 2: Tiempos instituyentes de la subjetividad en la infancia y función paterna' },

          // Bibliografía obligatoria · Unidad 3: El síntoma en el niño
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia. Capítulo VII (Obras Completas, Vol. XX, pp. 97–105 y 118–135)', editorial: 'Amorrortu Editores', año: '1982', tipo: 'Obligatoria', unidad: 'Unidad 3: El síntoma en el niño' },
          { autor: 'Grosso, G. y Martínez Liss, M.', titulo: 'El niño y el síntoma', editorial: 'Fort-Da. Revista de Psicoanálisis con Niños, (2)', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad 3: El síntoma en el niño' },
          { autor: 'Lacan, J.', titulo: 'Conferencia en Ginebra sobre el síntoma (en Intervenciones y textos II, pp. 115–144)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 3: El síntoma en el niño' },
          { autor: 'Lacan, J.', titulo: 'Dos notas sobre el niño (en Intervenciones y textos 2, pp. 55–57)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 3: El síntoma en el niño' },

          // Bibliografía obligatoria · Unidad 4: Juego y transferencia
          { autor: 'Freud, S.', titulo: 'El creador literario y el fantaseo (Obras Completas, Vol. IX, pp. 127–135)', editorial: 'Amorrortu Editores', año: '1907', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Freud, S.', titulo: 'Más allá del principio de placer. Capítulo II (Obras Completas, Vol. XVIII, pp. 12–17)', editorial: 'Amorrortu Editores', año: '1982', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro XI: Los cuatro conceptos fundamentales del psicoanálisis (Cap. V, pp. 61–74)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Martínez Liss, M.', titulo: 'Tiempo de jugar que es el mejor', editorial: 'Memorias del V Congreso Internacional · Facultad de Psicología, UBA', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Martínez Liss, M. y Martofel, M.', titulo: 'Neurosis de transferencia en la clínica con niños: una nueva versión', editorial: 'Memorias del VIII Congreso Internacional · Facultad de Psicología, UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Martínez Liss, M. y Martofel, M.', titulo: 'El juego en transferencia: escenario de nuevas escrituras', editorial: 'Memorias del X Congreso Internacional · Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Martínez Liss, M. y Martofel, M.', titulo: 'El desamparo en juego en la clínica con niños', editorial: 'Memorias del XIV Congreso Internacional · Facultad de Psicología, UBA', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Martínez Liss, M. y Martofel, M.', titulo: 'Clínica con niños: el dibujo, un modo de decir', editorial: 'Memorias del XV Congreso Internacional · Facultad de Psicología, UBA', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },
          { autor: 'Salman, S.', titulo: 'El juego, aparato del goce (en Psicoanálisis con niños. Los fundamentos de la práctica, pp. 165–174)', editorial: 'Grama', año: '2004', tipo: 'Obligatoria', unidad: 'Unidad 4: Juego y transferencia' },

          // Bibliografía obligatoria · Unidad 5: Adolescencia
          { autor: 'Freud, S.', titulo: 'La metamorfosis de la pubertad. Tres ensayos de teoría sexual (Obras Completas, Vol. VII, pp. 189–222)', editorial: 'Amorrortu Editores', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad 5: Adolescencia' },
          { autor: 'Lacan, J.', titulo: 'El despertar de la primavera (en Intervenciones y textos II, pp. 109–113)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Unidad 5: Adolescencia' },
          { autor: 'Stevens, A.', titulo: 'Adolescencia, síntoma de la pubertad', editorial: 'Fort-Da. Revista de Psicoanálisis con Niños, (13)', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 5: Adolescencia' },

          // Bibliografía obligatoria · Unidad 6: Psicosis infantil y autismo
          { autor: 'Grosso, G. y Martínez Liss, M.', titulo: '¿Qué trabajo para el autista?', editorial: 'Fort-Da. Revista de Psicoanálisis con Niños, (3)', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad 6: Psicosis infantil y autismo' },
          { autor: 'Grosso, G.', titulo: 'Un trabajo de anudamiento: D, el hincha de Boca (en M. Goldenberg, Comp., La puesta en juego del síntoma: Clínica con niños y adolescentes)', editorial: 'Eudeba', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 6: Psicosis infantil y autismo' },
          { autor: 'Laurent, E.', titulo: 'Apartado «Psicosis»: 2. La psicosis en el niño en la enseñanza de Lacan; 3. Reflexiones sobre el autismo (en ¿Hay un final de análisis para los niños?, pp. 83–166)', editorial: 'Eolia · Colección Diva', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 6: Psicosis infantil y autismo' },

          // Bibliografía complementaria destacada
          { autor: 'Bassols, M.', titulo: 'El malestar en niños y adolescentes', editorial: 'Cuadernos Europeos de Psicoanálisis del País Vasco, (5)', año: '2005', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Conferencias de introducción al psicoanálisis. Conferencia N° 27: La transferencia (Obras Completas, Vol. XVI, pp. 392–407)', editorial: 'Amorrortu Editores', año: '1982', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Alocución sobre las psicosis en el niño (en Otros Escritos, pp. 381–392)', editorial: 'Paidós', año: '2012', tipo: 'Complementaria' },
          { autor: 'Laurent, E.', titulo: 'La batalla del autismo (Cap. 4, pp. 79–104)', editorial: 'Grama', año: '2013', tipo: 'Complementaria' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley Nacional de Salud Mental N° 26.657', editorial: 'InfoLEG', año: '2010', tipo: 'Complementaria' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley de Protección Integral de los Derechos de las Niñas, Niños y Adolescentes N° 26.061', editorial: 'InfoLEG', año: '2005', tipo: 'Complementaria' },
          { autor: 'Miller, J.-A.', titulo: 'El niño: entre la mujer y la madre (en J.-A. Miller, Ed., Carretel, pp. 9–15)', editorial: 'Red Cereda', tipo: 'Complementaria' },
          { autor: 'Salman, S.', titulo: 'La interpretación en la clínica con niños (en Cuadernillo N° 1)', editorial: 'Ficha de la cátedra', año: '1999', tipo: 'Complementaria' },
          { autor: 'Torregiani, M., Bianco, M., Ortiz, R., Medina, A. y Maccario, B.', titulo: 'Conclusiones de una investigación sobre obstáculos en la clínica del abuso sexual intrafamiliar contra niños, niñas y adolescentes', editorial: 'Memorias del XVI Congreso Internacional · Facultad de Psicología, UBA', año: '2024', tipo: 'Complementaria' }
        ]
      }
    ]
  },
  // Hospital de Niños Dr. R. Gutiérrez (Cód. 135)
  {
    id: 'hospital-ninos-gutierrez',
    nombre: 'Hospital de Niños Dr. R. Gutiérrez',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica con marco psicoanalítico que inserta a estudiantes de grado en el Hospital de Niños Dr. Ricardo Gutiérrez, hospital público pediátrico de alta complejidad con histórica tradición en interconsulta médico-psicológica y formación de residentes y concurrentes. Permite aproximarse de manera progresiva a la complejidad de la clínica con niños, púberes, adolescentes y sus familias en el cruce entre el discurso médico y el psicoanálisis, abarcando dispositivos de pediatría, interconsulta, juego terapéutico, guardia e internación en salud mental.',
    objetivos: [
      'Conocer y reflexionar sobre el espacio institucional del hospital general de niños como ámbito de inserción profesional del psicólogo clínico y sobre las condiciones históricas, culturales y sociales que lo atraviesan.',
      'Desarrollar habilidades propias de la función profesional del psicólogo frente a los diversos modos en que se articulan las demandas de médicos, padres, niños, púberes y adolescentes en la consulta hospitalaria.',
      'Realizar una lectura clínica de la escena en la que el estudiante se incluye durante la práctica, considerando los efectos de su presencia, los principios de neutralidad, abstinencia y secreto profesional y el valor clínico de la escritura.',
      'Identificar y analizar la especificidad y función del dispositivo de interconsulta médico-psicológica en la práctica del psicoanalista entre médicos.',
      'Reconocer el estatuto del juego como marco ficcional en la clínica con niños y reflexionar acerca del lugar del niño, del analista y de las intervenciones en dispositivos clásicos y no clásicos.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 135)',
        titular: 'Andrea Fränkel',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=135&anio=2026&cuatrimestre=2',
        enfoque: 'Sustentada en un marco conceptual psicoanalítico, esta práctica —en funcionamiento desde 1992 a partir del convenio firmado en diciembre de 1991 entre el hospital y la Facultad, gestionado por la Lic. Marta Ainsztein— se desarrolla íntegramente en el Hospital de Niños «Dr. Ricardo Gutiérrez» (Gallo 1330, CABA), hospital-escuela de alta complejidad donde funcionó la primera Residencia para psicólogos clínicos del país y pionero en interconsulta médico-psicológica desde los años 50 con el Dr. Florencio Escardó. Tanto la coordinadora docente como los docentes tutores pertenecen a la institución y articulan los once ejes temáticos del programa: historia del hospital, psicoanálisis y pediatría, consulta pediátrica («al menos tres»), internación pediátrica y duelo, el juego como marco ficcional, clínica con púberes y adolescentes, organización de la Unidad de Salud Mental, interconsulta y sala de juegos terapéutica, guardia interdisciplinaria y urgencia subjetiva («riesgo cierto e inminente»), internación en salud mental en sala de clínica general bajo la Ley 26.657, y formación en el hospital público (residencias, concurrencias, ateneos y supervisiones). La cursada cuatrimestral exige 6 horas semanales distribuidas en tres instancias obligatorias: 2 horas de práctica en uno o dos servicios del hospital (recorrida inicial en semana 1; inserción en Pediatría de semanas 2 a 7 en Guardia General, Consultorios Externos Pediátricos, Nutrición, Niños Sanos, pase clínico en unidades de internación, Hospital de Día Polivalente o Prequirúrgico; y continuidad en Pediatría o inclusión en la Unidad de Salud Mental de semanas 8 a 15 en Sala de Juegos, Interconsulta, Admisiones, Internación, Hospital de Día y supervisiones de equipo), 2 horas de reunión grupal de discusión y supervisión con docente tutor (con confección y lectura de informes escritos quincenales) y 2 horas de encuentro general de articulación teórico-práctica coordinado por la coordinadora docente (con ponencias de profesionales del hospital, conferencias sobre ética de la atención en la línea del Dr. Gianantonio, ateneos, ejercicios clínicos, revisión de dispositivos y aspectos legales, historia clínica y secreto profesional).',
        evaluacion: 'Promoción sin examen final. Requiere 75% de asistencia a las actividades obligatorias y obtener una calificación mínima de 7 (siete) puntos en cada una de las instancias evaluativas: 1) Trabajo escrito parcial (semana 9), en el cual el estudiante toma un tema significativo de su experiencia hospitalaria incluyendo las escenas que lo sostienen y realiza una articulación teórico-clínica; 2) Trabajo escrito final (semana 13) de articulación teórico-clínica como testimonio del pasaje por la práctica profesional; y 3) Coloquio final (semana 15). Durante el desarrollo también se confeccionan informes escritos quincenales trabajados con el docente tutor. Cada una de las instancias podrá tener su respectivo recuperatorio.',
        bibliografia: [
          // Bibliografía obligatoria
          { autor: 'Ariès, P.', titulo: 'Breve contribución a la historia de los juegos (en El niño y la vida familiar en el antiguo régimen, pp. 93–142)', editorial: 'Taurus', año: '1980', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Ariès, P.', titulo: 'El descubrimiento de la infancia (en El niño y la vida familiar en el antiguo régimen, pp. 57–92)', editorial: 'Taurus', año: '1980', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Ariès, P.', titulo: 'Prólogo a la nueva edición francesa (en El niño y la vida familiar en el antiguo régimen, pp. 9–56)', editorial: 'Taurus', año: '1980', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Benenati, M.', titulo: '¿Por qué jugamos con los niños, aun cuando están enfermos?', editorial: 'En el Margen', año: '2025', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Esculapio', titulo: 'Consejos de Esculapio', editorial: 'Ficha de la Cátedra', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Foucault, M.', titulo: 'La incorporación del hospital a la tecnología moderna (en La vida de los hombres infames, pp. 153–173)', editorial: 'La Piqueta', año: '1990', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'Personajes psicopáticos en el escenario (Obras Completas, Vol. VII, pp. 273–282)', editorial: 'Amorrortu Editores', año: '1905', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'El creador literario y el fantaseo (Obras Completas, Vol. IX, pp. 123–135)', editorial: 'Amorrortu Editores', año: '1907', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'Consejos al médico sobre el tratamiento psicoanalítico (Obras Completas, Vol. XII, pp. 107–120)', editorial: 'Amorrortu Editores', año: '1912', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'Introducción del narcisismo (Obras Completas, Vol. XIV, pp. 65–98)', editorial: 'Amorrortu Editores', año: '1914', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'De guerra y muerte. Temas de actualidad (Obras Completas, Vol. XIV, pp. 273–304)', editorial: 'Amorrortu Editores', año: '1915', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'La transitoriedad (Obras Completas, Vol. XIV, pp. 305–311)', editorial: 'Amorrortu Editores', año: '1916', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'Más allá del principio de placer (Obras Completas, Vol. XVIII, pp. 1–62)', editorial: 'Amorrortu Editores', año: '1920', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: 'El humor (Obras Completas, Vol. XXI, pp. 153–162)', editorial: 'Amorrortu Editores', año: '1927', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Freud, S.', titulo: '34° Conferencia. Esclarecimientos, aplicaciones, orientaciones (Obras Completas, Vol. XXII, pp. 126–145)', editorial: 'Amorrortu Editores', año: '1933', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Fukelman, J.', titulo: 'El niño y el psicoanálisis (pp. 190–191)', editorial: 'Vertex. Revista Argentina de Psiquiatría, 5', año: '1991', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Fukelman, J.', titulo: 'Transferencia y juego (Teórico dictado en la Cátedra Hospital de Niños Dr. Ricardo Gutiérrez)', editorial: 'Facultad de Psicología, UBA', año: '1993', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Fukelman, J.', titulo: 'Metamorfeo I (en Resonancias de una transmisión, pp. 77–87)', editorial: 'Ediciones del Dock', año: '2016', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Fukelman, J.', titulo: 'Metamorfeo II (en Resonancias de una transmisión, pp. 103–114)', editorial: 'Ediciones del Dock', año: '2016', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Gamsie, S.', titulo: 'El cuerpo en juego (en La interconsulta: Una práctica del malestar, pp. 37–44)', editorial: 'Ediciones del Seminario', año: '2009', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Gamsie, S.', titulo: 'Responsabilidad e interconsulta (en La interconsulta: Una práctica del malestar, pp. 78–81)', editorial: 'Ediciones del Seminario', año: '2009', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Gamsie, S., Lacombe, E. y Ongaro, L.', titulo: 'Las paredes de la enfermedad (pp. 78–81)', editorial: 'Psicoanálisis y el Hospital, 1', año: '1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Garaventa, V.', titulo: 'La urgencia ante la muerte en un hospital general de niños (pp. 48–51)', editorial: 'Psicoanálisis y el Hospital, 7', año: '1998', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Garaventa, V.', titulo: 'Pubertad: despertar, dolor, duelo (pp. 133–136)', editorial: 'Psicoanálisis y el Hospital, 43', año: '2013', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Garaventa, V.', titulo: 'La urgencia de los púberes (pp. 145–149)', editorial: 'Psicoanálisis y el Hospital, 50', año: '2016', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Garaventa, V.', titulo: 'Al amparo de la ficción: respuesta po/ética de la praxis del psicoanálisis', editorial: 'En el Margen. Revista de Psicoanálisis y Cultura', año: '2023', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Illich, I.', titulo: 'Matar el dolor (en Némesis médica, pp. 179–207)', editorial: 'Joaquín Mortiz', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Hipócrates', titulo: 'Juramento de Hipócrates', editorial: 'Ficha de la Cátedra', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Lacan, J.', titulo: 'Psicoanálisis y medicina (en Intervenciones y textos 1, pp. 86–99)', editorial: 'Manantial', año: '1988', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.657: Ley Nacional de Salud Mental. Derecho a la protección de la salud mental', editorial: 'Boletín Oficial', año: '2010', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Maimónides', titulo: 'Plegaria de Maimónides', editorial: 'Ficha de la Cátedra', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Raimbault, G.', titulo: 'El psicoanalista entre médicos (en El psicoanálisis y las fronteras de la medicina, pp. 23–45)', editorial: 'Ariel', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Raimbault, G.', titulo: 'Prefacio (en El psicoanálisis y las fronteras de la medicina, pp. 7–19)', editorial: 'Ariel', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Winnicott, D. W.', titulo: 'Consultas en el departamento infantil (en Escritos de pediatría y psicoanálisis, pp. 103–122)', editorial: 'Lumen', año: '1958', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Winnicott, D. W.', titulo: 'La observación del niño en situación fija (en Escritos de pediatría y psicoanálisis, pp. 79–102)', editorial: 'Lumen', año: '1958', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },
          { autor: 'Winnicott, D. W.', titulo: 'El valor de la consulta terapéutica (en Exploraciones psicoanalíticas II, pp. 44–50)', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Psicoanálisis, pediatría, interconsulta y clínica hospitalaria con niños y adolescentes' },

          // Bibliografía complementaria destacada
          { autor: 'Winnicott, D. W.', titulo: 'Realidad y juego', editorial: 'Gedisa', año: '1971', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Dos notas sobre el niño (en Intervenciones y textos II, pp. 55–57)', editorial: 'Manantial', año: '1988', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Duelo y melancolía (Obras Completas, Vol. XIV, pp. 235–254)', editorial: 'Amorrortu Editores', año: '1917', tipo: 'Complementaria' },
          { autor: 'Escardó, F.', titulo: 'Carta abierta a los pacientes', editorial: 'Fundasap Editora', año: '1972/2004', tipo: 'Complementaria' },
          { autor: 'Gianantonio, C.', titulo: 'Los niños con enfermedad mortal, la familia, el paciente, el pediatra (pp. 12–16)', editorial: 'Archivos Argentinos de Pediatría, 82', año: '1984', tipo: 'Complementaria' },
          { autor: 'De Gainza, P. y Lares, M.', titulo: 'Conversaciones con Jorge Fukelman: Psicoanálisis, juego e infancia', editorial: 'Lumen', año: '2011', tipo: 'Complementaria' },
          { autor: 'Ulloa, F.', titulo: 'Novela clínica psicoanalítica', editorial: 'Paidós', año: '1995', tipo: 'Complementaria' },
          { autor: 'Mannoni, M.', titulo: 'La institución como refugio contra la angustia (en El psiquiatra, su loco y el psicoanálisis, pp. 121–151)', editorial: 'Siglo XXI', año: '1971', tipo: 'Complementaria' },
          { autor: 'Foucault, M.', titulo: 'Ver, saber (en El nacimiento de la clínica, pp. 154–176)', editorial: 'Siglo XXI', año: '1987', tipo: 'Complementaria' },
          { autor: 'Agamben, G.', titulo: 'Ensayo sobre la destrucción de la experiencia (en Infancia e historia, pp. 5–91)', editorial: 'Adriana Hidalgo', año: '2007', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Clínica de las Adicciones: Abordaje Interdisciplinario. (Cód. 138)
  {
    id: 'clinica-adicciones-interdisciplinario',
    nombre: 'Clínica de las Adicciones: Abordaje Interdisciplinario.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica orientada al abordaje interdisciplinario del Problema del Uso Indebido de Drogas (PUID) y los consumos problemáticos en adolescentes y adultos, comprendidos como una psicopatología social multifactorial que excede la mirada monodisciplinaria. Articula conceptualización psicoanalítica, nosología y semiología de las sustancias adictógenas con la observación institucional en hospitales generales, comunidades terapéuticas, fundaciones y dispositivos residenciales.',
    objetivos: [
      'Transitar una experiencia directa e integral de práctica institucional que permita articular, poner a prueba y profundizar los conceptos teóricos pertinentes al Problema del Uso Indebido de Drogas (PUID).',
      'Conocer el funcionamiento de instituciones asistenciales públicas y privadas (hospitales generales, comunidades terapéuticas, fundaciones, organismos estatales y dispositivos residenciales) dedicadas a la prevención, tratamiento y reinserción social en adicciones.',
      'Comprender el rol profesional del psicólogo en el ámbito institucional vinculado a las toxicomanías y desarrollar articulaciones teórico-clínicas a partir de casos observados.',
      'Observar e integrar los aportes de profesionales de otras disciplinas —psiquiatría, clínica médica, trabajo social y operadores terapéuticos— mediante la asistencia a reuniones multidisciplinarias y la observación directa de su labor.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 138)',
        titular: 'Gustavo Fernando Torres',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=138&anio=2026&cuatrimestre=2',
        enfoque: 'Desde una perspectiva clínica psicoanalítica articulada con un abordaje inter y multidisciplinario, trabaja el Problema del Uso Indebido de Drogas (PUID) en cuatro ejes temáticos: el PUID como fenómeno social (sociedad, familia y sujeto); conceptos psicoanalíticos y metapsicología (uso, abuso, dependencia, compulsión a la repetición, pulsión, abstinencia, tolerancia, principios de placer-displacer y realidad, aparato psíquico, procesos identificatorios y sexualidad); nosología y semiología de las sustancias adictógenas (alcohol, cocaína, anfetaminas, marihuana, LSD, psicofármacos y automedicación); y clínica de las adicciones (síntoma, estructuras clínicas —neurosis, perversión y psicosis— y patología dual). Los estudiantes participan como observadores no participantes y en forma rotativa en una de ocho instituciones sede: Hospital General de Agudos Dr. T. Álvarez (Dr. J. F. Aranguren 2701, CABA; Grupo de Trabajo de Adicciones), Fundación Santa Catalina (Callao 433, CABA; programa psico-asistencial ambulatorio), Comunidad Terapéutica «Por decir» (Cnel. Pringles 1609, Ituzaingó; internación, hospital de día y ambulatorio), SEDRONAR (Sarmiento 546, CABA; consultorios externos, orientación, tratamiento y área de familia), Asociación Civil Alas de Libertad (Sarrachaga 4364, CABA; hospital de día), Fundación Convivir (Gallo 950, CABA; ambulatorio), Hospital General de Agudos Dr. D. Vélez Sarsfield (Pedro Calderón de la Barca 1550, CABA; psicoterapia individual en adicciones) y Centro de Inclusión Social (CIS) Garay (Av. Garay 1450, Constitución, CABA; dispositivo residencial de alta criticidad para hombres adultos en situación de calle y vulnerabilidad social). La carga horaria semanal es de 5 horas y media: 4 horas de articulación teórico-práctica en la institución elegida (lectura y confección de historias clínicas, lectura y escucha de testimonios de pacientes, observación de entrevistas de admisión, vinculares, familiares, multifamiliares y grupos terapéuticos o de reflexión, más espacio semanal de reflexión y ateneo bajo tutoría) y 1 hora y media de transmisión de conceptos teóricos en la sede Hipólito Yrigoyen de la Facultad. Culmina con un Ateneo de cierre y coloquio donde se exponen las experiencias institucionales y conclusiones clínicas.',
        evaluacion: 'Promoción sin examen final. Los requisitos mínimos de aprobación son: a) 75% de asistencia a las actividades programadas; b) entrega de crónica semanal de los casos vistos; c) evaluación parcial al promediar el cuatrimestre a través de la articulación teórico-práctica de los casos observados; y d) informe escrito individual que deberá defenderse en una instancia de coloquio final. Se exige una calificación mínima de 7 (siete) puntos en cada evaluación, con derecho a una instancia de recuperatorio en caso de no alcanzar dicha calificación.',
        bibliografia: [
          // Bibliografía obligatoria
          { autor: 'Blos, P.', titulo: 'El carácter en la adolescencia (en La transición adolescente)', editorial: 'Amorrortu Editores', año: '1989', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Bulacio, B.', titulo: 'Algunos aportes de la experiencia al tratamiento y a la psicopatología de la drogadicción (en De la drogadicción)', editorial: 'Paidós', año: '1986', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Bulacio, B.', titulo: 'Sobre las drogas (en De la drogadicción)', editorial: 'Paidós', año: '1986', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Bulacio, B.', titulo: 'Estudio sobre la drogadicción', editorial: 'Lugar Editorial', año: '1988', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Calabrese, S.', titulo: 'La familia y la ley (en Drogadicción y educación)', editorial: 'Tekné', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Ehrenberg, A.', titulo: 'Los controles de la toxicomanía (en Individuos bajo influencia)', editorial: 'Nueva Visión', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Farías, A. y Anghileri, A.', titulo: 'Otra vez mamá (en Adicción, institución y clínica)', editorial: 'Abal Editorial', año: '1986', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Freud, S.', titulo: 'Carácter y erotismo anal', editorial: 'Amorrortu Editores', año: '1908', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Freud, S.', titulo: 'Introducción del narcisismo', editorial: 'Amorrortu Editores', año: '1914', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Freud, S.', titulo: 'Duelo y melancolía', editorial: 'Amorrortu Editores', año: '1915', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Freud, S.', titulo: 'Neurosis y psicosis', editorial: 'Amorrortu Editores', año: '1924', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia', editorial: 'Amorrortu Editores', año: '1926', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Kalina, E. y Kovadloff, M.', titulo: 'La máscara del miedo', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Maldavsky, D.', titulo: 'Cap. IV: Sobre las combinatorias defensivas y la regresión del Yo (en Estudios sobre drogadicción)', editorial: 'Lugar Editorial', año: '1988', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Materazzi, M. A.', titulo: 'Psicodinamismo del grupo familiar en la drogadependencia (en Drogadependencia)', editorial: 'Paidós', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Moise, C.', titulo: 'La producción subjetiva (en Prevención y psicoanálisis)', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Olievenstein, C.', titulo: 'Una interrogación sobre la dependencia (en La toxicomanía: sujeto, objeto y contexto)', editorial: 'Paidós', año: '1990', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Olievenstein, C.', titulo: 'Prevención y asistencia a los toxicómanos: una ética para la toxicomanía perversa (en La toxicomanía: sujeto, objeto y contexto)', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Le Poulichet, S.', titulo: 'De un imposible tratamiento de la toxicomanía a la elaboración de la transferencia (en Toxicomanía y psicoanálisis)', editorial: 'Amorrortu Editores', año: '1991', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Le Poulichet, S.', titulo: 'La narcosis del deseo (en Toxicomanía y psicoanálisis)', editorial: 'Amorrortu Editores', año: '1991', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Vera Ocampo, E.', titulo: 'Aproximación psicoanalítica a la toxicomanía (en Droga, psicoanálisis y toxicomanía)', editorial: 'Paidós', año: '1981', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' },
          { autor: 'Vera Ocampo, E.', titulo: 'Psicoanálisis y toxicomanía', editorial: 'Paidós', año: '1988', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Metapsicología, psicopatología y clínica interdisciplinaria de las adicciones' }
        ]
      }
    ]
  },

  // Clínica con Púberes y Adolescentes en el Hospital (Cód. 161)
  {
    id: 'clinica-puberes-adolescentes-hospital',
    nombre: 'Clínica con Púberes y Adolescentes en el Hospital',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica con marco psicoanalítico dedicada al entrenamiento clínico supervisado en la dirección de la cura con púberes, adolescentes y sus familias en hospitales generales y monovalentes, centros asistenciales y ONG. Aborda las presentaciones actuales del padecimiento juvenil —urgencias, actuaciones, violencia, marginalidad, trastornos alimentarios, fenómenos psicosomáticos, psicosis y abuso sexual infantil— en articulación con los discursos jurídico, médico y educativo.',
    objetivos: [
      'Adquirir conocimientos sobre las especificidades del tratamiento psicológico con púberes y adolescentes y desarrollar herramientas teórico-clínicas asociadas a la dirección de la cura.',
      'Entrenarse en la práctica clínica supervisada mediante co-admisiones, lectura de historias clínicas y participación en dispositivos institucionales de atención juvenil.',
      'Capacitarse en el diagnóstico diferencial, la dirección de la cura y las intervenciones frente a distintos cuadros psicopatológicos de púberes y adolescentes (acting out, pasaje al acto, anorexia, fenómenos psicosomáticos, psicosis y abuso sexual infantil).',
      'Comprender las particularidades clínicas de la dirección de la cura con pacientes púberes y adolescentes en el marco de instituciones asistenciales públicas y privadas.',
      'Vincular el quehacer del psicólogo con los discursos jurídico, médico y educativo que atraviesan la clínica contemporánea con adolescentes.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 161)',
        titular: 'Marcela Victoria Reyes',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=161&anio=2026&cuatrimestre=2',
        enfoque: 'Sostenida en un marco conceptual psicoanalítico —articulando a Freud y Lacan con las investigaciones clínicas de las Dras. Liliana Szapiro y Marcela Reyes sobre fenómenos psicosomáticos, lábil inscripción en el Otro y abuso sexual infantil—, organiza sus contenidos en diez unidades temáticas: entrevistas preliminares y gratuidad, pubertad y adolescencia, función paterna y ritos de iniciación, alienación y separación, acting out y pasaje al acto, violencia y marginalidad, anorexia y bulimia, fenómenos psicosomáticos, psicosis y diagnóstico diferencial, y abuso sexual infantil (Ley de Protección Integral de NNyA y Ley 114). Ofrece inserción en grupos pequeños en siete instituciones: Hospital Central de San Isidro «Dr. Melchor Ángel Posse» (Av. Santa Fe 431, San Isidro; equipo de púberes y adolescentes y presentación optativa de enfermos psicóticos), Institución Fernando Ulloa (Pueyrredón 515, 1° B, CABA; equipo de adolescentes), Asociación Civil Proyecto Asistir (Juramento 2715 PB B, CABA; pacientes en grave vulnerabilidad derivados por las Defensorías del Consejo de los Derechos de NNyA), Hospital Municipal de Vicente López «Prof. Dr. Bernardo A. Houssay» (Hipólito Yrigoyen 1757, Florida; admisiones, orientación a padres y equipo interdisciplinario AFARI), Hospital Nacional Prof. A. Posadas (Av. Presidente Arturo U. Illia s/n y Marconi, El Palomar; Servicio de Adolescencia y grupos de reflexión), Hospital de Emergencias Psiquiátricas Torcuato de Alvear (Warnes 2630, CABA; admisiones, seguimiento e interconsultas en sala) y Hospital Interdisciplinario Psicoasistencial José T. Borda (Ramón Carrillo 375, CABA; consultorios externos y hospital de día de adolescencia). La cursada cuatrimestral exige 6 horas cátedra semanales obligatorias: 4 horas de práctica en terreno (co-admisiones junto a tutores con registro y discusión posterior, evaluación diagnóstica diferencial, confección de historias clínicas, análisis de tratamientos psicofarmacológicos, interconsulta, internación, ateneos clínicos y participación en equipos interdisciplinarios con hebiatras y obstetras, más actividades optativas de guardia de emergencias y presentación de enfermos) y 2 horas semanales de Espacio de Articulación Teórico-Clínico, bajo estricto compromiso de confidencialidad. En el cierre, los terapeutas tratantes exponen la evolución de los pacientes admitidos y los tutores guían con pre-entregas la redacción de la monografía final.',
        evaluacion: 'Promoción sin examen final. Exige cumplir con 6 horas cátedra semanales obligatorias (4 horas de práctica en terreno y 2 horas de Espacio de Articulación Teórico-Práctico), 75% de asistencia a las actividades obligatorias y obtener un mínimo de 7 (siete) puntos en cada instancia: 1) Evaluación parcial (semana 8): breve informe escrito de articulación teórico-clínica; 2) Trabajo integrador final (semana 13): monografía que articule observaciones, prácticas supervisadas y participación institucional con sus fundamentos teóricos, elaborada con asesoramiento de un tutor; y 3) Coloquio final de defensa del trabajo integrador (última semana del cuatrimestre). La evaluación parcial, el trabajo final y el coloquio tienen sus correspondientes recuperatorios para quienes obtengan menos de 7 puntos o no puedan realizarlos en fecha. La calificación final se obtiene promediando las evaluaciones, el trabajo integrador final y el coloquio.',
        bibliografia: [
          // Bibliografía obligatoria · Unidad Temática I: Entrevistas Preliminares
          { autor: 'Freud, S.', titulo: 'Consejos al médico en el tratamiento psicoanalítico (Obras Completas, Tomo II)', editorial: 'Nueva Visión', año: '1912', tipo: 'Obligatoria', unidad: 'Unidad Temática I: Entrevistas Preliminares' },
          { autor: 'Szapiro, L.', titulo: 'Inicio de la transferencia y dirección de la cura', editorial: 'Ficha de Cátedra', tipo: 'Obligatoria', unidad: 'Unidad Temática I: Entrevistas Preliminares' },
          { autor: 'Szapiro, L.', titulo: 'Texto del caso «Juzgado por mala praxis»', editorial: 'Ficha de Cátedra', tipo: 'Obligatoria', unidad: 'Unidad Temática I: Entrevistas Preliminares' },
          { autor: 'Szapiro, L.', titulo: 'Acerca de la cuestión del pago en el análisis (en El dinero en la cura, pp. 24–26)', tipo: 'Obligatoria', unidad: 'Unidad Temática I: Entrevistas Preliminares' },

          // Bibliografía obligatoria · Unidad Temática II: Pubertad y Adolescencia
          { autor: 'Freud, S.', titulo: 'Tres ensayos para una teoría sexual (Obras Completas, Tomo II)', editorial: 'Nueva Visión', año: '1905', tipo: 'Obligatoria', unidad: 'Unidad Temática II: Pubertad y Adolescencia' },
          { autor: 'Freud, S.', titulo: 'Sobre la psicogénesis de un caso de homosexualidad femenina (Obras Completas, Tomo III)', editorial: 'Nueva Visión', año: '1920', tipo: 'Obligatoria', unidad: 'Unidad Temática II: Pubertad y Adolescencia' },
          { autor: 'Freud, S.', titulo: 'La disolución del complejo de Edipo (Obras Completas, Tomo III)', editorial: 'Nueva Visión', año: '1924', tipo: 'Obligatoria', unidad: 'Unidad Temática II: Pubertad y Adolescencia' },
          { autor: 'Szapiro, L.', titulo: 'Algunas reflexiones en relación a algunas intervenciones en la clínica con púberes y adolescentes (en Resonancias de la interpretación en Psicoanálisis con niños)', editorial: 'Centro Pequeño Hans / Atuel', año: '1996', tipo: 'Obligatoria', unidad: 'Unidad Temática II: Pubertad y Adolescencia' },
          { autor: 'Szapiro, L.', titulo: 'La adolescencia en Freud y Lacan y más allá...', editorial: 'Revista Teoría y Testimonios 4 · Grama', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad Temática II: Pubertad y Adolescencia' },

          // Bibliografía obligatoria · Unidad Temática III: Función Paterna
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 5: Las formaciones del inconsciente (Clases IX, X y XI)', editorial: 'Paidós', año: '1957-1958', tipo: 'Obligatoria', unidad: 'Unidad Temática III: Función Paterna' },
          { autor: 'Szapiro, L.', titulo: 'Ritos de iniciación y Nombre del Padre (en Elementos para una teoría y clínica del fenómeno psicosomático)', editorial: 'Grama', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad Temática III: Función Paterna' },

          // Bibliografía obligatoria · Unidad Temática IV: Las Operaciones de Causación del Sujeto. Alienación y Separación
          { autor: 'Lacan, J.', titulo: 'Posición del inconsciente (en Escritos, Tomo 2)', editorial: 'Siglo XXI', año: '1991', tipo: 'Obligatoria', unidad: 'Unidad Temática IV: Las Operaciones de Causación del Sujeto. Alienación y Separación' },
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 11: Los cuatro conceptos fundamentales del psicoanálisis (Clases XVI y XVII)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Unidad Temática IV: Las Operaciones de Causación del Sujeto. Alienación y Separación' },
          { autor: 'Szapiro, L.', titulo: 'Caso Carlos (en Infortunios del acto analítico)', editorial: 'Atuel', año: '1992', tipo: 'Obligatoria', unidad: 'Unidad Temática IV: Las Operaciones de Causación del Sujeto. Alienación y Separación' },
          { autor: 'Szapiro, L.', titulo: 'Inicio, transferencia y dirección de la cura', editorial: 'Ficha de Cátedra', tipo: 'Obligatoria', unidad: 'Unidad Temática IV: Las Operaciones de Causación del Sujeto. Alienación y Separación' },
          { autor: 'Szapiro, L.', titulo: 'Precisiones de orientación conceptual', editorial: 'Ficha de Cátedra', año: '2001', tipo: 'Obligatoria', unidad: 'Unidad Temática IV: Las Operaciones de Causación del Sujeto. Alienación y Separación' },

          // Bibliografía obligatoria · Unidad Temática V: Acting Out y Pasaje al Acto
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 10: La angustia (Capítulos VIII y IX)', editorial: 'Paidós', año: '1962-1963', tipo: 'Obligatoria', unidad: 'Unidad Temática V: Acting Out y Pasaje al Acto' },
          { autor: 'Szapiro, L.', titulo: 'Cuando dejó de robar (en Teorías y testimonios, Vol. 1: De una lábil inscripción en el Otro)', editorial: 'Grama', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad Temática V: Acting Out y Pasaje al Acto' },
          { autor: 'Szapiro, L.', titulo: 'Acting Out', editorial: 'Ficha de Cátedra', tipo: 'Obligatoria', unidad: 'Unidad Temática V: Acting Out y Pasaje al Acto' },
          { autor: 'Muñoz, P.', titulo: 'Pasaje al acto y adolescencia: el caso de la joven homosexual de Freud (en Teorías y testimonios, Vol. 4: Adolescencia y pasaje al acto, pp. 27–43)', editorial: 'Fundación Proyecto Asistir / Grama Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad Temática V: Acting Out y Pasaje al Acto' },
          { autor: 'Reyes, M.', titulo: 'De la segregación. Acerca de un caso de intento de suicidio (en Teorías y testimonios, Vol. 4: Adolescencia y pasaje al acto, pp. 82–88)', editorial: 'Fundación Proyecto Asistir / Grama Ediciones', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad Temática V: Acting Out y Pasaje al Acto' },

          // Bibliografía obligatoria · Unidad Temática VI: Adolescencia, Violencia y Marginalidad. Psicoanálisis e Institución
          { autor: 'Rodríguez, L.', titulo: 'De la repetición de un destino mortífero (en Teoría y testimonios, Vol. 1: De una lábil inscripción en el Otro)', editorial: 'Grama', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad Temática VI: Adolescencia, Violencia y Marginalidad. Psicoanálisis e Institución' },
          { autor: 'Szapiro, L.', titulo: 'De los sujetos que han sido lábilmente alojados en el Deseo del Otro (en Teoría y testimonios, Vol. 1: De una lábil inscripción en el Otro)', editorial: 'Grama', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad Temática VI: Adolescencia, Violencia y Marginalidad. Psicoanálisis e Institución' },
          { autor: 'Szapiro, L.', titulo: 'Efectos segregativos. Respuestas subjetivas. Cómo podemos intervenir a partir de nuestra escucha psicoanalítica (en Teoría y testimonios, Vol. 2: De la segregación. Intervenciones psicoanalíticas y legales con jóvenes marginados)', editorial: 'Grama', año: '2014', tipo: 'Obligatoria', unidad: 'Unidad Temática VI: Adolescencia, Violencia y Marginalidad. Psicoanálisis e Institución' },

          // Bibliografía obligatoria · Unidad Temática VII: La Cuestión de la Anorexia
          { autor: 'Szapiro, L.', titulo: 'De la cuestión de la anorexia (en Estudios de Anorexia)', editorial: 'Atuel', año: '2000', tipo: 'Obligatoria', unidad: 'Unidad Temática VII: La Cuestión de la Anorexia' },
          { autor: 'Szapiro, L.', titulo: 'Pubertad. Tiempo de reescritura (en Psicoanálisis con niños y adolescentes)', editorial: 'Centro Pequeño Hans / Grama', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad Temática VII: La Cuestión de la Anorexia' },
          { autor: 'Szapiro, L.', titulo: 'Acerca de Nilda y su sufrir', editorial: 'Ficha de Cátedra', tipo: 'Obligatoria', unidad: 'Unidad Temática VII: La Cuestión de la Anorexia' },

          // Bibliografía obligatoria · Unidad Temática VIII: La Cuestión de la Psicosomática
          { autor: 'Szapiro, L.', titulo: 'Elementos para una teoría y clínica del fenómeno psicosomático', editorial: 'Grama Ediciones', año: '2011', tipo: 'Obligatoria', unidad: 'Unidad Temática VIII: La Cuestión de la Psicosomática' },
          { autor: 'Szapiro, L.', titulo: 'Aportes del psicoanálisis a la clínica de los fenómenos psicosomáticos (pp. 195–205)', editorial: 'Anuario de Investigaciones, XXII · Facultad de Psicología, UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad Temática VIII: La Cuestión de la Psicosomática' },

          // Bibliografía obligatoria · Unidad Temática IX: La Cuestión de la Psicosis y el Diagnóstico Diferencial
          { autor: 'Lacan, J.', titulo: 'El Seminario, Libro 3: Las psicosis (Capítulo XXIII: La carretera principal)', editorial: 'Paidós', año: '1955-1956', tipo: 'Obligatoria', unidad: 'Unidad Temática IX: La Cuestión de la Psicosis y el Diagnóstico Diferencial' },
          { autor: 'Szapiro, L.', titulo: 'Caso Abel (V° Encuentro Internacional del Campo Freudiano)', editorial: 'Ficha de Cátedra', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad Temática IX: La Cuestión de la Psicosis y el Diagnóstico Diferencial' },

          // Bibliografía obligatoria · Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil
          { autor: 'Ferenczi, S.', titulo: 'Las pasiones de los adultos y su influencia sobre el desarrollo del carácter y la sexualidad del niño (Conferencia en Wiesbaden)', editorial: 'XII Congreso Internacional de Psicoanálisis', año: '1932', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },
          { autor: 'Freud, S.', titulo: 'Proyecto de psicología para neurólogos (Obras Completas, Tomo I)', editorial: 'Nueva Visión', año: '1895', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },
          { autor: 'Freud, S.', titulo: 'Tres ensayos para una teoría sexual (Obras Completas, Tomo II)', editorial: 'Nueva Visión', año: '1905', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },
          { autor: 'Janin, B.', titulo: 'Las marcas de la violencia. Los efectos del maltrato en la estructuración subjetiva (pp. 149–171)', editorial: 'Cuadernos de Psiquiatría y Psicoterapia del Niño y del Adolescente, 33/34', año: '2002', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },
          { autor: 'Reyes, M.', titulo: 'Acerca del abuso sexual de una niña llamada Noralí. Articulaciones clínicas respecto de la falla en la ley simbólica en el abuso sexual infantil (en Teorías y testimonios, Vol. 5: De la orfandad)', editorial: 'Grama Ediciones', año: '2021', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },
          { autor: 'Reyes, M.', titulo: 'Aportes del psicoanálisis a los estudios de abuso sexual infantil: Análisis del discurso de la madre de una niña abusada sexualmente', editorial: 'Revista Subjetividad y Procesos Cognitivos, 27(2)', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },
          { autor: 'Welldon, E. V.', titulo: 'El mito de la maternidad glorificada (pp. 113–123)', editorial: 'Revista Brasileira de Psicanálise, 42(4)', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad Temática X: Aportes del Psicoanálisis a los estudios sobre Abuso Sexual Infantil' },

          // Bibliografía complementaria / optativa
          { autor: 'Tendlarz, S.', titulo: 'La delincuencia juvenil desde la perspectiva psicoanalítica (en Teoría y testimonios, Vol. 2: De la segregación. Intervenciones psicoanalíticas y legales con jóvenes marginados)', editorial: 'Grama', año: '2014', tipo: 'Complementaria' },
          { autor: 'Lingua, M.', titulo: 'Una aproximación a la violencia familiar desde la óptica de los derechos humanos (en Teoría y testimonios, Vol. 2: De la segregación. Intervenciones psicoanalíticas y legales con jóvenes marginados)', editorial: 'Grama', año: '2014', tipo: 'Complementaria' },
          { autor: 'Reyes, M.', titulo: 'Positivismo, ciencia y segregación: Cuando la ciencia se transformó en ignorancia (en Teoría y testimonios, Vol. 2: De la segregación. Intervenciones psicoanalíticas y legales con jóvenes marginados)', editorial: 'Grama', año: '2014', tipo: 'Complementaria' },
          { autor: 'Reyes, M.', titulo: '«Un día me dijeron que mi padre no era mi padre» (en Teoría y testimonios, Vol. 3: Desamarrados)', editorial: 'Grama', año: '2017', tipo: 'Complementaria' },
          { autor: 'Szapiro, L.', titulo: 'La relevancia de la vergüenza en el lugar del psicoanalista en la Universidad y la época. El discurso capitalista (en Elementos para una teoría y clínica del fenómeno psicosomático)', editorial: 'Grama', año: '2017', tipo: 'Complementaria' },
          { autor: 'Szapiro, L.', titulo: 'De un «no» que hizo hablar (en Teoría y testimonios, Vol. 3: Desamarrados)', editorial: 'Grama', año: '2017', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Abordaje Clínico en Cuidados Paliativos (Cód. 579)
  {
    id: 'abordaje-cuidados-paliativos',
    nombre: 'Abordaje Clínico en Cuidados Paliativos',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica dedicada a la formación en Psicología Paliativa y al abordaje interdisciplinario de pacientes con enfermedades amenazantes o limitantes para la vida y sus familias, en el marco de la Ley Nacional de Cuidados Paliativos N° 27.678. Contempla de modo integral las dimensiones físicas, psicológicas, sociales y espirituales del sufrimiento al final de la vida, promoviendo la subjetivación de los procesos de finitud, el cuidado digno y el acompañamiento en el duelo.',
    objetivos: [
      'Conocer el corpus teórico de los Cuidados Paliativos y la Psicología Paliativa que sostiene el abordaje del padecimiento anímico en el proceso de morir.',
      'Adquirir habilidades de integración, análisis crítico y reflexión sobre los fundamentos conceptuales y bioéticos que orientan las intervenciones clínicas al final de la vida.',
      'Desarrollar herramientas clínicas específicas para evaluar los procesos intrapsíquicos, el impacto subjetivo de la percepción certera de muerte, el sufrimiento existencial y la dinámica del duelo en el paciente y su familia.',
      'Reconocer los alcances, competencias y límites de la función del psicólogo paliativista en el seno de un equipo interdisciplinario hospitalario.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 579)',
        titular: 'Silvina Noemí Dulitzky',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=579&anio=2026&cuatrimestre=1',
        enfoque: 'Articula el psicoanálisis, la psicología existencialista, el corpus teórico de los Cuidados Paliativos (Cicely Saunders, OMS y Ley Nacional N° 27.678), las teorías del duelo (fases de Kübler-Ross, tareas de Worden y enfoque constructivista de Neimeyer) y los principios bioéticos desde una perspectiva humanista e interdisciplinaria. Sus contextos temáticos incluyen los principios generales de la atención paliativa y control de síntomas físicos y anímicos, la comunicación de malas noticias, la adecuación del esfuerzo terapéutico y directivas anticipadas, el cuidado de la familia (claudicación familiar, cerco del silencio, rituales de despedida y legado), el rol y competencias del psicólogo paliativista, la sedación paliativa, el sufrimiento existencial y el deseo de anticipar la muerte, los aportes psicoanalíticos (sujeto, angustia, dolor de existir, trauma y duelo) y el autocuidado profesional (autoconciencia, compasión, burnout y desgaste por empatía). La práctica institucional se desarrolla en equipos interdisciplinarios de Cuidados Paliativos de siete hospitales de CABA: Hospital General de Agudos Parmenio Piñero (Av. Varela 1301), Hospital General de Agudos Dr. Ignacio Pirovano (Monroe 3555), Hospital General de Agudos Dr. Enrique Tornú (Av. Combatientes de Malvinas 3002), Hospital Italiano de Buenos Aires (Tte. Gral. J. D. Perón 4190), Hospital Municipal de Oncología Marie Curie (Av. Patricias Argentinas 150), Instituto de Investigaciones Médicas Dr. Alfredo Lanari – UBA (Av. Combatientes de Malvinas 3150) e Instituto de Oncología «Ángel H. Roffo» – UBA (Av. San Martín 5481). Es una asignatura cuatrimestral de 90 horas totales (6 horas cátedra semanales durante 15 semanas) organizadas en tres espacios obligatorios de 30 horas cada uno: 2 horas semanales de espacio plenario en la Facultad, 2 horas semanales de observación clínica participante en la institución elegida (admisiones, seguimiento ambulatorio, acompañamiento de pacientes internados, interconsultas médicas, entrevistas familiares, planificación anticipada del cuidado, grupos y talleres, con registro y transcripción de entrevistas) y 2 horas semanales de tutoría en la institución, junto con actividades optativas (supervisiones, reuniones de equipo, pases de guardia, ateneos clínicos y jornada de cierre).',
        evaluacion: 'Promoción sin examen final. Exige una carga horaria de 90 horas totales (6 horas cátedra semanales en tres espacios obligatorios), 75% de asistencia a los espacios obligatorios y aprobar con una nota mínima de 7 (siete) puntos cada instancia evaluativa: 1) Primer parcial — Informe clínico-teórico (semana 8, entregado impreso al tutor): construcción de un caso clínico con articulación teórico-conceptual a partir de un paciente observado, con supervisión semanal del tutor; y 2) Segundo parcial — Coloquio final individual (semana 14, en el espacio plenario de la Facultad): defensa y elaboración conceptual de la experiencia clínica vivenciada. Se contempla un único recuperatorio a los 7 días corridos de comunicada la nota (semana 9 en tutoría para el primer parcial; semana 15 en plenario para el coloquio). Quienes no alcancen el mínimo de 7 puntos en cada evaluación podrán rendir examen por única vez en el turno inmediato posterior al cuatrimestre cursado.',
        bibliografia: [
          // Bibliografía obligatoria
          { autor: 'Asociación Latinoamericana de Cuidados Paliativos (ALCP)', titulo: 'Manual de competencias de psicología paliativa', editorial: 'ALCP', año: '2023', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Alizade, A.', titulo: 'Clínica con la muerte', editorial: 'Amorrortu Editores', año: '1996', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Allouch, J.', titulo: 'Erótica del duelo en tiempos de la muerte seca', editorial: 'El Cuenco de Plata', año: '2011', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Ariès, P.', titulo: 'El hombre ante la muerte', editorial: 'Taurus', año: '1999', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Arranz, P.', titulo: 'Papel del psicólogo en los cuidados paliativos del enfermo no curable (pp. 4–7)', editorial: 'Boletín Informativo de la Sociedad Española de Cuidados Paliativos, 1', año: '1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Arranz, P., Barbero, J., Barreto, P. y Bayés, R.', titulo: 'Intervención emocional en cuidados paliativos. Modelo y protocolos', editorial: 'Ariel', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Barbero, J.', titulo: 'Psicólogos en Cuidados Paliativos: La sinrazón de un olvido (pp. 179–191)', editorial: 'Psicooncología, 5', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Bayés, R.', titulo: 'Psicología del sufrimiento y de la muerte', editorial: 'Martínez Roca', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Benito, E., Barbero, J. y Dones, M.', titulo: 'Espiritualidad en clínica. Una propuesta de evaluación y acompañamiento espiritual en Cuidados Paliativos', editorial: 'SECPAL', año: '2014', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Dulitzky, S.', titulo: 'Vivir con finitud. Sufrimiento existencial y cuidados paliativos', editorial: 'Letra Viva', año: '2023', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'De guerra y de muerte: Temas de actualidad', editorial: 'Amorrortu Editores', año: '1915/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'Duelo y melancolía', editorial: 'Amorrortu Editores', año: '1914/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'Introducción del narcisismo', editorial: 'Amorrortu Editores', año: '1914/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'Inhibición, síntoma y angustia', editorial: 'Amorrortu Editores', año: '1926/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'La transitoriedad', editorial: 'Amorrortu Editores', año: '1916/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'Lo ominoso', editorial: 'Amorrortu Editores', año: '1919/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Freud, S.', titulo: 'Más allá del principio del placer', editorial: 'Amorrortu Editores', año: '1920/1992', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Instituto Nacional del Cáncer (INC)', titulo: 'Manual de cuidados paliativos para atención primaria', editorial: 'Ministerio de Salud de la Nación', año: '2025', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Kübler-Ross, E.', titulo: 'Sobre la muerte y los moribundos', editorial: 'Grijalbo', año: '1969', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Lacan, J.', titulo: 'Seminario 10: La angustia', editorial: 'Paidós', año: '1962-1963/2016', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Lacan, J.', titulo: 'Subversión del sujeto y dialéctica del deseo en el inconsciente freudiano (en Escritos 2, pp. 773–807)', editorial: 'Siglo XXI', año: '1987', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 26.742: Ley de Derechos del Paciente', editorial: 'InfoLEG', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Congreso de la Nación Argentina', titulo: 'Ley 27.678: Ley Nacional de Cuidados Paliativos', editorial: 'Boletín Oficial', año: '2022', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Neimeyer, R.', titulo: 'Aprender de la pérdida: Una guía para afrontar el duelo', editorial: 'Paidós', año: '2007', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Organización Mundial de la Salud (OMS)', titulo: 'Resolución de la 67ª Asamblea Mundial de la Salud (WHA67.19): Fortalecimiento de los cuidados paliativos como parte del tratamiento integral a lo largo de la vida', editorial: 'OMS', año: '2014', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Smud, M. y Bernasconi, E.', titulo: 'Sobre duelos, enlutados y duelistas', editorial: 'Lumen', año: '2000', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Soler, C.', titulo: 'El trauma (en ¿Qué se espera del psicoanálisis y del psicoanalista?)', editorial: 'Letra Viva', año: '1998/2007', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'Soler, C.', titulo: 'Pérdida y culpa en la melancolía (en Estudios sobre las psicosis)', editorial: 'Manantial', año: '2010', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' },
          { autor: 'World Health Organization (WHO)', titulo: 'WHO Definition of Palliative Care', editorial: 'WHO', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía obligatoria · Cuidados paliativos, sufrimiento existencial, duelo, bioética y psicoanálisis' }
        ]
      }
    ]
  },

  // Entrenamiento y Aplicación de Técnicas Cognitivo-Conductuales Contemporáneas (Cód. 580)
  {
    id: 'entrenamiento-tecnicas-cognitivas',
    nombre: 'Entrenamiento y Aplicación de Técnicas Cognitivo-Conductuales Contemporáneas',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica orientada al aprendizaje, entrenamiento y aplicación supervisada de técnicas de la Terapia Cognitivo-Conductual (TCC) contemporánea basada en procesos y con respaldo empírico. Combina formulación de casos transdiagnóstica y culturalmente situada con experiencias en contextos sanitarios y educativos mediante observación, entrevistas, role-playing y diseño de intervenciones clínicas y psicoeducativas.',
    objetivos: [
      'Desarrollar competencias teórico-prácticas desde el enfoque de la Terapia Cognitivo-Conductual contemporánea basada en procesos y la práctica basada en la evidencia.',
      'Formular casos identificando redes de procesos cognitivos, emocionales y conductuales transdiagnósticos en su contexto funcional y cultural.',
      'Entrenarse en la selección, adaptación y aplicación supervisada de técnicas cognitivo-conductuales, contextuales, metacognitivas y de mindfulness con apoyo empírico.',
      'Diseñar e implementar planes de intervención breves en escenarios clínicos y no sanitarios articulando observación, entrevistas, role-playing y retroalimentación supervisada.',
      'Consolidar un rol profesional autónomo, crítico y éticamente responsable frente a las demandas contemporáneas del campo de la salud mental y el bienestar psicosocial.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 580)',
        titular: 'Guido Pablo Korman',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=580&anio=2026&cuatrimestre=2',
        enfoque: 'Se fundamenta en la Terapia Cognitivo-Conductual (TCC) contemporánea basada en procesos (Hayes & Hofmann) y la práctica basada en la evidencia, formulando los casos en términos de redes de procesos transdiagnósticos (atención, regulación emocional, evitación/afrontamiento, creencias, metacognición y conductas de mantenimiento) con perspectiva funcional-contextual y consonancia cultural. Sus cuatro unidades recorren los fundamentos conceptuales y éticos de la TCC contemporánea, la evaluación y formulación de casos basada en procesos, las técnicas cognitivo-conductuales (psicoeducación, reestructuración cognitiva, resolución de problemas, habilidades sociales, manejo del estrés, activación conductual y exposición basada en aprendizaje inhibitorio) y las técnicas contextuales, metacognitivas, de mindfulness, compasión, psicología positiva y entrevista motivacional. La inserción en terreno se realiza en dos escenarios complementarios con consentimiento informado escrito (y autorización de tutores legales para menores): un ámbito sanitario —Centro de Epilepsia del Servicio de Neurología del Hospital General de Agudos «J. M. Ramos Mejía» (Urquiza 609, CABA), con evaluaciones psicológicas, orientación e intervenciones psicoeducativas y de promoción de la salud mental para pacientes con epilepsia, crisis funcionales disociativas y sus allegados— y un ámbito educativo —Escuela Cangallo (Tte. Gral. J. D. Perón 2169, CABA; niveles inicial, primario y secundario), con entrevistas pautadas a docentes, alumnos y familias e intervenciones de promoción de la salud mental y afrontamiento—. Es una cursada cuatrimestral de 90 horas totales (6 horas reloj semanales durante 15 semanas) distribuidas en espacios de articulación teórico-práctica, tutorías semanales de supervisión grupal y práctica institucional, recorriendo etapas de preparación, desarrollo (observación sistemática, entrevistas exploratorias supervisadas, formulación de casos, role-playing, simulaciones clínicas con retroalimentación y diseño de guías y planes de intervención) y cierre.',
        evaluacion: 'Promoción directa sin examen final (no puede aprobarse mediante examen libre). Requiere una asistencia mínima del 75% a las actividades obligatorias y aprobar con una calificación no inferior a 7 (siete) puntos cada una de las tres instancias evaluativas: 1) Evaluación escrita individual parcial (semana 5): planteo fundamentado de los objetivos de intervención a partir de las experiencias de campo; 2) Trabajo integrador final escrito (semana 11): planificación de una intervención psicológica articulando teoría y práctica, explicitando objetivos, estrategias, técnicas seleccionadas y su justificación; y 3) Coloquio final (semanas 14 y 15) ante mesa examinadora integrada por el Coordinador Docente y dos tutores, evaluando exposición oral y defensa de las decisiones tomadas. Contempla un único recuperatorio dentro de los 7 días corridos posteriores a la comunicación de la nota (10 días corridos para el coloquio). Quienes no promocionen tendrán la opción de rendir examen por única vez en el turno inmediato posterior (marzo o septiembre). La calificación final surge del promedio entre el parcial, el trabajo integrador final y el coloquio.',
        bibliografia: [
          // Bibliografía obligatoria · Unidad 1: Fundamentos conceptuales y metodológicos de la TCC contemporánea
          { autor: 'Beck, J. S.', titulo: 'Terapia cognitiva. Conceptos básicos y profundización (Capítulos 1 y 2)', editorial: 'Gedisa', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 1: Fundamentos conceptuales y metodológicos de la TCC contemporánea' },
          { autor: 'Hayes, S. C., Hofmann, S. G. y Lorscheid, D. N.', titulo: 'Aprendiendo la terapia basada en procesos (TBP) (Capítulos 1 y 2)', editorial: 'Psara Ediciones', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 1: Fundamentos conceptuales y metodológicos de la TCC contemporánea' },
          { autor: 'Korman, G. P.', titulo: '¿Por qué la terapia cognitiva es tan diversa? Eclecticismo técnico e integración en terapia cognitiva (pp. 65–80)', editorial: 'Investigaciones en Psicología, 15(1)', año: '2010', tipo: 'Obligatoria', unidad: 'Unidad 1: Fundamentos conceptuales y metodológicos de la TCC contemporánea' },
          { autor: 'Korman, G. P.', titulo: 'Cruzando el Rubicón: del Psicoanálisis a la Terapia Cognitiva', editorial: 'Psicología USP, 28(2)', año: '2017', tipo: 'Obligatoria', unidad: 'Unidad 1: Fundamentos conceptuales y metodológicos de la TCC contemporánea' },
          { autor: 'Korman, G. P.', titulo: '¿Qué es una Terapia Basada en Procesos (TBP)?', editorial: 'Psyciencia', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 1: Fundamentos conceptuales y metodológicos de la TCC contemporánea' },

          // Bibliografía obligatoria · Unidad 2: Evaluación y formulación de casos
          { autor: 'Beck, J. S.', titulo: 'Terapia cognitiva. Conceptos básicos y profundización (Capítulos 1 y 2)', editorial: 'Gedisa', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 2: Evaluación y formulación de casos' },
          { autor: 'Hayes, S. C., Hofmann, S. G. y Lorscheid, D. N.', titulo: 'Aprendiendo la terapia basada en procesos (TBP) (Capítulos 1 y 2)', editorial: 'Psara Ediciones', año: '2022', tipo: 'Obligatoria', unidad: 'Unidad 2: Evaluación y formulación de casos' },
          { autor: 'Korman, G. P. y La Roche, M.', titulo: 'Ideas para desarrollar una psicoterapia congruente con las características culturales argentinas: Aplicando el modelo de la consonancia cultural (pp. 25–35)', editorial: 'Anuario de Investigaciones, 26 · Facultad de Psicología, UBA', año: '2019', tipo: 'Obligatoria', unidad: 'Unidad 2: Evaluación y formulación de casos' },

          // Bibliografía obligatoria · Unidad 3: Técnicas cognitivo-conductuales
          { autor: 'Beck, J. S.', titulo: 'Terapia cognitiva. Conceptos básicos y profundización (Capítulos 6, 7, 10, 11 y 13)', editorial: 'Gedisa', año: '1995', tipo: 'Obligatoria', unidad: 'Unidad 3: Técnicas cognitivo-conductuales' },
          { autor: 'Caballo, V. E.', titulo: 'Manual de técnicas de terapia y modificación de conducta (Capítulos 9, 10, 11, 18 y 22)', editorial: 'Siglo XXI de España Editores', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 3: Técnicas cognitivo-conductuales' },
          { autor: 'Torrents-Rodas, D., Fullana, M. A., Vervliet, B., Treanor, M., Conway, C., Zbozinek, T. y Craske, M. G.', titulo: 'Maximizar la terapia de exposición: Un enfoque basado en el aprendizaje inhibitorio', editorial: 'Revista de Psicopatología y Psicología Clínica, 20(1)', año: '2015', tipo: 'Obligatoria', unidad: 'Unidad 3: Técnicas cognitivo-conductuales' },
          { autor: 'Foa, E., Hembree, E. A. y Olasov Rothbaum, B.', titulo: 'Terapia de exposición prolongada para TEPT. Procesamiento emocional de experiencias traumáticas (Capítulo 1)', editorial: 'Sapsi Editorial', año: '2007', tipo: 'Obligatoria', unidad: 'Unidad 3: Técnicas cognitivo-conductuales' },
          { autor: 'Greenberger, D. y Padesky, C.', titulo: 'Control de tu estado de ánimo (Capítulo 6)', editorial: 'Paidós', año: '1998', tipo: 'Obligatoria', unidad: 'Unidad 3: Técnicas cognitivo-conductuales' },
          { autor: 'Leahy, R. L.', titulo: 'Técnicas de terapia cognitiva (Capítulo 2)', editorial: 'Akadia Editorial', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 3: Técnicas cognitivo-conductuales' },

          // Bibliografía obligatoria · Unidad 4: Técnicas contextuales, metacognitivas y mindfulness
          { autor: 'Cebolla, A. y Alvear, D.', titulo: 'Psicología positiva contemplativa (EBC) (Capítulos 1, 2 y 6)', editorial: 'Kairós', año: '2023', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },
          { autor: 'Garay, C. J. y Korman, G. P.', titulo: 'Introducción (en C. J. Garay y G. P. Korman, eds., Innovaciones en los modelos cognitivo-conductuales. Aceptación, Compasión, Metacognición y Mindfulness, pp. XV–XXI)', editorial: 'Akadia', año: '2018', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },
          { autor: 'Hayes, S. C.', titulo: 'Sal de tu mente, entra en tu vida. La nueva Terapia de Aceptación y Compromiso (Introducción y Capítulos 1, 3 y 6)', editorial: 'Desclée de Brouwer', año: '2013', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },
          { autor: 'Miller, W. R. y Rollnick, S.', titulo: 'La entrevista motivacional (Capítulos 1, 2 y 3)', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },
          { autor: 'Segal, Z., Williams, J. M. G. y Teasdale, J.', titulo: 'Terapia cognitiva de la depresión basada en la consciencia plena. Un nuevo abordaje para la prevención de las recaídas (Capítulo 2)', editorial: 'Desclée de Brouwer', año: '2008', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },
          { autor: 'Seligman, M. E.', titulo: 'Florecer: La nueva psicología positiva y la búsqueda del bienestar (Capítulo 2)', editorial: 'Océano', año: '2016', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },
          { autor: 'Wells, A.', titulo: 'Terapia metacognitiva para ansiedad y depresión (Capítulo «Teoría y naturaleza de la terapia metacognitiva», pp. 18–47)', editorial: 'Desclée de Brouwer', año: '2020', tipo: 'Obligatoria', unidad: 'Unidad 4: Técnicas contextuales, metacognitivas y mindfulness' },

          // Bibliografía complementaria / optativa destacada
          { autor: 'Harvey, A. G., Watkins, E. y Mansell, W.', titulo: 'Cognitive behavioural processes across psychological disorders: A transdiagnostic approach to research and treatment', editorial: 'Oxford University Press', año: '2004', tipo: 'Complementaria' },
          { autor: 'Hayes, S. C. y Hofmann, S. G.', titulo: 'Process-Based CBT', editorial: 'New Harbinger Publications', año: '2018', tipo: 'Complementaria' },
          { autor: 'Persons, J. B.', titulo: 'The case formulation approach to cognitive-behavior therapy', editorial: 'Guilford Press', año: '2012', tipo: 'Complementaria' },
          { autor: 'Aggarwal, N. K. y Lewis-Fernández, R.', titulo: 'An introduction to the cultural formulation interview (pp. 77–82)', editorial: 'Focus, 18(1)', año: '2020', tipo: 'Complementaria' },
          { autor: 'McMullin, R.', titulo: 'The New Handbook of Cognitive Therapy Techniques', editorial: 'Norton', año: '2000', tipo: 'Complementaria' },
          { autor: 'Gilbert, P.', titulo: 'Compassion Focused Therapy', editorial: 'Routledge', año: '2014', tipo: 'Complementaria' },
          { autor: 'Hayes, S. C., Strosahl, K. D. y Wilson, K. G.', titulo: 'Terapia de aceptación y compromiso. Proceso y práctica del cambio consciente (Mindfulness)', editorial: 'Desclée de Brouwer', año: '2015', tipo: 'Complementaria' },
          { autor: 'Korman, G. P.', titulo: 'Terapia cognitiva, ciencia cognitiva y prácticas orientales: La terapia cognitiva basada en la conciencia plena (en C. J. Garay y G. P. Korman, eds., Innovaciones en los modelos cognitivo-conductuales, pp. 1–40)', editorial: 'Akadia', año: '2018', tipo: 'Complementaria' },
          { autor: 'Korman, G. P.', titulo: 'Mindfulness en Terapia Cognitivo-Conductual: de un enfoque centrado en el déficit a un marco basado en procesos', editorial: 'Ficha de Cátedra', año: '2025', tipo: 'Complementaria' },
          { autor: 'Rashid, T. y Seligman, M. E.', titulo: 'Positive psychotherapy: Workbook', editorial: 'Oxford University Press', año: '2018', tipo: 'Complementaria' }
        ]
      }
    ]
  },
  // Práctica Clínica Psicoanalítica de Niños con Base Comunitaria (Cód. 639)
  {
    id: 'clinica-psicoanalitica-ninos-comunitaria',
    nombre: 'Práctica Clínica Psicoanalítica de Niños con Base Comunitaria',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica que entrena a estudiantes avanzados en clínica psicoanalítica de niños de 4 a 12 años desde la Escuela Inglesa de Psicoanálisis y aportes rioplatenses, con un encuadre comunitario articulado con escuelas, hospitales, juzgados y servicios de protección de derechos. Combina observación no participante y prácticas supervisadas en admisión, evaluación diagnóstica, psicoterapia grupal de niños y grupos de orientación a adultos responsables.',
    objetivos: [
      'Reflexionar críticamente sobre las problemáticas actuales que motivan la consulta infantil, reconociendo las características epidemiológicas y clínicas de la población asistida y capacitándose en el trabajo interdisciplinario con compromiso ético y comunitario.',
      'Entrenarse en dispositivos de admisión y evaluación diagnóstica —confección de historias clínicas normalizadas, administración del CBCL, Hora de Juego Diagnóstica, diagnóstico diferencial y redacción de informes interinstitucionales— resguardando el consentimiento informado y el asentimiento del niño.',
      'Adquirir la técnica de observación no participante y registro protocolizado de psicoterapias psicoanalíticas grupales de niños y de grupos de orientación a adultos responsables, identificando las particularidades de cada dispositivo asistencial.',
      'Capacitarse en el análisis y supervisión de material clínico y en la planificación de estrategias conjuntas con instituciones educativas, sanitarias y judiciales ante situaciones de vulneración de derechos.',
      'Incorporar herramientas metodológicas y de ética profesional orientadas a la investigación clínica y a la elaboración de la tesis de grado conforme al marco legal vigente.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 639)',
        titular: 'Fabiana Freidin',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=639&anio=2026&cuatrimestre=2',
        enfoque: 'Se sustenta en el Psicoanálisis —particularmente la Teoría de las Relaciones Objetales de la Escuela Inglesa (Melanie Klein, Donald Winnicott, Wilfred Bion) y desarrollos del psicoanálisis argentino y rioplatense— y se desarrolla en el Programa de Psicología Clínica de Niños (creado en 1990 por la 2.ª Cátedra de Psicoanálisis: Escuela Inglesa en la Secretaría de Extensión de la Facultad de Psicología UBA). El Programa brinda asistencia gratuita y sin lista de espera a niños y niñas de 4 a 12 años sin cobertura privada, derivados por escuelas primarias de Zona Sur, Servicios de Promoción y Protección de Derechos, juzgados, unidades sanitarias, hospitales y organizaciones intermedias del GBA y CABA (o por demanda espontánea), articulando el abordaje clínico con proyectos de investigación acreditados (UBACyT y ANPCyT). La cursada cuatrimestral totaliza 90 horas a lo largo de 15 semanas (6 horas semanales): 2 horas cátedra semanales de articulación teórico-práctica, ateneos clínicos y supervisión plenaria en la sede Hipólito Yrigoyen 3242 (Facultad de Psicología, UBA), y 4 horas semanales de prácticas supervisadas en el Centro Regional Sur de la UBA (Güemes y Eva Perón, Avellaneda, Módulo II), en comisiones de hasta 12 estudiantes guiados por un tutor. El recorrido incluye una etapa preparatoria y rotaciones en terreno —7 semanas en Admisión, Evaluación Psicológica (historia clínica, CBCL, Hora de Juego Diagnóstica, Dibujo Libre, consentimiento informado y asentimiento) y entrevistas con docentes; y 8 semanas en Psicoterapia Psicoanalítica Grupal de Niños y Grupos de Orientación a Adultos Responsables—, además de la participación en supervisiones plenarias (incluyendo terapias individuales) y la redacción de un informe final sobre un caso clínico orientado a la capacitación para la tesis de grado.',
        evaluacion: 'Promoción sin examen final con 75% de asistencia a todas las actividades obligatorias y aprobación con un mínimo de 7 (siete) puntos en cada una de las instancias: 1) Primera evaluación parcial (7.ª semana): informe reflexivo sobre la incorporación como observador no participante en los distintos espacios clínicos y supervisiones plenarias y los interrogantes suscitados por el contacto con niños y adultos responsables; 2) Segunda evaluación final (13.ª semana): informe integrador de todas las actividades con énfasis en un caso o temática acordada con el tutor, articulando experiencia clínica, reflexiones teóricas y bibliografía; 3) Coloquio final (15.ª semana).',
        bibliografia: [
          // Bibliografía obligatoria · Conceptos teóricos y clínicos psicoanalíticos (Escuela Inglesa)
          { autor: 'Klein, M.', titulo: 'Algunas conclusiones teóricas sobre la vida emocional del bebé (en Envidia y gratitud, Obras Completas, Vol. III, pp. 70–101)', editorial: 'Paidós', año: '1952', tipo: 'Obligatoria', unidad: 'Conceptos teóricos y clínicos psicoanalíticos (Escuela Inglesa)' },
          { autor: 'Luzzi, A. M., Slapak, S., Cervone, N. y Padawer, M.', titulo: 'La docencia en servicio como estrategia pedagógica. Relato de una experiencia (en UBA, comp., I Congreso Internacional de Pedagogía Universitaria, pp. 545–547)', editorial: 'Eudeba', año: '2009', tipo: 'Obligatoria', unidad: 'Conceptos teóricos y clínicos psicoanalíticos (Escuela Inglesa)' },
          { autor: 'Freidin, F.', titulo: 'Reflexiones acerca de la relación entre psicoanálisis y comunidad', editorial: 'V Jornada Anual de la Cátedra Psicoanálisis: Escuela Inglesa II y Práctica Profesional 639, UBA', año: '2014', tipo: 'Obligatoria', unidad: 'Conceptos teóricos y clínicos psicoanalíticos (Escuela Inglesa)' },

          // Bibliografía obligatoria · Instrumentos de evaluación (Hora de Juego Diagnóstica)
          { autor: 'Klein, M.', titulo: 'La técnica psicoanalítica del juego: su historia y significado (en Envidia y gratitud, Obras Completas, Vol. III, pp. 181–240)', editorial: 'Paidós', año: '1953', tipo: 'Obligatoria', unidad: 'Instrumentos de evaluación (Hora de Juego Diagnóstica)' },
          { autor: 'Siquier de Ocampo, M., García de Arzeno, M. y Grassano, E.', titulo: 'Las técnicas proyectivas y el proceso psicodiagnóstico', editorial: 'Nueva Visión', año: '1987', tipo: 'Obligatoria', unidad: 'Instrumentos de evaluación (Hora de Juego Diagnóstica)' },
          { autor: 'Luzzi, A. y Bardi, D.', titulo: 'Conceptualización psicoanalítica acerca del juego de los niños. Punto de partida para una investigación empírica en psicoterapia (pp. 53–65)', editorial: 'Anuario de Investigaciones en Psicología, Vol. XVI · UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Instrumentos de evaluación (Hora de Juego Diagnóstica)' },
          { autor: 'Bardi, D., Jaleh, M. y Luzzi, A.', titulo: 'La conceptualización psicoanalítica del juego en la obra de algunos autores argentinos (pp. 77–85)', editorial: 'Perspectivas en Psicología, Vol. XII', año: '2011', tipo: 'Obligatoria', unidad: 'Instrumentos de evaluación (Hora de Juego Diagnóstica)' },

          // Bibliografía obligatoria · Categorías y criterios diagnósticos
          { autor: 'Campo, A.', titulo: 'La depresión en la infancia y la psicoterapia psicoanalítica de sus manifestaciones (en Teoría, Clínica y Terapia Psicoanalítica, pp. 173–192)', editorial: 'Paidós', año: '1985', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Klein, M.', titulo: 'La psicoterapia de las psicosis (en Obras Completas, Vol. I, pp. 185–190)', editorial: 'Paidós', año: '1930', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Winnicott, D. W.', titulo: 'La mente y su relación con el psiquesoma (en Escritos de pediatría y psicoanálisis, pp. 325–340)', editorial: 'Paidós Ibérica', año: '1949', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Winnicott, D. W.', titulo: 'La tendencia antisocial (en Escritos de pediatría y psicoanálisis, pp. 405–416)', editorial: 'Paidós Ibérica', año: '1956', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Winnicott, D. W.', titulo: 'La clasificación: ¿hay una contribución psicoanalítica a la clasificación psiquiátrica? (en Los procesos de maduración y el ambiente facilitador, pp. 161–182)', editorial: 'Paidós', año: '1964', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Freidin, F. y Calzetta, J.', titulo: 'Aspectos centrales de un estudio sobre lesiones no intencionales en niños: simbolización e intersubjetividad (Tomo 1, pp. 85–88)', editorial: 'Memorias del IX Congreso Internacional de Investigación y Práctica Profesional en Psicología · UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Freidin, F. y Calzetta, J.', titulo: 'Niños insuficientemente sostenidos: consideraciones sobre accidentes en la niñez (Tomo 1, pp. 50–53)', editorial: 'Memorias del VIII Congreso Internacional de Investigación y Práctica Profesional en Psicología · UBA', año: '2016', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },
          { autor: 'Grigoravicius, M., Iglesias, M., Ponce, P., García Poultier, J., Pandolfi, M., Nigro, V. y Bradichansky, L.', titulo: 'Contexto familiar y consumo de sustancias psicoactivas en niños entre 8 y 12 años (pp. 1149–1163)', editorial: 'Acta de Investigación Psicológica, 3(8)', año: '2013', tipo: 'Obligatoria', unidad: 'Categorías y criterios diagnósticos' },

          // Bibliografía obligatoria · Criterios evolutivos
          { autor: 'Klein, M.', titulo: 'La técnica del análisis en el período de latencia (en El psicoanálisis de niños, Obras Completas, Vol. II, pp. 74–94)', editorial: 'Paidós', año: '1932', tipo: 'Obligatoria', unidad: 'Criterios evolutivos' },

          // Bibliografía obligatoria · Conceptos de dinámica grupal
          { autor: 'Bion, W. R.', titulo: 'Revisión dinámica de grupo (en Experiencias en grupos, pp. 115–152)', editorial: 'Paidós', año: '1959', tipo: 'Obligatoria', unidad: 'Conceptos de dinámica grupal' },
          { autor: 'Luzzi, A. y Bardi, D.', titulo: 'Estudio del juego de niños en el contexto de la psicoterapia psicoanalítica grupal (Tomo I, pp. 68–70)', editorial: 'Memorias del I Congreso Internacional de Investigación y Práctica Profesional en Psicología · UBA', año: '2009', tipo: 'Obligatoria', unidad: 'Conceptos de dinámica grupal' },
          { autor: 'Luzzi, A. y Jaleh, A.', titulo: 'La psicoterapia de grupo como estrategia de elección en una población clínica de niños en condiciones de extrema vulnerabilidad psicosocial (en A. Trímboli et al., comp., Trauma, Historia y Subjetividad, pp. 42–44)', editorial: 'Asociación Argentina de Profesionales de Salud Mental (AASM)', año: '2010', tipo: 'Obligatoria', unidad: 'Conceptos de dinámica grupal' },

          // Bibliografía obligatoria · Dispositivos terapéuticos
          { autor: 'Basiglio, D. y Freidin, F.', titulo: 'Un estudio sobre abuelas que cumplen funciones parentales (Tomo 1, pp. 39–44)', editorial: 'Memorias del XII Congreso Internacional de Investigación y Práctica Profesional en Psicología · UBA', año: '2020', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Belmes, D., Freidin, F., Nimcowicz, D. y Wainszelbaum, D.', titulo: 'La transferencia en los grupos de orientación a padres (Tomo I, pp. 25–27)', editorial: 'Memorias de las XII Jornadas de Investigación · Facultad de Psicología, UBA', año: '2005', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Canale, V., Díaz, M., Ramos, L. y Rodríguez Núñez, M.', titulo: 'Grupos paralelos de niños y padres: su valor terapéutico (en FLAPAG, ed., Conceptualizaciones desde la práctica, T. II, pp. 275–282)', editorial: 'FLAPAG', año: '2000', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Campo, A.', titulo: 'Introducción a la teoría y técnica de la psicoterapia psicoanalítica en la infancia (en Teoría, Clínica y Terapia Psicoanalítica, pp. 193–204)', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Cervone, N. y Luzzi, A.', titulo: 'La violencia y sus diferentes manifestaciones en los grupos psicoterapéuticos de niños (en FLAPAG, ed., Los vínculos en América Latina, T. II, pp. 93–100)', editorial: 'FLAPAG', año: '1996', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Díaz, M. M., Ramos, L. y Rodríguez Núñez, M.', titulo: 'El rol del observador en los grupos psicoterapéuticos de niños (en FLAPAG, ed., Latinoamérica. Procesos y transformaciones en los vínculos, T. II, pp. 137–142)', editorial: 'FLAPAG', año: '1998', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Freidin, F. y Luzzi, A. M.', titulo: 'La psicoterapia grupal de niños como espacio potencial. La potencialidad del grupo (Tomo Pandemia, pp. 118–121)', editorial: 'Memorias del XIII Congreso Internacional de Investigación y Práctica Profesional en Psicología · UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },
          { autor: 'Sala Morell, J., Chancho, A., Ger, E., Miquel, C., Montserrat, A., Noguera, R., Ríos, A. y Sánchez, E.', titulo: 'Psicoterapia Focal de Niños. Una aplicación del modelo psicoanalítico en la Red de Salud Pública', editorial: 'Octaedro', año: '2013', tipo: 'Obligatoria', unidad: 'Dispositivos terapéuticos' },

          // Bibliografía obligatoria · Instituciones de salud, educación y justicia y organización del servicio
          { autor: 'Aguiriano, V. y Luzzi, A. M.', titulo: 'Del juego a la práctica deportiva en clubes sociales y deportivos barriales como espacios de inclusión social', editorial: 'Revista Lúdicamente, 1(6)', año: '2014', tipo: 'Obligatoria', unidad: 'Instituciones de salud, educación y justicia y organización del servicio' },
          { autor: 'Luzzi, A., Padawer, M., Simari, C., Prado, B., Evangelista, G., Ducos, M., Freidin, F. y Slapak, S.', titulo: 'La construcción de estrategias en el trabajo interinstitucional con población infantil (en V. Barilá, A. Lapalma y M. Molina, comp., Psicología y Sociedad, pp. 69–72)', editorial: 'Asociación de Psicólogos de Buenos Aires (APBA)', año: '2010', tipo: 'Obligatoria', unidad: 'Instituciones de salud, educación y justicia y organización del servicio' },
          { autor: 'Padawer, M. y Luzzi, A.', titulo: 'El consentimiento informado en la atención de la salud mental infantil ambulatoria como herramienta de protección y promoción de derechos. Estudio exploratorio (pp. 225–231)', editorial: 'Anuario de Investigaciones en Psicología, Vol. XXI · UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Instituciones de salud, educación y justicia y organización del servicio' },
          { autor: 'Sautu, R., Slapak, S., Luzzi, A., Otero, M. y Martínez Mendoza, R.', titulo: 'Talleres con docentes: instrumento de investigación y dispositivo de intervención (en FLAPAG, ed., Conceptualizaciones desde la práctica, T. II, pp. 141–146)', editorial: 'FLAPAG', año: '2000', tipo: 'Obligatoria', unidad: 'Instituciones de salud, educación y justicia y organización del servicio' },
          { autor: 'Slapak, S., Cervone, N., Luzzi, A., Aguiriano, V., Bardi, D., Belmes, D., Canale, V., Freidin, F., Frylinsztein, C., Gaitán, L., Grigoravicius, M., Nimcowicz, D., Padawer, M., Ramos, L. y Wainszelbaum, D.', titulo: 'Investigación y práctica clínica en una cátedra universitaria (pp. 63–72)', editorial: 'Anuario de Investigaciones, Vol. XIII · UBA', año: '2006', tipo: 'Obligatoria', unidad: 'Instituciones de salud, educación y justicia y organización del servicio' },
          { autor: 'Ramos, L., Bardi, D. y Luzzi, A.', titulo: 'Asistencia e investigación en una población en extrema vulnerabilidad psicosocial', editorial: 'Querencia. Revista de Investigación Psicoanalítica, (13) · Universidad de la República', año: '2010', tipo: 'Obligatoria', unidad: 'Instituciones de salud, educación y justicia y organización del servicio' },

          // Bibliografía obligatoria · Conceptos e instrumentos de epidemiología social
          { autor: 'Luzzi, A. y Slapak, S.', titulo: 'Estudio de una población clínica de niños desde una perspectiva epidemiológica (pp. 67–84)', editorial: 'Revista Argentina de Clínica Psicológica, XXII(1)', año: '2013', tipo: 'Obligatoria', unidad: 'Conceptos e instrumentos de epidemiología social' },
          { autor: 'Grigoravicius, M., Iglesias, M., Ponce, P., García Poultier, J., Pandolfi, M., Nigro, V. y Bradichansky, L.', titulo: 'Contexto familiar y consumo de sustancias psicoactivas en niños entre 8 y 12 años (pp. 1149–1163)', editorial: 'Acta de Investigación Psicológica, 3(8)', año: '2013', tipo: 'Obligatoria', unidad: 'Conceptos e instrumentos de epidemiología social' },

          // Bibliografía obligatoria · Conceptos en relación al género en la niñez
          { autor: 'Freidin, F. y Luzzi, A.', titulo: 'Niñez y adolescencia transgénero: Reflexiones desde la Escuela Inglesa (pp. 176–187)', editorial: 'Controversias, 32', año: '2023', tipo: 'Obligatoria', unidad: 'Conceptos en relación al género en la niñez' },
          { autor: 'Grigoravicius, M., Bardi, D. y Luzzi, A.', titulo: 'Salud mental en la niñez: género y vulnerabilidad (pp. 1–17)', editorial: 'Revista de Psicología · Universidad Nacional de La Plata', año: '2023', tipo: 'Obligatoria', unidad: 'Conceptos en relación al género en la niñez' }
        ]
      }
    ]
  },

  // Fundamentos Clínicos del Acompañamiento Terapéutico (Cód. 687)
  {
    id: 'fundamentos-acompanamiento-terapeutico',
    nombre: 'Fundamentos Clínicos del Acompañamiento Terapéutico',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Grupos',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica y Social Comunitaria que formaliza el marco teórico-clínico, legal e institucional del Acompañamiento Terapéutico (AT) para el abordaje interdisciplinario y comunitario de padecimientos psíquicos severos, crisis agudas y situaciones de vulnerabilidad. Prepara tanto para el desempeño del rol como para la indicación, diseño y coordinación de dispositivos de AT por parte del psicólogo en equipos de salud mental.',
    objetivos: [
      'Desarrollar una articulación teórico-práctica crítica sobre el ámbito clínico y comunitario del Acompañamiento Terapéutico, delimitando la especificidad de su función y encuadre en la vida cotidiana.',
      'Capacitarse en los criterios de indicación e implementación del Acompañamiento Terapéutico en personas con padecimientos psíquicos severos, crisis agudas, adicciones o procesos de cronificación.',
      'Insertarse como observador u observador participante en servicios hospitalarios públicos y privados y en organizaciones comunitarias de niñez y adolescencia, integrándose a reuniones de equipo, supervisiones, talleres y asambleas.',
      'Revisar críticamente los dispositivos institucionales y alternativos de Salud Mental en el marco de la Ley Nacional 26.657, la continuidad de cuidados, la desinstitucionalización y las modalidades de AT en infancias, adolescencias e integración escolar.',
      'Diseñar estrategias y proyectos de trabajo de AT desde la perspectiva del psicólogo dentro de un equipo interdisciplinario, realizando el seguimiento de un caso y adecuando el dispositivo a variables clínicas, familiares e institucionales.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 687)',
        titular: 'Gustavo Pablo Rossi',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=687&anio=2026&cuatrimestre=2',
        enfoque: 'Dictada de manera ininterrumpida desde 2002 con enfoque clínico-comunitario y de derechos, articula aportes de la psicología clínica, la psiquiatría, la psicofarmacología y el psicoanálisis («clínica entre varios», transferencia, abstinencia, construcción del caso) con las políticas públicas de Salud Mental (Ley Nacional 26.657, Ley 448 CABA, marco legal de discapacidad y regulación nacional del perfil del AT, Res. CFE 457/23). Aborda problemáticas complejas como psicosis, adicciones, depresiones, urgencias, vejez y cuidados paliativos, ámbito judicial, infancia, adolescencia e integración escolar. La inserción en terreno se ofrece en siete instituciones y servicios con perfiles heterogéneos: Hospital Interdisciplinario Psicoasistencial «José T. Borda» (Ramón Carrillo 375, CABA: Departamento 4, Servicio 25-A y Servicio 59 de Psicología Social / Programa de Pre-Alta y Externación Asistida), Hospital General de Agudos «T. Álvarez» (Aranguren 2701, CABA: Hospital de Día Vespertino y Hospital de Día en Adicciones), Hospital Italiano de Buenos Aires (Gascón 450, CABA: Servicio de Psiquiatría – Sala de Internación / Unidad Psiquiátrica Dinámica), Instituto Frenopático de Buenos Aires – IFSA (Av. Entre Ríos 2144, CABA: Internación, Hospital de Día y Consultorios Externos), ONG PRONAT (Hogar Buenos Aires: residencias y hogar de tránsito para adolescentes en Av. Nueva York 2930, Manuela Pedraza 6028 y Av. Mosconi 3879, CABA) y Asociación Civil Querubines – Red de Hogares para niños/as y adolescentes (sedes Beccar, J. Navarro 339, y Olivos, J. B. Justo 2639). La cursada tiene una carga de 6 horas cátedra semanales durante el cuatrimestre: 2 horas de Espacio de Articulación Teórico-Práctica (con clases especiales de profesionales de las sedes), 2 horas de Actividades de Observación y Práctica Supervisada en la sede elegida (a partir de la 3.ª semana: asambleas, reuniones de equipo, supervisiones, talleres, reuniones multifamiliares, terapia de grupo, almuerzos terapéuticos, guardia familiar y revisión de historias clínicas) y 2 horas de Talleres de Reflexión sobre la Práctica coordinados por tutores en grupos de hasta 15 estudiantes. El seguimiento de un caso y el trabajo en talleres pueden orientarse a la elaboración de la Tesis de grado.',
        evaluacion: 'Promoción sin examen final con un mínimo de 75% de asistencia en las Actividades de Observación y Acercamiento a la Práctica Supervisada y en el Espacio de Articulación Teórico-Clínica. Comprende tres instancias obligatorias que deben aprobarse con 7 (siete) puntos o más cada una: 1) Primer informe escrito individual domiciliario (7.ª semana) de avance institucional según la Guía de Observación del Anexo II; 2) Trabajo monográfico integrador final individual domiciliario (13.ª semana), elaborado progresivamente en los Talleres de Reflexión con seguimiento tutorial a partir del seguimiento de un caso y la hipótesis de inclusión de AT; 3) Coloquio individual (15.ª semana) sobre los contenidos del trabajo monográfico. En caso de no alcanzar 7 en el coloquio, se dispone de una única instancia recuperatoria en el turno de exámenes inmediato posterior al cuatrimestre cursado.',
        bibliografia: [
          // Bibliografía obligatoria · Bibliografía Básica
          { autor: 'Alderete, S.', titulo: 'El dispositivo de acompañamiento terapéutico judicial en las re-vinculaciones familiares (en 2das Jornadas Nacionales de Equipos Técnicos del Poder Judicial, Córdoba [Ficha bibliográfica])', año: '2022', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Apollón, W., Bergeron, D. y Cantin, L.', titulo: 'Tratar la psicosis [Ficha]', editorial: 'Polemos', año: '1997', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Aubenque, P.', titulo: 'Sobre la amistad en Aristóteles (pp. 9–11)', editorial: 'Revista El Murciélago, 2', año: '1990', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Barraco, A.', titulo: 'Desmanicomialización: los límites de la ley (pp. 8–9)', editorial: 'Revista Topía, 45', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Bellangger, B. y Riou, L.', titulo: 'Delimitación del discurso delirante y lazo social (en W. Apollón, D. Bergeron y L. Cantin, eds., Tratar la psicosis)', editorial: 'Polemos', año: '1997', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Calligaris, C.', titulo: 'Introducción a una clínica diferencial de las psicosis', editorial: 'Nueva Visión', año: '1989', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'D’Alessio, R.', titulo: 'De encierros y fugas: un recorrido (en F. Manson, G. Rossi et al., comps., Eficacia clínica del acompañamiento terapéutico)', editorial: 'Polemos', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'De Socio, D.', titulo: 'Situación actual del acompañamiento terapéutico', editorial: 'Asociación de Acompañantes Terapéuticos de la Ciudad de Buenos Aires (ATE Capital)', año: '2017', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'De Socio, D., Loiano, V. y Robiglio, A. L.', titulo: 'Historizar, revisar, crear y difundir: Una dialéctica necesaria como condición de posibilidad para la evolución del acompañamiento terapéutico', editorial: 'XI Congreso Internacional de Acompanhamento Terapêutico · Universidade Federal de São Paulo', año: '2017', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'De Socio, D.', titulo: 'Políticas públicas y acompañamiento terapéutico: Formación, regulación e inclusión en los subsistemas de salud para su ejercicio profesional [Trabajo final integrador]', editorial: 'Facultad de Psicología, UBA', año: '2018', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'De Socio, D.', titulo: 'Legalidades, perfil profesional y marco regulatorio nacional', editorial: 'VI Encuentro de la Red Argentina de Asociaciones y Agrupaciones de Acompañantes Terapéuticos · UGR', año: '2022', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'De Socio, D.', titulo: 'Conclusiones preliminares del recorrido técnico-político para la validez nacional del perfil del AT [Ficha]', editorial: 'X Foro Argentino de Acompañamiento Terapéutico / XXXVII Congreso Argentino de Psiquiatría (APSA)', año: '2024', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Donghi, A.', titulo: 'La función del acompañante terapéutico en las adicciones (en Adicciones: Una clínica de la cultura y su malestar, pp. 279–287)', editorial: 'JVE Ediciones', año: '2000', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Dorfman Lerner, B.', titulo: 'El acompañamiento terapéutico: Nuevo modo de investigar en psiquiatría (pp. 21–28)', editorial: 'Acta Psiquiátrica y Psicológica de América Latina, 30', año: '1984', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Faggiano, S.', titulo: '¿Qué lugar para el AT en las escuelas? Perspectivas desde la auditoría en obras sociales [Ficha]', editorial: 'IX Foro Argentino de Acompañamiento Terapéutico / XXXVI Congreso Argentino de Psiquiatría (APSA)', año: '2023', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Faggiano, S. y De Socio, D.', titulo: 'De la coagulación del sentido a las redes en movimiento: Un proyecto inter e intra sectorial [Trabajo final de Gestión de Programas y Gestión de Redes]', editorial: 'Facultad de Psicología, UBA', año: '2017', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Kuras de Mauer, S. y Resnisky, S.', titulo: 'Acompañantes terapéuticos y pacientes psicóticos', editorial: 'Trieb', año: '1985', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Laurent, E.', titulo: 'Psicoanálisis y salud mental', editorial: 'Tres Haches', año: '2000', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Leal Rubio, J. y Escudero, A.', titulo: 'La continuidad de cuidados y el trabajo en red en salud mental (comps.)', editorial: 'Asociación Española de Neuropsiquiatría', año: '2006', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Levit, C. y Akselrad, R.', titulo: 'Acompañamiento terapéutico y autismo (en F. Manson, G. Rossi et al., comps., Eficacia clínica del acompañamiento terapéutico)', editorial: 'Polemos', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Manson, F., Rossi, G. et al.', titulo: 'Eficacia clínica del acompañamiento terapéutico (comps.)', editorial: 'Polemos', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Miguelez, L.', titulo: 'Amigo es ese extranjero con el que tomo café', editorial: 'Página/12, Sección Psicología', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Muñoz, J. y Capisciolto, V.', titulo: 'Acompañamiento terapéutico para adolescentes en hogares convivenciales', editorial: '2das Jornadas de la Práctica Profesional «Fundamentos Clínicos del Acompañamiento Terapéutico» · UBA', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G. et al.', titulo: 'Publicación del Primer Congreso Nacional de Acompañamiento Terapéutico', editorial: 'Las Tres Lunas', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G. et al.', titulo: 'Acompañamiento terapéutico', editorial: 'Polemos', año: '1997', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'La locura es soledad: Bases del acompañamiento terapéutico', editorial: 'Página/12', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'El día, más allá del hospital (en G. Bertrán et al., eds., Hospital de día: Particularidades de la clínica, pp. 123–138)', editorial: 'Minerva', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'Acompañamiento terapéutico: Lo cotidiano, las redes y sus interlocutores (4.ª ed.)', editorial: 'Polemos', año: '2007/2019', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'Avatares de la cronicidad: Políticas, instituciones, dispositivos y terapeutas (pp. 359–370)', editorial: 'Vertex. Revista Argentina de Psiquiatría, 87', año: '2009', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'Usos y variaciones del encuadre en el AT (en AT: Conexiones clínicas, e-book)', editorial: 'Alex Tavares da Silva', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'Políticas en salud mental y acompañamiento terapéutico (en A. Trímboli, dir., El fin del manicomio: Construcción colectiva de políticas y experiencias de salud mental y derechos)', editorial: 'Noveduc', año: '2019', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'Modalidades de comunicación, registro e informes en AT [Ficha de materia]', editorial: 'Facultad de Psicología, UBA', año: '2021', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G.', titulo: 'Primeras conceptualizaciones, notas para una perspectiva crítica: Sobre las «Funciones» iniciales del acompañante terapéutico [Ficha de materia]', editorial: 'Tecnicatura en Acompañamiento Terapéutico · UNAB', año: '2021', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rossi, G. y De Socio, D.', titulo: 'Contexto histórico y recorrido de la profesionalización del acompañamiento terapéutico: La formación de los/as técnicos/as en Argentina', editorial: 'Primer Encuentro Iberoamericano de Educación Basada en Simulación en la Formación de Técnicos en Salud (RETS-SIM)', año: '2024', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Soler, C.', titulo: 'Estudios sobre las psicosis (pp. 7–13, 15–20, 45–52)', editorial: 'Manantial', año: '1992', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Soler, C.', titulo: 'El inconsciente a cielo abierto de las psicosis (pp. 9–23)', editorial: 'JVE Ediciones', año: '2004', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Stagnaro, J. C. et al.', titulo: 'Institucionalización, desinstitucionalización, post-institucionalización (pp. 15–47)', editorial: 'Vertex. Revista Argentina de Psiquiatría, 3', año: '1992', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Stolkiner, A.', titulo: 'Interdisciplina y salud mental', editorial: 'IX Jornadas Nacionales de Salud Mental y I Jornadas Provinciales de Psicología', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Stolkiner, A.', titulo: 'Nuevos actores del campo de la salud mental', editorial: 'Intersecciones Psi, 2(4) · Facultad de Psicología, UBA', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Vaschetto, E.', titulo: 'Psicosis actuales (comp.)', editorial: 'Grama', año: '2008', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },

          // Bibliografía complementaria destacada (Bibliografía Ampliatoria)
          { autor: 'Basaglia, F.', titulo: 'La condena de ser loco y pobre: Alternativas al manicomio (2.ª ed.)', editorial: 'Topía', año: '2013', tipo: 'Complementaria' },
          { autor: 'Foucault, M.', titulo: 'El poder psiquiátrico', editorial: 'Fondo de Cultura Económica', año: '2005', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Psicoanálisis y psiquiatría: El sentido de los síntomas; Neurosis y psicosis; La pérdida de realidad en la neurosis y la psicosis (Obras Completas)', editorial: 'Amorrortu Editores', año: '1915/1924', tipo: 'Complementaria' },
          { autor: 'Goffman, E.', titulo: 'Internados', editorial: 'Amorrortu Editores', año: '2001', tipo: 'Complementaria' },
          { autor: 'Kuras de Mauer, S. y Resnizky, S.', titulo: 'Acompañantes terapéuticos: Actualización teórico-clínica', editorial: 'Letra Viva', año: '2004', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'De una cuestión preliminar a todo tratamiento posible de las psicosis', editorial: 'Siglo XXI', año: '1985', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Dos notas sobre el niño (en Intervenciones y textos 2)', editorial: 'Manantial', año: '1988', tipo: 'Complementaria' },
          { autor: 'Laurent, E.', titulo: 'Ciudades analíticas', editorial: 'Tres Haches', año: '2004', tipo: 'Complementaria' },
          { autor: 'Matusevich, D., Martínez, L. y Pérez, R.', titulo: 'Modelo de comunidad terapéutica en internaciones psiquiátricas breves (pp. 55–64)', editorial: 'Vertex. Revista Argentina de Psiquiatría, 17(65)', año: '2006', tipo: 'Complementaria' },
          { autor: 'Ministerio de Salud de la Nación', titulo: 'Políticas públicas de salud mental: Enfoques, estrategias y experiencias con base en la comunidad', editorial: 'Ministerio de Salud de la Nación', año: '2015', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Atención Psicológica en un Hospital (Cód. 689)
  {
    id: 'atencion-psicologica-hospital',
    nombre: 'Atención Psicológica en un Hospital',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica orientada a la inserción del estudiante en hospitales públicos generales y sus distintos servicios médicos y de salud mental (materno-infantil, hebiatría y adultos) en CABA y el conurbano bonaerense. Articula la Psicología de la Salud con el enfoque clínico-psicoanalítico para analizar la atención primaria, secundaria y terciaria, el trabajo interdisciplinario, la interconsulta y la investigación exploratoria hospitalaria.',
    objetivos: [
      'Articular conocimientos teórico-metodológicos para el diagnóstico, el pronóstico estimativo y el diseño de estrategias de atención psicológica en forma conjunta con equipos hospitalarios interdisciplinarios.',
      'Delimitar problemas clínicos específicos en distintos dispositivos hospitalarios (consultorios externos médicos y de salud mental, salas de internación, rooming-in y cuidados intensivos) y actuar ante la consulta espontánea, la interconsulta, la derivación y la emergencia.',
      'Adquirir competencias teórico-prácticas para la confección de historias clínicas, informes interprofesionales, certificaciones y peritajes, así como para la administración supervisada de técnicas de evaluación y el manejo del secreto profesional y consentimiento informado.',
      'Detectar perturbaciones vinculares y trastornos precoces en la primera infancia, comprender problemáticas clínicas y psicosociales de la niñez, la adolescencia y la adultez (incluyendo cuadros psicosomáticos) y diseñar estrategias preventivas.',
      'Reflexionar sobre los alcances y límites del rol del psicólogo en efectores públicos de salud, promoviendo una actitud crítica, plástica e investigativa frente a la diversidad cultural y la desigualdad social.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 689)',
        titular: 'Silvia Inés Di Biasi',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=689&anio=2026&cuatrimestre=2',
        enfoque: 'Integra enfoques actuales de la Psicología de la Salud con aportes del psicoanálisis (Freud, Lacan, Winnicott, Dolto, Aulagnier, Spitz, Gutton) y la psicología del desarrollo, trabajando junto a asesores especialistas en metodología de la investigación, psicoprofilaxis obstétrica, pediatría, obstetricia, toxicología y derecho de familia. La práctica se realiza en cinco hospitales públicos de CABA y el conurbano bonaerense: Hospital Nacional Prof. Dr. Alejandro Posadas (Pte. Illia s/n y Marconi, Haedo, incluyendo el Equipo Transdisciplinario del Embarazo Juvenil de Alto Riesgo), Hospital General de Agudos Dr. Teodoro Álvarez (Aranguren 2701, Flores, CABA), Hospital General de Agudos José M. Penna (Av. Almafuerte 406, Parque Patricios, CABA, incluyendo el Consultorio de HTA y Diabetes en el Embarazo y grupos terapéuticos o de apoyo), Hospital Municipal Eduardo Wilde (Baradero 5808, Wilde: Programa Interdisciplinario de Salud Integral del Adolescente y su familia) y Hospital Municipal Pedro Fiorito (Av. Manuel Belgrano 827, Avellaneda). Cuenta con una carga horaria de 6 horas semanales durante 15 semanas: 4 horas semanales de práctica en terreno en pequeños grupos coordinados por el tutor (con posibilidad optativa de rotar una semana por otro hospital) y 2 horas semanales de plenario de articulación teórico-clínica en la sede Independencia (además de un espacio específico de articulación teórico-clínica para quienes asisten al Hospital Posadas). El recorrido progresivo —de la atención ambulatoria a la internación— abarca observación y participación en consultorios externos de salud mental y clínica médica, participación silente y activa en rooming-in médico y psicológico en salas de internación, observación vincular en unidades de cuidados intermedios o intensivos, reuniones de equipo, supervisiones, ateneos, cursos de psicoprofilaxis obstétrica y la realización de un trabajo exploratorio de articulación teórico-práctica.',
        evaluacion: 'Promoción directa con 75% de presentismo y aprobación con 7 (siete) puntos como mínimo en cada instancia evaluativa: 1) Informe de mitad de cursada (7.ª semana); 2) Informe integrador (14.ª semana), consistente en un trabajo exploratorio de articulación teórico-práctica sobre un tema a elección del alumno; 3) Coloquio final basado en el informe presentado y el concepto del tutor. Todas las instancias cuentan con recuperatorio; en el caso del coloquio, puede recuperarse por única vez en el turno de exámenes inmediatamente posterior.',
        bibliografia: [
          // Bibliografía obligatoria
          { autor: 'Aberastury, A. y Knobel, M.', titulo: 'La adolescencia normal', editorial: 'Paidós', año: '1984', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Asociación de Psicólogos de Buenos Aires (APBA)', titulo: 'Código de Ética', editorial: 'APBA', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Aulagnier, P.', titulo: 'Cuerpo, historia e interpretación', editorial: 'Paidós', año: '1991', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Brazelton, T. B.', titulo: 'La relación más temprana', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Clavreul, J.', titulo: 'El orden médico', editorial: 'Argot', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Dolto, F.', titulo: 'La imagen inconsciente del cuerpo', editorial: 'Paidós', año: '1986', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Federación de Psicólogos de la República Argentina (FePRA)', titulo: 'Código de Ética', editorial: 'FePRA', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Freud, S.', titulo: 'Duelo y melancolía (Obras Completas, Vol. XIV)', editorial: 'Amorrortu Editores', año: '1915', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'García, G.', titulo: 'La otra psicopatología', editorial: 'Hachette', año: '1978', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Guillerault, G.', titulo: 'Dolto, Lacan y el estadio del espejo', editorial: 'Nueva Visión', año: '2005', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Gutton, P.', titulo: 'El bebé del psicoanalista', editorial: 'Amorrortu Editores', año: '1995', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Gutton, P.', titulo: 'Lo puberal', editorial: 'Paidós', año: '1993', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Lacan, J.', titulo: 'La familia', editorial: 'Homo Sapiens', año: '1977', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Morales Calatayud, F.', titulo: 'Introducción a la psicología de la salud', editorial: 'Paidós', año: '1999', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Morales Calatayud, F.', titulo: 'La psicología y los servicios de salud', editorial: 'Oficina de Publicaciones del CBC, UBA', año: '1997', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Rosfelter, P.', titulo: 'El nacimiento de una madre', editorial: 'Nueva Visión', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Piaget, J.', titulo: 'Seis estudios de psicología', editorial: 'Ariel', año: '1983', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Spitz, R.', titulo: 'El primer año de vida del niño', editorial: 'Fondo de Cultura Económica', año: '1969', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Videla, M.', titulo: 'Maternidad, mito y realidad', editorial: 'Nueva Visión', año: '1990', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Winnicott, D. W.', titulo: 'Escritos de pediatría y psicoanálisis', editorial: 'Laia', año: '1979', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Winnicott, D. W.', titulo: 'Realidad y juego', editorial: 'Gedisa', año: '1982', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },

          // Bibliografía complementaria destacada (Bibliografía de consulta)
          { autor: 'Anzieu, D.', titulo: 'El yo-piel', editorial: 'Biblioteca Nueva', año: '1988', tipo: 'Complementaria' },
          { autor: 'Bowlby, J.', titulo: 'El vínculo afectivo', editorial: 'Paidós', año: '1983', tipo: 'Complementaria' },
          { autor: 'Fava Vizziello, G., Zorzi, C., Bottos, M. et al.', titulo: 'Los hijos de las máquinas. La vida de los niños internados en terapias intensivas neonatales', editorial: 'Nueva Visión', año: '1983', tipo: 'Complementaria' },
          { autor: 'Freud, S.', titulo: 'Neurosis y psicosis (Obras Completas, Vol. XIX)', editorial: 'Amorrortu Editores', año: '1924', tipo: 'Complementaria' },
          { autor: 'Kernberg, O.', titulo: 'La teoría de las relaciones objetales y el psicoanálisis clínico', editorial: 'Paidós', año: '1996', tipo: 'Complementaria' },
          { autor: 'Kristeva, J.', titulo: 'Sol negro: depresión y melancolía', editorial: 'Monte Ávila', año: '1997', tipo: 'Complementaria' },
          { autor: 'Lacan, J.', titulo: 'Pasaje al acto y acting out (en El Seminario, Libro X: La angustia)', editorial: 'Paidós', año: '1962-63', tipo: 'Complementaria' },
          { autor: 'Langer, M.', titulo: 'Maternidad y sexo', editorial: 'Paidós', año: '1974', tipo: 'Complementaria' },
          { autor: 'Lebovici, S. y Weil-Halpern, F.', titulo: 'La psicopatología del bebé', editorial: 'Siglo XXI', año: '1995', tipo: 'Complementaria' },
          { autor: 'Rodulfo, R.', titulo: 'El niño y el significante', editorial: 'Paidós', año: '1993', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Neuropsicología Práctica: Técnicas de Evaluación. (Cód. 703)
  {
    id: 'neuropsicologia-practica',
    nombre: 'Neuropsicología Práctica: Técnicas de Evaluación.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica centrada en el conocimiento, administración, puntuación e interpretación de técnicas de evaluación neuropsicológica en adultos con patologías neurológicas. Articula la neuropsicología clínica y cognitiva con la psicometría y la práctica hospitalaria interdisciplinaria, entrenando a los estudiantes en el uso de una batería neuropsicológica completa y flexible.',
    objetivos: [
      'Reflexionar sobre la relevancia clínica de evaluar los déficits neuropsicológicos en pacientes con daño o patología neurológica y su impacto en la calidad de vida.',
      'Comprender el papel de la Evaluación Neuropsicológica en el quehacer profesional del psicólogo y su interacción con los modelos teóricos de funcionamiento cognitivo y afectivo.',
      'Capacitarse en la administración, puntuación, consulta de baremos, uso de planillas de datos e interpretación clínica de los principales instrumentos de Evaluación Neuropsicológica y en la confección de informes.',
      'Articular conocimientos previos de Psicología General, Neurofisiología, Metodología de la Investigación, Evaluación Psicológica y Estadística para formular hipótesis sobre dificultades cognitivas y su correlato neurológico.',
      'Interiorizarse en el trabajo clínico, investigativo y comunitario interdisciplinario mediante el contacto con neurólogos y otros profesionales de la salud en instituciones hospitalarias de derivación.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 703)',
        titular: 'Sandra Inés Vanotti',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=703&anio=2026&cuatrimestre=2',
        enfoque: 'Se enmarca en la neuropsicología clínica y cognitiva aplicada a la evaluación de adultos, estructurada en torno a una batería completa y flexible de alta validez y confiabilidad (incluyendo referencia a la batería Uniform Data Set —UDS— y pruebas estandarizadas localmente como MoCA, WAIS-III, PASAT, Trail Making Test A y B, Figura Compleja de Rey, California Verbal Learning Test, Test de Denominación de Boston, Fluencia Verbal, Retención Visual de Benton, Frontal Assessment Battery —FAB—, BDI-II y STAI), contemplando además el impacto de psicofármacos, síndromes demenciales corticales y subcorticales, rehabilitación cognitiva y trastornos del neurodesarrollo. Se vincula con el Proyecto de Extensión Universitaria «Programa de Detección y Abordaje Grupal del Deterioro Cognitivo en Personas con Esclerosis Múltiple y Estudio de la Calidad de Vida del Cuidador Principal». Las actividades prácticas se desarrollan en tres sedes de CABA de derivación nacional: Hospital Municipal J. M. Ramos Mejía – Servicio de Epilepsia (1 sede), Hospital Municipal J. M. Ramos Mejía – Servicio de Esclerosis Múltiple (1 sede) y el Instituto INERE – Instituto de Neurociencias Restaurativas (1 sede), con posibilidad optativa de rotaciones entre sedes en las semanas 10 a 13. La cursada presencial consta de 6 horas semanales: 2 horas de espacio teórico-práctico a cargo del Coordinador Docente (jueves a las 18:00 hs) y 4 horas de práctica en terreno supervisada por tutores en la sede elegida. Incluye observación y registro simultáneo de evaluaciones a pacientes con cuadros neurológicos, análisis de historias clínicas, protocolos y casos audiovisuales, confección de informes a partir de puntajes directos y baremos, y la administración supervisada de la batería completa a un participante voluntario sano. Conforme al Reglamento de Tesis de Licenciatura, el informe final puede estructurarse con supervisión tutorial como base para la futura tesis de grado.',
        evaluacion: 'Promoción sin examen final con 75% de asistencia a las actividades obligatorias y aprobación con un mínimo de 7 (siete) puntos en cada una de las tres instancias: 1) Primer parcial; 2) Informe final (segunda evaluación): carpeta individual con la entrevista inicial, los protocolos y resultados de la batería neuropsicológica administrada a un participante sano elegido por el estudiante y sus conclusiones (con opción de encararse como parte de la futura tesis de grado bajo supervisión tutorial); 3) Coloquio de defensa del informe final. En caso de no alcanzar 7 puntos en el coloquio, se accede a un recuperatorio en el próximo turno de examen establecido en el calendario académico conforme a la Res. 541/93.',
        bibliografia: [
          // Bibliografía obligatoria · Bibliografía Básica
          { autor: 'Ardila, A. y Ostrosky, F.', titulo: 'Guía para el Diagnóstico Neuropsicológico (Caps. 1 y 6, pp. 89–98)', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Wechsler, D.', titulo: 'WAIS-III: Escala de Inteligencia para Adultos (3.ª ed., Manual Técnico)', editorial: 'Paidós', año: '2002', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Rey, A.', titulo: 'Figura de Rey. Test de copia de una figura compleja', editorial: 'TEA Ediciones', año: '1994', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Spreen, O. y Strauss, E. A.', titulo: 'Compendium of Neuropsychological Tests: Trail Making Test', editorial: 'Oxford University Press', año: '1998', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Ramírez, M., Ostrosky-Solís, F., Fernández, A. y Ardila-Ardila, A.', titulo: 'Fluidez verbal semántica en hispanohablantes: un análisis comparativo (pp. 463–468)', editorial: 'Revista de Neurología, 41(8)', año: '2025', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Goodglass, H. y Kaplan, E.', titulo: 'Evaluación de la afasia y de los trastornos relacionados (Cap. III)', editorial: 'Médica Panamericana', año: '1996', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Serrano, C., Allegri, R., Drake, M., Butman, J., Harris, P., Nagle, C. y Ranalli, C.', titulo: 'Versión corta en español del Test de Denominación de Boston: su utilidad en el diagnóstico diferencial de la enfermedad de Alzheimer (pp. 1–4)', editorial: 'Revista de Neurología, 33(7)', año: '2001', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Serrano, C. M., Sorbara, M., Minond, A., Finlay, J. B., Arizaga, R. L., Iturry, M., Martínez, P., Heinemann, G., Gagliardi, C., Serra, A., Magliano, F. C., Yacovino, D., Esnaola Rojas, M. M., Ruiz, A. S. y Graviotto, H. G.', titulo: 'Validation of the Argentine version of the Montreal Cognitive Assessment Test (MoCA): A screening tool for Mild Cognitive Impairment and Mild Dementia in Elderly (pp. 145–152)', editorial: 'Dementia & Neuropsychologia, 14(2)', año: '2020', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Ellis, A. W. y Young, A. W.', titulo: 'Neuropsicología Cognitiva Humana', editorial: 'Masson', año: '1992', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },
          { autor: 'Lezak, M. D., Howieson, D. B., Bigler, E. D. y Tranel, D. A.', titulo: 'Neuropsychological Assessment (5th ed.)', editorial: 'Oxford University Press', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía Básica' },

          // Bibliografía obligatoria · Pruebas y Evaluación por Dominios (Plan de Actividades)
          { autor: 'Vanotti, S., Eizaguirre, M. B., Cores, E. V., Yastremiz, C., Garcea, O., Salgado, P. y Cáceres, F.', titulo: 'Validation of the PASAT in Argentina (pp. 379–383)', editorial: 'Applied Neuropsychology: Adult, 23(5)', año: '2016', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Partington, J. E. y Leiter, R. G.', titulo: 'Partington’s Pathway Test (pp. 111–117)', editorial: 'Psychological Service Center Bulletin, 168', año: '1949', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Delis, D. C., Kramer, J. H., Kaplan, E. y Ober, B. A.', titulo: 'California Verbal Learning Test Manual (2nd ed.)', editorial: 'The Psychological Corporation', año: '2000', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Goodglass, H. y Kaplan, E.', titulo: 'Boston Diagnostic Aphasia Examination', editorial: 'Lea & Febiger', año: '1983', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Benton, A. L., Hamsher, K. de S. y Sivan, A. B.', titulo: 'Multilingual Aphasia Examination (2nd ed.)', editorial: 'AJA Associates', año: '1983', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Benton, A. L.', titulo: 'Revised Visual Retention Test (4th ed.)', editorial: 'The Psychological Corporation', año: '1974', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Aceiro, M. A., Saux, G., Rubio, M. y Grasso, L.', titulo: 'Estudio preliminar de la evaluación de las funciones ejecutivas en adultos mayores sanos y con deterioro cognitivo leve mediante la Frontal Assessment Battery', año: '2018', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Tirapu-Ustárroz, J. y Muñoz-Céspedes, J. M.', titulo: 'Memoria y funciones ejecutivas (pp. 475–484)', editorial: 'Revista de Neurología, 41(8)', año: '2005', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Tirapu-Ustárroz, J., Muñoz-Céspedes, J. M. y Pelegrín-Valero, C.', titulo: 'Funciones ejecutivas: necesidad de una integración conceptual (pp. 673–685)', editorial: 'Revista de Neurología, 34(7)', año: '2002', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Beck, A. T., Steer, R. A. y Brown, G. K.', titulo: 'BDI-II / Beck Depression Inventory: Screen for Medical Patients Manual', editorial: 'The Psychological Corporation', año: '2000', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },
          { autor: 'Brenlla, M. E. y Rodríguez, C. M.', titulo: 'Adaptación argentina del Inventario de Depresión de Beck (en A. T. Beck, R. A. Steer y G. K. Brown, eds., BDI-II. Inventario de Depresión de Beck, 2.ª ed.)', editorial: 'Paidós', año: '2006', tipo: 'Obligatoria', unidad: 'Pruebas y Evaluación por Dominios (Plan de Actividades)' },

          // Bibliografía complementaria (Bibliografía Opcional)
          { autor: 'Burin, D. I., Drake, M. A. y Harris, P.', titulo: 'Evaluación Neuropsicológica en Adultos', editorial: 'Paidós', año: '2007', tipo: 'Complementaria' },
          { autor: 'Estévez-González, A., García-Sánchez, C. y Barraquer-Bordas, L.', titulo: 'Los lóbulos frontales: el cerebro ejecutivo (pp. 566–577)', editorial: 'Revista de Neurología, 31(6)', año: '2000', tipo: 'Complementaria' },
          { autor: 'Kolb, B. y Whishaw, I. Q.', titulo: 'Neuropsicología Humana (5.ª ed.)', editorial: 'Médica Panamericana', año: '2006', tipo: 'Complementaria' },
          { autor: 'Mangone, C., Allegri, R., Arizaga, R. y Ollari, J.', titulo: 'Demencia. Enfoque multidisciplinario', editorial: 'Polemos', año: '2005', tipo: 'Complementaria' },
          { autor: 'McCarthy, R. A. y Warrington, E. K.', titulo: 'Cognitive Neuropsychology: A Clinical Introduction', editorial: 'Academic Press', año: '1990', tipo: 'Complementaria' },
          { autor: 'Peña-Casanova, J., Gramunt Fombuena, N. y Gich Fullá, J.', titulo: 'Tests Neuropsicológicos: Fundamentos para una nueva neuropsicología clínica basada en evidencias', editorial: 'Masson', año: '2005', tipo: 'Complementaria' },
          { autor: 'Rains, D. G.', titulo: 'Principios de Neuropsicología Humana', editorial: 'McGraw-Hill / Interamericana Editores', año: '2004', tipo: 'Complementaria' }
        ]
      }
    ]
  },

  // Psicología Perinatal (Cód. 721)
  {
    id: 'psicologia-perinatal',
    nombre: 'Psicología Perinatal',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    correlativas: [
      'Psicopatología',
      'Salud Pública y Salud Mental',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I',
      'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II'
    ],
    descripcion: 'Práctica profesional del Área Clínica dedicada a la formación en Psicología Perinatal y salud pública materno-infantil, abordando el embarazo, parto, puerperio, vínculos tempranos y primera infancia desde un modelo de inserción interdisciplinaria «codo a codo» en equipos de salud. Capacita en detección precoz, observación vincular, evaluación del desarrollo sensoriomotriz e intervención temprana en hospitales materno-infantiles, neonatología y dispositivos de reanimación vincular.',
    objetivos: [
      'Analizar los enfoques actuales de la Psicología Perinatal desde una clínica interdisciplinaria orientada a la salud preventiva de madres, padres, bebés y familias en el ámbito de la salud pública materno-infantil.',
      'Comprender los procesos psicológicos del acceso a la maternidad, la paternidad y el «maternaje», atendiendo a sus determinantes biogenéticos, psicológicos, sociales y culturales, así como a problemáticas como prematurez, violencia obstétrica, duelo perinatal, lactancia y diversidad parental.',
      'Capacitarse en técnicas de observación de interacciones tempranas, detección y diagnóstico precoz, evaluación del desarrollo psicomotor y cognitivo (0 a 36 meses) e intervenciones tempranas frente a alteraciones del desarrollo o del vínculo.',
      'Entrenarse en la administración y registro de la Entrevista Psicológica Perinatal (EPP), grillas de observación vincular (como N-EOV-INC), elaboración de informes y presentación de casos en espacios de co-visión.',
      'Conocer la organización y funcionamiento de establecimientos materno-infantiles, unidades de terapia intensiva neonatal y programas de reanimación vincular para niños con medidas de abrigo, adoptando una posición ética, flexible y reflexiva frente a realidades complejas.'
    ],
    catedras: [
      {
        nombre: 'Cátedra Única (Cód. 721)',
        titular: 'Elena Teresa Galindez',
        link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=721&anio=2026&cuatrimestre=2',
        enfoque: 'Propone un enfoque integral y preventivo de la Psicología Perinatal —apoyado en los desarrollos clínicos e investigativos del equipo fundado por Alicia Oiberman y autores como Lebovici, Stern y Molénat— que supera la fragmentación médico-psíquica mediante la integración plena del psicólogo en los equipos de obstetricia, maternidad, neonatología y pediatría (incluyendo guardias) y en dispositivos para bebés y niños pequeños con medidas de abrigo. Abarca embarazo, parto y puerperio, interacciones tempranas, matrescencia, salud mental materna, prematurez y UTI neonatal, lactancia, violencia obstétrica, escalas de desarrollo (como la Escala Argentina de Inteligencia Sensoriomotriz y N-EOV-INC), paternidad, duelo gestacional y perinatal, infertilidad y TRHA, parentalidad diversa y reanimación vincular. Se desarrolla en seis sedes con convenios vigentes (más una séptima en trámite de incorporación): Hospital Materno Infantil Ana Goitia (Lucio Vicente López 1737, Avellaneda, 2.800 partos anuales), Fundación Hospitalaria (Cramer y Dehesa, CABA), Hospital Mi Pueblo (El Progreso 240, Florencio Varela, 5.800 partos anuales y UTIN con 50 bebés promedio), Hospital Municipal de Morón «Ostaciana B. de Lavignolle» (Dr. Rodolfo Monte 848, Morón), CIIPME – Centro Interdisciplinario de Investigaciones en Psicología Matemática y Experimental (Tte. Gral. Perón 2158, CABA: evaluaciones de 0 a 36 meses en Cámara Gesell y Programa de Reanimación Vincular para hogares conveniados con el GCBA), Hospital Municipal Emilio Zerboni (Lavalle y Moreno, San Antonio de Areco) y Hospital Municipal Materno Infantil de San Isidro (en trámite de incorporación). La cursada de 15 semanas combina 4 horas semanales de práctica en terreno en pequeños grupos con un tutor profesional de la institución y 1 clase teórica presencial obligatoria semanal en la Facultad. Incluye etapas preparatoria, de desarrollo (observación de díadas en pediatría, entrevistas en puerperio inmediato con EPP y grilla vincular, visitas parentales en UTIN, entrevistas a embarazadas, aplicación de escalas y trabajo en Cámara Gesell, reuniones de equipo, ateneos y supervisión institucional) y cierre con presentación oral de casos.',
        evaluacion: 'Promoción sin examen final con 75% de presentismo en las actividades obligatorias y obtención de 7 (siete) puntos como mínimo en cada instancia evaluativa. Se evalúa mediante: 1) Dos evaluaciones parciales consistentes en trabajos prácticos domiciliarios con articulación teórica, a entregar en la 5.ª semana (observación de un bebé o binomio madre-bebé / padre-bebé) y en la 10.ª semana (Entrevista Psicológica Perinatal, con instancia escrita y defensa oral en coloquio al cierre de la cursada, en la última fecha de teórico); 2) Informes periódicos (crónicas de observación); y 3) Concepto del tutor a cargo sobre las actividades desarrolladas en la institución.',
        bibliografia: [
          // Bibliografía obligatoria
          { autor: 'Lebovici, S.', titulo: 'El lactante, su madre y el psicoanalista. Las interacciones precoces', editorial: 'Amorrortu Editores', año: '1988', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Molénat, F.', titulo: 'Nacimientos. Para una ética de la prevención', editorial: 'Social-Ediciones', año: '2021', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A.', titulo: 'Cómo piensan los bebés en el siglo XXI (Vol. 2, comp.)', editorial: 'Lugar Editorial', año: '2022', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A. y Mercado, A.', titulo: 'Nacer y cuidar. Clínica Perinatal. Pacientes, contexto, teorías y técnicas', editorial: 'Lugar Editorial', año: '2020', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A.', titulo: 'Observando bebés. Técnicas de observación de la relación madre-bebé, padre-bebé', editorial: 'Lugar Editorial', año: '2016', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A.', titulo: 'Nacer y acompañar. Abordajes clínicos de la Psicología Perinatal', editorial: 'Lugar Editorial', año: '2013', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A., Misic, M. y Santos, S.', titulo: 'Dispositivos de Intervención Perinatalidades (DIP): Instrumentos en Salud Mental Perinatal', editorial: 'Premio Facultad de Psicología, UBA', año: '2011', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A., Paolini, C. y Mansilla, M.', titulo: 'Escala Argentina de Inteligencia Sensoriomotriz. Percentiles Nacionales', editorial: 'Revista Interdisciplinaria, 29(2) · Editorial CIIPCA', año: '2012', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Oiberman, A. y Santos, S.', titulo: '25 años acompañando el nacer y sus después: La Psicología Perinatal', editorial: 'Premio 2015 Facultad de Psicología, UBA', año: '2015', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Olza Fernández, I. y Marín Gabriel, M. A.', titulo: 'Neurobiología del vínculo materno filial: aplicaciones para la lactancia materna y/o artificial (en AEPap, ed., Curso de Actualización Pediatría 2014, pp. 29–39)', editorial: 'Exlibris Ediciones', año: '2014', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Paolini, C. I., Oiberman, A. y Mansilla, M.', titulo: 'Desarrollo cognitivo en la primera infancia: influencia de los factores de riesgo biológicos y ambientales (pp. 162–183)', editorial: 'Subjetividad y Procesos Cognitivos, 21(2)', año: '2017', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Santos, M. S.', titulo: 'Encontrarnos dentro de la incubadora. Escala de observación del proceso de vinculación madre-bebé durante la internación en Unidad de Cuidados Intensivos Neonatales (N-EOV-INC)', editorial: 'Lugar Editorial', año: '2017', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Stern, D.', titulo: 'La constelación maternal. La psicoterapia en las relaciones entre padres e hijos', editorial: 'Paidós', año: '1997', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' },
          { autor: 'Vega, E.', titulo: 'El psicoterapeuta en Neonatología. Rol y estilo personal', editorial: 'Lugar Editorial', año: '2006', tipo: 'Obligatoria', unidad: 'Bibliografía Obligatoria' }
        ]
      }
    ]
  },
  {
    id: 'juego-limites-discapacidad',
    nombre: 'El Juego en los Límites: el Psicoanálisis y la Clínica en Problemas en el Desarrollo Infantil.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Práctica sobre la discapacidad y trastornos graves del desarrollo en la infancia.',
    objetivos: ['Analizar la función del juego en la discapacidad.', 'Estudiar la posición del analista.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 722)', titular: 'Norma Bruner', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=722&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'problematica-clinica-ninez-adolescencia-familia',
    nombre: 'Problemática Clínica en Niñez , Adolescencia y Familia',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Abordaje integral de los conflictos familiares y su impacto en los hijos.',
    objetivos: ['Analizar la dinámica familiar.', 'Estudiar intervenciones en crisis familiares.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 726)', titular: 'María Eugenia Otero', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=726&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'practica-anorexias-bulimias',
    nombre: 'Práctica Clínica en Anorexias, Bulimias y Obesidad',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Inserción en dispositivos específicos de tratamiento de trastornos alimentarios.',
    objetivos: ['Analizar la posición subjetiva frente al alimento.', 'Estudiar el trabajo interdisciplinario.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 772)', titular: 'Osvaldo Rodríguez', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=772&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'perspectiva-antropologica-clinica',
    nombre: 'Una Perspectiva Antropológica en la Clínica',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Articulación entre los conceptos de cultura, sociedad y práctica clínica.',
    objetivos: ['Analizar la diversidad cultural en la consulta.', 'Estudiar el impacto de las creencias en la salud.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 779)', titular: 'Norberto Aldo Conti', link: 'http://academica.psi.uba.ar/Psi/Ver521.php?catedra=779&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-instituciones-publicas-complejidad',
    nombre: 'Clínica en las Instituciones Públicas. Dispositivos de Salud Mental en el Abordaje de la Complejidad',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Práctica sobre la gestión y atención en salud mental en contextos institucionales complejos.',
    objetivos: ['Analizar las políticas de salud mental.', 'Estudiar los dispositivos de red comunitaria.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 812)', titular: 'Marcelo Ferraro', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=812&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'abordaje-patologias-acto',
    nombre: 'Abordaje de las Patologías del Acto: la Clínica en los Bordes.',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Estudio de las actuaciones, pasajes al acto y conductas impulsivas.',
    objetivos: ['Diferenciar actuar-out y pasaje al acto.', 'Analizar la dirección de la cura en estos casos.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 817)', titular: 'Sandra Szmuszkowiez', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=817&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-trastornos-personalidad-psicosis',
    nombre: 'Clínica de los Trastornos de la Personalidad y las Psicosis',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Práctica clínica orientada a patologías graves y estructuras psicóticas.',
    objetivos: ['Estudiar el diagnóstico diferencial.', 'Analizar las intervenciones en la psicosis.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 820)', titular: 'Martín Etchevers', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=820&anio=2026&cuatrimestre=1', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'tratamiento-padecimiento-subjetivo-analitica',
    nombre: 'El Tratamiento el Padecimiento Subjetivo en la Experiencia Analítica',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Práctica sobre la dirección de la cura y los fundamentos del psicoanálisis aplicado.',
    objetivos: ['Analizar la demanda de análisis.', 'Estudiar el fin de análisis y la salida del tratamiento.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 822)', titular: 'María Luján Iuale', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=822&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'rol-psicologo-reproduccion-asistida',
    nombre: 'El Rol del Psicólogo en el Ámbito de las Tecnologías de Reproducción Humana Asistida',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Abordaje ético y psicológico de la infertilidad y las nuevas formas de parentalidad.',
    objetivos: ['Analizar el impacto de las TRHA en la subjetividad.', 'Estudiar el marco legal y ético.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 824)', titular: 'Elizabeth Ormart', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=824&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'psicologia-aeronautica-factores-humanos',
    nombre: 'Práctica Profesional en Psicología Aeronáutica y Factores Humanos',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Aplicación de la psicología en el ámbito de la aviación y la seguridad operacional.',
    objetivos: ['Estudiar el error humano.', 'Analizar el estrés y la fatiga en tripulaciones.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 851)', titular: 'Nicolás G. Machín', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=851&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'diagnostico-tratamiento-tea',
    nombre: 'Práctica Profesional en Diagnóstico y tratamiento en personas que presentan Trastorno del Espectro Autista – TEA',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Práctica especializada en la evaluación e intervención en autismo.',
    objetivos: ['Aprender instrumentos de detección temprana.', 'Estudiar modelos de intervención integral.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 857)', titular: 'Ana María D´Anna', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=857&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-sistemica-familia-pareja-entrenamiento',
    nombre: 'Clínica Sistémica: Familia y Pareja. Entrenamiento de Entrevistas de Familia y Pareja',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 1,
    descripcion: 'Entrenamiento práctico en técnicas de entrevista sistémica.',
    objetivos: ['Realizar genogramas.', 'Aprender técnicas de circularidad y reformulación.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 861)', titular: 'Valeria Wittner', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=861&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  },
  {
    id: 'clinica-analitica-psicosis',
    nombre: 'Clínica Analítica de las Psicosis',
    año: 6,
    ciclo: 'Prácticas',
    area: 'Área Clínica',
    cuatrimestre: 2,
    descripcion: 'Profundización en el tratamiento psicoanalítico de las psicosis.',
    objetivos: ['Analizar el desencadenamiento y la estabilización.', 'Estudiar el concepto de nudo borromeo.'],
    catedras: [{ nombre: 'Cátedra Única (Cód. 862)', titular: 'Martín Carlos Alomo', link: 'http://academica.psi.uba.ar/Psi/Ver521_.php?catedra=862&anio=2026&cuatrimestre=2', bibliografia: [] }],
    correlativas: ['Psicopatología', 'Salud Pública y Salud Mental', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo I', 'Teoría y Técnica de Exploración y Diagnóstico Psicológico. Módulo II']
  }
];
