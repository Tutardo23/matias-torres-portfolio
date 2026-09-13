"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { useLocale } from "@/components/LocaleProvider";
import { Boxes, Code2, Database, GitBranch, Workflow } from "lucide-react";
import ExperienceSection from "@/components/ExperienceSection";
import ContactActions from "@/components/ContactActions";

export default function Home() {
  const { lang } = useLocale();
  const es = lang === "es";
  return (
    <main className="bg-[#080b10] text-white">
      <Nav />
      <Hero />

      <section id="proyectos" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1460px]">
          <div className="mb-12 grid gap-7 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[.18em] text-[#79a7ff]">{es ? "Trabajo seleccionado" : "Selected work"}</p>
              <p className="mt-3 max-w-sm text-sm font-medium leading-6 text-white/34">{es ? "Proyectos que hice a partir de necesidades reales: sitios publicados y demos de sistemas. Las demos usan datos ficticios para proteger la información privada." : "Projects built around real needs: live websites and system demos. Demos use synthetic data to protect private information."}</p>
            </div>
            <h2 className="max-w-5xl text-4xl font-black leading-[1.02] tracking-[-.055em] text-white md:text-6xl">
              {es ? "Sitios y sistemas que hice y que podés explorar." : "Websites and systems I built that you can explore."}
            </h2>
          </div>
          <div className="grid gap-4">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        </div>
      </section>

      <ExperienceSection />

      <section id="sobre-mi" className="border-y border-white/[.06] bg-[#0d1118] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1460px]">
          <div className="grid gap-12 xl:grid-cols-[1.02fr_.98fr] xl:items-start">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[.18em] text-[#79a7ff]">{es ? "Sobre mí" : "About me"}</p>
              <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-.055em] md:text-6xl">Matías Torres</h2>
              <p className="mt-7 max-w-3xl text-lg font-medium leading-8 text-white/45">
                {es
                  ? "Soy estudiante de 3.er año de Ingeniería Informática y desarrollador full-stack. Me gusta agarrar un problema concreto, entender cómo se trabaja hoy y pensar cómo hacerlo más simple con software. En estos años fui armando dashboards, sistemas internos, herramientas de gestión, automatizaciones e integraciones con IA. TORR es el nombre que uso para reunir mi trabajo independiente."
                  : "I am a third-year Computer Engineering student and full-stack developer. I like working on real problems: understanding a process, organizing its data and turning it into clear, maintainable software. I have built dashboards, internal systems, management platforms, automation and AI integrations. TORR is the identity I use for my independent work."}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {['Next.js','TypeScript','React','PostgreSQL','APIs','Vercel','AI'].map((item)=><span key={item} className="rounded-lg border border-white/[.08] bg-white/[.035] px-3 py-2 text-xs font-bold text-white/50">{item}</span>)}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [Boxes, es ? "Producto completo" : "Complete product", es ? "UI, datos, reglas, usuarios y despliegue." : "UI, data, rules, users and deployment."],
                [Database, es ? "Datos y operación" : "Data & operations", es ? "Dashboards, importaciones, seguimiento y reportes." : "Dashboards, imports, tracking and reporting."],
                [Workflow, es ? "Automatización" : "Automation", es ? "Reducir pasos manuales y conectar sistemas." : "Reducing manual steps and connecting systems."],
                [GitBranch, es ? "Iteración real" : "Real iteration", es ? "Corregir, ampliar y mantener software existente." : "Fixing, extending and maintaining existing software."],
              ].map(([Icon,title,text]) => { const I=Icon as typeof Code2; return <div key={String(title)} className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5"><I className="h-5 w-5 text-[#79a7ff]"/><p className="mt-5 font-black text-white">{String(title)}</p><p className="mt-2 text-sm font-medium leading-6 text-white/34">{String(text)}</p></div>; })}
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1460px] overflow-hidden rounded-[2rem] border border-[#79a7ff]/20 bg-gradient-to-br from-[#17233d] via-[#111827] to-[#0c1118] p-7 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[.18em] text-[#9fbdff]">{es ? "Contacto" : "Contact"}</p>
              <h2 className="mt-4 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-.055em] md:text-6xl">{es ? "Busco oportunidades part-time, pasantías y proyectos técnicos." : "Looking for part-time roles, internships and technical projects."}</h2>
              <p className="mt-5 max-w-2xl text-sm font-medium leading-7 text-white/45">{es ? "Podés entrar a los proyectos, probar las demos y ver con bastante claridad qué hice en cada uno. Si pensás que puedo encajar en una oportunidad o proyecto, escribime." : "You can review the case studies, try the interactive demos and contact me directly about a role or project."}</p>
            </div>
            <div className="lg:justify-self-end"><ContactActions /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
