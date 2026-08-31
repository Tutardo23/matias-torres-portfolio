"use client";

import { BriefcaseBusiness, ShieldCheck } from "lucide-react";
import { experience } from "@/lib/profile";
import { useLocale } from "./LocaleProvider";

export default function ExperienceSection() {
  const { lang } = useLocale();
  const es = lang === "es";
  return (
    <section id="experiencia" className="border-b border-white/[.06] bg-[#0a0e14] px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1460px]">
        <p className="text-[11px] font-black uppercase tracking-[.18em] text-[#79a7ff]">{es ? "Experiencia real" : "Real experience"}</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <h2 className="text-4xl font-black tracking-[-.055em] md:text-6xl">{experience.organization}</h2>
            <p className="mt-3 text-sm font-black text-white/55">{experience.role[lang]}</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[.15em] text-white/28">{experience.period}</p>
          </div>
          <div className="rounded-3xl border border-white/[.08] bg-white/[.025] p-6 md:p-8">
            <div className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#79a7ff]/10 text-[#79a7ff]"><BriefcaseBusiness className="h-5 w-5"/></span><p className="text-base font-medium leading-8 text-white/58">{experience.summary[lang]}</p></div>
            <div className="mt-6 flex gap-3 rounded-2xl border border-emerald-300/10 bg-emerald-300/[.035] p-4"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"/><p className="text-xs font-medium leading-6 text-white/38">{es ? "Para poder mostrar estos trabajos sin exponer información privada, preparé demos con datos ficticios que mantienen la lógica y la experiencia de los sistemas originales." : "Public portfolio demos use synthetic data and do not expose real personal or institutional information."}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
