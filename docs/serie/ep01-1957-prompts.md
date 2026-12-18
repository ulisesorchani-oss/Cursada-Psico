# Episodio 1 · Prompts para generación de video

Prompts plano por plano para un generador de imagen a video (Gemini/Veo o similar), siguiendo el storyboard de [`ep01-1957.md`](./ep01-1957.md).

## Cómo usar estos prompts

1. **Siempre partir de una lámina propia.** Subí la ilustración indicada en "Lámina de partida" como imagen inicial o de referencia. El estilo lo pone el dibujo, no el modelo.
2. **Pegar el bloque de estilo al final de cada prompt.** Es el mismo para los 20 planos y es lo que mantiene la estética pareja.
3. **No nombrar a las personas reales en el prompt.** Describí "el hombre de la referencia", "la mujer de la referencia". El modelo no sabe cómo eran, y los nombres propios pueden activar los filtros de personas reales.
4. **Nada de texto en la generación.** Fechas, carteles y títulos van en el editor. Si un cartel tiene que verse dentro de la escena (planos 2, 13, 14 y 15), dibujalo en la lámina y pedí poco movimiento de cámara, porque el modelo tiende a deformar las letras. Si igual se deforma, tapalo con un texto agregado en el editor.
5. **Audio generado, solo como ambiente.** La locución, la voz de Bleger y la música se graban o se eligen aparte. En cada plano está indicado qué sonido pedir; si la herramienta no deja controlarlo, generá sin audio y sumá los efectos en el editor.
6. **Clips largos, en partes.** Los planos de más de 8 segundos (10, 12b, 13 y 15) están divididos en tomas. Si la herramienta tiene "extender clip", usá la toma anterior como punto de partida de la siguiente.
7. **Generar 2 a 4 variantes por plano** y quedarse con la que menos se aparte de la lámina. Si una cara cambia mucho, regenerá: no lo corrijas en el editor.

### Bloque de estilo (pegar en todos)

```
Style: hand-drawn ink wash illustration, black Chinese ink lines on warm ivory paper, burgundy watercolor washes, visible paper grain and brush texture, limited palette, motion comic with subtle 2.5D parallax, slow and steady cinematic camera, gentle natural motion. Keep the exact drawing style, line work and character designs of the reference image. No text, no letters, no logos, no photorealism, no 3D render look, no extra characters, no morphing faces.
```

Para el plano 14 en adelante (el presente), cambiar `burgundy watercolor washes` por `violet watercolor washes`. En el 14, que es la transición, va con las dos.

---

## Los 20 planos

### Plano 1 · La gota (0:00–0:06 · 6 s)
**Lámina de partida:** papel marfil vacío (puede ser solo la textura del papel).
```
A single drop of black ink falls onto blank ivory paper in the center of the frame and slowly blooms outward, spreading organic ink tendrils through the paper fibers. Locked-off camera, top-down view. Ambient sound: soft silence, then a single delicate drip.
```

### Plano 2 · La fachada inquilina (0:06–0:14 · 8 s)
**Lámina de partida:** fachada de Filosofía y Letras en tinta, con un cartel de "Psicología" pegado con chinches (cartel dibujado en la lámina).
```
The spreading ink resolves into the facade of an old university building. A small paper sign pinned to the door with thumbtacks flutters slightly in the wind. The camera slowly pulls back to reveal the whole facade. Keep the sign's drawing unchanged. Ambient sound: distant city street, a light breeze.
```
**En el editor:** "EP. 1 · 1957". Si el cartel se deforma, sobreimprimir "Psicología".

### Plano 3 · El laboratorio de 1898 (0:14–0:22 · 8 s)
**Lámina de partida:** laboratorio del Colegio Nacional con aparatos (cronoscopio, metrónomo) y Piñero de perfil.
```
A late-19th-century psychology laboratory. A man in profile, as in the reference, leans over a wooden table full of brass instruments and carefully adjusts a ticking metronome. Dust particles float in a beam of window light. The camera pans slowly from left to right. Ambient sound: steady metronome ticking, quiet room.
```
**En el editor:** "1898 · Colegio Nacional de Buenos Aires".

### Plano 4 · La mudanza a Filo (0:22–0:28 · 6 s)
**Lámina de partida:** el mismo laboratorio (inicio) y el aula de Filo (fin). Si la herramienta acepta imagen inicial y final, usar las dos.
```
The brass instruments on the table slide gently across the frame as the room dissolves in flowing ink wash and reforms as a university classroom with tall windows. Smooth ink transition, no cuts. Ambient sound: furniture sliding, then the echo of an empty classroom.
```
**En el editor:** "1901 · Filosofía y Letras".

### Plano 5 · Ingenieros y De Veyga (0:28–0:34 · 6 s)
**Lámina de partida:** collage de dos retratos en tinta con expedientes de criminología.
```
Two ink-drawn portraits of men from the early 1900s, as in the reference, beside a pile of old case files. The pages of the top file turn slowly on their own. The camera pushes in gently toward the files. The portraits stay still, only a slight breathing motion. Ambient sound: paper pages turning.
```

