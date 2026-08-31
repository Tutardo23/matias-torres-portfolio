"use client";

import { Download, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/profile";
import { useLocale } from "./LocaleProvider";

export default function ContactActions() {
  const { lang } = useLocale();
  const es = lang === "es";
  const actions = [
    { label: es ? "Descargar CV" : "Download CV", href: profile.cvUrl, icon: Download, download: true },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: es ? "Enviar correo" : "Send email", href: profile.email ? `mailto:${profile.email}` : "", icon: Mail },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map(({ label, href, icon: Icon, download }) =>
        href ? (
          <a key={label} href={href} download={download || undefined} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-black text-[#0a101b] transition hover:bg-[#dce7ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#79a7ff]">
            <Icon className="h-4 w-4" />{label}
          </a>
        ) : (
          <span key={label} title={es ? "Completá este dato antes de publicar" : "Fill this value before publishing"} className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/[.035] px-4 py-3 text-sm font-black text-white/35" aria-disabled="true">
            <Icon className="h-4 w-4" />{label}
          </span>
        ),
      )}
    </div>
  );
}
