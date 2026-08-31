import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Plataforma de gestión organizacional',
  description: 'Organigrama interactivo con jerarquías, relaciones y edición sobre una estructura ficticia.',
  openGraph: {
    title: 'Plataforma de gestión organizacional',
    description: 'Organigrama interactivo con jerarquías, relaciones y edición sobre una estructura ficticia.',
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Plataforma de gestión organizacional',
    description: 'Organigrama interactivo con jerarquías, relaciones y edición sobre una estructura ficticia.',
    images: ["/opengraph-image"],
  },
};

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
