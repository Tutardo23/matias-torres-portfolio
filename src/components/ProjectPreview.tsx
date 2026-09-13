import type { Project } from "@/lib/projects";

export default function ProjectPreview({ project }: { project: Project }) {
  const common = "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f17] shadow-2xl";

  if (project.slug === "hay-pique") {
    return (
      <div className={`${common} flex h-48 flex-col justify-between bg-[#f7f4e9] p-6 text-[#27383b]`} aria-hidden="true">
        <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-widest">Fundación</span><span className="h-3 w-3 rounded-full bg-[#23adba]" /></div>
        <p className="text-4xl font-black tracking-tight">¡Hay Pique!</p>
        <div className="flex items-center justify-between border-t border-[#27383b]/15 pt-3"><span className="text-xs font-bold">haypique.org</span><span className="text-sm text-[#16848f]">↗</span></div>
      </div>
    );
  }

  if (project.slug === "network-insights") {
    return (
      <div className={`${common} h-48 bg-[#edf4ff] p-4 text-[#123868]`} aria-hidden="true">
        <div className="flex items-center justify-between"><div className="h-3 w-24 rounded bg-[#1d64ff]/20"/><div className="h-7 w-7 rounded-full border-2 border-[#1d64ff]/30"/></div>
        <div className="mt-4 grid grid-cols-3 gap-2"><div className="h-16 rounded-xl bg-white shadow-sm"/><div className="h-16 rounded-xl bg-white shadow-sm"/><div className="h-16 rounded-xl bg-white shadow-sm"/></div>
        <div className="mt-2 grid grid-cols-[1.1fr_.9fr] gap-2"><div className="h-20 rounded-xl bg-white shadow-sm p-3"><div className="h-2 w-16 rounded bg-[#1d64ff]/30"/><div className="mt-3 h-8 rounded bg-gradient-to-r from-emerald-200 via-amber-100 to-rose-100"/></div><div className="h-20 rounded-xl bg-white shadow-sm p-3"><div className="h-2 w-20 rounded bg-[#1d64ff]/30"/><div className="mt-3 flex items-end gap-1"><span className="h-7 flex-1 rounded bg-emerald-400"/><span className="h-10 flex-1 rounded bg-emerald-500"/><span className="h-5 flex-1 rounded bg-blue-400"/></div></div></div>
      </div>
    );
  }

  if (project.slug === "tournament-platform") {
    return (
      <div className={`${common} h-48 bg-[#f6f4ee] p-4 text-[#151711]`} aria-hidden="true">
        <div className="flex justify-between"><div><div className="h-3 w-24 rounded bg-[#151711]/80"/><div className="mt-2 h-2 w-16 rounded bg-[#d7c77a]"/></div><div className="flex gap-1"><span className="h-6 w-14 rounded-full bg-[#151711]"/><span className="h-6 w-14 rounded-full border border-[#ded9cc] bg-white"/></div></div>
        <div className="mt-4 rounded-2xl bg-[#151711] p-3 text-white"><div className="grid grid-cols-[1fr_auto_1fr] items-center text-center"><div className="text-xs font-black">ATLAS</div><div className="text-2xl font-black">2 — 1</div><div className="text-xs font-black">ORION</div></div><div className="mt-2 text-center text-[9px] font-black text-[#d7c77a]">12:36 · EN JUEGO</div></div>
        <div className="mt-2 grid grid-cols-3 gap-2"><div className="h-8 rounded-lg bg-white"/><div className="h-8 rounded-lg bg-white"/><div className="h-8 rounded-lg bg-white"/></div>
      </div>
    );
  }

  if (project.slug === "organization") {
    return (
      <div className={`${common} h-48 bg-[#eef5ff]`} aria-hidden="true">
        <div className="absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(#64748b 1px,transparent 1px)",backgroundSize:"14px 14px"}}/>
        <div className="absolute left-1/2 top-6 w-28 -translate-x-1/2 rounded-xl bg-[#1d4ed8] p-2 text-white shadow-xl"><div className="text-[7px] opacity-70">Dirección</div><div className="text-[9px] font-black">Dirección General</div></div>
        <div className="absolute left-1/2 top-[70px] h-7 w-px -translate-x-1/2 bg-slate-400"/><div className="absolute left-[25%] right-[25%] top-[97px] h-px bg-slate-400"/>
        <div className="absolute left-[18%] top-[98px] w-24 rounded-xl bg-[#0f766e] p-2 text-white shadow-lg"><div className="text-[8px] font-black">Académica</div><div className="mt-1 h-1 w-12 rounded bg-white/35"/></div><div className="absolute right-[18%] top-[98px] w-24 rounded-xl bg-[#b45309] p-2 text-white shadow-lg"><div className="text-[8px] font-black">Desarrollo</div><div className="mt-1 h-1 w-12 rounded bg-white/35"/></div>
      </div>
    );
  }

  if (project.slug === "survey-platform") {
    return (
      <div className={`${common} h-48 bg-[#0B1220] p-4 text-white`} aria-hidden="true"><div className="flex gap-3"><div className="w-14 rounded-xl bg-[#111a2c]"/><div className="flex-1"><div className="h-3 w-24 rounded bg-[#C84B31]"/><div className="mt-4 grid grid-cols-3 gap-2"><div className="h-14 rounded-xl bg-white/5"/><div className="h-14 rounded-xl bg-white/5"/><div className="h-14 rounded-xl bg-white/5"/></div><div className="mt-3 h-16 rounded-xl bg-white/5"/></div></div></div>
    );
  }

  return (
    <div className={`${common} h-48 bg-[#0c111d] p-4 text-white`} aria-hidden="true"><div className="grid h-full grid-cols-[76px_1fr] gap-3"><div className="rounded-xl bg-white/5"/><div className="flex flex-col rounded-xl border border-white/10 bg-[#121826] p-3"><div className="h-3 w-28 rounded bg-[#7c8cff]/60"/><div className="mt-4 w-3/4 rounded-xl bg-white/5 p-3"><div className="h-2 w-full rounded bg-white/15"/><div className="mt-2 h-2 w-2/3 rounded bg-white/10"/></div><div className="mt-auto ml-auto w-2/3 rounded-xl bg-[#7c8cff]/15 p-3"><div className="h-2 w-full rounded bg-[#7c8cff]/30"/></div></div></div></div>
  );
}
