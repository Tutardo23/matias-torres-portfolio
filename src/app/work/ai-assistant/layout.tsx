import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Asistente de soporte con IA',
  description: 'Asistente contextual con memoria de sesión, base de conocimiento y derivación humana simulada.',
  openGraph: {
    title: 'Asistente de soporte con IA',
    description: 'Asistente contextual con memoria de sesión, base de conocimiento y derivación humana simulada.',
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Asistente de soporte con IA',
    description: 'Asistente contextual con memoria de sesión, base de conocimiento y derivación humana simulada.',
    images: ["/opengraph-image"],
  },
};

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
