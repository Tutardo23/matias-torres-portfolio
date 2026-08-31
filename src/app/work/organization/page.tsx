"use client";

import dagre from "dagre";
import { useCallback, useEffect, useMemo, useState } from "react";
import CaseShell from "@/components/CaseShell";
import { projects } from "@/lib/projects";
import { useLocale } from "@/components/LocaleProvider";
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  ChevronUp,
  Edit3,
  Eye,
  Info,
  LayoutGrid,
  Plus,
  RotateCcw,
  Save,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

const project = projects.find((item) => item.slug === "organization")!;
const NODE_WIDTH = 380;
const NODE_HEIGHT = 292;

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
};

type Member = {
  id: string;
  role: string;
  roleTitle?: string;
  weeklyHours?: number;
  person: Person;
};

type SourceNode = {
  id: string;
  title: string;
  area: string;
  formalRole?: string;
  description: string;
  weeklyHours?: number;
  color: string;
  parentId?: string;
  person?: Person;
  members: Member[];
};

type RelationKind = "hierarchy" | "integration" | "collaboration";
type SourceEdge = { id: string; sourceId: string; targetId: string; kind: RelationKind; label?: string };
type RelationView = "hierarchy" | "integration" | "collaboration" | "all";
type Highlight = "integration" | "collaboration" | "both" | null;

type CardData = SourceNode & {
  expanded: boolean;
  hasChildren: boolean;
  relationHighlight: Highlight;
  onToggle: (id: string) => void;
  onInfo: (id: string) => void;
};

type FlowNode = Node<CardData, "orgCard">;
type FlowEdge = Edge<{ kind: RelationKind }>;

