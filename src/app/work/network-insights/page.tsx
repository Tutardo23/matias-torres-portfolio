"use client";

import { useMemo, useState } from "react";
import CaseShell from "@/components/CaseShell";
import { projects } from "@/lib/projects";
import { useLocale } from "@/components/LocaleProvider";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpenText,
  Building2,
  ChevronDown,
  ClipboardList,
  FileText,
  Folder,
  GitCompareArrows,
  Heart,
  Home,
  Info,
  LayoutDashboard,
  Menu,
  MessageCircleMore,
  MoreVertical,
  Network,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const project = projects.find((item) => item.slug === "network-insights")!;

type View = "hub" | "director" | "analytics" | "opinions" | "families" | "reports";

type DemoProject = {
  id: string;
  title: string;
  subtitle: string;
  year: number;
  group: "Varones" | "Mujeres" | "Jardines";
};

const demoProjects: DemoProject[] = [
  { id: "v26", title: "Varones - 2026", subtitle: "Espacio de trabajo de la red · datos demo", year: 2026, group: "Varones" },
  { id: "v25", title: "Varones - 2025", subtitle: "Histórico consolidado", year: 2025, group: "Varones" },
  { id: "v24", title: "Varones - 2024", subtitle: "Histórico consolidado", year: 2024, group: "Varones" },
  { id: "v23", title: "Varones 2023", subtitle: "Histórico consolidado", year: 2023, group: "Varones" },
  { id: "v22", title: "Varones - 2022", subtitle: "Histórico consolidado", year: 2022, group: "Varones" },
];

const npsSchools = [
  { name: "Colegio Horizonte", value: 62 },
  { name: "Colegio del Plata", value: 60 },
  { name: "Colegio Pioneros", value: 54 },
  { name: "Colegio del Norte", value: 46 },
  { name: "Colegio del Parque", value: 37 },
  { name: "Colegio Central", value: 25 },
];

const themes = [
  { name: "Acompañamiento", value: 89 },
  { name: "Docencia", value: 84 },
  { name: "Comunicación", value: 76 },
  { name: "Actividades", value: 82 },
  { name: "Infraestructura", value: 68 },
];

const comments = [
  { id: 1, score: 10, school: "Colegio Horizonte", type: "Promotor", text: "Valoramos mucho la cercanía y el acompañamiento del equipo durante todo el año." },
  { id: 2, score: 9, school: "Colegio del Plata", type: "Promotor", text: "La comunicación fue más clara y ordenada. Se nota el trabajo de seguimiento." },
  { id: 3, score: 6, school: "Colegio Central", type: "Satisfecho", text: "Hay actividades muy buenas, aunque algunas comunicaciones podrían llegar con más anticipación." },
  { id: 4, score: 4, school: "Colegio del Parque", type: "Insatisfecho", text: "Necesitamos mayor previsibilidad con los cambios de agenda y horarios." },
];

function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`${compact ? "h-9 w-14" : "h-10 w-20"} flex items-center justify-center rounded-lg bg-white px-2 shadow-sm`}>
        <span className="font-black italic tracking-[-.08em] text-[#0b62b6]">RED</span>
      </div>
      <div className="h-7 w-px bg-blue-200" />
      <div className="flex items-center gap-2">
        <div className="flex h-8 items-end gap-[2px]">
          {[9, 16, 24, 13, 20, 27].map((h, i) => <span key={i} className="w-[2px] bg-[#26b9f5]" style={{ height: h }} />)}
        </div>
        <div className="leading-none">
          <p className="text-[12px] font-black tracking-tight text-[#1e4d87]">AUDIRE</p>
          <p className="mt-1 text-[6px] font-bold uppercase tracking-[.08em] text-slate-400">Escucha activa</p>
        </div>
      </div>
    </div>
  );
}

