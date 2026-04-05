"use client";
import { useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const CATS = [
  { key: "flights", label: "Vuelos", default: 680, color: "#C4975A" },
  { key: "accommodation", label: "Alojamiento", default: 500, color: "#A87840" },
  { key: "food", label: "Comidas", default: 300, color: "#8A6030" },
  { key: "activities", label: "Actividades", default: 220, color: "#6A4820" },
  { key: "transport", label: "Transporte local", default: 120, color: "#4A3010" },
  { key: "extras", label: "Extras", default: 100, color: "#2A1808" },
];

export function BudgetTab() {
  const [vals, setVals] = useState<Record<string, number>>(Object.fromEntries(CATS.map(c => [c.key, c.default])));
  const total = Object.values(vals).reduce((a, b) => a + b, 0);

  const chartData = {
    labels: CATS.map(c => c.label),
    datasets: [{ data: CATS.map(c => vals[c.key]), backgroundColor: CATS.map(c => c.color), borderColor: "#080808", borderWidth: 3, hoverOffset: 6 }],
  };

  return (
    <div className="space-y-6">
      <div>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px", color: "#8A8480" }}>Total estimado</p>
        <p style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 400, fontSize: "2.5rem", color: "#C4975A", lineHeight: 1 }}>${total.toLocaleString()}</p>
      </div>
      <div className="relative w-44 h-44 mx-auto">
        <Doughnut data={chartData} options={{ responsive: true, plugins: { legend: { display: false }, tooltip: { backgroundColor: "#181818", titleColor: "#F0EBE1", bodyColor: "#C4975A", borderColor: "#2A2A2A", borderWidth: 1 } }, cutout: "72%" } as Parameters<typeof Doughnut>[0]["options"]} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#8A8480" }}>total</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "18px", color: "#F0EBE1" }}>${total.toLocaleString()}</span>
        </div>
      </div>
      <div className="space-y-2">
        {CATS.map(cat => (
          <div key={cat.key} className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: cat.color }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", flex: 1, color: "#8A8480" }}>{cat.label}</span>
            <div className="flex items-center gap-1">
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#8A8480" }}>$</span>
              <input type="number" value={vals[cat.key]} onChange={e => setVals(p => ({ ...p, [cat.key]: +e.target.value }))}
                className="w-16 text-right rounded-[4px] px-2 py-1 outline-none"
                style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "13px", background: "#181818", border: "1px solid #2A2A2A", color: "#F0EBE1" }}
                aria-label={`Presupuesto ${cat.label}`}
                onFocus={e => (e.target.style.borderColor = "#C4975A")}
                onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
            </div>
          </div>
        ))}
      </div>
      <div className="pt-3" style={{ borderTop: "1px solid #1a1a1a" }}>
        <div className="flex justify-between">
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#8A8480" }}>Total estimado</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#C4975A" }}>${total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
