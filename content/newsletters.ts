/**
 * ─────────────────────────────────────────────────────────────────────────
 *  WEEKLY NEWSLETTERS
 *
 *  ADDING A NEW WEEK
 *  -----------------
 *  1. Copy the whole `{ … }` block below.
 *  2. Paste it at the TOP of the `newsletters` array.
 *  3. Change `slug`, `week`, `date`, `dateRange`, and fill in the writing.
 *
 *  The newest entry by `date` automatically becomes the one families land
 *  on, and last week's moves to the Past Newsletters tab. You never have to
 *  move anything else.
 *
 *  Every field is { en: "...", es: "..." }. Write the English; add Spanish
 *  when you can. Anything left blank shows a dashed placeholder box.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { blank, type Text } from "./types";
import type { SubjectColor } from "@/components/tone";

/**
 * One day in Upcoming Dates: the day in bold, with its events bulleted
 * underneath. An empty `events` list shows a single "None" bullet, so a quiet
 * day still appears rather than going missing from the week.
 */
export type DateEntry = { when: Text; events: Text[] };

/**
 * One announcement. `points` are the details underneath it, indented — the
 * three things to know about the lunch invitation, say, rather than three
 * more announcements.
 */
export type Update = {
  text: Text;
  points?: Text[];
  /** Set true when the points are steps to follow in order, so they number. */
  ordered?: boolean;
  /** A closing line under the points — what to do once they are done. */
  close?: Text;
};

/** One birthday, in its own box. */
export type Birthday = { id: string; name: string; date: Text };

export type Subject = {
  /**
   * A short, permanent name used internally — never shown to anyone.
   * Keep it the same even if you reword the heading.
   */
  id: string;
  name: Text;
  /** Shown beside the heading. Decorative — screen readers skip it. */
  emoji: string;
  /**
   * What we're doing in this subject this week. One point renders as a
   * sentence; two or more render as bullets.
   */
  body: Text[];

  /**
   * How wide the box is.
   *   "full" — stretches all the way across; good for a few sentences.
   *   "half" — sits beside the next "half" box; the big ones.
   *
   * Order matters: boxes fill left to right in the order listed below.
   */
  span: "full" | "half";

  /**
   * The card's tint. Within a newsletter, colour marks the subject — keep a
   * subject on the same colour every week and families learn to find it.
   */
  color: SubjectColor;

  /** Set false to hide the homework box for this subject entirely. */
  showHomework: boolean;

  /** This week's homework for this subject. */
  homework: Text;
  /** Optional link to directions, a slide deck, a practice site… */
  directionsLink: string;
  /** The words families click for that link. */
  directionsLabel: Text;
};

export type Newsletter = {
  /** URL segment — lowercase with dashes. Must be unique. */
  slug: string;
  week: number;
  /** YYYY-MM-DD. This is what decides which newsletter is newest. */
  date: string;
  /** How the week is written out, e.g. "September 8–11" */
  dateRange: Text;

  /** A sentence or two opening the week, above the bulleted updates. */
  updatesLead: Text;
  /** One announcement per entry. Any web address becomes a link on its own. */
  updates: Update[];
  /** A closing line under the updates. */
  updatesClose: Text;

  upcomingDates: DateEntry[];
  /**
   * Dates beyond this week, so families can plan — a book fair, a festival,
   * the end of the quarter. They sit under the week's days, below their own
   * "Looking Ahead" label.
   */
  futureDates: Text[];
  /**
   * Notices that belong to the whole week rather than to one day — a sign-up
   * that is still open, a fundraiser that is running. They sit under the days
   * in the same box, and the box's heading grows to say "& Reminders".
   */
  reminders: Text[];

  birthdays: Birthday[];
  learning: Subject[];
};

const directions: Text = { en: "Directions", es: "Instrucciones" };

