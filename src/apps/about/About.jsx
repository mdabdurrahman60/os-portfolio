const About = ({ os }) => {
  const isWin = os === "windows";

  return (
    <div
      className="flex-1 overflow-y-auto p-6"
      style={{ background: isWin ? "#1e1e2e" : "#2a2a2a", color: "#e2e8f0" }}
    >
      {/* Header */}
      <div className="flex items-center gap-5 mb-6">
        <div
          className="flex items-center justify-center rounded-full flex-shrink-0"
          style={{ width: 72, height: 72, background: "linear-gradient(135deg, #60a5fa, #a78bfa)", fontSize: 32 }}
        >
          👨‍💻
        </div>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>Alex Chen</h1>
          <p style={{ color: "#60a5fa", fontSize: 13, marginTop: 2 }}>
            Full Stack Developer & UI Engineer
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
            📍 San Francisco, CA · Open to Remote
          </p>
        </div>
      </div>

      {/* Bio */}
      <div
        className="mb-6 p-4 rounded-xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
          Hi! I'm Alex, a passionate full-stack developer with 4+ years of experience
          building scalable web applications. I love the intersection of elegant design
          and clean engineering — which is why I built this portfolio as an OS
          simulation.
        </p>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginTop: 10 }}>
          I specialize in the React ecosystem on the frontend and Node.js on the backend,
          with a strong focus on performance, accessibility, and developer experience.
          Currently{" "}
          <span style={{ color: "#4ade80", fontWeight: 600 }}>
            open to new opportunities
          </span>{" "}
          — full-time, consulting, or freelance.
        </p>
      </div>

      {/* Highlights */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["React Expert", "Full Stack", "Node.js", "TypeScript", "System Design", "Open Source"].map((h) => (
          <span
            key={h}
            className="px-3 py-1 rounded-full text-xs"
            style={{ background: "rgba(96,165,250,0.1)", color: "#93c5fd", border: "1px solid rgba(96,165,250,0.2)" }}
          >
            {h}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-3 gap-4 p-4 rounded-xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        {[["20+", "Projects Built"], ["4+", "Years Exp"], ["10K+", "GitHub Stars"]].map(([num, label]) => (
          <div key={label} className="text-center">
            <div style={{ fontSize: 24, fontWeight: 700, color: "#60a5fa" }}>{num}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;