function Hub({ onOpen, onNavigate }: { onOpen: () => void; onNavigate: (view: View) => void }) {
  const [audience, setAudience] = useState<"familias" | "alumnos" | "colaboradores">("familias");
  const [notice, setNotice] = useState<string | null>(null);
  const audienceLabel = audience === "familias" ? "Audire Familias" : audience === "alumnos" ? "Audire Alumnos" : "Audire Colaboradores";
  return (
    <div className="min-h-[980px] bg-[#f1f6fc] text-[#12233b]">
      <div className="border-b border-blue-200/80 bg-[#eaf3ff]">
        <div className="mx-auto flex h-[86px] max-w-[1380px] items-center justify-between px-6 md:px-9">
          <BrandLockup />
          <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-blue-200 bg-white shadow-sm">
            <div className="grid h-9 w-9 place-items-center rounded-full border border-blue-300 text-xs font-black text-blue-700">A</div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-6 py-9 md:px-9 md:py-11">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
          {[{key:"familias",label:"Audire Familias"},{key:"alumnos",label:"Audire Alumnos"},{key:"colaboradores",label:"Audire Colaboradores"}].map((item)=><button key={item.key} onClick={()=>{setAudience(item.key as typeof audience);setNotice(item.key==="familias"?null:"Esta pestaña es una vista demo. El caso principal del portfolio usa Familias.")}} className={`rounded-lg px-5 py-3 text-xs font-black transition ${audience===item.key?"bg-[#1769ff] text-white shadow-sm":"text-slate-500 hover:bg-slate-50"}`}>{item.label}</button>)}
        </div>

        <div className="mt-7 flex flex-wrap items-start justify-between gap-5">
          <div>
            <h2 className="text-[32px] font-black tracking-[-.045em] text-[#10243f]">{audienceLabel}</h2>
            <p className="mt-1.5 max-w-[610px] text-sm font-medium leading-5 text-[#4d6785]">Seleccioná un espacio de trabajo para acceder al panel de control, ver encuestas y realizar análisis avanzados.</p>
          </div>
          <button onClick={()=>onNavigate("analytics")} className="mt-7 inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-[#edf3ff] px-5 py-3 text-xs font-black text-[#2c32d7]">
            <GitCompareArrows className="h-4 w-4" /> Comparar proyectos
          </button>
        </div>

        <button onClick={()=>onNavigate("reports")} className="mt-8 flex w-[290px] items-center gap-3 rounded-xl border border-blue-100 bg-white px-4 py-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef5ff] text-[#1769ff]"><Folder className="h-5 w-5" /></div>
          <div className="flex-1">
            <p className="text-[9px] font-black uppercase tracking-[.14em] text-[#1769ff]">Informes y materiales</p>
            <p className="text-sm font-black text-[#10243f]">Informes de familias</p>
          </div>
          <ArrowRight className="h-4 w-4 text-[#1769ff]" />
        </button>

        <button onClick={()=>setNotice("En la aplicación real este botón crea una nueva base/proyecto. En la demo no persiste datos.")} className="mt-5 grid h-[205px] w-[235px] place-items-center rounded-[28px] border border-dashed border-blue-200 bg-[#edf5ff]/55 text-left transition hover:bg-[#e6f1ff]">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#d9e9ff] text-[#1769ff]"><Plus className="h-6 w-6" /></div>
            <p className="mt-4 text-sm font-black text-[#203ccf]">Nuevo Proyecto</p>
            <p className="mt-1 text-xs font-semibold text-[#1769ff]">Crear base de datos</p>
          </div>
        </button>

        {notice ? <div className="mt-4 flex max-w-xl items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-bold text-blue-700"><span>{notice}</span><button onClick={()=>setNotice(null)} className="text-blue-500">×</button></div> : null}

        <div className="mt-5 flex items-center justify-between rounded-[22px] border border-blue-100 bg-gradient-to-r from-[#edf5ff] to-white px-5 py-4 shadow-sm">
          <div>
            <p className="text-base font-black text-[#10243f]">Colegios de varones</p>
            <p className="mt-1 text-xs font-semibold text-[#55708d]">Proyectos organizados por año.</p>
          </div>
          <span className="rounded-full border border-blue-100 bg-[#edf5ff] px-4 py-1.5 text-[9px] font-black uppercase tracking-[.1em] text-[#203ccf]">5 proyectos</span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {demoProjects.map((item, index) => (
            <button key={item.id} onClick={onOpen} className="group min-h-[215px] rounded-[30px] border border-white bg-white p-5 text-left shadow-[0_18px_44px_rgba(20,70,120,.06)] transition hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(20,70,120,.12)]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf2f8] text-[#60778f]"><Folder className="h-5 w-5" /></div>
              <div className="mt-4 flex h-6 items-end"><div className="flex h-5 items-end gap-[1px]">{[5,10,15,8,12].map((h,i)=><span key={i} className="w-[2px] bg-[#39c0f4]" style={{height:h}} />)}</div><span className="ml-1 text-[6px] font-black text-[#537095]">AUDIRE</span></div>
              <p className="mt-1 text-[16px] font-black tracking-[-.03em] text-[#12243d]">{item.title}</p>
              <p className="mt-2 min-h-9 text-[11px] font-medium leading-4 text-[#657b94]">{item.subtitle}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-[11px] font-black text-[#394d64]">
                <span>{index === 0 ? "Ingresar al panel" : "Abrir histórico demo"}</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Gauge({ value = 42 }: { value?: number }) {
  const normalized = Math.max(-100, Math.min(100, value));
  const angle = -135 + ((normalized + 100) / 200) * 270;
  const label = value > 0 ? `+${value}` : String(value);
  return (
    <div className="mx-auto w-[240px]">
      <svg viewBox="0 0 240 168" className="h-auto w-full" aria-label={`NPS ${label}`}>
        <path d="M38 108 A82 82 0 0 1 202 108" fill="none" stroke="#ffe086" strokeWidth="18" strokeLinecap="round" />
        <path d="M120 26 A82 82 0 0 1 202 108" fill="none" stroke="#9fecc9" strokeWidth="18" strokeLinecap="round" />
        <line x1="120" y1="108" x2="120" y2="48" stroke="#3c7ef5" strokeWidth="4" strokeLinecap="round" transform={`rotate(${angle} 120 108)`} />
        <circle cx="120" cy="108" r="6" fill="#3c7ef5" />
        <text x="31" y="129" fontSize="8" fill="#ef4444" fontWeight="900">-100</text>
        <text x="194" y="129" fontSize="8" fill="#16a34a" fontWeight="900">+100</text>
        <text x="120" y="151" textAnchor="middle" fontSize="34" fill="#377cf4" fontWeight="900">{label}</text>
      </svg>
      <p className="-mt-1 text-center text-[10px] font-black uppercase tracking-[.12em] text-slate-400">1164 respuestas</p>
    </div>
  );
}

function DirectorView({ onBack, onNavigate }: { onBack: () => void; onNavigate: (view: View) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState<"director" | "equipo">("director");
  const [compare, setCompare] = useState("");
  const schools = ["Todos los colegios", "Colegio Horizonte", "Colegio del Plata", "Colegio Pioneros"];
  const [schoolIndex, setSchoolIndex] = useState(0);
  const [officeView, setOfficeView] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [npsMode, setNpsMode] = useState<"polo" | "historicos">("polo");
  const historicNps = [{name:"2026",value:42},{name:"2025",value:35},{name:"2024",value:31},{name:"2023",value:25},{name:"2022",value:19}];
  const npsData = npsMode === "polo" ? npsSchools : historicNps;
  const currentSchool = schools[schoolIndex];

  return (
    <div className="min-h-[1250px] bg-[#f4f7fb] text-[#11233f]">
      <div className="border-b border-blue-200/80 bg-[#eaf3ff] shadow-[0_2px_8px_rgba(48,94,150,.04)]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-7">
          <div className="flex min-h-[78px] flex-wrap items-center justify-between gap-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={onBack} className="inline-flex h-11 items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 text-xs font-black text-[#345271] shadow-sm"><ArrowLeft className="h-4 w-4" /> Volver</button>
              <div className="rounded-xl bg-white px-3 py-2 shadow-sm"><BrandLockup compact /></div>
              <div className="hidden h-8 w-px bg-blue-200 md:block" />
              <div className="flex items-center gap-2"><span className="text-xl font-black tracking-[-.04em] text-[#1769ff]">Varones - 2026</span><span className="rounded-md border border-violet-200 bg-violet-50 px-2 py-1 text-[9px] font-black uppercase tracking-[.08em] text-violet-600">Familias</span></div>
              <button onClick={()=>setSchoolIndex((schoolIndex+1)%schools.length)} title="Tocá para cambiar de colegio" className="inline-flex h-11 items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 text-xs font-black text-[#315275] shadow-sm"><ShieldCheck className="h-4 w-4 text-[#1769ff]" /><Building2 className="h-4 w-4 text-[#1769ff]" /> {currentSchool} <ChevronDown className="h-4 w-4 text-[#1769ff]" /></button>
            </div>
            <div className="relative flex items-center gap-3">
              <button onClick={()=>setMenuOpen(!menuOpen)} className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-xs font-black text-[#314b67] shadow-sm"><MoreVertical className="h-4 w-4 text-[#1769ff]" /> Menú</button>
              <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-blue-200 bg-white shadow-sm"><span className="text-[8px] font-black text-blue-700">RED</span></div>
              {menuOpen && <div className="absolute right-0 top-14 z-30 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                {[
                  [LayoutDashboard, "Panel principal", "director"],
                  [BarChart3, "Analytics avanzado", "analytics"],
                  [MessageCircleMore, "Opiniones", "opinions"],
                  [Users, "Familias", "families"],
                  [FileText, "Informes", "reports"],
                ].map(([Icon,label,key])=>{const I=Icon as typeof LayoutDashboard;return <button key={String(key)} onClick={()=>{setMenuOpen(false);onNavigate(key as View)}} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-black text-slate-600 hover:bg-blue-50 hover:text-blue-700"><I className="h-4 w-4" />{String(label)}</button>})}
              </div>}
            </div>
          </div>
          <div className="flex gap-1 pb-4">
            <button onClick={()=>setMode("director")} className={`rounded-xl px-4 py-2.5 text-xs font-black shadow-sm ${mode==="director"?"bg-white text-[#1769ff]":"text-slate-500"}`}>Vista Director</button>
            <button onClick={()=>setMode("equipo")} className={`rounded-xl px-4 py-2.5 text-xs font-black ${mode==="equipo"?"bg-white text-[#1769ff] shadow-sm":"text-slate-500"}`}>Vista Equipo</button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1480px] px-5 py-7 md:px-7">
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-violet-100 bg-white px-4 py-3.5 shadow-sm">
          <div><p className="text-[9px] font-black uppercase tracking-[.16em] text-violet-600">Control de informes</p><p className="mt-1 text-xs font-bold text-[#21354e]">Probá exactamente la vista que tendrían las cuentas autorizadas de Oficina Central.</p></div>
          <div className="inline-flex rounded-xl bg-[#eef2f7] p-1"><button onClick={()=>setOfficeView(false)} className={`rounded-lg px-4 py-2 text-[10px] font-black ${!officeView?"bg-white text-[#1769ff] shadow-sm":"text-[#61748d]"}`}>Vista actual</button><button onClick={()=>setOfficeView(true)} className={`rounded-lg px-4 py-2 text-[10px] font-black ${officeView?"bg-white text-[#1769ff] shadow-sm":"text-[#61748d]"}`}>Vista Oficina Central</button></div>
        </section>

        <section className="mt-4 rounded-[24px] border border-dashed border-slate-200 bg-white/70 px-5 py-4">
          <div className="flex items-start gap-4"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eef3fa] text-[#71869e]"><FileText className="h-5 w-5" /></div><div><p className="text-[9px] font-black uppercase tracking-[.14em] text-slate-400">Vista previa Director</p><p className="mt-1 text-sm font-black text-[#13253e]">{officeView ? "Vista consolidada de Oficina Central" : currentSchool === "Todos los colegios" ? "Sin informes visibles en 2026" : `Vista de ${currentSchool}`}</p><p className="mt-1 text-xs font-medium text-[#61738a]">{officeView ? "La demo oculta datos sensibles y muestra solo indicadores consolidados." : "Tocá el selector superior para cambiar el alcance de la vista."}</p><p className="mt-2 text-[10px] font-black text-violet-600">Vista previa Director: los informes CDD son personales por correo y solo aparecen en la cuenta que los tenga asignados.</p></div></div>
        </section>

        <div className="mt-4 grid gap-4 xl:grid-cols-[.92fr_.68fr_1.16fr]">
          <section className="rounded-[28px] bg-white p-6 shadow-[0_18px_45px_rgba(31,71,111,.13)]">
            <p className="text-center text-[10px] font-black uppercase tracking-[.16em] text-slate-400">NPS general</p><Gauge value={mode === "equipo" ? 45 : 42}/>
          </section>
          <section className="flex flex-col justify-center rounded-[28px] bg-white p-6 shadow-[0_18px_45px_rgba(31,71,111,.13)]">
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#1769ff]">Participación familiar</p>
            <p className="mt-5 text-[48px] font-black leading-none tracking-[-.06em] text-[#1769ff]">{mode === "equipo" ? "46.8%" : "43.2%"}</p>
            <p className="mt-3 max-w-[290px] text-xs font-bold leading-5 text-[#60748d]">De 2313 familias, se obtuvieron 999 respuestas familiares.</p>
            <p className="mt-2 text-[10px] font-semibold text-slate-400">Cuenta familias, no encuestas individuales.</p>
          </section>
          <section className="rounded-[28px] bg-white p-6 shadow-[0_18px_45px_rgba(31,71,111,.13)]">
            <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[#1769ff]"/><h3 className="text-base font-black">Distribución de respuestas</h3></div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-emerald-50 p-5 text-center"><p className="text-[9px] font-black uppercase tracking-[.1em] text-emerald-600">Promotores</p><p className="mt-2 text-3xl font-black text-emerald-500">552</p><p className="text-xs font-black text-emerald-500">47%</p></div>
              <div className="rounded-2xl bg-amber-50 p-5 text-center"><p className="text-[9px] font-black uppercase tracking-[.1em] text-amber-600">Satisfechos</p><p className="mt-2 text-3xl font-black text-amber-500">551</p><p className="text-xs font-black text-amber-500">47%</p></div>
              <div className="rounded-2xl bg-rose-50 p-5 text-center"><p className="text-[9px] font-black uppercase tracking-[.1em] text-rose-600">Insatisfechos</p><p className="mt-2 text-3xl font-black text-rose-500">61</p><p className="text-xs font-black text-rose-500">5%</p></div>
            </div>
          </section>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_1.05fr]">
          <section className="min-h-[365px] rounded-[28px] border border-violet-100 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4 border-b border-violet-100 pb-5"><div className="flex items-start gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600"><GitCompareArrows className="h-5 w-5"/></div><div><h3 className="text-base font-black">Comparativa de Impacto</h3><p className="mt-1 text-[10px] font-bold text-violet-500">Cruzá datos para ver evolución, cambios y desvíos clave.</p></div></div><button onClick={()=>setShowHelp(!showHelp)} className="rounded-lg border border-slate-200 px-3 py-2 text-[9px] font-black uppercase tracking-[.08em] text-slate-600">ⓘ Cómo leer</button></div>{showHelp ? <div className="mt-4 rounded-xl bg-violet-50 p-3 text-[11px] font-semibold leading-5 text-violet-700">Elegí un histórico para ver diferencias de NPS, participación y promotores. Esta demo usa cifras sintéticas y no consulta la base real.</div> : null}
            <div className="mt-6 rounded-2xl border border-violet-100 bg-[#fbfcff] p-4"><p className="text-[9px] font-black uppercase tracking-[.12em] text-violet-500">Comparar contra</p><div className="relative mt-2"><select aria-label="Seleccionar proyecto histórico para comparar" value={compare} onChange={e=>setCompare(e.target.value)} className="w-full appearance-none rounded-xl border border-blue-200 bg-white px-4 py-3 text-xs font-bold text-[#26384f] outline-none"><option value="">Seleccioná un proyecto histórico...</option><option>Varones - 2025</option><option>Varones - 2024</option></select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"/></div><p className="mt-3 text-[8px] font-black uppercase tracking-[.11em] text-slate-400">Solo se muestran proyectos distintos al actual para evitar comparaciones duplicadas.</p></div>
            {!compare ? <div className="grid min-h-[145px] place-items-center text-xs font-black text-slate-400">Seleccioná un proyecto arriba para cruzar la base de datos.</div> : <div className="mt-5 grid grid-cols-3 gap-3"><div className="rounded-xl bg-blue-50 p-4"><p className="text-[9px] font-black text-blue-500">NPS</p><p className="mt-2 text-2xl font-black text-blue-700">+7</p></div><div className="rounded-xl bg-emerald-50 p-4"><p className="text-[9px] font-black text-emerald-500">Participación</p><p className="mt-2 text-2xl font-black text-emerald-700">+4.8%</p></div><div className="rounded-xl bg-violet-50 p-4"><p className="text-[9px] font-black text-violet-500">Promotores</p><p className="mt-2 text-2xl font-black text-violet-700">+31</p></div></div>}
          </section>

          <section className="rounded-[28px] bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5"><div className="flex items-start gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Network className="h-5 w-5"/></div><div><h3 className="text-base font-black">NPS comparado</h3><p className="mt-1 text-[10px] font-bold text-slate-400">NPS comparativo del polo seleccionado.</p></div></div><div className="inline-flex rounded-lg bg-slate-100 p-1"><button onClick={()=>setNpsMode("polo")} className={`rounded-md px-3 py-1.5 text-[9px] font-black ${npsMode==="polo"?"bg-white text-indigo-600 shadow-sm":"text-slate-500"}`}>Polo</button><button onClick={()=>setNpsMode("historicos")} className={`rounded-md px-3 py-1.5 text-[9px] font-black ${npsMode==="historicos"?"bg-white text-indigo-600 shadow-sm":"text-slate-500"}`}>Históricos</button></div></div>
            <div className="mt-5 h-[285px]">
              <ResponsiveContainer width="100%" height="100%"><BarChart layout="vertical" data={npsData} margin={{left:24,right:20}}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5eaf1"/><XAxis type="number" hide/><YAxis type="category" dataKey="name" width={125} tick={{fontSize:9,fill:"#536985",fontWeight:700}} axisLine={false} tickLine={false}/><Tooltip cursor={{fill:"#f6f9fd"}}/><Bar dataKey="value" radius={[0,7,7,0]}>{npsData.map((entry,i)=><Cell key={entry.name} fill={i<3?"#11b981":"#3b82f6"}/>)}</Bar></BarChart></ResponsiveContainer>
            </div>
          </section>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <section className="rounded-[24px] bg-white p-5 shadow-sm"><p className="text-[10px] font-black uppercase tracking-[.14em] text-blue-500">Temas principales</p>{themes.map(t=><div key={t.name} className="mt-4"><div className="flex justify-between text-xs font-bold text-slate-600"><span>{t.name}</span><span>{t.value}%</span></div><div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{width:`${t.value}%`}}/></div></div>)}</section>
          <section className="rounded-[24px] bg-white p-5 shadow-sm"><p className="text-[10px] font-black uppercase tracking-[.14em] text-violet-500">Hallazgos</p><div className="mt-4 space-y-3">{["La cercanía con las familias aparece como principal fortaleza.","Comunicación concentra la mayoría de sugerencias de mejora.","La participación creció frente al histórico anterior."].map((x,i)=><div key={x} className="flex gap-3 rounded-xl bg-slate-50 p-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-violet-100 text-[10px] font-black text-violet-600">{i+1}</span><p className="text-xs font-semibold leading-5 text-slate-600">{x}</p></div>)}</div></section>
          <section className="rounded-[24px] bg-white p-5 shadow-sm"><p className="text-[10px] font-black uppercase tracking-[.14em] text-emerald-500">Últimos comentarios</p><div className="mt-4 space-y-3">{comments.slice(0,3).map(c=><div key={c.id} className="rounded-xl border border-slate-100 p-3"><div className="flex items-center justify-between"><span className="text-[9px] font-black uppercase text-slate-400">{c.school}</span><span className="text-xs font-black text-blue-600">{c.score}/10</span></div><p className="mt-2 text-xs font-medium leading-5 text-slate-600">{c.text}</p></div>)}</div></section>
        </div>
      </main>
    </div>
  );
}

function SecondaryHeader({ title, subtitle, onBack }: { title: string; subtitle: string; onBack: () => void }) {
  return <div className="border-b border-blue-200/80 bg-[#eaf3ff]"><div className="mx-auto flex min-h-[82px] max-w-[1480px] flex-wrap items-center justify-between gap-4 px-6 py-4"><div className="flex items-center gap-4"><button type="button" aria-label="Volver" onClick={onBack} className="grid h-10 w-10 place-items-center rounded-xl bg-white text-blue-600 shadow-sm"><ArrowLeft className="h-4 w-4"/></button><BrandLockup compact/><div><h2 className="text-lg font-black tracking-[-.03em] text-[#1b4e8f]">{title}</h2><p className="text-xs font-semibold text-slate-500">{subtitle}</p></div></div><span className="rounded-full bg-white px-4 py-2 text-[9px] font-black uppercase tracking-[.12em] text-blue-600 shadow-sm">Datos sintéticos</span></div></div>
}

function AnalyticsView({ onBack }: { onBack: () => void }) {
  const data = [
    { name: "Horizonte", value: 9.1 },{ name: "Del Plata", value: 8.7 },{ name: "Pioneros", value: 8.4 },{ name: "Norte", value: 8.0 },{ name: "Parque", value: 7.6 },
  ];
  const pie = [{name:"Promotores",value:47,fill:"#10b981"},{name:"Satisfechos",value:47,fill:"#f59e0b"},{name:"Insatisfechos",value:6,fill:"#ef4444"}];
  return <div className="min-h-[960px] bg-[#f4f7fb] text-[#11233f]"><SecondaryHeader title="Analytics avanzado" subtitle="Profundización temática, comparaciones y patrones" onBack={onBack}/><main className="mx-auto max-w-[1420px] px-6 py-7"><div className="grid gap-4 md:grid-cols-4">{[["Respuestas","1.164"],["NPS","+42"],["Participación","43.2%"],["Temas activos","6"]].map(([k,v])=><div key={k} className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-[9px] font-black uppercase tracking-[.13em] text-slate-400">{k}</p><p className="mt-2 text-3xl font-black text-blue-600">{v}</p></div>)}</div><div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]"><section className="rounded-[26px] bg-white p-6 shadow-sm"><h3 className="font-black">Valoración por colegio</h3><div className="mt-5 h-[340px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#e8edf4"/><XAxis dataKey="name" tick={{fontSize:10}}/><YAxis domain={[0,10]} tick={{fontSize:10}}/><Tooltip/><Bar dataKey="value" fill="#3b82f6" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div></section><section className="rounded-[26px] bg-white p-6 shadow-sm"><h3 className="font-black">Perfiles de respuesta</h3><div className="mt-5 h-[260px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={pie} dataKey="value" innerRadius={65} outerRadius={100} paddingAngle={3}>{pie.map(p=><Cell key={p.name} fill={p.fill}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div>{pie.map(p=><div key={p.name} className="mt-2 flex justify-between text-xs font-bold text-slate-600"><span>{p.name}</span><span>{p.value}%</span></div>)}</section></div><section className="mt-5 rounded-[26px] bg-white p-6 shadow-sm"><h3 className="font-black">Temas y términos frecuentes</h3><div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">{["acompañamiento","comunicación","familias","docentes","organización","actividades"].map((w,i)=><div key={w} className="rounded-2xl bg-blue-50 p-4 text-center"><p className="text-xs font-black text-blue-700">{w}</p><p className="mt-2 text-2xl font-black text-blue-500">{42-i*5}</p></div>)}</div></section></main></div>
}

function OpinionsView({ onBack }: { onBack: () => void }) {
  const [q,setQ]=useState("");
  const filtered=comments.filter(c=>`${c.school} ${c.text}`.toLowerCase().includes(q.toLowerCase()));
  return <div className="min-h-[850px] bg-[#f4f7fb] text-[#11233f]"><SecondaryHeader title="Opiniones" subtitle="Lectura y seguimiento de comentarios" onBack={onBack}/><main className="mx-auto max-w-[1280px] px-6 py-7"><div className="flex flex-wrap items-center justify-between gap-4"><div><h3 className="text-2xl font-black">Comentarios de familias</h3><p className="mt-1 text-sm text-slate-500">Filtrado y lectura cualitativa del proyecto.</p></div><div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input aria-label="Buscar comentario" value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar comentario..." className="w-72 rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-3 text-xs outline-none"/></div></div><div className="mt-6 space-y-3">{filtered.map(c=><article key={c.id} className="rounded-[22px] bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><span className={`rounded-full px-3 py-1 text-[9px] font-black uppercase ${c.type==="Promotor"?"bg-emerald-50 text-emerald-600":c.type==="Insatisfecho"?"bg-rose-50 text-rose-600":"bg-amber-50 text-amber-600"}`}>{c.type}</span><span className="ml-2 text-[10px] font-black text-slate-400">{c.school}</span></div><span className="text-lg font-black text-blue-600">{c.score}/10</span></div><p className="mt-4 text-sm font-medium leading-6 text-slate-600">{c.text}</p></article>)}</div></main></div>
}

function FamiliesView({ onBack }: { onBack: () => void }) {
  return <div className="min-h-[820px] bg-[#f4f7fb] text-[#11233f]"><SecondaryHeader title="Familias" subtitle="Distribución, vínculos y alcance de la base" onBack={onBack}/><main className="mx-auto max-w-[1320px] px-6 py-7"><div className="grid gap-4 md:grid-cols-3">{[["Familias únicas","2.313"],["Con hijos en más de un colegio","438"],["Capital / área urbana","1.584"]].map(([a,b])=><div key={a} className="rounded-[24px] bg-white p-6 shadow-sm"><p className="text-[10px] font-black uppercase tracking-[.12em] text-slate-400">{a}</p><p className="mt-3 text-4xl font-black text-blue-600">{b}</p></div>)}</div><section className="mt-5 rounded-[26px] bg-white p-6 shadow-sm"><h3 className="font-black">Distribución por vínculo institucional</h3><div className="mt-5 grid gap-3 md:grid-cols-2">{[["Solo en este colegio",1118,48],["Este colegio + otro",744,32],["Este colegio + dos o más",451,20],["Familias con hermanos en distintos niveles",612,26]].map(([label,val,pct])=><div key={String(label)} className="rounded-2xl border border-slate-100 p-4"><div className="flex justify-between text-xs font-bold text-slate-600"><span>{label}</span><span>{val}</span></div><div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{width:`${pct}%`}}/></div></div>)}</div></section></main></div>
}

function ReportsView({ onBack }: { onBack: () => void }) {
  const reports = [["Informe ejecutivo 2026","PDF · Red completa"],["Comparativa 2025–2026","PDF · Evolución"],["Comentarios priorizados","XLSX · Seguimiento"],["Participación por colegio","CSV · Datos"],["Informe para Dirección","PDF · Vista restringida"],["Resumen de temas","PDF · Analytics"]];
  const [selectedReport,setSelectedReport]=useState<string|null>(null);
  return <div className="min-h-[820px] bg-[#f4f7fb] text-[#11233f]"><SecondaryHeader title="Informes" subtitle="Materiales generados y reportes de seguimiento" onBack={onBack}/><main className="mx-auto max-w-[1260px] px-6 py-7"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{reports.map(([name,meta])=><article key={name} className="rounded-[24px] bg-white p-5 shadow-sm"><div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><FileText className="h-5 w-5"/></div><p className="mt-4 text-sm font-black">{name}</p><p className="mt-1 text-xs font-semibold text-slate-400">{meta}</p><button onClick={()=>setSelectedReport(name)} className="mt-5 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[.08em] text-blue-600">Ver material <ArrowRight className="h-3.5 w-3.5"/></button></article>)}</div>{selectedReport ? <section className="mt-5 rounded-[26px] border border-blue-100 bg-white p-6 shadow-sm"><div className="flex items-start justify-between gap-4"><div><p className="text-[9px] font-black uppercase tracking-[.12em] text-blue-500">Vista previa demo</p><h3 className="mt-2 text-xl font-black">{selectedReport}</h3><p className="mt-2 text-sm font-medium text-slate-500">En producción este botón abre o descarga el archivo generado. Acá mostramos una vista sintética para no publicar documentación institucional.</p></div><button onClick={()=>setSelectedReport(null)} className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-500">Cerrar</button></div><div className="mt-5 grid gap-3 md:grid-cols-3">{[["Cobertura","7 sedes"],["Respuestas","1.164"],["Actualización","Agosto 2026"]].map(([k,v])=><div key={k} className="rounded-xl bg-[#f4f7fb] p-4"><p className="text-[9px] font-black uppercase tracking-widest text-slate-400">{k}</p><p className="mt-2 text-lg font-black text-blue-600">{v}</p></div>)}</div></section> : null}</main></div>
}

export default function NetworkInsightsDemo() {
  const { lang } = useLocale();
  const es = lang === "es";
  const [view,setView]=useState<View>("hub");
  const openDirector=()=>setView("director");

  return <CaseShell project={project}>
    <div className="relative">
      {lang === "en" && <div className="absolute right-4 top-4 z-40 rounded-full bg-slate-950/80 px-3 py-1.5 text-[9px] font-black uppercase tracking-[.1em] text-white shadow-lg">{es?"":"Demo conserva textos operativos en español"}</div>}
      {view === "hub" && <Hub onOpen={openDirector} onNavigate={setView}/>} 
      {view === "director" && <DirectorView onBack={()=>setView("hub")} onNavigate={setView}/>} 
      {view === "analytics" && <AnalyticsView onBack={openDirector}/>} 
      {view === "opinions" && <OpinionsView onBack={openDirector}/>} 
      {view === "families" && <FamiliesView onBack={openDirector}/>} 
      {view === "reports" && <ReportsView onBack={openDirector}/>} 
    </div>
  </CaseShell>;
}
