"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useTripStore } from "@/store/tripStore";
import { Button } from "@/components/ui/Button";
import { ItineraryPanel } from "@/components/travel/ItineraryPanel";
import { FlightsTab } from "@/components/travel/tabs/FlightsTab";
import { AccommodationTab } from "@/components/travel/tabs/AccommodationTab";
import { BudgetTab } from "@/components/travel/tabs/BudgetTab";
import { ChecklistTab } from "@/components/travel/tabs/ChecklistTab";

const TABS = ["Vuelos", "Alojamiento", "Presupuesto", "Checklist"];

export default function DashboardPage() {
  const { answers } = useTripStore();
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();

  const dest = answers.destination || "Tu destino";
  const dateStr = answers.startDate && answers.endDate
    ? `${new Date(answers.startDate).toLocaleDateString("es", { day: "numeric", month: "long" })} al ${new Date(answers.endDate).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })}`
    : "Fechas por definir";

  return (
    <div className="min-h-screen" style={{ background: "#080808" }}>
      {/* Navbar */}
      <nav className="h-[60px] flex items-center justify-between px-8 md:px-16 sticky top-0 z-40"
        style={{ backdropFilter: "blur(12px)", background: "rgba(8,8,8,0.9)", borderBottom: "1px solid #1a1a1a" }}>
        <button onClick={() => router.push("/")} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.3em", color: "#8A8480" }}>WANDR</button>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm">Modificar viaje</Button>
          <Button variant="ghost" size="sm">Exportar PDF</Button>
        </div>
      </nav>

      {/* Hero header */}
      <div className="relative h-[280px] overflow-hidden flex items-end px-8 md:px-16 pb-8">
        <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.4) 100%)" }} />
        <div className="relative z-10">
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px", color: "#C4975A" }}>TU VIAJE</p>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 300, lineHeight: 1, fontSize: "clamp(3rem, 6vw, 5rem)", color: "#F0EBE1", marginBottom: "8px" }}>{dest}</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#8A8480" }}>
            {dateStr} · {answers.nights || 7} días · {answers.travelers || "Viajeros"} · Presupuesto {answers.budget === "budget" ? "ajustado" : answers.budget === "comfort" ? "cómodo" : "premium"}
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-0 min-h-[calc(100vh-340px)]">
        {/* Left: Itinerary */}
        <div style={{ borderRight: "1px solid #1a1a1a" }}>
          <ItineraryPanel />
        </div>

        {/* Right: Smart panel */}
        <div className="sticky top-[60px] h-[calc(100vh-60px)] flex flex-col">
          {/* Tabs */}
          <div className="flex" style={{ borderBottom: "1px solid #1a1a1a" }}>
            {TABS.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)}
                className="flex-1 h-12 transition-colors relative"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: i === activeTab ? "#C4975A" : "#8A8480" }}>
                {tab}
                {i === activeTab && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: "#C4975A" }} />}
              </button>
            ))}
          </div>
          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {activeTab === 0 && <FlightsTab />}
                {activeTab === 1 && <AccommodationTab />}
                {activeTab === 2 && <BudgetTab />}
                {activeTab === 3 && <ChecklistTab />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
