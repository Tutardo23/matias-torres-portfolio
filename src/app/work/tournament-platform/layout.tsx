import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Plataforma de gestión de torneo',
  description: 'Fixture, resultados, tablas, llaves, estadísticas y mesa de control interactiva con datos ficticios.',
  openGraph: {
    title: 'Plataforma de gestión de torneo',
    description: 'Fixture, resultados, tablas, llaves, estadísticas y mesa de control interactiva con datos ficticios.',
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Plataforma de gestión de torneo',
    description: 'Fixture, resultados, tablas, llaves, estadísticas y mesa de control interactiva con datos ficticios.',
    images: ["/opengraph-image"],
  },
};

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
