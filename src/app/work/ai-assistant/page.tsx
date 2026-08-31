"use client";

import { FormEvent, useMemo, useState } from "react";
import CaseShell from "@/components/CaseShell";
import { projects } from "@/lib/projects";
import { useLocale } from "@/components/LocaleProvider";
import { Bot, CircleUserRound, Headphones, Search, Send, Settings, Sparkles, UserRound } from "lucide-react";

const project = projects.find((item) => item.slug === "ai-assistant")!;
type Msg = { role: "user" | "assistant"; text: string };
type Conversation = { id: string; title: string; status: "active" | "handoff"; messages: Msg[] };

const conversationsSeed: Conversation[] = [
  { id: "billing", title: "Consulta de facturación", status: "active", messages: [{ role: "user", text: "Necesito saber cómo funciona la facturación." }, { role: "assistant", text: "Puedo explicarte el circuito y, si hace falta revisar un caso particular, derivarlo a una persona conservando el contexto." }] },
  { id: "hours", title: "Horarios de atención", status: "active", messages: [{ role: "user", text: "¿En qué horario atienden?" }, { role: "assistant", text: "La base de conocimiento de demostración indica atención de lunes a viernes de 8:00 a 17:00." }] },
  { id: "handoff", title: "Derivación solicitada", status: "handoff", messages: [{ role: "user", text: "Quiero hablar con una persona." }, { role: "assistant", text: "La conversación quedó marcada para derivación humana con su contexto adjunto." }] },
];

