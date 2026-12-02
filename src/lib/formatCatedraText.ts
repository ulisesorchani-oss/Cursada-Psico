import { Catedra, CatedraDatosRapidos } from '../data/materias/types';

export interface FormattedEnfoque {
  lead: string;
  extraParagraphs: string[];
  sedesIntro?: string;
  sedesItems: string[];
}

export interface FormattedEvaluacionItem {
  label?: string;
  text: string;
}

export interface FormattedEvaluacion {
  items: FormattedEvaluacionItem[];
}

const ABBREVIATIONS = new Set([
  'dr',
  'dra',
  'prof',
  'lic',
  'sr',
  'sra',
  'gral',
  'cap',
  'art',
  'cód',
  'cod',
  'res',
  'ej',
  'etc',
  'pág',
  'pag',
  'pp',
  'vol',
  'fig',
  'inc',
  'av',
  'hs',
  'aprox',
  'nro',
  'no',
  'st',
  'sta',
  'ed',
  'op',
  'cit',
  'cf',
  'vs',
  'obs'
]);

/**
 * Splits Spanish academic prose into sentences without breaking on abbreviations,
 * author initials (e.g. "Dr. R. Gutiérrez", "J. L."), or punctuation inside
 * parentheses / guillemets.
 */
export function splitIntoSentences(raw: string): string[] {
  const text = raw.trim();
  if (!text) return [];

  const sentences: string[] = [];
  let start = 0;
  let parenDepth = 0;
  let guillemetDepth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') {
      parenDepth++;
      continue;
    }
    if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      continue;
    }
    if (ch === '«') {
      guillemetDepth++;
      continue;
    }
    if (ch === '»') {
      guillemetDepth = Math.max(0, guillemetDepth - 1);
      continue;
    }

    if (parenDepth > 0 || guillemetDepth > 0) continue;

    if (ch === '.') {
      const next = text[i + 1];
      const next2 = text[i + 2];

      // Must be followed by whitespace and an uppercase / opening quote / digit
      if (next !== ' ' && next !== '\n') continue;
      if (!next2 || !/[A-ZÁÉÍÓÚÑÜ«"“0-9]/.test(next2)) continue;

      // Inspect word immediately preceding the period
      const before = text.slice(start, i);
      const tokenMatch = before.match(/([A-Za-zÁÉÍÓÚÑÜáéíóúñü]+)$/);
      if (tokenMatch) {
        const token = tokenMatch[1];
        // Single-letter initials (e.g. "T.", "R.", "E.") or known abbreviations
        if (token.length === 1 || ABBREVIATIONS.has(token.toLowerCase())) {
          continue;
        }
      }

      const candidate = text.slice(start, i + 1).trim();
      if (candidate.length > 0) {
        sentences.push(candidate);
        start = i + 1;
      }
    }
  }

  const tail = text.slice(start).trim();
  if (tail.length > 0) {
    sentences.push(tail);
  }

  return sentences;
}

/**
 * Splits a top-level list separated by commas or semicolons while respecting
 * nested parentheses and guillemets.
 */
function splitTopLevelList(listText: string): string[] {
  const items: string[] = [];
  let start = 0;
  let parenDepth = 0;
  let guillemetDepth = 0;

  for (let i = 0; i < listText.length; i++) {
    const ch = listText[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '«') guillemetDepth++;
    else if (ch === '»') guillemetDepth = Math.max(0, guillemetDepth - 1);
    else if (parenDepth === 0 && guillemetDepth === 0 && (ch === ',' || ch === ';')) {
      const item = listText.slice(start, i).trim();
      if (item) items.push(item);
      start = i + 1;
    }
  }

  const tail = listText.slice(start).trim().replace(/\.$/, '').trim();
  if (tail) {
    // Split trailing " y Hospital ..." only if it looks like a separate institution item
    const andSplit = tail.split(/\s+y\s+(?=(?:Hospital|Centro|Fundaci[oó]n|Instituto|Servicio|Cl[ií]nica|Asociaci[oó]n|Dispositivo|Programa|Direcci[oó]n|Secretar[ií]a|Ministerio|Hogar|CeSAC|CESAC|Policl[ií]nico|Sanatorio|Facultad|Escuela|Juzgado|Defensor[ií]a|Fiscal[ií]a|C[aá]mara|Universidad|UBA|PAMI|SED[A-Z]|CPA)\b)/);
    for (const part of andSplit) {
      const cleaned = part.trim();
      if (cleaned) items.push(cleaned);
    }
  }

  return items
    .map((item) => item.replace(/^y\s+/i, '').replace(/\.$/, '').trim())
    .filter((item) => item.length >= 4);
}

