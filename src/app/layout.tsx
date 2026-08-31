import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { LocaleProvider } from "@/components/LocaleProvider";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-poppins" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Matías Torres — Full-Stack Developer | TORR",
    template: "%s | Matías Torres",
  },
  description: "Portfolio de Matías Torres: aplicaciones full-stack, herramientas internas, dashboards, automatización e integraciones con IA bajo la identidad TORR.",
  applicationName: "Portfolio de Matías Torres",
  authors: [{ name: "Matías Torres" }],
  creator: "Matías Torres",
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Matías Torres — Full-Stack Developer",
    description: "Aplicaciones full-stack, herramientas internas, dashboards, automatización e integraciones con IA.",
    siteName: "Matías Torres · TORR",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Matías Torres — Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matías Torres — Full-Stack Developer",
    description: "Aplicaciones full-stack, herramientas internas, dashboards, automatización e IA.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={poppins.variable}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">Saltar al contenido</a>
        <LocaleProvider>
          <SmoothScroll />
          <div id="main-content">{children}</div>
        </LocaleProvider>
      </body>
    </html>
  );
}