### Plano 6 · Köhler llega al puerto (0:34–0:40 · 6 s)
**Lámina de partida:** barco en el puerto y Köhler bajando con una valija con un chimpancé dibujado.
```
A 1930s steamship docked at a harbor. The camera tilts down slowly from the smoking funnel to a man in a hat and coat, as in the reference, walking down the gangway carrying a suitcase. Smoke drifts, seagulls fly across the sky. Ambient sound: ship horn, seagulls, harbor bustle.
```
**En el editor:** "1930 · Visita de W. Köhler".

### Plano 7 · La mesa vacía (0:40–0:46 · 6 s)
**Lámina de partida:** mesa vacía con un cartelito sin nombre.
```
An empty wooden desk with an empty chair and a small blank name plate. Nothing moves except a faint drift of dust in the light. The camera pushes in very slowly. Melancholic, still. Ambient sound: near silence, a clock faintly ticking.
```

### Plano 8 · Tucumán, 1954 (0:46–0:56 · 10 s, en 2 tomas)
**Lámina de partida:** salón del congreso con delegados.
- **Toma A (6 s):**
```
A 1950s congress hall full of delegates in suits seated in rows, some talking quietly, some reading papers. The camera pans slowly across the room. Ambient sound: murmur of a crowded hall.
```
- **Toma B (4 s):**
```
Close-up: one delegate raises his hand firmly to vote. The camera pushes in on the raised hand. Ambient sound: murmur fades, then brief polite applause.
```
**En el editor:** "1954 · Primer Congreso Argentino de Psicología · Tucumán".

### Plano 9 · El mapa (0:56–1:02 · 6 s)
**Lámina de partida:** mapa de Argentina en tinta, sin nombres.
```
An ink-drawn map of Argentina on ivory paper. A small burgundy dot blooms like spreading watercolor at one location in the center-east of the country, glowing softly. A second location further south-east stays faintly outlined, waiting. Locked-off camera. Ambient sound: soft paper rustle.
```
**Alternativa recomendada:** hacerlo directo en el editor animando dos puntos sobre la lámina. Es más preciso para ubicar Rosario y Buenos Aires.
**En el editor:** "Rosario 1955 · Buenos Aires…".

### Plano 10 · La máquina de escribir (1:02–1:14 · 12 s, en 2 tomas)
**Lámina de partida:** primer plano de una máquina de escribir con una hoja en blanco.
- **Toma A (6 s):**
```
Extreme close-up of a 1950s typewriter. The keys strike the paper one after another, the typebars rising and falling rhythmically. The camera pushes in slowly. Ambient sound: typewriter keys clacking.
```
- **Toma B (6 s):**
```
The carriage slides and the paper rolls upward, showing lines of typed text that remain blurred and illegible. The carriage return bell rings. Slow push in. Ambient sound: carriage return bell, paper rolling.
```
**En el editor:** "14 de marzo de 1957", grande.

### Plano 11 · El papel entra a Filo (1:14–1:20 · 6 s)
**Lámina de partida:** puerta de Filo, con la hoja en el aire.
```
A single sheet of paper floats gently through the air like a leaf and glides through the open doorway of the old university building. The camera follows the paper. Ambient sound: soft wind, a heavy wooden door creaking open.
```

### Plano 12a · El aula vacía (1:20–1:30 · 10 s)
**Lámina de partida:** aula vacía con bancos de madera y pizarrón en blanco.
```
An empty 1950s university classroom with wooden benches and a blank blackboard. Morning light streams through tall windows, dust floating in the beams. The light shifts very subtly. The camera pushes in very slowly toward the blackboard. Ambient sound: quiet classroom, a bird singing outside.
```

### Plano 12b · Llegan los fundadores (1:30–1:50 · 20 s, en 4 tomas)
**Lámina de partida:** la misma aula, con cada personaje dibujado en su lugar. Conviene una lámina por toma, con el personaje que entra.
- **Toma A (5 s) · Aberastury:**
```
The woman from the reference walks to a table and carefully arranges small wooden toys on it, with a calm, attentive expression. Slow lateral camera move. Ambient sound: footsteps, toys placed on wood.
```
- **Toma B (5 s) · Reca y Butelman:**
```
A woman, as in the reference, sets a thick folder of papers on a desk, while a man beside her stacks a pile of freshly printed books. Slow lateral camera move continuing from the previous shot. Ambient sound: papers, books stacked.
```
- **Toma C (5 s) · Victoria:**
```
A man in a suit, as in the reference, stands reading a handwritten list, frowning thoughtfully, then looks up at the room. Slow lateral camera move. Ambient sound: pages, a chair dragged.
```
- **Toma D (5 s) · Ulloa:**
```
A young man, as in the reference, leans against the door frame with his arms crossed, observing the room with quiet curiosity. The camera settles on him. Ambient sound: murmur of a classroom filling up.
```
**En el editor:** el nombre de cada uno, en minúscula, debajo.

