"use client";

import { FormEvent, useMemo, useState } from "react";
import CaseShell from "@/components/CaseShell";
import { projects } from "@/lib/projects";
import { useLocale } from "@/components/LocaleProvider";
import { ArrowLeft, ArrowRight, BarChart2, CheckCircle2, ChevronRight, ClipboardList, LayoutDashboard, LogOut, Plus, Send, TrendingUp, X } from "lucide-react";

const project = projects.find((item) => item.slug === "survey-platform")!;
type Section = "dashboard" | "surveys" | "results";
type Survey = { id: number; title: string; status: "ACTIVE" | "DRAFT" | "CLOSED"; updated: string; recipients: number; completed: number };

const initialSurveys: Survey[] = [
  { id: 1, title: "Encuesta de experiencia 2026", status: "ACTIVE", updated: "hoy, 12:40", recipients: 248, completed: 191 },
  { id: 2, title: "Jornada de capacitación", status: "DRAFT", updated: "ayer, 18:10", recipients: 0, completed: 0 },
  { id: 3, title: "Evaluación de servicio", status: "CLOSED", updated: "27/08/2026", recipients: 132, completed: 104 },
];

export default function SurveyDemo() {
  const { lang } = useLocale();
  const es = lang === "es";
  const [section, setSection] = useState<Section>("dashboard");
  const [surveys, setSurveys] = useState<Survey[]>(initialSurveys);
  const [selected, setSelected] = useState<Survey | null>(null);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [signedOut, setSignedOut] = useState(false);

  const totalRecipients = useMemo(() => surveys.reduce((acc, survey) => acc + survey.recipients, 0), [surveys]);
  const totalCompleted = useMemo(() => surveys.reduce((acc, survey) => acc + survey.completed, 0), [surveys]);
  const stats = [
    { label: es ? "Encuestas totales" : "Total surveys", value: surveys.length, icon: ClipboardList, color: "text-blue-400" },
    { label: es ? "Activas ahora" : "Active now", value: surveys.filter((survey) => survey.status === "ACTIVE").length, icon: TrendingUp, color: "text-green-400" },
    { label: es ? "Enviadas" : "Sent", value: totalRecipients, icon: Send, color: "text-amber-400" },
    { label: es ? "Tasa de respuesta" : "Response rate", value: totalRecipients ? `${Math.round((totalCompleted / totalRecipients) * 100)}%` : "0%", icon: CheckCircle2, color: "text-[#C84B31]" },
  ];

  const createSurvey = (event: FormEvent) => {
    event.preventDefault();
    if (!newTitle.trim()) return;
    const survey: Survey = { id: Date.now(), title: newTitle.trim(), status: "DRAFT", updated: es ? "recién creada" : "just created", recipients: 0, completed: 0 };
    setSurveys((current) => [survey, ...current]);
    setNewTitle("");
    setCreating(false);
    setSelected(survey);
  };

  if (signedOut) {
    return <CaseShell project={project}><div className="grid min-h-[680px] place-items-center bg-[#0B1220] p-6 text-white"><div className="max-w-md rounded-3xl border border-white/10 bg-white/[.04] p-8 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#C84B31] font-black">T</div><h2 className="mt-5 text-2xl font-black">{es ? "Sesión de demo cerrada" : "Demo session closed"}</h2><p className="mt-3 text-sm leading-6 text-white/45">{es ? "No hay autenticación real. Podés volver a entrar para seguir probando la interfaz." : "There is no real authentication. Re-enter to keep testing the interface."}</p><button onClick={() => setSignedOut(false)} className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-black text-[#0B1220]">{es ? "Volver a entrar" : "Sign in again"}</button></div></div></CaseShell>;
  }

  return (
    <CaseShell project={project}>
      <div className="flex min-h-[760px] bg-[#0B1220] text-white">
        <aside className="hidden w-56 shrink-0 flex-col border-r border-white/[0.06] bg-[#0f1728] md:flex">
          <div className="flex h-14 items-center gap-2.5 border-b border-white/[0.06] px-5"><div className="h-1.5 w-1.5 rounded-full bg-[#C84B31]" /><span className="text-lg font-black tracking-[.16em]">TORR</span><span className="text-xs text-white/20">·</span><span className="text-[10px] font-semibold uppercase tracking-widest text-white/35">Survey</span></div>
          <nav className="flex-1 space-y-1 p-3">
            {[
              ["dashboard", LayoutDashboard, es ? "Dashboard" : "Dashboard"],
              ["surveys", ClipboardList, es ? "Encuestas" : "Surveys"],
              ["results", BarChart2, es ? "Resultados" : "Results"],
            ].map(([key, Icon, label]) => { const I = Icon as typeof LayoutDashboard; const active = section === key; return <button key={String(key)} onClick={() => { setSection(key as Section); setSelected(null); }} className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition ${active ? "border-[#C84B31]/20 bg-[#C84B31]/10 text-[#e76e55]" : "border-transparent text-white/40 hover:bg-white/5 hover:text-white/75"}`}><I size={16} />{String(label)}{active ? <ChevronRight size={12} className="ml-auto" /> : null}</button>; })}
          </nav>
          <div className="border-t border-white/[0.06] p-3"><div className="mb-1 flex items-center gap-2.5 px-3 py-2"><div className="grid h-7 w-7 place-items-center rounded-full bg-[#C84B31] text-[11px] font-semibold">M</div><div><p className="text-xs font-medium text-white/80">Matías</p><p className="text-[10px] text-white/30">demo@torr.dev</p></div></div><button onClick={() => setSignedOut(true)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/30 transition hover:bg-red-500/5 hover:text-red-300"><LogOut size={15} />{es ? "Salir" : "Sign out"}</button></div>
        </aside>

        <main className="flex-1 overflow-auto p-5 md:p-8">
          <div className="mx-auto max-w-6xl">
            {selected ? <SurveyDetail survey={selected} es={es} onBack={() => setSelected(null)} onActivate={() => { setSurveys((items) => items.map((item) => item.id === selected.id ? { ...item, status: "ACTIVE", recipients: Math.max(item.recipients, 180), updated: es ? "hoy" : "today" } : item)); setSelected((current) => current ? { ...current, status: "ACTIVE", recipients: Math.max(current.recipients, 180) } : current); }} /> : section === "dashboard" ? <Dashboard surveys={surveys} stats={stats} es={es} onCreate={() => setCreating(true)} onOpen={setSelected} onViewAll={() => setSection("surveys")} /> : section === "surveys" ? <SurveyList surveys={surveys} es={es} onCreate={() => setCreating(true)} onOpen={setSelected} /> : <Results surveys={surveys} es={es} />}
          </div>
        </main>

        {creating ? <div className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-5 backdrop-blur-sm"><form onSubmit={createSurvey} className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#111a2c] p-6 shadow-2xl"><div className="flex items-center justify-between"><div><p className="text-[10px] font-black uppercase tracking-widest text-[#C84B31]">{es ? "Nueva encuesta" : "New survey"}</p><h3 className="mt-2 text-2xl font-black">{es ? "Crear borrador" : "Create draft"}</h3></div><button type="button" aria-label={es ? "Cerrar" : "Close"} onClick={() => setCreating(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white/5"><X className="h-4 w-4" /></button></div><label className="mt-6 block text-xs font-bold text-white/50">{es ? "Título" : "Title"}</label><input aria-label={es ? "Título de la encuesta" : "Survey title"} autoFocus value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder={es ? "Ej. Encuesta de satisfacción" : "e.g. Satisfaction survey"} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#C84B31]/60" /><div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-bold text-white/50">{es ? "Cancelar" : "Cancel"}</button><button type="submit" className="rounded-xl bg-[#C84B31] px-4 py-2.5 text-sm font-black">{es ? "Crear encuesta" : "Create survey"}</button></div></form></div> : null}
      </div>
    </CaseShell>
  );
}

function Dashboard({ surveys, stats, es, onCreate, onOpen, onViewAll }: { surveys: Survey[]; stats: Array<{ label: string; value: string | number; icon: typeof ClipboardList; color: string }>; es: boolean; onCreate: () => void; onOpen: (survey: Survey) => void; onViewAll: () => void }) {
  return <><div className="mb-10 flex items-center justify-between"><div><p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-[#C84B31]">{es ? "Panel principal" : "Main dashboard"}</p><h2 className="text-2xl font-semibold text-white">{es ? "Hola, Matías 👋" : "Hi, Matías 👋"}</h2></div><button onClick={onCreate} className="flex items-center gap-2 rounded-lg bg-[#C84B31] px-5 py-2.5 text-sm font-medium text-white"><Plus size={15} />{es ? "Nueva encuesta" : "New survey"}</button></div><div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map((stat) => <div key={stat.label} className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-5"><div className="mb-3 flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-wider text-white/35">{stat.label}</span><stat.icon size={15} className={stat.color} /></div><p className={`text-3xl font-semibold ${stat.color}`}>{stat.value}</p></div>)}</div><div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">{es ? "Encuestas recientes" : "Recent surveys"}</h3><button onClick={onViewAll} className="flex items-center gap-1 text-xs text-[#C84B31]">{es ? "Ver todas" : "View all"}<ArrowRight size={12} /></button></div><SurveyRows surveys={surveys.slice(0, 4)} es={es} onOpen={onOpen} /></>;
}

function SurveyList({ surveys, es, onCreate, onOpen }: { surveys: Survey[]; es: boolean; onCreate: () => void; onOpen: (survey: Survey) => void }) {
  return <><div className="flex items-end justify-between gap-4"><div><p className="text-[11px] font-black uppercase tracking-widest text-[#C84B31]">{es ? "Gestión" : "Management"}</p><h2 className="mt-2 text-3xl font-black">{es ? "Encuestas" : "Surveys"}</h2><p className="mt-2 text-sm text-white/40">{es ? "Abrí cualquier encuesta para revisar su estado y simular su publicación." : "Open any survey to review its status and simulate publishing it."}</p></div><button onClick={onCreate} className="flex items-center gap-2 rounded-xl bg-[#C84B31] px-4 py-3 text-sm font-black"><Plus className="h-4 w-4" />{es ? "Nueva" : "New"}</button></div><div className="mt-7"><SurveyRows surveys={surveys} es={es} onOpen={onOpen} /></div></>;
}

function SurveyRows({ surveys, es, onOpen }: { surveys: Survey[]; es: boolean; onOpen: (survey: Survey) => void }) {
  return <div className="space-y-2">{surveys.map((survey) => { const badge = survey.status === "ACTIVE" ? "border-green-500/20 bg-green-500/10 text-green-400" : survey.status === "DRAFT" ? "border-amber-500/20 bg-amber-500/10 text-amber-400" : "border-white/10 bg-white/10 text-white/40"; const label = survey.status === "ACTIVE" ? (es ? "Activa" : "Active") : survey.status === "DRAFT" ? (es ? "Borrador" : "Draft") : (es ? "Cerrada" : "Closed"); return <button key={survey.id} onClick={() => onOpen(survey)} className="flex w-full items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.04] p-5 text-left transition hover:border-white/[0.14] hover:bg-white/[0.06]"><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white/90">{survey.title}</p><p className="mt-0.5 text-xs text-white/30">{es ? "Actualizada" : "Updated"} {survey.updated} · {survey.recipients} {es ? "destinatarios" : "recipients"}</p></div><span className={`rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${badge}`}>{label}</span><ArrowRight size={14} className="text-white/20" /></button>; })}</div>;
}

function SurveyDetail({ survey, es, onBack, onActivate }: { survey: Survey; es: boolean; onBack: () => void; onActivate: () => void }) {
  const rate = survey.recipients ? Math.round((survey.completed / survey.recipients) * 100) : 0;
  return <><button onClick={onBack} className="inline-flex items-center gap-2 text-xs font-black text-white/45 hover:text-white"><ArrowLeft className="h-4 w-4" />{es ? "Volver" : "Back"}</button><div className="mt-5 rounded-2xl border border-white/10 bg-white/[.04] p-6"><div className="flex flex-wrap items-start justify-between gap-5"><div><p className="text-[10px] font-black uppercase tracking-widest text-[#C84B31]">{es ? "Encuesta" : "Survey"}</p><h2 className="mt-2 text-3xl font-black">{survey.title}</h2><p className="mt-2 text-sm text-white/40">{survey.recipients} {es ? "destinatarios" : "recipients"} · {survey.completed} {es ? "respuestas" : "responses"}</p></div>{survey.status !== "ACTIVE" ? <button onClick={onActivate} className="rounded-xl bg-green-500 px-4 py-3 text-sm font-black text-[#07140d]">{es ? "Publicar demo" : "Publish demo"}</button> : <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-black text-green-300">{es ? "Activa" : "Active"}</span>}</div><div className="mt-8 grid gap-4 md:grid-cols-3">{[[es ? "Tasa de respuesta" : "Response rate", `${rate}%`], [es ? "Completadas" : "Completed", survey.completed], [es ? "Pendientes" : "Pending", Math.max(0, survey.recipients - survey.completed)]].map(([label, value]) => <div key={String(label)} className="rounded-xl border border-white/10 bg-[#0f1728] p-5"><p className="text-[10px] font-black uppercase tracking-widest text-white/30">{label}</p><p className="mt-2 text-3xl font-black text-white">{value}</p></div>)}</div></div></>;
}

function Results({ surveys, es }: { surveys: Survey[]; es: boolean }) {
  return <><div><p className="text-[11px] font-black uppercase tracking-widest text-[#C84B31]">Analytics</p><h2 className="mt-2 text-3xl font-black">{es ? "Resultados" : "Results"}</h2></div><div className="mt-7 grid gap-4 md:grid-cols-3">{surveys.map((survey) => { const rate = survey.recipients ? Math.round((survey.completed / survey.recipients) * 100) : 0; return <div key={survey.id} className="rounded-2xl border border-white/10 bg-white/[.04] p-5"><p className="text-sm font-black">{survey.title}</p><div className="mt-5 h-2 rounded-full bg-white/5"><div className="h-full rounded-full bg-[#C84B31]" style={{ width: `${rate}%` }} /></div><div className="mt-3 flex justify-between text-xs font-bold text-white/35"><span>{survey.completed}/{survey.recipients || 0}</span><span>{rate}%</span></div></div>; })}</div></>;
}
