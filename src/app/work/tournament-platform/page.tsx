"use client";

import { useEffect, useMemo, useState } from "react";
import CaseShell from "@/components/CaseShell";
import { projects } from "@/lib/projects";
import { useLocale } from "@/components/LocaleProvider";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Images,
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Square,
  Target,
  Trophy,
  Undo2,
  X,
} from "lucide-react";

const project = projects.find((item) => item.slug === "tournament-platform")!;

type Competition = "Federado" | "Colegial";
type Category = "Categoría 1" | "Categoría 2" | "Categoría 3";
type Stage = "grupo" | "semifinal" | "final";
type Status = "por_jugar" | "en_curso" | "finalizado";
type PublicView = "inicio" | "colegio" | "estadisticas" | "fotos";
type HomeTab = "fixture" | "tabla" | "llaves";
type DayFilter = "todos" | "dia1" | "dia2";

type MatchEvent = { id: number; team: "A" | "B"; type: "goal" | "green" | "yellow"; player: string; minute: number };
type Match = {
  id: number;
  day: "dia1" | "dia2";
  time: string;
  court: string;
  competition: Competition;
  category: Category;
  stage: Stage;
  slot?: "semi1" | "semi2" | "third" | "final";
  teamA: string;
  teamB: string;
  scoreA: number | null;
  scoreB: number | null;
  status: Status;
  featured?: boolean;
  clock: number;
  running: boolean;
  period: 1 | 2 | 3 | 4;
  events: MatchEvent[];
};

type Standing = { team: string; pts: number; j: number; g: number; e: number; p: number; gf: number; gc: number; dif: number };

const teams = ["Northfield", "Riverside", "Atlas", "Orion", "Summit", "Central"];
const teamAccent: Record<string, string> = {
  Northfield: "#166534", Riverside: "#0369a1", Atlas: "#7c3aed", Orion: "#be123c", Summit: "#b45309", Central: "#334155",
};

function fixtureForScope(competition: Competition, category: Category, baseId: number): Match[] {
  const pairs = [[0,1],[2,3],[4,5],[0,2],[1,4],[3,5],[0,3],[1,5],[2,4]];
  const scores: Array<[number, number] | null> = [[2,1],[1,1],[0,3],[1,0],[2,2],null,null,null,null];
  const groups = pairs.map((pair, index) => {
    const result = scores[index];
    return {
      id: baseId + index,
      day: index < 6 ? "dia1" as const : "dia2" as const,
      time: `${9 + Math.floor(index / 3)}:${index % 3 === 0 ? "00" : index % 3 === 1 ? "30" : "45"}`,
      court: `Cancha ${(index % 3) + 1}`,
      competition,
      category,
      stage: "grupo" as const,
      teamA: teams[pair[0]],
      teamB: teams[pair[1]],
      scoreA: result?.[0] ?? null,
      scoreB: result?.[1] ?? null,
      status: result ? "finalizado" as const : index === 5 ? "en_curso" as const : "por_jugar" as const,
      featured: index < 2,
      clock: index === 5 ? 734 : 0,
      running: false,
      period: 1 as const,
      events: result ? [{ id: baseId * 10 + index, team: "A" as const, type: "goal" as const, player: "Jugador/a demo", minute: 7 }] : [],
    };
  });

  const finals: Match[] = [
    { id: baseId + 50, day: "dia2", time: "13:30", court: "Cancha 1", competition, category, stage: "semifinal", slot: "semi1", teamA: "1°", teamB: "4°", scoreA: null, scoreB: null, status: "por_jugar", clock: 0, running: false, period: 1, events: [] },
    { id: baseId + 51, day: "dia2", time: "13:30", court: "Cancha 2", competition, category, stage: "semifinal", slot: "semi2", teamA: "2°", teamB: "3°", scoreA: null, scoreB: null, status: "por_jugar", clock: 0, running: false, period: 1, events: [] },
    { id: baseId + 52, day: "dia2", time: "14:15", court: "Cancha 2", competition, category, stage: "final", slot: "third", teamA: "Perdedor SF1", teamB: "Perdedor SF2", scoreA: null, scoreB: null, status: "por_jugar", clock: 0, running: false, period: 1, events: [] },
    { id: baseId + 53, day: "dia2", time: "14:45", court: "Cancha 1", competition, category, stage: "final", slot: "final", teamA: "Ganador SF1", teamB: "Ganador SF2", scoreA: null, scoreB: null, status: "por_jugar", clock: 0, running: false, period: 1, events: [] },
  ];
  return [...groups, ...finals];
}

