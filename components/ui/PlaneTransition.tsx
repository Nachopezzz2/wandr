"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTripStore } from "@/store/tripStore";

export function PlaneTransition() {
  const { planeTrigger, resetPlane } = useTripStore();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (planeTrigger) setActive(true);
  }, [planeTrigger]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden" style={{ top: "15%" }}>
      {/* Trail lines */}
      <motion.div
        className="absolute h-px origin-left"
        style={{ top: "20px", left: 0, right: 0, background: "linear-gradient(90deg, transparent, rgba(196,151,90,0.3), transparent)" }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: [0, 1, 0] }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />
      {/* Plane SVG */}
      <motion.div
        initial={{ x: "-80px" }}
        animate={{ x: "110vw" }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        onAnimationComplete={() => { setActive(false); resetPlane(); }}
      >
        <svg width="48" height="20" viewBox="0 0 48 20" fill="none">
          {/* Fuselage */}
          <path d="M2 10 H40 Q46 10 46 7 Q46 4 40 5.5 L30 7 L20 1 L13 1 L20 7 L8 7 L5.5 4 L2 4 L3.5 7 L2 10 L3.5 13 L2 16 L5.5 16 L8 13 L20 13 L13 19 L20 19 L30 13 L40 14.5 Q46 16 46 13 Q46 10 40 10Z" stroke="#C4975A" strokeWidth="0.8" fill="none" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </div>
  );
}