### Plano 12c · Bleger se da vuelta (1:50–2:00 · 10 s, en 2 tomas)
**Lámina de partida:** Bleger de espaldas frente al pizarrón con el esquema de círculos casi terminado.
- **Toma A (5 s):**
```
A man with his back to the camera, as in the reference, finishes drawing concentric circles on the blackboard with chalk, then slowly turns around to face the classroom. The camera pushes in toward him as he turns. Ambient sound: chalk scratching on the blackboard.
```
- **Toma B (5 s):**
```
Medium close-up of the same man facing the classroom, speaking calmly and with conviction, with a gentle open-hand gesture. Natural, subtle facial expression. Ambient sound: quiet room, no voice.
```
**Notas:**
- La frase de Bleger dura más que la toma B. Repartila: el principio va en off mientras se da vuelta (toma A) y el final ya en cámara (toma B).
- Si la herramienta acepta audio de entrada para sincronizar los labios, subí la voz grabada. Si no, usá la toma B con el plano algo abierto para que no se note el desfase, o pasala por LivePortrait con tu propia actuación.

### Plano 12d · El esquema se vuelve mapa (2:00–2:05 · 5 s)
**Lámina de partida:** el pizarrón con el esquema terminado.
```
The chalk concentric circles on the blackboard turn into flowing black ink that spills beyond the edges of the board and keeps drawing itself outward like a growing map. The camera pulls back. Ambient sound: soft rising tone.
```

### Plano 13 · El pasillo compartido (2:05–2:17 · 12 s, en 2 tomas)
**Lámina de partida:** pasillo de Filo con cinco puertas y sus cartelitos (cartelitos dibujados en la lámina o en blanco).
- **Toma A (6 s):**
```
A long 1960s university corridor with several doors. Students carrying books cross paths, some chatting, one hands a book to another. The camera pans slowly to the side. Ambient sound: footsteps, laughter, chatter.
```
- **Toma B (6 s):**
```
Continuing the slow pan along the same corridor, a small group of students gathers in a lively discussion near a door, gesturing. Ambient sound: distant student assembly, voices overlapping without clear words.
```
**En el editor:** "1957 → 1985 · 28 años". Los nombres de las puertas, sobreimpresos si se deforman.

### Plano 14 · El cartel se muda (2:17–2:23 · 6 s)
**Lámina de partida:** el pasillo con el cartel de "Psicología" (inicio) y la fachada nueva (fin).
```
The small paper sign detaches from a door, flutters through the air and flies away, landing on the facade of a different, newer building. As it flies, the burgundy watercolor washes gradually change into violet washes. Ambient sound: paper fluttering, a whoosh.
```
**Estilo:** usar las dos aguadas, bordó y violeta.
**En el editor:** "1985 · Facultad de Psicología".

### Plano 15 · El apunte de hoy (2:23–2:33 · 10 s, en 2 tomas)
**Lámina de partida:** estudiante actual en una biblioteca, con un apunte. Las palabras "Hegel" y "Foucault" van agregadas en el editor.
- **Toma A (5 s):**
```
A present-day student sitting in a university library, reading printed notes with a highlighter in hand, focused. Soft afternoon light. Slow push in. Violet watercolor washes. Ambient sound: quiet library, pages.
```
- **Toma B (5 s):**
```
Close-up of the printed notes as the highlighter slowly underlines a line of blurred text. The student pauses, slightly surprised and intrigued. Ambient sound: highlighter squeak on paper.
```

### Plano 16 · El aula de noche (2:33–2:39 · 6 s)
**Lámina de partida:** la misma aula del 12a, de noche, con la luz encendida y los bancos vacíos.
```
The same 1950s classroom at night, empty, lit by a single fluorescent tube light that flickers softly. The chalk circles are still faintly visible on the blackboard. The camera pulls back slowly. Uneasy calm. Ambient sound: electric hum of the fluorescent light.
```

### Plano 17 · Se apaga la luz (2:39–2:45 · 6 s)
**Lámina de partida:** el último cuadro del plano 16.
```
The fluorescent light flickers twice and goes out, plunging the classroom into darkness until the frame is completely black. Locked-off camera. Ambient sound: electric hum, a sharp click, then silence.
```
**En el editor:** "Próximo episodio: 1966" y la placa "Algunas escenas son recreaciones dramatizadas".

---

## Resumen de generaciones

| Plano | Tomas | Personajes reales | Prioridad |
|---|---|---|---|
| 1, 2, 7, 9, 11, 12a, 12d, 16, 17 | 1 cada uno | No | Baja: son los más fáciles, sirven para calibrar el estilo. |
| 3, 5, 6 | 1 cada uno | Sí (Piñero, Ingenieros, De Veyga, Köhler) | Media |
| 4, 14 | 1 cada uno (con imagen inicial y final si se puede) | No | Media |
| 8, 10, 13, 15 | 2 cada uno | No | Media |
| 12b | 4 | Sí (5 fundadores) | Alta: la más difícil por la consistencia. |
| 12c | 2 | Sí (Bleger) | **Alta: prueba de estilo, generar primero.** |

En total son **28 generaciones**. Contando 2 a 4 variantes por toma, calculá entre 60 y 110 generaciones para el episodio completo.

**Orden sugerido:** 12c (si funciona, la técnica sirve para toda la serie) → 1 y 12a (para fijar el estilo) → el resto.
