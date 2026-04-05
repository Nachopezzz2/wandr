"use client";
import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTripStore } from "@/store/tripStore";
import { Button } from "@/components/ui/Button";

// ── Types ──────────────────────────────────────────────────────────────────
type BudgetTier = "budget" | "comfort" | "premium";

// ── Data ───────────────────────────────────────────────────────────────────
const PACE_LABELS = ["Muy tranquilo", "Tranquilo", "Equilibrado", "Activo", "Intenso"];
const PACE_DESC = [
  "Relajado, pocas actividades por día, mucho tiempo libre.",
  "Sin apuros, tiempo para perderse en el destino.",
  "Balance entre explorar y descansar.",
  "Varios sitios por día, bien organizado.",
  "Máximo aprovechamiento, mañana a noche.",
];
const INTERESTS = ["Gastronomía", "Arte y museos", "Naturaleza", "Historia", "Vida nocturna", "Compras", "Deportes", "Arquitectura", "Fotografía", "Música en vivo", "Playas", "Senderismo", "Vida local", "Bienestar"];
const ACCOMMODATION = ["Hotel", "Airbnb / Apartamento", "Hostel", "Boutique", "Sin preferencia"];
const TRAVELERS = ["Solo", "En pareja", "Con amigos", "En familia"];

// ── Loading screen ─────────────────────────────────────────────────────────
function LoadingScreen({ origin, onDone }: { origin: string; onDone: () => void }) {
  const messages = [
    `Analizando vuelos desde ${origin || "tu ciudad"}...`,
    "Seleccionando los mejores alojamientos...",
    "Construyendo tu itinerario día a día...",
    "Calculando presupuesto...",
    "Listo.",
  ];
  const [msgIdx, setMsgIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => setMsgIdx(i => Math.min(i + 1, messages.length - 1)), 550);
    const progInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progInterval);
          setTimeout(onDone, 400);
          return 100;
        }
        return p + 1.5;
      });
    }, 35);
    return () => { clearInterval(msgInterval); clearInterval(progInterval); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col items-center justify-center" style={{ background: "#080808" }}>
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.3em", color: "#8A8480", marginBottom: "3rem" }}>WANDR</span>
      <AnimatePresence mode="wait">
        <motion.p key={msgIdx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}
          style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#8A8480", marginBottom: "3rem" }}>
          {messages[msgIdx]}
        </motion.p>
      </AnimatePresence>
      <div className="w-64 h-px relative" style={{ background: "#1a1a1a" }}>
        <motion.div className="absolute left-0 top-0 h-full" style={{ background: "#C4975A", width: `${progress}%` }} transition={{ ease: "linear" }} />
      </div>
    </motion.div>
  );
}

// ── Step: Chip selector ───────────────────────────────────────────────────
function ChipSelector({ options, value, onChange, multi = false }: { options: string[]; value: string | string[]; onChange: (v: string | string[]) => void; multi?: boolean }) {
  const isSelected = (o: string) => multi ? (value as string[]).includes(o) : value === o;
  const toggle = (o: string) => {
    if (multi) {
      const arr = value as string[];
      onChange(arr.includes(o) ? arr.filter(x => x !== o) : [...arr, o]);
    } else onChange(o);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(o => (
        <motion.button key={o} whileTap={{ scale: 0.97 }} onClick={() => toggle(o)}
          className="h-9 px-4 rounded-[4px] transition-all duration-150"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            border: `1px solid ${isSelected(o) ? "#C4975A" : "#2A2A2A"}`,
            color: isSelected(o) ? "#C4975A" : "#8A8480",
            background: isSelected(o) ? "rgba(196,151,90,0.08)" : "transparent",
          }}>
          {o}
        </motion.button>
      ))}
    </div>
  );
}

// ── Step: Budget cards ─────────────────────────────────────────────────────
function BudgetCards({ value, onChange }: { value: BudgetTier; onChange: (v: BudgetTier) => void }) {
  const options: { tier: BudgetTier; label: string; sub: string; desc: string }[] = [
    { tier: "budget", label: "Ajustado", sub: "Económico", desc: "Hostel, transporte público, cocina propia" },
    { tier: "comfort", label: "Cómodo", sub: "Moderado", desc: "Hotel 3★, restaurantes locales, tours guiados" },
    { tier: "premium", label: "Premium", sub: "Sin límites", desc: "Hotel 4–5★, experiencias exclusivas" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-2xl">
      {options.map(o => (
        <motion.button key={o.tier} whileTap={{ scale: 0.98 }} onClick={() => onChange(o.tier)}
          className="p-5 rounded-[12px] text-left transition-all duration-150"
          style={{
            border: `1px solid ${value === o.tier ? "#C4975A" : "#2A2A2A"}`,
            background: value === o.tier ? "rgba(196,151,90,0.06)" : "#111111",
          }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", marginBottom: "2px", color: value === o.tier ? "#C4975A" : "#F0EBE1" }}>{o.label}</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px", color: "#8A8480" }}>{o.sub}</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", lineHeight: 1.5, color: "#8A8480" }}>{o.desc}</p>
        </motion.button>
      ))}
    </div>
  );
}

// ── Step: Pace slider ──────────────────────────────────────────────────────
function PaceSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="max-w-lg w-full">
      <input type="range" min={1} max={5} value={value} onChange={e => onChange(Number(e.target.value))}
        className="w-full mb-3" style={{ accentColor: "#C4975A" }} />
      <div className="flex justify-between mb-4">
        {PACE_LABELS.map((l, i) => (
          <span key={l} style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: i + 1 === value ? "#C4975A" : "#2A2A2A" }}>{l}</span>
        ))}
      </div>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#8A8480" }}>{PACE_DESC[value - 1]}</p>
    </div>
  );
}