const sourceNodes: SourceNode[] = [
  {
    id: "direccion",
    title: "Dirección General",
    area: "Dirección",
    formalRole: "Directora General",
    description: "Conduce la vida institucional y articula las decisiones de los distintos equipos.",
    weeklyHours: 40,
    color: "#1C3A62",
    person: { id: "p1", firstName: "María", lastName: "González", email: "maria.gonzalez@demo.edu" },
    members: [],
  },
  {
    id: "academica",
    parentId: "direccion",
    title: "Área Académica",
    area: "Académica",
    formalRole: "Coordinadora académica",
    description: "Coordina la planificación, el acompañamiento docente y el seguimiento académico.",
    weeklyHours: 36,
    color: "#2E6B4B",
    person: { id: "p2", firstName: "Lucía", lastName: "Fernández", email: "lucia.fernandez@demo.edu" },
    members: [],
  },
  {
    id: "formacion",
    parentId: "direccion",
    title: "Formación y Tutorías",
    area: "Formación",
    formalRole: "Coordinadora de formación",
    description: "Articula tutorías, formación integral y acompañamiento personal de alumnos y familias.",
    weeklyHours: 32,
    color: "#7A4DA0",
    person: { id: "p3", firstName: "Sofía", lastName: "Martínez", email: "sofia.martinez@demo.edu" },
    members: [],
  },
  {
    id: "desarrollo",
    parentId: "direccion",
    title: "Desarrollo Institucional",
    area: "Desarrollo",
    formalRole: "Responsable de desarrollo",
    description: "Integra comunicación, familias y admisiones para fortalecer el vínculo institucional.",
    weeklyHours: 30,
    color: "#B57A18",
    person: { id: "p4", firstName: "Carolina", lastName: "Pérez", email: "carolina.perez@demo.edu" },
    members: [],
  },
  {
    id: "administracion",
    parentId: "direccion",
    title: "Administración y Operaciones",
    area: "Administración",
    formalRole: "Administrador",
    description: "Asegura recursos, procesos administrativos y soporte operativo para toda la institución.",
    weeklyHours: 40,
    color: "#64748B",
    person: { id: "p5", firstName: "Pablo", lastName: "Sánchez", email: "pablo.sanchez@demo.edu" },
    members: [],
  },
  {
    id: "primaria",
    parentId: "academica",
    title: "Nivel Primario",
    area: "Académica",
    formalRole: "Directora de nivel",
    description: "Coordina y acompaña la gestión académica y operativa del Nivel Primario.",
    weeklyHours: 36,
    color: "#2E6B4B",
    person: { id: "p6", firstName: "Ana", lastName: "Ruiz", email: "ana.ruiz@demo.edu" },
    members: [
      { id: "m1", role: "team", roleTitle: "Secretaria", weeklyHours: 30, person: { id: "p7", firstName: "Valeria", lastName: "López" } },
      { id: "m2", role: "team", roleTitle: "Coordinador", weeklyHours: 24, person: { id: "p8", firstName: "Tomás", lastName: "Herrera" } },
    ],
  },
  {
    id: "secundaria",
    parentId: "academica",
    title: "Nivel Secundario",
    area: "Académica",
    formalRole: "Rector",
    description: "Conduce y acompaña la gestión académica, formativa y cotidiana del Nivel Secundario.",
    weeklyHours: 36,
    color: "#2E6B4B",
    person: { id: "p9", firstName: "Martín", lastName: "Suárez", email: "martin.suarez@demo.edu" },
    members: [],
  },
  {
    id: "tutores",
    parentId: "formacion",
    title: "Equipo de Tutores",
    area: "Formación",
    formalRole: "Equipo",
    description: "Brinda acompañamiento personal a los alumnos y articula el vínculo con familias y docentes.",
    color: "#7A4DA0",
    members: [
      { id: "m3", role: "team", roleTitle: "Tutor", weeklyHours: 20, person: { id: "p10", firstName: "Nicolás", lastName: "Romero" } },
      { id: "m4", role: "team", roleTitle: "Tutora", weeklyHours: 20, person: { id: "p11", firstName: "Camila", lastName: "Torres" } },
      { id: "m5", role: "team", roleTitle: "Tutor", weeklyHours: 20, person: { id: "p12", firstName: "Diego", lastName: "Molina" } },
    ],
  },
  {
    id: "familias",
    parentId: "desarrollo",
    title: "Familias",
    area: "Desarrollo",
    formalRole: "Responsable de familias",
    description: "Fortalece el vínculo con las familias y organiza instancias de participación institucional.",
    weeklyHours: 24,
    color: "#B57A18",
    person: { id: "p13", firstName: "Julia", lastName: "Castro", email: "julia.castro@demo.edu" },
    members: [],
  },
  {
    id: "comunicacion",
    parentId: "desarrollo",
    title: "Comunicación",
    area: "Desarrollo",
    formalRole: "Responsable de comunicación",
    description: "Ordena la comunicación institucional y acompaña campañas, eventos y contenidos.",
    weeklyHours: 24,
    color: "#B57A18",
    person: { id: "p14", firstName: "Valentina", lastName: "Ríos", email: "valentina.rios@demo.edu" },
    members: [],
  },
  {
    id: "recepcion",
    parentId: "administracion",
    title: "Recepción",
    area: "Operaciones",
    formalRole: "Equipo de recepción",
    description: "Recibe y orienta a las familias y brinda soporte cotidiano a la comunidad educativa.",
    color: "#64748B",
    members: [
      { id: "m6", role: "team", roleTitle: "Recepción", weeklyHours: 40, person: { id: "p15", firstName: "Laura", lastName: "Medina" } },
      { id: "m7", role: "team", roleTitle: "Recepción", weeklyHours: 30, person: { id: "p16", firstName: "Inés", lastName: "Vega" } },
    ],
  },
];

const sourceEdges: SourceEdge[] = [
  ["h1", "direccion", "academica"], ["h2", "direccion", "formacion"], ["h3", "direccion", "desarrollo"], ["h4", "direccion", "administracion"],
  ["h5", "academica", "primaria"], ["h6", "academica", "secundaria"], ["h7", "formacion", "tutores"], ["h8", "desarrollo", "familias"], ["h9", "desarrollo", "comunicacion"], ["h10", "administracion", "recepcion"],
].map(([id, sourceId, targetId]) => ({ id, sourceId, targetId, kind: "hierarchy" as const }));
sourceEdges.push(
  { id: "i1", sourceId: "formacion", targetId: "familias", kind: "integration", label: "Integra" },
  { id: "i2", sourceId: "academica", targetId: "formacion", kind: "integration", label: "Integra" },
  { id: "c1", sourceId: "familias", targetId: "comunicacion", kind: "collaboration", label: "Colabora" },
  { id: "c2", sourceId: "academica", targetId: "comunicacion", kind: "collaboration", label: "Colabora" },
);

