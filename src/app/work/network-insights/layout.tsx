import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Audire · Plataforma de análisis de red',
  description: 'Dashboard, NPS, participación, comparativas, opiniones e informes con datos sintéticos.',
  openGraph: {
    title: 'Audire · Plataforma de análisis de red',
    description: 'Dashboard, NPS, participación, comparativas, opiniones e informes con datos sintéticos.',
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Audire · Plataforma de análisis de red',
    description: 'Dashboard, NPS, participación, comparativas, opiniones e informes con datos sintéticos.',
    images: ["/opengraph-image"],
  },
};

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
