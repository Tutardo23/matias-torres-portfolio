"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Bot, Braces, ChartNoAxesCombined, Network, ShieldCheck } from "lucide-react";
import { useLocale } from "./LocaleProvider";

const buildItems = [
  { icon: Network, es: "Herramientas internas", en: "Internal tools", meta: "Next.js · PostgreSQL" },
  { icon: ChartNoAxesCombined, es: "Dashboards y datos", en: "Dashboards & data", meta: "Analytics · CSV/XLSX" },
  { icon: Bot, es: "IA aplicada", en: "Applied AI", meta: "Gemini · Workflows" },
  { icon: Braces, es: "Full-stack", en: "Full-stack", meta: "TypeScript · APIs" },
];

export default function Hero() {
  const { lang } = useLocale();
  const es = lang === "es";
  return (
    <section className="portfolio-glow relative min-h-[820px] overflow-hidden border-b border-white/[.06] bg-[#080b10] px-5 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
      <div className="portfolio-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1460px]">
        <div className="grid gap-12 xl:grid-cols-[1.08fr_.92fr] xl:items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.045] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.15em] text-white/55">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,.65)]" />
              {es ? "Tucumán, Argentina · 3.er año · Disponible part-time" : "Tucumán, Argentina · 3rd year · Available part-time"}
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .04 }} className="mt-9 text-sm font-extrabold uppercase tracking-[.18em] text-[#79a7ff]">
              Matías Torres · Ingeniería Informática · Full-Stack Developer
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .08 }} className="mt-5 max-w-5xl text-[clamp(3.5rem,8.7vw,8rem)] font-black leading-[.91] tracking-[-.07em] text-white">
              {es ? <>Hago software para <span className="text-white/38">problemas reales.</span></> : <>I build software for <span className="text-white/38">real problems.</span></>}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .14 }} className="mt-8 max-w-3xl text-lg font-medium leading-8 text-white/52 md:text-xl">
              {es
                ? "Me gusta entender cómo funciona un proceso de verdad, hablar con quienes lo usan y convertirlo en software que les haga el trabajo más simple. Desarrollo aplicaciones full-stack, herramientas internas, dashboards, automatizaciones e integraciones con IA."
                : "I build full-stack applications, internal tools, dashboards, automation and AI integrations. I focus on understanding the full process and turning it into software that is clear, usable and maintainable."}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .19 }} className="mt-9 flex flex-wrap gap-3">
              <a href="#proyectos" className="inline-flex items-center gap-3 rounded-xl bg-[#79a7ff] px-5 py-3.5 text-sm font-black text-[#07101f] transition hover:bg-[#a7c3ff]">
                {es ? "Ver proyectos" : "View projects"}<ArrowDownRight className="h-4 w-4" />
              </a>
              <a href="#sobre-mi" className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-5 py-3.5 text-sm font-black text-white transition hover:bg-white/[.08]">
                {es ? "Cómo trabajo" : "How I work"}
              </a>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: .97, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .65, delay: .12 }} className="relative mx-auto w-full max-w-[660px]">
            <div className="absolute -inset-8 rounded-[3rem] bg-[#527cf5]/10 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-[2rem]">
              <div className="flex items-center justify-between border-b border-white/[.07] px-5 py-4">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-red-400/80"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300/80"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80"/></div>
                <span className="text-[10px] font-bold uppercase tracking-[.18em] text-white/28">TORR / selected systems</span>
              </div>
              <div className="p-4 md:p-5">
                <div className="rounded-2xl border border-white/[.07] bg-[#0d131c] p-5">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#79a7ff]">{es ? "Experiencia aplicada" : "Applied experience"}</p>
                      <p className="mt-2 text-2xl font-black tracking-[-.04em] text-white">{es ? "De una necesidad concreta a un sistema que se puede usar." : "From data and processes to usable systems."}</p>
                    </div>
                    <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-400" />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {buildItems.map(({ icon: Icon, es: labelEs, en, meta }, index) => (
                      <motion.div key={labelEs} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 + index * .06 }} className="rounded-xl border border-white/[.07] bg-white/[.035] p-4">
                        <Icon className="h-5 w-5 text-[#79a7ff]" />
                        <p className="mt-4 text-sm font-black text-white">{es ? labelEs : en}</p>
                        <p className="mt-1 text-[11px] font-semibold text-white/30">{meta}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
                  <div className="rounded-xl border border-white/[.07] bg-white/[.025] px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[.15em] text-white/25">{es ? "Enfoque" : "Focus"}</p>
                    <p className="mt-1 text-sm font-bold text-white/68">Internal tools · Implementation · Automation</p>
                  </div>
                  <div className="grid min-w-20 place-items-center rounded-xl border border-[#79a7ff]/20 bg-[#79a7ff]/10 px-4 text-xs font-black text-[#a8c4ff]">TORR</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
