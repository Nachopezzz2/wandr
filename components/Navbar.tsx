"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User } from "lucide-react";

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/60 border-b border-muted/30"
        >
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            {/* Logo */}
            <span
              className="font-display text-2xl font-light text-foreground cursor-pointer"
              onClick={() => scrollTo("hero")}
            >
              Wandr
            </span>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {["Planear", "Mis viajes", "Precios"].map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link.toLowerCase().replace(" ", "-"))}
                  className="text-foreground/70 hover:text-accent transition-colors text-sm font-body"
                >
                  {link}
                </button>
              ))}
            </div>

            {/* Right */}
            <div className="hidden md:flex items-center gap-4">
              <button className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors">
                <User size={16} />
                Entrar
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="fixed top-16 right-0 bottom-0 w-64 bg-secondary border-l border-muted/30 flex flex-col p-8 gap-6"
              >
                {["Planear", "Mis viajes", "Precios"].map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollTo(link.toLowerCase().replace(" ", "-"))}
                    className="text-foreground/70 hover:text-accent transition-colors text-left text-lg font-body"
                  >
                    {link}
                  </button>
                ))}
                <button className="text-foreground/70 hover:text-accent transition-colors text-left text-lg">
                  Entrar
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