const SEDES_TRIGGER_RE =
  /(sedes|dispositivos|instituciones|hospitales|centros asistenciales|instituciones sede|red de inserci[oó]n|inserci[oó]n institucional|comisiones.*sedes|espacios institucionales|lugares de pr[aá]ctica)/i;

const INSTITUTION_KEYWORD_RE =
  /(hospital|cesac|centro|fundaci[oó]n|instituto|servicio|cl[ií]nica|juzgado|fiscal[ií]a|defensor[ií]a|escuela|hogar|facultad|asociaci[oó]n|secretar[ií]a|ministerio|programa|dispositivo|comunidad|sanatorio|consultorio|c[aá]tedra|laboratorio)/i;

/**
 * Formats an enfoque text into a clean lead paragraph, breathable extra paragraphs,
 * and an optional extracted list of sedes/dispositivos (especially for Prácticas).
 * Supports manual paragraph breaks (\n\n) and manual sedes override.
 */
export function formatEnfoque(
  enfoque?: string,
  manualSedes?: string[],
  allowAutoSedes = false
): FormattedEnfoque | null {
  if (!enfoque?.trim()) return null;

  const trimmed = enfoque.trim();

  // If the author wrote explicit paragraph breaks (\n\n), respect them directly
  if (trimmed.includes('\n\n')) {
    const manualBlocks = trimmed
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    return {
      lead: manualBlocks[0] ?? trimmed,
      extraParagraphs: manualBlocks.slice(1),
      sedesItems: manualSedes?.length ? manualSedes : []
    };
  }

  const sentences = splitIntoSentences(trimmed);
  let sedesIntro: string | undefined;
  let sedesItems: string[] = manualSedes?.length ? [...manualSedes] : [];
  const remainingSentences: string[] = [];

  for (const sentence of sentences) {
    // Extract colon-introduced sedes/hospital lists only in Prácticas (when no manual sedes were provided)
    if (allowAutoSedes && sedesItems.length === 0) {
      const colonIdx = sentence.indexOf(':');
      if (colonIdx > 12 && colonIdx < 220) {
        const intro = sentence.slice(0, colonIdx).trim();
        const afterColon = sentence.slice(colonIdx + 1).trim();

        const introTriggersSedes =
          SEDES_TRIGGER_RE.test(intro) &&
          !/(etapas|momentos|actividades|recorrido\s+en\s+\d|se\s+organiza\s+en)/i.test(intro);

        if (introTriggersSedes) {
          const parsed = splitTopLevelList(afterColon);
          const matchingInstitutionItems = parsed.filter((item) =>
            INSTITUTION_KEYWORD_RE.test(item)
          ).length;

          const hasReasonableItems =
            (parsed.length >= 3 && matchingInstitutionItems >= 2) ||
            (parsed.length === 2 &&
              matchingInstitutionItems === 2 &&
              parsed.every((item) => item.length <= 220));

          if (hasReasonableItems) {
            sedesIntro = intro;
            sedesItems = parsed;
            continue;
          }
        }
      }
    }
    remainingSentences.push(sentence);
  }

  const effectiveSentences = remainingSentences.length > 0 ? remainingSentences : sentences;

  // Group sentences into readable paragraphs (~220–340 chars target)
  const paragraphs: string[] = [];
  let current = '';

  for (const sentence of effectiveSentences) {
    if (!current) {
      current = sentence;
    } else if (current.length < 180 && current.length + sentence.length + 1 <= 360) {
      current = `${current} ${sentence}`;
    } else {
      paragraphs.push(current);
      current = sentence;
    }
  }
  if (current) {
    paragraphs.push(current);
  }

  return {
    lead: paragraphs[0] ?? trimmed,
    extraParagraphs: paragraphs.slice(1),
    sedesIntro,
    sedesItems
  };
}

/**
 * Formats an evaluación string into structured, scannable items with clean bold labels
 * (e.g., Instancias, Promoción sin final, Promoción con final, Recuperatorio).
 */
export function formatEvaluacion(evaluacion?: string): FormattedEvaluacion | null {
  if (!evaluacion?.trim()) return null;

  const trimmed = evaluacion.trim();

  // Respect explicit paragraph breaks if manually authored
  if (trimmed.includes('\n\n')) {
    const blocks = trimmed
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map(parseLabeledLine);
    return { items: blocks };
  }

  const sentences = splitIntoSentences(trimmed);
  const items: FormattedEvaluacionItem[] = [];

  for (const sentence of sentences) {
    // Expand inline numbered lists like "...: 1) foo; 2) bar; 3) baz."
    const numberedMatch = sentence.match(/^([\s\S]*?)(?=\b1\)\s)/);
    if (numberedMatch && /\b2\)\s/.test(sentence)) {
      const prefix = numberedMatch[1].replace(/:\s*$/, '').trim();
      const rest = sentence.slice(numberedMatch[1].length).trim();
      const numberedParts = rest
        .split(/(?=\b\d\)\s)/)
        .map((p) => p.replace(/;\s*$/, '').trim())
        .filter(Boolean);

      if (prefix.length >= 12) {
        items.push(parseLabeledLine(prefix));
      }
      for (const part of numberedParts) {
        const m = part.match(/^(\d\))\s+([\s\S]+)$/);
        if (m) {
          items.push({ label: `Instancia ${m[1].replace(')', '')}`, text: m[2].replace(/\.$/, '') + '.' });
        } else {
          items.push({ text: part });
        }
      }
      continue;
    }

    items.push(parseLabeledLine(sentence));
  }

  return { items };
}