const initialMatches: Match[] = [
  ...fixtureForScope("Federado", "Categoría 1", 100),
  ...fixtureForScope("Federado", "Categoría 2", 200),
  ...fixtureForScope("Federado", "Categoría 3", 300),
  ...fixtureForScope("Colegial", "Categoría 1", 400),
  ...fixtureForScope("Colegial", "Categoría 2", 500),
  ...fixtureForScope("Colegial", "Categoría 3", 600),
];

function standings(matches: Match[]): Standing[] {
  const map = new Map<string, Standing>();
  const ensure = (team: string) => {
    if (!map.has(team)) map.set(team, { team, pts: 0, j: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, dif: 0 });
    return map.get(team)!;
  };
  matches.filter((match) => match.stage === "grupo").forEach((match) => {
    const a = ensure(match.teamA); const b = ensure(match.teamB);
    if (match.status !== "finalizado" || match.scoreA === null || match.scoreB === null) return;
    a.j++; b.j++; a.gf += match.scoreA; a.gc += match.scoreB; b.gf += match.scoreB; b.gc += match.scoreA;
    if (match.scoreA > match.scoreB) { a.g++; a.pts += 3; b.p++; }
    else if (match.scoreB > match.scoreA) { b.g++; b.pts += 3; a.p++; }
    else { a.e++; b.e++; a.pts++; b.pts++; }
  });
  return [...map.values()].map((row) => ({ ...row, dif: row.gf - row.gc })).sort((a,b) => b.pts-a.pts || b.dif-a.dif || b.gf-a.gf || a.team.localeCompare(b.team));
}

function effectiveMatches(matches: Match[]) {
  const scopes = new Map<string, Match[]>();
  matches.forEach((match) => {
    const key = `${match.competition}|${match.category}`;
    scopes.set(key, [...(scopes.get(key) ?? []), match]);
  });
  const output = matches.map((match) => ({ ...match }));
  scopes.forEach((scope) => {
    const groupMatches = scope.filter((match) => match.stage === "grupo");
    if (!groupMatches.length || !groupMatches.every((match) => match.status === "finalizado" && match.scoreA !== null && match.scoreB !== null)) return;
    const table = standings(scope);
    if (table.length < 4) return;
    const indexById = new Map(output.map((match, index) => [match.id, index]));
    const semi1 = scope.find((m) => m.slot === "semi1"); const semi2 = scope.find((m) => m.slot === "semi2");
    if (semi1) output[indexById.get(semi1.id)!] = { ...output[indexById.get(semi1.id)!], teamA: table[0].team, teamB: table[3].team };
    if (semi2) output[indexById.get(semi2.id)!] = { ...output[indexById.get(semi2.id)!], teamA: table[1].team, teamB: table[2].team };
    const actualS1 = semi1 ? output[indexById.get(semi1.id)!] : undefined; const actualS2 = semi2 ? output[indexById.get(semi2.id)!] : undefined;
    const winner = (m?: Match) => m && m.status === "finalizado" && m.scoreA !== null && m.scoreB !== null && m.scoreA !== m.scoreB ? (m.scoreA > m.scoreB ? m.teamA : m.teamB) : null;
    const loser = (m?: Match) => { const w=winner(m); if (!w || !m) return null; return w === m.teamA ? m.teamB : m.teamA; };
    const f = scope.find((m) => m.slot === "final"); const t = scope.find((m) => m.slot === "third");
    if (f && winner(actualS1) && winner(actualS2)) output[indexById.get(f.id)!] = { ...output[indexById.get(f.id)!], teamA: winner(actualS1)!, teamB: winner(actualS2)! };
    if (t && loser(actualS1) && loser(actualS2)) output[indexById.get(t.id)!] = { ...output[indexById.get(t.id)!], teamA: loser(actualS1)!, teamB: loser(actualS2)! };
  });
  return output;
}