// ── Step: Date range ──────────────────────────────────────────────────────
function DateRange({ start, end, onChange }: { start: string; end: string; onChange: (s: string, e: string) => void }) {
  const nights = start && end ? Math.max(0, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86400000)) : 0;
  return (
    <div className="flex flex-col gap-4 max-w-sm">
      <div>
        <label style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "8px", color: "#8A8480" }}>Fecha de ida</label>
        <input type="date" value={start} onChange={e => onChange(e.target.value, end)}
          className="w-full h-12 px-4 rounded-[8px] outline-none transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", background: "#181818", border: "1px solid #2A2A2A", color: "#F0EBE1" }}
          onFocus={e => (e.target.style.borderColor = "#C4975A")}
          onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
      </div>
      <div>
        <label style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "8px", color: "#8A8480" }}>Fecha de vuelta</label>
        <input type="date" value={end} min={start} onChange={e => onChange(start, e.target.value)}
          className="w-full h-12 px-4 rounded-[8px] outline-none transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", background: "#181818", border: "1px solid #2A2A2A", color: "#F0EBE1" }}
          onFocus={e => (e.target.style.borderColor = "#C4975A")}
          onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
      </div>
      {nights > 0 && (
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#C4975A" }}>
          {nights} {nights === 1 ? "noche" : "noches"} · {nights + 1} días
        </p>
      )}
    </div>
  );
}

