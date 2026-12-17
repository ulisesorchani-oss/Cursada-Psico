import type { AutorProfile } from './autores';

export const AUTORES_TANDA_12: AutorProfile[] = [
  {
    id: 'ramos-mejia',
    nombre: 'José María Ramos Mejía',
    apellidoCorto: 'Ramos Mejía',
    matchKeys: ['ramos mejía', 'ramos mejia', 'ramos mejía, j.', 'ramos mejia, j.', 'las multitudes argentinas'],
    materiaIdsExtra: ['historia-psico', 'criminologia-2', 'psico-social', 'psico-juridica'],
    fechas: '1849 – 1914',
    origen: 'Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médico alienista, higienista, historiador y político porteño. Primer titular de la cátedra de Enfermedades Nerviosas en la UBA, fundador de la Asistencia Pública de Buenos Aires y maestro de José Ingenieros; autor de "Las multitudes argentinas" (1899), texto clásico de la psicología colectiva y la criminología positivista local.',
    biografia:
      'Nacido en Buenos Aires, José María Ramos Mejía fue una de las figuras bisagra de la medicina mental, el higienismo y la reflexión psicológica en la Argentina de fines del siglo XIX. Fundó el Círculo Médico Argentino y la Asistencia Pública de Buenos Aires, presidió el Departamento Nacional de Higiene y ocupó la primera cátedra de Enfermedades Nerviosas de la UBA —y hoy el Hospital General de Agudos "J. M. Ramos Mejía", sede de numerosas prácticas de la facultad, lleva su nombre.\n\nEn Psicología UBA es leído directamente en Criminología (Cát. II) y estudiado en Historia de la Psicología (Unidad 4: La psicología en la Argentina) como precursor de la psicología social y la psicopatología histórica: en "Las neurosis de los hombres célebres en la historia argentina" (1878) y sobre todo en "Las multitudes argentinas" (1899) trasladó la clínica neuropatológica y la psicología de las masas europea (Le Bon, Tarde, Charcot) al análisis de la sociedad inmigratoria porteña, formando a su discípulo y secretario José Ingenieros.',
    principalesAportes: [
      'Psicología de las multitudes en clave rioplatense ("Las multitudes argentinas", 1899): analizó el rol psicológico y político de las masas urbanas e inmigratorias en la formación de la nación argentina.',
      'Psicopatología histórica ("Las neurosis de los hombres célebres en la historia argentina", 1878–1882): pionero en aplicar categorías médicas y psicopatológicas al estudio de figuras históricas.',
      'Institucionalización de la neurología, la higiene pública y la criminología positivista: primer titular de Enfermedades Nerviosas en la UBA, fundador de la Asistencia Pública y mentor directo de José Ingenieros.'
    ],
    conceptosClave: [
      {
        termino: 'Multitud argentina',
        explicacion:
          'Categoría psicosocial con la que Ramos Mejía interpretó los comportamientos colectivos, el contagio emocional y la transformación cultural de la Buenos Aires inmigratoria.'
      },
      {
        termino: 'Positivismo alienista e higienista',
        explicacion:
          'Paradigma médico-social de entresiglos que articuló clínica neurológica, medicina legal, criminología y políticas estatales de salud pública.'
      },
      {
        termino: 'Psicopatología histórica',
        explicacion:
          'Lectura clínico-psiquiátrica de biografías y procesos históricos, antecedente de los debates argentinos sobre locura, genialidad y poder.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Las multitudes argentinas',
        año: '1899',
        resumen: 'Estudio fundacional de psicología colectiva y sociología positivista sobre las masas en la historia y la inmigración argentina (lectura en Criminología Cát. II).'
      },
      {
        titulo: 'Las neurosis de los hombres célebres en la historia argentina',
        año: '1878–1882',
        resumen: 'Ensayo pionero de psicopatología histórica sobre próceres y caudillos del siglo XIX.'
      },
      {
        titulo: 'La locura en la historia',
        año: '1895',
        resumen: 'Contribución al estudio psicopatológico de fenómenos religiosos, inquisitoriales y colectivos.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Charles Darwin', autorId: 'darwin', nota: 'Marco evolucionista y biologicista de fines del siglo XIX' },
      { nombre: 'Théodule-Armand Ribot', autorId: 'ribot', nota: 'Tradición psicopatológica francesa junto a Charcot y Gustave Le Bon' }
    ],
    influencioA: [
      { nombre: 'José Ingenieros', autorId: 'ingenieros', nota: 'Discípulo, secretario y continuador en psicopatología y criminología' },
      { nombre: 'Horacio G. Piñero', autorId: 'pinero', nota: 'Consolidación del campo neurológico y psicológico en la UBA' }
    ]
  },
  {
    id: 'korn',
    nombre: 'Alejandro Korn',
    apellidoCorto: 'Korn',
    matchKeys: ['alejandro korn', 'korn, a.', 'la libertad creadora'],
    materiaIdsExtra: ['historia-psico', 'problemas-filosoficos', 'etica-deontologia-ddhh'],
    fechas: '1860 – 1936',
    origen: 'San Vicente · La Plata · Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médico psiquiatra, filósofo y referente de la Reforma Universitaria de 1918. Director durante dos décadas del Hospital Neuropsiquiátrico de Melchor Romero (que hoy lleva su nombre) y decano de Filosofía y Letras UBA, lideró la reacción antipositivista argentina con su obra "La libertad creadora".',
    biografia:
      'Nacido en San Vicente (provincia de Buenos Aires), Alejandro Korn encarnó una síntesis singular entre la clínica psiquiátrica pública y la filosofía: dirigió durante más de veinte años el hospital alienista de Melchor Romero —donde promovió un trato más humano hacia los internados— y fue profesor y primer decano elegido democráticamente en la Facultad de Filosofía y Letras de la UBA tras la Reforma Universitaria de 1918.\n\nEn Historia de la Psicología en Argentina es la figura decisiva del giro antipositivista de los años 20: frente al determinismo biologicista de fines del siglo XIX, defendió en "La libertad creadora" (1922) el carácter irreductible de la conciencia, los valores y la libertad humana, abriendo el espacio intelectual en FFyL-UBA para la recepción de Bergson, Dilthey, la fenomenología y la Psicología de la Gestalt.',
    principalesAportes: [
      'Crítica del positivismo cientificista ("La libertad creadora", 1922): distingue el orden físico-causal del orden subjetivo y valorativo, defendiendo la libertad como creación histórica y ética.',
      'Reforma psiquiátrica temprana en Melchor Romero: impulsó mejoras institucionales y una mirada humanista en el hospital psiquiátrico provincial (hoy Hospital Interzonal Especializado "Dr. Alejandro Korn").',
      'Referente de la Reforma Universitaria de 1918 y maestro en FFyL-UBA: formó una generación de filósofos y psicólogos, y promovió la apertura a corrientes europeas no reduccionistas.'
    ],
    conceptosClave: [
      {
        termino: 'Libertad creadora',
        explicacion:
          'Conjunción de libertad económica y libertad ética por la cual el sujeto supera la coacción natural e histórica y produce valores.'
      },
      {
        termino: 'Reacción antipositivista',
        explicacion:
          'Movimiento filosófico argentino de las décadas de 1910–1930 que cuestionó el biologicismo determinista y reivindicó la especificidad de la conciencia y la cultura.'
      },
      {
        termino: 'Axiología (teoría de los valores)',
        explicacion:
          'Análisis de los valores éticos, estéticos y sociales como creaciones históricas del sujeto y no como hechos meramente biológicos.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'La libertad creadora',
        año: '1922',
        resumen: 'Obra cumbre de la filosofía argentina sobre conciencia, libertad y valores frente al positivismo.'
      },
      {
        titulo: 'Influencias filosóficas en la evolución nacional',
        año: '1912–1936',
        resumen: 'Recorrido histórico del pensamiento argentino desde la escolástica hasta el positivismo y su superación.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Immanuel Kant', autorId: 'kant', nota: 'Distinción entre causalidad natural y autonomía moral' },
      { nombre: 'Wilhelm Dilthey', autorId: 'dilthey', nota: 'Especificidad de las ciencias del espíritu frente a las ciencias naturales' }
    ],
    influencioA: [
      { nombre: 'Historia de la Psicología en la UBA', nota: 'Apertura antipositivista en Filosofía y Letras previa a la creación de la carrera' }
    ]
  },
  {
    id: 'pinero',
    nombre: 'Horacio G. Piñero',
    apellidoCorto: 'Piñero',
    matchKeys: ['horacio pinero', 'horacio piñero', 'piñero, h.', 'pinero, h.'],
    materiaIdsExtra: ['historia-psico', 'procesos-psico-basicos', 'neuro-fisiologia'],
    fechas: '1869 – 1919',
    origen: 'Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médico fisiólogo y pionero de la enseñanza universitaria de la psicología en la Argentina. Fundó los primeros laboratorios de psicología experimental en el Colegio Nacional de Buenos Aires (1898) y en la Facultad de Filosofía y Letras de la UBA (1901), y presidió la Sociedad de Psicología de Buenos Aires (1908).',
    biografia:
      'Formado como médico en la UBA y discípulo de la tradición psicopatológica francesa, Horacio G. Piñero fue el verdadero impulsor institucional de la psicología científica en la Argentina de entresiglos. En 1898 creó el primer laboratorio de psicología experimental en el Colegio Nacional de Buenos Aires y en 1901 inauguró el laboratorio de la Facultad de Filosofía y Letras de la UBA, donde dictó durante casi dos décadas la cátedra de Psicología Experimental y Fisiológica.\n\nEn Historia de la Psicología (Cát. I y II) es estudiado como figura fundacional del "primer nacimiento" de la psicología en Buenos Aires: combinó el modelo experimental alemán de Wundt con el método clínico-patológico francés de Charcot, Ribot y Janet, e impulsó en 1908 junto a José Ingenieros la Sociedad de Psicología de Buenos Aires, la primera de América Latina.',
    principalesAportes: [
      'Primeros laboratorios de psicología experimental de Sudamérica (1898 en el CNBA y 1901 en FFyL-UBA): equipados con instrumentos traídos de París y Leipzig para estudiar tiempos de reacción, atención, fatiga y sensopercepción.',
      'Cátedra de Psicología en Filosofía y Letras UBA (1901–1918): instaló la disciplina en el ámbito universitario argentino casi sesenta años antes de la creación de la carrera.',
      'Síntesis entre clínica francesa y laboratorio alemán: articuló la fisiología experimental (Wundt) con la psicología patológica francesa (Ribot, Charcot, Pierre Janet).',
      'Fundación de la Sociedad de Psicología de Buenos Aires (1908): primer espacio científico-institucional del campo psicológico en el país.'
    ],
    conceptosClave: [
      {
        termino: 'Psicología clínica y experimental de entresiglos',
        explicacion:
          'Modelo híbrido rioplatense que unía la medición de laboratorio con la observación clínica de fenómenos patológicos.'
      },
      {
        termino: 'Laboratorio de Psicología Experimental (FFyL-UBA)',
        explicacion:
          'Espacio fundado en 1901 que marcó el inicio formal de la enseñanza e investigación psicológica en la Universidad de Buenos Aires.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'La psicología experimental en la República Argentina',
        año: '1903',
        resumen: 'Conferencia presentada en París relatando la creación de los laboratorios y cátedras de psicología en Buenos Aires.'
      },
      {
        titulo: 'Trabajos de psicología normal y patológica',
        año: '1916',
        resumen: 'Recopilación de investigaciones y clases dictadas en la Facultad de Filosofía y Letras de la UBA.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Théodule-Armand Ribot', autorId: 'ribot', nota: 'Psicología patológica francesa y método clínico-experimental' },
      { nombre: 'Wilhelm Wundt', autorId: 'wundt', nota: 'Instrumentación y método del laboratorio de psicología experimental' }
    ],
    influencioA: [
      { nombre: 'José Ingenieros', autorId: 'ingenieros', nota: 'Colaboración directa en la cátedra de FFyL y en la Sociedad de Psicología de Buenos Aires' }
    ]
  },
  {
    id: 'ingenieros',
    nombre: 'José Ingenieros',
    apellidoCorto: 'Ingenieros',
    matchKeys: ['jose ingenieros', 'josé ingenieros', 'ingenieros, j.', 'ingenieros'],
    materiaIdsExtra: ['historia-psico', 'psico-juridica', 'psico-social', 'criminologia-2'],
    fechas: '1877 – 1925',
    origen: 'Palermo, Italia · Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médico psiquiatra, criminólogo, filósofo y ensayista de enorme proyección latinoamericana. Cofundador de la Sociedad de Psicología de Buenos Aires (1908), autor de "Principios de psicología" y "El hombre mediocre", y figura central del positivismo, la criminología y la Reforma Universitaria.',
    biografia:
      'Nacido en Palermo y llegado de niño a Buenos Aires, José Ingenieros fue uno de los intelectuales más leídos e influyentes de América Latina a comienzos del siglo XX. Médico psiquiatra, jefe del Servicio de Observación de Alienados, fundador de los "Archivos de Psiquiatría y Criminología" y profesor en la Facultad de Filosofía y Letras de la UBA, combinó la investigación científica positivista con el ensayo moral y el compromiso reformista.\n\nEn Psicología UBA es estudiado en Historia de la Psicología (Cát. I y II) y en Psicología Jurídica / Criminología: sus "Principios de psicología" (1911) fueron el primer gran tratado sistemático de psicología biológica publicado en el país, y su tesis "La simulación en la lucha por la vida" junto con sus estudios criminológicos muestran tanto los alcances como los límites y tensiones biopolíticas del higienismo y el positivismo argentino del centenario.',
    principalesAportes: [
      'Principios de psicología (1911): sistematización ambiciosa de la psicología como ciencia natural de las funciones psíquicas en evolución (psicología genética, biológica y social).',
      'Criminología clínica y psicopatología forense: creó el Instituto de Criminología de la Penitenciaría Nacional (1907) y dirigió los "Archivos de Psiquiatría y Criminología".',
      'Sociedad de Psicología de Buenos Aires (1908): cofundador y presidente junto a Horacio Piñero y Francisco de Veyga.',
      'Ensayo moral y Reforma Universitaria ("El hombre mediocre", 1913): impulsó el idealismo ético juvenil y apoyó decididamente la Reforma Universitaria de 1918.'
    ],
    conceptosClave: [
      {
        termino: 'Psicología biológica / evolucionista',
        explicacion:
          'Concepción de las funciones psíquicas como capacidades adaptativas surgidas en la evolución biológica y desarrolladas en la vida social.'
      },
      {
        termino: 'Simulación en la lucha por la vida',
        explicacion:
          'Análisis psicobiológico y social de los mecanismos de fingimiento y adaptación en contextos clínicos, jurídicos y cotidianos.'
      },
      {
        termino: 'Criminología positivista',
        explicacion:
          'Enfoque de entresiglos que articuló psiquiatría, medicina legal y control social —objeto de estudio crítico en Historia y Jurídica.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Principios de psicología',
        año: '1911',
        resumen: 'Primer gran tratado argentino de psicología científica de orientación biológica y evolucionista.'
      },
      {
        titulo: 'El hombre mediocre',
        año: '1913',
        resumen: 'Ensayo filosófico-psicológico clásico sobre la rutina social, la mediocridad y los ideales éticos.'
      },
      {
        titulo: 'La simulación de la locura',
        año: '1903',
        resumen: 'Estudio clínico-forense clásico sobre diagnóstico diferencial y peritaje psiquiátrico.'
      }
    ],
    influenciadoPor: [
      { nombre: 'José María Ramos Mejía', autorId: 'ramos-mejia', nota: 'Maestro y mentor directo en neurología, psicopatología y criminología' },
      { nombre: 'Charles Darwin', autorId: 'darwin', nota: 'Marco evolucionista y adaptativo aplicado a las funciones psíquicas' },
      { nombre: 'Horacio G. Piñero', autorId: 'pinero', nota: 'Trabajo conjunto en FFyL-UBA y la Sociedad de Psicología' },
      { nombre: 'Théodule-Armand Ribot', autorId: 'ribot', nota: 'Psicología patológica francesa' }
    ],
    influencioA: [
      { nombre: 'Historia de la Psicología y Criminología en Argentina', nota: 'Referente ineludible del período positivista y del ensayo latinoamericano' }
    ]
  },
  {
    id: 'garma',
    nombre: 'Ángel Garma',
    apellidoCorto: 'Garma',
    matchKeys: ['angel garma', 'ángel garma', 'garma, a.', 'garma'],
    materiaIdsExtra: [
      'historia-psico',
      'fisiopatologia-psicosomatica',
      'psicoanalisis-freud'
    ],
    fechas: '1904 – 1993',
    origen: 'Bilbao, España · Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médico psiquiatra y psicoanalista vasco-argentino formado en el Instituto Psicoanalítico de Berlín. Exiliado en Buenos Aires en 1938, fue cofundador y primer presidente de la Asociación Psicoanalítica Argentina (1942) y pionero mundial en medicina psicosomática y psicoanálisis de los sueños.',
    biografia:
      'Formado en psiquiatría en Madrid y en psicoanálisis en Berlín (donde se analizó con Theodor Reik y fue el primer psicoanalista español reconocido por la IPA), Ángel Garma llegó a Buenos Aires en 1938 escapando de la Guerra Civil Española. Allí se encontró con Enrique Pichon-Rivière, Celes Cárcamo, Arnaldo Rascovsky, Guillermo Ferrari Hardoy y Marie Langer, con quienes fundó en 1942 la Asociación Psicoanalítica Argentina (APA), siendo su primer presidente.\n\nEn Psicología UBA su nombre atraviesa la historia del psicoanálisis argentino y la clínica psicosomática: además de impulsar la formación analítica de las primeras generaciones porteñas (analizó a figuras clave de la APA y de la carrera), formuló aportes originales sobre el origen traumático de los sueños y sobre el sentido inconsciente de las enfermedades psicosomáticas (como la úlcera gastroduodenal y la jaqueca).',
    principalesAportes: [
      'Cofundación y primera presidencia de la APA (1942): aportó la legitimidad institucional de la IPA (formación berlinesa) que permitió consolidar el movimiento psicoanalítico en Argentina y América Latina.',
      'Teoría traumática de los sueños ("Psicoanálisis de los sueños", 1940): más allá de la realización de deseos, subrayó el papel de las situaciones traumáticas enmascaradas en la génesis onírica.',
      'Pionero en medicina psicosomática: estudió el simbolismo inconsciente, el masoquismo y los conflictos orales en afecciones orgánicas como la úlcera péptica y la cefalea.'
    ],
    conceptosClave: [
      {
        termino: 'Génesis traumática del sueño',
        explicacion:
          'Hipótesis de Garma según la cual los sueños no solo realizan deseos sino que elaboran de forma alucinatoria situaciones traumáticas.'
      },
      {
        termino: 'Psicosomática psicoanalítica',
        explicacion:
          'Lectura de síntomas orgánicos (como úlceras o jaquecas) en articulación con conflictos inconscientes y sometimiento a un superyó severo.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Psicoanálisis de los sueños',
        año: '1940',
        resumen: 'Primer gran libro de psicoanálisis publicado en Argentina, de enorme circulación internacional.'
      },
      {
        titulo: 'El psicoanálisis: teoría, clínica y técnica',
        año: '1962',
        resumen: 'Síntesis didáctica de su concepción clínica y técnica analítica.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Teoría de los sueños, metapsicología y técnica psicoanalítica' }
    ],
    influencioA: [
      { nombre: 'Enrique Pichon-Rivière', autorId: 'pichon-riviere', nota: 'Diálogo fundacional en la creación de la APA (1942)' },
      { nombre: 'Arminda Aberastury', autorId: 'aberastury', nota: 'Formación analítica y consolidación del núcleo fundador de la APA' }
    ]
  },
  {
    id: 'tobar-garcia',
    nombre: 'Carolina Tobar García',
    apellidoCorto: 'Tobar García',
    matchKeys: ['carolina tobar garcía', 'carolina tobar garcia', 'tobar garcía', 'tobar garcia'],
    materiaIdsExtra: [
      'historia-psico',
      'psico-educacional',
      'psicopatologia-infanto-juvenil',
      'psico-desarrollo-niñez',
      'salud-publica-mental'
    ],
    fechas: '1898 – 1962',
    origen: 'Quines, San Luis · Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Maestra normal, médica psiquiatra infantil y primera mujer médica legista de la Argentina (UBA). Pionera de la higiene mental escolar y creadora de las primeras Escuelas de Adaptación y educación especial del país; el emblemático Hospital Infanto Juvenil de Buenos Aires lleva su nombre.',
    biografia:
      'Nacida en Quines (San Luis), Carolina Tobar García se recibió primero de maestra normal y luego de médica y primera médica legista en la UBA. Becada en Estados Unidos (1931–1932, Universidad de Columbia) para especializarse en psiquiatría infantil y deficiencias mentales —en paralelo a la trayectoria de Telma Reca—, a su regreso trabajó en el Hospicio de las Mercedes, dirigió los consultorios de la Liga Argentina de Higiene Mental y fundó en 1942 la primera Escuela Primaria de Adaptación del país, impulsando la creación de escuelas diferenciales y la formación de docentes especializados.\n\nEn Historia de la Psicología (Cát. II) es estudiada junto a Telma Reca como pionera decisiva de la salud mental infantil y escolar en la Argentina: frente al determinismo hereditario de la época, sostuvo que el rendimiento y el desarrollo del niño dependen profundamente de su medio social y educativo, e incorporó aportes de Jean Piaget a la evaluación psicopedagógica. En 1968 se inauguró en su homenaje el Hospital Infanto Juvenil "Dra. Carolina Tobar García" en Barracas, institución de referencia y sede histórica de prácticas clínicas de Psicología UBA.',
    principalesAportes: [
      'Pionera de la psiquiatría infantil y la higiene mental escolar ("Higiene mental del escolar", 1945): articuló clínica médica, psicopedagogía y prevención en escuelas públicas.',
      'Creación de las Escuelas de Adaptación (1942) y de la educación especial argentina: diseñó dispositivos escolares diferenciados y cursos de capacitación docente para niños con dificultades del aprendizaje o discapacidad intelectual.',
      'Crítica al determinismo hereditario en la infancia: defendió el peso decisivo del entorno sociofamiliar y educativo en el rendimiento escolar e introdujo herramientas de psicología evolutiva (como Jean Piaget).',
      'Primera mujer médica legista y forense de la Argentina (UBA) y figura homenajeada en el Hospital Infanto Juvenil "Dra. Carolina Tobar García" (1968).'
    ],
    conceptosClave: [
      {
        termino: 'Higiene mental escolar',
        explicacion:
          'Enfoque preventivo e interdisciplinario que articula escuela, familia y consultorio médico-psicológico para acompañar el desarrollo infantil.'
      },
      {
        termino: 'Escuelas de Adaptación / educación diferencial',
        explicacion:
          'Dispositivos pedagógicos especializados creados desde 1942 para garantizar la escolarización y el acompañamiento de niños con dificultades del aprendizaje.'
      },
      {
        termino: 'Peso del medio social en el desarrollo',
        explicacion:
          'Tesis de Tobar García contra el fatalismo biológico: el rendimiento intelectual infantil no es puramente hereditario sino inseparable de sus condiciones sociales y educativas.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Higiene mental del escolar',
        año: '1945',
        resumen: 'Su obra más citada (tesis doctoral publicada por El Ateneo), basada en miles de casos escolares y de la Liga Argentina de Higiene Mental.'
      },
      {
        titulo: 'Temas de psiquiatría escolar',
        año: '1939',
        resumen: 'Compendio pionero sobre diagnóstico, prevención y abordaje psicopedagógico en la infancia.'
      },
      {
        titulo: 'Educación de los deficientes mentales en los Estados Unidos',
        año: '1933',
        resumen: 'Informe tras su beca en Columbia que sentó las bases programáticas para las escuelas diferenciales en la Argentina.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Jean Piaget', autorId: 'piaget', nota: 'Psicología evolutiva aplicada a la comprensión del desarrollo intelectual infantil' }
    ],
    influencioA: [
      { nombre: 'Telma Reca', autorId: 'telma-reca', nota: 'Generación pionera compartida en psiquiatría infantil e higiene mental en la Argentina' },
      { nombre: 'Hospital Infanto Juvenil "Dra. Carolina Tobar García"', nota: 'Inaugurado en 1968 en su homenaje; sede clave de prácticas clínicas de Psicología UBA' }
    ]
  },
  {
    id: 'telma-reca',
    nombre: 'Telma Reca',
    apellidoCorto: 'Telma Reca',
    matchKeys: ['telma reca', 'reca, t.', 'reca'],
    materiaIdsExtra: [
      'historia-psico',
      'psicopatologia-infanto-juvenil',
      'psico-desarrollo-niñez',
      'clinica-ninos-adolescentes'
    ],
    fechas: '1904 – 1979',
    origen: 'San Nicolás · Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médica pediatra, psiquiatra infantil y profesora fundadora de la carrera de Psicología en la UBA (1957). Creó el primer Consultorio de Higiene Mental Infantil en el Hospital de Clínicas (1934) y fundó el campo de la psicopatología y psicoterapia infanto-juvenil en la Argentina.',
    biografia:
      'Graduada con diploma de honor en Medicina en la UBA y becada en Estados Unidos (Vassar College y Universidad de Columbia), Telma Reca creó en 1934 el Consultorio de Higiene Mental Infantil en el Hospital de Clínicas —germen del Departamento de Psicología y Psicopatología de la Edad Evolutiva— y fue una de las grandes profesoras fundadoras de la carrera de Psicología en la UBA en 1957.\n\nEn Psicología UBA es recordada como una pionera luminosa de la clínica infantil y la formación de las primeras camadas de psicólogos: impulsó un enfoque integral, interdisciplinario y humanista que articulaba pediatría, psicoterapia infantil, familia y escuela, y tras su renuncia en 1966 (Noche de los Bastones Largos) fundó el CEAM (Centro de Estudios y Asistencia Médico-Psicológica de la Niñez y la Adolescencia), escuela clave para generaciones de clínicos.',
    principalesAportes: [
      'Fundación de la psiquiatría y psicología clínica infantil en Argentina: creó en 1934 el Consultorio de Higiene Mental Infantil del Hospital de Clínicas (UBA).',
      'Profesora fundadora de Psicología UBA (1957): titular de Psicología Evolutiva y Psicopatología Infanto-Juvenil, defendió con firmeza la inserción clínica de los primeros graduados en Psicología.',
      'Abordaje integral del niño, su familia y la escuela: propuso tratamientos psicoterapéuticos breves, expresivos y de orientación familiar frente al modelo custodial.',
      'Creación del CEAM (1967): institución de referencia en clínica e investigación infanto-juvenil tras la intervención universitaria de 1966.'
    ],
    conceptosClave: [
      {
        termino: 'Psicoterapia infantil integral',
        explicacion:
          'Abordaje clínico que contempla simultáneamente la singularidad psíquica del niño, su dinámica familiar y su inserción escolar.'
      },
      {
        termino: 'Higiene mental infantil',
        explicacion:
          'Perspectiva preventiva y asistencial temprana orientada a detectar y acompañar padecimientos de la infancia fuera del encierro.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Psicoterapia en la infancia',
        año: '1951',
        resumen: 'Manual pionero en lengua española sobre evaluación y tratamiento psicoterapéutico de niños.'
      },
      {
        titulo: 'Problemas psicopatológicos en pediatría',
        año: '1961',
        resumen: 'Clásico sobre el cruce entre pediatría, salud mental y clínica infanto-juvenil.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Psicoanálisis integrado con la clínica pediátrica y evolutiva' }
    ],
    influencioA: [
      { nombre: 'Clínica Infanto-Juvenil en Psicología UBA', nota: 'Formación de las primeras promociones de psicólogos clínicos de niños y adolescentes' }
    ]
  },
  {
    id: 'marie-langer',
    nombre: 'Marie Langer',
    apellidoCorto: 'Marie Langer',
    matchKeys: ['marie langer', 'langer, m.', 'maternidad y sexo'],
    materiaIdsExtra: [
      'historia-psico',
      'estudios-genero',
      'teoria-tecnica-grupos',
      'salud-publica-mental'
    ],
    fechas: '1910 – 1987',
    origen: 'Viena, Austria · Buenos Aires, Argentina · México',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médica y psicoanalista austríaco-argentina, cofundadora de la APA (1942), pionera del psicoanálisis de la mujer ("Maternidad y sexo"), de la psicoterapia de grupo y de la articulación entre psicoanálisis, marxismo y salud mental comunitaria (Grupo Plataforma).',
    biografia:
      'Nacida en Viena —donde se formó en el Instituto Psicoanalítico de Viena y participó como médica voluntaria en las Brigadas Internacionales durante la Guerra Civil Española—, Marie ("Mimí") Langer se radicó en Buenos Aires y fue en 1942 la única mujer entre los seis fundadores de la Asociación Psicoanalítica Argentina (APA).\n\nEn Psicología UBA su trayectoria atraviesa Historia de la Psicología, Estudios de Género, Teoría y Técnica de Grupos y Salud Pública: su libro "Maternidad y sexo" (1951) inauguró el estudio psicoanalítico de la subjetividad femenina en América Latina; cofundó la Asociación Argentina de Psicología y Psicoterapia de Grupo; y en 1971 encabezó la ruptura del grupo "Plataforma" para llevar el psicoanálisis a los hospitales públicos y a la salud mental comunitaria. Amenazada por la Triple A en 1974, se exilió en México, donde siguió formando profesionales y apoyó la salud mental en Nicaragua.',
    principalesAportes: [
      'Psicoanálisis y subjetividad femenina ("Maternidad y sexo", 1951): obra pionera sobre sexualidad, embarazo, parto y conflictos psicosomáticos femeninos desde una perspectiva kleiniana y crítica.',
      'Psicoterapia psicoanalítica de grupo: cofundó la AAPPG y escribió junto a Grinberg y Rodrigué el clásico "Psicoterapia del grupo" (1957).',
      'Grupo Plataforma y "Cuestionamos" (1971): impulsó la apertura del psicoanálisis hacia el hospital público, los trabajadores y el compromiso político-social en salud mental.'
    ],
    conceptosClave: [
      {
        termino: 'Maternidad y conflictos femeninos',
        explicacion:
          'Exploración clínica de las fantasías inconscientes, mandatos culturales y expresiones psicosomáticas ligadas a la sexualidad y la maternidad.'
      },
      {
        termino: 'Psicoanálisis y salud mental comunitaria',
        explicacion:
          'Proyecto ético-político de sacar al psicoanálisis del consultorio privado elitista para integrarlo en equipos públicos e institucionales.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Maternidad y sexo',
        año: '1951',
        resumen: 'Estudio psicoanalítico pionero sobre la vida sexual y reproductiva de las mujeres.'
      },
      {
        titulo: 'Cuestionamos (comp.)',
        año: '1971',
        resumen: 'Compilación emblemática del debate entre psicoanálisis, instituciones y compromiso social.'
      },
      {
        titulo: 'Memoria, historia y diálogo psicoanalítico',
        año: '1981',
        resumen: 'Testimonio autobiográfico que cruza Viena, España, Buenos Aires y el exilio en México.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Formación directa en el Instituto Psicoanalítico de Viena' },
      { nombre: 'Melanie Klein', autorId: 'klein', nota: 'Relaciones objetales tempranas aplicadas a la clínica femenina y grupal' },
      { nombre: 'Karl Marx', autorId: 'marx', nota: 'Articulación crítica entre psicoanálisis, historia y lucha social' }
    ],
    influencioA: [
      { nombre: 'Ana María Fernández', autorId: 'ana-maria-fernandez', nota: 'Genealogía feminista y grupal en el psicoanálisis argentino' },
      { nombre: 'Eduardo Pavlovsky', autorId: 'pavlovsky', nota: 'Ruptura del grupo Plataforma y clínica grupal comprometida' }
    ]
  },
  {
    id: 'goldenberg',
    nombre: 'Mauricio Goldenberg',
    apellidoCorto: 'Goldenberg',
    matchKeys: ['mauricio goldenberg', 'goldenberg, m.', 'policlinico de lanus', 'policlínico de lanús'],
    materiaIdsExtra: ['historia-psico', 'salud-publica-mental', 'psico-preventiva'],
    fechas: '1916 – 2006',
    origen: 'Buenos Aires, Argentina · Washington D. C., Estados Unidos',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Médico psiquiatra y sanitarista, creador en 1956 del legendario Servicio de Psicopatología del Policlínico de Lanús —primer servicio de salud mental en un hospital general de América Latina— y figura clave en la reforma psiquiátrica argentina y la inserción hospitalaria de los primeros psicólogos UBA.',
    biografia:
      'Formado como médico en la UBA y discípulo de Enrique Pichon-Rivière, Mauricio Goldenberg revolucionó la salud mental argentina al crear en 1956 el Servicio de Psicopatología del Policlínico "Gregorio Aráoz Alfaro" de Lanús (actual Hospital Evita). Frente al modelo manicomial asilar, "el Lanús" demostró que la salud mental podía abordarse en un hospital general con internaciones breves, consultorios externos, hospital de día, interconsulta, psicoterapias grupales, trabajo comunitario y equipos interdisciplinarios.\n\nEn Historia de la Psicología y Salud Pública y Salud Mental su nombre es sinónimo de reforma hospitalaria y apertura profesional: fue uno de los primeros en abrir las puertas del hospital público a las primeras camadas de psicólogos graduados de la UBA (en plena disputa por sus incumbencias), creando la primera residencia en salud mental y formando a referentes como Emiliano Galende, Valentín Barenblit y Vicente Galli.',
    principalesAportes: [
      'Servicio de Psicopatología del Policlínico de Lanús (1956–1972): primer servicio de salud mental en hospital general de Latinoamérica, modelo de referencia de la OPS/OMS.',
      'Equipo interdisciplinario e inserción de psicólogos en hospitales públicos: integró a las primeras promociones de Psicología UBA en consultorios externos, interconsulta, grupos e investigación.',
      'Reforma antimanicomial y salud mental comunitaria: priorizó el hospital de día, el trabajo con familias, la extensión barrial y la formación de residencias interdisciplinarias.'
    ],
    conceptosClave: [
      {
        termino: 'Modelo Lanús (salud mental en hospital general)',
        explicacion:
          'Dispositivo asistencial, docente y comunitario alternativo al manicomio, con internaciones breves, hospital de día, interconsulta y trabajo en red.'
      },
      {
        termino: 'Interdisciplina en salud mental',
        explicacion:
          'Trabajo horizontal entre psiquiatras, psicólogos, trabajadores sociales y enfermería para abordar el sufrimiento psíquico en su contexto.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Salud mental y hospital general (escritos y conferencias del Servicio de Lanús)',
        año: '1956–1972',
        resumen: 'Documentos fundacionales sobre la reforma psiquiátrica y los dispositivos de atención en comunidad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Enrique Pichon-Rivière', autorId: 'pichon-riviere', nota: 'Psiquiatría dinámica, grupos operativos y vínculo terapéutico' }
    ],
    influencioA: [
      { nombre: 'Emiliano Galende', autorId: 'galende', nota: 'Salud mental comunitaria y reforma psiquiátrica argentina' },
      { nombre: 'Alicia Stolkiner', autorId: 'stolkiner', nota: 'Tradición sanitarista e interdisciplinaria en Salud Pública UBA' }
    ]
  },
  {
    id: 'perosio',
    nombre: 'Beatriz Perosio',
    apellidoCorto: 'Perosio',
    matchKeys: ['beatriz perosio', 'perosio, b.', 'perosio'],
    materiaIdsExtra: ['historia-psico', 'etica-deontologia-ddhh', 'salud-publica-mental'],
    fechas: '1947 – 1978',
    origen: 'Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Psicóloga egresada de la UBA, presidenta de la Asociación de Psicólogos de Buenos Aires (APBA) y de la Federación de Psicólogos de la República Argentina (FePRA). Secuestrada y desaparecida en 1978 durante la última dictadura, es símbolo de la lucha por la autonomía profesional y los derechos humanos en Psicología UBA.',
    biografia:
      'Graduada de la carrera de Psicología de la UBA en 1970, Beatriz Perosio trabajó en clínica infantil, jardines comunitarios y dispositivos de salud mental pública, mientras asumía un liderazgo gremial notable: a los 29 años fue elegida presidenta de la Asociación de Psicólogos de Buenos Aires (APBA) y poco después presidenta de la Federación de Psicólogos de la República Argentina (FePRA), articulando la defensa de la carrera, el derecho a ejercer psicoterapia frente a la restrictiva Ley 17.132 y la solidaridad con colegas perseguidos.\n\nEl 8 de agosto de 1978 fue secuestrada de su lugar de trabajo por un grupo de tareas de la dictadura cívico-militar y permanece desaparecida (vista en el centro clandestino El Vesubio). En la Facultad de Psicología de la UBA su memoria ocupa un lugar emblemático en Historia de la Psicología y en Ética y Derechos Humanos —incluso aulas, cátedras y premios de la FePRA llevan su nombre como emblema de compromiso ético y democrático.',
    principalesAportes: [
      'Defensa de la autonomía profesional del psicólogo: desde la presidencia de la APBA y la FePRA encabezó la lucha gremial contra la Ley 17.132 ("auxiliar del médico"), sembrando el camino que culminaría en la Ley 23.277 de 1985.',
      'Articulación entre psicología, educación y salud mental comunitaria: impulsó prácticas psicológicas accesibles y ligadas a los derechos de las infancias y los sectores populares.',
      'Memoria y Derechos Humanos en Psicología UBA: su figura representa a las decenas de estudiantes, docentes y graduados de Psicología desaparecidos durante el terrorismo de Estado.'
    ],
    conceptosClave: [
      {
        termino: 'Autonomía gremial y profesional',
        explicacion:
          'Lucha colectiva por el reconocimiento legal y científico del psicólogo como profesional independiente de la tutela médica.'
      },
      {
        termino: 'Ética y Derechos Humanos en el ejercicio profesional',
        explicacion:
          'Compromiso democrático de la práctica psicológica frente al autoritarismo y la vulneración de derechos.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Documentos y declaraciones institucionales de APBA y FePRA',
        año: '1976–1978',
        resumen: 'Intervenciones gremiales en defensa de las incumbencias profesionales y de la carrera de Psicología en plena dictadura.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Fernando Ulloa', autorId: 'ulloa', nota: 'Psicología institucional, ética y compromiso en salud mental' },
      { nombre: 'José Bleger', autorId: 'bleger', nota: 'Psicohigiene y rol social del psicólogo' }
    ],
    influencioA: [
      { nombre: 'Ley 23.277 y Ética y Derechos Humanos en Psicología UBA', nota: 'Legado gremial y símbolo de memoria y compromiso democrático' }
    ]
  }
];
