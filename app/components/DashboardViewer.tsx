"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

type SubView = { key: string; label: string; image: string };

const incorporacionesViews: SubView[] = [
  { key: "all", label: "All hires", image: "/projects/hr-dashboard-1.webp" },
  { key: "junior", label: "Junior", image: "/projects/hr-dashboard-2.webp" },
  { key: "senior", label: "Senior", image: "/projects/hr-dashboard-3.webp" },
];

const tabs = [
  { key: "incorporaciones", label: "Incorporaciones" },
  { key: "objetivo", label: "Objetivo / Incorporados" },
  { key: "exito", label: "% Éxito por UG" },
] as const;

const tabImages = {
  objetivo: "/projects/hr-dashboard-4.webp",
  exito: "/projects/hr-dashboard-5.webp",
} as const;

export default function DashboardViewer() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["key"]>("incorporaciones");
  const [activeSub, setActiveSub] = useState(incorporacionesViews[0].key);

  const currentImage =
    activeTab === "incorporaciones"
      ? incorporacionesViews.find((v) => v.key === activeSub)!.image
      : tabImages[activeTab];

  return (
    <div className="rounded-2xl overflow-hidden bg-white" style={{ border: "1px solid rgba(16,24,38,0.12)", boxShadow: "0 18px 40px rgba(16,24,38,0.08)" }}>
      {/* Browser-style chrome */}
      <div className="flex items-center gap-3 px-4 py-2.5" style={{ background: "#eef1f4", borderBottom: "1px solid rgba(16,24,38,0.08)" }}>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ec6a5e" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f4bf4f" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#61c454" }} />
        </div>
        <div
          className="flex-1 text-center text-[11px] py-1 rounded-md truncate"
          style={{ background: "white", color: "#8992a0", border: "1px solid rgba(16,24,38,0.06)" }}
        >
          🔒 talent-insights.internal/incorporaciones · demo view
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex flex-wrap gap-2 px-4 pt-4 pb-1" style={{ background: "var(--accent-dark)" }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className="text-[12px] font-bold px-4 py-2 rounded-t-lg cursor-pointer transition-colors duration-200 border-none"
            style={{
              background: activeTab === t.key ? "white" : "rgba(255,255,255,0.12)",
              color: activeTab === t.key ? "var(--accent-dark)" : "rgba(255,255,255,0.75)",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Sub-tabs for Incorporaciones (junior/senior drill-down) */}
      <div
        className="overflow-hidden transition-[max-height,opacity,padding] duration-300"
        style={{
          background: "var(--accent-dark)",
          maxHeight: activeTab === "incorporaciones" ? "60px" : "0px",
          opacity: activeTab === "incorporaciones" ? 1 : 0,
          paddingBottom: activeTab === "incorporaciones" ? "12px" : "0px",
        }}
      >
        <div className="flex gap-1.5 px-4">
          {incorporacionesViews.map((v) => (
            <button
              key={v.key}
              onClick={() => setActiveSub(v.key)}
              className="text-[11px] font-semibold px-3 py-1.5 rounded-full cursor-pointer transition-colors duration-200 border-none"
              style={{
                background: activeSub === v.key ? "var(--accent-light)" : "rgba(255,255,255,0.1)",
                color: activeSub === v.key ? "white" : "rgba(255,255,255,0.65)",
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Animated dashboard canvas */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1800 / 1027", background: "#0d1b2f" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentImage}
              alt="Talent incorporations dashboard"
              fill
              className="object-cover object-top"
              sizes="(max-width: 900px) 100vw, 900px"
              priority={currentImage === incorporacionesViews[0].image}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-5 py-3 text-[11.5px]" style={{ color: "#9AA3AD", background: "#fafbfc", borderTop: "1px solid rgba(16,24,38,0.06)" }}>
Names blurred for confidentiality. Everything else is exactly as delivered to HR.
      </div>
    </div>
  );
}
