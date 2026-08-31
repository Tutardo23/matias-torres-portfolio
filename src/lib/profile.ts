export const profile = {
  name: "Matías Torres",
  shortRole: "Estudiante de Ingeniería Informática (3.er año) · Full-Stack Developer",
  location: "Tucumán, Argentina",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  cvUrl: process.env.NEXT_PUBLIC_CV_URL ?? "",
  // GitHub queda deliberadamente fuera del portfolio público por ahora.
  showGithub: false,
  github: "",
} as const;

export const experience = {
  organization: "APDES",
  period: "2026–actualidad",
  role: {
    es: "Desarrollador Full-Stack independiente",
    en: "Independent Full-Stack Developer",
  },
  summary: {
    es: "Trabajo de manera independiente desarrollando herramientas digitales para APDES, una red educativa de 21 colegios. En estos proyectos me ocupé de convertir necesidades concretas de gestión, datos y seguimiento en sistemas que pudieran usarse en el día a día. Las demos del portfolio usan información ficticia para no exponer datos reales.",
    en: "I work independently building digital tools for APDES, a 21-school educational network. In these projects I turn real needs around management, data and follow-up into systems people can actually use day to day. Portfolio demos use synthetic information so no real data is exposed.",
  },
  disclosureNote: {
    es: "Antes de publicar, confirmá internamente que podés mencionar públicamente APDES y la cifra de 21 colegios. Si no, reemplazá organization y summary en src/lib/profile.ts por una descripción genérica.",
    en: "Before publishing, confirm internally that APDES and the 21-school figure can be mentioned publicly. Otherwise replace organization and summary in src/lib/profile.ts with generic wording.",
  },
} as const;
