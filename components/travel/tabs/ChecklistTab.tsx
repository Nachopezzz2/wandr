"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";

const INITIAL = [
  { id: "1", cat: "DOCUMENTOS", text: "Verificar vigencia del pasaporte (mínimo 6 meses)", done: false },
  { id: "2", cat: "DOCUMENTOS", text: "Tramitar visa si es necesaria", done: false },
  { id: "3", cat: "DOCUMENTOS", text: "Contratar seguro de viaje", done: false },
  { id: "4", cat: "SALUD", text: "Consultar vacunas recomendadas para el destino", done: false },
  { id: "5", cat: "SALUD", text: "Llevar medicamentos básicos", done: false },
  { id: "6", cat: "DINERO", text: "Avisar al banco sobre el viaje", done: false },
  { id: "7", cat: "DINERO", text: "Conseguir moneda local o tarjeta sin comisión", done: false },
  { id: "8", cat: "TECNOLOGÍA", text: "Adaptador de enchufes para el destino", done: false },
  { id: "9", cat: "TECNOLOGÍA", text: "SIM local o eSIM internacional", done: false },
  { id: "10", cat: "TECNOLOGÍA", text: "Descargar mapas offline", done: false },
];

export function ChecklistTab() {
  const [items, setItems] = useState(INITIAL);
  const [newItem, setNewItem] = useState("");
  const done = items.filter(i => i.done).length;
  const cats = [...new Set(items.map(i => i.cat))];

  const toggle = (id: string) => setItems(p => p.map(i => i.id === id ? { ...i, done: !i.done } : i));
  const addItem = () => {
    if (!newItem.trim()) return;
    setItems(p => [...p, { id: Date.now().toString(), cat: "PERSONAL", text: newItem.trim(), done: false }]);
    setNewItem("");
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "15px", color: "#F0EBE1" }}>Pre-viaje checklist</h3>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#8A8480" }}>{done}/{items.length}</span>
        </div>
        <div className="h-1 rounded-full overflow-hidden" style={{ background: "#1a1a1a" }}>
          <motion.div className="h-full rounded-full" style={{ background: "#C4975A" }} animate={{ width: `${(done / items.length) * 100}%` }} transition={{ duration: 0.3 }} />
        </div>
      </div>
      {cats.map(cat => (
        <div key={cat}>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "12px", color: "#C4975A" }}>{cat}</p>
          <div className="space-y-2">
            {items.filter(i => i.cat === cat).map(item => (
              <button key={item.id} onClick={() => toggle(item.id)} className="flex items-start gap-3 w-full text-left group">
                <div className="w-4 h-4 rounded-[3px] shrink-0 mt-0.5 flex items-center justify-center transition-all" style={{ border: `1px solid ${item.done ? "#C4975A" : "#2A2A2A"}`, background: item.done ? "#C4975A" : "transparent" }}>
                  {item.done && <Check size={10} color="#080808" />}
                </div>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.5, color: item.done ? "#2A2A2A" : "#8A8480", textDecoration: item.done ? "line-through" : "none" }}>{item.text}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="flex gap-2 pt-2" style={{ borderTop: "1px solid #1a1a1a" }}>
        <input value={newItem} onChange={e => setNewItem(e.target.value)} onKeyDown={e => e.key === "Enter" && addItem()}
          placeholder="Agregar item personalizado..."
          className="flex-1 h-9 px-3 rounded-[8px] outline-none"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", background: "#181818", border: "1px solid #2A2A2A", color: "#F0EBE1" }}
          onFocus={e => (e.target.style.borderColor = "#C4975A")}
          onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
        <Button variant="ghost" size="sm" onClick={addItem} aria-label="Agregar"><Plus size={14} /></Button>
      </div>
    </div>
  );
}
