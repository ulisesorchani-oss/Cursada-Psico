export interface MarqueeAutorItem {
  id: string;
  nombre: string;
  apellidoCorto: string;
}

/**
 * Subconjunto liviano de los 24 autores del marquee del Hero para evitar cargar
 * el diccionario completo de autores (~650 KB) en el bundle inicial.
 */
export const MARQUEE_AUTORES: readonly MarqueeAutorItem[] = [
  {
    "id": "freud",
    "nombre": "Sigmund Freud",
    "apellidoCorto": "Freud"
  },
  {
    "id": "lacan",
    "nombre": "Jacques Lacan",
    "apellidoCorto": "Lacan"
  },
  {
    "id": "piaget",
    "nombre": "Jean Piaget",
    "apellidoCorto": "Piaget"
  },
  {
    "id": "vygotsky",
    "nombre": "Lev S. Vygotsky",
    "apellidoCorto": "Vygotsky"
  },
  {
    "id": "winnicott",
    "nombre": "Donald W. Winnicott",
    "apellidoCorto": "Winnicott"
  },
  {
    "id": "klein",
    "nombre": "Melanie Klein",
    "apellidoCorto": "Klein"
  },
  {
    "id": "bateson",
    "nombre": "Gregory Bateson",
    "apellidoCorto": "Bateson"
  },
  {
    "id": "watzlawick",
    "nombre": "Paul Watzlawick",
    "apellidoCorto": "Watzlawick"
  },
  {
    "id": "beck",
    "nombre": "Aaron T. Beck",
    "apellidoCorto": "Beck"
  },
  {
    "id": "hayes",
    "nombre": "Steven C. Hayes",
    "apellidoCorto": "Hayes"
  },
  {
    "id": "linehan",
    "nombre": "Marsha M. Linehan",
    "apellidoCorto": "Linehan"
  },
  {
    "id": "rogers",
    "nombre": "Carl R. Rogers",
    "apellidoCorto": "Rogers"
  },
  {
    "id": "jaspers",
    "nombre": "Karl Jaspers",
    "apellidoCorto": "Jaspers"
  },
  {
    "id": "merleau-ponty",
    "nombre": "Maurice Merleau-Ponty",
    "apellidoCorto": "Merleau-Ponty"
  },
  {
    "id": "heidegger",
    "nombre": "Martin Heidegger",
    "apellidoCorto": "Heidegger"
  },
  {
    "id": "foucault",
    "nombre": "Michel Foucault",
    "apellidoCorto": "Foucault"
  },
  {
    "id": "byung-chul-han",
    "nombre": "Byung-Chul Han",
    "apellidoCorto": "Byung-Chul Han"
  },
  {
    "id": "moscovici",
    "nombre": "Serge Moscovici",
    "apellidoCorto": "Moscovici"
  },
  {
    "id": "pichon-riviere",
    "nombre": "Enrique Pichon-Rivière",
    "apellidoCorto": "Pichon-Rivière"
  },
  {
    "id": "bleger",
    "nombre": "José Bleger",
    "apellidoCorto": "Bleger"
  },
  {
    "id": "ana-maria-fernandez",
    "nombre": "Ana María Fernández",
    "apellidoCorto": "A. M. Fernández"
  },
  {
    "id": "masotta",
    "nombre": "Oscar Masotta",
    "apellidoCorto": "Masotta"
  },
  {
    "id": "stolkiner",
    "nombre": "Alicia Stolkiner",
    "apellidoCorto": "Stolkiner"
  },
  {
    "id": "kandel",
    "nombre": "Eric R. Kandel",
    "apellidoCorto": "Kandel"
  }
];
