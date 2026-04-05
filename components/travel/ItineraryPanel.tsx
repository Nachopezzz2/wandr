"use client";
import { useState } from "react";
import { RefreshCw, GripVertical, Sun, Sunset, Moon } from "lucide-react";
import { useTripStore } from "@/store/tripStore";
import { Button } from "@/components/ui/Button";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const TIME_META = {
  morning: { label: "MAÑANA", Icon: Sun, color: "#E8B45A" },
  afternoon: { label: "TARDE", Icon: Sunset, color: "#C4975A" },
  evening: { label: "NOCHE", Icon: Moon, color: "#7A8FC4" },
};

interface ActivityData {
  id: string;
  time_of_day: "morning" | "afternoon" | "evening";
  name: string;
  description: string;
  duration_hours: number;
  cost_estimate: string;
  location: string;
  category: string;
}

interface DayData {
  day: number;
  date: string;
  activities: ActivityData[];
}

const MOCK_DAYS: DayData[] = [
  { day: 1, date: "Día 1", activities: [
    { id: "1-1", time_of_day: "morning", name: "Llegada y check-in", description: "Llegada al aeropuerto, traslado y check-in en el hotel.", duration_hours: 2, cost_estimate: "Incluido", location: "Aeropuerto", category: "Logística" },
    { id: "1-2", time_of_day: "afternoon", name: "Exploración del centro", description: "Primera caminata por el centro histórico de la ciudad.", duration_hours: 3, cost_estimate: "Gratis", location: "Centro histórico", category: "Turismo" },
    { id: "1-3", time_of_day: "evening", name: "Cena de bienvenida", description: "Restaurante local recomendado con vista panorámica.", duration_hours: 2, cost_estimate: "$30–50", location: "Centro", category: "Gastronomía" },
  ]},
  { day: 2, date: "Día 2", activities: [
    { id: "2-1", time_of_day: "morning", name: "Tour guiado de museos", description: "Visita a los principales museos de la ciudad.", duration_hours: 4, cost_estimate: "$20", location: "Zona cultural", category: "Cultura" },
    { id: "2-2", time_of_day: "afternoon", name: "Mercado local", description: "Gastronomía y artesanías en el mercado central.", duration_hours: 2, cost_estimate: "$10–20", location: "Mercado central", category: "Gastronomía" },
    { id: "2-3", time_of_day: "evening", name: "Show nocturno", description: "Espectáculo de música o danza local.", duration_hours: 2, cost_estimate: "$25–40", location: "Teatro/Venue", category: "Entretenimiento" },
  ]},
  { day: 3, date: "Día 3", activities: [
    { id: "3-1", time_of_day: "morning", name: "Excursión de día completo", description: "Visita a sitio natural o arqueológico cercano.", duration_hours: 8, cost_estimate: "$45–80", location: "Excursión", category: "Naturaleza" },
  ]},
];

function ActivityCard({ activity }: { activity: ActivityData }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: activity.id });
  const meta = TIME_META[activity.time_of_day];
  const MetaIcon = meta.Icon;

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="group flex gap-3 p-4 rounded-[12px] transition-all duration-150"
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderLeftColor = "#C4975A";
        (e.currentTarget as HTMLDivElement).style.border = "1px solid #2A2A2A";
        (e.currentTarget as HTMLDivElement).style.background = "#181818";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.border = "1px solid transparent";
        (e.currentTarget as HTMLDivElement).style.background = "#111111";
      }}
    >
      <button {...attributes} {...listeners} className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Arrastrar">
        <GripVertical size={14} color="#2A2A2A" />
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <MetaIcon size={10} color={meta.color} />
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "10px", letterSpacing: "0.08em", color: meta.color }}>{meta.label}</span>
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "14px", marginBottom: "4px", color: "#F0EBE1" }} className="truncate">{activity.name}</p>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", marginBottom: "8px", color: "#8A8480" }} className="line-clamp-1">{activity.description}</p>
        <div className="flex gap-4">
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#8A8480" }}>⏱ {activity.duration_hours}h</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#C4975A" }}>{activity.cost_estimate}</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#8A8480" }} className="truncate">📍 {activity.location}</span>
        </div>
      </div>
    </div>
  );
}

export function ItineraryPanel() {
  const { itinerary } = useTripStore();
  const [days, setDays] = useState<DayData[]>(
    itinerary.length > 0
      ? itinerary.map(d => ({ ...d, date: `Día ${d.day}` }))
      : MOCK_DAYS
  );
  const [regenerating, setRegenerating] = useState<number | null>(null);
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: { active: { id: string | number }; over: { id: string | number } | null }, dayIdx: number) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setDays(prev => {
        const next = [...prev];
        const day = { ...next[dayIdx], activities: [...next[dayIdx].activities] };
        const from = day.activities.findIndex(a => a.id === active.id);
        const to = day.activities.findIndex(a => a.id === over!.id);
        day.activities = arrayMove(day.activities, from, to);
        next[dayIdx] = day;
        return next;
      });
    }
  };

  const regenDay = async (dayNum: number) => {
    setRegenerating(dayNum);
    await new Promise(r => setTimeout(r, 1500));
    setRegenerating(null);
  };

  return (
    <div>
      {/* Controls */}
      <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid #1a1a1a" }}>
        <div className="flex gap-1">
          {["Vista día", "Vista completa", "Mapa"].map((t, i) => (
            <button key={t} style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              height: "32px",
              padding: "0 12px",
              borderRadius: "4px",
              color: i === 0 ? "#C4975A" : "#8A8480",
              background: i === 0 ? "rgba(196,151,90,0.08)" : "transparent",
            }}>{t}</button>
          ))}
        </div>
        <Button variant="secondary" size="sm">
          <RefreshCw size={14} /> Regenerar todo
        </Button>
      </div>

      {/* Days */}
      <div className="p-6 space-y-8">
        {days.map((day, dayIdx) => (
          <div key={day.day}>
            <div className="flex items-center justify-between mb-4">
              <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "15px", color: "#F0EBE1" }}>
                {day.date}
              </h3>
              <button
                onClick={() => regenDay(day.day)}
                className="flex items-center gap-1.5 h-9 px-3 rounded-[4px] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#8A8480" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C4975A")}
                onMouseLeave={e => (e.currentTarget.style.color = "#8A8480")}
                aria-label={`Regenerar día ${day.day}`}>
                <RefreshCw size={12} className={regenerating === day.day ? "animate-spin" : ""} />
                Regenerar este día
              </button>
            </div>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={e => handleDragEnd(e as { active: { id: string | number }; over: { id: string | number } | null }, dayIdx)}>
              <SortableContext items={day.activities.map(a => a.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {day.activities.map(activity => <ActivityCard key={activity.id} activity={activity} />)}
                </div>
              </SortableContext>
            </DndContext>
            {dayIdx < days.length - 1 && <div className="mt-8 h-px" style={{ background: "#1a1a1a" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