function Crest({ team, small = false }: { team: string; small?: boolean }) {
  const color = teamAccent[team] ?? "#475569";
  const initials = team.split(" ").map((p) => p[0]).slice(0,2).join("");
  return <span className={`grid shrink-0 place-items-center rounded-full border-2 border-white font-black text-white shadow ${small ? "h-8 w-8 text-[10px]" : "h-12 w-12 text-sm"}`} style={{ backgroundColor: color }}>{initials}</span>;
}

function TournamentDemo() {
  const { lang } = useLocale();
  const es = lang === "es";
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [publicView, setPublicView] = useState<PublicView>("inicio");
  const [adminMode, setAdminMode] = useState(false);
  const [homeTab, setHomeTab] = useState<HomeTab>("fixture");
  const [competition, setCompetition] = useState<Competition>("Federado");
  const [category, setCategory] = useState<Category>("Categoría 1");
  const [day, setDay] = useState<DayFilter>("todos");
  const [selectedMatchId, setSelectedMatchId] = useState<number>(105);
  const [selectedSchool, setSelectedSchool] = useState("Northfield");
  const [eventSeq, setEventSeq] = useState(9000);

  useEffect(() => {
    const timer = window.setInterval(() => setMatches((previous) => previous.map((match) => match.running && match.status !== "finalizado" ? { ...match, clock: match.clock + 1, status: "en_curso" } : match)), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const effective = useMemo(() => effectiveMatches(matches), [matches]);
  const scoped = useMemo(() => effective.filter((match) => match.competition === competition && match.category === category), [effective, competition, category]);
  const group = scoped.filter((match) => match.stage === "grupo");
  const table = standings(group);
  const fixture = group.filter((match) => day === "todos" || match.day === day);
  const selectedMatch = effective.find((match) => match.id === selectedMatchId) ?? effective[0];
  const liveCount = effective.filter((match) => match.status === "en_curso").length;

  const updateMatch = (id: number, updater: (match: Match) => Match) => setMatches((previous) => previous.map((match) => match.id === id ? updater(match) : match));
  const addGoal = (side: "A" | "B") => {
    if (!selectedMatch) return;
    const player = side === "A" ? "Alex Demo" : "Sam Demo";
    setEventSeq((n) => n + 1);
    updateMatch(selectedMatch.id, (match) => ({ ...match, status: "en_curso", scoreA: (match.scoreA ?? 0) + (side === "A" ? 1 : 0), scoreB: (match.scoreB ?? 0) + (side === "B" ? 1 : 0), events: [...match.events, { id: eventSeq + 1, team: side, type: "goal", player, minute: Math.floor(match.clock/60) }] }));
  };
  const undo = () => {
    if (!selectedMatch?.events.length) return;
    updateMatch(selectedMatch.id, (match) => {
      const last = match.events[match.events.length - 1];
      return { ...match, scoreA: Math.max(0, (match.scoreA ?? 0) - (last.type === "goal" && last.team === "A" ? 1 : 0)), scoreB: Math.max(0, (match.scoreB ?? 0) - (last.type === "goal" && last.team === "B" ? 1 : 0)), events: match.events.slice(0,-1) };
    });
  };

  return (
    <div className="relative flex min-h-[900px] bg-[#f6f4ee] text-[#151711]">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#ded9cc] bg-[#fbfaf6]/90 p-6 shadow-[8px_0_40px_rgba(21,23,17,.04)] md:flex">
        <div className="mb-10 pl-2"><h2 className="text-3xl font-black leading-none tracking-[-.07em]">TORR <span className="relative inline-block"><span className="relative z-10">CUP</span><span className="absolute -bottom-0.5 left-0 h-2 w-full rounded-full bg-[#d7c77a]/75" /></span></h2><p className="mt-3 text-[11px] font-black uppercase tracking-[.22em] text-[#74786a]">Temporada demo 2026</p></div>
        <nav className="flex flex-col gap-2">{[
          ["inicio", CalendarDays, es ? "Inicio" : "Home"], ["colegio", Shield, es ? "Mi equipo" : "My team"], ["estadisticas", Activity, es ? "Estadísticas" : "Statistics"], ["fotos", Images, es ? "Fotos" : "Photos"],
        ].map(([key, Icon, label]) => { const I=Icon as typeof CalendarDays; const active=publicView===key; return <button key={String(key)} onClick={() => { setAdminMode(false); setPublicView(key as PublicView); }} className={`relative overflow-hidden rounded-2xl px-4 py-3.5 text-left transition ${active && !adminMode ? "bg-[#151711] text-white" : "text-[#74786a] hover:bg-white/70 hover:text-[#151711]"}`}><span className="relative z-10 flex items-center gap-4"><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${active && !adminMode ? "bg-white/10" : "bg-[#f0ede3]"}`}><I className={`h-5 w-5 ${active && !adminMode ? "text-[#d7c77a]" : "text-[#74786a]"}`} /></span><span className="text-sm font-black">{String(label)}</span></span></button>; })}</nav>
        <button onClick={() => setAdminMode(true)} className={`mt-6 rounded-2xl border px-4 py-3.5 text-left text-sm font-black transition ${adminMode ? "border-[#151711] bg-[#151711] text-white" : "border-[#ded9cc] bg-white text-[#151711]"}`}><span className="flex items-center gap-3"><Target className={`h-5 w-5 ${adminMode ? "text-[#d7c77a]" : "text-[#74786a]"}`} />Mesa de control demo</span></button>
        {liveCount > 0 ? <div className="mt-auto rounded-[24px] border border-emerald-200 bg-emerald-50 p-4"><p className="text-[10px] font-black uppercase tracking-[.18em] text-emerald-800">● En vivo</p><p className="mt-2 text-sm font-black">{liveCount} partido{liveCount===1?"":"s"} en juego</p></div> : null}
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#ded9cc] bg-[#fbfaf6] px-4 py-3 md:hidden"><button onClick={() => setPublicView("inicio")} className="rounded-full bg-[#151711] px-3 py-2 text-xs font-black text-white">Inicio</button><button onClick={() => setPublicView("estadisticas")} className="rounded-full bg-white px-3 py-2 text-xs font-black">Stats</button><button onClick={() => setAdminMode(true)} className="rounded-full bg-[#d7c77a] px-3 py-2 text-xs font-black">Control</button></div>
        {adminMode ? <AdminPanel match={selectedMatch} matches={effective} onSelect={setSelectedMatchId} onGoal={addGoal} onUndo={undo} onToggleClock={() => selectedMatch && updateMatch(selectedMatch.id, (match) => ({ ...match, running: !match.running, status: match.status === "finalizado" ? match.status : "en_curso" }))} onReset={() => selectedMatch && updateMatch(selectedMatch.id, (match) => ({ ...match, scoreA: null, scoreB: null, status: "por_jugar", clock: 0, running: false, period: 1, events: [] }))} onFinish={() => selectedMatch && updateMatch(selectedMatch.id, (match) => ({ ...match, running: false, status: "finalizado", scoreA: match.scoreA ?? 0, scoreB: match.scoreB ?? 0 }))} /> : publicView === "inicio" ? <HomeView competition={competition} setCompetition={setCompetition} category={category} setCategory={setCategory} homeTab={homeTab} setHomeTab={setHomeTab} day={day} setDay={setDay} fixture={fixture} table={table} scoped={scoped} onSelectMatch={(id: number) => { setSelectedMatchId(id); setAdminMode(true); }} /> : publicView === "colegio" ? <SchoolView matches={effective} selectedSchool={selectedSchool} setSelectedSchool={setSelectedSchool} /> : publicView === "estadisticas" ? <StatsView matches={effective} /> : <PhotosView />}
      </div>
    </div>
  );
}

type HomeViewProps = {
  competition: Competition;
  setCompetition: (value: Competition) => void;
  category: Category;
  setCategory: (value: Category) => void;
  homeTab: HomeTab;
  setHomeTab: (value: HomeTab) => void;
  day: DayFilter;
  setDay: (value: DayFilter) => void;
  fixture: Match[];
  table: Standing[];
  scoped: Match[];
  onSelectMatch: (id: number) => void;
};

function HomeView({ competition, setCompetition, category, setCategory, homeTab, setHomeTab, day, setDay, fixture, table, scoped, onSelectMatch }: HomeViewProps) {
  const featured = scoped.find((m: Match) => m.status === "en_curso") ?? fixture[0];
  return <main className="px-4 pb-20 pt-6 md:px-8"><header className="mx-auto mb-7 max-w-6xl"><div className="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><h1 className="text-[2.6rem] font-black leading-[.92] tracking-[-.075em] md:text-7xl">TORR <span className="relative inline-block"><span className="relative z-10">Cup</span><span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#d7c77a]/75 md:h-4" /></span> 2026</h1><p className="mt-4 max-w-xl text-base font-medium leading-7 text-[#62675d]">Fixture completo, tabla y cruces por competencia y categoría. Demo con información 100% ficticia.</p></div><nav className="flex w-fit rounded-full border border-[#ded9cc] bg-white/75 p-1 shadow-sm">{[["fixture",CalendarDays,"Fixture"],["tabla",Trophy,"Tabla"],["llaves",LayoutGrid,"Fase final"]].map(([key,Icon,label])=>{const I=Icon as typeof Trophy;return <button key={String(key)} onClick={()=>setHomeTab(key as HomeTab)} className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-black ${homeTab===key?"bg-[#151711] text-white":"text-[#74786a]"}`}><I className={`h-4 w-4 ${homeTab===key?"text-[#d7c77a]":""}`}/>{String(label)}</button>})}</nav></div>
  <section className="rounded-[30px] border border-[#ded9cc] bg-white/80 p-4 shadow-sm md:p-5"><div className="grid gap-4 lg:grid-cols-2"><FilterBlock title="Elegí competencia">{(["Federado","Colegial"] as Competition[]).map((item)=><Pill key={item} active={competition===item} onClick={()=>setCompetition(item)}>{item}</Pill>)}</FilterBlock><FilterBlock title="Elegí categoría">{(["Categoría 1","Categoría 2","Categoría 3"] as Category[]).map((item)=><Pill key={item} active={category===item} onClick={()=>setCategory(item)}>{item}</Pill>)}</FilterBlock></div><div className="mt-4 rounded-2xl bg-[#f6f4ee] px-4 py-3 text-sm font-black">Mostrando: {category} {competition}</div></section></header>
  <section className="mx-auto max-w-6xl">{homeTab==="fixture"?<><div className="mb-5 grid gap-5 lg:grid-cols-[1fr_340px]">{featured?<article className="rounded-[30px] bg-[#151711] p-6 text-white shadow-xl"><p className="text-[10px] font-black uppercase tracking-[.2em] text-[#d7c77a]">{featured.status==="en_curso"?"EN JUEGO":"PARTIDO DESTACADO"}</p><div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-center"><Team team={featured.teamA}/><div><p className="text-4xl font-black">{featured.scoreA??0} - {featured.scoreB??0}</p><p className="mt-2 text-xs font-bold text-white/50">{featured.time} · {featured.court}</p></div><Team team={featured.teamB}/></div><button onClick={()=>onSelectMatch(featured.id)} className="mt-6 w-full rounded-2xl bg-white px-4 py-3 text-xs font-black uppercase tracking-[.12em] text-[#151711]">Probar este partido en mesa de control</button></article>:null}<article className="rounded-[28px] border border-[#ded9cc] bg-white/75 p-4"><p className="text-[11px] font-black uppercase tracking-[.24em] text-[#74786a]">Día</p><div className="mt-4 flex gap-2">{[["todos","Todos"],["dia1","Día 1"],["dia2","Día 2"]].map(([key,label])=><Pill key={key} active={day===key} onClick={()=>setDay(key as DayFilter)}>{label}</Pill>)}</div><p className="mt-6 text-sm font-bold leading-6 text-[#62675d]">Elegí un partido para abrir la mesa de control y modificar el resultado de esta demo.</p></article></div><div className="space-y-3">{fixture.map((m:Match)=><MatchRow key={m.id} match={m} onClick={()=>onSelectMatch(m.id)}/>)}</div></>:homeTab==="tabla"?<StandingTable rows={table}/>:<Bracket matches={scoped} />}</section></main>
}

type AdminPanelProps = {
  match: Match | undefined;
  matches: Match[];
  onSelect: (id: number) => void;
  onGoal: (side: "A" | "B") => void;
  onUndo: () => void;
  onToggleClock: () => void;
  onReset: () => void;
  onFinish: () => void;
};

function AdminPanel({ match, matches, onSelect, onGoal, onUndo, onToggleClock, onReset, onFinish }: AdminPanelProps) {
  if (!match) return null;
  const format=(s:number)=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const sameScope=matches.filter((m:Match)=>m.competition===match.competition&&m.category===match.category);
  return <main className="mx-auto max-w-[1100px] px-4 pb-20 pt-6 md:px-8"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-[11px] font-black uppercase tracking-[.22em] text-[#74786a]">Mesa de control · Demo</p><h1 className="mt-1 text-4xl font-black tracking-[-.06em]">Control de partido</h1></div><span className="rounded-full bg-sky-50 px-4 py-2 text-xs font-black text-sky-800">Los cambios son sólo locales</span></div>
  <section className="rounded-[32px] bg-[#151711] p-5 text-white shadow-xl md:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-black uppercase tracking-[.18em] text-[#d7c77a]">{match.category} · {match.competition}</p><p className="mt-2 text-sm font-bold text-white/50">{match.time} · {match.court}</p></div><select aria-label="Seleccionar partido para controlar" value={match.id} onChange={(e)=>onSelect(Number(e.target.value))} className="rounded-xl bg-white px-3 py-2 text-xs font-black text-[#151711]">{sameScope.map((m:Match)=><option key={m.id} value={m.id}>{m.time} · {m.teamA} vs {m.teamB}</option>)}</select></div><div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-center"><Team team={match.teamA}/><div><p className="text-6xl font-black tracking-[-.06em]">{match.scoreA??0} - {match.scoreB??0}</p><p className="mt-3 font-mono text-3xl font-black text-[#d7c77a]">{format(match.clock)}</p><p className="mt-1 text-xs font-black uppercase tracking-[.14em] text-white/40">Período {match.period}</p></div><Team team={match.teamB}/></div><div className="mt-7 grid gap-3 sm:grid-cols-2"><button onClick={()=>onGoal("A")} className="rounded-2xl bg-white p-4 text-sm font-black text-[#151711]">+ Gol · {match.teamA}</button><button onClick={()=>onGoal("B")} className="rounded-2xl bg-white p-4 text-sm font-black text-[#151711]">+ Gol · {match.teamB}</button></div><div className="mt-3 flex flex-wrap justify-center gap-2"><button onClick={onToggleClock} className="inline-flex items-center gap-2 rounded-xl bg-[#d7c77a] px-4 py-3 text-xs font-black text-[#151711]">{match.running?<Pause className="h-4 w-4"/>:<Play className="h-4 w-4"/>}{match.running?"Pausar":"Iniciar"}</button><button onClick={onUndo} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-xs font-black"><Undo2 className="h-4 w-4"/>Deshacer evento</button><button onClick={onReset} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-xs font-black"><RotateCcw className="h-4 w-4"/>Reset</button><button onClick={onFinish} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-black"><CheckCircle2 className="h-4 w-4"/>Finalizar</button></div></section>
  <section className="mt-5 grid gap-4 lg:grid-cols-[1fr_.7fr]"><div className="rounded-[28px] border border-[#ded9cc] bg-white p-5"><h2 className="text-xl font-black">Eventos</h2><div className="mt-4 space-y-2">{match.events.length?match.events.slice().reverse().map((e:MatchEvent)=><div key={e.id} className="flex items-center justify-between rounded-xl bg-[#f6f4ee] p-3"><span className="text-sm font-black">⚽ {e.player}</span><span className="text-xs font-black text-[#74786a]">{e.minute}&apos; · {e.team==="A"?match.teamA:match.teamB}</span></div>):<p className="rounded-xl border border-dashed border-[#ded9cc] p-4 text-sm font-bold text-[#74786a]">Todavía no hay eventos.</p>}</div></div><div className="rounded-[28px] border border-[#ded9cc] bg-white p-5"><h2 className="text-xl font-black">Qué probar</h2><p className="mt-3 text-sm font-semibold leading-6 text-[#62675d]">Iniciá el reloj, cargá goles, deshacé un evento o finalizá el partido. Después volvé a Inicio: el marcador, la tabla y las llaves usan el mismo estado de la demo.</p></div></section></main>
}

type SchoolViewProps = {
  matches: Match[];
  selectedSchool: string;
  setSelectedSchool: (value: string) => void;
};

function SchoolView({ matches, selectedSchool, setSelectedSchool }: SchoolViewProps) {
  const list=matches.filter((m:Match)=>m.stage==="grupo"&&(m.teamA===selectedSchool||m.teamB===selectedSchool)); const results=list.filter((m:Match)=>m.status==="finalizado");
  return <main className="mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-8"><p className="text-[11px] font-black uppercase tracking-[.26em] text-[#74786a]">Seguimiento por institución</p><h1 className="mt-2 text-[2.65rem] font-black leading-[.92] tracking-[-.075em] md:text-7xl">Mi <span className="relative inline-block"><span className="relative z-10">Equipo</span><span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#151711]/15" /></span></h1><section className="mt-7 rounded-[30px] border border-[#ded9cc] bg-white/80 p-5"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-4"><Crest team={selectedSchool}/><div><p className="text-2xl font-black">{selectedSchool}</p><p className="text-sm font-bold text-[#74786a]">Resultados y próximos partidos</p></div></div><select aria-label="Seleccionar equipo" value={selectedSchool} onChange={(e)=>setSelectedSchool(e.target.value)} className="rounded-xl border border-[#ded9cc] bg-[#f6f4ee] px-4 py-3 text-sm font-black">{teams.map((t)=><option key={t}>{t}</option>)}</select></div></section><div className="mt-5 grid gap-4 md:grid-cols-3"><Metric label="Partidos" value={list.length}/><Metric label="Finalizados" value={results.length}/><Metric label="Goles" value={results.reduce((a:number,m:Match)=>a+(m.teamA===selectedSchool?(m.scoreA??0):(m.scoreB??0)),0)}/></div><div className="mt-5 space-y-3">{list.map((m:Match)=><MatchRow key={m.id} match={m}/>)}</div></main>
}

function StatsView({ matches }: { matches: Match[] }) {
  const group=matches.filter((m:Match)=>m.stage==="grupo"); const totalGoals=group.reduce((sum:number,m:Match)=>sum+(m.scoreA??0)+(m.scoreB??0),0); const table=standings(group);
  return <main className="mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-8"><p className="text-[11px] font-black uppercase tracking-[.24em] text-[#74786a]">Estadísticas</p><h1 className="mt-2 text-[2.6rem] font-black leading-[.92] tracking-[-.075em] md:text-7xl">Estadísticas <span className="relative inline-block"><span className="relative z-10">TORR</span><span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#d7c77a]/75" /></span></h1><div className="mt-7 grid gap-4 md:grid-cols-4"><Metric label="Partidos" value={group.length}/><Metric label="Goles" value={totalGoals}/><Metric label="En juego" value={group.filter((m:Match)=>m.status==="en_curso").length}/><Metric label="Finalizados" value={group.filter((m:Match)=>m.status==="finalizado").length}/></div><section className="mt-5 rounded-[28px] border border-[#ded9cc] bg-white p-5"><h2 className="text-2xl font-black">Rendimiento general</h2><div className="mt-5 grid gap-3 md:grid-cols-2">{table.slice(0,8).map((row: Standing)=><div key={row.team} className="flex items-center gap-3 rounded-2xl bg-[#f6f4ee] p-4"><Crest team={row.team} small/><div className="min-w-0 flex-1"><div className="flex justify-between gap-3"><span className="font-black">{row.team}</span><span className="text-sm font-black">{row.pts} pts</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ded9cc]"><div className="h-full rounded-full bg-[#151711]" style={{width:`${Math.min(100,row.pts*9)}%`}}/></div></div></div>)}</div></section></main>
}

function PhotosView() { return <main className="mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-8"><p className="text-[11px] font-black uppercase tracking-[.24em] text-[#74786a]">Galería demo</p><h1 className="mt-2 text-5xl font-black tracking-[-.06em]">Fotos del torneo</h1><p className="mt-4 max-w-xl text-base font-medium leading-7 text-[#62675d]">En la versión pública original esta sección reúne imágenes del evento. Acá sólo mostramos placeholders para no reutilizar material real.</p><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({length:6}).map((_,i)=><div key={i} className="aspect-[4/3] rounded-[28px] border border-[#ded9cc] bg-gradient-to-br from-[#f0ede3] to-white p-5"><div className="flex h-full items-end rounded-[22px] border border-dashed border-[#cfc8b8] p-5"><div><Images className="h-7 w-7 text-[#74786a]"/><p className="mt-3 text-sm font-black">Foto ficticia {i+1}</p></div></div></div>)}</div></main> }

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }){return <div><p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-[#74786a]">{title}</p><div className="flex flex-wrap gap-2">{children}</div></div>}
function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }){return <button onClick={onClick} className={`rounded-full px-4 py-2.5 text-xs font-black transition ${active?"bg-[#151711] text-white":"border border-[#ded9cc] bg-[#f6f4ee] text-[#62675d]"}`}>{children}</button>}
function Team({team}:{team:string}){return <div className="flex flex-col items-center"><Crest team={team}/><p className="mt-2 text-sm font-black">{team}</p></div>}
function MatchRow({match,onClick}:{match:Match,onClick?:()=>void,key?:string|number}){return <button onClick={onClick} className="grid w-full grid-cols-[80px_1fr_auto_1fr] items-center gap-3 rounded-[22px] border border-[#ded9cc] bg-white/80 p-4 text-left shadow-sm transition hover:-translate-y-0.5"><div><p className="text-xs font-black">{match.time}</p><p className="mt-1 text-[10px] font-bold text-[#74786a]">{match.court}</p></div><div className="flex items-center gap-2"><Crest team={match.teamA} small/><span className="truncate text-sm font-black">{match.teamA}</span></div><span className="rounded-xl bg-[#f6f4ee] px-3 py-2 text-sm font-black">{match.scoreA??"-"} · {match.scoreB??"-"}</span><div className="flex items-center justify-end gap-2"><span className="truncate text-sm font-black">{match.teamB}</span><Crest team={match.teamB} small/></div></button>}
function StandingTable({rows}:{rows:Standing[]}){return <div className="overflow-hidden rounded-[28px] border border-[#ded9cc] bg-white"><div className="grid grid-cols-[55px_1fr_repeat(5,55px)] bg-[#151711] px-4 py-3 text-[10px] font-black uppercase tracking-[.12em] text-white"><span>#</span><span>Equipo</span><span>Pts</span><span>PJ</span><span>GF</span><span>GC</span><span>Dif</span></div>{rows.map((r,i)=><div key={r.team} className="grid grid-cols-[55px_1fr_repeat(5,55px)] items-center border-t border-[#eee9dd] px-4 py-3 text-sm"><span className="font-black">{i+1}</span><span className="flex items-center gap-2 font-black"><Crest team={r.team} small/>{r.team}</span><span className="font-black">{r.pts}</span><span>{r.j}</span><span>{r.gf}</span><span>{r.gc}</span><span>{r.dif>0?`+${r.dif}`:r.dif}</span></div>)}</div>}
function Bracket({matches}:{matches:Match[]}){const semis=matches.filter(m=>m.stage==="semifinal");const finals=matches.filter(m=>m.stage==="final");return <div className="grid gap-5 lg:grid-cols-2"><section className="rounded-[28px] border border-[#ded9cc] bg-white p-5"><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#74786a]">Semifinales</p><div className="mt-4 space-y-3">{semis.map(m=><MatchRow key={m.id} match={m}/>)}</div></section><section className="rounded-[28px] border border-[#ded9cc] bg-white p-5"><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#74786a]">Definiciones</p><div className="mt-4 space-y-3">{finals.map(m=><MatchRow key={m.id} match={m}/>)}</div></section></div>}
function Metric({label,value}:{label:string,value:number|string}){return <div className="rounded-[24px] border border-[#ded9cc] bg-white p-5 shadow-sm"><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#74786a]">{label}</p><p className="mt-3 text-4xl font-black tracking-[-.06em]">{value}</p></div>}

export default function TournamentPlatformPage(){return <CaseShell project={project}><TournamentDemo/></CaseShell>}
