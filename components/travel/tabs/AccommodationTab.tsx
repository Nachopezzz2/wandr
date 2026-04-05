"use client";
import { Star, ExternalLink } from "lucide-react";
import { useTripStore } from "@/store/tripStore";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

const FILTERS = ["Todos", "Hotel", "Airbnb", "Hostel"];
const MOCK = [
  { name: "Hotel Boutique Centro", zone: "Centro histórico", type: "Hotel", stars: 4, price: "$85", desc: "Ubicación perfecta, habitaciones elegantes.", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=80&h=80&fit=crop", badge: "Recomendado" },
  { name: "Apartamento Local", zone: "Barrio San Telmo", type: "Airbnb", stars: 5, price: "$55", desc: "Apartamento completo con cocina y terraza.", img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=80&h=80&fit=crop", badge: null },
  { name: "Hostel Viajeros", zone: "Zona céntrica", type: "Hostel", stars: 3, price: "$22", desc: "Comunidad viajera, muy bien ubicado.", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=80&h=80&fit=crop", badge: "Económico" },
];

export function AccommodationTab() {
  const { answers } = useTripStore();
  const [filter, setFilter] = useState("Todos");
  const bookingUrl = `https://www.booking.com/search.html?ss=${encodeURIComponent(answers.destination || "")}`;
  const filtered = filter === "Todos" ? MOCK : MOCK.filter(h => h.type === filter);

  return (
    <div className="space-y-4">
      <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "15px", color: "#F0EBE1" }}>Alojamientos sugeridos</h3>
      <div className="flex gap-2">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="h-7 px-3 rounded-[4px] transition-all"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", border: `1px solid ${f === filter ? "#C4975A" : "#2A2A2A"}`, color: f === filter ? "#C4975A" : "#8A8480", background: f === filter ? "rgba(196,151,90,0.08)" : "transparent" }}>
            {f}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map((h, i) => (
          <div key={i} className="p-4 rounded-[12px]" style={{ border: "1px solid #2A2A2A", background: "#111111" }}>
            <div className="flex gap-3">
              <img src={h.img} alt={h.name} className="w-16 h-16 rounded-[8px] object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "14px", color: "#F0EBE1" }}>{h.name}</p>
                  {h.badge && <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "10px", padding: "2px 8px", borderRadius: "4px", flexShrink: 0, background: "rgba(196,151,90,0.12)", color: "#C4975A" }}>{h.badge}</span>}
                </div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", marginBottom: "4px", color: "#8A8480" }}>{h.zone} · {h.type}</p>
                <div className="flex gap-0.5 mb-1">
                  {Array.from({ length: h.stars }).map((_, j) => <Star key={j} size={10} fill="#C4975A" color="#C4975A" />)}
                </div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#8A8480" }}>{h.desc}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "18px", color: "#C4975A" }}>{h.price}<span style={{ fontSize: "12px", fontWeight: 400, color: "#8A8480" }}>/noche</span></span>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="sm">Ver disponibilidad <ExternalLink size={12} /></Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
