"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "philosophy", label: "Philosophy" },
  { id: "wins", label: "Wins" },
  { id: "plans", label: "Plans" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const link of LINKS) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
      <div
        className="glass flex items-center gap-1 rounded-full px-2 py-2 sm:gap-2 sm:px-3"
        onMouseLeave={() => setHovered(null)}
      >
        {LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              onMouseEnter={() => setHovered(link.id)}
              onFocus={() => setHovered(link.id)}
              className={`relative rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-300 sm:px-4 sm:text-sm ${
                isActive ? "text-white" : "text-silver-dim hover:text-white"
              }`}
            >
              {/* Glass bubble that glides between links as the mouse moves */}
              {hovered === link.id && (
                <motion.span
                  layoutId="nav-bubble"
                  className="absolute inset-0 rounded-full backdrop-blur-sm"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03))",
                    boxShadow:
                      "inset 0 1px 1px rgba(160,200,255,0.55), inset 1px 0 1px rgba(160,200,255,0.18), inset 0 -1px 1px rgba(255,190,120,0.35), inset -1px 0 1px rgba(255,190,120,0.14), 0 4px 14px rgba(0,0,0,0.45)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-px rounded-full bg-emerald transition-opacity duration-300 ${
                  isActive ? "opacity-100 shadow-emerald-glow" : "opacity-0"
                }`}
              />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
