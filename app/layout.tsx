import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PlaneTransition } from "@/components/ui/PlaneTransition";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "Wandr — Planificador de viajes con IA",
  description: "Respondé unas preguntas. Nosotros armamos todo el resto.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <CustomCursor />
        <PlaneTransition />
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
