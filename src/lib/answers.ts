import type { TopicId } from "@/lib/classify";

export type Answer = { question: string; bullets: [string, string, string]; source: string };

// Sample content: dates and task names are placeholders until the clan's real schedule arrives.
export const answers: Record<TopicId, Answer> = {
  entrega: {
    question: "¿Cuándo es la próxima entrega?",
    bullets: [
      "La próxima entrega es el viernes 18 de diciembre a las 11:59 p. m.",
      "Es la lista de tareas interactiva de la semana de JavaScript.",
      'Se sube por Moodle, en la tarea "Entrega JavaScript".',
    ],
    source: "Fuente: Calendario de Moodle · Información del TL",
  },
  python: {
    question: "¿Cuándo vimos Python?",
    bullets: [
      "Python se vio del lunes 23 al viernes 27 de noviembre.",
      "Temas: variables, condicionales, ciclos, funciones y listas.",
      "Entrega: programa de consola, viernes 27 de noviembre a las 6:00 p. m. por Moodle (ya cerrada).",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
  bootstrap: {
    question: "¿Cuándo vemos CSS con Bootstrap?",
    bullets: [
      "CSS con Bootstrap se ve del lunes 30 de noviembre al viernes 4 de diciembre.",
      "Temas: sistema de grillas, componentes y utilidades.",
      "Entrega: landing responsiva, viernes 4 de diciembre a las 6:00 p. m. por Moodle.",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
  tailwind: {
    question: "¿Cuándo empieza Tailwind?",
    bullets: [
      "Tailwind CSS empieza el lunes 7 de diciembre y va hasta el viernes 11 de diciembre.",
      "Temas: clases utilitarias, diseño responsivo y personalización del tema.",
      "Entrega: rediseño de la landing con Tailwind, viernes 11 de diciembre a las 6:00 p. m. por Moodle.",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
  javascript: {
    question: "¿Qué temas de JavaScript vemos y cuándo?",
    bullets: [
      "JavaScript se ve del lunes 14 al viernes 18 de diciembre.",
      "Temas: variables, funciones, arreglos, objetos y manejo del DOM.",
      "Entrega: lista de tareas interactiva, viernes 18 de diciembre a las 11:59 p. m. por Moodle.",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
  node: {
    question: "¿Cuándo empezamos Node?",
    bullets: [
      "Node.js empieza el lunes 11 de enero y va hasta el viernes 15 de enero.",
      "Temas: módulos, npm y un servidor básico con Express.",
      "Entrega: servidor con tres rutas, viernes 15 de enero a las 6:00 p. m. por Moodle.",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
  api: {
    question: "¿Cuándo vemos APIs?",
    bullets: [
      "APIs se ve del lunes 18 al viernes 22 de enero.",
      "Temas: qué es una API REST, métodos HTTP y consumo con fetch.",
      "Entrega: API REST de un recurso, viernes 22 de enero a las 6:00 p. m. por Moodle.",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
  postman: {
    question: "¿Cuándo es la clase de Postman?",
    bullets: [
      "Postman se ve del lunes 25 al viernes 29 de enero.",
      "Temas: colecciones, variables de entorno y pruebas de endpoints.",
      "Entrega: colección de Postman de tu API, viernes 29 de enero a las 6:00 p. m. por Moodle.",
    ],
    source: "Fuente: Cronograma de los TL · Actualizado el 30 de noviembre",
  },
};
