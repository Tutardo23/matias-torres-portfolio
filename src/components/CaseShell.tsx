"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Wrench, Waypoints, Sparkles } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useLocale } from "./LocaleProvider";

export default function CaseShell({ project, children }: { project: Project; children: React.ReactNode }) {
  const { lang, toggle } = useLocale();
  const es = lang === "es";
  const details = [
    { icon: Wrench, label: es ? "El problema" : "The problem", text: project.problem[lang] },
    { icon: Waypoints, label: es ? "Qué hice" : "What I did", text: project.contribution[lang] },
    { icon: Sparkles, label: es ? "Cómo lo resolví" : "How I solved it", text: project.decisions[lang] },
    { icon: CheckCircle2, label: es ? "Qué cambió" : "What changed", text: project.result[lang] },
  ];

  return (
    <main className="min-h-screen bg-[#080b10] text-white">
      <div className="border-b border-white/[.07] bg-[#0b0f15]">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79a7ff]"><ArrowLeft className="h-4 w-4"/> Matías Torres <span className="hidden text-white/28 sm:inline">· TORR</span></Link>
          <div className="flex items-center gap-3"><span className="hidden text-[10px] font-bold uppercase tracking-[.14em] text-white/28 sm:inline">{es ? "Demo pública · datos ficticios" : "Public demo · synthetic data"}</span><button type="button" onClick={toggle} className="rounded-lg border border-white/10 bg-white/[.035] px-3 py-2 text-xs font-black text-white" aria-label={es ? "Cambiar el sitio a inglés" : "Switch site to Spanish"}>{es ? "EN" : "ES"}</button></div>
        </div>
      </div>

      <section className="px-5 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-[1500px]">
          <p className="text-[10px] font-black uppercase tracking-[.18em] text-[#79a7ff]">{project.eyebrow[lang]}</p>
          <h1 className="mt-3 max-w-6xl text-4xl font-black leading-[1.02] tracking-[-.055em] md:text-6xl">{project.title[lang]}</h1>
          <div className="mt-6 grid gap-4 md:grid-cols-[1.2fr_.8fr]">
            <p className="max-w-4xl text-base font-medium leading-7 text-white/48">{project.description[lang]}</p>
            <div className="flex items-start gap-3 rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-sm font-medium leading-6 text-white/44"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"/>{project.proof[lang]}</div>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {details.map(({ icon: Icon, label, text }) => (
              <article key={label} className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5">
                <Icon className="h-5 w-5 text-[#79a7ff]" aria-hidden="true"/>
                <h2 className="mt-4 text-xs font-black uppercase tracking-[.14em] text-white/75">{label}</h2>
                <p className="mt-3 text-sm font-medium leading-6 text-white/42">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-emerald-300/10 bg-emerald-300/[.035] p-5">
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-emerald-300">{es ? "Qué cambié para esta demo" : "What I changed for this demo"}</p>
            <p className="mt-2 text-sm font-medium leading-6 text-white/42">{project.synthetic[lang]}</p>
          </div>
        </div>
      </section>

      <section aria-label={es ? `Demo interactiva de ${project.title.es}` : `Interactive demo of ${project.title.en}`} className="px-3 pb-14 md:px-8">
        <div className="project-frame demo-original mx-auto max-w-[1500px] overflow-hidden rounded-2xl border border-white/[.09] bg-white">{children}</div>
      </section>
    </main>
  );
}
