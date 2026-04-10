import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const OSCard = ({ os, icon, subtitle, badge, accent, onSelect, isSelected }) => (
  <motion.div
    whileHover={{ y: -10, scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    onClick={() => onSelect(os)}
    className="relative cursor-pointer rounded-2xl p-8 w-56 flex flex-col items-center gap-4 overflow-hidden"
    style={{
      background: "rgba(255,255,255,0.04)",
      border: `1px solid ${isSelected ? accent : "rgba(255,255,255,0.1)"}`,
      boxShadow: isSelected ? `0 0 40px ${accent}33` : "none",
      backdropFilter: "blur(20px)",
    }}
  >
    <motion.div
      className="absolute inset-0 opacity-0 pointer-events-none"
      animate={{ opacity: isSelected ? 1 : 0 }}
      style={{
        background: `radial-gradient(circle at center, ${accent}22, transparent 70%)`,
      }}
    />
    <span className="text-6xl drop-shadow-lg">{icon}</span>
    <div className="text-center z-10">
      <h3 className="text-white font-semibold text-xl mb-1">{os}</h3>
      <p className="text-white/50 text-xs leading-relaxed">{subtitle}</p>
    </div>
    <span
      className="text-xs px-3 py-1 rounded-full border z-10"
      style={{
        background: `${accent}18`,
        color: accent,
        borderColor: `${accent}44`,
        letterSpacing: "0.08em",
      }}
    >
      {badge}
    </span>
  </motion.div>
);

const OSSelectionScreen = ({ onSelect }) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (os) => {
    setSelected(os);
    setTimeout(() => onSelect(os.toLowerCase()), 600);
  };

  const options = [
    {
      os: "Windows",
      icon: <img src="/icons/windows logo.png" className="h-12"></img> ,
      subtitle: "Taskbar, Start Menu & Microsoft Edge browser UI",
      badge: "Edge UI",
      accent: "#3b82f6",
    },
    {
      os: "macOS",
      icon: <img src="/icons/macOsLogo.png" className="h-12"></img> ,
      subtitle: "Dock, Menu Bar & Safari browser UI",
      badge: "Safari UI",
      accent: "#a78bfa",
    },
  ];

  return (
    <AnimatePresence>
      <motion.div
        key="selection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-12"
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, #0a0a2e 0%, #000 50%, #0d0d1a 100%)",
        }}
      >
        {/* Stars */}
        <Stars />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-center z-10"
        >
          <h1 className="text-white font-light text-4xl md:text-5xl tracking-wide mb-3">
            Welcome to{" "}
            <span
              className="font-bold"
              style={{
                background: "linear-gradient(135deg, #60a5fa, #a78bfa, #f0abfc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Abdur Rahman Minhaz's
            </span>{" "}
            Portfolio
          </h1>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            How do you want to view my portfolio?
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="flex gap-6 z-10 flex-wrap justify-center"
        >
          {options.map((opt) => (
            <OSCard
              key={opt.os}
              {...opt}
              isSelected={selected === opt.os}
              onSelect={handleSelect}
            />
          ))}
        </motion.div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="text-xs z-10"
          style={{ color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}
        >
          Click a card to begin
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
};

const Stars = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden">
    {Array.from({ length: 100 }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-white"
        style={{
          width: Math.random() * 2 + 1,
          height: Math.random() * 2 + 1,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{ opacity: [0, Math.random() * 0.7 + 0.3, 0] }}
        transition={{
          duration: Math.random() * 4 + 2,
          repeat: Infinity,
          delay: Math.random() * 4,
        }}
      />
    ))}
  </div>
);

export default OSSelectionScreen;