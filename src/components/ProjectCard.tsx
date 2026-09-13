"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useLocale } from "./LocaleProvider";
import ProjectPreview from "./ProjectPreview";

const tones = ["#79a7ff", "#d7c77a", "#6fd8b5", "#d9a5ff", "#ffb36b"];

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang } = useLocale();
  const tone = tones[index % tones.length];
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .04 }}>
      <Link href={project.liveUrl ?? `/work/${project.slug}`} target={project.liveUrl ? "_blank" : undefined} rel={project.liveUrl ? "noopener noreferrer" : undefined} aria-label={`${project.title[lang]} — ${project.liveUrl ? (lang === "es" ? "visitar sitio publicado (nueva pestaña)" : "visit live website (new tab)") : (lang === "es" ? "abrir caso y demo" : "open case study and demo")}`} className="group relative block overflow-hidden rounded-[1.7rem] border border-white/[.08] bg-[#0e131b] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/[.15] hover:bg-[#111824] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79a7ff] md:p-7">
        <div className="absolute inset-y-0 left-0 w-[3px] opacity-70" style={{ backgroundColor: tone }} />
        <div className="grid gap-6 xl:grid-cols-[1fr_420px] xl:items-center">
          <div className="grid gap-6 md:grid-cols-[80px_1fr_auto] md:items-start">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[.045] text-sm font-black text-white">0{index + 1}</span>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[.16em] text-white/25">{project.year}</p>
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[.15em]" style={{ color: tone }}>{project.eyebrow[lang]}</p>
              <h3 className="mt-3 max-w-4xl text-3xl font-black leading-[1.02] tracking-[-.05em] text-white md:text-[2.55rem]">{project.title[lang]}</h3>
              <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-white/42 md:text-base">{project.description[lang]}</p>
              {project.liveUrl ? <p className="mt-4 text-sm font-bold text-[#6fd8b5]">{lang === "es" ? "Visitar sitio publicado ↗" : "Visit live website ↗"}</p> : null}
              <div className="mt-5 flex flex-wrap gap-2">{project.stack.slice(0, 7).map((item) => <span key={item} className="rounded-lg border border-white/[.07] bg-white/[.035] px-3 py-1.5 text-[10px] font-bold text-white/45">{item}</span>)}</div>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[.035] text-white/60 transition group-hover:border-transparent group-hover:bg-white group-hover:text-[#08101e]">
              <ArrowUpRight className="h-5 w-5 transition group-hover:scale-110" aria-hidden="true"/>
            </div>
          </div>
          <ProjectPreview project={project}/>
        </div>
      </Link>
    </motion.article>
  );
}
