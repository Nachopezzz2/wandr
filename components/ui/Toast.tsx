"use client";
import { useState, useEffect, createContext, useContext, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type ToastType = "success" | "error" | "info";
interface Toast { id: string; message: string; type: ToastType; }

const ToastContext = createContext<{ add: (msg: string, type?: ToastType) => void }>({ add: () => {} });

export function useToast() { return useContext(ToastContext); }

export function ToastProvider() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const add = useCallback((message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).slice(2);
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4000);
  }, []);

  const colors = { success: "#5AC47A", error: "#C45A5A", info: "#C4975A" };

  return (
    <ToastContext.Provider value={{ add }}>
      <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div key={t.id} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 60, opacity: 0 }} transition={{ duration: 0.25 }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm min-w-[280px] relative"
              style={{ background: "#181818", border: `1px solid ${colors[t.type]}33`, color: "#F0EBE1", fontFamily: "Inter, sans-serif" }}>
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: colors[t.type] }} />
              <span className="flex-1">{t.message}</span>
              <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} aria-label="Cerrar">
                <X size={14} style={{ color: "#8A8480" }} />
              </button>
              <motion.div className="absolute bottom-0 left-0 h-0.5 rounded-b-lg" style={{ background: colors[t.type] }} initial={{ width: "100%" }} animate={{ width: "0%" }} transition={{ duration: 4, ease: "linear" }} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