/** A fresh, empty week. Copy this block to start each newsletter. */
export const newsletters: Newsletter[] = [
  {
    slug: "week-14",
    week: 14,
    date: "2027-01-08",
    dateRange: {
      en: "January 4 - January 8",
      es: "4 - 8 de enero",
    },

    // A break-week note, so it reads as a short message rather than a list
    // of one bullet.
    updatesLead: {
      en: "I hope everyone has a relaxing winter break filled with family and friends! We will return to school on **Monday, January 4, 2027.** Please read on to see what is coming up the week we are back.",
      es: "¡Espero que todos tengan unas vacaciones de invierno relajantes y llenas de familia y amigos! Regresamos a la escuela el **lunes 4 de enero de 2027.** Por favor siga leyendo para ver lo que viene la semana en que regresemos.",
    },

    updates: [
      {
        text: {
          en: "**Our first week back will be a quiet one.** We will be reestablishing our expectations and routines and starting new units. Please take some time to talk with your child about our school-wide expectations and about the importance of locking in so that we are properly prepared for the EOGs.",
          es: "**Nuestra primera semana de regreso será tranquila.** Volveremos a establecer nuestras expectativas y rutinas y comenzaremos unidades nuevas. Por favor, tómese un momento para hablar con su hijo/a sobre las expectativas de toda la escuela y sobre la importancia de concentrarse de lleno para estar bien preparados para los EOG.",
        },
      },
      {
        text: {
          en: "**New homework is coming home after break.** I will be working with students on the skills that are essential for the EOGs and sending home additional practice — one short worksheet per week. Please be on the lookout for it.",
          es: "**Después de las vacaciones llegará tarea nueva a casa.** Trabajaré con los estudiantes en las destrezas esenciales para los EOG y enviaré práctica adicional a casa: una hoja de trabajo corta por semana. Por favor, esté atento/a a esa tarea.",
        },
      },
      {
        text: {
          en: "**Students will take short checkpoint quizzes every one to two weeks.** My goal is to share with you how your child is doing on them.",
          es: "**Los estudiantes harán pruebas cortas de control cada una o dos semanas.** Mi meta es compartir con usted cómo le va a su hijo/a en ellas.",
        },
      },
    ],

    updatesClose: {
      en: "In the meantime, please let me know if you have any questions about where your child stands or what you can do to support at home.",
      es: "Mientras tanto, por favor avíseme si tiene alguna pregunta sobre cómo va su hijo/a o sobre qué puede hacer para apoyarlo/a en casa.",
    },

    upcomingDates: [
      {
        when: { en: "Monday, January 4th", es: "Lunes 4 de enero" },
        events: [],
      },
      {
        when: { en: "Tuesday, January 5th", es: "Martes 5 de enero" },
        events: [],
      },
      {
        when: { en: "Wednesday, January 6th", es: "Miércoles 6 de enero" },
        events: [],
      },
      {
        when: { en: "Thursday, January 7th", es: "Jueves 7 de enero" },
        events: [],
      },
      {
        when: { en: "Friday, January 8th", es: "Viernes 8 de enero" },
        events: [],
      },
    ],

    futureDates: [
      {
        en: "**Monday, 1/11 - Friday, 1/15** — DIBELS testing during ALL Block",
        es: "**Lunes 11/1 a viernes 15/1** — Pruebas DIBELS durante el bloque ALL",
      },
      {
        en: "**Monday, 1/11** — Math Unit 4 Test",
        es: "**Lunes 11/1** — Examen de la Unidad 4 de Matemáticas",
      },
      {
        en: "**Wednesday, 1/13** — ELA Module 2 Unit 3 Mid-Unit Assessment",
        es: "**Miércoles 13/1** — Evaluación de Mitad de Unidad del Módulo 2, Unidad 3 (Lengua y Literatura)",
      },
      {
        en: "**Monday, 1/18** — Martin Luther King Jr. Day, no school",
        es: "**Lunes 18/1** — Día de Martin Luther King Jr., no hay clases",
      },
      {
        en: "**Friday, 1/22** — Teacher Workday, no school for students",
        es: "**Viernes 22/1** — Día de trabajo para maestros, no hay clases para los estudiantes",
      },
    ],

    reminders: [],

    birthdays: [],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students are starting a new unit on responsibility. They will talk about following through on what they say they will do, taking care of their own belongings and our classroom, and owning their choices.",
            es: "Esta semana, los estudiantes comienzan una nueva unidad sobre la responsabilidad. Hablarán sobre cumplir con lo que dicen que van a hacer, cuidar sus pertenencias y nuestro salón, y hacerse cargo de sus decisiones.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child, \u201cWhat is one responsibility you have at school, and one you have at home?\u201d",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a: «¿Cuál es una responsabilidad que tienes en la escuela y una que tienes en casa?»",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week, students are beginning their choose-your-own-adventure animal defense narratives. They will share their informational writing with their peers, build a character profile supported by their research, and plan a plot using what they have learned about their animal and its defense mechanisms.",
            es: "Esta semana, los estudiantes comienzan sus narraciones de «elige tu propia aventura» sobre la defensa de los animales. Compartirán sus textos informativos con sus compañeros, crearán un perfil de personaje basado en su investigación y planificarán una trama usando lo que han aprendido sobre su animal y sus mecanismos de defensa.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 1/8.",
          es: "El registro de lectura semanal se entrega el viernes 8 de enero.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week, students are adding and subtracting multi-digit numbers using the standard algorithm, including subtracting when there are several zeros to regroup. We will finish the week solving problems with large numbers and reviewing Unit 4.",
            es: "Esta semana, los estudiantes suman y restan números de varios dígitos con el algoritmo estándar, incluso cuando hay que reagrupar con varios ceros. Terminaremos la semana resolviendo problemas con números grandes y repasando la Unidad 4.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 1/8.",
          es: "La hoja de trabajo se entrega el viernes 8 de enero.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science",
          es: "Ciencias",
        },
        body: [
          {
            en: "This week, students are starting a new Earth's Systems unit. They will build a Driving Question Board to capture their own questions, investigate as scientists, and read to explain what they are discovering.",
            es: "Esta semana, los estudiantes comienzan una nueva unidad sobre los Sistemas de la Tierra. Crearán un tablero de preguntas guía para anotar sus propias preguntas, investigarán como científicos y leerán para explicar lo que van descubriendo.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-13",
    week: 13,
    date: "2026-12-18",
    dateRange: {
      en: "December 14 - December 18",
      es: "14 - 18 de diciembre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Progress reports are available in Infinite Campus.** Half of this quarter's grades have now been posted. If you have any questions or concerns about your child's scores, please reach out to me (Ms. Gelfand) for reading and Mrs. Phoso for math.",
          es: "**Los informes de progreso ya están disponibles en Infinite Campus.** Ya se ha publicado la mitad de las calificaciones de este trimestre. Si tiene alguna pregunta o inquietud sobre las calificaciones de su hijo/a, comuníquese conmigo (Ms. Gelfand) para lectura y con Mrs. Phoso para matemáticas.",
        },
      },
      {
        text: {
          en: "**It's Holiday Spirit Week!** There is something to dress up for every day:",
          es: "**¡Es la Semana del Espíritu Navideño!** Cada día hay algo para vestirse:",
        },
        points: [
          {
            en: "**Monday, 12/14 — Holiday Sock Day:** Wear your favorite holiday socks!",
            es: "**Lunes 14/12 — Día de los Calcetines Navideños:** ¡Llevar sus calcetines navideños favoritos!",
          },
          {
            en: "**Tuesday, 12/15 — Holiday Hat Day:** Wear your favorite holiday hat!",
            es: "**Martes 15/12 — Día del Gorro Navideño:** ¡Llevar su gorro navideño favorito!",
          },
          {
            en: "**Wednesday, 12/16 — Deck the Halls:** Wear red and green!",
            es: "**Miércoles 16/12 — Deck the Halls:** ¡Vestir de rojo y verde!",
          },
          {
            en: "**Thursday, 12/17 — Ugly Sweater Day:** Wear your ugliest holiday sweater!",
            es: "**Jueves 17/12 — Día del Suéter Feo:** ¡Llevar su suéter navideño más feo!",
          },
          {
            en: "**Friday, 12/18 — Polar Express Day:** Wear your favorite holiday pajamas!",
            es: "**Viernes 18/12 — Día del Polar Express:** ¡Llevar su pijama navideña favorita!",
          },
        ],
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, December 14th", es: "Lunes 14 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Holiday Sock Day**",
            es: "Semana del Espíritu: **Día de los Calcetines Navideños**",
          },
          {
            en: "Math Unit 3 Retest",
            es: "Repetición del examen de la Unidad 3 de Matemáticas",
          },
        ],
      },
      {
        when: { en: "Tuesday, December 15th", es: "Martes 15 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Holiday Hat Day**",
            es: "Semana del Espíritu: **Día del Gorro Navideño**",
          },
        ],
      },
      {
        when: {
          en: "Wednesday, December 16th",
          es: "Miércoles 16 de diciembre",
        },
        events: [
          {
            en: "Spirit Week: **Deck the Halls** (wear red and green)",
            es: "Semana del Espíritu: **Deck the Halls** (vestir de rojo y verde)",
          },
        ],
      },
      {
        when: { en: "Thursday, December 17th", es: "Jueves 17 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Ugly Sweater Day**",
            es: "Semana del Espíritu: **Día del Suéter Feo**",
          },
          {
            en: "Module 2 Unit 2 End of Unit Assessment",
            es: "Evaluación de Fin de Unidad del Módulo 2, Unidad 2",
          },
        ],
      },
      {
        when: { en: "Friday, December 18th", es: "Viernes 18 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Polar Express Day**",
            es: "Semana del Espíritu: **Día del Polar Express**",
          },
        ],
      },
    ],

    futureDates: [],

    reminders: [],

    birthdays: [
      {
        id: "jessica",
        name: "Jessica",
        date: { en: "December 13th", es: "13 de diciembre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students are exploring generosity by learning how to consider others' needs, celebrate their successes, and help without expecting recognition. We are also discussing how responsibility and teamwork benefit everyone.",
            es: "Esta semana, los estudiantes exploran la generosidad aprendiendo a considerar las necesidades de los demás, a celebrar sus éxitos y a ayudar sin esperar reconocimiento. También conversamos sobre cómo la responsabilidad y el trabajo en equipo benefician a todos.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child, \u201cWhat is one way you showed generosity this week?\u201d Then challenge them to find one way to help someone at home without being asked.",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a: «¿Cuál es una manera en la que mostraste generosidad esta semana?» Luego rételo a encontrar una manera de ayudar a alguien en casa sin que se lo pidan.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week, students are finishing their informative writing pieces about animal defense mechanisms. They will focus on revising, editing, and using evidence to support their writing before completing their end-of-unit assessment.",
            es: "Esta semana, los estudiantes terminan sus textos informativos sobre los mecanismos de defensa de los animales. Se enfocarán en revisar, editar y usar evidencia para apoyar su escritura antes de completar su evaluación de fin de unidad.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 12/18.",
          es: "El registro de lectura semanal se entrega el viernes 18 de diciembre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week, students are practicing estimating sums and differences. They will also strengthen their addition and subtraction skills by solving multi-digit problems using different strategies and the standard algorithm.",
            es: "Esta semana, los estudiantes practican la estimación de sumas y diferencias. También fortalecerán sus habilidades de suma y resta resolviendo problemas de varios dígitos con distintas estrategias y con el algoritmo estándar.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 12/18.",
          es: "La hoja de trabajo se entrega el viernes 18 de diciembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🌎",
        name: {
          en: "Social Studies",
          es: "Estudios Sociales",
        },
        body: [
          {
            en: "This week, students are exploring immigration to North Carolina and learning about the experiences of people who moved to the state. They will wrap up the unit with an assessment and a performance task.",
            es: "Esta semana, los estudiantes exploran la inmigración a Carolina del Norte y aprenden sobre las experiencias de las personas que se mudaron al estado. Terminarán la unidad con una evaluación y una tarea de desempeño.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-12",
    week: 12,
    date: "2026-12-11",
    dateRange: {
      en: "December 7 - December 11",
      es: "7 - 11 de diciembre",
    },

    // One note this week, so it reads as a short message rather than a list
    // of one bullet.
    updatesLead: {
      en: "**Wednesday is an early release day.** If your child will be going home a different way than usual, please let me know. Otherwise, your child will be dismissed using their normal transportation arrangement.",
      es: "**El miércoles es día de salida temprana.** Si su hijo/a se irá a casa de una manera distinta a la habitual, por favor avíseme. De lo contrario, saldrá según su transporte de siempre.",
    },

    updates: [
      {
        text: {
          en: "**It's Around the World Spirit Week!** Explore the world with us — there is something to dress up for every day:",
          es: "¡Es la Semana del Espíritu «Alrededor del Mundo»! Explore el mundo con nosotros — cada día hay algo para vestirse:",
        },
        points: [
          {
            en: "**Monday, 12/7 — Flag Colors Day:** Dress in the colors of your flag. Bring your flag, wear your flag.",
            es: "**Lunes 7/12 — Día de los Colores de la Bandera:** Vestir los colores de su bandera. Traer su bandera o llevarla puesta.",
          },
          {
            en: "**Tuesday, 12/8 — Sports Day:** Wear your favorite sports gear!",
            es: "**Martes 8/12 — Día del Deporte:** ¡Llevar puesto su equipo deportivo favorito!",
          },
          {
            en: "**Wednesday, 12/9 — Traditional Dress Day:** Wear clothing from your culture and heritage.",
            es: "**Miércoles 9/12 — Día del Vestido Tradicional:** Llevar ropa de su cultura y herencia.",
          },
          {
            en: "**Thursday, 12/10 — Global Tourist Day:** Dress like a tourist.",
            es: "**Jueves 10/12 — Día del Turista Global:** Vestirse como turista.",
          },
          {
            en: "**Friday, 12/11 — Unity Day:** Wear your school colors for school pride.",
            es: "**Viernes 11/12 — Día de la Unidad:** Llevar los colores de la escuela con orgullo.",
          },
        ],
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, December 7th", es: "Lunes 7 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Flag Colors Day**",
            es: "Semana del Espíritu: **Día de los Colores de la Bandera**",
          },
        ],
      },
      {
        when: { en: "Tuesday, December 8th", es: "Martes 8 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Sports Day**",
            es: "Semana del Espíritu: **Día del Deporte**",
          },
          {
            en: "Quarter 2 Progress Reports are available",
            es: "Los informes de progreso del segundo trimestre ya están disponibles",
          },
        ],
      },
      {
        when: { en: "Wednesday, December 9th", es: "Miércoles 9 de diciembre" },
        events: [
          {
            en: "**Early Release Day**",
            es: "**Día de salida temprana**",
          },
          {
            en: "Spirit Week: **Traditional Dress Day**",
            es: "Semana del Espíritu: **Día del Vestido Tradicional**",
          },
          {
            en: "Module 2 Unit 2 Mid-Unit Assessment",
            es: "Evaluación de Mitad de Unidad del Módulo 2, Unidad 2",
          },
        ],
      },
      {
        when: { en: "Thursday, December 10th", es: "Jueves 10 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Global Tourist Day**",
            es: "Semana del Espíritu: **Día del Turista Global**",
          },
          {
            en: "PTA Meeting 5:30-6:30pm",
            es: "Reunión de la PTA de 5:30 a 6:30pm",
          },
        ],
      },
      {
        when: { en: "Friday, December 11th", es: "Viernes 11 de diciembre" },
        events: [
          {
            en: "Spirit Week: **Unity Day**",
            es: "Semana del Espíritu: **Día de la Unidad**",
          },
        ],
      },
    ],

    futureDates: [],

    reminders: [],

    birthdays: [
      {
        id: "ian",
        name: "Ian",
        date: { en: "December 9th", es: "9 de diciembre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "Students will explore how generosity can be shown through kind words, including others, helping others, caring for shared spaces, and giving their time to support the community.",
            es: "Los estudiantes explorarán cómo se puede demostrar generosidad con palabras amables, incluyendo a los demás, ayudando a otros, cuidando los espacios que compartimos y dando su tiempo para apoyar a la comunidad.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child, \u201cHow did you show generosity today?\u201d or \u201cHow did someone show generosity to you?\u201d",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a: «¿Cómo mostraste generosidad hoy?» o «¿Cómo alguien fue generoso contigo?»",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "Students are conducting research on animals by closely reading texts and websites, answering research questions with evidence, organizing information into categories, and beginning an informative writing piece about their expert animal. They will also practice identifying and using modal auxiliaries (words like *can*, *should*, and *might*).",
            es: "Los estudiantes están investigando sobre los animales: leen textos y sitios web con atención, responden preguntas de investigación con evidencia, organizan la información en categorías y comienzan un texto informativo sobre el animal del que son expertos. También practicarán identificar y usar los verbos modales (palabras como *can*, *should* y *might*).",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 12/11.",
          es: "El registro de lectura semanal se entrega el viernes 11 de diciembre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "Students are working with place value concepts by comparing and ordering multi-digit numbers, exploring numbers that are ten times as much as others, and practicing rounding multi-digit numbers.",
            es: "Los estudiantes trabajan con el valor posicional: comparan y ordenan números de varios dígitos, exploran números que son diez veces mayores que otros y practican redondear números de varios dígitos.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 12/11.",
          es: "La hoja de trabajo se entrega el viernes 11 de diciembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🌎",
        name: {
          en: "Social Studies",
          es: "Estudios Sociales",
        },
        body: [
          {
            en: "Students are learning about important groups that have influenced North Carolina and the United States, including Indigenous peoples during the Reservation Movement, Black Americans during the Civil War and Civil Rights Movement, and women during the World Wars.",
            es: "Los estudiantes aprenden sobre grupos importantes que han influido en Carolina del Norte y en los Estados Unidos, entre ellos los pueblos indígenas durante el Movimiento de Reservaciones, los afroamericanos durante la Guerra Civil y el Movimiento por los Derechos Civiles, y las mujeres durante las Guerras Mundiales.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-11",
    week: 11,
    date: "2026-12-04",
    dateRange: {
      en: "November 30 - December 4",
      es: "30 de noviembre - 4 de diciembre",
    },

    // A quiet week: one note, so it reads as a short message rather than a
    // list of one bullet.
    updatesLead: {
      en: "Not many updates this week! Please take a look at what students will be learning when we return from Thanksgiving break. I hope everyone enjoys their Thanksgiving!",
      es: "¡Esta semana no hay muchas novedades! Por favor eche un vistazo a lo que los estudiantes estarán aprendiendo cuando regresemos de las vacaciones de Acción de Gracias. ¡Espero que todos disfruten su Día de Acción de Gracias!",
    },

    updates: [],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, November 30th", es: "Lunes 30 de noviembre" },
        events: [],
      },
      {
        when: { en: "Tuesday, December 1st", es: "Martes 1 de diciembre" },
        events: [],
      },
      {
        when: { en: "Wednesday, December 2nd", es: "Miércoles 2 de diciembre" },
        events: [],
      },
      {
        when: { en: "Thursday, December 3rd", es: "Jueves 3 de diciembre" },
        events: [],
      },
      {
        when: { en: "Friday, December 4th", es: "Viernes 4 de diciembre" },
        events: [],
      },
    ],

    futureDates: [],

    reminders: [],

    birthdays: [],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students will begin learning about **generosity** and how showing kindness, sharing, and helping others can strengthen our classroom community. We will explore ways to be generous with our actions, words, and time.",
            es: "Esta semana, los estudiantes comenzarán a aprender sobre **la generosidad** y sobre cómo la amabilidad, el compartir y el ayudar a los demás fortalecen la comunidad de nuestro salón. Exploraremos maneras de ser generosos con nuestras acciones, nuestras palabras y nuestro tiempo.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child what generosity means, and have them share one way they showed kindness to someone this week. Talk about one act of generosity they can practice at home.",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a qué significa la generosidad y pídale que comparta una manera en que mostró amabilidad con alguien esta semana. Conversen sobre un acto de generosidad que pueda practicar en casa.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "Students will continue their research on animal defense mechanisms and participate in collaborative Science Talks where they will share ideas, ask questions, and support their thinking with evidence. They will also learn how to identify the main idea of a text, use key details to support their understanding, recognize modal auxiliaries in reading, and evaluate whether online sources are reliable. Students will finish the week by building vocabulary and determining the meaning of unfamiliar words related to their expert animal studies.",
            es: "Los estudiantes continuarán su investigación sobre los mecanismos de defensa de los animales y participarán en Conversaciones Científicas en grupo, donde compartirán ideas, harán preguntas y respaldarán su razonamiento con evidencia. También aprenderán a identificar la idea principal de un texto, a usar los detalles clave para apoyar su comprensión, a reconocer los verbos modales en la lectura y a evaluar si una fuente en línea es confiable. Cerrarán la semana ampliando su vocabulario y descubriendo el significado de palabras nuevas relacionadas con el animal que están estudiando como expertos.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 12/4.",
          es: "El registro de lectura semanal se entrega el viernes 4 de diciembre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "Students will strengthen their understanding of place value by comparing and ordering decimals and fractions, exploring the value of 10,000, and working with numbers within 100,000. They will investigate how the same digit can have different values depending on its place, and apply these concepts through problem-solving activities and math discussions.",
            es: "Los estudiantes fortalecerán su comprensión del valor posicional comparando y ordenando decimales y fracciones, explorando el valor de 10,000 y trabajando con números hasta 100,000. Investigarán cómo un mismo dígito puede tener distintos valores según su posición, y aplicarán estos conceptos en actividades de resolución de problemas y conversaciones matemáticas.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 12/4.",
          es: "La hoja de trabajo se entrega el viernes 4 de diciembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "Students will begin exploring how North Carolina has changed over time and examine the people and events that influenced those changes. They will learn about important contributions made during the American Revolution, including the role of women in the struggle for independence. At the end of the week, students will demonstrate their understanding through a mid-unit assessment.",
            es: "Los estudiantes comenzarán a explorar cómo ha cambiado Carolina del Norte con el tiempo y examinarán a las personas y los sucesos que influyeron en esos cambios. Aprenderán sobre aportes importantes hechos durante la Revolución Americana, incluyendo el papel de las mujeres en la lucha por la independencia. Al final de la semana, demostrarán lo aprendido con una evaluación de mitad de unidad.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-10",
    week: 10,
    date: "2026-11-20",
    dateRange: {
      en: "November 16 - November 20",
      es: "16 - 20 de noviembre",
    },

    // A quiet week: one note, so it reads as a short message rather than a
    // list of one bullet.
    updatesLead: {
      en: "No major updates this week! Keep checking in with your student about what they are learning in school, and please don't hesitate to reach out if you need anything.",
      es: "¡Esta semana no hay novedades importantes! Siga conversando con su estudiante sobre lo que está aprendiendo en la escuela y, por favor, no dude en comunicarse conmigo si necesita algo.",
    },

    updates: [],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, November 16th", es: "Lunes 16 de noviembre" },
        events: [],
      },
      {
        when: { en: "Tuesday, November 17th", es: "Martes 17 de noviembre" },
        events: [
          {
            en: "School-Wide Spelling Bee",
            es: "Concurso de deletreo de toda la escuela",
          },
        ],
      },
      {
        when: {
          en: "Wednesday, November 18th",
          es: "Miércoles 18 de noviembre",
        },
        events: [
          {
            en: "SIT Meeting at 3:30pm",
            es: "Reunión del SIT a las 3:30pm",
          },
        ],
      },
      {
        when: { en: "Thursday, November 19th", es: "Jueves 19 de noviembre" },
        events: [
          {
            en: "Chick-fil-A Night 4-7pm",
            es: "Noche de Chick-fil-A de 4 a 7pm",
          },
          {
            en: "Parent Involvement Day",
            es: "Día de Participación de los Padres",
          },
          {
            en: "Road to Homeownership Day at 5:30pm",
            es: "Día Camino a Ser Propietario de Vivienda a las 5:30pm",
          },
        ],
      },
      {
        when: { en: "Friday, November 20th", es: "Viernes 20 de noviembre" },
        events: [],
      },
    ],

    futureDates: [],

    reminders: [],

    birthdays: [],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students will continue exploring gratitude by recognizing the positive things in challenging situations, appreciating the people who help us every day, and learning how kindness and gratitude work together. Students will discuss being thankful for helpers such as bus drivers, classmates, cafeteria staff, and others whose efforts often go unnoticed. They will also explore how gratitude can help make others feel welcomed, valued, and supported.",
            es: "Esta semana, los estudiantes seguirán explorando la gratitud al reconocer lo positivo dentro de situaciones difíciles, valorar a las personas que nos ayudan cada día y aprender cómo la amabilidad y la gratitud van de la mano. Conversarán sobre agradecer a quienes nos ayudan — conductores de autobús, compañeros, personal de la cafetería y otras personas cuyo esfuerzo a menudo pasa desapercibido. También explorarán cómo la gratitud puede hacer que los demás se sientan bienvenidos, valorados y apoyados.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child, \u201cWho helped you today?\u201d or \u201cWhat is something you might take for granted that you are thankful for?\u201d Encourage them to share ways they can show appreciation to family members, friends, teachers, and community helpers through words or actions.",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a: «¿Quién te ayudó hoy?» o «¿Qué cosa que quizá das por hecho agradeces?» Anímelo/a a compartir maneras de mostrar agradecimiento a su familia, a sus amigos, a sus maestros y a quienes ayudan en la comunidad, con palabras o con acciones.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week, students will continue building their skills with informational texts as they learn how to identify supporting details, determine the main idea, summarize important information, interpret diagrams, and use context clues and affixes to understand unfamiliar vocabulary. Students will also complete a mid-unit assessment focused on animal defense mechanisms and demonstrate their understanding through reading, discussion, and written responses.",
            es: "Esta semana, los estudiantes seguirán desarrollando sus destrezas con los textos informativos mientras aprenden a identificar los detalles de apoyo, determinar la idea principal, resumir la información importante, interpretar diagramas y usar las pistas del contexto y los afijos para entender vocabulario nuevo. También completarán una evaluación de mitad de unidad sobre los mecanismos de defensa de los animales y demostrarán lo que saben a través de la lectura, la conversación y las respuestas escritas.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 11/20.",
          es: "El registro de lectura semanal se entrega el viernes 20 de noviembre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week, students will review and assess their understanding of major Unit 3 concepts before beginning Unit 4. As they start the new unit, students will explore the relationship between fractions and decimals using hundred grids, diagrams, and models. They will practice representing fractions as decimals, reading and writing decimals to the hundredths place, and reasoning about equivalent fractions and decimals through hands-on activities and mathematical discussions.",
            es: "Esta semana, los estudiantes repasarán y evaluarán lo que han aprendido de los conceptos principales de la Unidad 3 antes de comenzar la Unidad 4. Al empezar la nueva unidad, explorarán la relación entre las fracciones y los decimales usando cuadrículas de cien, diagramas y modelos. Practicarán representar fracciones como decimales, leer y escribir decimales hasta los centésimos, y razonar sobre fracciones y decimales equivalentes mediante actividades prácticas y conversaciones matemáticas.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 11/20.",
          es: "La hoja de trabajo se entrega el viernes 20 de noviembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "This week, students are continuing their study of energy and light by exploring how different forms of energy — including light, sound, heat, and electricity — cause motion and create change. Through hands-on investigations, students will discover how light travels and interacts with objects through reflection and refraction. 🔦✨",
            es: "Esta semana, los estudiantes continúan su estudio de la energía y la luz explorando cómo las distintas formas de energía — luz, sonido, calor y electricidad — producen movimiento y generan cambios. Con investigaciones prácticas, descubrirán cómo viaja la luz y cómo interactúa con los objetos mediante la reflexión y la refracción. 🔦✨",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-9",
    week: 9,
    date: "2026-11-13",
    dateRange: {
      en: "November 9 - November 13",
      es: "9 - 13 de noviembre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Spelling Bee Winner:** Congratulations to Shanvi B. in Ms. Gelfand's class for winning our classroom Spelling Bee! Shanvi will go on to compete in the grade-level spelling bee on **November 17th.**",
          es: "**Ganadora del concurso de deletreo:** ¡Felicidades a Shanvi B., de la clase de Ms. Gelfand, por ganar el concurso de deletreo de nuestro salón! Shanvi pasará a competir en el concurso de deletreo de todo el grado el **17 de noviembre.**",
        },
      },
      {
        text: {
          en: "**MVPa Testing:** Great job getting through all of the MVPa testing this past week! Students did so well simulating the EOGs, and their hard work will help Mrs. Phoso and me build targeted small-group plans to extend their knowledge and maximize their growth this year!",
          es: "**Pruebas MVPa:** ¡Excelente trabajo con todas las pruebas MVPa de la semana pasada! Los estudiantes simularon los exámenes EOG estupendamente, y su esfuerzo nos ayudará a Mrs. Phoso y a mí a formar grupos pequeños bien enfocados para ampliar sus conocimientos y aprovechar al máximo su crecimiento este año.",
        },
      },
      {
        text: {
          en: "**Layers for the Cold:** As it gets colder, please be sure students wear layers to school. We will still be going outside for recess as the temperature drops, and we don't want anyone to be cold. Classrooms also vary in temperature, so layers always help.",
          es: "**Ropa en capas para el frío:** Como está haciendo más frío, por favor asegúrese de que su hijo/a venga a la escuela con varias capas de ropa. Seguiremos saliendo al recreo aunque baje la temperatura, y no queremos que nadie pase frío. Los salones también varían de temperatura, así que la ropa en capas siempre ayuda.",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, November 9th", es: "Lunes 9 de noviembre" },
        events: [],
      },
      {
        when: { en: "Tuesday, November 10th", es: "Martes 10 de noviembre" },
        events: [],
      },
      {
        when: {
          en: "Wednesday, November 11th",
          es: "Miércoles 11 de noviembre",
        },
        events: [
          {
            en: "**Veterans Day** — No school",
            es: "**Día de los Veteranos** — No hay clases",
          },
        ],
      },
      {
        when: { en: "Thursday, November 12th", es: "Jueves 12 de noviembre" },
        events: [
          {
            en: "PTA Meeting 5:30-6:30pm",
            es: "Reunión de la PTA de 5:30 a 6:30pm",
          },
        ],
      },
      {
        when: { en: "Friday, November 13th", es: "Viernes 13 de noviembre" },
        events: [
          {
            en: "Report cards available on Infinite Campus",
            es: "Las boletas de calificaciones estarán disponibles en Infinite Campus",
          },
        ],
      },
    ],

    futureDates: [
      {
        en: "**Tuesday, 11/17** — School-Wide Spelling Bee",
        es: "**Martes 17/11** — Concurso de deletreo de toda la escuela",
      },
      {
        en: "**Wednesday, 11/18** — SIT Meeting at 3:30pm",
        es: "**Miércoles 18/11** — Reunión del SIT a las 3:30pm",
      },
      {
        en: "**Thursday, 11/19** — Chick-fil-A Night 4-7pm",
        es: "**Jueves 19/11** — Noche de Chick-fil-A de 4 a 7pm",
      },
      {
        en: "**Thursday, 11/19** — Parent Involvement Day",
        es: "**Jueves 19/11** — Día de Participación de los Padres",
      },
      {
        en: "**Thursday, 11/19** — Road to Homeownership Day at 5:30pm",
        es: "**Jueves 19/11** — Día Camino a Ser Propietario de Vivienda a las 5:30pm",
      },
      {
        en: "**Friday, 11/20** — Class Awards",
        es: "**Viernes 20/11** — Premios del salón",
      },
    ],

    reminders: [],

    birthdays: [
      {
        id: "ethan-s",
        name: "Ethan S.",
        date: { en: "November 9th", es: "9 de noviembre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week in SEL, students are exploring the word of the month: **gratitude.** Through discussions and real-life scenarios, students are learning what gratitude looks, sounds, and feels like, how to recognize kindness from others, and how to focus on the positive even when things do not go as planned. Students are practicing noticing acts of kindness, expressing appreciation, and reflecting on the impact gratitude has on themselves and others.",
            es: "Esta semana en Aprendizaje Socioemocional, los estudiantes exploran la palabra del mes: **la gratitud.** Con conversaciones y situaciones de la vida real, aprenden cómo se ve, cómo suena y cómo se siente la gratitud, cómo reconocer la amabilidad de los demás y cómo enfocarse en lo positivo aun cuando las cosas no salen como esperaban. Están practicando notar los actos de amabilidad, expresar agradecimiento y reflexionar sobre el efecto que la gratitud tiene en ellos mismos y en los demás.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child to share one person or event they were grateful for each day, and why. Encourage them to show gratitude at home by saying thank you, writing a note, or helping someone in a small way.",
            es: "**Continúe la conversación en casa:** Pídale a su hijo/a que le cuente cada día una persona o un momento por el que estuvo agradecido/a, y por qué. Anímelo/a a mostrar gratitud en casa dando las gracias, escribiendo una nota o ayudando a alguien con algo pequeño.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week in Reading, students are continuing **Module 2: Animal Defense Mechanisms.** They will practice identifying the main idea of a text, explaining how key details support that main idea, and closely reading informational texts about how animals protect themselves from predators. Students will also build academic vocabulary and strengthen their skills in paraphrasing and citing evidence from the text.",
            es: "Esta semana en Lectura, los estudiantes continúan con el **Módulo 2: Mecanismos de defensa de los animales.** Practicarán identificar la idea principal de un texto, explicar cómo los detalles clave apoyan esa idea principal y leer con atención textos informativos sobre cómo los animales se protegen de los depredadores. También ampliarán su vocabulario académico y fortalecerán sus destrezas para parafrasear y citar evidencia del texto.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 11/13.",
          es: "El registro de lectura semanal se entrega el viernes 13 de noviembre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week in math, students are working with fractions and decimals, including using equivalent fractions to add tenths and hundredths and finding missing values in equations. Students will also practice solving and interpreting multi-step word problems, using problem-solving strategies to explain their mathematical thinking and justify their answers.",
            es: "Esta semana en matemáticas, los estudiantes trabajan con fracciones y decimales, incluyendo el uso de fracciones equivalentes para sumar décimos y centésimos y la búsqueda de valores que faltan en las ecuaciones. También practicarán resolver e interpretar problemas de varios pasos, usando estrategias de resolución para explicar su razonamiento matemático y justificar sus respuestas.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 11/13.",
          es: "La hoja de trabajo se entrega el viernes 13 de noviembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "This week, students are continuing their study of energy and light by exploring how different forms of energy — including light, sound, heat, and electricity — cause motion and create change. Through hands-on investigations, students will discover how light travels and interacts with objects through reflection and refraction. 🔦✨",
            es: "Esta semana, los estudiantes continúan su estudio de la energía y la luz explorando cómo las distintas formas de energía — luz, sonido, calor y electricidad — producen movimiento y generan cambios. Con investigaciones prácticas, descubrirán cómo viaja la luz y cómo interactúa con los objetos mediante la reflexión y la refracción. 🔦✨",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-8",
    week: 8,
    date: "2026-11-06",
    dateRange: {
      en: "November 2 - November 6",
      es: "2 - 6 de noviembre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Parent-Teacher Conferences:** **Monday, 11/2** is the last conference day that Mrs. Phoso and I will be holding. If you have not yet signed up, please claim a slot by **7:00 AM Monday morning.** If you have not signed up by then, Mrs. Phoso and I will reach out by phone to complete our conference.",
          es: "**Conferencias de padres y maestros:** El **lunes 2/11** es el último día de conferencias que ofreceremos Mrs. Phoso y yo. Si todavía no se ha inscrito, por favor reserve un horario antes de las **7:00 AM del lunes.** Si no se ha inscrito para entonces, Mrs. Phoso y yo nos comunicaremos por teléfono para realizar la conferencia.",
        },
        points: [
          {
            en: "Please [sign up here](https://calendar.app.google/5qrg85PPa6i1RzMK7) for a 15-minute conference. If none of the available time slots work for you, please message me and we will make something work!",
            es: "Por favor [inscríbase aquí](https://calendar.app.google/5qrg85PPa6i1RzMK7) para una conferencia de 15 minutos. Si ninguno de los horarios disponibles le funciona, envíeme un mensaje y encontraremos la manera de acomodarlo.",
          },
        ],
      },
      {
        text: {
          en: "**MVPa Testing:** MVPa testing will take place **Wednesday, 11/4** and **Friday, 11/6.** These tests simulate the EOGs. Students should arrive with enough time to eat breakfast and use the bathroom before we begin testing at about **8:15 AM.** Students will show what they know, which helps teachers guide our instruction moving forward. Please encourage your child to do the best they can — they have learned so much this year and we want them to show it!",
          es: "**Pruebas MVPa:** Las pruebas MVPa serán el **miércoles 4/11** y el **viernes 6/11.** Estas pruebas simulan los exámenes EOG. Los estudiantes deben llegar con tiempo suficiente para desayunar e ir al baño antes de comenzar, alrededor de las **8:15 AM.** Los estudiantes mostrarán lo que saben, lo cual nos ayuda a las maestras a guiar la enseñanza de aquí en adelante. Por favor anime a su hijo/a a dar lo mejor de sí — ¡han aprendido muchísimo este año y queremos que lo demuestren!",
        },
      },
      {
        text: {
          en: "**Class Spelling Bee:** **Thursday, 11/5** is our class spelling bee! Flyers went home last week along with a practice list. Students across grades 3-5 will be competing. Our class winner will go on to compete against the winners of the other 4th grade classes, and the 4th grade winner will move on to compete against the winners of 3rd and 5th grade.",
          es: "**Concurso de deletreo del salón:** ¡El **jueves 5/11** es nuestro concurso de deletreo! La semana pasada se enviaron a casa los volantes junto con una lista de práctica. Participarán estudiantes de 3º a 5º grado. El ganador de nuestro salón competirá contra los ganadores de los otros salones de 4º grado, y el ganador de 4º grado competirá contra los ganadores de 3º y 5º grado.",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, November 2nd", es: "Lunes 2 de noviembre" },
        events: [
          {
            en: "Teacher Workday — No school for students",
            es: "Día de trabajo docente — No hay clases para los estudiantes",
          },
        ],
      },
      {
        when: { en: "Tuesday, November 3rd", es: "Martes 3 de noviembre" },
        events: [
          {
            en: "Teacher Workday — No school for students",
            es: "Día de trabajo docente — No hay clases para los estudiantes",
          },
        ],
      },
      {
        when: { en: "Wednesday, November 4th", es: "Miércoles 4 de noviembre" },
        events: [
          { en: "Reading MVPa Test", es: "Prueba MVPa de Lectura" },
        ],
      },
      {
        when: { en: "Thursday, November 5th", es: "Jueves 5 de noviembre" },
        events: [
          {
            en: "Class Spelling Bee 🐝",
            es: "Concurso de deletreo del salón 🐝",
          },
          {
            en: "Second Harvest Food Bank 5-6pm",
            es: "Banco de alimentos Second Harvest de 5 a 6pm",
          },
        ],
      },
      {
        when: { en: "Friday, November 6th", es: "Viernes 6 de noviembre" },
        events: [
          { en: "Math MVPa Test", es: "Prueba MVPa de Matemáticas" },
        ],
      },
    ],

    futureDates: [
      {
        en: "**Wednesday, 11/11** — No school",
        es: "**Miércoles 11/11** — No hay clases",
      },
      {
        en: "**Thursday, 11/12** — PTA Meeting 5:30-6:30pm",
        es: "**Jueves 12/11** — Reunión de la PTA de 5:30 a 6:30pm",
      },
      {
        en: "**Friday, 11/13** — Report cards visible in Infinite Campus",
        es: "**Viernes 13/11** — Las boletas de calificaciones estarán disponibles en Infinite Campus",
      },
    ],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Popcorn Sales!** 🚀 Share this link with anyone who loves a good snack. The top-selling classroom will earn a pizza party!\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**¡Venta de palomitas de GVSA!** 🚀 Comparta este enlace con cualquier persona a la que le guste un buen bocadillo. ¡El salón con más ventas ganará una fiesta de pizza!\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [
      {
        id: "brittany",
        name: "Brittany",
        date: { en: "November 1st", es: "1 de noviembre" },
      },
      {
        id: "maleeya",
        name: "Maleeya",
        date: { en: "November 2nd", es: "2 de noviembre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "In our upcoming SEL lessons, students will be learning about integrity and what it means to do the right thing, even when no one is watching. They will explore how honesty, responsibility, and making positive choices help build trust and strong relationships.",
            es: "En nuestras próximas lecciones de Aprendizaje Socioemocional, los estudiantes aprenderán sobre la integridad y lo que significa hacer lo correcto, incluso cuando nadie está mirando. Explorarán cómo la honestidad, la responsabilidad y las buenas decisiones ayudan a construir confianza y relaciones sólidas.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child what integrity means to them, and discuss ways they can show integrity in everyday situations. Working together, we can help students develop strong character both in and out of the classroom! 💙",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a qué significa la integridad para él o ella, y conversen sobre cómo puede demostrarla en situaciones cotidianas. ¡Trabajando juntos podemos ayudar a los estudiantes a formar un carácter fuerte dentro y fuera del salón! 💙",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week we are beginning **Module 2: Animal Defense Mechanisms!** Students will explore the fascinating ways animals protect themselves from predators while practicing important reading and research skills. We will learn how to make and support inferences using information from texts and images, build academic vocabulary, and begin researching animal defenses. Ask your child to share an interesting animal defense mechanism they discovered and what clues helped them learn about it! 📚✨",
            es: "¡Esta semana comenzamos el **Módulo 2: Mecanismos de defensa de los animales!** Los estudiantes explorarán las formas fascinantes en que los animales se protegen de los depredadores mientras practican importantes destrezas de lectura e investigación. Aprenderán a hacer inferencias y a respaldarlas con información de los textos y las imágenes, ampliarán su vocabulario académico y comenzarán a investigar las defensas de los animales. ¡Pídale a su hijo/a que le cuente algún mecanismo de defensa interesante que haya descubierto y qué pistas lo ayudaron a aprenderlo! 📚✨",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 11/6. Only 2 nights are due.",
          es: "El registro de lectura semanal se entrega el viernes 6 de noviembre. Solo se requieren 2 noches.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week in math, students will build on their understanding of fractions by using equivalent fractions to add tenths and hundredths. Through visual models, number lines, and problem-solving activities, students will learn how to find sums up to 1 and explain their mathematical reasoning. Encourage your child to share how equivalent fractions can make addition easier, and to explain the strategies they used in class! 🔢✨",
            es: "Esta semana en matemáticas, los estudiantes profundizarán su comprensión de las fracciones usando fracciones equivalentes para sumar décimos y centésimos. Con modelos visuales, rectas numéricas y actividades de resolución de problemas, aprenderán a hallar sumas hasta 1 y a explicar su razonamiento matemático. ¡Anime a su hijo/a a contarle cómo las fracciones equivalentes facilitan la suma y a explicarle las estrategias que usó en clase! 🔢✨",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 11/6.",
          es: "La hoja de trabajo se entrega el viernes 6 de noviembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "This week, students are beginning an exciting science unit focused on energy and light. Throughout the unit, they will investigate different forms of energy — including light, sound, heat, and electricity — and explore how energy causes motion and creates change. Students will also conduct hands-on investigations to learn how light travels, reflects, refracts, and interacts with objects. Ask your child what type of energy they see or use most often in their daily lives, and what they are curious to learn about energy and light! 🔦✨",
            es: "Esta semana, los estudiantes comienzan una emocionante unidad de ciencias sobre la energía y la luz. A lo largo de la unidad investigarán distintas formas de energía — luz, sonido, calor y electricidad — y explorarán cómo la energía produce movimiento y genera cambios. También harán investigaciones prácticas para aprender cómo viaja la luz, cómo se refleja, cómo se refracta y cómo interactúa con los objetos. ¡Pregúntele a su hijo/a qué tipo de energía ve o usa más en su vida diaria y qué le da curiosidad aprender sobre la energía y la luz! 🔦✨",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-7",
    week: 7,
    date: "2026-10-30",
    dateRange: {
      en: "October 26 - October 30",
      es: "26 - 30 de octubre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Parent-Teacher Conferences:** Please [sign up here](https://calendar.app.google/5qrg85PPa6i1RzMK7) for a 15-minute conference with Mrs. Phoso and me — one conference total for both of us. If none of the available time slots work for you, please message me and we will make something work!",
          es: "**Conferencias de padres y maestros:** Por favor [inscríbase aquí](https://calendar.app.google/5qrg85PPa6i1RzMK7) para una conferencia de 15 minutos con Mrs. Phoso y conmigo — una sola conferencia con las dos. Si ninguno de los horarios disponibles le funciona, envíeme un mensaje y encontraremos la manera de acomodarlo.",
        },
      },
      {
        text: {
          en: "**ALL Block Assignments:** Please check in with your student to see how they are progressing with completing ALL Block assignments in class. You can log in to Google Classroom through ClassLink and see what they have submitted over the last few weeks.",
          es: "**Tareas de ALL Block:** Por favor pregúntele a su estudiante cómo va con las tareas de ALL Block en clase. Puede iniciar sesión en Google Classroom desde ClassLink y ver lo que ha entregado en las últimas semanas.",
        },
      },
      {
        text: {
          en: "**Jackets for Recess:** As it gets colder, please make sure students are bringing sweatshirts and jackets to school. We will continue to go outside for recess and we want everyone to stay warm.",
          es: "**Abrigos para el recreo:** Como está haciendo más frío, por favor asegúrese de que su hijo/a traiga sudadera y chaqueta a la escuela. Seguiremos saliendo al recreo y queremos que todos estén abrigados.",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, October 26th", es: "Lunes 26 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Silly Socks",
            es: "**Spirit Wear:** Calcetines divertidos",
          },
        ],
      },
      {
        when: { en: "Tuesday, October 27th", es: "Martes 27 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Beetlejuice Stripes",
            es: "**Spirit Wear:** Rayas estilo Beetlejuice",
          },
        ],
      },
      {
        when: { en: "Wednesday, October 28th", es: "Miércoles 28 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Pink for Breast Cancer Awareness",
            es: "**Spirit Wear:** Rosa por la concientización sobre el cáncer de seno",
          },
          {
            en: "PBIS Celebration during Specials\nStudents who primarily earned 3s each day in their agendas and have not received an office referral will be eligible to attend.",
            es: "Celebración PBIS durante Specials\nPodrán asistir los estudiantes que hayan obtenido principalmente 3 cada día en su agenda y no hayan recibido una referencia a la oficina.",
          },
        ],
      },
      {
        when: { en: "Thursday, October 29th", es: "Jueves 29 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Thriller Day",
            es: "**Spirit Wear:** Día de Thriller",
          },
          {
            en: "4th grade Reach to Achieve retests. If your child is required to retest, they will receive a paper home on Monday.",
            es: "Reexámenes de Reach to Achieve de 4º grado. Si su hijo/a debe presentarlo, recibirá un aviso en papel el lunes.",
          },
        ],
      },
      {
        when: { en: "Friday, October 30th", es: "Viernes 30 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Favorite Fall Shirt or Colors of Fall",
            es: "**Spirit Wear:** Camisa favorita de otoño o colores otoñales",
          },
          {
            en: "Last day of Quarter 1",
            es: "Último día del primer trimestre",
          },
        ],
      },
    ],

    futureDates: [],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Popcorn Sales!** 🚀 Share this link with anyone who loves a good snack. The top-selling classroom will earn a pizza party!\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**¡Venta de palomitas de GVSA!** 🚀 Comparta este enlace con cualquier persona a la que le guste un buen bocadillo. ¡El salón con más ventas ganará una fiesta de pizza!\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week in SEL, students will explore what it means to show respect in their daily interactions. They will learn how to disagree respectfully, practice giving sincere apologies, discuss ways to be an upstander when they see disrespect, and explore the qualities of respectful leadership. Students will also reflect on their growth and celebrate the positive choices they have made throughout the month.",
            es: "Esta semana en Aprendizaje Socioemocional, los estudiantes explorarán qué significa mostrar respeto en sus interacciones diarias. Aprenderán a estar en desacuerdo de manera respetuosa, practicarán pedir disculpas sinceras, conversarán sobre cómo dar la cara cuando ven una falta de respeto y explorarán las cualidades de un liderazgo respetuoso. También reflexionarán sobre su crecimiento y celebrarán las buenas decisiones que han tomado durante el mes.",
          },
          {
            en: "**Continue the Conversation at Home:** Throughout the week, look for opportunities to use respectful communication at home. Practice using \u201cI\u201d statements, giving sincere apologies when needed, and encouraging family members with kind and respectful words.",
            es: "**Continúe la conversación en casa:** Durante la semana, busque oportunidades para practicar una comunicación respetuosa en casa. Practiquen usar frases con «yo», pedir disculpas sinceras cuando haga falta y animar a los demás con palabras amables y respetuosas.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week in ELA, students will prepare for and complete their Unit 3 performance task by presenting their original poems. They will practice speaking clearly and confidently, explain the inspiration behind their writing, give and receive peer feedback, and reflect on their growth as presenters. Through these poetry presentations, students will strengthen their speaking and listening skills while celebrating their creativity and hard work.",
            es: "Esta semana en Lengua y Literatura, los estudiantes se prepararán para su tarea de desempeño de la Unidad 3 y la completarán presentando sus poemas originales. Practicarán hablar con claridad y seguridad, explicarán qué inspiró su escritura, darán y recibirán comentarios de sus compañeros y reflexionarán sobre su crecimiento como presentadores. Con estas presentaciones de poesía, fortalecerán sus destrezas de expresión oral y escucha mientras celebran su creatividad y su esfuerzo.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 10/30.",
          es: "El registro de lectura semanal se entrega el viernes 30 de octubre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week in math, students will build their understanding of fractions by adding and subtracting fractions and mixed numbers with the same denominator. They will practice decomposing whole numbers, using equivalent fractions, and exploring multiple strategies to solve problems. Students will explain their mathematical thinking, compare different solution methods, and apply their fraction skills to real-world word problems.",
            es: "Esta semana en matemáticas, los estudiantes profundizarán su comprensión de las fracciones sumando y restando fracciones y números mixtos con el mismo denominador. Practicarán descomponer números enteros, usar fracciones equivalentes y explorar varias estrategias para resolver problemas. Explicarán su razonamiento matemático, compararán distintos métodos de solución y aplicarán sus destrezas con fracciones a problemas de la vida real.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 10/30.",
          es: "La hoja de trabajo se entrega el viernes 30 de octubre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "This week in science, students will investigate forces and interactions by exploring electricity and magnetism. They will conduct hands-on investigations to discover how electrically charged objects can push or pull other objects without touching them, compare the properties of magnets and electric charges, and use evidence from texts and experiments to explain their observations. Students will conclude the unit by creating models that demonstrate their understanding of forces and interactions and completing an end-of-unit assessment to showcase their learning.",
            es: "Esta semana en ciencias, los estudiantes investigarán las fuerzas y las interacciones explorando la electricidad y el magnetismo. Harán investigaciones prácticas para descubrir cómo los objetos con carga eléctrica pueden empujar o atraer otros objetos sin tocarlos, compararán las propiedades de los imanes y de las cargas eléctricas, y usarán evidencia de textos y experimentos para explicar lo que observan. Cerrarán la unidad creando modelos que demuestren lo que entienden sobre las fuerzas y las interacciones, y tomando una evaluación de fin de unidad para mostrar lo aprendido.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-6",
    week: 6,
    date: "2026-10-23",
    dateRange: {
      en: "October 19 - October 23",
      es: "19 - 23 de octubre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Parent-Teacher Conferences:** Please [sign up here](https://calendar.app.google/5qrg85PPa6i1RzMK7) for a 15-minute conference with Mrs. Phoso and me — one conference total for both of us. If none of the available time slots work for you, please message me and we will make something work!",
          es: "**Conferencias de padres y maestros:** Por favor [inscríbase aquí](https://calendar.app.google/5qrg85PPa6i1RzMK7) para una conferencia de 15 minutos con Mrs. Phoso y conmigo — una sola conferencia con las dos. Si ninguno de los horarios disponibles le funciona, envíeme un mensaje y encontraremos la manera de acomodarlo.",
        },
        points: [
          {
            en: "🌐 **Spanish Interpreter Info:** The time block on **Monday, November 2nd between 9:00 AM and 11:45 AM** is strictly reserved for families who require Spanish interpretation. If you do not require a Spanish interpreter, please do not sign up during this block. Any bookings in this timeframe made by families who do not need an interpreter will be canceled, and you will be asked to reschedule for another available time.",
            es: "🌐 **Información sobre intérprete de español:** El bloque del **lunes 2 de noviembre, de 9:00 AM a 11:45 AM** está reservado exclusivamente para las familias que necesitan interpretación en español. Si usted no necesita intérprete, por favor no se inscriba en ese bloque. Las citas hechas en ese horario por familias que no necesitan intérprete serán canceladas y se les pedirá que elijan otro horario disponible.",
          },
          {
            en: "💻 **Meeting Location:** All conferences will be held virtually via Google Meet. The meeting link will be emailed to you prior to our scheduled time.",
            es: "💻 **Lugar de la reunión:** Todas las conferencias serán virtuales por Google Meet. El enlace se le enviará por correo electrónico antes de la hora acordada.",
          },
        ],
        close: {
          en: "We look forward to speaking with you!",
          es: "¡Esperamos conversar con usted!",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, October 19th", es: "Lunes 19 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Camo Day",
            es: "**Spirit Wear:** Día de camuflaje",
          },
        ],
      },
      {
        when: { en: "Tuesday, October 20th", es: "Martes 20 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Black & Orange Day",
            es: "**Spirit Wear:** Día de negro y naranja",
          },
          {
            en: "Book Fair Family Night 4-6pm",
            es: "Noche Familiar de la Feria del Libro de 4 a 6pm",
          },
        ],
      },
      {
        when: { en: "Wednesday, October 21st", es: "Miércoles 21 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Breast Cancer Awareness — wear pink",
            es: "**Spirit Wear:** Concientización sobre el cáncer de seno — vestir de rosa",
          },
          {
            en: "SIT Meeting on Teams 4pm",
            es: "Reunión del SIT por Teams a las 4pm",
          },
          {
            en: "Book Fair for Mrs. Phoso's class",
            es: "Feria del Libro para la clase de Mrs. Phoso",
          },
        ],
      },
      {
        when: { en: "Thursday, October 22nd", es: "Jueves 22 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** Scarecrow Day 🧹",
            es: "**Spirit Wear:** Día del espantapájaros 🧹",
          },
          {
            en: "Book Fair for Ms. Gelfand's class",
            es: "Feria del Libro para la clase de Ms. Gelfand",
          },
        ],
      },
      {
        when: { en: "Friday, October 23rd", es: "Viernes 23 de octubre" },
        events: [
          {
            en: "**Spirit Wear:** 📖 Book Character Day",
            es: "**Spirit Wear:** 📖 Día de personajes de libros",
          },
          {
            en: "PTA Trunk or Treat 4-5pm and PTA Fall Festival 4-6:30pm",
            es: "Trunk or Treat de la PTA de 4 a 5pm y Festival de Otoño de la PTA de 4 a 6:30pm",
          },
        ],
      },
    ],

    futureDates: [
      {
        en: "**Wednesday, 10/28** — PBIS Glowstick Celebration during Specials",
        es: "**Miércoles 28/10** — Celebración PBIS con barras luminosas durante Specials",
      },
      {
        en: "**Thursday, 10/29** — RTA Testing",
        es: "**Jueves 29/10** — Pruebas de RTA",
      },
      {
        en: "**Friday, 10/30** — Last day of Quarter 1",
        es: "**Viernes 30/10** — Último día del primer trimestre",
      },
    ],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Popcorn Sales!** 🚀 Share this link with anyone who loves a good snack. The top-selling classroom will earn a pizza party!\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**¡Venta de palomitas de GVSA!** 🚀 Comparta este enlace con cualquier persona a la que le guste un buen bocadillo. ¡El salón con más ventas ganará una fiesta de pizza!\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [
      {
        id: "dallas",
        name: "Dallas",
        date: { en: "October 19th", es: "19 de octubre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students are exploring respect, stewardship, and responsibility across our shared spaces, digital lives, and school community. They are learning how to care for shared property and environments, practice safe and kind digital citizenship using the **THINK** filter, and express gratitude for school support staff.",
            es: "Esta semana, los estudiantes exploran el respeto, el cuidado y la responsabilidad en nuestros espacios compartidos, en la vida digital y en la comunidad escolar. Aprenden a cuidar la propiedad y los espacios que compartimos, a practicar una ciudadanía digital segura y amable usando el filtro **THINK**, y a mostrar gratitud por el personal de apoyo de la escuela.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child what it means to be a good steward of shared family spaces, and talk through how taking care of their surroundings shows respect for others. You can also practice the **THINK** filter together — *Is it True, Helpful, Inspiring, Necessary, Kind?* — when using digital devices, and encourage them to show appreciation for the people who help support your local community.",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a qué significa cuidar bien los espacios que comparte la familia, y conversen sobre cómo cuidar su entorno demuestra respeto por los demás. También pueden practicar juntos el filtro **THINK** — *¿Es Verdadero, Útil, Inspirador, Necesario y Amable?* — al usar los dispositivos digitales, y anímelo/a a mostrar agradecimiento por las personas que apoyan a su comunidad.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week in ELA, students are putting the finishing touches on their poetry presentations by writing a proof paragraph and conclusion to explain what inspired their poems. They will revise and edit their work using linking words, precise vocabulary, and descriptive details. To wrap up Unit 3, students will select visuals to support their ideas and demonstrate their reading fluency by reading a new poem aloud.",
            es: "Esta semana en Lengua y Literatura, los estudiantes dan los toques finales a sus presentaciones de poesía escribiendo un párrafo de evidencia y una conclusión para explicar qué inspiró sus poemas. Revisarán y corregirán su trabajo usando palabras de enlace, vocabulario preciso y detalles descriptivos. Para cerrar la Unidad 3, elegirán imágenes que apoyen sus ideas y demostrarán su fluidez leyendo un poema nuevo en voz alta.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 10/23.",
          es: "El registro de lectura semanal se entrega el viernes 23 de octubre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week in math, students are learning how to solve word problems involving fractions of a set using diagrams, equations, and visual models. Later in the week, they will explore decomposing fractions into sums of smaller fractions and practice representing these fraction sums using number lines.",
            es: "Esta semana en matemáticas, los estudiantes aprenden a resolver problemas con fracciones de un conjunto usando diagramas, ecuaciones y modelos visuales. Más adelante en la semana, explorarán cómo descomponer fracciones en sumas de fracciones más pequeñas y practicarán representar esas sumas en la recta numérica.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 10/23.",
          es: "La hoja de trabajo se entrega el viernes 23 de octubre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "This week in science, students are investigating forces and interactions by exploring how magnets attract, repel, and interact with objects without touching them. Towards the end of the week, they will transition into studying static electricity to learn how objects become electrically charged and interact from a distance.",
            es: "Esta semana en ciencias, los estudiantes investigan las fuerzas y las interacciones explorando cómo los imanes atraen, repelen e interactúan con los objetos sin tocarlos. Hacia el final de la semana, pasarán a estudiar la electricidad estática para aprender cómo los objetos se cargan eléctricamente e interactúan a distancia.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-5",
    week: 5,
    date: "2026-10-16",
    dateRange: {
      en: "October 12 - October 16",
      es: "12 - 16 de octubre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Parent-Teacher Conferences** are coming up soon! Please be on the lookout for a sign-up sheet from Mrs. Phoso and me for our joint conference. If you have a tight schedule and need a specific day or time, please reach out to us and we will make sure we can accommodate you.",
          es: "**¡Las conferencias de padres y maestros** se acercan! Esté atento/a a la hoja de inscripción que enviaremos Mrs. Phoso y yo para nuestra conferencia conjunta. Si su horario es muy ajustado y necesita un día o una hora en particular, comuníquese con nosotras y nos aseguraremos de acomodarlo.",
        },
      },
      {
        text: {
          en: "**Google Classroom:** We use Google Classroom for ALL Block and Social Studies to track upcoming and finished work. Tasks are done at school, but parents can log in at home to check progress. New ALL Block work posts every **Monday at 7:30 AM** and counts toward grades and Fun Friday eligibility. Review the **Quick Links** videos in Google Classroom if needed.",
          es: "**Google Classroom:** Usamos Google Classroom para ALL Block y Estudios Sociales, para seguir el trabajo pendiente y el terminado. Las tareas se hacen en la escuela, pero los padres pueden iniciar sesión en casa para ver el progreso. El nuevo trabajo de ALL Block se publica cada **lunes a las 7:30 AM** y cuenta para las calificaciones y para participar en Fun Friday. Repase los videos de **Quick Links** en Google Classroom si lo necesita.",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, October 12th", es: "Lunes 12 de octubre" },
        events: [],
      },
      {
        when: { en: "Tuesday, October 13th", es: "Martes 13 de octubre" },
        events: [
          {
            en: "Local author Erika Ferrari Lopez visits 4th grade",
            es: "La autora local Erika Ferrari Lopez visita 4º grado",
          },
        ],
      },
      {
        when: { en: "Wednesday, October 14th", es: "Miércoles 14 de octubre" },
        events: [
          {
            en: "**Early Release Day** — scholars are dismissed at 12pm. Please let your child's homeroom teacher know if they will be going home a different way than usual that day.",
            es: "**Día de salida temprana** — los estudiantes salen a las 12pm. Por favor avise a la maestra del salón si su hijo/a se irá a casa de una manera distinta a la habitual ese día.",
          },
        ],
      },
      {
        when: { en: "Thursday, October 15th", es: "Jueves 15 de octubre" },
        events: [
          {
            en: "**Cowboy/Vaquero Western Day** — students are invited to wear their favorite Cowboy/Vaquero or Western-inspired gear.",
            es: "**Día Vaquero / Western** — los estudiantes pueden venir con su ropa favorita de vaquero o de estilo western.",
          },
          {
            en: "PTA Meeting 5:30-6:30pm — Muffins with Moms",
            es: "Reunión de la PTA de 5:30 a 6:30pm — Muffins con Mamá",
          },
        ],
      },
      {
        when: { en: "Friday, October 16th", es: "Viernes 16 de octubre" },
        events: [
          {
            en: "**Bright Colors Day** — students are invited to wear bright, festive colors as we continue celebrating Hispanic heritage and learn about Día de los Muertos and its cultural traditions.",
            es: "**Día de Colores Brillantes** — los estudiantes pueden vestir colores brillantes y festivos mientras seguimos celebrando la herencia hispana y aprendemos sobre el Día de los Muertos y sus tradiciones culturales.",
          },
        ],
      },
    ],

    futureDates: [
      {
        en: "**Tuesday, 10/20** — Book Fair Family Night 4-6pm",
        es: "**Martes 20/10** — Noche Familiar de la Feria del Libro de 4 a 6pm",
      },
      {
        en: "**Wednesday, 10/21** — SIT Meeting on Teams 4pm",
        es: "**Miércoles 21/10** — Reunión del SIT por Teams a las 4pm",
      },
      {
        en: "**Wednesday, 10/21** — Book Fair for Mrs. Phoso's class",
        es: "**Miércoles 21/10** — Feria del Libro para la clase de Mrs. Phoso",
      },
      {
        en: "**Thursday, 10/22** — Book Fair for Ms. Gelfand's class",
        es: "**Jueves 22/10** — Feria del Libro para la clase de Ms. Gelfand",
      },
      {
        en: "**Friday, 10/23** — PTA Trunk or Treat 4-5pm and PTA Fall Festival 4-6:30pm",
        es: "**Viernes 23/10** — Trunk or Treat de la PTA de 4 a 5pm y Festival de Otoño de la PTA de 4 a 6:30pm",
      },
      {
        en: "**Friday, 10/30** — Last day of Quarter 1",
        es: "**Viernes 30/10** — Último día del primer trimestre",
      },
    ],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Popcorn Sales!** 🚀 Share this link with anyone who loves a good snack. The top-selling classroom will earn a pizza party!\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**¡Venta de palomitas de GVSA!** 🚀 Comparta este enlace con cualquier persona a la que le guste un buen bocadillo. ¡El salón con más ventas ganará una fiesta de pizza!\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [
      {
        id: "ariel",
        name: "Ariel",
        date: { en: "October 11th", es: "11 de octubre" },
      },
      {
        id: "nolan",
        name: "Nolan",
        date: { en: "October 14th", es: "14 de octubre" },
      },
      {
        id: "blake",
        name: "Blake",
        date: { en: "October 15th", es: "15 de octubre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students are exploring perspective-taking, active listening, and challenging assumptions or stereotypes. Through group debates and partner activities, students are practicing how to step into someone else's shoes, demonstrate active listening skills, and replace judgment with curiosity when encountering something unfamiliar.",
            es: "Esta semana, los estudiantes exploran cómo ver las cosas desde el punto de vista de otra persona, cómo escuchar de forma activa y cómo cuestionar suposiciones o estereotipos. Con debates en grupo y actividades en parejas, practican ponerse en el lugar de los demás, demostrar que están escuchando y cambiar el juicio por la curiosidad ante lo que no conocen.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child to share a time this week when they looked at a situation from someone else's point of view, or discovered a shared interest with a classmate! You can also practice **HEAR** active listening together at home by taking turns sharing about your day while focusing on eye contact and acknowledging feelings.",
            es: "**Continúe la conversación en casa:** ¡Pídale a su hijo/a que le cuente un momento de esta semana en que vio una situación desde el punto de vista de otra persona o descubrió un interés en común con un compañero! También pueden practicar juntos la escucha activa **HEAR** en casa, turnándose para contar cómo les fue en el día mientras se enfocan en el contacto visual y en reconocer los sentimientos del otro.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week, 4th-grade scholars are completing their original poems inspired by meaningful personal experiences. Students will revise their draft work focusing on precise word choices and intentional punctuation for poetic effect, take their Mid-Unit 3 Assessment on revision skills, and write a formal presentation introduction explaining their inspiration. Finally, students will analyze fluent read-aloud models to set criteria for reading their poetry aloud effectively!",
            es: "Esta semana, los estudiantes de 4º grado terminan sus poemas originales inspirados en experiencias personales importantes. Revisarán sus borradores enfocándose en elegir las palabras con precisión y en usar la puntuación de forma intencional para lograr un efecto poético, tomarán su Evaluación de Mitad de la Unidad 3 sobre destrezas de revisión y escribirán una introducción formal para su presentación explicando qué los inspiró. Por último, ¡analizarán modelos de lectura en voz alta para establecer los criterios de cómo leer bien su poesía en voz alta!",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 10/16.",
          es: "El registro de lectura semanal se entrega el viernes 16 de octubre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week, 4th-grade mathematicians are exploring how to multiply whole numbers by non-unit fractions using visual diagrams and equal-group models. Students will discover that multiplying a fraction by a whole number means multiplying the whole number by the numerator while keeping the denominator the same (for example, 5 × 3/10). They will practice rewriting and matching equivalent multiplication expressions using properties of operations, and apply these skills to solve real-world word problems involving recipes and measurements.",
            es: "Esta semana, los matemáticos de 4º grado exploran cómo multiplicar números enteros por fracciones que no son unitarias, usando diagramas visuales y modelos de grupos iguales. Descubrirán que multiplicar una fracción por un número entero significa multiplicar el número entero por el numerador y mantener el mismo denominador (por ejemplo, 5 × 3/10). Practicarán reescribir y emparejar expresiones de multiplicación equivalentes usando las propiedades de las operaciones, y aplicarán estas destrezas para resolver problemas de la vida real con recetas y medidas.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 10/16.",
          es: "La hoja de trabajo se entrega el viernes 16 de octubre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🔬",
        name: {
          en: "Science",
          es: "Ciencias",
        },
        body: [
          {
            en: "This week, young scientists are investigating different forms of energy — including light, heat, sound, electrical, and mechanical energy — and exploring how energy transforms from one form to another. Students will learn about potential and kinetic energy, examine how heat moves through conduction, convection, and radiation, and identify materials that act as conductors or insulators.",
            es: "Esta semana, nuestros jóvenes científicos investigan distintas formas de energía — luz, calor, sonido, energía eléctrica y mecánica — y exploran cómo la energía se transforma de una forma a otra. Aprenderán sobre la energía potencial y la cinética, estudiarán cómo se mueve el calor por conducción, convección y radiación, e identificarán qué materiales funcionan como conductores o aislantes.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-4",
    week: 4,
    date: "2026-10-09",
    dateRange: {
      en: "October 5 - October 9",
      es: "5 - 9 de octubre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**i-Ready Family Reports:** This year our i-Ready Family Reports are being shared digitally! You can access your student's report and learning progress through the newly updated i-Ready Family Center.",
          es: "**Informes Familiares de i-Ready:** ¡Este año los Informes Familiares de i-Ready se comparten de forma digital! Puede ver el informe y el progreso de su estudiante en el nuevo Centro para Familias de i-Ready.",
        },
        ordered: true,
        points: [
          {
            en: "Log in to your student's i-Ready dashboard through the district portal. Login information is on the **Student Tech at Home** page.",
            es: "Inicie sesión en el panel de i-Ready de su estudiante desde el portal del distrito. La información para iniciar sesión está en la página **Tecnología del Estudiante en Casa**.",
          },
          {
            en: "Click **For Families** at the top of your student's dashboard to open the Family Center.",
            es: "Haga clic en **For Families** en la parte superior del panel de su estudiante para abrir el Centro para Familias.",
          },
          {
            en: "Enter our school report code: **LVG2X7**",
            es: "Escriba el código de informe de nuestra escuela: **LVG2X7**",
          },
        ],
        close: {
          en: "The Family Center is a great way to stay connected to what your student is learning and how they are growing this year. If you would prefer a printed paper copy of the report, please let me know and I will be happy to provide one!",
          es: "El Centro para Familias es una excelente manera de mantenerse al tanto de lo que su estudiante está aprendiendo y de cómo va creciendo este año. Si prefiere una copia impresa del informe, avíseme y con gusto se la entrego.",
        },
      },
      {
        text: {
          en: "**Google Classroom:** We are now using Google Classroom regularly during ALL Block and Social Studies, so students can see what work is coming up and keep track of what they have finished.",
          es: "**Google Classroom:** Ahora usamos Google Classroom con regularidad durante ALL Block y Estudios Sociales, para que los estudiantes puedan ver qué trabajo viene y llevar la cuenta de lo que ya terminaron.",
        },
        points: [
          {
            en: "All Google Classroom work is expected to be completed at school. Students can also sign in at home — login information is on the **Student Tech at Home** page — so you can see what has and has not been completed.",
            es: "Todo el trabajo de Google Classroom se debe completar en la escuela. Los estudiantes también pueden iniciar sesión en casa — la información para iniciar sesión está en la página **Tecnología del Estudiante en Casa** — para que usted pueda ver qué han terminado y qué no.",
          },
          {
            en: "We are entering our third week of using it. ALL Block assignments are grouped by week — Week 5 and Week 6 are posted now — and a new week posts every **Monday at 7:30 AM.**",
            es: "Estamos entrando en nuestra tercera semana de uso. Las tareas de ALL Block están agrupadas por semana — la Semana 5 y la Semana 6 ya están publicadas — y cada **lunes a las 7:30 AM** se publica una semana nueva.",
          },
          {
            en: "Some ALL Block work is taken for a grade. Each week, completion is also logged as a **Prepare** grade in Infinite Campus, so you can easily keep track of the work your child is getting done.",
            es: "Parte del trabajo de ALL Block se toma como calificación. Además, cada semana se registra el cumplimiento como una calificación de **Prepare** en Infinite Campus, para que pueda seguir fácilmente el trabajo que su hijo/a va completando.",
          },
          {
            en: "Completing these tasks is required in order to attend **Fun Friday** and to shop **The Gelf-Stand** every other Friday.",
            es: "Completar estas tareas es requisito para participar en **Fun Friday** y para comprar en **The Gelf-Stand** cada dos viernes.",
          },
          {
            en: "Students should already be familiar with the expectations, but there are videos in the **Quick Links** section of their Google Classroom that you and your child can review if they are working at home.",
            es: "Los estudiantes ya deben conocer las expectativas, pero hay videos en la sección **Quick Links** de su Google Classroom que usted y su hijo/a pueden repasar si están trabajando en casa.",
          },
        ],
      },
      {
        text: {
          en: "**Lockdown Drill:** Our first lockdown drill will take place on **Monday, October 5th.** Please take a few minutes this weekend to talk with your student about why we conduct these drills and the importance of school safety procedures. Your support helps ensure our students feel prepared, safe, and calm.",
          es: "**Simulacro de encierro:** Nuestro primer simulacro de encierro será el **lunes 5 de octubre.** Por favor tome unos minutos este fin de semana para hablar con su estudiante sobre por qué hacemos estos simulacros y sobre la importancia de los procedimientos de seguridad escolar. Su apoyo ayuda a que nuestros estudiantes se sientan preparados, seguros y tranquilos.",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, October 5th", es: "Lunes 5 de octubre" },
        events: [
          { en: "Lockdown Drill", es: "Simulacro de encierro" },
        ],
      },
      {
        when: { en: "Tuesday, October 6th", es: "Martes 6 de octubre" },
        events: [],
      },
      {
        when: { en: "Wednesday, October 7th", es: "Miércoles 7 de octubre" },
        events: [
          {
            en: "Unit 2 Math Test",
            es: "Examen de Matemáticas de la Unidad 2",
          },
        ],
      },
      {
        when: { en: "Thursday, October 8th", es: "Jueves 8 de octubre" },
        events: [],
      },
      {
        when: { en: "Friday, October 9th", es: "Viernes 9 de octubre" },
        events: [
          {
            en: "Module 1 Unit 2 End of Unit Assessment",
            es: "Evaluación de Fin de Unidad del Módulo 1, Unidad 2",
          },
        ],
      },
    ],

    futureDates: [],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Popcorn Sales!** 🚀 Share this link with anyone who loves a good snack. The top-selling classroom will earn a pizza party!\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**¡Venta de palomitas de GVSA!** 🚀 Comparta este enlace con cualquier persona a la que le guste un buen bocadillo. ¡El salón con más ventas ganará una fiesta de pizza!\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week our 4th graders will kick off October's month-long focus on **Respect** by turning the spotlight inward. Through engaging read-alouds, videos, and reflection activities, students will explore Self-Respect, Identity, and Boundaries. They will practice identifying their unique strengths, replacing negative self-talk with positive affirmations, and establishing healthy physical and emotional boundaries. By understanding that treating ourselves with dignity and care is the foundation for how we treat others, students will build confidence and personal accountability to set a positive tone for the school year.",
            es: "Esta semana nuestros estudiantes de 4º grado comenzarán el enfoque de octubre en el **Respeto** mirando hacia adentro. Con lecturas en voz alta, videos y actividades de reflexión, explorarán el respeto por uno mismo, la identidad y los límites personales. Practicarán reconocer sus propias fortalezas, cambiar los pensamientos negativos por afirmaciones positivas y establecer límites físicos y emocionales saludables. Al comprender que tratarnos con dignidad y cuidado es la base de cómo tratamos a los demás, los estudiantes desarrollarán confianza y responsabilidad personal, y marcarán un tono positivo para el año escolar.",
          },
          {
            en: "**Continue the Conversation at Home:**\n**Ask:** \"What is one thing about yourself — a strength, talent, or personality trait — that you feel proud of?\"\n**Discuss:** \"We talked about personal boundaries at school. How do you feel when someone enters your personal space bubble, and how can you politely ask for space?\"\n**Reflect:** \"What does negative self-talk sound like, and how can we help each other reframe unhelpful thoughts at home when things get frustrating?\"",
            es: "**Continúe la conversación en casa:**\n**Pregunte:** «¿Qué cosa de ti mismo — una fortaleza, un talento o un rasgo de tu personalidad — te hace sentir orgulloso?»\n**Converse:** «En la escuela hablamos de los límites personales. ¿Cómo te sientes cuando alguien entra en tu espacio personal y cómo puedes pedir espacio con amabilidad?»\n**Reflexione:** «¿Cómo suenan los pensamientos negativos sobre uno mismo y cómo podemos ayudarnos en casa a cambiarlos cuando algo nos frustra?»",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "This week our 4th graders reach an exciting milestone as they write their very first multi-paragraph essay! To build confidence and guide their progress, we will break the writing process down day by day, exploring what inspired a famous poet to create their work — from drafting their introduction and body paragraphs to wrapping up with a thoughtful conclusion. The week culminates on Friday with our Unit 2 Assessment, where students will take constructive feedback from teachers and peers to revise, edit, and polish their finished essays into final masterpieces.",
            es: "¡Esta semana nuestros estudiantes de 4º grado llegan a un momento emocionante al escribir su primer ensayo de varios párrafos! Para darles confianza y guiar su avance, dividiremos el proceso de escritura día por día, explorando qué inspiró a un poeta famoso a crear su obra — desde redactar la introducción y los párrafos del cuerpo hasta cerrar con una conclusión bien pensada. La semana termina el viernes con nuestra Evaluación de la Unidad 2, donde los estudiantes usarán los comentarios de sus maestras y compañeros para revisar, corregir y pulir sus ensayos hasta dejarlos como verdaderas obras maestras.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 10/9.",
          es: "El registro de lectura semanal se entrega el viernes 9 de octubre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "This week our mathematicians are tying together everything they've learned in Unit 2! We'll spend the first part of the week reviewing key concepts, ordering fractions using various strategies, and taking our Unit 2 Assessment. Then we'll launch right into Unit 3, where students will explore equal groups of fractions. They'll use visual diagrams, drawings, and expressions to represent situations with fractions, and learn how to multiply whole numbers by unit fractions.",
            es: "¡Esta semana nuestros matemáticos unen todo lo que han aprendido en la Unidad 2! Pasaremos la primera parte de la semana repasando los conceptos clave, ordenando fracciones con distintas estrategias y tomando la Evaluación de la Unidad 2. Después comenzaremos la Unidad 3, donde los estudiantes explorarán grupos iguales de fracciones. Usarán diagramas, dibujos y expresiones para representar situaciones con fracciones, y aprenderán a multiplicar números enteros por fracciones unitarias.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 10/9.",
          es: "La hoja de trabajo se entrega el viernes 9 de octubre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🌎",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "Scholars will learn about North Carolina's culture and diversity, as well as the different groups of people who contribute to our state.",
            es: "Los estudiantes aprenderán sobre la cultura y la diversidad de Carolina del Norte, así como sobre los diferentes grupos de personas que contribuyen a nuestro estado.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-3",
    week: 3,
    date: "2026-10-02",
    dateRange: {
      en: "September 28 - October 2",
      es: "28 de septiembre - 2 de octubre",
    },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**Tuesday, 9/29 — Progress Reports** are available to view on Infinite Campus.",
          es: "**Martes 29/9 — Los informes de progreso** se pueden ver en Infinite Campus.",
        },
        points: [
          {
            en: "Directions on how to set up your Infinite Campus account can be found [here](https://www.cmsk12.org/strategy-innovation/office-of-accountability/infinite-campus-student-information-system). Scroll down to select your language and it will take you to the set-up.",
            es: "Las instrucciones para crear su cuenta de Infinite Campus están [aquí](https://www.cmsk12.org/strategy-innovation/office-of-accountability/infinite-campus-student-information-system). Baje en la página para elegir su idioma y lo llevará a la configuración.",
          },
        ],
      },
      {
        text: {
          en: "**Families are invited to eat lunch with their scholars!**",
          es: "**¡Las familias están invitadas a almorzar con sus estudiantes!**",
        },
        points: [
          {
            en: "Sign in at the front office with your ID and meet us in the cafeteria.",
            es: "Regístrese en la oficina principal con su identificación y encuéntrenos en la cafetería.",
          },
          {
            en: "You are welcome to bring food to enjoy with your child at lunch.",
            es: "Puede traer comida para disfrutar junto a su hijo/a durante el almuerzo.",
          },
          {
            en: "Scholars are seated and ready to eat at 11:20. We leave for recess at 11:45.",
            es: "Los estudiantes están sentados y listos para comer a las 11:20. Salimos al recreo a las 11:45.",
          },
        ],
      },
      {
        text: {
          en: "**Classroom Snacks:** If you would like to bring a snack for your child's homeroom, we currently have 23 students in Ms. Gelfand's class and 26 students in Mrs. Phoso's class.",
          es: "**Bocadillos para el salón:** Si desea traer un bocadillo para el salón de su hijo/a, actualmente hay 23 estudiantes en la clase de Ms. Gelfand y 26 estudiantes en la clase de Mrs. Phoso.",
        },
      },
    ],

    updatesClose: {
      en: "As always, please reach out with any questions or concerns! Thank you for all your support and have a great weekend! 💛\n— Ms. Gelfand and Mrs. Phoso",
      es: "¡Como siempre, comuníquese con nosotras si tiene preguntas o inquietudes! Gracias por todo su apoyo y ¡que tengan un buen fin de semana! 💛\n— Ms. Gelfand y Mrs. Phoso",
    },

    upcomingDates: [
      {
        when: { en: "Monday, September 28th", es: "Lunes 28 de septiembre" },
        events: [],
      },
      {
        when: { en: "Tuesday, September 29th", es: "Martes 29 de septiembre" },
        events: [
          {
            en: "Progress reports are available to view on Infinite Campus",
            es: "Los informes de progreso se pueden ver en Infinite Campus",
          },
        ],
      },
      {
        when: {
          en: "Wednesday, September 30th",
          es: "Miércoles 30 de septiembre",
        },
        events: [],
      },
      {
        when: { en: "Thursday, October 1st", es: "Jueves 1 de octubre" },
        events: [],
      },
      {
        when: { en: "Friday, October 2nd", es: "Viernes 2 de octubre" },
        events: [
          {
            en: "Teacher Workday — No School for Students",
            es: "Día de trabajo docente — No hay clases para los estudiantes",
          },
        ],
      },
    ],

    futureDates: [],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Popcorn Sales!** 🚀 Share this link with anyone who loves a good snack. The top-selling classroom will earn a pizza party!\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**¡Venta de palomitas de GVSA!** 🚀 Comparta este enlace con cualquier persona a la que le guste un buen bocadillo. ¡El salón con más ventas ganará una fiesta de pizza!\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, our class is exploring how to recognize and manage our own emotions while developing empathy for others. We are also practicing how to take responsibility for our learning, choices, and shared classroom materials to build a strong, supportive community.",
            es: "Esta semana, nuestra clase explora cómo reconocer y manejar nuestras propias emociones mientras desarrollamos empatía por los demás. También practicamos cómo hacernos responsables de nuestro aprendizaje, nuestras decisiones y los materiales que compartimos en el salón, para formar una comunidad fuerte y solidaria.",
          },
          {
            en: "**Continue the Conversation at Home:** Ask your child, \"What is one emotion you felt this week, and how did your body help you recognize it?\" or \"How did you show empathy to a classmate when sharing supplies or working together?\"",
            es: "**Continúe la conversación en casa:** Pregúntele a su hijo/a: «¿Qué emoción sentiste esta semana y cómo te ayudó tu cuerpo a reconocerla?» o «¿Cómo mostraste empatía con un compañero al compartir materiales o trabajar juntos?»",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "Scholars are beginning research in preparation for their first essay. Their four-paragraph essay will answer the question: \u201cWhat inspires poets to write poetry?\u201d",
            es: "Los estudiantes comienzan a investigar como preparación para su primer ensayo. Su ensayo de cuatro párrafos responderá a la pregunta: «¿Qué inspira a los poetas a escribir poesía?»",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Thursday, 10/1. Students are only required to complete 3 sections, as we don't have a full five-day week.",
          es: "El registro de lectura semanal se entrega el jueves 1 de octubre. Los estudiantes solo deben completar 3 secciones, ya que no tenemos una semana completa de cinco días.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "Scholars will continue to use a variety of strategies (number line, multiples of the denominator, visual representations) to identify and compare fractions.",
            es: "Los estudiantes seguirán usando una variedad de estrategias (la recta numérica, los múltiplos del denominador, las representaciones visuales) para identificar y comparar fracciones.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Thursday, 10/1.",
          es: "La hoja de trabajo se entrega el jueves 1 de octubre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🌎",
        name: {
          en: "Science & Social Studies",
          es: "Ciencias y Estudios Sociales",
        },
        body: [
          {
            en: "Scholars will learn about North Carolina's culture and diversity, as well as the different groups of people who contribute to our state.",
            es: "Los estudiantes aprenderán sobre la cultura y la diversidad de Carolina del Norte, así como sobre los diferentes grupos de personas que contribuyen a nuestro estado.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-2",
    week: 2,
    date: "2026-09-25",
    dateRange: {
      en: "September 21 - September 25",
      es: "21 - 25 de septiembre",
    },

    updatesLead: {
      en: "Another great week with lots of learning happening!",
      es: "¡Otra gran semana con mucho aprendizaje!",
    },

    updates: [
      {
        text: {
          en: "**Curriculum Night:** Thank you to everyone who came out for curriculum night! If you were unable to attend, the slides are linked below. Please reach out if you have any questions about the information shared there.\n**Curriculum Night slides:**\nhttps://docs.google.com/presentation/d/1WxpypzlAJcSLT1-WIb9Q5PhW6El1ttAaI7hjpR63BzY/edit",
          es: "**Noche de Currículo:** ¡Gracias a todos los que asistieron a la Noche de Currículo! Si no pudo asistir, abajo está el enlace a las diapositivas. Comuníquese conmigo si tiene alguna pregunta sobre la información compartida.\n**Diapositivas de la Noche de Currículo:**\nhttps://docs.google.com/presentation/d/1WxpypzlAJcSLT1-WIb9Q5PhW6El1ttAaI7hjpR63BzY/edit",
        },
      },
      {
        text: {
          en: "**Dressing for the Classroom:** My classroom is quite cold right now, while Mrs. Phoso’s is quite warm. With the weather changing and the classroom temperatures varying, please have students bring layers so they can adjust as needed.",
          es: "**Cómo vestirse para el salón:** Mi salón está bastante frío en este momento, mientras que el de Mrs. Phoso está bastante caluroso. Con el cambio de clima y las distintas temperaturas de los salones, por favor envíe a su hijo/a con varias capas de ropa para que pueda ajustarse según lo necesite.",
        },
      },
      {
        text: {
          en: "**Water Bottles:** Reusable water bottles sent with your child would be greatly appreciated. Coming in from recess we really want to get right to work, so having water with them in the classroom helps minimize our transition time and get right into learning!",
          es: "**Botellas de agua:** Agradeceríamos mucho que su hijo/a traiga una botella de agua reutilizable. Al volver del recreo queremos ponernos a trabajar enseguida, así que tener agua en el salón nos ayuda a acortar la transición y ¡empezar a aprender de inmediato!",
        },
      },
      {
        text: {
          en: "**The Gelf-Stand:** This Friday is the second time our class store will be open! The classroom money students have earned over the past two weeks can be spent there at the very end of the day — after they set aside $280 for their bills, which are due October 2nd. Any and all donations for the store would be greatly appreciated! Some popular items are large candy bars, baby bottle pops, push pops, ring pops, and little squishies. For a closer look at what The Gelf-Stand offers, check out the Classroom Economy tab.",
          es: "**The Gelf-Stand:** ¡Este viernes será la segunda vez que abra la tienda de nuestro salón! El dinero del salón que los estudiantes ganaron en las últimas dos semanas se podrá gastar allí al final del día — después de apartar $280 para sus cuentas, que vencen el 2 de octubre. ¡Agradeceríamos muchísimo cualquier donación para la tienda! Algunos artículos populares son barras de dulce grandes, Baby Bottle Pops, Push Pops, Ring Pops y squishies pequeños. Para ver más de cerca lo que ofrece The Gelf-Stand, visite la pestaña de Economía del Salón.",
        },
      },
    ],

    updatesClose: {
      en: "Here’s a quick look at what we’ll be learning and what’s coming up next week!",
      es: "¡Aquí tiene un vistazo rápido a lo que aprenderemos y a lo que viene la próxima semana!",
    },

    upcomingDates: [
      {
        when: { en: "Monday, September 21st", es: "Lunes 21 de septiembre" },
        events: [
          {
            en: "Teacher Work Day — NO SCHOOL for students",
            es: "Día de trabajo docente — NO HAY CLASES para los estudiantes",
          },
        ],
      },
      {
        when: { en: "Tuesday, September 22nd", es: "Martes 22 de septiembre" },
        events: [],
      },
      {
        when: {
          en: "Wednesday, September 23rd",
          es: "Miércoles 23 de septiembre",
        },
        events: [
          {
            en: "School Improvement Team (SIT) Meeting on Teams at 4pm",
            es: "Reunión del Equipo de Mejora Escolar (SIT) por Teams a las 4pm",
          },
        ],
      },
      {
        when: { en: "Thursday, September 24th", es: "Jueves 24 de septiembre" },
        events: [
          {
            en: "Reading Quiz: Writing an Informative Paragraph Describing a Character",
            es: "Prueba de Lectura: escribir un párrafo informativo que describa a un personaje",
          },
          {
            en: "Second Harvest Food Drive in the bus lot 5-6pm",
            es: "Colecta de alimentos de Second Harvest en el estacionamiento de autobuses de 5 a 6pm",
          },
        ],
      },
      {
        when: { en: "Friday, September 25th", es: "Viernes 25 de septiembre" },
        events: [],
      },
    ],

    futureDates: [],

    reminders: [
      {
        en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
        es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
      },
      {
        en: "**GVSA Fundraiser:** Our first fundraiser of the school year is kicking off Tuesday, September 22nd, and we’re ready to see which classroom can bring in the BIGGEST popcorn sales! 🚀 Our classroom has its own unique fundraising link that you can share with your families, friends, neighbors, and anyone else who loves a good snack! 🍿 🍕 TOP-SELLING CLASSROOM will earn an EPIC PIZZA PARTY! 🎉🍕\n**Link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        es: "**Recaudación de fondos de GVSA:** ¡Nuestra primera recaudación de fondos del año escolar comienza el martes 22 de septiembre, y estamos listos para ver qué salón logra las MAYORES ventas de palomitas! 🚀 Nuestro salón tiene su propio enlace de recaudación que puede compartir con su familia, amigos, vecinos y cualquier persona a la que le guste un buen bocadillo. 🍿 🍕 ¡EL SALÓN CON MÁS VENTAS ganará una ÉPICA FIESTA DE PIZZA! 🎉🍕\n**Enlace:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
      },
    ],

    birthdays: [
      {
        id: "caleb",
        name: "Caleb",
        date: { en: "September 22nd", es: "22 de septiembre" },
      },
      {
        id: "addy",
        name: "Addy",
        date: { en: "September 25th", es: "25 de septiembre" },
      },
      {
        id: "alex",
        name: "Alex",
        date: { en: "September 26th", es: "26 de septiembre" },
      },
    ],

    learning: [
      {
        id: "sel",
        color: "mint",
        emoji: "💛",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week in SEL, our class is exploring how to make school a happy and safe place for everyone by recognizing and building positive emotions. Students are also practicing ‘Think, Pair, Share’ to take quiet moments to reflect before sharing their ideas with peers.",
            es: "Esta semana en Aprendizaje Socioemocional, nuestra clase explora cómo hacer de la escuela un lugar feliz y seguro para todos, reconociendo y cultivando las emociones positivas. Los estudiantes también practican ‘Piensa, Comparte en Pareja’ para tomarse un momento de reflexión antes de compartir sus ideas con sus compañeros.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "reading",
        color: "lilac",
        emoji: "📚",
        name: { en: "ELA", es: "Lengua y Literatura" },
        body: [
          {
            en: "Scholars will continue to read *Love That Dog* and identify the main character’s feelings and how they change throughout the story. They will also read and analyze poems to identify the theme and summary.",
            es: "Los estudiantes seguirán leyendo *Love That Dog* e identificarán los sentimientos del personaje principal y cómo cambian a lo largo de la historia. También leerán y analizarán poemas para identificar el tema y el resumen.",
          },
          {
            en: "We begin the writing portion of our module this week. Students will write an informative paragraph describing what inspires the main character of our book to write poetry.",
            es: "Esta semana comenzamos la parte de escritura de nuestro módulo. Los estudiantes escribirán un párrafo informativo que describa qué inspira al personaje principal de nuestro libro a escribir poesía.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 9/25.",
          es: "El registro de lectura semanal se entrega el viernes 25 de septiembre.",
        },
        // The reading log is the same every week, so the link stays put.
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        id: "math",
        color: "clay",
        emoji: "➗️",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "Scholars will continue to use a variety of strategies (number line, multiples of the denominator, visual representations) to identify and compare fractions.",
            es: "Los estudiantes seguirán usando una variedad de estrategias (la recta numérica, los múltiplos del denominador, las representaciones visuales) para identificar y comparar fracciones.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Worksheet due Friday, 9/25.",
          es: "La hoja de trabajo se entrega el viernes 25 de septiembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        id: "social-studies",
        color: "ice",
        emoji: "🌎",
        name: {
          en: "Science / Social Studies",
          es: "Ciencias / Estudios Sociales",
        },
        body: [
          {
            en: "Scholars will learn about North Carolina’s culture and diversity, as well as the different groups of people who contribute to our state.",
            es: "Los estudiantes aprenderán sobre la cultura y la diversidad de Carolina del Norte, así como sobre los diferentes grupos de personas que contribuyen a nuestro estado.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
  {
    slug: "week-1",
    week: 1,
    date: "2026-09-18",
    dateRange: { en: "September 14 - September 18", es: "14 - 18 de septiembre" },

    updatesLead: blank,

    updates: [
      {
        text: {
          en: "**i-Ready Testing:** i-Ready testing is all finished! Students who were absent on one of the testing days will make it up this coming week. i-Ready scores will be sent home in your child’s takehome folder soon.",
          es: "**Pruebas de i-Ready:** ¡Las pruebas de i-Ready ya terminaron! Los estudiantes que estuvieron ausentes en uno de los días de prueba las recuperarán esta próxima semana. Los resultados de i-Ready se enviarán a casa próximamente en la carpeta de su hijo/a.",
        },
      },
      {
        text: {
          en: "**Interested in joining the PTA?** Click here to join: https://gvsa.givebacks.com/shop",
          es: "**¿Le interesa unirse a la PTA?** Haga clic aquí para unirse: https://gvsa.givebacks.com/shop",
        },
      },
      {
        text: {
          en: "**GVSA Fundraiser:** Our first fundraiser of the school year is kicking off Tuesday, September 22nd, and we’re ready to see which classroom can bring in the BIGGEST popcorn sales! 🚀 Our classroom has its own unique fundraising link that you can share with your families, friends, neighbors, and anyone else who loves a good snack! 🍿 🍕 TOP-SELLING CLASSROOM will earn an EPIC PIZZA PARTY! 🎉🍕\n**Ms. Gelfand’s Homeroom class link:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
          es: "**Recaudación de fondos de GVSA:** ¡Nuestra primera recaudación de fondos del año escolar comienza el martes 22 de septiembre, y estamos listos para ver qué salón logra las MAYORES ventas de palomitas! 🚀 Nuestro salón tiene su propio enlace de recaudación que puede compartir con su familia, amigos, vecinos y cualquier persona a la que le guste un buen bocadillo. 🍿 🍕 ¡EL SALÓN CON MÁS VENTAS ganará una ÉPICA FIESTA DE PIZZA! 🎉🍕\n**Enlace del salón de Ms. Gelfand:**\nhttps://poppinpopcornonline.com/store/store.php?sID=00676032",
        },
      },
    ],

    updatesClose: blank,

    upcomingDates: [
      {
        when: { en: "Monday, September 14th", es: "Lunes 14 de septiembre" },
        events: [],
      },
      {
        when: { en: "Tuesday, September 15th", es: "Martes 15 de septiembre" },
        events: [
          {
            en: "Chuck E. Cheese Fundraiser 3:30pm-9:00pm at 7970 Lyles Lane NW, Concord, NC 28027",
            es: "Recaudación de fondos en Chuck E. Cheese de 3:30pm a 9:00pm en 7970 Lyles Lane NW, Concord, NC 28027",
          },
        ],
      },
      {
        when: {
          en: "Wednesday, September 16th",
          es: "Miércoles 16 de septiembre",
        },
        events: [
          {
            en: "Curriculum Night 5-6pm",
            es: "Noche de Currículo de 5 a 6pm",
          },
        ],
      },
      {
        when: { en: "Thursday, September 17th", es: "Jueves 17 de septiembre" },
        events: [
          {
            en: "End Unit Reading Test",
            es: "Examen de Lectura de Fin de Unidad",
          },
          {
            en: "Chick-fil-A Night 4:00-7:00pm at 8700 University Executive Park Dr, Charlotte, NC 28262",
            es: "Noche de Chick-fil-A de 4:00 a 7:00pm en 8700 University Executive Park Dr, Charlotte, NC 28262",
          },
        ],
      },
      {
        when: { en: "Friday, September 18th", es: "Viernes 18 de septiembre" },
        events: [
          {
            en: "Math Unit 1 Retest",
            es: "Reexamen de Matemáticas de la Unidad 1",
          },
        ],
      },
    ],

    futureDates: [],

    reminders: [],

    birthdays: [
      { id: "tebi", name: "Tebi", date: { en: "September 14th", es: "14 de septiembre" } },
      { id: "tabi", name: "Tabi", date: { en: "September 14th", es: "14 de septiembre" } },
      {
        id: "antonella",
        name: "Antonella",
        date: { en: "September 14th", es: "14 de septiembre" },
      },
    ],

    // Listed in the order they appear on the page.
    learning: [
      {
        // Across the top — a few sentences.
        id: "sel",
        emoji: "💛",
        color: "mint",
        name: {
          en: "Social Emotional Learning",
          es: "Aprendizaje Socioemocional",
        },
        body: [
          {
            en: "This week, students will focus on being responsible at home and school while practicing active listening skills to build trust within their classroom community. Through activities like class graphing and Venn diagrams, they will explore their similarities and unique differences to foster mutual respect and connection. Finally, students will reflect on their weekly progress to celebrate achievements and set goals for continuous growth.",
            es: "Esta semana, los estudiantes se enfocarán en ser responsables en casa y en la escuela mientras practican la escucha activa para construir confianza dentro de la comunidad de su salón. A través de actividades como gráficas de clase y diagramas de Venn, explorarán sus semejanzas y sus diferencias únicas para fomentar el respeto mutuo y la conexión. Por último, reflexionarán sobre su progreso semanal para celebrar sus logros y fijar metas de crecimiento continuo.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        // Left-hand big box.
        id: "reading",
        emoji: "📚",
        color: "lilac",
        name: { en: "Reading", es: "Lectura" },
        body: [
          {
            en: "Scholars will continue to read Love That Dog and identify the main character’s feelings and how they change throughout the story. They will also read and analyze poems to identify the theme and summary.",
            es: "Los estudiantes continuarán leyendo Love That Dog e identificarán los sentimientos del personaje principal y cómo cambian a lo largo de la historia. También leerán y analizarán poemas para identificar el tema y el resumen.",
          },
          {
            en: "Our End Unit Assessment will take place Thursday. Scholars will answer both multiple choice questions and open response questions requiring them to identify character feelings using evidence from the text. They will also participate in a small group discussion about what they have read in class so far.",
            es: "Nuestra evaluación de fin de unidad será el jueves. Los estudiantes responderán preguntas de opción múltiple y preguntas de respuesta abierta en las que deberán identificar los sentimientos de los personajes usando evidencia del texto. También participarán en una conversación en grupo pequeño sobre lo que han leído en clase hasta ahora.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "Weekly Reading Log due Friday, 9/18.",
          es: "El registro de lectura semanal se entrega el viernes 18 de septiembre.",
        },
        directionsLink: "/weekly-reading-log-directions.pdf",
        directionsLabel: {
          en: "Weekly Reading Log Directions",
          es: "Instrucciones del Registro de Lectura Semanal",
        },
      },
      {
        // Right-hand big box.
        id: "math",
        emoji: "🔢",
        color: "clay",
        name: { en: "Math", es: "Matemáticas" },
        body: [
          {
            en: "Scholars will use a variety of strategies (number line, multiples of the denominator, visual representations) to identify and compare fractions.",
            es: "Los estudiantes usarán una variedad de estrategias (recta numérica, múltiplos del denominador, representaciones visuales) para identificar y comparar fracciones.",
          },
          {
            en: "Scholars will have the opportunity to retest for Unit 1 on Friday. The Unit 1 Review Study Guide is attached.",
            es: "Los estudiantes tendrán la oportunidad de volver a tomar el examen de la Unidad 1 el viernes. La guía de repaso de la Unidad 1 está adjunta.",
          },
        ],
        span: "half",
        showHomework: true,
        homework: {
          en: "The worksheet that will be sent home on Monday. Due Friday, 9/18.",
          es: "La hoja de trabajo que se enviará a casa el lunes. Se entrega el viernes 18 de septiembre.",
        },
        directionsLink: "",
        directionsLabel: directions,
      },
      {
        // Across the bottom.
        id: "social-studies",
        emoji: "🗺️",
        color: "ice",
        name: { en: "Social Studies", es: "Estudios Sociales" },
        body: [
          {
            en: "Scholars will continue learning about the three regions of North Carolina, and the impact they have had on the state.",
            es: "Los estudiantes seguirán aprendiendo sobre las tres regiones de Carolina del Norte y el impacto que han tenido en el estado.",
          },
        ],
        span: "full",
        showHomework: false,
        homework: blank,
        directionsLink: "",
        directionsLabel: directions,
      },
    ],
  },
];

/* ── Checks ─────────────────────────────────────────────────────────────────
   These run when the site is built. They turn two easy mistakes into a plain
   sentence telling you what to fix, instead of a confusing framework error
   several steps later.                                                      */

/**
 * Throws a readable error if the newsletter list can't work.
 *
 * Exported separately from the data so the rules can be tested directly
 * rather than by breaking the real content.
 */
export function validateNewsletters(list: Newsletter[]): void {
  if (list.length === 0) {
    throw new Error(
      "content/newsletters.ts: the `newsletters` list is empty. The site needs " +
        "at least one newsletter — paste the template block back in.",
    );
  }

  const seen = new Set<string>();
  for (const entry of list) {
    if (seen.has(entry.slug)) {
      throw new Error(
        `content/newsletters.ts: two newsletters both use slug "${entry.slug}". ` +
          'Each week needs its own, e.g. "week-1", "week-2".',
      );
    }
    seen.add(entry.slug);
  }
}

validateNewsletters(newsletters);

/* ── Helpers ────────────────────────────────────────────────────────────────
   Each takes the list to work on, defaulting to the real one. Passing a list
   in is what lets the tests check the sorting rules against fixed data.     */

/** All newsletters, newest first. */
export function allNewsletters(list: Newsletter[] = newsletters): Newsletter[] {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

/** The one families land on. Guaranteed to exist by the check above. */
export function latestNewsletter(list: Newsletter[] = newsletters): Newsletter {
  return allNewsletters(list)[0];
}

/** Everything except the newest — the Past Newsletters tab. */
export function pastNewsletters(
  list: Newsletter[] = newsletters,
): Newsletter[] {
  return allNewsletters(list).slice(1);
}

export function newsletterBySlug(
  slug: string,
  list: Newsletter[] = newsletters,
): Newsletter | undefined {
  return list.find((n) => n.slug === slug);
}