export default function AiDemo() {
  const { lang } = useLocale();
  const es = lang === "es";
  const [conversations, setConversations] = useState<Conversation[]>(conversationsSeed);
  const [activeId, setActiveId] = useState("billing");
  const [query, setQuery] = useState("");
  const [value, setValue] = useState("");
  const active = conversations.find((conversation) => conversation.id === activeId) ?? conversations[0];

  const filtered = useMemo(() => conversations.filter((conversation) => conversation.title.toLowerCase().includes(query.toLowerCase())), [conversations, query]);
  const reply = (text: string) => {
    const normalized = text.toLowerCase();
    if (normalized.includes("fact") || normalized.includes("invoice") || normalized.includes("pago") || normalized.includes("payment")) return es ? "Puedo explicarte el circuito de facturación y la información necesaria. Si necesitás revisar un caso particular, puedo derivarlo a una persona conservando el contexto." : "I can explain the billing workflow and required information. If you need an account-specific review, I can hand the conversation to a person without losing context.";
    if (normalized.includes("horario") || normalized.includes("schedule") || normalized.includes("hours")) return es ? "La base de conocimiento de demostración indica atención de lunes a viernes de 8:00 a 17:00. ¿Querés que te indique el canal para consultas fuera de horario?" : "The demo knowledge base says service hours are Monday to Friday, 8:00–17:00. Would you like the after-hours contact channel?";
    if (normalized.includes("persona") || normalized.includes("human")) return es ? "Perfecto. Marco la conversación para derivación humana y adjunto el contexto actual para que no tengas que repetir todo." : "Absolutely. I’ll mark the conversation for human handoff and attach the current context so you don’t have to repeat everything.";
    return es ? "Encontré información relacionada en la base de conocimiento de demostración. Puedo aclarar el proceso, pedir un dato que falte o derivar el caso a una persona." : "I found related information in the demo knowledge base. I can clarify the process, ask for missing context, or hand the case to a person.";
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;
    const userText = value.trim();
    setConversations((items) => items.map((conversation) => conversation.id === activeId ? { ...conversation, messages: [...conversation.messages, { role: "user", text: userText }, { role: "assistant", text: reply(userText) }] } : conversation));
    setValue("");
  };

  const handoff = () => {
    setConversations((items) => items.map((conversation) => conversation.id === activeId ? { ...conversation, status: "handoff", messages: [...conversation.messages, { role: "assistant", text: es ? "Listo. Dejé este caso en la cola de derivación humana con todo el contexto de la conversación." : "Done. I placed this case in the human handoff queue with the full conversation context." }] } : conversation));
  };

  return <CaseShell project={project}><div className="min-h-[760px] bg-[#080b12] text-[#eef4ff]" style={{ backgroundImage: "radial-gradient(circle at top left, rgba(124,140,255,.22), transparent 34%), radial-gradient(circle at bottom right, rgba(56,189,248,.12), transparent 32%)" }}>
    <div className="flex h-[72px] items-center justify-between border-b border-white/10 bg-[#080b12]/75 px-5 backdrop-blur-xl"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#7c8cff] to-[#38bdf8] shadow-lg"><Bot className="h-5 w-5" /></span><div><p className="text-sm font-black">Panel Admin — Asistente TORR</p><p className="text-xs text-[#91a0b7]">{es ? "Entorno de demostración" : "Demo environment"}</p></div><span className="ml-3 h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_0_6px_rgba(34,197,94,.12)]" /></div><div className="flex gap-2"><span className="rounded-full border border-white/10 bg-[#0f172a]/80 px-3 py-1.5 text-xs font-black text-[#91a0b7]">{conversations.length} {es ? "activas" : "active"}</span><span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs font-black text-green-200">Online</span></div></div>
    <div className="grid min-h-[688px] lg:grid-cols-[320px_1fr_300px]">
      <aside className="hidden border-r border-white/10 bg-[#0c111d]/75 lg:flex lg:flex-col"><div className="border-b border-white/10 p-4"><div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" /><input aria-label={es ? "Buscar conversación" : "Search conversation"} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={es ? "Buscar conversación..." : "Search conversation..."} className="w-full rounded-2xl border border-white/10 bg-[#0f172a]/80 py-3 pl-10 pr-3 text-sm text-white outline-none" /></div></div><div className="space-y-2 p-3">{filtered.map((conversation) => <button key={conversation.id} onClick={() => setActiveId(conversation.id)} className={`w-full rounded-2xl border p-3 text-left transition ${conversation.id === activeId ? "border-[#7c8cff]/35 bg-[#7c8cff]/10" : "border-white/10 bg-[#0f172a]/60 hover:bg-[#121b2d]"}`}><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5"><CircleUserRound className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{conversation.title}</p><p className="mt-1 text-xs text-[#91a0b7]">{conversation.status === "handoff" ? (es ? "Derivación pendiente" : "Handoff pending") : (es ? "Activo ahora" : "Active now")}</p></div>{conversation.status === "handoff" ? <span className="h-2 w-2 rounded-full bg-amber-400" /> : null}</div></button>)}</div></aside>
      <section className="flex min-w-0 flex-col"><div className="border-b border-white/10 bg-[#0c111d]/55 px-5 py-4"><p className="font-black">{active.title}</p><p className="mt-1 text-xs text-[#91a0b7]">{es ? "Memoria de contexto activa · base de conocimiento controlada" : "Context memory active · controlled knowledge base"}</p></div><div className="flex-1 space-y-4 overflow-y-auto p-5 md:p-7">{active.messages.map((message, index) => <div key={`${active.id}-${index}`} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>{message.role === "assistant" ? <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#7c8cff] to-[#38bdf8]"><Sparkles className="h-4 w-4" /></span> : null}<div className={`max-w-xl rounded-2xl border px-4 py-3 text-sm leading-6 ${message.role === "user" ? "border-[#7c8cff]/25 bg-[#7c8cff]/15 text-white" : "border-white/10 bg-[#121826] text-[#d9e4f6]"}`}>{message.text}</div>{message.role === "user" ? <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#121826]"><UserRound className="h-4 w-4" /></span> : null}</div>)}</div><form onSubmit={submit} className="border-t border-white/10 bg-[#0c111d]/75 p-4"><div className="mx-auto flex max-w-3xl gap-2"><input aria-label={es ? "Escribir una consulta de prueba" : "Write a test question"} value={value} onChange={(event) => setValue(event.target.value)} placeholder={es ? "Escribí una consulta de prueba..." : "Write a test question..."} className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#0f172a]/85 px-4 py-3 text-sm text-white outline-none focus:border-[#7c8cff]/70" /><button type="submit" aria-label={es ? "Enviar mensaje" : "Send message"} className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#7c8cff] to-[#4f46e5] text-white"><Send className="h-4 w-4" /></button></div></form></section>
      <aside className="hidden border-l border-white/10 bg-[#0c111d]/75 p-4 xl:block"><p className="text-xs font-black uppercase tracking-[.1em] text-[#91a0b7]">{es ? "Detalles" : "Details"}</p><div className="mt-4 space-y-3">{[[Settings, es ? "Estado" : "Status", active.status === "handoff" ? (es ? "DERIVACIÓN" : "HANDOFF") : "ACTIVE"], [Sparkles, es ? "Memoria" : "Memory", es ? "Contexto activo" : "Context active"], [Headphones, es ? "Derivación" : "Handoff", active.status === "handoff" ? (es ? "Solicitada" : "Requested") : (es ? "Disponible" : "Available")]].map(([Icon, label, item]) => { const I = Icon as typeof Settings; return <div key={String(label)} className="rounded-2xl border border-white/10 bg-[#121826] p-4"><I className="h-5 w-5 text-[#7c8cff]" /><p className="mt-3 text-[10px] font-black uppercase tracking-widest text-[#64748b]">{String(label)}</p><p className="mt-1 text-sm font-bold">{String(item)}</p></div>; })}</div><button onClick={handoff} disabled={active.status === "handoff"} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-green-500/30 bg-green-500/10 px-3 py-3 text-sm font-black text-green-200 transition disabled:cursor-default disabled:border-amber-500/20 disabled:bg-amber-500/10 disabled:text-amber-200"><Headphones className="h-4 w-4" />{active.status === "handoff" ? (es ? "Derivación solicitada" : "Handoff requested") : (es ? "Derivar a persona" : "Human handoff")}</button></aside>
    </div>
  </div></CaseShell>;
}
