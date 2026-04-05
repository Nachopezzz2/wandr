"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

const HERO_IMAGE = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=85";

export default function HomePage() {
  const [ready, setReady] = useState(false);
  const [navVisible, setNavVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    const onScroll = () => setNavVisible(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } };
  const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } } };

  return (
    <>
      {/* NAVBAR */}
      <AnimatePresence>
        {navVisible && (
          <motion.nav initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.3 }}
            className="fixed top-0 inset-x-0 z-50 h-[60px] flex items-center justify-between px-8 md:px-16"
            style={{ backdropFilter: "blur(12px)", background: "rgba(8,8,8,0.8)", borderBottom: "1px solid #1a1a1a" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.3em", color: "#8A8480" }}>WANDR</span>
            <div className="hidden md:flex gap-8">
              {["Planear", "Mis viajes", "Precios"].map(l => (
                <button key={l} style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", letterSpacing: "0.05em", color: "#8A8480" }}
                  className="hover:text-[#C4975A] transition-colors">{l}</button>
              ))}
            </div>
            <button style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#8A8480" }} className="hover:text-[#C4975A] transition-colors">Entrar</button>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background */}
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1.8, delay: 0.5 }}>
          <img src={HERO_IMAGE} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.88) 100%)" }} />
        </motion.div>

        {/* Top-left logo */}
        <div className="absolute top-8 left-8 md:left-16">
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.3em", color: "#8A8480" }}>WANDR</span>
        </div>

        {/* Center content */}
        <motion.div variants={stagger} initial="hidden" animate={ready ? "show" : "hidden"} className="relative z-10 text-center flex flex-col items-center gap-6 px-6 max-w-4xl">

          <motion.p variants={item} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#C4975A" }}>
            Planificador de viajes · IA
          </motion.p>

          <motion.div variants={item}>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 300, lineHeight: 1, fontSize: "clamp(3.5rem, 8vw, 7rem)", letterSpacing: "-0.02em", color: "#F0EBE1" }}>
              Tu próximo viaje,
            </h1>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 300, lineHeight: 1, fontSize: "clamp(3.5rem, 8vw, 7rem)", letterSpacing: "-0.02em", color: "#C4975A" }}>
              perfectamente planeado.
            </h1>
          </motion.div>

          <motion.p variants={item} style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", lineHeight: 1.6, color: "#8A8480", maxWidth: "420px" }}>
            Respondé unas preguntas. Nosotros armamos todo el resto.
          </motion.p>

          <motion.div variants={item}>
            <Button size="lg" onClick={() => router.push("/plan")}>
              Comenzar a planear →
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 2.2 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8A8480" }}>scroll</span>
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown size={16} color="#8A8480" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
