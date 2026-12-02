# Psicología UBA – Guía Académica y Plan de Estudios

Portal web interactivo e independiente pensado para estudiantes e ingresantes de la **Licenciatura en Psicología de la Universidad de Buenos Aires (UBA)**. Reúne el plan de estudios completo actualizado a **2026** (143 espacios curriculares, 169 cátedras y más de 7.600 referencias bibliográficas oficiales), correlativas, seguimiento de avance, brújula vocacional (*Descubrite*), bibliografía digital autorizada, guía de tesis, preguntas frecuentes y una biblioteca conceptual de **149 autores troncales**.

🔗 **Sitio en producción:** [cursadapsicouba.vercel.app](https://cursadapsicouba.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## Funcionalidades principales

- **Plan de Estudios completo – oferta vigente 2026 (143 espacios curriculares · 169 cátedras · 7.642 referencias bibliográficas):**
  - **CBC:** 6 materias
  - **Ciclo de Formación General:** 15 materias obligatorias (30 cátedras) + 18 electivas (programas oficiales 2026)
  - **Ciclo de Formación Profesional:** 7 materias obligatorias (14 cátedras) + 33 electivas (programas oficiales 2026)
  - **Prácticas Profesionales y de Investigación (oferta 2026):** 62 ofertas completas con programas oficiales, dispositivos/sedes, evaluación y bibliografía:
    - *Prácticas Profesionales (57):* Área Clínica (30), Área Social Comunitaria (17), Área Justicia (5), Área Educacional (3) y Área Trabajo (2)
    - *Prácticas de Investigación (5)*
  - **Requisito Idioma (oferta 2026):** 2 módulos obligatorios (Módulo I y Módulo II) con sus 6 cátedras oficiales — Inglés Cát. I (Mazzei), Inglés Cát. II (Banfi) y Francés (Miñones) — integrados tanto en el explorador como en el diagrama de flujo.
- **Seguimiento de carrera, mapa de correlativas y heatmap de carga:** marcá tus materias aprobadas (guardado localmente en `localStorage`), consultá tu progreso por ciclo con exportación a CSV, explorá visualmente la red de correlatividades y visualizá la carga académica del plan con D3.
- **Descubrite (brújula académica interactiva):** cuestionario de 24 ítems en 3 bloques que calcula tu afinidad con 8 ejes de la carrera y recomienda electivas, prácticas, cátedras y autores afines.
- **Biblioteca Conceptual de 148 Autores Troncales:** fichas detalladas con biografía, aportes principales, conceptos clave para rendir, obras esenciales, red navegable de influencias y vínculo directo con las materias del plan donde se estudia cada autor, organizadas en 8 corrientes:
  - *Filosofía y Fenomenología* (32)
  - *Referentes UBA / Argentina* (27)
  - *Psicoanálisis* (20)
  - *Epistemología y Lenguaje* (18)
  - *Social e Institucional* (16)
  - *Desarrollo y Cognición* (15)
  - *TCC y Neurociencias* (12)
  - *Sistémica y Humanista* (8)
- **Bibliografía Digital Gratuita (EDI – CEP):** integración con los enlaces oficiales y gratuitos autorizados por el Centro de Estudiantes (Drive por cátedra, Obras Completas de Freud, Seminarios y Escritos de Lacan, Diccionario de Laplanche y Pontalis, manuales de Barlow y DSM-5) más enlace directo al PDF oficial vigente de cada cátedra en `academica.psi.uba.ar`.
- **Tips de Estudio, Tesis de Licenciatura y FAQ:** recomendaciones de cursada según perfil de materia, recorrido orientativo para el requisito de Tesis con acceso al Drive compartido con autorización de Magalí (`@maga.creaycomunica`), y respuestas a las dudas más comunes de la facultad.
- **Búsqueda instantánea, carga progresiva y enlaces compartibles:** buscá por materia, docente, código, autor, concepto u obra con *code-splitting* y *lazy loading* por ciclo y sección, y compartí fichas directamente mediante parámetros de URL (`?materia=<id>` y `?autor=<id>`).

---

## Stack tecnológico

- **Frontend:** React 19 + TypeScript
- **Bundler:** Vite 6 (con *code-splitting* dinámico por ciclo, secciones y *vendors*)
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animaciones e íconos:** Framer Motion y Lucide React
- **Visualización:** Recharts y D3.js

---

## Estructura del proyecto

```text
├── public/                         # Activos estáticos (diagrama del plan de estudios)
├── src/
│   ├── components/
│   │   ├── AutoresSection.tsx      # Buscador, filtros por corriente y grilla de autores
│   │   ├── AutorModal.tsx          # Ficha detallada de autor, influencias y materias
│   │   ├── CurriculumFlowchart.tsx # Mapa visual de correlativas
│   │   ├── DescubriteSection.tsx   # Brújula vocacional/académica interactiva
│   │   ├── FaqSection.tsx          # Preguntas frecuentes de la carrera
│   │   ├── LazySection.tsx         # Montaje diferido por viewport/hash/hover
│   │   ├── MateriaCatedrasPanel.tsx # Pestañas de cátedras, enfoque, evaluación y bibliografía
│   │   ├── ProgressChart.tsx       # Gráfico de avance por ciclo y exportación CSV
│   │   ├── TesisSection.tsx        # Guía de Tesis y Drive autorizado
│   │   ├── TipsDeEstudio.tsx       # Estrategias de estudio según perfil de materia
│   │   └── WorkloadHeatmapD3.tsx   # Mapa de calor interactivo de carga académica (D3)
│   ├── data/
│   │   ├── materias/
│   │   │   ├── types.ts            # Tipos Materia, Catedra y BibliografiaItem
│   │   │   ├── cbc.ts              # CBC (6 materias)
│   │   │   ├── formacionGeneral.ts # Obligatorias CFG (15)
│   │   │   ├── electivasGeneral.ts # Electivas CFG 2026 (18)
│   │   │   ├── formacionProfesional.ts # Obligatorias CFP (7)
│   │   │   ├── electivasProfesional.ts # Electivas CFP 2026 (33)
│   │   │   ├── practicas.ts        # Re-exportación unificada de Prácticas (62)
│   │   │   └── practicas/          # Módulos por área (clinica, socialComunitaria, justicia, educacional, trabajo, investigacion)
│   │   ├── materiasLoader.ts       # Índice liviano y carga dinámica por ciclo
│   │   ├── marqueeAutores.ts       # Subconjunto liviano del marquee del Hero
│   │   ├── autores.ts              # Tipos, helpers de búsqueda y tanda base de autores
│   │   ├── autoresTanda2.ts … autoresTanda10.ts # Módulos de autores (148 en total)
│   │   ├── descubrite.ts           # Ítems, ejes y pesos de recomendación para Descubrite
│   │   └── ediBibliografias.ts     # Mapa de enlaces oficiales a Drive EDI – CEP
│   ├── lib/
│   │   └── utils.ts                # Utilidades de clases CSS (clsx + tailwind-merge)
│   ├── App.tsx                     # Aplicación principal, filtros, modales y estado
│   ├── constants.ts                # Re-exportación retrocompatible de PLAN_ESTUDIOS y tipos
│   ├── index.css                   # Configuración de Tailwind y paleta académica
│   └── main.tsx                    # Punto de entrada React
├── index.html                      # Metadatos SEO, OpenGraph y JSON-LD
└── vite.config.ts                  # Configuración de Vite y manualChunks
```

---

## Instalación y desarrollo local

Requisitos previos: **Node.js 20+** y **npm**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/ulisesorchani-oss/Cursada-Psico.git
cd Cursada-Psico

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo (puerto 3000)
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo en `http://localhost:3000` |
| `npm run lint` | Verifica tipos de TypeScript (`tsc --noEmit`) |
| `npm run build` | Genera el build optimizado de producción en `dist/` |
| `npm run preview` | Previsualiza localmente el build de producción |
| `npm run clean` | Elimina la carpeta `dist/` |

---

## Cómo contribuir

Las mejoras de programas, nuevas cátedras, actualizaciones de bibliografía o propuestas de autores son muy bienvenidas:

1. Hacé un fork del repositorio y creá una rama descriptiva (`git checkout -b feat/nuevo-autor`).
2. Mantené la estructura tipada en `src/data/materias/` (y actualizá `src/data/materiasLoader.ts` / `src/data/descubrite.ts` si agregás un espacio curricular) o en `src/data/autores*.ts`.
3. Validá que no haya errores de tipos ni de compilación ejecutando:
   ```bash
   npm run lint && npm run build
   ```
4. Abrí un Pull Request detallando las fuentes o el programa oficial correspondiente.

---

## Aviso legal y derechos de autor

- **Portal independiente:** este sitio es un proyecto informativo comunitario sin afiliación institucional oficial con la Facultad de Psicología ni con la Universidad de Buenos Aires. Para trámites, fechas e inscripciones consultá siempre el [Sistema Académico](http://academica.psi.uba.ar/) y la web oficial de la Facultad.
- **Propiedad intelectual:** este repositorio **no aloja libros ni PDFs protegidos por derechos de autor**. Todo acceso a bibliografía digital se realiza exclusivamente mediante enlaces externos a carpetas públicas gratuitas autorizadas por el Centro de Estudiantes (EDI – CEP), programas oficiales publicados por la Facultad y recursos compartidos con permiso explícito de sus autores.
- **Licencia:** el código fuente de este proyecto se distribuye bajo la [Licencia MIT](./LICENSE) (la licencia aplica exclusivamente al código y no a los programas oficiales ni a los recursos externos enlazados).
