"use client";
import { ExternalLink } from "lucide-react";
import { useTripStore } from "@/store/tripStore";
import { Button } from "@/components/ui/Button";

const MOCK_FLIGHTS = [
  { airline: "LATAM Airlines", dep: "07:30", arr: "14:45", duration: "7h 15m", stops: "Directo", price: "$680", badge: "Mejor precio" },
  { airline: "Iberia", dep: "11:00", arr: "19:20", duration: "8h 20m", stops: "1 escala", price: "$520", badge: "Más popular" },
  { airline: "Air Europa", dep: "23:55", arr: "08:10+1", duration: "8h 15m", stops: "Directo", price: "$710", badge: null },
];

export function FlightsTab() {
  const { answers } = useTripStore();
  const gfUrl = `https://www.google.com/travel/flights?q=flights+to+${encodeURIComponent(answers.destination || "")}+from+${encodeURIComponent(answers.origin || "")}`;

  return (
    <div className="space-y-4">
      <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "15px", color: "#F0EBE1" }}>
        Vuelos sugeridos{answers.origin ? ` desde ${answers.origin}` : ""}
      </h3>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#8A8480" }}>Los precios son estimativos y pueden variar.</p>

      <div className="space-y-3">
        {MOCK_FLIGHTS.map((f, i) => (
          <div key={i} className="p-4 rounded-[12px] transition-colors" style={{ border: "1px solid #2A2A2A", background: "#111111" }}>
            <div className="flex items-start justify-between mb-3">
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "14px", color: "#F0EBE1" }}>{f.airline}</span>
              {f.badge && <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "10px", letterSpacing: "0.06em", padding: "4px 8px", borderRadius: "4px", background: "rgba(196,151,90,0.12)", color: "#C4975A" }}>{f.badge}</span>}
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "14px", color: "#F0EBE1" }}>{f.dep}</span>
              <div className="flex-1 h-px relative" style={{ background: "#2A2A2A" }}>
                <span className="absolute left-1/2 -translate-x-1/2 -top-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#8A8480" }}>{f.duration}</span>
              </div>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "14px", color: "#F0EBE1" }}>{f.arr}</span>
            </div>
            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#8A8480" }}>{f.stops}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "20px", color: "#C4975A" }}>{f.price}</span>
            </div>
            <a href={gfUrl} target="_blank" rel="noopener noreferrer" className="mt-3 block">
              <Button variant="secondary" size="sm" className="w-full">Ver en Google Flights <ExternalLink size={12} /></Button>
            </a>
          </div>
        ))}
      </div>

      <a href={gfUrl} target="_blank" rel="noopener noreferrer">
        <Button variant="ghost" size="sm" className="w-full">Buscar más opciones →</Button>
      </a>
    </div>
  );
}