function fullName(person?: Person) {
  return person ? `${person.firstName} ${person.lastName}`.trim() : "Cargo sin persona asignada";
}

function peopleFor(node: SourceNode) {
  const people: { id: string; name: string; role: string }[] = [];
  if (node.person) people.push({ id: node.person.id, name: fullName(node.person), role: node.formalRole || node.title });
  node.members.forEach((member) => people.push({ id: member.person.id, name: fullName(member.person), role: member.roleTitle || "Equipo" }));
  return people;
}

function collectVisible(expanded: Set<string>) {
  const visible = new Set<string>();
  const queue = ["direccion"];
  while (queue.length) {
    const id = queue.shift()!;
    visible.add(id);
    if (!expanded.has(id)) continue;
    sourceNodes.filter((node) => node.parentId === id).forEach((child) => queue.push(child.id));
  }
  return visible;
}

function autoLayout(visible: Set<string>) {
  const graph = new dagre.graphlib.Graph();
  graph.setDefaultEdgeLabel(() => ({}));
  graph.setGraph({ rankdir: "TB", ranksep: 150, nodesep: 90, marginx: 80, marginy: 70, ranker: "network-simplex" });

  sourceNodes.filter((node) => visible.has(node.id)).forEach((node) => graph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT }));
  sourceEdges.filter((edge) => edge.kind === "hierarchy" && visible.has(edge.sourceId) && visible.has(edge.targetId)).forEach((edge) => graph.setEdge(edge.sourceId, edge.targetId));
  dagre.layout(graph);

  return new Map(sourceNodes.filter((node) => visible.has(node.id)).map((node) => {
    const point = graph.node(node.id);
    return [node.id, { x: point.x - NODE_WIDTH / 2, y: point.y - NODE_HEIGHT / 2 }];
  }));
}

