"use client";

import { useTripStore } from "@/store/tripStore";

export function DashboardSection() {
  const { answers } = useTripStore();

  return (
    <section id="dashboard" className="min-h-screen py-16 px-8 md:px-16" style={{ background: "#080808" }}>
      <div className="max-w-7xl mx-auto">
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 300, fontSize: "4rem", color: "#F0EBE1" }}>
          {answers.destination || "Destino"}
        </h2>
      </div>
    </section>
  );
}
