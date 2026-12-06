import type { AutorProfile } from './autores';

export const AUTORES_TANDA_10: AutorProfile[] = [
  {
    id: 'wittgenstein',
    nombre: 'Ludwig Wittgenstein',
    apellidoCorto: 'Wittgenstein',
    matchKeys: ['wittgenstein', 'ludwig wittgenstein'],
    materiaIdsExtra: [
      'problemas-filosoficos',
      'cbc-ipc',
      'procesos-psico-basicos',
      'historia-psico',
      'clinica-sistemica'
    ],
    fechas: '1889 – 1951',
    origen: 'Viena, Austria · Cambridge, Reino Unido',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Filósofo austríaco-británico protagonista absoluto del "giro lingüístico" del siglo XX. Pasó del rigor lógico del "Tractatus" ("los límites de mi lenguaje significan los límites de mi mundo") a los "juegos del lenguaje", "formas de vida" y el "argumento contra el lenguaje privado" en las "Investigaciones filosóficas".',
    biografia:
      'Nacido en la misma Viena finisecular que Sigmund Freud —a quien leyó con intensa ambivalencia crítica— y profesor en la Universidad de Cambridge, Ludwig Wittgenstein protagonizó uno de los virajes más célebres de la filosofía: tras publicar el "Tractatus Logico-Philosophicus" (1921), creyó haber resuelto todos los problemas filosóficos y abandonó la academia; años después demolió su propia teoría anterior para escribir las "Investigaciones filosóficas" (1953).\n\nEn Psicología UBA es un interlocutor fascinante en Problemas Filosóficos, IPC, Psicología General (Procesos Básicos), Terapia Sistémica (Escuela de Palo Alto / Watzlawick) y Psicología Social: su célebre "argumento contra el lenguaje privado" golpea de lleno al dualismo cartesiano y a la idea de una mente encerrada en sí misma, mostrando que incluso hablar de nuestros estados internos y emociones supone reglas públicas compartidas dentro de una "forma de vida".',
    principalesAportes: [
      'Primer Wittgenstein ("Tractatus Logico-Philosophicus", 1921): teoría figurativa del lenguaje, límites del sentido ("de lo que no se puede hablar, hay que callar") e influencia decisiva sobre el Círculo de Viena y el positivismo lógico (estudiado en CBC IPC).',
      'Segundo Wittgenstein ("Investigaciones filosóficas", 1953): el significado de una palabra no es un objeto mental oculto ni una etiqueta fija, sino su "uso" concreto dentro de distintos "juegos del lenguaje" entramados en prácticas y "formas de vida".',
      'Argumento contra el lenguaje privado: resulta conceptualmente imposible un lenguaje que solo una persona pudiera entender para nombrar sus sensaciones internas —demoliendo el mito cartesiano del "teatro privado de la conciencia" (clave en filosofía de la mente y procesos básicos).',
      'Crítica terapéutica de la filosofía y lectura de Freud: concibió la filosofía como una "terapia" contra los embrujamientos del lenguaje, y advirtió que las psicologías sufren de "métodos experimentales y confusión conceptual".'
    ],
    conceptosClave: [
      {
        termino: 'Juegos del lenguaje',
        explicacion:
          'Hablar no sirve solo para describir hechos: dar órdenes, bromear, pedir perdón, relatar un sueño o diagnosticar son prácticas sociales regladas ("juegos") donde las palabras cobran su sentido.'
      },
      {
        termino: 'Formas de vida',
        explicacion:
          'El lenguaje está inseparable de prácticas culturales, corporales y comunitarias compartidas: entender un enunciado implica compartir una forma de vida.'
      },
      {
        termino: 'Argumento contra el lenguaje privado',
        explicacion:
          'Ni siquiera el dolor o los sentimientos pueden nombrarse en un código estrictamente solipsista: los criterios del lenguaje emocional son públicos e intersubjetivos (afín al giro sociocultural de Vygotsky).'
      },
      {
        termino: 'Parecidos de familia',
        explicacion:
          'Muchos conceptos psicológicos y culturales (como "juego", "inteligencia" o "trastorno") no poseen una esencia única común, sino una red superpuesta de semejanzas parciales.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Investigaciones filosóficas',
        año: '1953',
        resumen: 'Obra cumbre del segundo Wittgenstein sobre juegos del lenguaje, formas de vida, mente y lenguaje privado.'
      },
      {
        titulo: 'Tractatus Logico-Philosophicus',
        año: '1921',
        resumen: 'Texto bisagra de la lógica moderna, los límites del lenguaje y el debate con el positivismo lógico.'
      },
      {
        titulo: 'Observaciones sobre la filosofía de la psicología',
        año: '1980',
        resumen: 'Notas póstumas dedicadas específicamente a desarmar confusiones conceptuales sobre percepción, emoción e introspección.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Gottlob Frege y Bertrand Russell', nota: 'Lógica moderna y análisis del lenguaje en el primer Wittgenstein' },
      { nombre: 'Søren Kierkegaard', autorId: 'kierkegaard', nota: 'Límites de lo decible, ética y lo místico en el Tractatus' }
    ],
    influencioA: [
      { nombre: 'John L. Austin', autorId: 'austin', nota: 'Filosofía del lenguaje ordinario y actos de habla' },
      { nombre: 'Paul Watzlawick', autorId: 'watzlawick', nota: 'Pragmática de la comunicación humana y paradojas lingüísticas en Terapia Sistémica' },
      { nombre: 'Pierre Hadot', autorId: 'hadot', nota: 'Juegos del lenguaje aplicados a comprender los textos de la filosofía antigua' },
      { nombre: 'Thomas S. Kuhn', autorId: 'kuhn', nota: 'Parecidos de familia y prácticas comunitarias en el concepto de paradigma' }
    ]
  },
  {
    id: 'bajtin',
    nombre: 'Mijaíl Bajtín',
    apellidoCorto: 'Bajtín',
    matchKeys: ['bajtin', 'bajtín', 'bakhtin', 'mijail bajtin', 'mijaíl bajtín'],
    materiaIdsExtra: [
      'psico-educativa-prof',
      'psico-social',
      'procesos-psico-basicos',
      'psico-aprendizaje',
      'teoria-tecnica-grupos'
    ],
    fechas: '1895 – 1975',
    origen: 'Oriol · Vitebsk · Saransk · Moscú, Rusia',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Teórico ruso del lenguaje, la literatura y la cultura (Círculo de Bajtín junto a Volóshinov). Formulador del "dialogismo", la "polifonía", la "heteroglosia" y los "géneros discursivos": puente imprescindible con Lev Vygotsky y Jerome Bruner para pensar la mente y la palabra como fenómenos radicalmente sociales.',
    biografia:
      'Contemporáneo exacto de Lev S. Vygotsky en la Rusia posrevolucionaria —aunque condenado al exilio interno y redescubierto mundialmente recién en los años 60—, Mijaíl Mijáilovich Bajtín (en estrecho diálogo con Valentín Volóshinov y el Círculo de Bajtín) revolucionó la teoría del lenguaje al desplazar el foco desde el sistema abstracto de la lengua (Saussure) hacia el "enunciado" vivo y dialógico.\n\nEn Psicología UBA es el complemento natural de Vygotsky (en Psicología del Aprendizaje, Educacional, Procesos Básicos, Social y Grupos): mientras Vygotsky mostró cómo el lenguaje social se interioriza para constituir la conciencia y el habla interna, Bajtín mostró que toda palabra que pronunciamos está "habitada por voces ajenas", dirigida a un otro y moldeada por "géneros discursivos" e ideologías en disputa —base directa de la psicología cultural de Jerome Bruner y James Wertsch.',
    principalesAportes: [
      'Principio del "dialogismo": no existe un enunciado aislado ni un sujeto monológico; toda palabra es respuesta a enunciados previos y anticipa la respuesta de un destinatario —"ser significa comunicarse dialógicamente".',
      'Teoría de los "géneros discursivos" ("El problema de los géneros discursivos", 1952–1953): cada esfera de la actividad humana (la escuela, el consultorio, la familia, un examen oral) elabora tipos relativamente estables de enunciados que organizan cómo pensamos y hablamos.',
      'Nociones de "polifonía" y "heteroglosia" ("Problemas de la poética de Dostoievski"): en el discurso y en la propia conciencia coexisten múltiples voces, acentos sociales y puntos de vista en tensión, nunca una sola voz homogénea.',
      'Diálogo fecundo con Lev Vygotsky y crítica socio-semiótica (en el Círculo de Bajtín / Volóshinov, "El marxismo y la filosofía del lenguaje" y "Freudismo"): la conciencia y el signo son materiales, sociales e intersubjetivos desde el inicio.'
    ],
    conceptosClave: [
      {
        termino: 'Dialogismo y Enunciado',
        explicacion:
          'A diferencia de la oración gramatical abstracta, el enunciado es la unidad real de la comunicación: siempre tiene autor, destinatario, entonación valorativa y se eslabona en una cadena dialógica infinita.'
      },
      {
        termino: 'Polifonía y Heteroglosia',
        explicacion:
          'Nuestra propia habla interna (Vygotsky) es polifónica: lleva ecos de padres, docentes, pares, instituciones y conflictos sociales que dialogan o chocan dentro de cada sujeto.'
      },
      {
        termino: 'Géneros discursivos (Primarios y Secundarios)',
        explicacion:
          'Formas típicas de comunicación —desde una charla cotidiana (primarios) hasta un informe clínico o un texto académico (secundarios)— claves en Psicología Educacional y alfabetización académica.'
      },
      {
        termino: 'Exotopía (Otredad) y Carnavalización',
        explicacion:
          'Solo podemos vernos y comprendernos a través de la mirada exterior del otro (exotopía); en la cultura popular ("carnaval"), la risa y la inversión subvierten temporalmente las jerarquías rígidas.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Estética de la creación verbal (incluye "El problema de los géneros discursivos")',
        año: '1979',
        resumen: 'Compilación esencial en Psicología Educacional, Aprendizaje y Ciencias del Lenguaje.'
      },
      {
        titulo: 'Problemas de la poética de Dostoievski',
        año: '1929 / 1963',
        resumen: 'Desarrolla los conceptos clásicos de polifonía, dialogismo y conciencia plurivocal.'
      },
      {
        titulo: 'La cultura popular en la Edad Media y en el Renacimiento (Rabelais)',
        año: '1965',
        resumen: 'Estudio célebre sobre risa, cuerpo, carnaval y subversión simbólica.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Ferdinand de Saussure', autorId: 'saussure', nota: 'Contrapunto crítico: frente a la langue abstracta, Bajtín reivindica el enunciado concreto y social' },
      { nombre: 'Immanuel Kant', autorId: 'kant', nota: 'Formación filosófica neokantiana en su juventud sobre ética, responsabilidad y alteridad' }
    ],
    influencioA: [
      { nombre: 'Lev S. Vygotsky', autorId: 'vygotsky', nota: 'Convergencia histórico-cultural en Rusia: habla interna, mediación semiótica y mente social (articulados luego por Wertsch)' },
      { nombre: 'Jerome S. Bruner', autorId: 'bruner', nota: 'Psicología cultural, narrativa, géneros del relato y construcción dialógica del sí-mismo' },
      { nombre: 'Roland Barthes', autorId: 'barthes', nota: 'Intertextualidad (vía Julia Kristeva) y pluralidad de voces en el texto' },
      { nombre: 'Psicología Educacional y Discursiva contemporánea', nota: 'Alfabetización académica, géneros discursivos en el aula y psicoterapia dialógica' }
    ]
  },
  {
    id: 'jakobson',
    nombre: 'Roman Jakobson',
    apellidoCorto: 'Jakobson',
    matchKeys: ['jakobson', 'roman jakobson'],
    materiaIdsExtra: [
      'psicoanalisis-francesa-1',
      'psicoanalisis-francesa-2',
      'neuropsicologia',
      'procesos-psico-basicos',
      'psico-social'
    ],
    fechas: '1896 – 1982',
    origen: 'Moscú, Rusia · Praga · Nueva York · Harvard, Estados Unidos',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Lingüista y fonólogo ruso, cofundador del Círculo de Praga y puente decisivo del estructuralismo. Formuló las 6 funciones del lenguaje, el eje metafórico/metonímico a partir del estudio de las afasias (tomado directamente por Lacan para condensación y desplazamiento) y la teoría de los "shifters".',
    biografia:
      'Figura itinerante entre Moscú, Praga, Escandinavia y Estados Unidos (donde conoció a Claude Lévi-Strauss y fundó la fonología estructural junto a Trubetzkoy), Roman Jakobson tendió puentes prodigiosos entre lingüística, neurología clínica, antropología, poética y psicoanálisis.\n\nEn Psicología UBA ocupa un sitio central en dos áreas clave: 1) en Psicoanálisis: Escuela Francesa, porque Jacques Lacan tomó literalmente su distinción de 1956 entre el eje paradigmático de la selección/semejanza (**metáfora**) y el eje sintagmático de la combinación/contigüidad (**metonimia**) para reformular lingüísticamente la condensación y el desplazamiento freudianos; y 2) en Neuropsicología y Procesos Básicos por su estudio pionero de las afasias y su célebre esquema de las 6 funciones del lenguaje.',
    principalesAportes: [
      'Estudio lingüístico de las afasias ("Dos aspectos del lenguaje y dos tipos de trastornos afásicos", 1956): clasifica los trastornos afásicos según dañen el eje de la selección/similitud (polo metafórico) o el eje de la combinación/contigüidad (polo metonímico).',
      'Reformulacion estructural de "metáfora" y "metonimia": base directa de "La instancia de la letra en el inconsciente" (1957) de Jacques Lacan, donde la metáfora equivale a la condensación (síntoma) y la metonimia al desplazamiento (deseo).',
      'Esquema clásico de la comunicación y las 6 funciones del lenguaje: referencial, emotiva, conativa, fática, metalingüística y poética (lectura clave en comunicación, lingüística y clínica).',
      'Teoría de los "shifters" (embragues o conmutadores, como "yo", "aquí", "ahora") y fonología estructural (rasgos distintivos binarios), que inspiró la antropología estructural de Lévi-Strauss y el análisis lacaniano del sujeto de la enunciación.'
    ],
    conceptosClave: [
      {
        termino: 'Metáfora (Selección) y Metonimia (Combinación)',
        explicacion:
          'Los dos ejes fundamentales de todo acto verbal: sustituir un término por otro semejante (metáfora) y encadenar términos contiguos (metonimia) —clave absoluta en Escuela Francesa (Lacan).'
      },
      {
        termino: 'Dos tipos de afasias',
        explicacion:
          'Demostró que las lesiones cerebrales afásicas revelan la doble articulación del lenguaje (trastorno de la semejanza vs. trastorno de la contigüidad), dialogando con la neuropsicología de Luria.'
      },
      {
        termino: 'Las seis funciones del lenguaje',
        explicacion:
          'Todo mensaje combina en distinta proporción funciones ligadas al referente, emisor, receptor, canal (fática), código (metalingüística) y al propio mensaje (poética).'
      },
      {
        termino: 'Shifters (Conmutadores)',
        explicacion:
          'Signos lingüísticos (pronombres, tiempos verbales) cuyo significado cambia según quién habla y cuándo, anudando el código general con el acto singular de enunciación (retomados por Benveniste y Lacan).'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Ensayos de lingüística general (incluye "Dos aspectos del lenguaje y dos tipos de trastornos afásicos")',
        año: '1963 / 1975',
        resumen: 'Compilación esencial donde figuran las 6 funciones del lenguaje, las afasias, metáfora/metonimia y los shifters.'
      },
      {
        titulo: 'Lenguaje infantil y afasia',
        año: '1941 / 1974',
        resumen: 'Estudio clásico que compara el orden de adquisición fonológica en el niño con su disolución en la afasia.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Ferdinand de Saussure', autorId: 'saussure', nota: 'Estructuralismo lingüístico y relaciones asociativas/sintagmáticas' },
      { nombre: 'Charles S. Peirce', autorId: 'peirce', nota: 'Semiótica triádica e índices (base de su teoría de los shifters)' }
    ],
    influencioA: [
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Metáfora/condensación, metonimia/desplazamiento y shifters en el sujeto del inconsciente' },
      { nombre: 'Claude Lévi-Strauss', autorId: 'levi-strauss', nota: 'Encuentro en Nueva York: aplicación de la fonología estructural al parentesco y los mitos' },
      { nombre: 'Émile Benveniste', autorId: 'benveniste', nota: 'Diálogo sobre conmutadores, pronombres y aparato de la enunciación' },
      { nombre: 'Alexander R. Luria', autorId: 'luria', nota: 'Intercambio científico decisivo sobre la clasificación lingüística y neurológica de las afasias' }
    ]
  },
  {
    id: 'benveniste',
    nombre: 'Émile Benveniste',
    apellidoCorto: 'Benveniste',
    matchKeys: ['benveniste', 'emile benveniste', 'émile benveniste'],
    materiaIdsExtra: [
      'psicoanalisis-francesa-1',
      'psicoanalisis-francesa-2',
      'procesos-psico-basicos',
      'problemas-filosoficos',
      'psico-clinica-psicoterapias-1'
    ],
    fechas: '1902 – 1976',
    origen: 'Alepo, Siria · París (Collège de France), Francia',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Lingüista francés fundador de la "teoría de la enunciación" y discípulo de Antoine Meillet. Demostró que la subjetividad se constituye "en y por el lenguaje" mediante los pronombres yo/tú, distinguió enunciado de enunciación y dialogó directamente con Freud y Jacques Lacan.',
    biografia:
      'Titular durante más de treinta años de la cátedra de Gramática Comparada en el Collège de France, Émile Benveniste dio un paso decisivo más allá de Ferdinand de Saussure: si Saussure había privilegiado la lengua como sistema impersonal, Benveniste mostró cómo el hablante se apropia del aparato formal de la lengua y se constituye como sujeto en el acto mismo de decir "yo".\n\nEn Psicología UBA es referencia obligada en Psicoanálisis: Escuela Francesa, Clínica de Adultos y Teorías del Lenguaje: su célebre artículo "Observaciones sobre la función del lenguaje en el descubrimiento freudiano" (publicado en 1956 en la revista "La Psychanalyse" dirigida por Lacan) y su distinción entre "sujeto del enunciado" y "sujeto de la enunciación" son llaves maestras para entender la escucha analítica, el chiste, el lapsus y la división subjetiva ($).',
    principalesAportes: [
      'Tesis fundacional "De la subjetividad en el lenguaje" (1958): "Es en y por el lenguaje como el hombre se constituye como sujeto"; no hay un yo previo que luego "usa" el lenguaje como herramienta, sino que "ego" es quien dice "ego" dirigiéndose a un "tú".',
      'Teoría de la "enunciación" ("El aparato formal de la enunciación", 1970): diferencia el "enunciado" (lo dicho, el producto) de la "enunciación" (el acto singular de poner en funcionamiento la lengua, dejando huellas en los pronombres, tiempos verbales y modalizadores).',
      'Distinción entre persona (yo / tú —reversibles en el diálogo) y "no-persona" (él/ella —aquello de lo que se habla, ausente de la escena enunciativa), así como entre "discurso" e "historia".',
      'Diálogo directo con Freud y Lacan ("Observaciones sobre la función del lenguaje en el descubrimiento freudiano", 1956): revisa críticamente la hipótesis lingüística de Freud sobre los "sentidos antitéticos de las palabras primitivas" y señala que el inconsciente opera a nivel retórico y simbólico (supralingüístico), no meramente léxico.'
    ],
    conceptosClave: [
      {
        termino: 'Sujeto del enunciado vs. Sujeto de la enunciación',
        explicacion:
          'Distinción central en la clínica psicoanalítica lacaniana: una cosa es lo que el yo dice de sí en el contenido del enunciado ("no estoy enojado") y otra la posición desde donde se enuncia (el tono, el lapsus, la negación).'
      },
      {
        termino: 'De la subjetividad en el lenguaje (Yo / Tú)',
        explicacion:
          'Los pronombres "yo" y "tú" son formas vacías que cada hablante llena al tomar la palabra; la conciencia de sí solo nace por contraste y reciprocidad con un "tú".'
      },
      {
        termino: 'Aparato formal de la enunciación y Deícticos',
        explicacion:
          'Conjunto de marcas lingüísticas (yo/tú, aquí/ahora, tiempos verbales) que anclan el discurso en la situación única en que un sujeto habla a otro.'
      },
      {
        termino: 'Lenguaje y descubrimiento freudiano',
        explicacion:
          'En su ensayo para la revista de Lacan, Benveniste compara la lógica del sueño y el síntoma con los tropos retóricos (metáfora, metonimia, elipsis) y distingue la comunicación animal (código fijo de las abejas) del lenguaje simbólico humano.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Problemas de lingüística general (Tomos I y II)',
        año: '1966 / 1974',
        resumen:
          'Reúne sus ensayos célebres sobre subjetividad en el lenguaje, aparato formal de la enunciación, comunicación animal y Freud.'
      },
      {
        titulo: 'Vocabulario de las instituciones indoeuropeas',
        año: '1969',
        resumen: 'Investigación magistral sobre las raíces lingüísticas del derecho, el don, la hospitalidad, la ley y la autoridad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Ferdinand de Saussure', autorId: 'saussure', nota: 'Lingüística estructural del signo, ampliada hacia el discurso y la enunciación' },
      { nombre: 'Roman Jakobson', autorId: 'jakobson', nota: 'Diálogo fecundo sobre shifters, pragmática y poética' }
    ],
    influencioA: [
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Distinción clínica esencial entre sujeto del enunciado y sujeto de la enunciación, e interlocución directa en "La Psychanalyse"' },
      { nombre: 'Roland Barthes', autorId: 'barthes', nota: 'Teoría del discurso, la escritura y el lugar del sujeto en el texto' },
      { nombre: 'Paul Ricoeur', autorId: 'ricoeur', nota: 'Paso de la semiótica del signo a la semántica de la frase y el discurso en hermenéutica' },
      { nombre: 'Giorgio Agamben', autorId: 'agamben', nota: 'Reflexiones sobre infancia, experiencia, juramento y el pasaje de la lengua al discurso' }
    ]
  },
  {
    id: 'austin',
    nombre: 'John L. Austin',
    apellidoCorto: 'Austin',
    matchKeys: ['austin, j', 'john austin', 'john l. austin'],
    materiaIdsExtra: [
      'procesos-psico-basicos',
      'problemas-filosoficos',
      'psico-social',
      'etica-deontologia-ddhh'
    ],
    fechas: '1911 – 1960',
    origen: 'Lancaster · Oxford, Reino Unido',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Filósofo británico del lenguaje ordinario y padre de la "teoría de los actos de habla" ("Cómo hacer cosas con palabras"). Demostró que hablar no es solo describir el mundo sino ejecutar acciones ("enunciados performativos"). Citado en Procesos Psicológicos Básicos UBA y base directa de Judith Butler.',
    biografia:
      'Profesor en la Universidad de Oxford y figura central de la filosofía del lenguaje ordinario tras la Segunda Guerra Mundial, John Langshaw Austin transformó para siempre la pragmática y las ciencias sociales con sus célebres conferencias de Harvard reunidas póstumamente en "Cómo hacer cosas con palabras" (1962).\n\nEn Psicología UBA aparece en Procesos Psicológicos Básicos (Psicología General) y resulta clave para comprender desde la pragmática clínica hasta los estudios de género: cuando alguien dice "te prometo", "los declaro casados" o "es una nena / es un varón" no está meramente describiendo un hecho, sino realizando un acto performativo que produce efectos institucionales y subjetivos reales (piedra angular de Judith Butler y de su debate con Jacques Derrida).',
    principalesAportes: [
      'Descubrimiento de los "enunciados performativos" (realizativos) frente a los "constatativos": mientras los constatativos describen hechos y son verdaderos o falsos, los performativos ("juro", "bautizo", "apuesto", "declaro") hacen aquello mismo que dicen y se evalúan como "afortunados" o "infortunados" según sus condiciones institucionales.',
      'Teoría tripartita de los actos de habla: todo decir implica simultáneamente un acto "locucionario" (emitir palabras con sentido), un acto "ilocucionario" (la fuerza de lo que se hace al decir: prometer, advertir, ordenar, diagnosticar) y un acto "perlocucionario" (los efectos que produce en el oyente: calmar, angustiar, convencer).',
      'Crítica a la "falacia descriptiva": el error clásico de la filosofía y la psicología tradicional de suponer que el lenguaje sirve principalmente para reflejar o etiquetar la realidad.',
      'Puente directo hacia la pragmática psicolingüística (John Searle, Grice), la teoría de la performatividad del género (Judith Butler) y la lectura deconstructiva de la iterabilidad (Jacques Derrida).'
    ],
    conceptosClave: [
      {
        termino: 'Enunciado performativo (Hacer cosas con palabras)',
        explicacion:
          'Expresión lingüística que no informa sobre una acción externa, sino que constituye la acción misma —como un fallo judicial, un diagnóstico institucional o una promesa.'
      },
      {
        termino: 'Acto locucionario, ilocucionario y perlocucionario',
        explicacion:
          'Distinción entre qué se dice (locucionario), con qué fuerza/intención social se dice (ilocucionario) y qué consecuencias emocionales o prácticas genera en quien escucha (perlocucionario).'
      },
      {
        termino: 'Condiciones de felicidad (o infortunio)',
        explicacion:
          'Para que un acto performativo tenga eficacia real requiere un procedimiento convencional reconocido, personas autorizadas y circunstancias apropiadas (vínculo directo con el poder institucional).'
      },
      {
        termino: 'Pragmática del lenguaje',
        explicacion:
          'Rama que estudia el lenguaje en contexto de uso e interacción —central en Procesos Básicos, psicolingüística y análisis clínico de la comunicación.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Cómo hacer cosas con palabras',
        año: '1962',
        resumen: 'Conferencias clásicas que fundan la teoría de los actos de habla y la noción de performatividad.'
      },
      {
        titulo: 'Ensayos filosóficos / Sentido y percepción',
        año: '1961 / 1962',
        resumen: 'Análisis finos sobre el lenguaje cotidiano, la excusa, la responsabilidad y la percepción.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Ludwig Wittgenstein', autorId: 'wittgenstein', nota: 'Afinidad en la filosofía del lenguaje ordinario y el significado como uso práctico' }
    ],
    influencioA: [
      { nombre: 'Judith Butler', autorId: 'butler', nota: 'Teoría de la performatividad del género y "Lenguaje, poder e identidad"' },
      { nombre: 'Jacques Derrida', autorId: 'derrida', nota: 'Lectura célebre sobre citacionalidad e iterabilidad en "Firma, acontecimiento, contexto"' },
      { nombre: 'Jürgen Habermas', autorId: 'habermas', nota: 'Fuerza ilocucionaria en el núcleo de la Teoría de la acción comunicativa' },
      { nombre: 'John Searle y la pragmática contemporánea', nota: 'Sistematización de los actos de habla y psicología cognitiva del lenguaje' }
    ]
  },
  {
    id: 'morin',
    nombre: 'Edgar Morin',
    apellidoCorto: 'Morin',
    matchKeys: ['morin', 'edgar morin'],
    materiaIdsExtra: [
      'psico-aprendizaje',
      'psico-organizacional-institucional',
      'salud-publica-mental',
      'psico-educativa-prof',
      'metodologia-inv'
    ],
    fechas: '1921 – presente',
    origen: 'París, Francia',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Filósofo y sociólogo francés creador del "Paradigma de la Complejidad" ("Introducción al pensamiento complejo", "El Método"). Critica el reduccionismo disciplinar y propone pensar la subjetividad, la salud y las instituciones desde la incertidumbre, la recursividad y la interdisciplina. Citado en Aprendizaje e Institucional UBA.',
    biografia:
      'Combatiente de la Resistencia francesa, investigador emérito del CNRS y autor de la monumental obra en seis volúmenes "El Método", Edgar Morin (nacido Edgar Nahoum) articuló cibernética, teoría de sistemas, biología, antropología y ciencias humanas para formular el "pensamiento complejo".\n\nEn Psicología UBA es citado explícitamente en Psicología del Aprendizaje y Psicología Institucional —y atraviesa Salud Pública, Educacional y Clínica Sistémica— en estrecha afinidad con Rolando García, Alicia Stolkiner y Gregory Bateson: frente a un "paradigma de simplificación" que separa mente/cuerpo, individuo/sociedad y normal/patológico en compartimentos estancos, Morin enseña a "tejer junto" (*complexus*) lo biológico, lo psíquico y lo social sin borrar sus tensiones.',
    principalesAportes: [
      'Crítica al "paradigma de simplificación" (disyunción, reducción y abstracción) heredado del cartesianismo y el positivismo, que mutila el conocimiento de los fenómenos humanos al aislarlos de su contexto.',
      'Formulación de los tres principios del "pensamiento complejo": principio "dialógico" (coexistencia necesaria de contrarios como orden/desorden o autonomía/dependencia), principio "recursivo" (los productos y efectos son a la vez causas de aquello que los produce, como individuos y sociedad) y principio "hologramático" (la parte está en el todo y el todo está inscripto en cada parte).',
      'Defensa de la "interdisciplina" y la "transdisciplina" ("La cabeza bien puesta", "Los siete saberes necesarios para la educación del futuro"): indispensable para el trabajo en equipos de Salud Mental (Ley 26.657), escuelas e instituciones.',
      'Ética de la comprensión y de la incertidumbre: abandonar la ilusión determinista de control absoluto y asumir la incertidumbre, el error y la complejidad como condiciones propias del conocer y del intervenir.'
    ],
    conceptosClave: [
      {
        termino: 'Paradigma de la complejidad (Complexus: "lo tejido junto")',
        explicacion:
          'Modo de pensar que rechaza reducir lo humano a una sola dimensión (solo cerebro, solo conducta o solo estructura social) y busca articular las múltiples tramas que lo constituyen.'
      },
      {
        termino: 'Principio dialógico, recursivo y hologramático',
        explicacion:
          'Las tres herramientas lógicas centrales de Morin: sostener tensiones opuestas sin anularlas (dialógico), romper la causalidad lineal causa→efecto (recursivo) y ver cómo la sociedad habita en el sujeto y el sujeto produce la sociedad (hologramático).'
      },
      {
        termino: 'Auto-eco-organización',
        explicacion:
          'Los seres vivos y los sujetos humanos construyen su autonomía precisamente a través de su dependencia abierta respecto del ambiente ecológico, cultural y vincular.'
      },
      {
        termino: 'Interdisciplina y "cabeza bien puesta"',
        explicacion:
          'Formar profesionales capaces de contextualizar problemas complejos y dialogar entre disciplinas, en lugar de acumular información fragmentada ("cabeza bien llena").'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Introducción al pensamiento complejo',
        año: '1990',
        resumen: 'Puerta de entrada clásica y muy leída en Psicología UBA (Aprendizaje, Institucional y Salud Pública).'
      },
      {
        titulo: 'Los siete saberes necesarios para la educación del futuro',
        año: '1999',
        resumen: 'Informe para la UNESCO muy trabajado en Psicología Educacional sobre error, incertidumbre y comprensión humana.'
      },
      {
        titulo: 'El Método (6 volúmenes)',
        año: '1977 – 2004',
        resumen: 'Obra magna sobre naturaleza, vida, conocimiento, ideas, humanidad y ética desde la complejidad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Gregory Bateson', autorId: 'bateson', nota: 'Cibernética, ecología de la mente y sistemas abiertos' },
      { nombre: 'Jean Piaget', autorId: 'piaget', nota: 'Constructivismo, autorregulación e interdisciplinariedad científica' },
      { nombre: 'Gaston Bachelard', autorId: 'bachelard', nota: 'Epistemología no cartesiana y crítica al simplismo positivista' }
    ],
    influencioA: [
      { nombre: 'Alicia Stolkiner', autorId: 'stolkiner', nota: 'Interdisciplina y complejidad en Salud Pública y Salud Mental (UBA)' },
      { nombre: 'Psicología Institucional, Educacional y Sistémica', nota: 'Abordajes complejos no reduccionistas en escuelas, hospitales y organizaciones' }
    ]
  },
  {
    id: 'klimovsky',
    nombre: 'Gregorio Klimovsky',
    apellidoCorto: 'Klimovsky',
    matchKeys: ['klimovsky', 'gregorio klimovsky'],
    materiaIdsExtra: [
      'cbc-ipc',
      'metodologia-inv',
      'historia-psico',
      'problemas-filosoficos',
      'psicoanalisis-freud'
    ],
    fechas: '1922 – 2009',
    origen: 'Buenos Aires, Argentina',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Matemático y epistemólogo argentino, maestro histórico de la UBA y referente ineludible en la enseñanza de la epistemología en nuestro país ("Las desventuras del conocimiento científico"). Pionero en analizar rigurosamente el estatuto científico y metodológico del psicoanálisis (en diálogo con Etchegoyen y Samaja).',
    biografia:
      'Profesor titular en la Universidad de Buenos Aires, decano de la Facultad de Ciencias Exactas y Naturales en 1966 (renunciante tras la Noche de los Bastones Largos) y miembro de la CONADEP en 1984, Gregorio Klimovsky formó a generaciones enteras de científicos, filósofos y psicólogos argentinos en lógica y metodología de la ciencia.\n\nEn Psicología UBA ocupa un lugar único: su libro "Las desventuras del conocimiento científico" es el gran manual argentino de IPC y Metodología de la Investigación (donde sistematiza los contextos de descubrimiento/justificación/aplicación y el método hipotético-deductivo), y su libro "Epistemología y psicoanálisis" —fruto de décadas de seminarios con psicoanalistas argentinos como R. Horacio Etchegoyen— constituye una de las defensas críticas más serias del rigor epistemológico de la clínica psicoanalítica frente a las objeciones de Karl Popper y Adolf Grünbaum.',
    principalesAportes: [
      'Sistematización magistral en español de la metodología científica ("Las desventuras del conocimiento científico", 1994): niveles de afirmaciones científicas (empíricas básicas, generalizaciones y teóricas), método hipotético-deductivo y contextos de descubrimiento, justificación y aplicación.',
      'Debate riguroso sobre "Epistemología y psicoanálisis" (2004): analiza cómo se contrastan hipótesis clínicas en la sesión analítica ("base empírica" en psicoanálisis), respondiendo con precisión lógica a la acusación popperiana de infalsabilidad.',
      'Defensa de la especificidad metodológica de las ciencias sociales y humanas ("La inexplicable sociedad", con Cecilia Hidalgo, 1998): articula explicación causal, comprensión de sentidos y modelos en ciencias sociales sin caer ni en el cientificismo ingenuo ni en el irracionalismo.',
      'Compromiso ético y universitario: unió siempre la exigencia de racionalidad crítica con la defensa de la universidad pública y los derechos humanos (CONADEP).'
    ],
    conceptosClave: [
      {
        termino: 'Contexto de descubrimiento, justificación y aplicación',
        explicacion:
          'Distinción clásica enseñada en IPC y Metodología UBA: cómo nace una hipótesis (descubrimiento), cómo se la valida con evidencia y lógica (justificación) y qué usos ético-prácticos tiene (aplicación).'
      },
      {
        termino: 'Método hipotético-deductivo y Niveles de enunciados',
        explicacion:
          'Diferencia los enunciados empíricos básicos (nivel 1), las generalizaciones empíricas (nivel 2) y los enunciados teóricos con términos no observables —como "inconsciente" o "esquema"— (nivel 3).'
      },
      {
        termino: 'Base empírica en Psicoanálisis',
        explicacion:
          'Frente a quienes niegan estatuto científico al psicoanálisis, Klimovsky distingue la base empírica filosófica, la epistemológica y la metodológica, mostrando cómo la clínica trabaja con indicios e hipótesis contrastables en transferencia.'
      },
      {
        termino: 'Explicación y Comprensión en Ciencias Sociales',
        explicacion:
          'Análisis claro de las controversias metodológicas entre naturalismo (explicación por leyes) y comprensivismo (sentido e intencionalidad) en psicología y ciencias sociales.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Las desventuras del conocimiento científico: Una introducción a la epistemología',
        año: '1994',
        resumen: 'Clásico absoluto de la universidad argentina en IPC y Metodología de la Investigación.'
      },
      {
        titulo: 'Epistemología y psicoanálisis (Volúmenes I y II)',
        año: '2004',
        resumen: 'Obra de referencia en Buenos Aires sobre validación clínica, hipótesis inconscientes y debate con Popper.'
      },
      {
        titulo: 'La inexplicable sociedad: Cuestiones de epistemología de las ciencias sociales (con Cecilia Hidalgo)',
        año: '1998',
        resumen: 'Recorrido riguroso y didáctico sobre los problemas metodológicos de las ciencias humanas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Karl R. Popper', autorId: 'popper', nota: 'Racionalismo crítico y método hipotético-deductivo (debatido luego respecto del psicoanálisis)' },
      { nombre: 'Imre Lakatos', autorId: 'lakatos', nota: 'Programas de investigación científica aplicados a las ciencias sociales y la psicología' },
      { nombre: 'Thomas S. Kuhn', autorId: 'kuhn', nota: 'Debate sobre paradigmas, comunidades científicas y racionalidad histórica' }
    ],
    influencioA: [
      { nombre: 'Juan Samaja', autorId: 'samaja', nota: 'Diálogo y contrapunto fecundo en la enseñanza de Metodología en Psicología UBA' },
      { nombre: 'Epistemología del Psicoanálisis en Argentina (R. H. Etchegoyen y APA/APdeBA)', nota: 'Décadas de seminarios sobre validación clínica e investigación conceptual' }
    ]
  },
  {
    id: 'lakatos',
    nombre: 'Imre Lakatos',
    apellidoCorto: 'Lakatos',
    matchKeys: ['lakatos', 'imre lakatos'],
    materiaIdsExtra: [
      'cbc-ipc',
      'metodologia-inv',
      'historia-psico',
      'problemas-filosoficos'
    ],
    fechas: '1922 – 1974',
    origen: 'Debrecen, Hungría · Londres (LSE), Reino Unido',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Filósofo de la ciencia húngaro-británico, discípulo crítico de Karl Popper y creador de la "Metodología de los Programas de Investigación Científica" (PIC: núcleo duro, cinturón protector y heurísticas). Clásico de CBC IPC y citado en Metodología de la Investigación UBA.',
    biografia:
      'Huyendo de la invasión soviética de Hungría en 1956, Imre Lakatos llegó a Inglaterra y se convirtió en el gran continuador y crítico de Karl Popper en la London School of Economics, intentando tender un puente racional entre el falsacionismo popperiano y la historia de los paradigmas de Thomas Kuhn.\n\nEn Psicología UBA es lectura esencial en CBC IPC y Metodología de la Investigación (citado en el programa 2026 junto a Popper y Kuhn): su modelo de los "Programas de Investigación Científica" resulta mucho más fiel que el falsacionismo ingenuo para comprender la historia de la psicología, donde distintos programas rivales (psicoanálisis, conductismo, cognitivismo, neurociencias) coexisten, protegen sus hipótesis centrales y compiten por su fecundidad.',
    principalesAportes: [
      'Falsacionismo sofisticado: una teoría científica nunca se abandona por una sola anomalía empírica aislada (como creía el falsacionismo ingenuo), sino únicamente cuando surge un programa rival con mayor poder explicativo y predictivo.',
      'Estructura de los "Programas de Investigación Científica" (PIC): todo programa se compone de un "núcleo duro" (hipótesis fundamentales irrefutables por decisión metodológica), un "cinturón protector" (hipótesis auxiliares modificables que absorben las anomalías) y dos heurísticas (negativa y positiva).',
      'Criterio de demarcación dinámico: diferencia entre "programas progresivos" (predicen hechos nuevos y amplían su contenido empírico) y "programas regresivos" o degenerativos (solo inventan parches ad hoc para explicar anomalías pasadas).',
      'Famosa máxima inspirada en Kant: "La filosofía de la ciencia sin historia de la ciencia es vacía; la historia de la ciencia sin filosofía de la ciencia es ciega" —puente directo entre Metodología e Historia de la Psicología.'
    ],
    conceptosClave: [
      {
        termino: 'Programa de Investigación Científica (PIC)',
        explicacion:
          'Unidad de análisis epistemológica que reemplaza a la teoría aislada: es una sucesión histórica de teorías emparentadas que comparten un mismo núcleo duro y reglas de trabajo.'
      },
      {
        termino: 'Núcleo duro y Cinturón protector',
        explicacion:
          'El núcleo duro contiene los postulados intocables del programa (por ejemplo, la existencia del inconsciente o el procesamiento de información); ante un problema empírico, los científicos ajustan primero el cinturón protector de hipótesis auxiliares.'
      },
      {
        termino: 'Heurística negativa y Heurística positiva',
        explicacion:
          'La heurística negativa indica qué caminos evitar (no atacar el núcleo duro); la heurística positiva señala qué problemas investigar y cómo perfeccionar los modelos.'
      },
      {
        termino: 'Programas progresivos vs. regresivos',
        explicacion:
          'Permite evaluar racionalmente programas rivales en competencia (a diferencia de la "incomensurabilidad" más radical de Kuhn), observando si generan descubrimientos genuinos o solo excusas defensivas.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'La metodología de los programas de investigación científica',
        año: '1978',
        resumen: 'Obra fundamental estudiada en IPC y Metodología sobre PIC, núcleo duro, cinturón protector y falsacionismo sofisticado.'
      },
      {
        titulo: 'Historia de la ciencia y sus reconstrucciones racionales',
        año: '1971',
        resumen: 'Articula historia interna, historia externa y evaluación epistemológica de teorías.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Karl R. Popper', autorId: 'popper', nota: 'Falsacionismo reformulado en clave histórica y sofisticada' },
      { nombre: 'Thomas S. Kuhn', autorId: 'kuhn', nota: 'Debate sobre tenacidad de los paradigmas, anomalías e historia real de la ciencia' }
    ],
    influencioA: [
      { nombre: 'Paul Feyerabend', autorId: 'feyerabend', nota: 'Amistad intelectual célebre y debate plasmado en "Contra el método" (dedicado a Lakatos)' },
      { nombre: 'Gregorio Klimovsky', autorId: 'klimovsky', nota: 'Difusión y aplicación de los PIC en la epistemología argentina y psicología' },
      { nombre: 'Juan Samaja', autorId: 'samaja', nota: 'Diálogo crítico en Metodología de la Investigación (Psicología UBA)' }
    ]
  },
  {
    id: 'feyerabend',
    nombre: 'Paul Feyerabend',
    apellidoCorto: 'Feyerabend',
    matchKeys: ['feyerabend', 'paul feyerabend'],
    materiaIdsExtra: [
      'cbc-ipc',
      'metodologia-inv',
      'problemas-filosoficos',
      'historia-psico'
    ],
    fechas: '1924 – 1994',
    origen: 'Viena, Austria · Berkeley, Estados Unidos · Zúrich, Suiza',
    corriente: 'Epistemología y Lenguaje',
    resumenCorto:
      'Filósofo de la ciencia austríaco célebre por su "Tratado contra el método" (1975) y su "anarquismo epistemológico". Mostró que ningún método único ni rígido explica los grandes avances científicos y defendió el pluralismo teórico frente al dogmatismo cientificista.',
    biografia:
      'Alumno de Karl Popper y amigo íntimo —y rival filosófico— de Imre Lakatos, Paul Karl Feyerabend se convirtió en el gran provocador de la epistemología contemporánea tras estudiar la historia real de Galileo y la física moderna y comprobar que los mayores descubrimientos violaron sistemáticamente las "reglas sagradas" del método científico.\n\nEn Psicología UBA es un clásico infaltable en CBC IPC, Metodología de la Investigación y Problemas Filosóficos (como cuarto vértice del cuarteto Popper–Kuhn–Lakatos–Feyerabend): su célebre lema "todo vale" (*anything goes*) suele malinterpretarse como indiferencia hacia el rigor, cuando en realidad es una defensa apasionada del pluralismo metodológico —vital en una disciplina tan diversa como la psicología— y una crítica democrática al autoritarismo del "experto" en salud y sociedad.',
    principalesAportes: [
      'Crítica radical al monismo metodológico ("Tratado contra el método", 1975): la historia de la ciencia demuestra que no existe una receta metodológica única y universal; intentar imponer un solo método rígido sofoca la creatividad y el progreso del conocimiento.',
      'Principio de "proliferación" y pluralismo teórico: cuantas más teorías, hipótesis e incluso tradiciones rivales convivan y se critiquen mutuamente, mejor conocemos la realidad (argumento muy valorado frente a los intentos de reducir la psicología a una sola escuela).',
      'Inconmensurabilidad y carga teórica de la observación (en paralelo con Thomas Kuhn): las observaciones nunca son neutras, sino interpretadas desde marcos teóricos y lenguajes específicos.',
      'Crítica política al cientificismo ("La ciencia en una sociedad libre", 1978): cuestiona el monopolio absoluto de una ciencia burocratizada sobre la educación, la salud y las decisiones públicas, defendiendo una sociedad plural y democrática.'
    ],
    conceptosClave: [
      {
        termino: 'Anarquismo epistemológico ("Todo vale")',
        explicacion:
          'No significa que cualquier afirmación sea igualmente verdadera, sino que el único principio metodológico que no frena el avance del conocimiento es no encerrarse de antemano en un único método obligatorio.'
      },
      {
        termino: 'Principio de proliferación',
        explicacion:
          'Inventar y sostener teorías alternativas —aun cuando contradigan el consenso dominante— es indispensable porque muchas fallas de una teoría solo se vuelven visibles al contrastarla con otra.'
      },
      {
        termino: 'Contrainducción',
        explicacion:
          'Estrategia legítima (usada por Galileo) de proponer hipótesis que contradicen temporalmente los "hechos" aceptados o las teorías establecidas para descubrir nuevos fenómenos.'
      },
      {
        termino: 'Crítica al cientificismo dogmático',
        explicacion:
          'Distingue la investigación científica viva y plural de su transformación en una ideología autoritaria que descalifica otros saberes clínicos, culturales o comunitarios.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Tratado contra el método: Esquema de una teoría anarquista del conocimiento',
        año: '1975',
        resumen: 'Clásico provocador estudiado en IPC y Metodología sobre pluralismo metodológico, Galileo y contrainducción.'
      },
      {
        titulo: 'La ciencia en una sociedad libre',
        año: '1978',
        resumen: 'Extiende su crítica epistemológica al plano político-democrático y al rol social de los expertos.'
      },
      {
        titulo: 'Adiós a la razón',
        año: '1987',
        resumen: 'Ensayos accesibles contra el racionalismo rígido y en defensa de la diversidad cultural y epistémica.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Karl R. Popper', autorId: 'popper', nota: 'Maestro inicial en Londres frente a cuyo racionalismo normativo se rebela' },
      { nombre: 'Imre Lakatos', autorId: 'lakatos', nota: 'Interlocutor predilecto: "Contra el método" nació como un debate epistolar con él' },
      { nombre: 'Thomas S. Kuhn', autorId: 'kuhn', nota: 'Desarrollo paralelo de la noción de inconmensurabilidad entre teorías' },
      { nombre: 'Ludwig Wittgenstein', autorId: 'wittgenstein', nota: 'Pluralidad de juegos del lenguaje y formas de vida' }
    ],
    influencioA: [
      { nombre: 'Metodología de la Investigación y Epistemología crítica (UBA)', nota: 'Defensa del pluralismo metodológico en ciencias sociales, clínicas y cualitativas' },
      { nombre: 'Estudios sociales de la ciencia contemporáneos', nota: 'Crítica al cientificismo y democratización del saber científico' }
    ]
  },

  // ======================== ESCUELA DE PALO ALTO (MRI) Y ANTROPOLOGÍA CULTURAL ========================
  {
    id: 'don-jackson',
    nombre: 'Don D. Jackson',
    apellidoCorto: 'Don Jackson',
    matchKeys: ['jackson, d', 'don jackson', 'don d. jackson'],
    materiaIdsExtra: [
      'clinica-sistemica',
      'clinica-sistemica-familia-pareja-entrenamiento',
      'psico-clinica-psicoterapias-2'
    ],
    fechas: '1920 – 1968',
    origen: 'Oakland / Palo Alto, California, Estados Unidos',
    corriente: 'Sistémica y Humanista',
    resumenCorto:
      'Psiquiatra estadounidense, fundador del Mental Research Institute (MRI) de Palo Alto y cofundador de la revista Family Process. Acuñó el concepto de homeostasis familiar y fue coautor del doble vínculo y de Teoría de la comunicación humana.',
    biografia:
      'Formado en psiquiatría y psicoanálisis interpersonal junto a Harry Stack Sullivan en Chestnut Lodge, Don De Avila Jackson se sumó en 1954 como consultor psiquiátrico al proyecto de Gregory Bateson sobre comunicación y esquizofrenia en Palo Alto.\n\nEn 1959 fundó el célebre Mental Research Institute (MRI), cuna institucional de la terapia familiar sistémica y de la terapia breve, y en 1962 cofundó con Nathan Ackerman y Jay Haley la revista Family Process. Su mirada clínica desplazó el foco desde la patología individual hacia las reglas interaccionales y la homeostasis del sistema familiar.',
    principalesAportes: [
      'Formulación del concepto de "homeostasis familiar" (1957): la familia opera como un sistema autorregulado con retroalimentación negativa que resiste cambios bruscos.',
      'Fundación del Mental Research Institute (MRI) de Palo Alto (1959), donde convocó a Paul Watzlawick, Virginia Satir, John Weakland, Jay Haley y Richard Fisch.',
      'Coautoría del artículo fundacional sobre el doble vínculo ("Hacia una teoría de la esquizofrenia", 1956) y de "Teoría de la comunicación humana" (1967).',
      'Concepto de "quid pro quo" marital y análisis de las reglas familiares implícitas en parejas y sistemas con un "paciente identificado".'
    ],
    conceptosClave: [
      {
        termino: 'Homeostasis familiar',
        explicacion:
          'Tendencia del sistema familiar a mantener su equilibrio relacional frente a cambios; el síntoma de un miembro suele cumplir una función estabilizadora dentro de ese equilibrio.'
      },
      {
        termino: 'Reglas familiares',
        explicacion:
          'Acuerdos relacionales mayormente implícitos que definen qué conductas, roles y modos de comunicación están permitidos o excluidos en la familia.'
      },
      {
        termino: 'Quid pro quo marital',
        explicacion:
          'Pacto relacional (explícito o tácito) mediante el cual los integrantes de una pareja negocian la definición de la relación y el intercambio de conductas.'
      },
      {
        termino: 'Terapia conjunta familiar',
        explicacion:
          'Encuadre pionero en el que se entrevista a toda la familia junta en lugar de aislar al "paciente identificado", para observar y modificar las pautas en vivo.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Teoría de la comunicación humana (con P. Watzlawick y J. Beavin)',
        año: '1967',
        resumen: 'Obra canónica sobre pragmática de la comunicación, axiomas y patologías interaccionales.'
      },
      {
        titulo: 'Comunicación, familia y matrimonio / Terapia familiar y salud mental',
        año: '1968',
        resumen: 'Recopilaciones póstumas de sus artículos clave sobre homeostasis familiar, reglas y terapia conjunta.'
      },
      {
        titulo: 'Hacia una teoría de la esquizofrenia (con G. Bateson, J. Haley y J. Weakland)',
        año: '1956',
        resumen: 'Paper fundacional de la hipótesis del doble vínculo en Behavioral Science.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Harry Stack Sullivan', nota: 'Psiquiatría interpersonal y foco en los vínculos presentes' },
      { nombre: 'Gregory Bateson', autorId: 'bateson', nota: 'Cibernética, epistemología sistémica y proyecto de Palo Alto' }
    ],
    influencioA: [
      { nombre: 'Paul Watzlawick', autorId: 'watzlawick', nota: 'Colaboración en el MRI y coautoría de Teoría de la comunicación humana' },
      { nombre: 'Jay Haley', autorId: 'jay-haley', nota: 'Terapia estratégica y fundación de Family Process' },
      { nombre: 'John H. Weakland', autorId: 'weakland', nota: 'Investigación interaccional y Centro de Terapia Breve del MRI' },
      { nombre: 'Mara Selvini Palazzoli', autorId: 'selvini-palazzoli', nota: 'Modelo sistémico y concepto de juego/homeostasis familiar en la Escuela de Milán' }
    ]
  },
  {
    id: 'jay-haley',
    nombre: 'Jay Haley',
    apellidoCorto: 'Haley',
    matchKeys: ['haley'],
    materiaIdsExtra: [
      'clinica-sistemica',
      'clinica-sistemica-familia-pareja-entrenamiento',
      'psico-clinica-psicoterapias-2',
      'trabajo-familias-ambito-juridico'
    ],
    fechas: '1923 – 2007',
    origen: 'Midwest (Wyoming) / Palo Alto / Washington D. C., Estados Unidos',
    corriente: 'Sistémica y Humanista',
    resumenCorto:
      'Referente central de la Escuela de Palo Alto y creador de la Terapia Familiar Estratégica. Estudió el poder y las jerarquías en las relaciones, las directivas paradójicas, la obra de Milton Erickson y el entrenamiento en vivo de terapeutas.',
    biografia:
      'Formado en comunicación en la Universidad de Stanford, Jay Haley se integró en 1953 al equipo de Gregory Bateson en Palo Alto, donde participó durante una década en la investigación sobre comunicación, paradojas, hipnosis (estudiando directamente a Milton H. Erickson) y esquizofrenia.\n\nFue el primer editor de la revista Family Process (1962), trabajó junto a Salvador Minuchin en la Philadelphia Child Guidance Clinic y fundó con Cloé Madanes el Family Therapy Institute en Washington D. C. Su obra —muy estudiada en Clínica Sistémica y Prácticas UBA— combina rigor estratégico, análisis del ciclo vital familiar y formación práctica con supervisión en vivo.',
    principalesAportes: [
      'Creación de la Terapia Familiar Estratégica: el terapeuta diseña directivas específicas (directas o paradójicas) a medida del problema y del sistema.',
      'Análisis del "triángulo perverso" (coalición intergeneracional encubierta que desautoriza las jerarquías parentales) y de las luchas por definir la relación.',
      'Estudio de los "trastornos de la emancipación juvenil": síntomas graves en jóvenes como modo de estabilizar una crisis familiar en el pasaje a la adultez.',
      'Sistematización de la entrevista inicial en etapas y del entrenamiento clínico de terapeutas en vivo mediante Cámara Gesell.'
    ],
    conceptosClave: [
      {
        termino: 'Terapia estratégica',
        explicacion:
          'Modelo clínico en el que el terapeuta asume responsabilidad activa en diseñar estrategias y tareas concretas para destrabar secuencias sintomáticas repetitivas.'
      },
      {
        termino: 'Triángulo perverso',
        explicacion:
          'Coalición encubierta entre dos miembros de distinta generación (por ej., un progenitor y un hijo) contra un tercero, que altera la jerarquía y sostiene el síntoma.'
      },
      {
        termino: 'Directivas paradójicas y ordalías',
        explicacion:
          'Intervenciones que prescriben el síntoma o redefinen la secuencia conductual para que el paciente/familia recupere el control voluntario sobre la conducta.'
      },
      {
        termino: 'Emancipación juvenil',
        explicacion:
          'Etapa crítica del ciclo vital familiar en la que el síntoma de un joven (psicosis, consumo, crisis) puede quedar atrapado en el equilibrio parental.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Terapia para resolver problemas',
        año: '1976',
        resumen: 'Manual clásico sobre entrevistas familiares, jerarquías, directivas y estrategias de cambio.'
      },
      {
        titulo: 'Trastornos de la emancipación juvenil y terapia familiar',
        año: '1980',
        resumen: 'Estudio clínico sobre crisis adolescentes y juveniles, control social y terapia familiar.'
      },
      {
        titulo: 'Aprender y enseñar psicoterapia',
        año: '1997',
        resumen: 'Texto central en Clínica Sistémica UBA sobre entrenamiento, supervisión en vivo y desarrollo de competencias clínicas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Gregory Bateson', autorId: 'bateson', nota: 'Proyecto de Palo Alto, paradojas comunicacionales y doble vínculo' },
      { nombre: 'Don D. Jackson', autorId: 'don-jackson', nota: 'Terapia familiar conjunta, MRI y Family Process' },
      { nombre: 'Milton H. Erickson', nota: 'Hipnosis clínica, directivas indirectas y terapia breve orientada al cambio' }
    ],
    influencioA: [
      { nombre: 'Salvador Minuchin', autorId: 'minuchin', nota: 'Trabajo conjunto en Filadelfia sobre jerarquías y entrenamiento en vivo' },
      { nombre: 'Terapia Familiar Estratégica y Breve', nota: 'Intervenciones directivas, ciclo vital y supervisión con Cámara Gesell' }
    ]
  },
  {
    id: 'weakland',
    nombre: 'John H. Weakland',
    apellidoCorto: 'Weakland',
    matchKeys: ['weakland'],
    materiaIdsExtra: [
      'clinica-sistemica',
      'clinica-sistemica-familia-pareja-entrenamiento',
      'psico-clinica-psicoterapias-2'
    ],
    fechas: '1919 – 1995',
    origen: 'Charleston (Virginia Occidental) / Palo Alto, Estados Unidos',
    corriente: 'Sistémica y Humanista',
    resumenCorto:
      'Antropólogo e ingeniero químico estadounidense, miembro original del proyecto de Bateson en Palo Alto y cofundador del Centro de Terapia Breve del MRI junto a Richard Fisch y Paul Watzlawick. Articuló el modelo de resolución de problemas y las soluciones intentadas.',
    biografia:
      'Formado inicialmente como ingeniero químico en Cornell, John H. Weakland dio un giro hacia la antropología cultural —estudiando con Gregory Bateson y Margaret Mead en Nueva York— antes de convertirse en el primer investigador contratado por Bateson en 1953 para el proyecto de Palo Alto.\n\nEn el Mental Research Institute (MRI) codirigió junto a Richard Fisch y Paul Watzlawick el célebre Brief Therapy Center (1967), donde desarrollaron el modelo de Terapia Breve focalizada en la resolución de problemas: una clínica pragmática, respetuosa de la postura del consultante y orientada a interrumpir las "soluciones intentadas" que perpetúan el problema.',
    principalesAportes: [
      'Coautoría del artículo fundacional del doble vínculo (1956) y de la investigación antropológico-comunicacional del grupo de Palo Alto.',
      'Cofundación del Brief Therapy Center del MRI (1967) junto a Richard Fisch y Paul Watzlawick, sentando las bases de la terapia breve sistémica.',
      'Desarrollo del concepto de "soluciones intentadas": cómo los esfuerzos bienintencionados pero reiterados del consultante o su entorno mantienen vivo el problema.',
      'Formulación de la estrategia de "ir despacio", uso de la "postura del cliente" y maniobras tácticas de cambio en sesiones breves.'
    ],
    conceptosClave: [
      {
        termino: 'Soluciones intentadas',
        explicacion:
          'Acciones repetidas que el consultante o su red aplican para resolver una dificultad y que, paradójicamente, alimentan el circuito que mantiene el problema.'
      },
      {
        termino: 'Terapia Breve focalizada en problemas',
        explicacion:
          'Modelo del MRI (máximo ~10 sesiones) que define operativamente el problema actual, identifica la solución intentada y promueve un giro de 180° en la pauta.'
      },
      {
        termino: 'Postura del consultante',
        explicacion:
          'Valores, lenguaje y creencias desde los cuales la persona entiende su situación; el terapeuta trabaja "desde" esa postura en lugar de confrontarla.'
      },
      {
        termino: 'Cambio 1 vs. Cambio 2',
        explicacion:
          'Diferencia entre cambios dentro de las mismas reglas del sistema ("más de lo mismo") y cambios que transforman las reglas mismas del sistema.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Cambio: Formación y solución de los problemas humanos (con P. Watzlawick y R. Fisch)',
        año: '1974',
        resumen: 'Texto fundamental sobre cambio 1/2, soluciones intentadas y reencuadre terapéutico.'
      },
      {
        titulo: 'La táctica del cambio (con R. Fisch y L. Segal)',
        año: '1982',
        resumen: 'Guía clínica detallada del Centro de Terapia Breve del MRI sobre entrevistas, postura del cliente e intervenciones.'
      },
      {
        titulo: 'Brief Therapy: Focused Problem Resolution (con R. Fisch, P. Watzlawick y A. Bodin)',
        año: '1974',
        resumen: 'Artículo clásico en Family Process estudiado en Práctica Clínica Sistémica UBA.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Gregory Bateson', autorId: 'bateson', nota: 'Maestro en antropología y director del proyecto de Palo Alto' },
      { nombre: 'Margaret Mead', autorId: 'margaret-mead', nota: 'Formación antropológica en cultura a distancia en Columbia' },
      { nombre: 'Don D. Jackson', autorId: 'don-jackson', nota: 'Fundación del MRI y clínica interaccional' }
    ],
    influencioA: [
      { nombre: 'Paul Watzlawick', autorId: 'watzlawick', nota: 'Coautoría de Cambio y codirección del Brief Therapy Center del MRI' },
      { nombre: 'Terapia Breve Centrada en Soluciones (Steve de Shazer e Insoo Kim Berg)', nota: 'Herencia directa del modelo interaccional breve del MRI' }
    ]
  },
  {
    id: 'margaret-mead',
    nombre: 'Margaret Mead',
    apellidoCorto: 'Margaret Mead',
    matchKeys: ['mead, m', 'margaret mead'],
    materiaIdsExtra: [
      'problemas-antropologicos',
      'psico-social',
      'psico-desarrollo-adolescencia',
      'estudios-genero',
      'clinica-sistemica'
    ],
    fechas: '1901 – 1978',
    origen: 'Filadelfia / Nueva York, Estados Unidos',
    corriente: 'Social e Institucional',
    resumenCorto:
      'Antropóloga cultural estadounidense clave de la escuela de Cultura y Personalidad. Demostró mediante estudios etnográficos en Samoa y Nueva Guinea que la adolescencia y los roles de género son construcciones culturales, y fue figura central de las Conferencias Macy de cibernética junto a Gregory Bateson.',
    biografia:
      'Discípula de Franz Boas y Ruth Benedict en la Universidad de Columbia, Margaret Mead revolucionó las ciencias sociales a los 26 años con "Adolescencia, sexo y cultura en Samoa" (1928), cuestionando la idea biologicista de que la crisis adolescente es universal e inevitable.\n\nDurante la década de 1930 realizó extensos trabajos de campo en Nueva Guinea y Bali junto a Gregory Bateson —introduciendo el registro fotográfico y fílmico en la antropología visual— y en los años 40 y 50 impulsó junto a él las Conferencias Macy sobre Cibernética, puente decisivo hacia el pensamiento sistémico y la teoría de la comunicación.',
    principalesAportes: [
      'Crítica al determinismo biológico en psicología del desarrollo: la adolescencia no es universalmente tormentosa, sino moldeada por la organización cultural.',
      'Estudios pioneros sobre género y temperamento en tres sociedades de Nueva Guinea (Arapesh, Mundugumor y Tchambuli), mostrando la variabilidad cultural de lo "masculino" y lo "femenino".',
      'Consolidación de la escuela de "Cultura y Personalidad" y desarrollo de la antropología visual (etnografía fotográfica en Bali junto a Gregory Bateson).',
      'Impulso interdisciplinario a la cibernética de primer y segundo orden en las Conferencias Macy (cibernética de la cibernética).'
    ],
    conceptosClave: [
      {
        termino: 'Relativismo cultural y desarrollo',
        explicacion:
          'Las etapas vitales (como la adolescencia) y las formas de subjetivación varían profundamente según las pautas de crianza y las instituciones culturales.'
      },
      {
        termino: 'Construcción cultural del género',
        explicacion:
          'En "Sexo y temperamento" mostró que rasgos atribuidos en Occidente a la biología masculina o femenina pueden invertirse o distribuirse de modo distinto en otras culturas.'
      },
      {
        termino: 'Culturas posfigurativas, cofigurativas y prefigurativas',
        explicacion:
          'Tipología sobre la transmisión intergeneracional: de los mayores a los jóvenes (posfigurativa), entre pares (cofigurativa) o donde los adultos también aprenden de los jóvenes (prefigurativa).'
      },
      {
        termino: 'Cibernética de la cibernética',
        explicacion:
          'Propuesta formulada por Mead en 1968 para aplicar los principios cibernéticos a los propios sistemas sociales y a los observadores que los estudian.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Adolescencia, sexo y cultura en Samoa',
        año: '1928',
        resumen: 'Etnografía fundacional que cuestionó la universalidad biológica de la crisis adolescente.'
      },
      {
        titulo: 'Sexo y temperamento en tres sociedades primitivas',
        año: '1935',
        resumen: 'Clásico sobre la variabilidad cultural de los roles de género y el temperamento.'
      },
      {
        titulo: 'Balinese Character: A Photographic Analysis (con G. Bateson)',
        año: '1942',
        resumen: 'Obra pionera de la antropología visual sobre crianza, ethos cultural y comunicación no verbal.'
      },
      {
        titulo: 'Cultura y compromiso',
        año: '1970',
        resumen: 'Ensayo sobre brecha generacional y culturas posfigurativas, cofigurativas y prefigurativas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Franz Boas y Ruth Benedict', nota: 'Antropología cultural estadounidense y crítica al determinismo biológico' }
    ],
    influencioA: [
      { nombre: 'Gregory Bateson', autorId: 'bateson', nota: 'Trabajo etnográfico conjunto en Nueva Guinea y Bali y Conferencias Macy de cibernética' },
      { nombre: 'John H. Weakland', autorId: 'weakland', nota: 'Formación antropológica en Columbia previa al proyecto de Palo Alto' },
      { nombre: 'Estudios de Género y Psicología del Desarrollo', nota: 'Desnaturalización cultural de la adolescencia y de los roles de género' }
    ]
  },
  {
    id: 'asch',
    nombre: 'Solomon E. Asch',
    apellidoCorto: 'Asch',
    matchKeys: ['asch', 'solomon asch', 'solomon e asch'],
    materiaIdsExtra: [
      'psico-social',
      'etica-deontologia-ddhh',
      'historia-psico',
      'procesos-psico-basicos'
    ],
    fechas: '1907 – 1996',
    origen: 'Varsovia, Polonia · Nueva York / Swarthmore / Pensilvania, Estados Unidos',
    corriente: 'Social e Institucional',
    resumenCorto:
      'Psicólogo social polaco-estadounidense formado junto a Max Wertheimer en la tradición de la Gestalt. Célebre por sus experimentos de conformidad grupal con líneas (1951–1956) y por sus estudios sobre formación de impresiones ("rasgos centrales y periféricos"). Mentor de Stanley Milgram.',
    biografia:
      'Nacido en Varsovia y emigrado de niño a Nueva York, Solomon Eliot Asch se doctoró en Columbia y trabajó estrechamente con Max Wertheimer en la New School for Social Research, trasladando la mirada holística de la Psicología de la Gestalt al campo de la Psicología Social.\n\nEn Psicología UBA es referencia clásica en Psicología Social y en Ética y Derechos Humanos (junto a Stanley Milgram y Philip Zimbardo): sus célebres experimentos de comparación de líneas en Swarthmore College mostraron hasta qué punto una mayoría unánime puede presionar a un individuo a negar la evidencia de sus propios sentidos —pero también cómo la presencia de un solo disidente basta para restituir la independencia de juicio.',
    principalesAportes: [
      'Experimentos de conformidad grupal (1951–1956): al pedir a participantes comparar longitudes de líneas frente a una mayoría de cómplices que respondían erróneamente, alrededor de un tercio de las respuestas cedió a la presión grupal (y cerca del 75% se conformó al menos una vez).',
      'Efecto decisivo del disidente: demostró que bastaba con que un solo integrante del grupo rompiera la unanimidad para que la conformidad cayera drásticamente —base experimental sobre la importancia de las minorías activas.',
      'Teoría gestáltica de la formación de impresiones (1946): demostró que no percibimos a las personas sumando rasgos aislados, sino organizándolos en una totalidad coherente donde ciertos "rasgos centrales" (como "cálido" vs. "frío") reconfiguran el sentido de todos los demás.',
      'Manual "Psicología Social" (1952) y crítica al conductismo reduccionista: defendió que el sujeto social busca comprender la realidad de manera racional y relacional, no solo responder mecánicamente a refuerzos.'
    ],
    conceptosClave: [
      {
        termino: 'Conformidad (Presión de la mayoría)',
        explicacion:
          'Ajuste del juicio o la conducta individual para coincidir con una mayoría unánime, incluso frente a un error perceptivo evidente.'
      },
      {
        termino: 'Independencia y Ruptura de la unanimidad',
        explicacion:
          'Asch subrayó tanto la conformidad como la resistencia: cuando aparece al menos un aliado que disiente, el sujeto recupera autonomía para sostener su percepción.'
      },
      {
        termino: 'Rasgos centrales y periféricos',
        explicacion:
          'En la percepción interpersonal, cambiar un solo rasgo central ("cálido" por "frío") transforma globalmente la impresión que nos formamos de alguien (efecto gestáltico).'
      },
      {
        termino: 'Efecto de primacía',
        explicacion:
          'Los primeros rasgos que conocemos de una persona funcionan como marco organizador que sesga la interpretación de la información posterior.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Psicología Social (Social Psychology)',
        año: '1952',
        resumen: 'Obra monumental donde integra la Gestalt con la interacción grupal, la percepción interpersonal y la independencia moral.'
      },
      {
        titulo: 'Effects of Group Pressure upon the Modification and Distortion of Judgments',
        año: '1951',
        resumen: 'Artículo fundacional donde presenta el paradigma experimental de las líneas y la presión de la mayoría.'
      },
      {
        titulo: 'Forming Impressions of Personality',
        año: '1946',
        resumen: 'Estudio clásico sobre rasgos centrales ("cálido/frío"), efecto de primacía y percepción holística de personas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Max Wertheimer', autorId: 'wertheimer', nota: 'Mentor en la New School; base gestáltica para pensar la percepción social como totalidad' },
      { nombre: 'Kurt Lewin', autorId: 'lewin', nota: 'Diálogo sobre campo social, normas grupales y dinámica colectiva' }
    ],
    influencioA: [
      { nombre: 'Stanley Milgram', autorId: 'milgram', nota: 'Discípulo y asistente directo: pasó de la conformidad grupal de Asch a la obediencia a la autoridad' },
      { nombre: 'Philip G. Zimbardo', autorId: 'zimbardo', nota: 'Integrante de la tríada clásica Asch–Milgram–Zimbardo sobre presión situacional y ética experimental' },
      { nombre: 'Serge Moscovici', autorId: 'moscovici', nota: 'Retomó críticamente el paradigma de Asch para estudiar la influencia de las minorías activas' }
    ]
  },
  {
    id: 'zimbardo',
    nombre: 'Philip G. Zimbardo',
    apellidoCorto: 'Zimbardo',
    matchKeys: ['zimbardo', 'philip zimbardo', 'philip g zimbardo'],
    materiaIdsExtra: [
      'psico-social',
      'etica-deontologia-ddhh',
      'psico-juridica',
      'historia-psico'
    ],
    fechas: '1933 – 2024',
    origen: 'Nueva York · Stanford, Estados Unidos',
    corriente: 'Social e Institucional',
    resumenCorto:
      'Psicólogo social estadounidense (profesor emérito de Stanford y expresidente de la APA), célebre por el Experimento de la Cárcel de Stanford (1971) y "El efecto Lucifer". Completa junto a Asch y Milgram la tríada clásica sobre poder situacional, roles institucionales y ética de la investigación.',
    biografia:
      'Nacido en el Bronx (Nueva York) —donde fue compañero de secundaria de Stanley Milgram— y doctorado en Yale, Philip George Zimbardo desarrolló gran parte de su carrera en la Universidad de Stanford. En 1971 condujo el célebre Experimento de la Cárcel de Stanford, que debió interrumpirse a los seis días por la rápida escalada de abuso de poder entre estudiantes asignados al azar al rol de "guardias" y "prisioneros".\n\nEn Psicología UBA es referencia obligada en Psicología Social, Psicología Jurídica y Ética y Derechos Humanos (en diálogo directo con Stanley Milgram, Solomon Asch y Hannah Arendt): tanto por su análisis del poder de las situaciones y las instituciones totales ("efecto Lucifer") como por las revisiones metodológicas y éticas posteriores que cuestionaron el rol activo del investigador y consolidaron los estándares actuales de comités de ética.',
    principalesAportes: [
      'Experimento de la Cárcel de Stanford (1971): investigó cómo la asignación de roles institucionales asimétricos, uniformes y desindividuación puede inducir conductas abusivas en personas sin patología previa (detenido tras 6 días de los 14 previstos).',
      'Concepto de "Efecto Lucifer" (2007): analiza cómo sistemas e instituciones corruptoras ("malos barriles") transforman a personas comunes, aplicado luego a casos reales como las torturas en la prisión de Abu Ghraib.',
      'Estudios sobre "desindividuación" (1969): pérdida de autoconciencia y responsabilidad individual en contextos de anonimato grupal o institucional.',
      'Debate ético y metodológico contemporáneo: las críticas documentales posteriores sobre el sesgo del experimentador en Stanford se trabajan en Ética y DD.HH. UBA como caso testigo de integridad científica y protección de participantes.'
    ],
    conceptosClave: [
      {
        termino: 'Efecto Lucifer (Poder de la situación)',
        explicacion:
          'Procesos situacionales y sistémicos que llevan a individuos comunes a cometer actos crueles cuando la institución legitima el abuso y diluye la responsabilidad personal.'
      },
      {
        termino: 'Desindividuación',
        explicacion:
          'Estado de anonimato y disolución de la identidad personal (uniformes, números, anteojos oscuros) que reduce las inhibiciones morales habituales.'
      },
      {
        termino: 'Roles institucionales',
        explicacion:
          'Guiones de autoridad o sumisión que las personas internalizan rápidamente dentro de instituciones cerradas, condicionando percepción, afecto y conducta.'
      },
      {
        termino: 'Banalidad del heroísmo',
        explicacion:
          'Contracara trabajada por Zimbardo en sus últimos años: así como el mal puede volverse banal, también personas comunes pueden entrenarse para resistir la conformidad y actuar solidariamente.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El efecto Lucifer: el porqué de la maldad',
        año: '2007',
        resumen: 'Reconstrucción detallada del Experimento de Stanford y su comparación con Abu Ghraib, obediencia y sistemas institucionales.'
      },
      {
        titulo: 'Interpersonal Dynamics in a Simulated Prison (con C. Haney y W. C. Banks)',
        año: '1973',
        resumen: 'Artículo original donde se reportan los hallazgos del Experimento de la Cárcel de Stanford.'
      },
      {
        titulo: 'La paradoja del tiempo (con J. Boyd)',
        año: '2008',
        resumen: 'Investigación sobre la "perspectiva temporal" (pasado, presente y futuro) y su impacto en la salud mental y la toma de decisiones.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Stanley Milgram', autorId: 'milgram', nota: 'Compañero de secundaria en el Bronx y referente directo en poder situacional y obediencia' },
      { nombre: 'Solomon E. Asch', autorId: 'asch', nota: 'Estudios previos sobre conformidad grupal y presión del entorno social' },
      { nombre: 'Kurt Lewin', autorId: 'lewin', nota: 'Primacía del campo situacional sobre las explicaciones puramente disposicionales' }
    ],
    influencioA: [
      { nombre: 'Juan Jorge Michel Fariña', autorId: 'michel-farina', nota: 'Análisis ético y deontológico de la tríada Asch–Milgram–Zimbardo en Ética y DD.HH. UBA' },
      { nombre: 'Psicología Social, Jurídica y Ética de la Investigación', nota: 'Debate sobre instituciones totales, desindividuación y límites éticos en experimentos con humanos' }
    ]
  },
  // ======================== INSTITUCIONES, GRUPOS Y ORGANIZACIONES ========================
  {
    id: 'jaques',
    nombre: 'Elliott Jaques',
    apellidoCorto: 'Jaques',
    matchKeys: ['jaques', 'elliott jaques'],
    materiaIdsExtra: [
      'psico-organizacional-institucional',
      'psico-trabajo-prof',
      'psico-aplicada-organizaciones',
      'teoria-tecnica-grupos'
    ],
    fechas: '1917 – 2003',
    origen: 'Toronto, Canadá · Londres (Tavistock Institute) · Washington, Estados Unidos',
    corriente: 'Social e Institucional',
    resumenCorto:
      'Psicoanalista y científico social canadiense, cofundador del Tavistock Institute of Human Relations y analizante de Melanie Klein. Pionero del análisis organizacional (Proyecto Glacier), describió los sistemas sociales como defensa contra ansiedades psicóticas y formuló la teoría de la "organización requerida".',
    biografia:
      'Médico, doctor en Relaciones Sociales por Harvard y psicoanalista formado con Melanie Klein en Londres, Elliott Jaques fue miembro fundador del Tavistock Institute of Human Relations (1947). Allí lideró el célebre Proyecto Glacier Metal Company (durante casi dos décadas), dando nacimiento al socioanálisis y a la consultoría organizacional moderna.\n\nEn Psicología UBA es lectura fundamental en Psicología Institucional y Psicología del Trabajo (y mentor directo de Aldo Schlemenson): tanto por su tesis clásica de que las instituciones funcionan como sistemas de defensa contra ansiedades persecutorias y depresivas (organizaciones "paranoigénicas" vs. "requeridas") como por su análisis de la discrecionalidad, la responsabilidad y la justicia en el trabajo.',
    principalesAportes: [
      'Los sistemas sociales como defensa contra la ansiedad (1951–1955): retomando a Melanie Klein, mostró que los miembros de una organización usan sus estructuras, roles y rituales para defenderse colectivamente de ansiedades paranoides y depresivas.',
      'Proyecto Glacier y método socioanalítico: intervención prolongada con la dirección y los trabajadores de la Glacier Metal Company que demostró la importancia de clarificar la estructura manifiesta, supuesta, existente y requerida de una organización.',
      'Teoría de la Organización Requerida y "lapso de discrecionalidad": propuso medir la complejidad de un puesto por el horizonte temporal máximo en el que una persona decide de modo autónomo, buscando alinear capacidad individual, responsabilidad y remuneración equitativa.',
      'Crítica a las "organizaciones paranoigénicas": instituciones con reglas ambiguas, liderazgos arbitrarios o falta de confianza que generan sospecha crónica, malestar y sufrimiento laboral.'
    ],
    conceptosClave: [
      {
        termino: 'Defensas sociales contra la ansiedad',
        explicacion:
          'Mecanismos institucionales (burocracia rígida, chivos expiatorios, fragmentación de tareas) que protegen a los sujetos de ansiedades persecutorias y depresivas, aunque pueden paralizar el cambio.'
      },
      {
        termino: 'Organización requerida',
        explicacion:
          'Diseño institucional claro, transparente y justo en la asignación de autoridad y responsabilidad, condición para generar confianza y eficacia sin patología organizacional.'
      },
      {
        termino: 'Organización paranoigénica',
        explicacion:
          'Entorno laboral que, por falta de reglas claras, doble discurso o arbitrariedad en el poder, induce desconfianza, miedo persecutorio y deterioro vincular.'
      },
      {
        termino: 'Lapso de discrecionalidad (Time-span)',
        explicacion:
          'Indicador objetivo del nivel de complejidad de un rol según el plazo temporal máximo durante el cual el trabajador ejerce su juicio discrecional antes de ser revisado.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'La cultura cambiante de una fábrica (The Changing Culture of a Factory)',
        año: '1951',
        resumen: 'Relato fundacional del Proyecto Glacier en el Tavistock Institute y nacimiento del análisis organizacional.'
      },
      {
        titulo: 'Los sistemas sociales como defensa contra la ansiedad persecutoria y depresiva',
        año: '1955',
        resumen: 'Artículo clásico (en "Nuevas direcciones en psicoanálisis") central en Psicología Institucional UBA.'
      },
      {
        titulo: 'La organización requerida (Requisite Organization)',
        año: '1989 / 2000',
        resumen: 'Síntesis de su teoría sobre estratos organizacionales, liderazgo, responsabilidad y equidad laboral.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Melanie Klein', autorId: 'klein', nota: 'Analista y maestra: ansiedades persecutorias y depresivas trasladadas al análisis institucional' },
      { nombre: 'Wilfred R. Bion', autorId: 'bion', nota: 'Colega en el Tavistock Institute y diálogo sobre dinámica inconsciente de grupos' },
      { nombre: 'Kurt Lewin', autorId: 'lewin', nota: 'Investigación-acción y cambio planificado en sistemas sociales' }
    ],
    influencioA: [
      { nombre: 'Aldo Schlemenson', autorId: 'aldo-schlemenson', nota: 'Discípulo en el Tavistock Institute e introductor del análisis organizacional en la UBA' },
      { nombre: 'José Bleger', autorId: 'bleger', nota: 'Diálogo sobre psicología institucional, encuadre y ansiedades en organizaciones' },
      { nombre: 'Psicología Institucional y del Trabajo (UBA)', nota: 'Referente clásico sobre organizaciones paranoigénicas y consultoría socioanalítica' }
    ]
  },
  {
    id: 'schein',
    nombre: 'Edgar H. Schein',
    apellidoCorto: 'Schein',
    matchKeys: ['schein', 'edgar schein', 'edgar h schein'],
    materiaIdsExtra: [
      'psico-organizacional-institucional',
      'psico-trabajo-prof',
      'psico-aplicada-organizaciones'
    ],
    fechas: '1928 – 2023',
    origen: 'Zúrich, Suiza · Cambridge (MIT Sloan), Estados Unidos',
    corriente: 'Social e Institucional',
    resumenCorto:
      'Psicólogo social y organizacional suizo-estadounidense (profesor emérito del MIT), figura fundacional de la Psicología de la Organización. Creó el modelo de 3 niveles de la cultura organizacional, la "consultoría de procesos" y el concepto de "anclas de carrera".',
    biografia:
      'Nacido en Zúrich y emigrado de niño a Estados Unidos, Edgar Henry Schein se doctoró en Psicología Social en Harvard y fue durante décadas profesor referente de la MIT Sloan School of Management. Es considerado uno de los padres modernos de la Psicología Organizacional y del Desarrollo Organizacional.\n\nEn Psicología UBA es bibliografía obligatoria central en Psicología Organizacional e Institucional, Psicología del Trabajo y Psicología Aplicada a las Organizaciones: sus aportes sobre "cultura organizacional", "contrato psicológico" y "consultoría de procesos" son herramientas cotidianas para diagnosticar e intervenir en empresas, hospitales, escuelas y organizaciones sociales.',
    principalesAportes: [
      'Modelo de 3 niveles de la cultura organizacional: distingue los "artefactos" (lo visible: espacios, rituales, vestimenta), los "valores declarados" (estrategias, normas explícitas) y los "supuestos básicos subyacentes" (creencias inconscientes dadas por sentadas que realmente gobiernan la organización).',
      'Consultoría de procesos (Process Consultation): en lugar de imponer soluciones "desde arriba" como experto externo, el psicólogo ayuda a la propia organización a percibir, comprender y actuar sobre sus procesos comunicacionales y vinculares.',
      'Contrato psicológico: conjunto de expectativas implícitas y recíprocas entre el trabajador y la organización que van mucho más allá del contrato formal y regulan el compromiso y el malestar.',
      'Concepto de "anclas de carrera" (Career Anchors): valores, competencias y motivaciones profundas que orientan las elecciones laborales a lo largo de la vida profesional.'
    ],
    conceptosClave: [
      {
        termino: 'Cultura organizacional (3 niveles)',
        explicacion:
          'Patrón de supuestos básicos compartidos que un grupo aprende al resolver problemas de adaptación externa e integración interna (artefactos → valores → supuestos básicos).'
      },
      {
        termino: 'Consultoría de procesos',
        explicacion:
          'Filosofía de ayuda en la que el consultor construye una relación colaborativa para que el cliente diagnostique sus propios problemas y sostenga el cambio de modo autónomo.'
      },
      {
        termino: 'Contrato psicológico',
        explicacion:
          'Acuerdo tácito de expectativas mutuas entre persona y organización; su ruptura suele explicar desmotivación, cinismo o rotación laboral.'
      },
      {
        termino: 'Seguridad psicológica para el cambio',
        explicacion:
          'Condición necesaria (junto a la ansiedad de supervivencia) para que un grupo pueda desaprender viejos hábitos y atravesar un cambio organizacional sin defensas paralizantes.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Psicología de la organización',
        año: '1965 / 1982',
        resumen: 'Manual clásico sobre individuo, grupos, liderazgo, contrato psicológico y efectividad organizacional.'
      },
      {
        titulo: 'La cultura empresarial y el liderazgo (Organizational Culture and Leadership)',
        año: '1985 / 1998',
        resumen: 'Obra cumbre donde formula el modelo de los tres niveles culturales y el rol del liderazgo en la creación de cultura.'
      },
      {
        titulo: 'Consultoría de procesos: su papel en el desarrollo organizacional',
        año: '1969 / 1990',
        resumen: 'Texto obligatorio en la UBA sobre el rol del psicólogo como agente de cambio e indagación humilde.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Kurt Lewin', autorId: 'lewin', nota: 'Teoría del cambio en 3 etapas (descongelar–cambiar–recongelar) e investigación-acción' },
      { nombre: 'Erving Goffman', autorId: 'goffman', nota: 'Interacción cara a cara, rituales sociales y microsociología institucional' }
    ],
    influencioA: [
      { nombre: 'Psicología Organizacional y del Trabajo (UBA)', nota: 'Marco de referencia obligado para diagnóstico cultural, liderazgo y consultoría de procesos' },
      { nombre: 'Aldo Schlemenson', autorId: 'aldo-schlemenson', nota: 'Diálogo sobre intervención organizacional, cambio y rol del consultor' }
    ]
  },
  {
    id: 'kaes',
    nombre: 'René Kaës',
    apellidoCorto: 'Kaës',
    matchKeys: ['kaes', 'kaës', 'rene kaes', 'rené kaës'],
    materiaIdsExtra: [
      'teoria-tecnica-grupos',
      'psico-organizacional-institucional',
      'psico-clinica-psicoterapias-1',
      'clinica-instituciones-publicas-complejidad'
    ],
    fechas: 'n. 1936',
    origen: 'Lyon · París, Francia',
    corriente: 'Social e Institucional',
    resumenCorto:
      'Psicoanalista francés y profesor emérito de la Universidad de Lyon II, discípulo y colaborador de Didier Anzieu. Principal teórico contemporáneo del psicoanálisis de grupos e instituciones: formuló el "aparato psíquico grupal", las "alianzas inconscientes", el "pacto denegativo" y la transmisión psíquica entre generaciones.',
    biografia:
      'Formado en psicoanálisis y psicología social en Francia junto a Didier Anzieu (y en diálogo estrecho con Piera Aulagnier, José Bleger y Cornelius Castoriadis), René Kaës construyó durante más de cinco décadas una verdadera metapsicología del tercer tipo: el psiquismo pensado simultáneamente en su singularidad y en su trama intersubjetiva, grupal e institucional.\n\nEn Psicología UBA es autor imprescindible en Teoría y Técnica de Grupos, Psicología Institucional y Prácticas Clínicas con familias e instituciones: sus trabajos sobre el sufrimiento institucional, el pacto denegativo, el contrato narcisista y la transmisión transgeneracional son claves para leer tanto un grupo terapéutico como un hospital público o una escuela.',
    principalesAportes: [
      'Aparato psíquico grupal (1976): dispositivo de ligazón, transmisión y transformación que articula la realidad psíquica de cada sujeto singular con el conjunto grupal ("un singular plural").',
      'Alianzas inconscientes y "pacto denegativo": acuerdos inconscientes sobre lo que debe quedar reprimido, desmentido o silenciado para que un vínculo, familia o institución pueda sostenerse —generando síntomas o malestar cuando retorna lo excluido.',
      'Realidad psíquica y sufrimiento en las instituciones ("La institución y las instituciones", 1989): distingue el sufrimiento inherente a toda vida institucional del sufrimiento patológico ligado a la parálisis de la tarea primaria y a los ataques a los encuadres.',
      'Transmisión de la vida psíquica entre generaciones (1993/1996): estudia cómo ideales, duelos no elaborados y traumas se transmiten por vía intergeneracional y transgeneracional.'
    ],
    conceptosClave: [
      {
        termino: 'Aparato psíquico grupal',
        explicacion:
          'Construcción transicional común a los miembros de un grupo que liga sus "grupos internos" y produce una realidad psíquica específica irreductible a la suma de individuos.'
      },
      {
        termino: 'Pacto denegativo',
        explicacion:
          'Alianza inconsciente defensiva por la cual los miembros de un grupo o institución acuerdan dejar fuera de la conciencia (reprimir, escindir o negar) aquello que amenaza el vínculo.'
      },
      {
        termino: 'Alianzas inconscientes',
        explicacion:
          'Formaciones psíquicas intersubjetivas (estructurantes como el contrato narcisista, o defensivas/alienantes como el pacto denegativo) que anudan el inconsciente de cada sujeto al conjunto.'
      },
      {
        termino: 'Un singular plural',
        explicacion:
          'Fórmula que sintetiza su metapsicología: el sujeto del inconsciente es inseparable del sujeto del grupo, de la herencia generacional y de los vínculos que lo preceden.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'La institución y las instituciones: estudios psicoanalíticos (con J. Bleger, E. Enriquez, F. Fornari y otros)',
        año: '1989',
        resumen: 'Compilación clásica en Psicología Institucional UBA; incluye "Realidad psíquica y sufrimiento en las instituciones".'
      },
      {
        titulo: 'El aparato psíquico grupal',
        año: '1976 / 2000',
        resumen: 'Obra fundacional de su metapsicología grupal, los organizadores psíquicos y los grupos internos.'
      },
      {
        titulo: 'Transmisión de la vida psíquica entre generaciones',
        año: '1993 / 1996',
        resumen: 'Referente en clínica de familias e instituciones sobre herencias psíquicas, secretos y traumas.'
      },
      {
        titulo: 'Un singular plural: el psicoanálisis ante la prueba del grupo',
        año: '2007 / 2010',
        resumen: 'Síntesis madura sobre alianzas inconscientes, intersubjetividad y extensión del campo psicoanalítico.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Didier Anzieu', autorId: 'anzieu', nota: 'Maestro, director y coautor en el desarrollo del psicoanálisis grupal francés' },
      { nombre: 'Piera Aulagnier', autorId: 'aulagnier', nota: 'Concepto de "contrato narcisista" ampliado al plano grupal e institucional' },
      { nombre: 'José Bleger', autorId: 'bleger', nota: 'Teoría del encuadre, simbiosis e institución como depositaria de la sociabilidad sincrética' },
      { nombre: 'Cornelius Castoriadis', autorId: 'castoriadis', nota: 'Imaginario social e institución en diálogo con el psiquismo grupal' }
    ],
    influencioA: [
      { nombre: 'Ana María Fernández', autorId: 'ana-maria-fernandez', nota: 'Diálogo crítico sobre dispositivos grupales y fantasmática institucional en la UBA' },
      { nombre: 'Psicoanálisis de Grupos e Instituciones (UBA)', nota: 'Marco clave en Teoría y Técnica de Grupos, Psicología Institucional y clínica vincular' }
    ]
  },
  {
    id: 'anzieu',
    nombre: 'Didier Anzieu',
    apellidoCorto: 'Anzieu',
    matchKeys: ['anzieu', 'didier anzieu'],
    materiaIdsExtra: [
      'teoria-tecnica-grupos',
      'psico-organizacional-institucional',
      'psicoanalisis-freud',
      'psico-clinica-psicoterapias-1'
    ],
    fechas: '1923 – 1999',
    origen: 'Melun · París (Universidad de París X–Nanterre), Francia',
    corriente: 'Psicoanálisis',
    resumenCorto:
      'Psicoanalista francés pionero del psicoanálisis de grupos y de la clínica de las envolturas psíquicas. Creador del célebre concepto de "Yo-piel" (Le Moi-peau) y de la "ilusión grupal", y autor de la monumental reconstrucción de "El autoanálisis de Freud".',
    biografia:
      'Filósofo, psicólogo y psicoanalista francés (analizado inicialmente por Jacques Lacan —quien además había tratado a su madre, el célebre caso "Aimée"— y luego miembro destacado de la Asociación Psicoanalítica de Francia), Didier Anzieu fue profesor en la Universidad de París X–Nanterre y maestro de René Kaës.\n\nSu obra dejó dos legados enormes que se estudian en Psicología UBA: por un lado, su teoría del "Yo-piel" y las envolturas psíquicas (decisiva en clínica contemporánea, psicosomática y patologías fronterizas); por otro, su psicoanálisis de los grupos ("El grupo y el inconsciente"), donde mostró cómo el grupo funciona como un sueño, sostenido por fantasmáticas compartidas y por la "ilusión grupal".',
    principalesAportes: [
      'Concepto de "Yo-piel" ("Le Moi-peau", 1974/1985): figuración con la cual el yo del niño se representa a sí mismo a partir de su experiencia de la superficie corporal y el contacto con el entorno materno, cumpliendo funciones de mantenimiento, continencia, para-excitación e individuación.',
      'Psicoanálisis del grupo y "ilusión grupal" ("El grupo y el inconsciente", 1975): analiza cómo los grupos producen defensas colectivas, resonancia fantasmática e "ilusión grupal" ("estamos bien juntos, constituimos un buen grupo").',
      'Envolturas psíquicas (sonora, táctil, térmica, grupal): amplía el modelo del Yo-piel hacia dispositivos clínicos para estados límite, psicosis y traumas tempranos.',
      'Estudio histórico-clínico "El autoanálisis de Freud" (1959/1975): reconstrucción rigurosa del descubrimiento del psicoanálisis a partir de los sueños y cartas de Freud, junto con sus trabajos sobre creatividad y creación artística.'
    ],
    conceptosClave: [
      {
        termino: 'Yo-piel (Moi-peau)',
        explicacion:
          'Envoltura psíquica apoyada en la experiencia táctil y corporal temprana que delimita un adentro y un afuera, contiene el psiquismo y filtra las excitaciones.'
      },
      {
        termino: 'Ilusión grupal',
        explicacion:
          'Estado psíquico eufórico y defensivo en el que los miembros de un grupo sienten una armonía idealizada ("somos un grupo excepcional"), protegiéndose de la angustia de fragmentación.'
      },
      {
        termino: 'El grupo como sueño',
        explicacion:
          'Analogía formulada por Anzieu: al igual que el sueño, el grupo es un espacio imaginario de realización de deseos inconscientes y de condensación/desplazamiento fantasmático.'
      },
      {
        termino: 'Envoltura sonora y continencia',
        explicacion:
          'Antes incluso de la mirada, la voz y el baño melódico del entorno configuran un "espejo sonoro" que sostiene la emergencia del sí-mismo.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El Yo-piel (Le Moi-peau)',
        año: '1985',
        resumen: 'Su obra más célebre sobre las funciones psíquicas de la piel, el límite corporal y la clínica de las envolturas.'
      },
      {
        titulo: 'El grupo y el inconsciente: lo imaginario grupal',
        año: '1975',
        resumen: 'Clásico de Teoría y Técnica de Grupos sobre ilusión grupal, resonancia fantasmática y analogía del sueño.'
      },
      {
        titulo: 'El autoanálisis de Freud y el descubrimiento del psicoanálisis',
        año: '1959 / 1975',
        resumen: 'Estudio magistral sobre la génesis del psicoanálisis a través del análisis de los propios sueños de Freud.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'El yo como "ser-superficie" (El yo y el ello) y el modelo del sueño aplicado a los grupos' },
      { nombre: 'Donald W. Winnicott', autorId: 'winnicott', nota: 'Holding, handling y espacio transicional en la base del concepto de Yo-piel' },
      { nombre: 'Wilfred R. Bion', autorId: 'bion', nota: 'Supuestos básicos grupales y función continente/contenido' }
    ],
    influencioA: [
      { nombre: 'René Kaës', autorId: 'kaes', nota: 'Discípulo y colaborador directo en la escuela francesa de psicoanálisis grupal' },
      { nombre: 'Ana María Fernández', autorId: 'ana-maria-fernandez', nota: 'Lectura crítica de la "ilusión grupal" y los mitos en el campo grupal (UBA)' },
      { nombre: 'Clínica Contemporánea y Psicología de Grupos', nota: 'Referente central en patologías del borde, psicosomática y dispositivos grupales' }
    ]
  },
  {
    id: 'malfe',
    nombre: 'Ricardo Malfé',
    apellidoCorto: 'Malfé',
    matchKeys: ['malfe', 'malfé', 'ricardo malfe', 'ricardo malfé'],
    materiaIdsExtra: [
      'psico-organizacional-institucional',
      'psico-social',
      'teoria-tecnica-grupos',
      'psico-trabajo-prof'
    ],
    fechas: 'Siglo XX – 2003',
    origen: 'Buenos Aires · UBA, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Psicólogo y psicoanalista argentino, histórico profesor de Psicología Institucional y Psicología Social en la UBA desde 1967 y director de la Consultoría de Psicología Institucional y del Trabajo. Autor de "Fantásmata" (1994), articuló psicoanálisis, historia social y análisis institucional.',
    biografia:
      'Graduado como Licenciado en Psicología en la Universidad de Buenos Aires en 1963 —en las primeras camadas de la carrera—, Ricardo Malfé integró la cátedra de Psicología Social y se convirtió ya en 1967 en Profesor de Psicología Institucional en la UBA, donde dirigió además la Consultoría de Psicología Institucional y del Trabajo y formó a generaciones de institucionalistas argentinos hasta su fallecimiento en Buenos Aires en mayo de 2003.\n\nSu obra —bibliografía obligatoria en Psicología Institucional UBA— fundó una "Psicología Institucional Psicoanalítica" de fuerte anclaje histórico-social: lejos de reducir las instituciones a meros organigramas técnicos o a psicologismos individuales, Malfé mostró cómo las fantasías colectivas ("fantásmata") y los mitos históricos operan como un vector imaginario real en la vida política, laboral e institucional.',
    principalesAportes: [
      'Teoría de los "Fantásmata" ("Fantásmata. El vector imaginario de procesos e instituciones sociales", 1994): analiza cómo las fantasías compartidas, leyendas y escenas imaginarias estructuran el lazo social y los conflictos en instituciones y procesos históricos.',
      'Psicología Institucional Psicoanalítica (1981–1986): propuso superar el "obstáculo organizacional" —pensar la institución solo desde la racionalidad administrativa— incorporando la escucha clínica de los conflictos, el deseo y la historia institucional.',
      'Espacio institucional y politización: demostró que toda intervención institucional está atravesada por relaciones de poder y coyunturas sociohistóricas que el psicólogo debe analizar en lugar de neutralizar artificialmente.',
      'Formación clínica de terreno en la UBA: impulsó el trabajo de consultoría institucional en hospitales, escuelas, sindicatos y organizaciones productivas desde la universidad pública.'
    ],
    conceptosClave: [
      {
        termino: 'Fantásmata',
        explicacion:
          'Vector imaginario y fantasmático que circula colectivamente en grupos, instituciones y procesos históricos, moldeando identidades, temores, ideales y resistencias al cambio.'
      },
      {
        termino: 'Psicología Institucional Psicoanalítica',
        explicacion:
          'Perspectiva clínica que no "aplica" recetas externas a una organización, sino que investiga e interpreta en terreno la trama inconsciente, imaginaria e histórica que produce malestar.'
      },
      {
        termino: 'Superación del obstáculo organizacional',
        explicacion:
          'Crítica a las lecturas puramente funcionalistas o gerenciales que reducen la institución a un organigrama, invisibilizando las contradicciones sociales y subjetivas.'
      },
      {
        termino: 'Fantasía e historia',
        explicacion:
          'Articulación central en su pensamiento: las producciones fantasmáticas colectivas no son ahistóricas, sino que se inscriben en marcas concretas de la memoria política y social.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Fantásmata: el vector imaginario de procesos e instituciones sociales',
        año: '1994',
        resumen: 'Su libro cumbre (Amorrortu), lectura obligatoria en Psicología Institucional UBA sobre fantasía, mito e historia social.'
      },
      {
        titulo: 'Psicología Institucional Psicoanalítica (Revista Argentina de Psicología, N° 30 y 32)',
        año: '1981 / 1982',
        resumen: 'Artículos fundacionales sobre encuadre institucional, demanda y superación del obstáculo organizacional.'
      },
      {
        titulo: 'Espacio institucional y su politización (Revista Argentina de Psicología, N° 39)',
        año: '1989',
        resumen: 'Análisis lúcido sobre poder, conflicto y posición ética del psicólogo institucional.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Psicología de las masas, fantasía y malestar en la cultura en clave institucional' },
      { nombre: 'José Bleger', autorId: 'bleger', nota: 'Tradición argentina de Psicología Institucional y práctica en la UBA' },
      { nombre: 'Enrique Pichon-Rivière', autorId: 'pichon-riviere', nota: 'Pionero rioplatense de la articulación entre psicoanálisis, grupos y vida cotidiana' },
      { nombre: 'Fernando Ulloa', autorId: 'ulloa', nota: 'Diálogo generacional en la clínica institucional y la salud mental argentina' }
    ],
    influencioA: [
      { nombre: 'Psicología Institucional (Facultad de Psicología, UBA)', nota: 'Cátedras, consultoría institucional y formación de generaciones de psicólogos institucionales argentinos' },
      { nombre: 'Ana María Fernández', autorId: 'ana-maria-fernandez', nota: 'Convergencia en el estudio de lo imaginario social, los mitos y los dispositivos colectivos en la UBA' }
    ]
  },
  // ======================== FILOSOFÍA ANTIGUA Y FUNDAMENTOS DEL ALMA ========================
  {
    id: 'platon',
    nombre: 'Platón',
    apellidoCorto: 'Platón',
    matchKeys: ['platon', 'platón', 'plato'],
    materiaIdsExtra: [
      'problemas-filosoficos',
      'historia-psico',
      'etica-deontologia-ddhh',
      'psicoanalisis-freud',
      'psicoanalisis-francesa-1'
    ],
    fechas: '427 – 347 a. C.',
    origen: 'Atenas (La Academia), Antigua Grecia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo griego fundador de la Academia y discípulo de Sócrates. Su teoría tripartita del alma ("República"), su dialéctica del deseo y el amor ("Banquete") y la distinción entre mundo sensible e inteligible atraviesan la Historia de la Psicología, los Problemas Filosóficos y el Psicoanálisis (Freud y Lacan).',
    biografia:
      'Nacido en Atenas y discípulo predilecto de Sócrates, Platón fundó hacia el 387 a. C. la Academia —primera gran institución filosófica de Occidente— y legó un corpus de diálogos que definieron las preguntas fundacionales sobre el conocimiento, el alma (psyché), la ética, la polis y el deseo.\n\nEn Psicología UBA su lectura es indispensable en Problemas Filosóficos, Historia de la Psicología y Psicoanálisis: en "República" formuló la primera gran arquitectura conflictiva del alma (razón, ánimo y apetito) y la alegoría de la caverna como crítica de la ilusión perceptiva; y en "El Banquete" elaboró la teoría de Eros como falta y búsqueda —texto que Sigmund Freud citó al conceptualizar la pulsión de vida y que Jacques Lacan comentó extensamente en el Seminario VIII ("La transferencia") a partir de la figura del agalma.',
    principalesAportes: [
      'Teoría tripartita del alma en "República": distingue el elemento racional (logistikón), el irascible o ánimo (thymoeidés) y el apetitivo (epithymetikón), inaugurando la idea de conflicto intrapsíquico y su paralelismo con la justicia en la polis.',
      'Dialéctica de Eros en "El Banquete": a través de los discursos de Aristófanes (el mito del andrógino) y Diotima, piensa el amor como carencia constitutiva —hijo de Poros (recurso) y Penía (pobreza)— y motor del deseo hacia la belleza y el saber.',
      'Alegoría de la caverna y teoría de las Ideas ("República", libros VI–VII): separa opinión sensible (doxa) de conocimiento verdadero (episteme), fundando el problema epistemológico de la apariencia y la verdad.',
      'Diálogo directo con el Psicoanálisis: Freud retoma el mito del Banquete en "Más allá del principio de placer" (1920) y Lacan dedica gran parte del Seminario VIII ("La transferencia") al comentario del Banquete (Sócrates, Alcibíades y el objeto agalma).'
    ],
    conceptosClave: [
      {
        termino: 'Alma tripartita (República)',
        explicacion:
          'Estructura del psiquismo dividida en razón, ánimo y apetito; la salud ética y psíquica surge de su armonía, anticipando los modelos dinámicos del conflicto mental.'
      },
      {
        termino: 'Eros como falta y agalma (Banquete)',
        explicacion:
          'El amor no es plenitud autosuficiente sino deseo de lo que falta; el "agalma" (tesoro oculto que Alcibíades supone en Sócrates) fue retomado por Lacan para pensar el objeto a en la transferencia.'
      },
      {
        termino: 'Alegoría de la caverna (Doxa vs. Episteme)',
        explicacion:
          'Metáfora fundacional de la epistemología occidental sobre el pasaje desde las sombras de la opinión sensible hacia el conocimiento reflexivo y crítico.'
      },
      {
        termino: 'Reminiscencia (Anámnesis)',
        explicacion:
          'Conocer es recordar verdades que el alma ya porta; antecedente filosófico clásico de las corrientes innatistas y racionalistas en psicología del conocimiento.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'República (Politeia)',
        año: 'c. 375 a. C.',
        resumen: 'Obra cumbre sobre la justicia, la polis, la tripartición del alma, la educación (paideia) y la alegoría de la caverna.'
      },
      {
        titulo: 'El Banquete (Sympósion)',
        año: 'c. 385 a. C.',
        resumen: 'Diálogo clásico sobre Eros, el deseo, la falta y la transferencia (leído por Freud en 1920 y por Lacan en el Seminario VIII).'
      },
      {
        titulo: 'Fedro / Menón',
        año: 'c. 380 – 370 a. C.',
        resumen: 'Desarrollan el mito del carro alado (conflicto psíquico), la escritura como phármakon y la teoría de la reminiscencia.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sócrates y tradición presocrática (Heráclito, Parménides)', nota: 'Método dialéctico (mayéutica), cuidado del alma e interrogación sobre el ser y el devenir' }
    ],
    influencioA: [
      { nombre: 'Aristóteles', autorId: 'aristoteles', nota: 'Discípulo durante veinte años en la Academia; redefinió su dualismo alma-cuerpo desde el hilemorfismo' },
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Referencia explícita al Eros del Banquete y al conflicto psíquico en la metapsicología' },
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Comentario detallado de "El Banquete" en el Seminario VIII ("La transferencia") y concepto de agalma' },
      { nombre: 'René Descartes', autorId: 'descartes', nota: 'Herencia racionalista, ideas innatas y dualismo mente-cuerpo' }
    ]
  },
  {
    id: 'aristoteles',
    nombre: 'Aristóteles',
    apellidoCorto: 'Aristóteles',
    matchKeys: ['aristoteles', 'aristóteles', 'aristotle'],
    materiaIdsExtra: [
      'problemas-filosoficos',
      'historia-psico',
      'etica-deontologia-ddhh',
      'procesos-psico-basicos',
      'psicoanalisis-francesa-1'
    ],
    fechas: '384 – 322 a. C.',
    origen: 'Estagira · Atenas (El Liceo), Antigua Grecia',
    corriente: 'Filosofía y Fenomenología',
    resumenCorto:
      'Filósofo griego discípulo de Platón y fundador del Liceo. Considerado el primer gran sistematizador de los procesos psicológicos ("Acerca del alma" y "Parva Naturalia": percepción, memoria, imaginación y sueños) y referente decisivo de la ética práctica ("Ética a Nicómaco": phrónesis, hábito y carácter).',
    biografia:
      'Nacido en Estagira (Macedonia), formado durante veinte años en la Academia de Platón y fundador del Liceo en Atenas, Aristóteles construyó una enciclopedia viva del saber antiguo que abarcó la lógica, la biología, la ética, la política, la retórica y el estudio sistemático de los fenómenos del alma (psyché).\n\nEn Psicología UBA su obra ocupa un lugar estructural en Problemas Filosóficos, Historia de la Psicología, Procesos Básicos y Ética y Derechos Humanos: en "Parva Naturalia" (y "Acerca del alma") superó el dualismo platónico pensando al alma como forma del cuerpo vivo y estudió empíricamente la percepción, la memoria, el recuerdo, el dormir y los sueños; en "Ética a Nicómaco" fundó la reflexión sobre la virtud como hábito, la deliberación y la prudencia situada (phrónesis), retomada además por Hannah Arendt, Franz Brentano y Jacques Lacan.',
    principalesAportes: [
      'Ética práctica y virtud en "Ética a Nicómaco": define el bien humano (eudaimonía) como actividad del alma conforme a la virtud, forjada por el hábito (êthos), la elección deliberada (proaíresis) y la prudencia práctica en situación (phrónesis).',
      'Psicofisiología en "Parva Naturalia": colección de tratados breves ("De la sensación y lo sensible", "De la memoria y la reminiscencia", "Del sueño y la vigilia", "De los ensueños") que inauguran el estudio naturalista de la percepción, la huella mnémica, la asociación de recuerdos y la actividad onírica.',
      'Hilemorfismo en "Acerca del alma" (De Anima): el alma no es una sustancia separada prisionera del cuerpo, sino la forma y principio vital (entelequia) de un cuerpo orgánico —anticipando las lecturas corporeizadas y funcionalistas de la mente.',
      'Huella en el pensamiento contemporáneo: inspira la intencionalidad en Franz Brentano, la acción política en Hannah Arendt, las leyes de asociación en el empirismo y los conceptos de "týchē" y "automaton" en el Seminario XI de Jacques Lacan.'
    ],
    conceptosClave: [
      {
        termino: 'Phrónesis y Eudaimonía (Ética a Nicómaco)',
        explicacion:
          'La sabiduría práctica (phrónesis) permite deliberar bien en cada situación singular —clave en ética profesional— orientada hacia una vida lograda y plena (eudaimonía).'
      },
      {
        termino: 'Memoria, Sensación y Sueños (Parva Naturalia)',
        explicacion:
          'Análisis empírico de los procesos psicofisiológicos comunes al alma y al cuerpo: percepción sensible, persistencia de imágenes (phantásmata), leyes asociativas del recuerdo y origen natural de los sueños.'
      },
      {
        termino: 'Hilemorfismo (Alma como forma del cuerpo)',
        explicacion:
          'Cuerpo (materia) y alma (forma) constituyen una unidad inseparable en el ser vivo, diferenciando funciones nutritiva, sensitiva e intelectiva.'
      },
      {
        termino: 'Hábito (Êthos) y Justo medio',
        explicacion:
          'El carácter ético no es puramente innato ni teórico: se construye mediante la práctica repetida y la búsqueda reflexiva del término medio entre el exceso y el defecto.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Ética a Nicómaco',
        año: 'c. 349 a. C.',
        resumen: 'Tratado fundacional de la ética occidental sobre eudaimonía, carácter, deliberación, amistad (philía) y prudencia práctica (phrónesis).'
      },
      {
        titulo: 'Parva Naturalia (Tratados breves de historia natural)',
        año: 'c. 335 – 323 a. C.',
        resumen: 'Reúne sus estudios psicofisiológicos clásicos sobre sensación, memoria y reminiscencia, sueño, vigilia y sueños.'
      },
      {
        titulo: 'Acerca del alma (De Anima)',
        año: 'c. 350 a. C.',
        resumen: 'Primer tratado sistemático de psicología en la historia occidental: hilemorfismo y facultades del alma.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Platón', autorId: 'platon', nota: 'Maestro durante veinte años en la Academia; interlocutor decisivo de su ética y teoría del alma' }
    ],
    influencioA: [
      { nombre: 'Franz Brentano', autorId: 'brentano', nota: 'Retomó su estudio del alma y la inexistencia intencional en la base de la fenomenología' },
      { nombre: 'Hannah Arendt', autorId: 'arendt', nota: 'Distinción entre praxis, poiesis y vida política (zoon politikón) en "La condición humana"' },
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Lectura de la "Ética a Nicómaco" (Seminario VII) y de "týchē / automaton" de la Física (Seminario XI)' },
      { nombre: 'Martin Heidegger', autorId: 'heidegger', nota: 'Relectura fenomenológica de la phrónesis y la facticidad en la ética aristotélica' }
    ]
  },
  // ======================== ANÁLISIS EXISTENCIAL (DASEINSANALYSE) ========================
  {
    id: 'boss',
    nombre: 'Medard Boss',
    apellidoCorto: 'Boss',
    matchKeys: ['medard boss', 'boss'],
    materiaIdsExtra: [
      'psicopatologia',
      'psico-clinica-psicoterapias-1',
      'perspectiva-antropologica-clinica',
      'historia-psico',
      'problemas-filosoficos'
    ],
    fechas: '1903 – 1990',
    origen: 'St. Gallen · Zúrich / Zollikon, Suiza',
    corriente: 'Sistémica y Humanista',
    resumenCorto:
      'Psiquiatra y psicoterapeuta suizo, principal referente clínico del Análisis Existencial (Daseinsanalyse) y anfitrión de los célebres Seminarios de Zollikon (1959–1969) junto a Martin Heidegger. Analizado por Sigmund Freud y colaborador de Eugen Bleuler y Carl G. Jung, replanteó la clínica, los sueños y la psicosomática desde el "ser-en-el-mundo".',
    biografia:
      'Formado en medicina y psiquiatría en Zúrich (en la clínica Burghölzli bajo la dirección de Eugen Bleuler), analizado brevemente por Sigmund Freud en Viena en 1925 y vinculado durante años con Carl G. Jung y Ludwig Binswanger, Medard Boss encontró en la filosofía de Martin Heidegger la clave para superar las aporías mecanicistas de la medicina y la metapsicología clásica.\n\nDurante más de veinte años mantuvo una estrecha amistad y colaboración con Heidegger, quien dictó en la casa de Boss los célebres "Seminarios de Zollikon" (1959–1969) ante psiquiatras y médicos suizos. A diferencia de Binswanger —a quien Heidegger criticó por "subjetivizar" el Dasein—, Boss desarrolló un Daseinsanalyse estrictamente fiel a la ontología heideggeriana, con aportes decisivos sobre el análisis fenomenológico de los sueños, la corporalidad ("corpear"), la psicosomática y la apertura existencial en psicoterapia.',
    principalesAportes: [
      'Consolidación clínica del Daseinsanalyse (Análisis Existencial) y creación del Instituto de Daseinsanalyse de Zúrich: concibe el padecimiento psíquico y psicosomático como una restricción de la apertura y libertad del ser-en-el-mundo.',
      'Organización y edición de los "Seminarios de Zollikon" (1959–1969) junto a Martin Heidegger: diálogo único entre ontología fenomenológica, psiquiatría, medicina y crítica a la metapsicología causal-energética.',
      'Teoría fenomenológica de los sueños ("El análisis de los sueños", 1953 / 1977): propone comprender el sueño tal como se muestra en su propia realidad existencial, sin reducirlo a símbolos disfrazados ni a mecanismos hidráulicos ocultos.',
      'Fundamentos existenciales de la medicina y la psicología (1971): reformula la noción de cuerpo ("corpear" / Leib), espacialidad, temporalidad, co-existencia y enfermedad frente al dualismo cartesiano mente/cuerpo.'
    ],
    conceptosClave: [
      {
        termino: 'Daseinsanalyse clínico',
        explicacion:
          'Psicoterapia fenomenológico-existencial centrada en despejar las restricciones que impiden al paciente desplegar libremente sus posibilidades de ser-en-el-mundo.'
      },
      {
        termino: 'Seminarios de Zollikon',
        explicacion:
          'Encuentros celebrados entre 1959 y 1969 entre Heidegger y médicos/psiquiatras convocados por Boss para repensar el método científico, el cuerpo, el tiempo y el encuentro clínico.'
      },
      {
        termino: 'Fenomenología del sueño',
        explicacion:
          'El soñar es otro modo genuino de existir en el mundo: en vez de buscar un "contenido latente" detrás de la escena, el terapeuta atiende a cómo el soñante se relaciona con lo que aparece.'
      },
      {
        termino: 'Corpear (Leiben) y Psicosomática',
        explicacion:
          'El cuerpo humano no es un objeto físico (Körper) acoplado a una mente, sino el modo encarnado en que el Dasein responde al mundo; el síntoma corporal expresa una estrechez existencial.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Fundamentos existenciales de la medicina y la psicología',
        año: '1971 / 1979',
        resumen: 'Obra sistemática donde desarrolla su antropología médica, los existenciales del Dasein y la clínica daseinsanalítica.'
      },
      {
        titulo: 'Seminarios de Zollikon (ed. de Medard Boss, con Martin Heidegger)',
        año: '1987',
        resumen: 'Protocolos, diálogos y cartas de diez años de trabajo conjunto entre Heidegger y Boss sobre psiquiatría y fenomenología.'
      },
      {
        titulo: 'Psicoanálisis y analítica existencial (Psychoanalysis and Daseinsanalysis)',
        año: '1957 / 1963',
        resumen: 'Confronta la práctica clínica freudiana con la fenomenología existencial, conservando la escucha clínica y criticando la metapsicología mecanicista.'
      },
      {
        titulo: 'El análisis de los sueños (I Dreamt Last Night...)',
        año: '1953 / 1977',
        resumen: 'Clásico sobre el abordaje fenomenológico directo del soñar frente a las lecturas meramente simbólicas.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Martin Heidegger', autorId: 'heidegger', nota: 'Maestro, amigo y co-conductor de los Seminarios de Zollikon; fundamento ontológico del Daseinsanalyse' },
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Analista en Viena (1925) y punto de partida clínico luego revisado desde la fenomenología' },
      { nombre: 'Ludwig Binswanger', autorId: 'binswanger', nota: 'Pionero suizo del Análisis Existencial con quien debatió el alcance de la analítica del Dasein' },
      { nombre: 'Eugen Bleuler', autorId: 'bleuler', nota: 'Formación psiquiátrica inicial en el hospital Burghölzli de Zúrich' },
      { nombre: 'Carl G. Jung', autorId: 'jung', nota: 'Diálogo y colaboración durante una década en Zúrich sobre sueños y psicoterapia' }
    ],
    influencioA: [
      { nombre: 'Psicoterapia Existencial y Clínica Fenomenológica', nota: 'Referente central del Daseinsanalyse europeo y de la psicosomática fenomenológica' },
      { nombre: 'Pablo Diego Muñoz', autorId: 'pablo-munoz', nota: 'Diálogo contemporáneo sobre fenomenología, psicoanálisis y clínica existencial en la UBA' }
    ]
  },
  // ======================== PSICOANÁLISIS LACANIANO ARGENTINO ========================
  {
    id: 'norberto-rabinovich',
    nombre: 'Norberto Rabinovich',
    apellidoCorto: 'Rabinovich',
    matchKeys: ['norberto rabinovich', 'rabinovich n', 'n rabinovich'],
    materiaIdsExtra: [
      'psicoanalisis-francesa-1',
      'psicoanalisis-francesa-2',
      'clinica-emergencia',
      'psico-clinica-psicoterapias-1'
    ],
    fechas: 'Contemporáneo',
    origen: 'Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Psicoanalista y ensayista argentino de orientación lacaniana. Autor de "Lágrimas de lo real" (2007) y "El Nombre del Padre: articulación entre la letra, la ley y el goce", reconocido por su lectura rigurosa y crítica de la relación entre letra, ley, goce, interpretación y el estatuto del padre real en Freud y Lacan.',
    biografia:
      'Psicoanalista radicado en Buenos Aires y figura singular del lacanismo argentino contemporáneo, Norberto Rabinovich ha desarrollado a lo largo de décadas de práctica clínica, seminarios y libros una lectura propia, incisiva y sin concesiones escolásticas de la obra de Sigmund Freud y Jacques Lacan.\n\nEn el ámbito universitario y hospitalario argentino (incluida la bibliografía obligatoria de Prácticas Clínicas de Psicología UBA, donde se trabaja "Lágrimas de lo real") se destaca por articular con claridad los nudos más complejos de la enseñanza lacaniana —el Nombre del Padre, la letra, la ley, el goce, la represión originaria y el valor de la interpretación— en diálogo crítico tanto con la herencia de Oscar Masotta como con las lecturas hegemónicas del movimiento lacaniano.',
    principalesAportes: [
      'Estudio sobre el goce y lo real ("Lágrimas de lo real", 2007): examina las modalidades del goce, el sufrimiento neurótico y la dirección de la cura cuando la palabra toca el borde de lo real.',
      'Relectura del Nombre del Padre ("El Nombre del Padre: articulación entre la letra, la ley y el goce"): articula la función paterna con el origen de la escritura, el rasgo unario, el padre real y la represión originaria, debatiendo las lecturas exclusivamente imaginarias o normativas del padre.',
      'Defensa y precisión de la interpretación analítica ("El inconsciente lacaniano", "La letra y la verdad"): polemiza contra el desplazamiento mecánico de la interpretación en favor de un "acto" desvinculado de la estructura del lenguaje y del inconsciente.',
      'Tensión entre psicoanálisis y religiosidad ("El pecado original del psicoanálisis"): analiza cómo la demanda de sentido totalizante y la religiosidad reaparecen constantemente incluso dentro de las propias instituciones psicoanalíticas.'
    ],
    conceptosClave: [
      {
        termino: 'Letra, Ley y Goce (Nombre del Padre)',
        explicacion:
          'Triple articulación que sostiene la estructura subjetiva: la ley humana no descansa en una autoridad arbitraria, sino en una inscripción real en el lenguaje que acota y orienta el goce.'
      },
      {
        termino: 'Lágrimas de lo real',
        explicacion:
          'Abordaje clínico del goce que desborda al sentido y al fantasma, interrogando cómo la transferencia y la interpretación permiten conmover la fijación pulsional.'
      },
      {
        termino: 'El inconsciente lacaniano e interpretación',
        explicacion:
          'Reivindica la eficacia de la interpretación analítica en la estructura de lenguaje del inconsciente para incidir sobre lo real pulsional.'
      },
      {
        termino: 'Psicoanálisis vs. religiosidad del sentido',
        explicacion:
          'Distingue la posición analítica —abierta a un real sin sentido último— de la tentación religiosa de clausurar toda falta con sentidos absolutos.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Lágrimas de lo real: un estudio sobre el goce',
        año: '2007',
        resumen: 'Investigación clínica y teórica sobre goce, transferencia y dirección de la cura (citada en prácticas clínicas UBA).'
      },
      {
        titulo: 'El Nombre del Padre: articulación entre la letra, la ley y el goce',
        año: '1998 / 2013',
        resumen: 'Su obra más difundida sobre el padre real, el rasgo unario, la metáfora y la represión originaria en Freud y Lacan.'
      },
      {
        titulo: 'El inconsciente lacaniano',
        año: '2004 / 2010',
        resumen: 'Recorrido riguroso por el retorno de Lacan a Freud, la lógica del significante y el lugar de la interpretación.'
      },
      {
        titulo: 'El pecado original del psicoanálisis / La letra y la verdad',
        año: '2014 – 2018',
        resumen: 'Ensayos sobre los impasses del movimiento psicoanalítico, la letra, la verdad y la religiosidad.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Inconsciente, represión originaria, pulsión y función paterna' },
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Letra, Nombre del Padre, goce y estructura de lenguaje del inconsciente' },
      { nombre: 'Oscar Masotta', autorId: 'masotta', nota: 'Reconocimiento explícito y revisión crítica de la introducción de Lacan en Argentina' }
    ],
    influencioA: [
      { nombre: 'Psicoanálisis Lacaniano en Argentina y Latinoamérica', nota: 'Seminarios clínicos y lectura crítica independiente de la obra de Lacan' }
    ]
  },
  {
    id: 'diana-rabinovich',
    nombre: 'Diana S. Rabinovich',
    apellidoCorto: 'Rabinovich',
    matchKeys: ['diana rabinovich', 'diana s rabinovich', 'rabinovich d', 'rabinovich d s'],
    materiaIdsExtra: [
      'psicoanalisis-francesa-1',
      'psicoanalisis-francesa-2',
      'psico-clinica-psicoterapias-1',
      'psicopatologia'
    ],
    fechas: '1943 – 2021',
    origen: 'Buenos Aires · UBA / París VIII, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Psicoanalista argentina, Profesora Emérita de la UBA y titular fundadora de Psicoanálisis: Escuela Francesa Cát. I (desde 1986). Traductora de Seminarios de Jacques Lacan, cofundadora de Ediciones Manantial y referente central en las clínicas de la pulsión, las impulsiones, la angustia y el deseo del psicoanalista.',
    biografia:
      'Egresada de las primeras promociones de Psicología de la UBA, doctora en Psicoanálisis por la Universidad de París VIII y exiliada durante la dictadura en Caracas —donde en julio de 1980 organizó la única visita de Jacques Lacan a América del Sur—, Diana Silvia Rabinovich regresó con la democracia para transformar la enseñanza del psicoanálisis en la universidad pública argentina.\n\nProfesora titular por concurso de Psicoanálisis: Escuela Francesa Cát. I en la UBA desde 1986, Profesora Emérita, cofundadora de Ediciones Manantial (1984) y traductora al español de Seminarios clave de Lacan (entre ellos "La ética del psicoanálisis"), dejó una obra rigurosa y clínica que es bibliografía obligatoria central en Escuela Francesa, Patologías del Acto, Anorexias/Bulimias y Clínica de Adultos en Psicología UBA.',
    principalesAportes: [
      'Clínica de la pulsión y las impulsiones ("Una clínica de la pulsión: las impulsiones", 1989): delimitó rigurosamente las patologías del acto (impulsiones, pasaje al acto, anorexias, bulimias, adicciones) donde el objeto a desborda el marco del síntoma neurótico.',
      'Teoría del "deseo del psicoanalista" ("El deseo del psicoanalista. Libertad y determinación en psicoanálisis", 1999): precisó la diferencia entre contratransferencia y deseo del analista como operador ético de la dirección de la cura.',
      'Estudios sobre la angustia, el objeto a y la transferencia ("La angustia y el deseo del Otro", 1993; "Modos lógicos del amor de transferencia", 1992): lectura articulada de Freud, Hegel/Kojève y Lacan que formó a generaciones de estudiantes de la UBA.',
      'Transmisión institucional y editorial: fundó la Cátedra I de Escuela Francesa en la UBA, el Centro Franco-Argentino de Altos Estudios y Ediciones Manantial, además de traducir seminarios fundamentales de Lacan al castellano.'
    ],
    conceptosClave: [
      {
        termino: 'Impulsiones y patologías del acto',
        explicacion:
          'Presentaciones clínicas donde la pulsión se satisface en cortocircuito por fuera del desciframiento sintomático clásico, exigiendo maniobras específicas en la transferencia.'
      },
      {
        termino: 'Deseo del psicoanalista',
        explicacion:
          'Posición ética no ligada a los ideales ni a la persona del analista, sino a sostener la diferencia absoluta que permite al analizante interrogar su propio deseo.'
      },
      {
        termino: 'La angustia y el deseo del Otro',
        explicacion:
          'Articulación del Seminario X de Lacan con "Inhibición, síntoma y angustia" de Freud: la angustia como señal ante la cercanía del objeto a y el enigma del deseo del Otro.'
      },
      {
        termino: 'Modos lógicos de la transferencia',
        explicacion:
          'Análisis de la transferencia más allá de su vertiente imaginaria, pensada desde el sujeto supuesto saber, el amor y la presencia real del objeto.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'Una clínica de la pulsión: las impulsiones',
        año: '1989',
        resumen: 'Texto clásico de la UBA sobre patologías del acto, carácter, objeto a e impulsiones.'
      },
      {
        titulo: 'La angustia y el deseo del Otro',
        año: '1993',
        resumen: 'Lectura obligatoria en Escuela Francesa UBA sobre el Grafo del deseo, el fantasma, Hegel y la angustia.'
      },
      {
        titulo: 'El deseo del psicoanalista: libertad y determinación en psicoanálisis',
        año: '1999',
        resumen: 'Investigación clave sobre ética clínica, contratransferencia y posición del analista.'
      },
      {
        titulo: 'Sexualidad y significante / El concepto de objeto en la teoría psicoanalítica',
        año: '1986 / 1988',
        resumen: 'Obras fundacionales de su cátedra sobre significante, falo y evolución del concepto de objeto en Freud y Lacan.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Traductora de sus Seminarios, organizadora del Seminario de Caracas (1980) y principal difusora en la UBA' },
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Metapsicología de la pulsión, la angustia y el objeto leída en articulación directa con Lacan' },
      { nombre: 'G. W. F. Hegel', autorId: 'hegel', nota: 'Dialéctica del deseo y el reconocimiento (vía Kojève) en su lectura del deseo del Otro' }
    ],
    influencioA: [
      { nombre: 'Psicoanálisis: Escuela Francesa (UBA)', nota: 'Titular fundadora de la Cátedra I y maestra de generaciones de docentes y clínicos argentinos' },
      { nombre: 'Ediciones Manantial y Clínica Contemporánea', nota: 'Referente editorial e intelectual del psicoanálisis en lengua española' }
    ]
  },
  {
    id: 'omar-mosquera',
    nombre: 'Omar Mosquera',
    apellidoCorto: 'Mosquera',
    matchKeys: ['omar mosquera', 'mosquera o', 'mosquera'],
    materiaIdsExtra: [
      'psico-clinica-psicoterapias-1',
      'psicoanalisis-freud',
      'psicopatologia'
    ],
    fechas: 'Contemporáneo',
    origen: 'Buenos Aires, Argentina',
    corriente: 'Referentes UBA / Argentina',
    resumenCorto:
      'Psicoanalista argentino, Doctor en Psicología y profesor titular de psicopatología, clínica y teoría freudiana. Reconocido por sus investigaciones metapsicológicas sobre el superyó, el masoquismo moral, las pulsiones en análisis y el malestar en la cultura (bibliografía obligatoria en Clínica de Adultos UBA).',
    biografia:
      'Doctor en Psicología por la Universidad del Salvador —donde ejerce la docencia universitaria desde 1980— y profesor titular de cátedras de psicopatología, clínica y teoría psicoanalítica freudiana en distintas universidades argentinas, Omar Mosquera es uno de los especialistas contemporáneos más minuciosos en la metapsicología freudiana.\n\nEn Psicología UBA su libro "El superyó. La elaboración freudiana" (particularmente su capítulo sobre "El masoquismo moral: una erótica del Superyó") integra la bibliografía obligatoria de Clínica de Adultos / Psicoterapias I para trabajar los obstáculos en las neurosis: reacción terapéutica negativa, necesidad de castigo, culpa inconsciente y economía pulsional del superyó.',
    principalesAportes: [
      'Investigación exhaustiva sobre el superyó ("El superyó. La elaboración freudiana", 2011 / 2021): reconstruye paso a paso la génesis freudiana del superyó desde el ideal del yo y la melancolía hasta su articulación con la pulsión de muerte.',
      'El masoquismo moral como "erótica del Superyó": analiza cómo la severidad moral y la necesidad inconsciente de castigo se erotizan y generan obstáculos severos en la clínica de las neurosis (reacción terapéutica negativa).',
      'Clínica de las pulsiones ("Las pulsiones en análisis. Metapsicología y clínica", 2016): articula los destinos pulsionales freudianos con las intervenciones posibles en el dispositivo analítico.',
      'Superyó femenino y lectura freudiana de la cultura ("El superyó en las mujeres", 2020; "La cultura como objeto de psicoanálisis"): interroga los lazos entre amor del Otro, goce femenino y malestar cultural.'
    ],
    conceptosClave: [
      {
        termino: 'Masoquismo moral (Erótica del Superyó)',
        explicacion:
          'Re-sexualización de la moralidad por la cual el yo busca el castigo del superyó o del destino, produciendo sufrimiento repetitivo y resistencia a la curación.'
      },
      {
        termino: 'Elaboración freudiana del Superyó',
        explicacion:
          'Instancia heredera del complejo de Edipo que no es solo conciencia moral protectora, sino también un imperativo cruel alimentado por la pulsión de muerte.'
      },
      {
        termino: 'Obstáculos en las neurosis',
        explicacion:
          'Formas de resistencia estructural en la cura (culpa inconsciente, reacción terapéutica negativa, fijación pulsional) que exigen trabajar más allá del principio de placer.'
      },
      {
        termino: 'Pulsiones en análisis',
        explicacion:
          'Articulación entre el empuje pulsional, las defensas del yo y el trabajo de elaboración clínica en la transferencia.'
      }
    ],
    obrasEsenciales: [
      {
        titulo: 'El superyó: la elaboración freudiana',
        año: '2011 / 2021',
        resumen: 'Obra de referencia (Letra Viva) citada en Clínica de Adultos UBA sobre superyó y masoquismo moral.'
      },
      {
        titulo: 'Las pulsiones en análisis: metapsicología y clínica',
        año: '2016',
        resumen: 'Estudio clínico-metapsicológico sobre la teoría pulsional freudiana y su abordaje en la cura.'
      },
      {
        titulo: 'El superyó en las mujeres: entre el amor del Otro y el goce femenino',
        año: '2020',
        resumen: 'Revisa críticamente la tesis clásica de Freud sobre el superyó femenino en diálogo con Lacan.'
      },
      {
        titulo: 'La cultura como objeto de psicoanálisis: una lectura freudiana',
        año: '2023',
        resumen: 'Recorrido por los textos culturales de Freud, la pulsión y el lazo social contemporáneo.'
      }
    ],
    influenciadoPor: [
      { nombre: 'Sigmund Freud', autorId: 'freud', nota: 'Eje central de toda su investigación: segunda tópica, superyó, masoquismo moral y pulsiones' },
      { nombre: 'Jacques Lacan', autorId: 'lacan', nota: 'Diálogo sobre goce, imperativo superyoico y posición femenina' }
    ],
    influencioA: [
      { nombre: 'Clínica Psicoanalítica y Formación Universitaria en Argentina', nota: 'Referente contemporáneo en metapsicología freudiana, superyó y obstáculos clínicos en las neurosis' }
    ]
  }
];