// ── Text input ─────────────────────────────────────────────────────────────
function TextInput({ value, onChange, placeholder, onEnter }: { value: string; onChange: (v: string) => void; placeholder: string; onEnter?: () => void }) {
  return (
    <input type="text" value={value} onChange={e => onChange(e.target.value)}
      onKeyDown={e => e.key === "Enter" && onEnter?.()}
      placeholder={placeholder} autoFocus autoComplete="off"
      className="w-full max-w-md h-12 px-4 rounded-[8px] outline-none transition-colors"
      style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", background: "#181818", border: "1px solid #2A2A2A", color: "#F0EBE1" }}
      onFocus={e => (e.target.style.borderColor = "#C4975A")}
      onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
  );
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function PlanPage() {
  const [step, setStep] = useState(0);
  const [showLoading, setShowLoading] = useState(false);
  const router = useRouter();
  const { setAnswers, triggerPlane } = useTripStore();

  // Local state per question
  const [destination, setDestination] = useState("");
  const [origin, setOrigin] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState("Solo");
  const [budget, setBudget] = useState<BudgetTier>("comfort");
  const [pace, setPace] = useState(3);
  const [interests, setInterests] = useState<string[]>([]);
  const [accommodation, setAccommodation] = useState("Sin preferencia");

  const TOTAL = 8;

  const canContinueArr = [
    destination.trim().length > 0,
    origin.trim().length > 0,
    !!(startDate && endDate),
    !!travelers,
    !!budget,
    true, // pace always has a value
    interests.length >= 1,
    !!accommodation,
  ];
  const canContinue = canContinueArr[step];

  const handleNext = useCallback(() => {
    if (step < TOTAL - 1) {
      setStep(s => s + 1);
    } else {
      const nights = startDate && endDate ? Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000) : 7;
      setAnswers({ destination, origin, startDate, endDate, nights, travelers, budget, pace, interests, accommodation });
      setShowLoading(true);
    }
  }, [step, destination, origin, startDate, endDate, travelers, budget, pace, interests, accommodation, setAnswers]);

  const handleLoadingDone = useCallback(async () => {
    triggerPlane();
    const nights = startDate && endDate ? Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000) : 7;
    try {
      const data = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, origin, startDate, endDate, nights, travelers, budget, pace, interests, accommodation }),
      }).then(r => r.json());
      const { setItinerary } = useTripStore.getState();
      if (data.itinerary) setItinerary(data.itinerary);
    } catch {}
    setTimeout(() => router.push("/dashboard"), 1000);
  }, [destination, origin, startDate, endDate, travelers, budget, pace, interests, accommodation, triggerPlane, router]);

  const DEST_CHIPS = ["Europa del Este", "Japón", "Caribe", "Patagonia", "Sudeste Asiático"];

  const steps = [
    {
      label: "DESTINO", num: "01",
      question: "¿A dónde vas?",
      desc: "Ciudad, país o región.",
      content: (
        <div className="flex flex-col gap-4">
          <TextInput value={destination} onChange={setDestination} placeholder="ej. Tokio, Japón" onEnter={destination.trim() ? handleNext : undefined} />
          <div className="flex flex-wrap gap-2 mt-1">
            {DEST_CHIPS.map(c => (
              <button key={c} onClick={() => setDestination(c)}
                className="h-8 px-3 rounded-[4px] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", border: "1px solid #2A2A2A", color: "#8A8480", background: "transparent" }}
                onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = "#C4975A"; (e.target as HTMLButtonElement).style.color = "#C4975A"; }}
                onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = "#2A2A2A"; (e.target as HTMLButtonElement).style.color = "#8A8480"; }}>
                {c}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      label: "ORIGEN", num: "02",
      question: "¿Desde dónde salís?",
      desc: "Ciudad o aeropuerto de partida.",
      content: <TextInput value={origin} onChange={setOrigin} placeholder="ej. Buenos Aires, Argentina" onEnter={origin.trim() ? handleNext : undefined} />,
    },
    {
      label: "FECHAS", num: "03",
      question: "¿Cuándo viajás?",
      desc: null,
      content: <DateRange start={startDate} end={endDate} onChange={(s, e) => { setStartDate(s); setEndDate(e); }} />,
    },
    {
      label: "VIAJEROS", num: "04",
      question: "¿Quiénes viajan?",
      desc: null,
      content: <ChipSelector options={TRAVELERS} value={travelers} onChange={v => setTravelers(v as string)} />,
    },
    {
      label: "PRESUPUESTO", num: "05",
      question: "¿Cómo es el presupuesto?",
      desc: null,
      content: <BudgetCards value={budget} onChange={setBudget} />,
    },
    {
      label: "RITMO", num: "06",
      question: "¿Qué ritmo preferís?",
      desc: null,
      content: <PaceSlider value={pace} onChange={setPace} />,
    },
    {
      label: "INTERESES", num: "07",
      question: "¿Qué te interesa más?",
      desc: "Elegí todos los que quieras.",
      content: <ChipSelector options={INTERESTS} value={interests} onChange={v => setInterests(v as string[])} multi />,
    },
    {
      label: "ALOJAMIENTO", num: "08",
      question: "¿Dónde preferís alojarte?",
      desc: null,
      content: <ChipSelector options={ACCOMMODATION} value={accommodation} onChange={v => setAccommodation(v as string)} />,
    },
  ];

  const s = steps[step];
  const progress = (step / TOTAL) * 100;

  const variants = {
    enter: { y: 40, opacity: 0 },
    center: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
    exit: { y: -30, opacity: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  };

  return (
    <>
      <AnimatePresence>{showLoading && <LoadingScreen origin={origin} onDone={handleLoadingDone} />}</AnimatePresence>

      <div className="min-h-screen flex flex-col" style={{ background: "#0D0D0D" }}>
        {/* Progress bar */}
        <div className="h-px w-full relative" style={{ background: "#1a1a1a" }}>
          <motion.div className="absolute left-0 top-0 h-full" style={{ background: "#C4975A" }}
            animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease: "easeOut" }} />
        </div>

        {/* Top bar */}
        <div className="flex items-center justify-between px-8 md:px-16 h-16 shrink-0" style={{ borderBottom: "1px solid #1a1a1a" }}>
          <button onClick={() => router.push("/")} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.3em", color: "#8A8480" }}
            className="hover:text-[#C4975A] transition-colors">WANDR</button>
          <div className="flex items-center gap-3">
            {steps.map((_, i) => (
              <div key={i} className="rounded-full transition-all duration-400" style={{
                width: i < step ? "18px" : i === step ? "6px" : "4px",
                height: "4px",
                background: i <= step ? "#C4975A" : "#2A2A2A",
              }} />
            ))}
          </div>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#2A2A2A" }}>{s.num} / 08</span>
        </div>

        {/* Question area */}
        <div className="flex-1 flex items-center px-8 md:px-16 py-12 overflow-hidden">
          <div className="w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div key={step} variants={variants} initial="enter" animate="center" exit="exit">
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px", color: "#C4975A" }}>{s.label}</p>
                <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 400, marginBottom: "8px", lineHeight: 1.1, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F0EBE1" }}>{s.question}</h2>
                {s.desc && <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", marginBottom: "32px", color: "#8A8480" }}>{s.desc}</p>}
                {!s.desc && <div style={{ marginBottom: "32px" }} />}
                {s.content}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="flex items-center justify-between px-8 md:px-16 h-20 shrink-0" style={{ borderTop: "1px solid #1a1a1a" }}>
          <Button variant="ghost" size="sm" onClick={() => step > 0 && setStep(s => s - 1)} disabled={step === 0}>
            ← Anterior
          </Button>
          <AnimatePresence>
            {canContinue && (
              <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                <Button variant="primary" size="md" onClick={handleNext}>
                  {step === TOTAL - 1 ? "Generar itinerario →" : "Continuar →"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