function OrgCard({ id, data, selected }: NodeProps<FlowNode>) {
  const people = peopleFor(data);
  const highlightClass = data.relationHighlight === "integration"
    ? "border-red-500 ring-[7px] ring-red-300/60"
    : data.relationHighlight === "collaboration"
      ? "border-blue-500 ring-[7px] ring-blue-300/60"
      : data.relationHighlight === "both"
        ? "border-violet-500 ring-[7px] ring-violet-300/60"
        : "border-slate-200";

  return (
    <div className="relative w-[380px] pb-7">
      <Handle id="hierarchy-target" type="target" position={Position.Top} className="!h-1 !w-1 !border-0 !bg-transparent !opacity-0" />
      <div className={`overflow-hidden rounded-[26px] border bg-white shadow-xl transition ${selected ? "border-amber-300 ring-4 ring-amber-300/60" : highlightClass}`}>
        {data.relationHighlight ? (
          <span className={`absolute right-3 top-3 z-20 rounded-full border px-3 py-1.5 text-[10px] font-black uppercase tracking-[.1em] shadow ${data.relationHighlight === "integration" ? "border-red-200 bg-red-50 text-red-700" : data.relationHighlight === "collaboration" ? "border-blue-200 bg-blue-50 text-blue-700" : "border-violet-200 bg-violet-50 text-violet-700"}`}>
            {data.relationHighlight === "integration" ? "Integra" : data.relationHighlight === "collaboration" ? "Colabora" : "Integra + Colabora"}
          </span>
        ) : null}

        <div className="flex min-h-[126px] items-center gap-4 px-5 py-4 text-white" style={{ backgroundColor: data.color }}>
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white/95 shadow-sm"><UserRound className="h-8 w-8 text-slate-400" /></div>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight text-white/75">{data.formalRole || data.area}</p>
            <h3 className="mt-1 text-[22px] font-black leading-tight">{data.title}</h3>
            {data.person ? <p className="mt-2 text-base font-bold text-white/95">{fullName(data.person)}</p> : null}
          </div>
        </div>

        <div className="min-h-[82px] border-b border-slate-200 bg-slate-50/80 px-5 py-3.5">
          <p className="text-sm font-semibold leading-relaxed text-slate-600">{data.description}</p>
        </div>

        <div className="min-h-[60px] px-5 py-3">
          {people.length > 1 ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex -space-x-2">{people.slice(0, 4).map((person) => <span key={person.id} className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-slate-100 text-[10px] font-black text-[#123868]">{person.name.split(" ").map((p) => p[0]).slice(0,2).join("")}</span>)}</div>
              <span className="text-xs font-black text-slate-400">{people.length} personas</span>
            </div>
          ) : (
            <p className="text-xs font-black text-slate-400">{data.weeklyHours ? `${data.weeklyHours} hs. semanales` : "Equipo institucional"}</p>
          )}
        </div>
      </div>

      <div className="absolute -bottom-[18px] left-0 right-0 z-30 flex justify-center gap-3">
        {data.hasChildren ? (
          <button type="button" onClick={(event) => { event.stopPropagation(); data.onToggle(id); }} className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white text-white shadow-lg transition hover:scale-105" style={{ backgroundColor: data.color }} title={data.expanded ? "Cerrar dependencias" : "Abrir dependencias"}>
            {data.expanded ? <ChevronUp className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          </button>
        ) : null}
        <button type="button" onClick={(event) => { event.stopPropagation(); data.onInfo(id); }} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border-4 border-white bg-amber-400 px-3 text-[#123868] shadow-lg transition hover:scale-105" title="Ver ficha">
          <Info className="h-5 w-5" />{people.length > 1 ? <span className="text-xs font-black">{people.length}</span> : null}
        </button>
      </div>

      <Handle id="relation-source-left" type="source" position={Position.Left} className="!h-2 !w-2 !border-0 !bg-transparent !opacity-0" />
      <Handle id="relation-target-left" type="target" position={Position.Left} className="!h-2 !w-2 !border-0 !bg-transparent !opacity-0" />
      <Handle id="relation-source-right" type="source" position={Position.Right} className="!h-2 !w-2 !border-0 !bg-transparent !opacity-0" />
      <Handle id="relation-target-right" type="target" position={Position.Right} className="!h-2 !w-2 !border-0 !bg-transparent !opacity-0" />
      <Handle id="hierarchy-source" type="source" position={Position.Bottom} className="!h-1 !w-1 !border-0 !bg-transparent !opacity-0" />
    </div>
  );
}

const nodeTypes = { orgCard: OrgCard };

