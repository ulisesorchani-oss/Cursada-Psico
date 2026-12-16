import type { AutorProfile } from './autores';

export const AUTORES_TANDA_11: AutorProfile[] = [
  {
    id: 'seneca',
    nombre: 'Lucio Anneo Séneca',
    apellidoCorto: 'Séneca',
    matchKeys: ['seneca', 'séneca', 'lucio anneo seneca', 'lucio anneo séneca'],
    materiaIdsExtra: [
      'historia-psico',
      'problemas-filosoficos',
      'etica-deontologia-ddhh',
      'psico-clinica-psicoterapias-2'
    ],
    fechas: '4 a. C. – 65 d. C.',
    origen: 'Córdoba, Hispania · Roma, Imperio Romano',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo del estoicismo romano, dramaturgo y estadista. Sus cartas y tratados sobre las pasiones, la ira, la brevedad de la vida y el examen diario de conciencia constituyen un eslabón clave en la genealogía del cuidado de sí (Foucault, Hadot) y en las raíces filosóficas de la psicoterapia cognitiva.',
    biografia:
      'Nacido en Córdoba y figura central del estoicismo imperial romano, Lucio Anneo Séneca convirtió la filosofía en un arte terapéutico orientado a gobernar las pasiones y cultivar la serenidad interior frente a la adversidad, la pérdida y el miedo a la muerte. Sus "Cartas a Lucilio" inauguran una forma íntima de escritura epistolar como práctica de autoexamen y dirección espiritual.\n\nEn Psicología UBA aparece de modo transversal en Historia de la Psicología (Cát. I, seminarios sobre Foucault y la genealogía de la subjetividad), Problemas Filosóficos y Psicoterapias Cognitivas: Michel Foucault estudió detenidamente el examen de conciencia nocturno de Séneca como una "tecnología del yo" anterior a la confesión cristiana, mientras que Pierre Hadot lo retomó como referente de los "ejercicios espirituales" y la TCC contemporánea reconoce en su análisis de la ira y la anticipación catastrófica un antecedente directo de la reestructuración cognitiva.',
    principalesAportes: [
      'Análisis cognitivo-moral de las pasiones ("De la ira"): concibe las pasiones destructivas no como impulsos ciegos sino como juicios de valor precipitados que el sujeto asiente y puede examinar.',
      'Examen de conciencia y escritura de sí ("Cartas a Lucilio"): práctica cotidiana de revisar las propias acciones y pensamientos al final del día, estudiada por Foucault como antecedente clave de las técnicas modernas de subjetivación.',
      'Premeditatio malorum y gestión del tiempo ("Sobre la brevedad de la vida"): ejercicio anticipatorio para reducir el impacto de la incertidumbre y distinguir lo esencial de la dispersión cotidiana.',
      'Puente entre filosofía antigua y psicoterapia: junto con Epicteto y Marco Aurelio, conforma el trípode estoico que nutre la hermenéutica del sujeto (Foucault), los ejercicios espirituales (Hadot) y la Terapia Cognitivo-Conductual.'
    ],
    conceptosClave: [
      {
        termino: 'Cuidado de sí (cura sui)',
        explicacion:
          'Atención deliberada y sostenida sobre los propios juicios, hábitos y afectos para alcanzar autonomía interior y coherencia entre pensamiento y acción.'
      },
      {
        termino: 'Examen de conciencia',
        explicacion:
          'Balance sereno y no punitivo de las acciones del día que Séneca practicaba cada noche —analizado por Foucault como dispositivo formativo del sujeto occidental.'
      },
      {
        termino: 'Ataraxia / Tranquillitas animi',
        explicacion:
          'Serenidad del ánimo no entendida como insensibilidad fría, sino como estabilidad interior frente a los vaivenes de la fortuna.'
      },
      {
        termino: 'Premeditatio malorum',
        explicacion:
          'Anticipación reflexiva de posibles adversidades para desactivar la sorpresa paralizante y templar el miedo.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Cartas morales a Lucilio',
        año: 'c. 62–65 d. C.',
        resumen: '124 epístolas sobre el tiempo, la amistad, la angustia, el duelo y la práctica cotidiana de la filosofía.'
      },
      {
        titulo: 'Sobre la brevedad de la vida',
        año: '49 d. C.',
        resumen: 'Ensayo clásico sobre la experiencia subjetiva del tiempo y cómo desperdiciamos la existencia en ocupaciones vacías.'
      },
      {
        titulo: 'De la ira',
        año: 'c. 41–52 d. C.',
        resumen: 'Tratado fenomenológico y terapéutico sobre la génesis, los juicios implícitos y el apaciguamiento de la cólera.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Zenón de Citio y el Estoicismo antiguo', nota: 'Ética de la virtud y teoría de las pasiones' },
      { nombre: 'Platón', autorId: 'platon', nota: 'Cuidado del alma y diálogo filosófico' }
    ],
    influencioA: [
      { nombre: 'Michel Foucault', autorId: 'foucault', nota: 'Tecnologías del yo y hermenéutica del sujeto en la Antigüedad tardía' },
      { nombre: 'Pierre Hadot', autorId: 'hadot', nota: 'La filosofía como ejercicio espiritual y modo de vida' },
      { nombre: 'Aaron T. Beck', autorId: 'beck', nota: 'Antecedente filosófico del papel de los juicios en el malestar emocional' }
    ]
  },
  {
    id: 'epicteto',
    nombre: 'Epicteto',
    apellidoCorto: 'Epicteto',
    matchKeys: ['epicteto', 'epictetus'],
    materiaIdsExtra: [
      'historia-psico',
      'problemas-filosoficos',
      'psico-clinica-psicoterapias-2',
      'clinica-cognitivo-comportamental'
    ],
    fechas: '50 – 135 d. C.',
    origen: 'Hierápolis, Frigia · Nicópolis, Grecia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo estoico grecorromano que nació esclavo y fundó su escuela en Nicópolis. Su distinción entre lo que depende de nosotros y lo que no —"no nos perturban las cosas, sino las opiniones que tenemos de ellas"— es la piedra angular filosófica citada explícitamente por Albert Ellis y Aaron Beck en la TCC.',
    biografia:
      'Nacido esclavo en Hierápolis (actual Turquía) y manumitido en Roma tras estudiar con Musonio Rufo, Epicteto no escribió libros: sus enseñanzas orales fueron compiladas por su discípulo Flavio Arriano en las "Disertaciones" y el célebre "Enquiridión" (Manual). Para Epicteto, la libertad interior depende de la "prohairesis" (facultad de elección y asentimiento frente a las representaciones).\n\nEn Psicología UBA su huella es doblemente reconocible: en Psicoterapias Cognitivas (Psicoterapias II y Clínica Cognitivo-Comportamental), tanto Albert Ellis (TREC, modelo ABC) como Aaron T. Beck lo citan literalmente como el precursor filosófico del principio cognitivo según el cual el malestar emocional no proviene directamente del acontecimiento (A) sino de la creencia o interpretación (B); y en Historia de la Psicología / Problemas Filosóficos, a través de Foucault y Pierre Hadot sobre el arte de examinar las representaciones.',
    principalesAportes: [
      'Dicotomía del control: distinción radical entre lo que depende de nosotros (juicios, deseos, aversiones, elecciones) y lo que no depende de nosotros (cuerpo, reputación, fortuna, opinión ajena).',
      'Principio cognitivo del malestar ("Enquiridión", §5): "Lo que perturba a los hombres no son las cosas, sino las opiniones y juicios sobre las cosas" —cita fundacional de la TREC (Ellis) y la Terapia Cognitiva (Beck).',
      'Examen crítico de las representaciones (phantasíai): no asentir automáticamente a la primera impresión emocional, sino someterla a escrutinio racional antes de actuar (antecedente del registro de pensamientos automáticos).',
      'Prohairesis (elección moral): núcleo inalienable de la agencia humana que nadie puede coaccionar externamente.'
    ],
    conceptosClave: [
      {
        termino: 'Dicotomía del control',
        explicacion:
          'Separar con lucidez aquello sobre lo que tenemos agencia directa (nuestros juicios y conductas) de aquello que escapa a nuestro control, reduciendo la ansiedad y la impotencia.'
      },
      {
        termino: 'Prohairesis',
        explicacion:
          'Capacidad reflexiva de elegir cómo responder y qué asentimiento dar a las representaciones que se nos presentan.'
      },
      {
        termino: 'Examen de las representaciones',
        explicacion:
          'Pausa crítica ante un pensamiento o impresión intensa ("eres solo una apariencia, no lo que aparentas ser"), precursora directa del cuestionamiento cognitivo.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Enquiridión (Manual)',
        año: 'c. 125 d. C.',
        resumen: 'Compendio breve y punzante de reglas prácticas para la serenidad, el juicio y la libertad interior.'
      },
      {
        titulo: 'Disertaciones por Arriano',
        año: 'c. 108 d. C.',
        resumen: 'Transcripción de las clases dialogadas de Epicteto sobre libertad, miedo, deseo y responsabilidad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sócrates y el Estoicismo antiguo', nota: 'Examen de sí y ética de la autonomía' },
      { nombre: 'Lucio Anneo Séneca', autorId: 'seneca', nota: 'Tradición estoica imperial sobre pasiones y cuidado de sí' }
    ],
    influencioA: [
      { nombre: 'Albert Ellis', autorId: 'ellis', nota: 'Base filosófica explícita del modelo ABC en la Terapia Racional Emotiva Conductual' },
      { nombre: 'Aaron T. Beck', autorId: 'beck', nota: 'Antecedente directo del rol mediador de las cogniciones en la emoción' },
      { nombre: 'Michel Foucault', autorId: 'foucault', nota: 'Análisis del examen de las representaciones en La hermenéutica del sujeto' },
      { nombre: 'Pierre Hadot', autorId: 'hadot', nota: 'Las tres disciplinas estoicas (deseo, acción y asentimiento)' }
    ]
  },
  {
    id: 'san-agustin',
    nombre: 'San Agustín de Hipona',
    apellidoCorto: 'San Agustín',
    matchKeys: ['san agustin', 'san agustín', 'agustin de hipona', 'agustín de hipona'],
    materiaIdsExtra: [
      'historia-psico',
      'problemas-filosoficos',
      'psico-fenomenologica-existencial'
    ],
    fechas: '354 – 430',
    origen: 'Tagaste · Hipona (Norte de África, Imperio Romano)',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo y teólogo bisagra entre la Antigüedad y la Edad Media. Sus "Confesiones" inauguran la autobiografía psicológica y la exploración radical de la interioridad, la memoria, el tiempo subjetivo y la voluntad dividida —anticipando el cogito cartesiano y la fenomenología de Husserl y Ricoeur.',
    biografia:
      'Nacido en Tagaste (actual Argelia), formado en retórica y filosofía neoplatónica antes de su conversión al cristianismo y su labor como obispo de Hipona, Agustín marcó de forma indeleble la concepción occidental de la subjetividad. Con su célebre giro hacia la interioridad ("no salgas fuera, vuelve a ti mismo; en el hombre interior habita la verdad"), desplazó el centro de gravedad filosófico hacia la experiencia en primera persona.\n\nEn Historia de la Psicología y Problemas Filosóficos es una pieza clave del puente entre Platón/Aristóteles y Descartes: su argumento "si fallor, sum" ("si me equivoco, existo") anticipa en doce siglos el cogito cartesiano; sus célebres análisis de la memoria ("palacios de la memoria") y del tiempo como "distensión del alma" (distentio animi) en el Libro XI de las "Confesiones" son retomados directamente por Husserl, Heidegger, Wittgenstein (que abre las "Investigaciones filosóficas" citándolo) y Paul Ricoeur.',
    principalesAportes: [
      'Invención de la interioridad y la introspección ("Confesiones"): primera gran fenomenología autobiográfica del deseo, la culpa, el hábito, el duelo y la división interna de la voluntad.',
      'Teoría psicológica del tiempo (Libro XI de las "Confesiones"): el tiempo no es solo medida astronómica sino "distentio animi" —presente del pasado (memoria), presente del presente (atención) y presente del futuro (expectativa).',
      'Precursor del cogito ("Si fallor, sum"): incluso dudando o equivocándome tengo certeza indubitable de mi propia existencia consciente —antecedente directo de Descartes.',
      'Teoría del lenguaje y del signo ("De Magistro"): relación entre palabra exterior y comprensión interior, punto de partida de la crítica de Wittgenstein al modelo agustiniano del lenguaje.'
    ],
    conceptosClave: [
      {
        termino: 'Interioridad (homo interior)',
        explicacion:
          'Espacio reflexivo en primera persona donde el sujeto se examina a sí mismo, piedra fundacional de la subjetividad moderna.'
      },
      {
        termino: 'Distentio animi (tiempo subjetivo)',
        explicacion:
          'Experiencia vivida del tiempo como tensión del alma entre memoria (pasado), atención (presente) y espera (futuro).'
      },
      {
        termino: 'Si fallor, sum',
        explicacion:
          'Argumento contra el escepticismo radical ("si me engaño, existo") que prefigura el cogito ergo sum cartesiano.'
      },
      {
        termino: 'Voluntad dividida',
        explicacion:
          'Experiencia del conflicto interior entre querer y no poder querer del todo, antecedente de la reflexión moderna sobre el conflicto psíquico.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Confesiones',
        año: '397–400',
        resumen: 'Autobiografía filosófica y psicológica célebre por sus análisis de la infancia, el deseo, la memoria (Libro X) y el tiempo (Libro XI).'
      },
      {
        titulo: 'La ciudad de Dios',
        año: '413–426',
        resumen: 'Obra monumental sobre historia, comunidad y el argumento "si fallor, sum" (Libro XI, 26).'
      },
      {
        titulo: 'De Trinitate (Sobre la Trinidad)',
        año: '399–419',
        resumen: 'Profundo análisis psicológico de la tríada mente: memoria, inteligencia y voluntad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Platón', autorId: 'platon', nota: 'Dualismo alma–cuerpo, iluminación y búsqueda de la verdad interior (vía Plotino)' }
    ],
    influencioA: [
      { nombre: 'René Descartes', autorId: 'descartes', nota: 'Antecedente directo del cogito y la certeza de la conciencia reflexiva' },
      { nombre: 'Edmund Husserl', autorId: 'husserl', nota: 'Fenomenología de la conciencia interna del tiempo' },
      { nombre: 'Ludwig Wittgenstein', autorId: 'wittgenstein', nota: 'Punto de partida de las Investigaciones filosóficas sobre el aprendizaje del lenguaje' },
      { nombre: 'Paul Ricoeur', autorId: 'ricoeur', nota: 'Análisis de la aporía del tiempo en Tiempo y narración' }
    ]
  },
  {
    id: 'tomas-de-aquino',
    nombre: 'Santo Tomás de Aquino',
    apellidoCorto: 'Tomás de Aquino',
    matchKeys: ['tomas de aquino', 'tomás de aquino', 'santo tomas', 'santo tomás', 'aquino'],
    materiaIdsExtra: ['historia-psico', 'problemas-filosoficos', 'etica-deontologia-ddhh'],
    fechas: '1225 – 1274',
    origen: 'Roccasecca, Italia · París, Francia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo y teólogo dominico, cumbre de la escolástica medieval. Sintetizó el pensamiento de Aristóteles con la tradición cristiana, desarrollando una minuciosa psicología filosófica de las facultades del alma, la percepción, las pasiones, el hábito y la intencionalidad del conocimiento.',
    biografia:
      'Nacido en Roccasecca y maestro en la Universidad de París, Tomás de Aquino elaboró en la "Suma de Teología" y en su comentario al "De Anima" de Aristóteles la síntesis filosófica más influyente de la Edad Media. Contra el dualismo platónico-agustiniano radical, defendió la unidad sustancial (hilemórfica) de cuerpo y alma: el ser humano no es un espíritu encerrado en un cuerpo, sino una unidad viva donde todo conocimiento intelectual parte de los sentidos ("nada hay en el intelecto que antes no haya estado en los sentidos").\n\nEn el arco histórico de la psicología es el eslabón central entre Aristóteles y la escolástica moderna (Francisco Suárez): su tratado sobre las pasiones del alma (Prima Secundae de la "Suma"), su análisis de los sentidos internos (sentido común, imaginación, cogitativa y memoria) y su noción escolástica de "esse intentionale" (existencia intencional del objeto en la mente) fueron retomados siglos después por Franz Brentano para fundar el concepto moderno de intencionalidad en psicología y fenomenología.',
    principalesAportes: [
      'Unidad cuerpo–alma (hilemorfismo tomista): rechaza el dualismo extremo afirmando que el alma racional es la forma sustancial del cuerpo, integrando lo biológico, lo sensitivo y lo racional.',
      'Psicología de las facultades y sentidos internos: sistematiza la arquitectura cognitiva medieval (sentidos externos + cuatro sentidos internos: sentido común, imaginación, estimativa/cogitativa y memoria) y la abstracción intelectual.',
      'Tratado de las pasiones del alma ("Suma de Teología", I-II, qq. 22–48): clasificación exhaustiva de las pasiones concupiscibles (amor, deseo, gozo, odio, aversión, tristeza) e irascibles (esperanza, temor, audacia, ira), con enorme eco en la filosofía moderna de los afectos.',
      'Intencionalidad cognoscitiva (esse intentionale): el conocer consiste en recibir la forma del objeto de modo intencional (no físico), antecedente directo de la intencionalidad en Franz Brentano y Edmund Husserl.'
    ],
    conceptosClave: [
      {
        termino: 'Unidad hilemórfica cuerpo–alma',
        explicacion:
          'El ser humano es una única sustancia compuesta de cuerpo y alma, lo que supera la idea del cuerpo como mera "cárcel" del alma.'
      },
      {
        termino: 'Sentidos internos (imaginación, cogitativa, memoria)',
        explicacion:
          'Facultades intermedias entre la sensación pura y el intelecto que permiten integrar percepciones, evaluar lo conveniente o peligroso y conservar experiencias.'
      },
      {
        termino: 'Pasiones del alma y hábitos',
        explicacion:
          'Dinámica afectiva articulada con la razón y la voluntad mediante la formación de hábitos estables (virtudes y vicios).'
      },
      {
        termino: 'Esse intentionale (intencionalidad)',
        explicacion:
          'Modo específico en que el objeto conocido existe "en" la mente que lo aprehende, raíz escolástica del concepto moderno de intencionalidad psíquica.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Suma de Teología (en especial Tratado del Hombre I, qq. 75–89 y Tratado de las Pasiones I-II, qq. 22–48)',
        año: '1265–1274',
        resumen: 'Compendio sistemático que contiene su antropología filosófica, teoría del conocimiento y psicología de las pasiones.'
      },
      {
        titulo: 'Comentario al De Anima de Aristóteles',
        año: 'c. 1267–1268',
        resumen: 'Lectura rigurosa y original del tratado aristotélico sobre el alma, la percepción y el intelecto.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Aristóteles', autorId: 'aristoteles', nota: 'Hilemorfismo, De Anima, ética de la virtud y teoría del conocimiento' },
      { nombre: 'San Agustín de Hipona', autorId: 'san-agustin', nota: 'Interioridad, memoria y síntesis teológico-filosófica' }
    ],
    influencioA: [
      { nombre: 'Francisco Suárez', autorId: 'suarez', nota: 'Base escolástica sistematizada y debatida en las Disputaciones metafísicas' },
      { nombre: 'Franz Brentano', autorId: 'brentano', nota: 'Recuperación del concepto de intencionalidad como marca de lo psíquico' },
      { nombre: 'René Descartes', autorId: 'descartes', nota: 'Interlocutor escolástico constante en las Meditaciones metafísicas' }
    ]
  },
  {
    id: 'suarez',
    nombre: 'Francisco Suárez',
    apellidoCorto: 'Suárez',
    matchKeys: ['francisco suarez', 'francisco suárez', 'suarez, f.', 'suárez, f.'],
    materiaIdsExtra: ['historia-psico', 'problemas-filosoficos'],
    fechas: '1548 – 1617',
    origen: 'Granada, España · Coímbra, Portugal',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo y teólogo jesuita, cumbre de la escolástica moderna (Escuela de Salamanca). Sus "Disputaciones metafísicas" (1597) fueron el gran manual donde se formaron Descartes, Spinoza, Leibniz y Wolff —el eslabón olvidado que une a Aristóteles y Tomás de Aquino con la filosofía moderna del sujeto.',
    biografia:
      'Conocido como el "Doctor Eximius", Francisco Suárez enseñó en Salamanca, Roma, Alcalá y Coímbra, y escribió las "Disputaciones metafísicas" (1597), el primer gran tratado sistemático e independiente de metafísica de la historia occidental. Su obra circuló por toda Europa —tanto en universidades católicas como protestantes— y moldeó el vocabulario filosófico de la modernidad.\n\nAunque rara vez figura en los programas estándar de grado, es el "elefante en la habitación" entre la Antigüedad/Edad Media y Descartes: Descartes se formó en el colegio jesuita de La Flèche leyendo a Suárez (y lo cita explícitamente en sus "Respuestas a las Cuartas Objeciones"), y Spinoza, Leibniz, Wolff y hasta Heidegger y Brentano debatieron con su distinción entre concepto formal y concepto objetivo, su noción de sustancia y su tratado "De Anima" sobre las facultades del alma.',
    principalesAportes: [
      'Puente entre escolástica y modernidad ("Disputaciones metafísicas", 1597): sistematizó la ontología moderna (ens ut sic) y el vocabulario de sustancia, modo, esencia y existencia que heredan Descartes, Spinoza y Leibniz.',
      'Concepto formal vs. concepto objetivo: distinción entre el acto mental de concebir y el contenido representado —pieza clave que desemboca en la teoría cartesiana de las ideas y, siglos después, en la intencionalidad de Franz Brentano.',
      'Tratado "De Anima" (psicología filosófica): analiza la unidad del alma y sus potencias (sensibilidad, imaginación, entendimiento y voluntad), poniendo el acento en la actividad cognoscitiva del sujeto.',
      'Derecho de gentes y libertad humana ("De Legibus"): defendió la soberanía popular frente al absolutismo y el carácter libre de la voluntad racional.'
    ],
    conceptosClave: [
      {
        termino: 'Concepto formal y concepto objetivo',
        explicacion:
          'Diferencia entre el acto psíquico por el cual la mente concibe algo (formal) y la realidad u objeto tal como aparece representado ante la mente (objetivo).'
      },
      {
        termino: 'Realidad objetiva de las ideas',
        explicacion:
          'Noción escolástica sistematizada por Suárez que Descartes adopta directamente en la Tercera Meditación Metafísica.'
      },
      {
        termino: 'Ontología sistemática',
        explicacion:
          'Tratamiento autónomo del ente en cuanto ente, desprendido del comentario lineal de Aristóteles, que abre paso a la metafísica moderna.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Disputaciones metafísicas',
        año: '1597',
        resumen: 'Obra monumental de 54 disputaciones que sirvió de texto de referencia a toda la filosofía moderna europea.'
      },
      {
        titulo: 'Commentaria una cum quaestionibus in libros Aristotelis De Anima',
        año: '1621 (póst.)',
        resumen: 'Tratado sobre el alma, la percepción, la imaginación, el intelecto y la voluntad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Aristóteles', autorId: 'aristoteles', nota: 'Metafísica y tratado De Anima' },
      { nombre: 'Santo Tomás de Aquino', autorId: 'tomas-de-aquino', nota: 'Síntesis escolástica reinterpretada con autonomía crítica' }
    ],
    influencioA: [
      { nombre: 'René Descartes', autorId: 'descartes', nota: 'Vocabulario de sustancia, modos y realidad objetiva de las ideas' },
      { nombre: 'Baruch Spinoza', autorId: 'spinoza', nota: 'Conceptos de causa sui, sustancia y distinción de razón' },
      { nombre: 'Franz Brentano', autorId: 'brentano', nota: 'Antecedente escolástico de la intencionalidad de los fenómenos psíquicos' },
      { nombre: 'Martin Heidegger', autorId: 'heidegger', nota: 'Interlocutor clave en la genealogía de la ontología moderna (Los problemas fundamentales de la fenomenología)' }
    ]
  },
  {
    id: 'bacon',
    nombre: 'Francis Bacon',
    apellidoCorto: 'Bacon',
    matchKeys: ['francis bacon', 'bacon, f.', 'novum organum'],
    materiaIdsExtra: ['problemas-filosoficos', 'historia-psico', 'metodologia-inv'],
    fechas: '1561 – 1626',
    origen: 'Londres, Inglaterra',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Filósofo, jurista y estadista inglés, pionero del método científico moderno y del empirismo inductivo. En el "Novum organum" (1620) formuló su célebre teoría de los "ídolos" de la mente —los sesgos perceptivos, lingüísticos y culturales que distorsionan el conocimiento.',
    biografia:
      'Nacido en Londres y Lord Canciller de Inglaterra, Francis Bacon propuso una "Gran Instauración" del saber destinada a reemplazar la lógica silogística heredada de Aristóteles por un método experimental e inductivo orientado al dominio técnico de la naturaleza ("saber es poder").\n\nEn Psicología UBA es bibliografía obligatoria en Problemas Filosóficos en Psicología (Módulo II · La constitución del sujeto en la modernidad, con el "Novum organum") y un referente clave en Historia de la Psicología y Metodología: su célebre clasificación de los cuatro "ídolos" (de la tribu, de la caverna, del foro y del teatro) constituye una de las primeras teorías sistemáticas sobre los sesgos cognitivos y los obstáculos epistemológicos (línea que luego profundizan Bachelard y, en psicología cognitiva, Daniel Kahneman).',
    principalesAportes: [
      'Teoría de los cuatro ídolos ("Novum organum", 1620): tipología de las ilusiones y sesgos que deforman el juicio humano —ídolos de la tribu (propios de la especie), de la caverna (individuales), del foro (del lenguaje) y del teatro (dogmas teóricos).',
      'Método inductivo-experimental: propone partir de observaciones sistemáticas y "tablas" de presencia, ausencia y grados, buscando casos negativos para depurar hipótesis (antecedente de la metodología experimental y de la falsación).',
      'Saber es poder (scientia potentia est): vincula el conocimiento científico con la transformación práctica del mundo, inaugurando el ethos técnico de la modernidad (luego criticado por Horkheimer y Adorno en "Dialéctica de la Ilustración").'
    ],
    conceptosClave: [
      {
        termino: 'Ídolos de la tribu y de la caverna',
        explicacion:
          'Sesgos universales de la mente humana (como buscar regularidades inexistentes o sesgo de confirmación) y sesgos propios de la historia, educación y temperamento de cada individuo.'
      },
      {
        termino: 'Ídolos del foro y del teatro',
        explicacion:
          'Confusiones nacidas del lenguaje cotidiano (foro) y de la adhesión acrítica a sistemas filosóficos o dogmas de escuela (teatro).'
      },
      {
        termino: 'Inducción eliminativa',
        explicacion:
          'Procedimiento empírico que no se conforma con acumular ejemplos favorables sino que busca sistemáticamente contraejemplos para descartar explicaciones falsas.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Novum organum',
        año: '1620',
        resumen: 'Aforismos sobre la interpretación de la naturaleza, la teoría de los ídolos y el método científico inductivo.'
      },
      {
        titulo: 'La nueva Atlántida',
        año: '1627 (póst.)',
        resumen: 'Utopía científica que imagina una institución dedicada a la investigación experimental colectiva.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Aristóteles', autorId: 'aristoteles', nota: 'Interlocutor crítico: el Novum organum se plantea frente al Organon aristotélico' }
    ],
    influencioA: [
      { nombre: 'John Locke', autorId: 'locke', nota: 'Tradición empirista británica y primacía de la experiencia' },
      { nombre: 'Gaston Bachelard', autorId: 'bachelard', nota: 'Antecedente directo de la noción de obstáculo epistemológico' },
      { nombre: 'Max Horkheimer', autorId: 'horkheimer', nota: 'Crítica a la razón instrumental en Dialéctica de la Ilustración (junto a Adorno)' }
    ]
  },
  {
    id: 'hobbes',
    nombre: 'Thomas Hobbes',
    apellidoCorto: 'Hobbes',
    matchKeys: ['thomas hobbes', 'hobbes, t.', 'hobbes'],
    materiaIdsExtra: [
      'historia-psico',
      'problemas-filosoficos',
      'psico-social',
      'psico-politica-2'
    ],
    fechas: '1588 – 1679',
    origen: 'Westport · Hardwick Hall, Inglaterra',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo político y materialista inglés, autor del "Leviatán" (1651). Pionero del mecanicismo aplicado a la mente, del asociacionismo de las ideas y de la teoría moderna del contrato social —interlocutor directo de Descartes y referencia clásica en Historia de la Psicología y Psicología Política.',
    biografia:
      'Contemporáneo mayor de Descartes —a cuyas "Meditaciones" redactó las Terceras Objeciones desde una postura estrictamente materialista—, Thomas Hobbes extendió el paradigma físico-mecanicista de Galileo a la vida psíquica y a la organización política. Para Hobbes, toda sensación, imaginación y pensamiento surge del movimiento de los cuerpos, y el deseo (apetito y aversión) gobierna la acción humana.\n\nEn Psicología UBA se lo trabaja en Historia de la Psicología (como precursor del empirismo mecanicista y de la asociación de ideas), en Psicología Social y Psicología Política (el "estado de naturaleza", el miedo a la muerte violenta y la cesión de poder al soberano en el "Leviatán"), y resuena en la lectura freudiana de la agresividad en "El malestar en la cultura" ("homo homini lupus").',
    principalesAportes: [
      'Materialismo y psicología mecanicista ("Leviatán", Parte I: "Del hombre"): rechaza la sustancia inmaterial cartesiana y explica sensación, memoria, imaginación y pasiones en términos de movimiento corporal.',
      'Precursor del asociacionismo: distingue cadenas de pensamientos libres y reguladas por el deseo o el fin buscado, abriendo la tradición que desarrollarán Locke y Hume.',
      'Teoría del contrato social ("Leviatán", 1651): ante la inseguridad del estado de naturaleza ("guerra de todos contra todos"), los individuos pactan transferir su fuerza a un poder común soberano para garantizar la paz.'
    ],
    conceptosClave: [
      {
        termino: 'Estado de naturaleza y contrato social',
        explicacion:
          'Hipótesis política sobre la convivencia sin ley común ("el hombre es el lobo del hombre") que justifica la institución artificial del Estado mediante un pacto.'
      },
      {
        termino: 'Psicología mecanicista',
        explicacion:
          'Explicación de la percepción, la imaginación ("sensación debilitada") y las pasiones como efectos del movimiento material.'
      },
      {
        termino: 'Asociación de pensamientos',
        explicacion:
          'Encadenamiento de representaciones mentales según su contigüidad original en la experiencia sensorial o según un propósito deliberado.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Leviatán',
        año: '1651',
        resumen: 'Obra cumbre cuya Parte I ("Del hombre") constituye un tratado de psicología de las pasiones, el lenguaje y la imaginación antes de fundar la teoría política del Estado.'
      },
      {
        titulo: 'Terceras Objeciones a las Meditaciones de Descartes',
        año: '1641',
        resumen: 'Crítica materialista clásica al dualismo mente–cuerpo cartesiano.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Francis Bacon', autorId: 'bacon', nota: 'Colaboración temprana (fue su secretario) y giro empírico-moderno' },
      { nombre: 'Galileo Galilei', nota: 'Modelo geométrico y mecanicista del movimiento' }
    ],
    influencioA: [
      { nombre: 'John Locke', autorId: 'locke', nota: 'Empirismo británico y teoría del contrato social (en clave liberal)' },
      { nombre: 'Jean-Jacques Rousseau', autorId: 'rousseau', nota: 'Debate directo sobre el estado de naturaleza y el pacto social' },
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Eco del "homo homini lupus" en El malestar en la cultura' }
    ]
  },
  {
    id: 'spinoza',
    nombre: 'Baruch Spinoza',
    apellidoCorto: 'Spinoza',
    matchKeys: ['spinoza', 'baruch spinoza', 'espinosa'],
    materiaIdsExtra: [
      'problemas-filosoficos',
      'historia-psico',
      'psicoanalisis-freud',
      'psico-clinica-psicoterapias-1'
    ],
    fechas: '1632 – 1677',
    origen: 'Ámsterdam · La Haya, Países Bajos',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo neerlandés de origen sefardí que demolió el dualismo cartesiano afirmando que mente y cuerpo son una misma realidad bajo dos atributos. Su teoría del "conatus", los afectos y el deseo es bibliografía obligatoria en Problemas Filosóficos y clave en Deleuze, Lacan y Damasio.',
    biografia:
      'Excomulgado de la comunidad judía de Ámsterdam a los 23 años por la radicalidad de sus ideas y dedicado a pulir lentes ópticas para preservar su independencia intelectual, Baruch Spinoza escribió la "Ética demostrada según el orden geométrico" (publicada póstumamente en 1677), una de las obras más audaces de la historia de la filosofía.\n\nEn Psicología UBA es lectura obligatoria en Problemas Filosóficos en Psicología (Módulo II: "Ética", Libros I y III) y atraviesa múltiples debates contemporáneos: su rechazo del dualismo mente–cuerpo anticipó el monismo de doble aspecto en neurociencias (celebrado por Antonio Damasio en "En busca de Spinoza"); su definición del deseo como esencia del ser humano ("no deseamos algo porque lo juzgamos bueno, sino que lo juzgamos bueno porque lo deseamos") y su geopolítica de los afectos alegres y tristes son centrales en Gilles Deleuze, Jacques Lacan y la psicología social y comunitaria.',
    principalesAportes: [
      'Monismo y paralelismo psicofísico ("Ética", Libro II): mente y cuerpo no son dos sustancias separadas que interactúan misteriosamente (como en Descartes), sino dos expresiones (atributos) de una única realidad ("el orden y conexión de las ideas es el mismo que el orden y conexión de las cosas").',
      'Conatus y deseo ("Ética", Libro III): toda cosa se esfuerza por perseverar en su ser (conatus); cuando ese esfuerzo se refiere a mente y cuerpo a la vez se llama apetito, y cuando es consciente de sí, deseo (cupiditas).',
      'Geometría de los afectos: distingue afectos activos y pasivos (pasiones), y entre alegría (aumento de la potencia de obrar) y tristeza (disminución de la potencia de obrar) —eje central de la ética afectiva en Deleuze y la salud mental contemporánea.',
      'Crítica a la ilusión del libre albedrío absoluto: los humanos se creen libres porque son conscientes de sus deseos pero ignoran las causas que los determinan —intuición que resuena directo en el psicoanálisis freudiano.'
    ],
    conceptosClave: [
      {
        termino: 'Conatus',
        explicacion:
          'Esfuerzo constitutivo de todo ser por perseverar en su existencia y desplegar su potencia de obrar y pensar.'
      },
      {
        termino: 'Paralelismo mente–cuerpo',
        explicacion:
          'La mente es la "idea del cuerpo": todo lo que ocurre en el cuerpo tiene su correlato simultáneo en el pensamiento, sin jerarquía ni causalidad misteriosa entre dos sustancias.'
      },
      {
        termino: 'Afectos (alegría y tristeza)',
        explicacion:
          'Variaciones de nuestra potencia de actuar: la alegría señala un encuentro que compone y aumenta nuestra potencia; la tristeza, uno que la disminuye.'
      },
      {
        termino: 'Nadie sabe lo que puede un cuerpo',
        explicacion:
          'Fórmula célebre de la Ética (III, prop. 2, esc.) que subraya que el cuerpo excede lo que la conciencia cree controlar de él.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Ética demostrada según el orden geométrico',
        año: '1677 (póst.)',
        resumen: 'Su obra maestra: ontología monista (Libro I), naturaleza de la mente (Libro II), origen de los afectos (Libro III), servidumbre (Libro IV) y libertad (Libro V).'
      },
      {
        titulo: 'Tratado teológico-político',
        año: '1670',
        resumen: 'Defensa pionera de la libertad de pensamiento, la democracia y la crítica histórica de los dogmas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'René Descartes', autorId: 'descartes', nota: 'Punto de partida racionalista cuyo dualismo Spinoza supera radicalmente' },
      { nombre: 'Francisco Suárez', autorId: 'suarez', nota: 'Vocabulario ontológico de sustancia, atributos y causa sui' }
    ],
    influencioA: [
      { nombre: 'Gilles Deleuze', autorId: 'deleuze', nota: 'Spinoza: Filosofía práctica y ontología de los afectos y la inmanencia' },
      { nombre: 'Antonio Damasio', autorId: 'damasio', nota: 'En busca de Spinoza: neurobiología de la emoción y unidad mente–cuerpo' },
      { nombre: 'Lev S. Vygotsky', autorId: 'vygotsky', nota: 'Proyecto inconcluso de una teoría histórico-cultural de las emociones inspirada en Spinoza' },
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'El deseo como esencia del hombre en el Seminario 11' }
    ]
  },
  {
    id: 'locke',
    nombre: 'John Locke',
    apellidoCorto: 'Locke',
    matchKeys: ['john locke', 'locke, j.', 'locke'],
    materiaIdsExtra: ['problemas-filosoficos', 'historia-psico', 'procesos-psico-basicos'],
    fechas: '1632 – 1704',
    origen: 'Wrington · High Laver, Inglaterra',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo y médico inglés, fundador del empirismo moderno y del liberalismo político. En el "Ensayo sobre el entendimiento humano" (1690) rechazó las ideas innatas ("tabula rasa"), analizó sensación y reflexión, y formuló la teoría moderna de la identidad personal basada en la memoria y la conciencia.',
    biografia:
      'Formado en medicina y filosofía en Oxford y figura decisiva de la Ilustración británica, John Locke se propuso investigar el origen, la certeza y los límites del entendimiento humano. Contra el innatismo racionalista de Descartes, sostuvo que la mente nace como un "papel en blanco" (tabula rasa) que la experiencia va escribiendo a través de la sensación (experiencia externa) y la reflexión (experiencia interna de las propias operaciones mentales).\n\nEn Psicología UBA es bibliografía obligatoria en Problemas Filosóficos en Psicología (Módulo II: "Ensayo sobre el entendimiento humano", Libro II) y autor central en Historia de la Psicología: su distinción entre cualidades primarias y secundarias, su capítulo sobre la "asociación de ideas" y su tesis revolucionaria de que la identidad personal no descansa en una sustancia anímica sino en la continuidad de la conciencia y la memoria fundan gran parte de la psicología empírica moderna.',
    principalesAportes: [
      'Crítica a las ideas innatas ("tabula rasa"): todo el material del conocimiento proviene de la experiencia —sensación y reflexión— combinando ideas simples en ideas complejas.',
      'Teoría psicológica de la identidad personal: una persona sigue siendo la misma en el tiempo en la medida en que la conciencia y la memoria enlazan sus experiencias pasadas con el presente.',
      'Asociación de ideas: introdujo explícitamente la expresión "asociación de ideas" para explicar conexiones habituales (incluso irracionales o fóbicas) entre representaciones, inspirando al asociacionismo y luego al conductismo.',
      'Cualidades primarias y secundarias: distingue propiedades objetivas de los cuerpos (extensión, forma, movimiento) de cualidades experienciales producidas en el sujeto (color, sonido, sabor).'
    ],
    conceptosClave: [
      {
        termino: 'Tabula rasa (papel en blanco)',
        explicacion:
          'Metáfora empirista que niega ideas innatas previas a la experiencia y afirma que el conocimiento se construye a partir de la sensación y la reflexión.'
      },
      {
        termino: 'Sensación y reflexión',
        explicacion:
          'Las dos fuentes de todas nuestras ideas: la percepción de los objetos externos (sensación) y la observación interna de los actos de nuestra propia mente (reflexión).'
      },
      {
        termino: 'Identidad personal como continuidad de la conciencia',
        explicacion:
          'Criterio psicológico (y forense) de la persona basado en la memoria y la apropiación consciente de las propias acciones.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Ensayo sobre el entendimiento humano',
        año: '1690',
        resumen: 'Obra fundacional del empirismo moderno sobre el origen de las ideas, el lenguaje, la memoria y la identidad personal.'
      },
      {
        titulo: 'Dos tratados sobre el gobierno civil',
        año: '1689',
        resumen: 'Clásico del contractualismo moderno, los derechos naturales y la división de poderes.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Francis Bacon', autorId: 'bacon', nota: 'Primacía de la experiencia y la observación empírica' },
      { nombre: 'René Descartes', autorId: 'descartes', nota: 'Interlocutor crítico respecto del innatismo y la noción de idea' }
    ],
    influencioA: [
      { nombre: 'David Hume', autorId: 'hume', nota: 'Radicalización escéptica del empirismo y la asociación de ideas' },
      { nombre: 'Immanuel Kant', autorId: 'kant', nota: 'Contrapunto empirista que motiva la síntesis crítica' },
      { nombre: 'Wilhelm Wundt', autorId: 'wundt', nota: 'Herencia del análisis de elementos simples y complejos de la experiencia consciente' }
    ]
  },
  {
    id: 'rousseau',
    nombre: 'Jean-Jacques Rousseau',
    apellidoCorto: 'Rousseau',
    matchKeys: ['rousseau', 'jean-jacques rousseau', 'rousseau, j.'],
    materiaIdsExtra: [
      'historia-psico',
      'psico-desarrollo-niñez',
      'psico-educativa-prof',
      'problemas-filosoficos'
    ],
    fechas: '1712 – 1778',
    origen: 'Ginebra, Suiza · Ermenonville, Francia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo ginebrino de la Ilustración cuya obra "Emilio, o De la educación" (1762) revolucionó la concepción moderna de la infancia como etapa con leyes propias —no un adulto en miniatura— e inspiró la psicología evolutiva, la pedagogía moderna y el pensamiento político del contrato social.',
    biografia:
      'Nacido en Ginebra y figura inclasificable de la Ilustración francesa, Jean-Jacques Rousseau cuestionó el optimismo tecnocrático de su época afirmando que el progreso de las ciencias y la desigualdad social pueden corromper la sensibilidad natural. Sus tres grandes aportes —"El contrato social", "Emilio" y sus "Confesiones"— redefinieron a la vez la política moderna, la educación y la escritura autobiográfica.\n\nEn Psicología UBA aparece citado en Formación General (Psicología Evolutiva / Niñez, Educacional e Historia de la Psicología): al reconocer que "el niño tiene maneras de ver, pensar y sentir que le son propias", Rousseau sentó las bases filosóficas de la psicología del desarrollo (directamente reivindicado por el Instituto Jean-Jacques Rousseau de Ginebra, donde trabajó Jean Piaget) y de la antropología moderna (Claude Lévi-Strauss lo llamó el "fundador de las ciencias del hombre").',
    principalesAportes: [
      'Descubrimiento moderno de la infancia ("Emilio", 1762): rompe con la visión del niño como "adulto pequeño" y plantea etapas evolutivas sucesivas que requieren una pedagogía respetuosa del desarrollo natural.',
      'Contrato social y voluntad general ("El contrato social", 1762): funda la legitimidad política en la soberanía popular y la autonomía ciudadana.',
      'Crítica de la alienación social y la desigualdad ("Discurso sobre el origen de la desigualdad"): distingue el "amor de sí" (preservación sana) del "amor propio" (comparación competitiva nacida en sociedad).',
      'Autobiografía moderna ("Confesiones"): exploración sin filtros de la intimidad, las pasiones y la memoria personal.'
    ],
    conceptosClave: [
      {
        termino: 'Especificidad de la infancia',
        explicacion:
          'Reconocimiento de la niñez como etapa autónoma con modos propios de conocer, sentir y aprender —antecedente directo de la psicología genética.'
      },
      {
        termino: 'Amor de sí vs. amor propio',
        explicacion:
          'Distinción entre el impulso natural de autoconservación y empatía (piedad) frente al amor propio narcisista y competitivo engendrado por la mirada social.'
      },
      {
        termino: 'Voluntad general',
        explicacion:
          'Principio del pacto democrático orientado al bien común por encima de la mera suma de intereses particulares.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Emilio, o De la educación',
        año: '1762',
        resumen: 'Tratado filosófico-pedagógico fundacional sobre el desarrollo del niño y del adolescente.'
      },
      {
        titulo: 'El contrato social',
        año: '1762',
        resumen: 'Obra capital de la teoría política moderna sobre libertad, igualdad y soberanía popular.'
      },
      {
        titulo: 'Confesiones',
        año: '1782 (póst.)',
        resumen: 'Hito de la autobiografía psicológica moderna.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Thomas Hobbes', autorId: 'hobbes', nota: 'Interlocutor crítico sobre el estado de naturaleza y el pacto social' },
      { nombre: 'John Locke', autorId: 'locke', nota: 'Empirismo pedagógico y teoría contractualista' }
    ],
    influencioA: [
      { nombre: 'Immanuel Kant', autorId: 'kant', nota: 'Inspiración directa de la autonomía moral ("Rousseau me puso en el buen camino")' },
      { nombre: 'Jean Piaget', autorId: 'piaget', nota: 'Tradición ginebrina (Instituto J.-J. Rousseau) sobre la especificidad del desarrollo infantil' },
      { nombre: 'Claude Lévi-Strauss', autorId: 'levi-strauss', nota: 'Reivindicado como fundador de la etnología y las ciencias del hombre' }
    ]
  },
  {
    id: 'darwin',
    nombre: 'Charles Darwin',
    apellidoCorto: 'Darwin',
    matchKeys: ['darwin', 'charles darwin', 'darwin, c.'],
    materiaIdsExtra: [
      'historia-psico',
      'neuro-fisiologia',
      'biologia-comportamiento',
      'procesos-psico-basicos',
      'psico-desarrollo-niñez'
    ],
    fechas: '1809 – 1882',
    origen: 'Shrewsbury · Downe, Inglaterra',
    corriente: 'Desarrollo y Cognición',
    resumenCorto:
      'Naturalista británico creador de la teoría de la evolución por selección natural ("El origen de las especies", 1859). Transformó radicalmente la psicología al situar a la mente y a las emociones humanas en continuidad filogenética con el resto de los animales —base del funcionalismo, la etología, el apego y la psicobiología.',
    biografia:
      'Tras su célebre viaje de cinco años a bordo del HMS Beagle (incluyendo su paso por la Patagonia y el Río de la Plata), Charles Darwin publicó "El origen de las especies" (1859), "El origen del hombre" (1871) y "La expresión de las emociones en el hombre y en los animales" (1872), obra fundacional para la psicología comparada y afectiva.\n\nEn Psicología UBA atraviesa múltiples materias del Ciclo de Formación General y Electivas (Historia de la Psicología, Neurofisiología, Biología del Comportamiento, Procesos Básicos y Desarrollo): Freud lo incluyó como la segunda gran "herida narcisista" de la humanidad (entre Copérnico y el propio psicoanálisis), William James construyó el funcionalismo sobre la función adaptativa de la conciencia, John Bowlby apoyó su teoría del apego en la etología darwiniana y la psicología cognitiva contemporánea estudia las emociones básicas a partir de sus observaciones sobre la expresión facial.',
    principalesAportes: [
      'Evolución por selección natural ("El origen de las especies", 1859): explica la diversidad biológica y conductual por variación heredable y éxito adaptativo, rompiendo la separación metafísica entre el ser humano y el resto de los seres vivos.',
      'Psicología de las emociones ("La expresión de las emociones en el hombre y en los animales", 1872): demostró el carácter adaptativo y transcultural de las expresiones emocionales (base de la psicología afectiva y de la etología).',
      'Impulso a la psicología comparada, evolutiva y diferencial: promovió el estudio del desarrollo infantil (publicó un célebre diario biográfico sobre su hijo) y de las diferencias individuales.',
      'Segunda herida narcisista (Freud): descentró al ser humano de su lugar privilegiado en la naturaleza, abriendo paso a pensar lo pulsional y lo biológico en la subjetividad.'
    ],
    conceptosClave: [
      {
        termino: 'Selección natural y adaptación',
        explicacion:
          'Mecanismo evolutivo por el cual los rasgos (morfológicos y conductuales) que favorecen la supervivencia y reproducción tienden a conservarse en una población.'
      },
      {
        termino: 'Continuidad filogenética',
        explicacion:
          'Las capacidades cognitivas, sociales y emocionales humanas comparten raíces evolutivas con otras especies animales.'
      },
      {
        termino: 'Expresión emocional adaptativa',
        explicacion:
          'Las expresiones faciales y corporales cumplen funciones comunicativas y de supervivencia heredadas filogenéticamente.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El origen de las especies',
        año: '1859',
        resumen: 'Obra fundacional de la biología evolutiva moderna que transformó toda las ciencias humanas y naturales.'
      },
      {
        titulo: 'La expresión de las emociones en el hombre y en los animales',
        año: '1872',
        resumen: 'Clásico directo de la psicología de la emoción y la etología comparada.'
      },
      {
        titulo: 'El origen del hombre',
        año: '1871',
        resumen: 'Extiende explícitamente el análisis evolutivo a las facultades mentales, sociales y morales humanas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Charles Lyell y Thomas Malthus', nota: 'Gradualismo geológico y competencia por recursos limitados' }
    ],
    influencioA: [
      { nombre: 'William James', autorId: 'james', nota: 'Psicología funcionalista centrada en la función adaptativa de la mente y los hábitos' },
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Segunda herida narcisista, mirada filogenética y teoría pulsional' },
      { nombre: 'John Bowlby', autorId: 'bowlby', nota: 'Base etológica y evolutiva de la conducta de apego' },
      { nombre: 'Jean Piaget', autorId: 'piaget', nota: 'Concepción biológica de la inteligencia como adaptación (asimilación y acomodación)' }
    ]
  },
  {
    id: 'marx',
    nombre: 'Karl Marx',
    apellidoCorto: 'Marx',
    matchKeys: ['karl marx', 'marx, k.', 'marx'],
    materiaIdsExtra: [
      'problemas-antropologicos',
      'problemas-filosoficos',
      'problemas-sociologicos',
      'psico-trabajo-prof',
      'psico-social'
    ],
    fechas: '1818 – 1883',
    origen: 'Tréveris, Prusia · Londres, Reino Unido',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo, economista y pensador político alemán. Junto con Nietzsche y Freud integra la tríada de los "maestros de la sospecha" (Ricoeur): su análisis del trabajo alienado, la ideología y el fetichismo de la mercancía es bibliografía obligatoria en Problemas Antropológicos y Problemas Filosóficos, y raíz de Vygotsky y la Escuela de Frankfurt.',
    biografia:
      'Nacido en Tréveris y exiliado gran parte de su vida en Londres, Karl Marx invirtió el idealismo hegeliano para fundar el materialismo histórico: "no es la conciencia de los hombres la que determina su ser, sino, por el contrario, su ser social el que determina su conciencia". En los "Manuscritos económico-filosóficos de 1844" y en "El Capital" (1867) analizó cómo las relaciones de producción capitalistas producen alienación, reificación y fetichismo de la mercancía.\n\nEn Psicología UBA tiene una presencia enorme y transversal (más de veinte citas en programas): es bibliografía obligatoria en Problemas Antropológicos (Unidad 4: "Maestros de la sospecha: Marx, Nietzsche y Freud", con "El fetichismo de la mercancía") y en Problemas Filosóficos (Módulo III: "El trabajo alienado" y "El Capital"), además de ser la matriz teórica de Lev Vygotsky (psicología histórico-cultural), la Escuela de Frankfurt (Horkheimer, Adorno, Marcuse, Fromm), Louis Althusser, Pierre Bourdieu, José Bleger y la Psicología del Trabajo.',
    principalesAportes: [
      'Materialismo histórico y crítica de la ideología: las formas de conciencia, representaciones y subjetividad se producen dentro de condiciones materiales e históricas concretas de existencia.',
      'Trabajo alienado ("Manuscritos de 1844"): bajo el capitalismo el trabajador queda enajenado respecto del producto de su trabajo, del acto mismo de trabajar, de su ser genérico y de los demás (eje clave en Psicología del Trabajo y Salud Mental).',
      'Fetichismo de la mercancía ("El Capital", Tomo I): las relaciones sociales entre personas aparecen veladas y fantasmagóricas bajo la forma de relaciones entre cosas —lectura central en Problemas Antropológicos y en el diálogo Marx–Freud–Lacan (plusvalía / plus-de-gozar).',
      'Maestro de la sospecha (Paul Ricoeur): junto a Nietzsche y Freud, desmontó la transparencia de la conciencia moderna mostrando que el sujeto está atravesado por determinaciones que desconoce.'
    ],
    conceptosClave: [
      {
        termino: 'Alienación / Enajenación',
        explicacion:
          'Desposesión por la cual el producto de la actividad humana se vuelve ajeno y hostil al propio sujeto que lo produce.'
      },
      {
        termino: 'Fetichismo de la mercancía',
        explicacion:
          'Ilusión estructural del capitalismo por la cual las mercancías parecen tener valor por sí mismas, ocultando el trabajo humano y las relaciones sociales que las producen.'
      },
      {
        termino: 'Ideología',
        explicacion:
          'Sistema de representaciones que naturaliza un orden histórico-social determinado presentándolo como universal o inmutable.'
      },
      {
        termino: 'Praxis',
        explicacion:
          'Actividad humana transformadora que une teoría y práctica: al transformar el mundo material, el ser humano se transforma a sí mismo.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El Capital (Tomo I)',
        año: '1867',
        resumen: 'Análisis crítico del modo de producción capitalista, la mercancía, el fetichismo y la plusvalía.'
      },
      {
        titulo: 'Manuscritos económico-filosóficos de 1844',
        año: '1932 (póst.)',
        resumen: 'Texto clave sobre el trabajo alienado, la sensibilidad humana y el diálogo crítico con Hegel.'
      },
      {
        titulo: 'La ideología alemana (con F. Engels)',
        año: '1846 / 1932',
        resumen: 'Formulación clásica del materialismo histórico y la crítica de la ideología.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Georg Wilhelm Friedrich Hegel', autorId: 'hegel', nota: 'Método dialéctico e historicidad (invertido en clave materialista)' }
    ],
    influencioA: [
      { nombre: 'Lev S. Vygotsky', autorId: 'vygotsky', nota: 'Psicología histórico-cultural y mediación instrumental de la actividad humana' },
      { nombre: 'Max Horkheimer', autorId: 'horkheimer', nota: 'Teoría Crítica y Escuela de Frankfurt (junto a Adorno, Marcuse y Fromm)' },
      { nombre: 'Louis Althusser', autorId: 'althusser', nota: 'Lectura estructuralista de Marx y aparatos ideológicos del Estado' },
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Homología entre plusvalía y plus-de-gozar (objeto a) en el Seminario 16 y 17' }
    ]
  },
  {
    id: 'beauvoir',
    nombre: 'Simone de Beauvoir',
    apellidoCorto: 'Beauvoir',
    matchKeys: ['beauvoir', 'simone de beauvoir', 'de beauvoir'],
    materiaIdsExtra: [
      'estudios-genero',
      'problemas-filosoficos',
      'psico-fenomenologica-existencial',
      'etica-deontologia-ddhh'
    ],
    fechas: '1908 – 1986',
    origen: 'París, Francia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofa existencialista, escritora y pensadora feminista francesa. Con "El segundo sexo" (1949) y su célebre tesis "no se nace mujer: se llega a serlo" desnaturalizó la diferencia sexual como construcción histórico-cultural, inaugurando los estudios de género contemporáneos.',
    biografia:
      'Formada en la Sorbona y figura central del existencialismo francés junto con Jean-Paul Sartre y Maurice Merleau-Ponty, Simone de Beauvoir publicó en 1949 "El segundo sexo", obra monumental que combinó fenomenología, historia, antropología y una lectura crítica del psicoanálisis para desarmar la idea de una "esencia femenina" natural.\n\nEn Psicología UBA es referencia fundacional en Introducción a los Estudios del Género, Psicología Fenomenológica y Existencial, Ética y Derechos Humanos y Salud Pública con perspectiva de género: su análisis de la mujer constituida históricamente como "la Otra" frente al sujeto universal masculino abrió el camino a toda la teoría feminista posterior (de Ana María Fernández y Mabel Burin a Judith Butler y Rita Segato), y su obra tardía "La vejez" (1970) es además un clásico citado en Psicología de la Tercera Edad y Vejez.',
    principalesAportes: [
      '"No se nace mujer: se llega a serlo" ("El segundo sexo", 1949): separa el dato biológico del devenir histórico, social y subjetivo de la feminidad —fundamento de la distinción sexo/género.',
      'La mujer como "la Otra" (alteridad asimétrica): retomando la dialéctica hegeliana del reconocimiento, muestra cómo el varón se erigió en Sujeto absoluto y relegó a la mujer al lugar de alteridad subordinada.',
      'Ética de la ambigüedad (1947): desarrolla una ética existencialista de la libertad situada que reconoce el peso de las condiciones materiales y la opresión sobre las elecciones del sujeto.',
      'Crítica pionera del edadismo ("La vejez", 1970): analiza la invisibilización social y subjetiva de las personas mayores en las sociedades capitalistas.'
    ],
    conceptosClave: [
      {
        termino: 'Devenir género ("se llega a serlo")',
        explicacion:
          'El género no es un destino anatómico sino una construcción histórica, cultural y relacional incorporada en la subjetividad.'
      },
      {
        termino: 'Alteridad asimétrica ("la Otra")',
        explicacion:
          'Posición estructural en la que un grupo humano es definido siempre en relación y subordinación respecto de un sujeto que se arroga la neutralidad universal.'
      },
      {
        termino: 'Libertad situada',
        explicacion:
          'A diferencia de una libertad abstracta, la agencia humana se ejerce siempre dentro de condiciones corporales, económicas y políticas concretas.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El segundo sexo',
        año: '1949',
        resumen: 'Obra fundacional del feminismo filosófico contemporáneo y crítica pionera al determinismo biológico.'
      },
      {
        titulo: 'Para una moral de la ambigüedad',
        año: '1947',
        resumen: 'Formulación de la ética existencialista de la libertad y la responsabilidad situada.'
      },
      {
        titulo: 'La vejez',
        año: '1970',
        resumen: 'Ensayo interdisciplinario pionero sobre el envejecimiento y su lugar en la cultura.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Georg Wilhelm Friedrich Hegel', autorId: 'hegel', nota: 'Dialéctica del reconocimiento y la alteridad' },
      { nombre: 'Jean-Paul Sartre', autorId: 'sartre', nota: 'Interlocución filosófica mutua en el existencialismo y la fenomenología' },
      { nombre: 'Maurice Merleau-Ponty', autorId: 'merleau-ponty', nota: 'Fenomenología del cuerpo vivido como situación' }
    ],
    influencioA: [
      { nombre: 'Judith Butler', autorId: 'butler', nota: 'Relectura performativa de "se llega a ser mujer" en El género en disputa' },
      { nombre: 'Ana María Fernández', autorId: 'ana-maria-fernandez', nota: 'Estudios de género, subjetividad e imaginarios sociales en Psicología UBA' },
      { nombre: 'Rita Segato', autorId: 'segato', nota: 'Antropología feminista y crítica de las jerarquías de género' }
    ]
  },
  {
    id: 'haraway',
    nombre: 'Donna Haraway',
    apellidoCorto: 'Haraway',
    matchKeys: ['haraway', 'donna haraway', 'haraway, d.'],
    materiaIdsExtra: [
      'bioetica-instituciones-salud',
      'estudios-genero',
      'etica-deontologia-ddhh',
      'informatica-educacion-sociedad'
    ],
    fechas: '1944 – presente',
    origen: 'Denver · Santa Cruz, Estados Unidos',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Bióloga, historiadora de la ciencia y filósofa feminista estadounidense. Su noción de "conocimientos situados" —bibliografía obligatoria en Bioética (Cód. 849)— y su célebre "Manifiesto Cyborg" transformaron la epistemología contemporánea, la bioética y el debate sobre tecnología y subjetividad.',
    biografia:
      'Doctora en Biología por Yale y profesora emérita en la Universidad de California en Santa Cruz, Donna Haraway articula historia de la ciencia, estudios sociales de la tecnología y epistemología feminista. En "Conocimientos situados" (1988) desmontó el mito de la objetividad como "mirada desde ningún lugar" (el "truco de Dios"), proponiendo en cambio una objetividad encarnada, parcial y responsable.\n\nEn Psicología UBA es bibliografía obligatoria en la Práctica de Investigación Bioética en Instituciones de Salud (Cód. 849, Unidad III) y referencia en Ética y DDHH, Estudios de Género e Informática, Educación y Sociedad: sus conceptos de conocimientos situados y cyborg ofrecen herramientas potentísimas para pensar la investigación en salud mental, el lugar del investigador y los híbridos humano–tecnología contemporáneos.',
    principalesAportes: [
      'Conocimientos situados (1988): rechaza tanto el positivismo ingenuo (objetividad desencarnada) como el relativismo absoluto; la verdadera objetividad exige explicitar el lugar, el cuerpo y la perspectiva parcial desde la que se produce saber.',
      'Manifiesto Cyborg (1985): utiliza la figura del cyborg (híbrido de organismo y máquina) para desarmar binarismos rígidos (naturaleza/cultura, humano/máquina, varón/mujer) y pensar políticas emancipatorias en la era tecnocientífica.',
      'Epistemología feminista de la ciencia: analiza cómo los discursos biológicos y médicos cargan metáforas históricas de género, raza y poder.',
      'Seguir con el problema (Chthuluceno): ética multiespecie del cuidado y la responsabilidad ante la crisis ecológica.'
    ],
    conceptosClave: [
      {
        termino: 'Conocimientos situados',
        explicacion:
          'Todo saber se produce desde un cuerpo, una historia y una posición concretos; hacerse cargo de esa parcialidad produce una objetividad más rigurosa y ética que pretender neutralidad absoluta.'
      },
      {
        termino: 'Truco de Dios (god trick)',
        explicacion:
          'Ilusión positivista de una mirada científica desencarnada que cree ver todo desde ninguna parte.'
      },
      {
        termino: 'Cyborg',
        explicacion:
          'Metáfora política y epistemológica que cuestiona las fronteras fijas entre lo biológico, lo tecnológico y lo social.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Ciencia, cyborgs y mujeres. La reinvención de la naturaleza',
        año: '1991',
        resumen: 'Reúne "Conocimientos situados" y el "Manifiesto Cyborg", textos centrales en epistemología y bioética.'
      },
      {
        titulo: 'Seguir con el problema. Generar parentesco en el Chthuluceno',
        año: '2016',
        resumen: 'Propuesta ética y filosófica sobre interdependencia, ecología y formas de habitar un planeta dañado.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Michel Foucault', autorId: 'foucault', nota: 'Biopolítica y relación histórica entre saber y poder' },
      { nombre: 'Thomas S. Kuhn', autorId: 'kuhn', nota: 'Historicidad y carácter social de la producción científica' }
    ],
    influencioA: [
      { nombre: 'Judith Butler', autorId: 'butler', nota: 'Diálogo sobre corporalidad, género y crítica a los binarismos' },
      { nombre: 'Bioética crítica y Epistemología feminista en UBA', nota: 'Marco de referencia en investigación situada en salud' }
    ]
  },
  {
    id: 'zizek',
    nombre: 'Slavoj Žižek',
    apellidoCorto: 'Žižek',
    matchKeys: ['zizek', 'žižek', 'slavoj zizek', 'slavoj žižek'],
    materiaIdsExtra: [
      'etica-deontologia-ddhh',
      'problemas-antropologicos',
      'problemas-filosoficos',
      'psicoanalisis-orientacion-lacaniana'
    ],
    fechas: '1949 – presente',
    origen: 'Liubliana, Eslovenia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo y teórico cultural esloveno que articuló el psicoanálisis de Jacques Lacan con el idealismo de Hegel y la crítica de la ideología de Marx. Referencia muy citada en Psicología UBA en Ética y DDHH, Cine y Subjetividad, Problemas Antropológicos y clínica contemporánea.',
    biografia:
      'Doctorado en Filosofía en Liubliana y formado en París con Jacques-Alain Miller, Slavoj Žižek revitalizó la teoría crítica contemporánea al leer a Hegel, Marx y la cultura popular (especialmente el cine de Hitchcock y Lynch) a través del prisma conceptual de Jacques Lacan. Su libro "El sublime objeto de la ideología" (1989) redefinió el debate contemporáneo sobre ideología y goce.\n\nEn Psicología UBA aparece citado en Ética y Derechos Humanos (en torno al acto ético y el cine), Problemas Antropológicos, Prácticas clínicas y comunitarias y en la Práctica de Investigación Cine y Subjetividad: su tesis de que la ideología hoy no opera por mera ignorancia sino por cinismo ("saben muy bien lo que hacen, pero aun así lo hacen") y su concepto de "superyó posmoderno" que ordena "¡Goza!" resultan claves para leer el malestar subjetivo actual.',
    principalesAportes: [
      'Ideología como fantasía y cinismo ("El sublime objeto de la ideología", 1989): la ideología no es solo una falsa conciencia que oculta la realidad, sino la fantasía inconsciente que estructura nuestra propia práctica cotidiana aun cuando creemos ser escépticos.',
      'Superyó posmoderno y mandato de goce: en la cultura contemporánea la prohibición clásica cede paso a un imperativo paradójico que exige disfrutar ("¡Goza!"), generando nuevas formas de culpa y ansiedad.',
      'Psicoanálisis y cine ("Todo lo que usted siempre quiso saber sobre Lacan y nunca se atrevió a preguntarle a Hitchcock"): utiliza el cine como laboratorio privilegiado para pensar el deseo, la mirada, lo real y el acto ético.',
      'Relectura lacaniana de Hegel y Marx: muestra cómo la negatividad hegeliana y la teoría del síntoma de Marx y Freud convergen en la estructura del sujeto dividido.'
    ],
    conceptosClave: [
      {
        termino: 'Razón cínica e ideología',
        explicacion:
          'Mecanismo ideológico contemporáneo donde los sujetos mantienen distancia irónica en el discurso pero siguen obedeciendo en sus actos ("lo sé, pero aun así...").'
      },
      {
        termino: 'Imperativo superyoico de goce',
        explicacion:
          'Paradoja clínica de la sociedad de consumo en la que el mandato ya no es reprimir el placer sino la obligación permanente de disfrutar y rendir.'
      },
      {
        termino: 'Acto ético',
        explicacion:
          'Intervención que no se limita a elegir dentro de las opciones ya dadas por el orden simbólico, sino que transforma las coordenadas mismas de lo posible.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El sublime objeto de la ideología',
        año: '1989',
        resumen: 'Su obra fundacional que anuda a Marx, Hegel y Lacan en una teoría contemporánea de la ideología y el síntoma.'
      },
      {
        titulo: 'Todo lo que usted siempre quiso saber sobre Lacan y nunca se atrevió a preguntarle a Hitchcock',
        año: '1992',
        resumen: 'Clásico del cruce entre psicoanálisis lacaniano y análisis cinematográfico.'
      },
      {
        titulo: 'El acto ético: más allá del principio de realidad',
        año: '2019',
        resumen: 'Compilación citada en Ética y DDHH sobre decisión, responsabilidad y clínica.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Marco psicoanalítico central: síntoma, fantasma, objeto a y lo Real' },
      { nombre: 'Georg Wilhelm Friedrich Hegel', autorId: 'hegel', nota: 'Dialéctica y negatividad como estructura del sujeto' },
      { nombre: 'Karl Marx', autorId: 'marx', nota: 'Crítica de la ideología y fetichismo de la mercancía' }
    ],
    influencioA: [
      { nombre: 'Teoría crítica y análisis cultural en Psicología UBA', nota: 'Cruce entre psicoanálisis, cine, ética y malestar contemporáneo' }
    ]
  }
];
