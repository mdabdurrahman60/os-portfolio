const levelColor = (level) =>
  level === "Expert" ? "#4ade80" : level === "Advanced" ? "#60a5fa" : "#f59e0b";

const Notepad = ({ skill }) => (
  <div className="flex flex-col flex-1 overflow-hidden" style={{ background: "#1e1e2e" }}>
    {/* Menu bar */}
    <div
      className="flex gap-4 px-3 py-1 flex-shrink-0"
      style={{ background: "rgba(0,0,0,0.2)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      {["File", "Edit", "Format", "View", "Help"].map((m) => (
        <span
          key={m}
          className="text-xs cursor-pointer px-1 py-0.5 rounded"
          style={{ color: "rgba(255,255,255,0.6)" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          {m}
        </span>
      ))}
    </div>
    <div className="flex-1 overflow-y-auto p-5" style={{ fontFamily: "'Consolas', 'Courier New', monospace", fontSize: 13, color: "#cdd6f4", lineHeight: 1.8 }}>
      <SkillContent skill={skill} dark />
    </div>
    <div
      className="flex items-center px-3 text-xs"
      style={{ height: 22, background: "rgba(0,0,0,0.2)", borderTop: "1px solid rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.35)" }}
    >
      <span>Ln 1, Col 1</span>
      <span className="ml-auto">UTF-8</span>
      <span className="ml-4">Windows (CRLF)</span>
    </div>
  </div>
);

const SkillContent = ({ skill, dark }) => {
  const lc = levelColor(skill.level);
  const textColor = dark ? "rgba(205,214,244,0.85)" : "#444";
  const mutedColor = dark ? "rgba(255,255,255,0.4)" : "#888";
  const borderColor = dark ? "rgba(255,255,255,0.08)" : "#e5e5e5";

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span style={{ fontSize: 40 }}>{skill.icon}</span>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: dark ? "#e2e8f0" : "#111" }}>{skill.name}</div>
          <div className="flex items-center gap-3 mt-1">
            <span style={{ padding: "2px 10px", borderRadius: 20, fontSize: 11, background: `${lc}18`, color: lc, border: `1px solid ${lc}40` }}>{skill.level}</span>
            <span style={{ fontSize: 12, color: mutedColor }}>{skill.years} years</span>
          </div>
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${borderColor}`, paddingTop: 16, marginBottom: 16 }}>
        <p style={{ color: textColor, lineHeight: 1.7 }}>{skill.desc}</p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: mutedColor, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>Proficiency</div>
        <div style={{ height: 6, background: dark ? "rgba(255,255,255,0.1)" : "#e5e5e5", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 3, background: lc, width: `${skill.proficiency}%`, transition: "width 0.8s ease" }} />
        </div>
        <div style={{ fontSize: 11, color: mutedColor, marginTop: 4 }}>{skill.proficiency}%</div>
      </div>

      <div>
        <div style={{ fontSize: 11, color: mutedColor, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>Key Topics</div>
        <div className="flex flex-wrap gap-2">
          {skill.highlights?.map((h) => (
            <span key={h} style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, background: dark ? "rgba(96,165,250,0.1)" : "#e8f4fd", color: dark ? "#93c5fd" : "#2563eb", border: dark ? "1px solid rgba(96,165,250,0.2)" : "1px solid #bfdbfe" }}>{h}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export { SkillContent };
export default Notepad;