function parseLabeledLine(sentence: string): FormattedEvaluacionItem {
  const clean = sentence.trim();

  // Explicit "Label: content" where label matches known evaluation concepts
  const colonMatch = clean.match(
    /^(Promoci[oó]n\s+sin\s+examen\s+final|Promoci[oó]n\s+con\s+examen\s+final|Promoci[oó]n\s+directa|Regularizaci[oó]n|Para\s+regularizar|Para\s+promocionar|Evaluaci[oó]n|Instancias\s+de\s+evaluaci[oó]n|Recuperatorios?|Examen\s+final|Condici[oó]n\s+regular|Modalidad\s+de\s+cursada|Asistencia)\s*:\s*([\s\S]+)$/i
  );
  if (colonMatch) {
    const rawLabel = colonMatch[1].trim();
    const body = colonMatch[2].trim();
    return {
      label: normalizeEvalLabel(rawLabel),
      text: body
    };
  }

  // Implicit sentence leads without colon (skip label if sentence is just the title itself)
  if (/^Promoci[oó]n\s+sin\s+examen\s+final\.?$/i.test(clean)) {
    return { text: clean };
  }
  if (/^Promoci[oó]n\s+sin\s+examen\s+final\b/i.test(clean)) {
    return { label: 'Sin examen final', text: clean };
  }
  if (/^Promoci[oó]n\s+con\s+examen\s+final\.?$/i.test(clean)) {
    return { text: clean };
  }
  if (/^Promoci[oó]n\s+con\s+examen\s+final\b/i.test(clean)) {
    return { label: 'Con examen final', text: clean };
  }
  if (/^(?:Cuenta\s+con\s+|Habr[aá]\s+|Se\s+prev[eé]\s+)?(?:una?\s+)?(?:instancias?\s+de\s+)?recuperatorio|^Recuperatorio|^Cuando\s+el\s+estudiante\s+no\s+alcance/i.test(clean)) {
    return { label: 'Recuperatorio', text: clean };
  }
  if (/^(?:Examen\s+final|El\s+examen\s+final)/i.test(clean)) {
    return { label: 'Examen final', text: clean };
  }

  return { text: clean };
}