function Chart() {
  const { lang } = useLocale();
  const es = lang === "es";
  const { fitView } = useReactFlow();
  const [flowNodes, setFlowNodes, onNodesChange] = useNodesState<FlowNode>([]);
  const [flowEdges, setFlowEdges] = useEdgesState<FlowEdge>([]);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(["direccion"]));
  const [relationView, setRelationView] = useState<RelationView>("hierarchy");
  const [infoId, setInfoId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [manualPositions, setManualPositions] = useState<Map<string, { x: number; y: number }> | null>(null);
  const [saved, setSaved] = useState(false);

  const scheduleFit = useCallback((duration = 420) => {
    window.setTimeout(() => {
      requestAnimationFrame(() => {
        fitView({ padding: 0.16, duration, maxZoom: 0.9, minZoom: 0.35 });
      });
    }, 80);
  }, [fitView]);

  const rebuild = useCallback(() => {
    const visible = collectVisible(expanded);
    const layout = manualPositions ?? autoLayout(visible);

    const relationByNode = new Map<string, { integration: boolean; collaboration: boolean }>();
    sourceEdges.filter((edge) => edge.kind !== "hierarchy").forEach((edge) => {
      [edge.sourceId, edge.targetId].forEach((id) => {
        const current = relationByNode.get(id) ?? { integration: false, collaboration: false };
        if (edge.kind === "integration") current.integration = true;
        if (edge.kind === "collaboration") current.collaboration = true;
        relationByNode.set(id, current);
      });
    });

    const nextNodes: FlowNode[] = sourceNodes.filter((node) => visible.has(node.id)).map((node) => {
      const rel = relationByNode.get(node.id);
      let relationHighlight: Highlight = null;
      if (relationView === "integration" && rel?.integration) relationHighlight = "integration";
      if (relationView === "collaboration" && rel?.collaboration) relationHighlight = "collaboration";
      if (relationView === "all" && rel) relationHighlight = rel.integration && rel.collaboration ? "both" : rel.integration ? "integration" : rel.collaboration ? "collaboration" : null;
      return {
        id: node.id,
        type: "orgCard",
        position: layout.get(node.id) ?? { x: 0, y: 0 },
        draggable: editMode,
        data: {
          ...node,
          expanded: expanded.has(node.id),
          hasChildren: sourceNodes.some((candidate) => candidate.parentId === node.id),
          relationHighlight,
          onToggle: (id: string) => {
            setManualPositions(null);
            setSaved(false);
            setExpanded((previous) => {
              const next = new Set(previous);
              next.has(id) ? next.delete(id) : next.add(id);
              return next;
            });
          },
          onInfo: setInfoId,
        },
      };
    });

    const nextEdges: FlowEdge[] = sourceEdges
      .filter((edge) => visible.has(edge.sourceId) && visible.has(edge.targetId))
      .filter((edge) => edge.kind === "hierarchy" || relationView === "all" || relationView === edge.kind)
      .map((edge) => {
        const relation = edge.kind !== "hierarchy";
        const stroke = edge.kind === "integration" ? "#ef4444" : edge.kind === "collaboration" ? "#3b82f6" : "#94a3b8";
        return {
          id: edge.id,
          source: edge.sourceId,
          target: edge.targetId,
          sourceHandle: relation ? "relation-source-right" : "hierarchy-source",
          targetHandle: relation ? "relation-target-left" : "hierarchy-target",
          label: relation ? edge.label : undefined,
          type: "smoothstep",
          markerEnd: { type: MarkerType.ArrowClosed, color: stroke },
          style: { stroke, strokeWidth: relation ? 3 : 2.2, strokeDasharray: relation ? "7 6" : undefined },
          labelStyle: { fill: stroke, fontWeight: 900, fontSize: 11 },
          data: { kind: edge.kind },
        };
      });

    setFlowNodes(nextNodes);
    setFlowEdges(nextEdges);
    scheduleFit(editMode ? 0 : 420);
  }, [editMode, expanded, manualPositions, relationView, scheduleFit, setFlowEdges, setFlowNodes]);

  useEffect(() => { rebuild(); }, [rebuild]);

  const showAll = () => {
    setEditMode(false);
    setManualPositions(null);
    setExpanded(new Set(sourceNodes.filter((node) => sourceNodes.some((child) => child.parentId === node.id)).map((node) => node.id)));
  };

  const reset = () => {
    setEditMode(false);
    setSaved(false);
    setManualPositions(null);
    setRelationView("hierarchy");
    setExpanded(new Set(["direccion"]));
  };

  const savePositions = () => {
    setManualPositions(new Map(flowNodes.map((node) => [node.id, node.position])));
    setEditMode(false);
    setSaved(true);
  };

  const infoNode = infoId ? sourceNodes.find((node) => node.id === infoId) : undefined;

  return (
    <div className="relative bg-[#eef3f8] text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 md:px-7">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white text-sm font-black text-[#123868] shadow-sm">CD</div>
          <div><p className="text-[10px] font-black uppercase tracking-[.12em] text-slate-400">{es ? "Organigrama institucional · Demo" : "Organization chart · Demo"}</p><h2 className="text-xl font-black tracking-[-.03em] text-[#123868]">Colegio Demostración · 2026</h2></div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-black text-slate-600 shadow-sm hover:bg-slate-50"><RotateCcw className="h-4 w-4" />{es ? "Restablecer" : "Reset"}</button>
          <button onClick={showAll} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-black text-slate-600 shadow-sm hover:bg-slate-50"><LayoutGrid className="h-4 w-4" />{es ? "Ver todo" : "Show all"}</button>
          {editMode ? <button onClick={savePositions} className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-black text-[#123868] shadow-sm"><Save className="h-4 w-4" />{es ? "Guardar posiciones" : "Save positions"}</button> : <button onClick={() => { setManualPositions(new Map(flowNodes.map((node) => [node.id, node.position]))); setEditMode(true); setSaved(false); }} className="inline-flex items-center gap-2 rounded-xl bg-[#123868] px-4 py-2.5 text-xs font-black text-white shadow-sm"><Edit3 className="h-4 w-4" />{es ? "Editar" : "Edit"}</button>}
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 md:px-7">
        <div className="flex items-center gap-3"><span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-[10px] font-black uppercase tracking-[.08em] text-blue-700"><Eye className="h-3.5 w-3.5" />{editMode ? (es ? "Modo edición" : "Edit mode") : (es ? "Modo vista" : "View mode")}</span><span className="hidden text-xs font-semibold text-slate-400 md:inline">{saved ? (es ? "Posiciones guardadas en esta demo." : "Positions saved in this demo.") : (es ? "Abrí ramas con +, filtrá relaciones y consultá cada ficha." : "Open branches with +, filter relations and inspect profiles.")}</span></div>
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          {(["hierarchy", "integration", "collaboration", "all"] as RelationView[]).map((view) => <button key={view} onClick={() => setRelationView(view)} className={`rounded-lg px-3 py-2 text-[10px] font-black ${relationView === view ? "bg-white text-[#123868] shadow-sm" : "text-slate-500"}`}>{view === "hierarchy" ? (es ? "Jerarquía" : "Hierarchy") : view === "integration" ? "Integra" : view === "collaboration" ? "Colabora" : (es ? "Todas" : "All")}</button>)}
        </div>
      </div>

      <div className="h-[760px] min-h-[620px] w-full">
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={nodeTypes}
          onNodesChange={editMode ? onNodesChange : undefined}
          fitView
          fitViewOptions={{ padding: 0.16, maxZoom: 0.9, minZoom: 0.35 }}
          minZoom={0.25}
          maxZoom={1.15}
          nodesConnectable={false}
          elementsSelectable
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#b8c7d8" />
          <Controls position="bottom-right" showInteractive={false} />
        </ReactFlow>
      </div>

      {infoNode ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-5 backdrop-blur-[2px]" onClick={() => setInfoId(null)}>
          <div className="w-full max-w-xl overflow-hidden rounded-[26px] bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-5 text-white" style={{ backgroundColor: infoNode.color }}>
              <div><p className="text-xs font-bold text-white/70">{infoNode.formalRole || infoNode.area}</p><h3 className="mt-1 text-2xl font-black">{infoNode.title}</h3></div>
              <button onClick={() => setInfoId(null)} className="grid h-10 w-10 place-items-center rounded-full bg-white/15"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-6">
              {infoNode.person ? <div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full bg-slate-100"><UserRound className="h-8 w-8 text-slate-400" /></div><div><p className="text-lg font-black text-[#123868]">{fullName(infoNode.person)}</p><p className="mt-1 text-sm font-semibold text-slate-500">{infoNode.person.email}</p></div></div> : null}
              <p className="mt-5 text-sm font-medium leading-6 text-slate-600">{infoNode.description}</p>
              <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-4"><p className="text-[9px] font-black uppercase tracking-[.1em] text-slate-400">Área</p><p className="mt-1 text-sm font-black text-slate-700">{infoNode.area}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="text-[9px] font-black uppercase tracking-[.1em] text-slate-400">Carga semanal</p><p className="mt-1 text-sm font-black text-slate-700">{infoNode.weeklyHours ? `${infoNode.weeklyHours} hs.` : "—"}</p></div></div>
              {infoNode.members.length ? <div className="mt-5"><p className="flex items-center gap-2 text-xs font-black uppercase tracking-[.1em] text-slate-400"><UsersRound className="h-4 w-4" />Equipo</p><div className="mt-3 space-y-2">{infoNode.members.map((member) => <div key={member.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3"><span className="text-sm font-black text-slate-700">{fullName(member.person)}</span><span className="text-xs font-semibold text-slate-400">{member.roleTitle}</span></div>)}</div></div> : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function OrganizationDemo() {
  return <CaseShell project={project}><ReactFlowProvider><Chart /></ReactFlowProvider></CaseShell>;
}
