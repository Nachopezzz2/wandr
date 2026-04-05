"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, BedDouble, PieChart, CheckSquare } from "lucide-react";
import { FlightsTab } from "./tabs/FlightsTab";
import { AccommodationTab } from "./tabs/AccommodationTab";
import { BudgetTab } from "./tabs/BudgetTab";
import { ChecklistTab } from "./tabs/ChecklistTab";

const TABS = [
  { id: "flights", label: "Vuelos", icon: Plane },
  { id: "accommodation", label: "Alojamiento", icon: BedDouble },
  { id: "budget", label: "Presupuesto", icon: PieChart },
  { id: "checklist", label: "Checklist", icon: CheckSquare },
];

export function SidebarPanel() {
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <div className="bg-secondary/20 rounded-2xl border border-muted/20 overflow-hidden h-full">
      {/* Tabs */}
      <div className="flex border-b border-muted/20 overflow-x-auto">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-4 text-xs font-body font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === id
                ? "border-accent text-accent"
                : "border-transparent text-foreground/40 hover:text-foreground/70"
            }`}
            aria-label={label}
          >
            <Icon size={14} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-6 max-h-[70vh] overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "flights" && <FlightsTab />}
            {activeTab === "accommodation" && <AccommodationTab />}
            {activeTab === "budget" && <BudgetTab />}
            {activeTab === "checklist" && <ChecklistTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