function normalizeEvalLabel(raw: string): string {
  const low = raw.toLowerCase();
  if (low.includes('sin examen final')) return 'Sin examen final';
  if (low.includes('con examen final')) return 'Con examen final';
  if (low.includes('promoción directa') || low.includes('promocion directa')) return 'Promoción directa';
  if (low.includes('para regularizar') || low.includes('regulariz')) return 'Regularidad';
  if (low.includes('para promocionar')) return 'Promoción';
  if (low.includes('recuperatorio')) return 'Recuperatorio';
  if (low.includes('evaluaci')) return 'Evaluación';
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

/**
 * Conservatively extracts quick metadata facts (cursada, asistencia, promocion)
 * from catedra text, honoring manual overrides first and omitting any datum
 * that cannot be detected with high certainty (zero false positives).
 */
export function extractDatosRapidos(catedra: Catedra): CatedraDatosRapidos {
  const manual = catedra.datosRapidos;
  const combined = `${catedra.enfoque ?? ''} ${catedra.evaluacion ?? ''}`;
  const evalText = catedra.evaluacion ?? '';

  const result: CatedraDatosRapidos = {};

  // 1. Cursada (weekly hours)
  if (manual?.cursada) {
    result.cursada = manual.cursada;
  } else {
    const directWeekly = combined.match(
      /\b(\d{1,2})\s*(?:hs\.?|horas)\s*(?:c[aá]tedra\s+|reloj\s+)?(?:obligatorias\s+)?semanales|\b(\d{1,2})\s*(?:hs\.?|horas)\s*semanales/i
    );
    const hoursNum = directWeekly?.[1] ?? directWeekly?.[2];
    if (hoursNum) {
      const parsed = Number(hoursNum);
      if (parsed >= 2 && parsed <= 16) {
        result.cursada = `${parsed} hs/sem`;
      }
    } else {
      // Check sum like "2 hs de teóricos + 4 hs de prácticos semanales"
      const splitMatch = combined.match(
        /\b(\d)\s*hs?\.?\s+de\s+te[oó]ricos?\s*(?:\+|y)\s*(\d)\s*hs?\.?\s+de\s+(?:trabajos\s+)?pr[aá]cticos?\s*semanales/i
      );
      if (splitMatch) {
        const sum = Number(splitMatch[1]) + Number(splitMatch[2]);
        if (sum >= 2 && sum <= 16) {
          result.cursada = `${sum} hs/sem`;
        }
      }
    }
  }

  // 2. Asistencia (%)
  if (manual?.asistencia) {
    result.asistencia = manual.asistencia;
  } else {
    const asistMatch =
      evalText.match(/\b(\d{2,3}\s*%)\s*(?:de\s*)?asistencia/i) ??
      evalText.match(/asistencia\s*(?:m[ií]nima\s*|obligatoria\s*)?(?:del?\s*)?(\d{2,3}\s*%)/i) ??
      combined.match(/\b(\d{2,3}\s*%)\s*(?:de\s*)?asistencia/i);
    if (asistMatch?.[1]) {
      const pct = asistMatch[1].replace(/\s+/g, '');
      const num = Number(pct.replace('%', ''));
      if (num >= 50 && num <= 100) {
        result.asistencia = `${pct} asistencia`;
      }
    }
  }

  // 3. Promoción (strictly conservative — never guess on atypical regimes)
  if (manual?.promocion) {
    result.promocion = manual.promocion;
  } else if (evalText) {
    const isAtypicalConceptual =
      /aprobado\s*\/\s*desaprobado|escala\s+conceptual|calificaci[oó]n\s+conceptual|sin\s+calificaci[oó]n\s+num[eé]rica/i.test(
        evalText
      );

    if (isAtypicalConceptual) {
      result.promocion = 'Conceptual (Aprobado / Desaprobado)';
    } else {
      const isNoPromo =
        /sin\s+promoci[oó]n\s+directa|no\s+(?:contempla|tiene|admit[e|en])\s+promoci[oó]n|examen\s+final\s+obligatorio/i.test(
          evalText
        );

      if (isNoPromo) {
        result.promocion = 'Examen final obligatorio';
      } else if (
        /promoci[oó]n\s+sin\s+examen\s+final|promoci[oó]n\s+directa|promociona\s+sin\s+(?:examen\s+)?final/i.test(
          evalText
        )
      ) {
        // Look near the phrase for a clear minimum grade (typically 7), including the immediate next sentence if the phrase ends with a period
        const promoMatch = evalText.match(
          /(?:promoci[oó]n\s+(?:sin\s+examen\s+final|directa)|promociona\s+sin\s+(?:examen\s+)?final)/i
        );
        const startIdx = promoMatch?.index ?? 0;
        const promoWindow = evalText.slice(startIdx, startIdx + 260);
        // Stop before "con examen final" / "entre 4 y 6" so we never confuse the 4–6 regular range with promotion grade
        const cutoffIdx = promoWindow.search(
          /promoci[oó]n\s+con\s+examen\s+final|para\s+regularizar|con\s+notas?\s+entre\s+4|entre\s+4\s+y\s+6/i
        );
        const promoSlice = cutoffIdx > 0 ? promoWindow.slice(0, cutoffIdx) : promoWindow;

        const gradeMatch = promoSlice.match(
          /(?:m[ií]nim[oa]\s*(?:de\s*)?|nota\s*(?:m[ií]nima\s*)?(?:de\s*)?|calificaci[oó]n\s*(?:m[ií]nima\s*)?(?:de\s*)?|igual\s+o\s+superior\s+a\s+|≥\s*|con\s+)([6-9])\b(?!\s*(?:horas?|hs\.?|semanas?|clases?|encuentros?|instancias?|m[oó]dulos?|unidades?))|\b([6-9])\s*(?:puntos|o\s+(?:m[aá]s|superior))/i
        );
        const minGrade = gradeMatch?.[1] ?? gradeMatch?.[2];

        const hasWithFinalOption =
          /promoci[oó]n\s+con\s+examen\s+final|regularizar\s+con\s+(?:un\s+m[ií]nimo\s+de\s+)?4|con\s+4\s+a\s+6|entre\s+4\s+y\s+6/i.test(
            evalText
          );

        if (minGrade && hasWithFinalOption) {
          result.promocion = `Sin final (≥ ${minGrade}) · Con final (≥ 4)`;
        } else if (minGrade) {
          result.promocion = `Promoción sin final (≥ ${minGrade})`;
        } else {
          result.promocion = 'Promoción sin final';
        }
      }
    }
  }

  return result;
}
